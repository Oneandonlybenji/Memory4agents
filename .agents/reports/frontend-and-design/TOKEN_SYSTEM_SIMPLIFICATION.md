# Token System — Simplification Plan (verified)

_Generated 2026-06-11. Diagnosis only; nothing changed yet. Findings below were traced in-tree, not inferred._

## TL;DR

The tier model (primitive → semantic → app-theme → component) is **sound — keep it**. The pain isn't
hop depth (a real CRM color resolves in 2–4 hops, not 8). The root cause of "breakage and distance" is
that **the JSON source-of-truth and the CSS are connected only by a generator that can no longer run** —
the maximum possible distance: the link is severed. Everything else is downstream of that.

0. **[ROOT CAUSE — now FIXED] The token generator was broken by the restructure.** `bun run generate:tokens`
   failed (`MODULE_NOT_FOUND`): the restructure moved `design_system/tokens/JSON/scripts/` → `design_system/scripts/`
   and split the flat `tokens/` dir into `tokens/JSON/` (sources) + `tokens/CSS/` (output), but the script still
   hardcoded the old flat layout. So nobody could regenerate CSS from the JSON — which is *why* people hand-edit
   the palette. **Verified the committed CSS was still 100% in sync with the JSON (0/13 files drift)**, so this was
   pure wiring rot, not content drift. Repaired (see "Landed" below).
1. **The generated token pipeline is half-bypassed.** Even with the generator working, real brand colors consume a
   **separate, hand-maintained raw-hex palette** (`palette.css`) that never references the generated `--color-*`.
   The two scales hold *different* values (18/20 verified). The DTCG color output is decorative.
2. **The brand palette is physically TRIPLICATED.** Three `palette.css` files exist:
   `libraries/platform/app-shell/src/style/` and `apps/app-shell-app/platform/app-shell/src/style/` are
   **byte-identical** (verbatim dupes); `apps/app-shell-app/src/style/` is a superset (same 24 primitives +
   ~73 extra `--app-shell-*` role tokens). **All 24 brand primitives are identical across all three (verified).**
   Apps import their **local** copy, not the `libraries/` one the funnel uses. So #1 (palette→JSON) is value-safe
   to land *now* across the 3 confirmed files, but it's entangled with de-duplicating this tree — the work of this
   `cleanup/app-shell-structure` branch. **A choice to sequence, not a hard blocker.**
3. **Semantic roles fan out into 10–12 hand-copied per-app files**, with apps borrowing each other's themes.

## Landed this pass (generator repair — verified, zero content change)

The prerequisite for any "make the palette generated" work was a working generator. Fixed:

- `design_system/scripts/generate-design-tokens.mjs` — pointed reads at `tokens/JSON/` and writes at `tokens/CSS/`
  (was a single flat `tokens/`). Added a 2-line `jsonDir`/`cssDir` note explaining the restructure split.
- `design_system/tokens/JSON/package.json` — `generate:tokens` now runs `node ../../scripts/generate-design-tokens.mjs`
  (the script moved to `design_system/scripts/` in the restructure). Surgical one-line fix — does **not** recreate the
  removed `JSON/scripts/` dir, so it doesn't mask that the other 12 `generate:*`/`check:*` scripts in this package are
  still orphaned (e.g. `n.mjs`, used by `check:structure`, is missing entirely). Those are out of scope here.

Verification (the committed `tokens/CSS/` is untracked build output, so `git diff` is not the right signal):
pre-write generator `--check` reported **0/13 files drift** vs the JSON; after a real `bun run generate:tokens`
write, `--check` passes clean again ("checked for 14 files", exit 0). The JSON→CSS link is reconnected with zero
content change.

## What's actually there (verified)

- **Source of truth:** 4 DTCG JSON files (`design_system/tokens/JSON/{colors,core,semantic,component}.tokens.json`)
  → `node design_system/scripts/generate-design-tokens.mjs` (`bun run generate:tokens`) → 28 generated CSS files
  in `design_system/tokens/CSS/`, aggregated by `primitives.css` (13 `@import`s).
- **The dual location is NOT drift:** `design_system/base/tokens` is a **symlink** → `../tokens/CSS`. Generator
  writes one tree; the package re-exports it. ✅ Fine as-is.
- **The funnel:** `libraries/platform/ui/tokens.css` imports four things —
  `primitives.css` (generated) **+** `palette.css` **+** `dark-palette.css` **+** `semantic-theme.css` (all hand-written).
- **Per-app themes:** 12 dirs under `libraries/platform/app-shell/src/style/{crm,chat,finance,creative,legal,
  product,projects,game,tech,sandbox,success,front-end}/`, each ~26 imports.

### Real resolved chain (traced, not assumed)
`CRM surface background`:
`component var(--background)` → `crm/tokens.css --background: var(--crm-theme-background)` →
`--crm-theme-background: var(--palette-crm-background)` → `palette.css` raw value. **~3–4 hops.**

`CRM brand secondary`:
`--crm-theme-secondary: var(--palette-blue-500)` → `palette.css: --palette-blue-500: #2b7fff`. **2 hops, ends in raw hex.**

## Findings (essential vs accidental)

**Essential complexity — keep:**
- The primitive → semantic → component tier model.
- Per-app brand themes. CRM/chat/finance _wanting_ distinct looks is a feature, not debt.

**Accidental complexity — target:**

