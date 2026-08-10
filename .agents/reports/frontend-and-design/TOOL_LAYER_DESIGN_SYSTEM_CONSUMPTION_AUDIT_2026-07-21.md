---
title: "tool/ layer — design-system consumption audit"
description: "How the tool/ layer consumes the design system, measured drift, and the fix list."
category: "frontend-and-design"
status: "active"
last_reviewed: "2026-07-21"
---

# tool/ layer — design-system consumption audit (2026-07-21)

## How consumption actually works

`tool/` has no bundler and the containers don't mount `design_system/`, so tools **vendor a
flattened token snapshot** instead of importing the DS.

- `tool/scripts/vendor-ds-tokens.mjs` is the canonical (and well-written) vendorer. It
  recursively inlines `@import`s from
  `design_system/base/tokens/entrypoints/primitives.css` + `tokens/CSS/themes/{light,dark}.css`
  into one self-contained `tokens.css`.
- Three committed snapshots consume it:
  - `tool/_runtime/vendor/tokens.css` — baked into the shared runtime **image**
    (`_runtime/Dockerfile:13 COPY vendor ./vendor`), served at `/vendor/tokens.css`
    (`_runtime/serve.mjs:38,204`) and linked from the rendered-README shell (`serve.mjs:142`).
  - `tool/_tool-template/public/vendor/tokens.css`
  - `tool/event-management/public/vendor/tokens.css`
- ~39 doc-only tools (README + compose only) render through the shared runtime, so they
  inherit whatever is in that **one** image-baked file.

Blast radius: **one stale file × ~39 tools**, not "3 stale files".

## Drift (measured)