| # | Finding (verified) | Why it breaks / costs distance |
|---|---|---|
| **A** | **Two disconnected primitive systems — holding DIFFERENT values (verified).** `palette.css` defines 22 `--palette-*-NNN: #hex` brand values with **0** references to the generated `--color-*`. Of the 20 names that exist in both, **18 differ** (e.g. `blue-500`: palette `#2b7fff` vs generated `#3b82f6`; slate scale shifted purple). The palette is a deliberate **custom brand scale**; the generator emits an unused **Tailwind-default** scale. | The DTCG `generate:tokens` color output is effectively dead — brand colors are hand-maintained in raw hex in `palette.css`, while the "source of truth" JSON produces a parallel scale nothing consumes. Biggest breakage source. **NB:** the fix is to lift the brand hexes *into* the JSON and generate the palette — NOT to alias palette→generated, which would change the brand. |
| **B** | **Semantic roles hand-copied across apps.** 10 app `tokens.css` independently redefine `--background` (and the full role set). | One conceptual change → 10+ edits; easy to miss one → per-app drift. |
| **C** | **Cross-app theme borrowing.** `legal` reads `--crm-theme-background`; `game` + `tech` read `--sandbox-theme-background`. | Touching `sandbox`/`crm` silently restyles unrelated apps. Invisible coupling. |
| **D** | **`--dt-color-*` is TWO different things** (corrected after inspection). (i) A deliberate **named** public token API — `--dt-color-surface/foreground/success/...` in `semantic-theme.css`, mapped to internal `--surface-*`/`--status-*` roles. **Keep — not a leak.** (ii) Genuinely **leaked Figma-hash** tokens — `--dt-color-pqg4og`, `--dt-color-tipyez`, … in `crm/tokens.css` (workspace-loader shader), `front-end/index.css` (landing fallbacks), and `content/email-templates/*`. | Only (ii) is the real problem: unstable hashes used as `var()` fallbacks; break on next Figma export. The shader ones overlap the intentional exceptions noted in `audit-latest.md`, so removal needs proper replacement tokens, not deletion. |
| **E** | **7 "legacy/chart bridge" files are NOT dead** (corrected after inspection). They are **active compatibility shims** remapping hard-coded Tailwind utility classes (`.text-emerald-500`, `.bg-red-500`) and hard-coded chart hex/`rgba` (`stroke="#374151"`) onto tokens (`var(--status-success)`, `var(--chart-grid)`) — registered as `token_source` (one is ~214 rules). | Deleting them would **regress** un-migrated surfaces back to raw Tailwind/hard-coded colors — the opposite of reducing breakage. They do the token system's job *for legacy code*. Correct order: migrate the emitting components, **then** retire the bridge. |

### On the scary numbers
The earlier sweep claimed "1,780 hardcoded hex" and "405 duplicate components." Neither is a token-system
finding I can stand behind: my own check found hardcoded hex in **36 app CSS files** (count, not 1,780 sites),
and the component-duplication number is general code dup, out of scope here. Headlining either would be dishonest.
The verified breakage above is enough to act on.

## Prioritized plan (leverage ÷ effort)

> "Reduce distance" = remove **redundant** hops and **redundant copies**, not collapse the tiers.

> **Correction:** the original draft listed "delete the bridges" and "remove `--dt-color-*`" as
> safe subtractive wins. Direct inspection killed that: both targets are load-bearing (see D, E).
> There is **no pure-subtraction win** here. The real wins are refactors that need value-equality
> proofs and/or visual checks.

| Rank | Action | Leverage | Effort | Risk |
|---|---|---|---|---|
| **0** | **[DONE] Repair the token generator** so `bun run generate:tokens` runs and `tokens/CSS/` regenerates from `tokens/JSON/`. Prerequisite for everything below. | ★★★ | S | None (zero-diff, verified) |
| **1** | **Make the brand palette the generated output (Finding A) — landable now.** Move the 24 `--palette-*` brand hexes into the DTCG JSON as a `file: "brand-palette.css"` group, generate it, and have **all 3** `palette.css` files `@import '@wa-aas/design-system-base/tokens/brand-palette.css'` (package specifier — avoids hand-computing 3 different relative depths) + drop their local 24 lines (composites/`.dark{}` stay hand-authored). Invariant: **byte-equal per declaration**, not byte-equal file. Values verified identical across all 3, so it's value-safe. Build-check one app after. Then retire the unused Tailwind-default `--color-*` scale. | ★★★ | M | Low |
| **0.5 (related)** | **De-duplicate the app-shell style tree** so there is ONE `palette.css` (make `apps/app-shell-app/**/style` consume `libraries/platform/app-shell` instead of holding byte-identical / superset copies). This `cleanup/app-shell-structure` work makes #1 a single-file edit instead of three, but is not a prerequisite. | ★★★ | L | Med |
| **2** | **Lift shared semantic roles into one base layer (Finding B).** Define role defaults once (e.g. `semantic-theme.css`); per-app files keep only true overrides. | ★★★ | L | Med (per-app visual regression) |
| **3** | **Cut cross-app borrowing (Finding C).** Give `legal`/`game`/`tech` their own role mappings (can still point at a shared base) so they don't import a sibling's theme. | ★ | M | Low |
| **4** | **Replace the leaked Figma-hash `--dt-color-<hash>` (Finding D-ii) with promoted tokens** — coordinate with the `audit-latest.md` shader exceptions. Leave the named `--dt-color-*` API alone. | ★ | M | Med |
| **5** | **Retire the legacy/chart bridges (Finding E) — only after** their emitting components stop producing hard-coded Tailwind classes / chart hex. This is a migration, not a delete. | ★★ | L | Med–High if done out of order |

Recommended start: **#1**, because it's the highest-leverage fix AND can be made genuinely safe by
gating on hex value-equality (a no-visual-change refactor for the equal subset).

## Out of scope (don't conflate)
- TypeScript token contract / Tailwind theme config — real ergonomics gaps, but additive features, not
  "simplify/reduce breakage." Track separately if wanted.
- General component duplication (`utils.ts`, `ImageWithFallback.tsx`) — not the token system.