| Fact | Value |
| --- | --- |
> **Correction — the drift headline did not survive verification. Read this before quoting numbers.**
>
> A first pass measured "103 tokens missing, ~4 weeks stale." That was an **artifact of this
> shared checkout**, not real committed drift. Verified breakdown:
>
> - **51 `--component-*` tokens** (alert/badge/etc.) — real in the working tree, but **100%
>   uncommitted**: `comm` of the recovered-token set against the added lines of
>   `git diff design_system/tokens/CSS/components/component.css` matches **51 of 51, remainder
>   empty**. In-flight DS work by a concurrent agent (source `component.tokens.json` is modified
>   too, so it's a legitimate generated change, not a stray edit).
> - **52 `--chart-*` tokens** — present in a build at ~13:4x, **gone from the entire
>   `design_system/` tree** by ~14:2x. Never committed (`git log -S` finds nothing; HEAD has 0).
>   Another agent's uncommitted work that was reverted mid-audit — the known
>   `git reset --hard` hazard in this checkout.
>
> **Against committed DS (HEAD), the original snapshots had zero drift.** They were current, not
> stale. The "last touched 2026-06-24" observation was true but did not imply staleness.

| Fact | Value |
| --- | --- |
| Original snapshots | 88,743 bytes, all three byte-identical (md5 `f77934a7…`) |
| Drift vs **committed** DS | **none** |
| Drift vs **working tree** DS | 51 `--component-*` tokens (uncommitted in-flight work) |
| Tokens present in snapshots but not upstream | 0 — regeneration is strictly additive, nothing lost |

**The structural finding below is unaffected and is the real result of this audit.** Nothing
detected the difference between "current" and "stale" either way — that is the actual defect.
| Last commit touching `_runtime/vendor/tokens.css` | `c76f526c4`, **2026-06-24** (~4 weeks stale) |

### Root cause — this is build wiring, not styling

All three Dockerfiles `COPY` a committed artifact; **none invokes the vendorer**.
`_tool-template/Dockerfile:4` states the manual step in a comment
("Run scripts/vendor-tokens.mjs before building") — unenforced.

There is **no `--check` mode** on `vendor-ds-tokens.mjs`, **no root script** that regenerates
all three together, and **no CI gate**. CI runs `design-system:intake`, `check:catalog`,
`check:structure`, `check-types` (`.github/workflows/ci.yml:126-129, 326-329`) — none covers
token vendoring.

Notably the same problem was already solved once for `/sites`:
`design_system/scripts/sync-vendored-tokens.mjs` is generate + `--check` + drift-gate, wired as
`design_system/base` → `tokens:vendor:check`. It has **zero references to `tool/`**.

**That sites gate is live in CI** — `ci.yml:136` and `:338`, step "Vendored design token drift
gate", running `design_system/base run check:css-layout` →
`check-token-css-layout.mjs:6,365` → `checkVendorSync()`. (An earlier pass of this audit
reported it as unwired; that was a grep miss — the step invokes it indirectly via
`check:css-layout`, so searching for `tokens:vendor`/`sync-vendored-tokens` in the workflow
finds nothing. Corrected here.)

So the shape is: **the exact gate this problem needs already exists, is proven, and runs in both
CI jobs — it just doesn't cover `tool/`.** The fix is to extend it, not invent one. Delivered
history for the sites half is in
`.agents/Scrolls/checklists/css-html-design-system-cleanup-checklist-2026-06-25.md` (Tier 1).

`.agents/knowledge-base/guardrails/` carries **no entry** for either vendored-token gate — the
guardrail docs are silent on live enforcement that exists. `CODE-QUALITY-AND-CI.md:41`
(🟢 Form artifact drift gate) is the model to copy for the wording.

## Secondary findings

1. **Half-tokenized scaffold.** `_tool-template/public/styles.css` (byte-identical to
   `event-management/public/styles.css`) is excellent on color — 151 `var(--)`, 0 raw hex — but
   carries **71 raw px/rem literals**. `styles.css:87` is the tell:
   `padding: var(--space-2) 10px`. Same split in `_runtime/serve.mjs:154-168` and, worse, in
   `tool/scripts/create-tool.mjs:437-480` — the scaffold **every new tool inherits**
   (`:451 padding:48px`, `:471 border-radius:8px`, `:455 font-size:12px`).
2. **Duplicated wrapper.** `event-management/scripts/vendor-tokens.mjs` and
   `_tool-template/scripts/vendor-tokens.mjs` differ by one comment line.
3. **`XX.*` Figma plugins shadow the DS light theme.** `default_theme.css` in both
   `XX.&4 Creative Manager Plugin - Figma` and `XX.&5 Creative Management - Plugin - Video`
   is a near-verbatim copy of `design_system/tokens/CSS/themes/light.css:1-36`, minus the
   brand/surface role layer, carrying a `KEEP_IN_SYNC(...)` marker pointing at a non-repo path.
   `globals.css` duplicates it again — three copies per plugin tree.
4. **Dormant archives (`game/`, `roadmap/`, `shell-apps/`, `sandbox-apps/`).** 3,457+ hardcoded
   color literals wrapped in *undefined* pseudo-tokens
   (`var(--roadmap-5-3d-object-editor-app-generated-hex-808098)`, `var(--fill-0)` — defined
   nowhere under `tool/`). 81 files import a **nonexistent** `design_system/apps/` tree; their
   `src/style/` dirs are empty; 3,818 `export * from "@wa-aas/ui-kit/primitives"` stubs have no
   declared `@wa-aas` dep. **They cannot build and are never served** — no mount-root
   `index.html`, so `_runtime/serve.mjs:176-184` falls through to the on-brand README renderer.
   Latent, not live. Re-tokening is the wrong fix; `prototype-previews/README.md` already states
   the policy (rebuild in the owning app).
5. **`resolve-cli` control panel.** `apps/control-panel/src/server.ts:28-31` serves inline HTML
   with 6 hardcoded hex and 0 `var(--)`. Only hardcoded surface outside the archives. Its
   *container* (port 4530) builds from `_runtime` and renders the README, so it is on-brand; the
   control panel is a separate manually-run server.
6. **Clean, worth stating:** no copied fonts anywhere under `tool/`;
   `prototype-previews/` bind-mounts `mirrored-components` rather than copying.

## Recommended fixes (ordered by value/effort)

| # | Fix | Effort | Status |
| --- | --- | --- | --- |
| 1 | Add `--check`/`--write` + a `TARGETS` registry to `vendor-ds-tokens.mjs`; root scripts `tools:tokens:sync` / `tools:tokens:check`. | S | ✅ **done** |
| 2 | Wire `tools:tokens:check` into the existing `ci.yml` "Vendored design token drift gate" step (both jobs); add a 🟢 guardrail entry. | S | ✅ **done** |
| 3 | Regenerate the three snapshots. | XS | ✅ **done** |
| 4 | Tokenize spacing/type in `create-tool.mjs`'s scaffold + `_tool-template`/`event-management` `styles.css` + `_runtime/serve.mjs`. | M | ✅ **done** |
| 5 | Collapse the duplicated `vendor-tokens.mjs` wrappers to one. | XS | open |
| 6 | Delete the `XX.*` `default_theme.css`/`globals.css` theme copies in favour of the vendored snapshot, or mark them explicitly out-of-scope. | S | open |
| 7 | Quarantine the archives under a documented `_archive/` ("not DS-consuming, not served") so audits stop counting 3,457 phantom violations. | S | open |
| 8 | Have the Dockerfiles *invoke* the vendorer at build time so the committed artifact stops being load-bearing. | M | open |

## ⛔ Blocker before the CI step can go green

**The gate's own script is not in git.** `tool/scripts/vendor-ds-tokens.mjs` and the entire
`tool/_runtime/` (the shared runtime image's `serve.mjs` + its `vendor/tokens.css`) are
**untracked — but not gitignored**; they have simply never been committed. Verified:
`git cat-file -e HEAD:tool/scripts/vendor-ds-tokens.mjs` → *"exists on disk, but not in HEAD"*.
43 files under `tool/` are untracked against 1,146 tracked.

Consequences, in order:
1. `bun run tools:tokens:check` **fails on a clean CI checkout** — the script isn't there.
2. Even if it were, `TARGETS[0]` (`tool/_runtime/vendor/tokens.css`) would report `missing`.
3. Only **2 of the 3** snapshots are tracked at all, so the file backing ~39 tools is the one
   that isn't version-controlled.

**Required:** `git add tool/scripts/ tool/_runtime/` (plus the other untracked
`tool/*/compose.yml` if they're intended to ship). Nothing is ignored, so no `-f` is needed.

### …and a second, independent reason CI would be red

`checkTargets()` compares each snapshot to `buildTokensCss()`, which reads the DS **from disk**.
This checkout's DS carries layers of uncommitted work, so **a snapshot that is green here is not
guaranteed green on a clean checkout**. Every gate run and negative test in this pass was against
the working tree — that green is a working-tree green, not a CI green.

Measured, for `tool/_tool-template/public/vendor/tokens.css`:

| State | bytes | distinct tokens |
| --- | --- | --- |
| `HEAD` (committed) | 70,771 | 989 |
| working tree before this pass (already uncommitted work by others) | 88,743 | 1,228 |
| after `tools:tokens:sync` in this pass | 92,238 | 1,279 |

**The rule this implies:** *a committed snapshot must be built from the DS state committed
alongside it, never from the working tree.* Whoever lands the DS component-token change
(`component.css` + `component.tokens.json`, currently unstaged) must run `bun run tools:tokens:sync`
**in that same commit**. That is exactly the discipline the gate exists to force.

**Why the regenerated snapshots were nonetheless left in place** rather than reverted to `HEAD`:
the regen is a **strict superset of both** earlier states — 0 tokens lost vs `HEAD`, 0 lost vs the
prior working-tree state. Reverting to `HEAD` would have discarded **290 tokens** of other agents'
in-flight work, which is the `git checkout`/`reset` class of operation this shared checkout
explicitly forbids. (Process note: the pre-existing snapshot content was not backed up before
regenerating — it happened to be lossless, but the backup should have been taken first.)

Separately: `.github/workflows/ci.yml` currently carries **116 uncommitted added lines**, only
**2 of which are mine**. Do not commit that file wholesale without checking whose the rest are.

## What shipped (2026-07-21)

**Gate (fixes 1–3).** `tool/scripts/vendor-ds-tokens.mjs` gained a `TARGETS` registry + `checkTargets()`/`writeTargets()` and a `--check`/`--write` CLI (the legacy `<out-path>` form still works, so the two per-tool wrapper scripts keep functioning). Root scripts `tools:tokens:sync` / `tools:tokens:check`. `tools:tokens:check` joins `ci.yml:140` and `:344` inside the existing "Vendored design token drift gate" step, so `tool/` and `/sites` are now gated together. Negative test: perturb a snapshot → exit 1 naming the file → `tools:tokens:sync` → green.

**Scaffold + template (fix 4).** Type scale, weights, letter-spacing, radii and the remaining spacing in `_tool-template`/`event-management` `styles.css` now resolve to DS tokens — **71 → 38 raw px**, and every remaining literal is a legitimate non-scale value (border widths, layout maxima like `max-width: 1400px`, and three sub-4px optical nudges that have no DS token). `create-tool.mjs`'s generated `<style>` block is now **zero raw px**, so tools created from it inherit the scale. Every `var()` in the scaffold, `serve.mjs`, and `styles.css` was verified to resolve against the real token file.

Two real defects found and fixed while doing it:
- `styles.css` based its font stack on **`var(--font-sans, …)`** — not a DS token name (the DS ships `--typography-font-family-sans`), so the tool template silently never used the DS font.
- `_runtime/serve.mjs` used **`var(--radius-md, .5rem)`** — the DS prefix is `--corner-radius-*`, so that fallback always fired. Now `--corner-radius-lg`.

Deliberately left literal: `--overlay`, `--status-accent`, `--status-accent-soft` are referenced with inline fallbacks and don't exist in the snapshot — that's intentional graceful degradation, not drift.
