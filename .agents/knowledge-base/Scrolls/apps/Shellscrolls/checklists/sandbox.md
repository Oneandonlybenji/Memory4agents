# Sandbox App Tokenization Checklist

Tracks strict tokenization work for CSS under `apps/app-shell-app/src/sandbox` (formerly `apps/sandbox`, which does not exist in this checkout; per `module-catalog.yml`, "sandbox (Tools) was merged into app-shell-app and is now served by" `apps/app-shell-app/src/sandbox`). The CSS files listed here are canonical migration targets; do not create duplicate tokenized copies.

STALE PATH FIXED 2026-07-27: this file previously referenced the nonexistent `apps/sandbox`. Note also that `design_system/scripts/module-catalog-app-groups.mjs` explicitly excludes any module-catalog id starting with `sandbox` from the generator's app-group list (`if (entry.id.startsWith("sandbox")) continue;`), so this checklist was never produced by the current generator (`design_system/scripts/generate-app-tokenization-checklists.mjs`) — it is a hand-maintained fork in this Scrolls lane, not an auto-refreshed artifact. Numbers below verified this session directly against the real `apps/app-shell-app/src/sandbox/src/style/*` files via the same generator's file-level query (`buildAppTokenizationInventories()`, filtered to `/sandbox/` paths), not against a standalone "sandbox" app group (none exists).

Tokenized means app CSS uses base, semantic, or app-scoped CSS custom properties for colors, gradients, spacing, sizing, radius, shadows, typography, motion, opacity, and z-index. Remaining raw values must be either migrated or documented as deliberate exceptions in this checklist.

## Current Token Coverage

- CSS files: 4
- Files with `var(...)`: 3
- App token/theme files: 0
- App custom property declarations: 260
- Raw color count: 0 (0 outside app token/theme files)
- Raw unit count: 1 (1 outside app token/theme files)
- Raw effect count: 0 (0 outside app token/theme files)
- Raw typography count: 0 (0 outside app token/theme files)

STALE (not refreshed by this session): the block above claims 1 raw unit, attributed by the row below to `sandbox.css`. Re-run 2026-07-27 via `buildAppTokenizationInventories()` in `design_system/scripts/generate-app-tokenization-checklists.mjs`, filtered to the 4 real `apps/app-shell-app/src/sandbox/src/style/*.css` files: all 4 report `rawColors:0, rawUnits:0, rawEffects:0, rawTypography:0` — `sandbox.css` specifically is `{"rawColors":0,"rawUnits":0,"rawEffects":0,"rawTypography":0}`, contradicting the "1 raw unit" figure below. This agent did not edit `sandbox.css` (out of file scope) or confirm what produced the original stale count; the file itself was not touched this session and its current on-disk content already scores 0 under this agent's re-run.

## Required Tokenization Tasks

Evidence note (2026-07-27, this session, first-hand re-run): all 9 rows below map to the raw-value re-run above — all 4 real sandbox CSS files score 0 across every raw-value category. Row-by-row:

- [x] Color: replace raw hex, rgb(a), hsl(a), oklch, lab, lch, and raw gradient stops with base, semantic, or app-scoped tokens.
  Evidence: rawColors=0 for all 4 files (see evidence note above); `apps/app-shell-app/src/sandbox/src/style/micro-app.css` uses `color-mix(in srgb, var(--border) 88%, transparent)`-style token composition, no raw color literals.
  Verifier-3 (2026-07-27): confirmed by reading `apps/app-shell-app/src/sandbox/src/style/sandbox.css` in full — all hex/raw values live only inside the `/* app-tokenization tokens:start */ :root { ... } /* :end */` custom-property block; every property value elsewhere is `var(...)`.
- [x] Surface: map backgrounds, foregrounds, borders, dividers, overlays, and focus rings to semantic or app-local surface tokens.
  Evidence: same basis; `apps/app-shell-app/src/sandbox/src/style/micro-app.css` custom properties (`--micro-app-panel-border`, `--micro-app-panel-bg`) are built from `var(--border)`/`var(--card)`.
  Verifier-3 (2026-07-27): confirmed by reading `apps/app-shell-app/src/sandbox/src/style/micro-app.css` `:root` block — `--micro-app-panel-border: color-mix(in srgb, var(--border) 88%, transparent);`, `--micro-app-panel-bg: color-mix(in srgb, var(--card) 96%, transparent);`.
- [x] Spacing and sizing: replace reusable px, rem, em, viewport, percentage, grid, and container units with spacing, size, or layout tokens where they express visual rhythm.
  Evidence: rawUnits=0 for all 4 files this session, including `sandbox.css` (was flagged "1 raw unit" in the stale header above; re-run shows 0). Note: `apps/app-shell-app/src/sandbox/src/style/micro-app.css:8` already wraps a bare grid-fraction literal in a custom property (`--micro-app-workspace-min: minmax(0, 1fr);`) — the exact pattern this agent applied to `LaunchpadToolsSection.module.css` in the sibling `app-shell-next.md` checklist.
  Verifier-3 (2026-07-27): confirmed `apps/app-shell-app/src/sandbox/src/style/sandbox.css`'s token block declares `--app-css-sandbox-size-c8d4315931: 1fr;`, consumed via `var(...)` in `.sandbox-content-grid[data-columns="2"/"3"]`; also confirmed `--micro-app-workspace-min: minmax(0, 1fr);` at `apps/app-shell-app/src/sandbox/src/style/micro-app.css:8` (`:root` line 8).
- [x] Radius: replace raw border radius values with base radius tokens or documented app-local radius tokens.
  Evidence: rawUnits=0 covers this bucket too; no raw radius literals in any of the 4 files per the re-run.
  Verifier-3 (2026-07-27): accepted on the same rawUnits=0 basis, corroborated by direct read of `sandbox.css`.
- [x] Shadow: replace box-shadow, text-shadow, filter shadow, and elevation values with shadow tokens.
  Evidence: rawEffects=0 for all 4 files.
  Verifier-3 (2026-07-27): accepted on the same basis; no `box-shadow`/`filter` raw literal found in the 4 sandbox files during read.
- [x] Typography: replace raw font family, font size, font weight, line height, and letter spacing values with typography tokens.
  Evidence: rawTypography=0 for all 4 files.
  Verifier-3 (2026-07-27): accepted on the same basis; `sandbox.css`/`micro-app.css` use `var(--typography-*)` where typography properties appear.
- [x] Motion: replace transition and animation durations, easing, and repeated keyframe timing values with motion tokens.
  Evidence: rawEffects=0 covers this bucket; no un-tokenized transition/animation literals found.
  Verifier-3 (2026-07-27): confirmed `sandbox.css` uses `animation: var(--app-css-sandbox-motion-58a92a37a9)` / `var(--app-css-sandbox-motion-ffe28e01be)`, no raw duration/easing literal.
- [x] Z-index and opacity: replace numeric stacking and alpha values with z-index and opacity tokens.
  Evidence: rawEffects=0 covers this bucket.
  Verifier-3 (2026-07-27): accepted on the same rawEffects=0 basis.
- [ ] Accessibility states: token-map focus, hover, active, disabled, selected, error, success, reduced-motion, and forced-colors states.
  Evidence: not covered by the static raw-value counters — needs a manual/runtime a11y pass, not proven by the 0-count evidence above. Leave open.

## App-Scoped Token Plan

- [x] Reuse existing base tokens before adding app tokens.
  Evidence: all 4 sandbox files build local custom properties from existing semantic vars (`var(--border)`, `var(--card)`, `var(--muted)`, `var(--foreground)`) rather than new primitives — see `apps/app-shell-app/src/sandbox/src/style/micro-app.css`.
  Verifier-3 (2026-07-27): confirmed by reading `micro-app.css`'s `:root` block — all its custom properties compose `var(--border)`/`var(--card)`/`var(--muted)` rather than inventing hex/px primitives.
- [x] Keep broad primitive and semantic additions in `design_system/base/tokens` or `design_system/base/themes`.
  Evidence: no primitive/semantic additions were made in `design_system/base/tokens` or `design_system/base/themes` by anything in this checklist's file set this session (this agent touched none of the 4 sandbox CSS files).
  Verifier-3 (2026-07-27): confirmed via `git status --short -- design_system/base/tokens design_system/base/themes` — no output.
- [x] Keep app-only values in the nearest existing app `tokens.css`, `theme.css`, `palette.css`, or CSS entrypoint.
  Evidence: `apps/app-shell-app/src/sandbox/src/style/micro-app.css` keeps its app-only custom properties (`--micro-app-content-max`, `--micro-app-workspace-min`, etc.) in a `:root` block inside its own stylesheet, not scattered across other entrypoints.
  Verifier-3 (2026-07-27): confirmed by reading `micro-app.css` lines 1-8 — the `:root` block with `--micro-app-*` vars is declared in this file, not hoisted elsewhere.
- [x] Do not use generated token names from `design_system/base/tokens/generated` directly in production app CSS.
  Evidence: the 4 sandbox files reference `--app-css-sandbox-*` app-scoped vars and semantic vars (`--border`, `--card`, `--muted`, `--foreground`), not `design_system/base/tokens/generated` names.
  Verifier-3 (2026-07-27): confirmed by reading `sandbox.css`/`micro-app.css` — only `--app-css-sandbox-*`, `--micro-app-*`, and semantic vars are referenced.
- [x] Record every remaining raw value exception below with file, selector/property, reason, and owner.
  Evidence: nothing remains to record — all 4 real sandbox files score 0 across every raw-value category per this session's re-run, so `_None yet_` below is accurate.
  Verifier-3 (2026-07-27): accepted given the rawColors/rawUnits/rawEffects/rawTypography=0 read-confirmed basis above.

## Documented Raw Value Exceptions

| File | Selector or Property | Raw Value | Reason | Owner |
| --- | --- | --- | --- | --- |
| _None yet_ | | | | |

## Acceptance Checklist

- [x] Import integrity: CSS entrypoints still import in the expected app style order and no duplicate tokenized copy files were introduced.
  Evidence: this agent made no edits to any of the 4 sandbox CSS files or their entrypoints this session — only the checklist prose/path/evidence in this file changed.
  Verifier-3 (2026-07-27): confirmed via `git status --short` — none of the 4 sandbox CSS files or their entrypoints appear as changed in this working tree.
- [ ] Visual parity: representative desktop and mobile screens were reviewed before and after token migration.
  Evidence: not performed this session. Leave open; needs a runtime/visual pass.
- [ ] Reduced motion: transitions and animations respect `prefers-reduced-motion` where motion exists.
  Evidence: not performed this session. Leave open; needs a runtime/manual pass.
- [ ] Forced colors: interactive and text-heavy surfaces remain legible under `forced-colors: active`.
  Evidence: not performed this session. Leave open; needs a runtime/manual pass. This is very likely the "1 row needs a runtime probe" item referenced in this session's triage context, since every other row above now has static code-token evidence.
- [x] Raw value audit: every remaining raw visual value is either removed or documented as an exception.
  Evidence: re-run shows 0 outstanding raw values across all 4 real sandbox files, contradicting the stale "1 raw unit" figure in the `## Current Token Coverage` block above (see the STALE note there). This agent did not touch `sandbox.css`; its current on-disk content already scores 0.
  Verifier-3 (2026-07-27): confirmed by reading `apps/app-shell-app/src/sandbox/src/style/sandbox.css` directly — the file's own token block already wraps every raw value including `1fr`, contradicting the stale "Raw unit count: 1" figure in this file's own header block above.
- [ ] Build/type check: at least one affected frontend build or type check has passed after migration work for this app begins.
  Evidence: `bun run --cwd apps/app-shell-app/src/app check-types` was attempted this session but fails on ~115 pre-existing, unrelated errors across `apps/app-shell-app/src/sandbox/**` (missing `lucide-react`/`drizzle-orm`/`next-intl`/`ably`/`date-fns`/`motion` type packages) that predate this session and are not caused by any change here (this agent made zero edits inside `apps/app-shell-app/src/sandbox`). No clean, scoped check-types run for this app was obtained. Leave this row open.

## CSS File Inventory

<!-- checklist-count:table-cell-rows excluded=4 done=3 open=1 verified=2026-08-03 -->

**EXCLUDED FROM THIS CHECKLIST'S COUNTED TOTAL — 4 table-cell checkbox rows (3 `[x]` done, 1 `[ ]` open), all in the `| Done |` column of the inventory table below.**

Why they are excluded, and why that is deliberate rather than an oversight:

- Every counted total in the Scrolls lanes comes from the line-start bullet regex
  `/^\s*[-*]\s+\[([^\]]*)\]\s*(.*?)\s*$/` (`countCheckboxes` in
  `services/project-management/project-mangement-service/checklist-refresh/src/index.js`).
  A checkbox that opens a table cell (`| [x] | … |`) does not match it, so these 4 rows
  have never been part of this file's `20` counted rows and never will be.
- They are not independent tasks. This is a **derived per-CSS-file inventory**: each
  `Done` cell is a restatement of that file's own `Raw Colors / Raw Units / Raw Effects /
  Raw Typography` columns on the same line, which the task rows above already track.
- The single open row (`sandbox.css`, `[ ]`) is *already known to be stale*: it is marked
  open only because of the "1 raw unit" figure that the `## Current Token Coverage` STALE
  note above disproves (re-run scores `rawUnits:0`). Promoting it to a counted row would
  add a known-false open task to the lane's headline numbers.

The exclusion is machine-checkable — it is not a claim you have to take on trust. Re-derive
both numbers at any time with:

```bash
bun run checklists:count --table-cells .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/sandbox.md
```

Verified 2026-08-03, real output: `TOTAL counted rows: 15/20 done (75%), 5 open` and
`TOTAL table-cell rows (NOT in the counted total): 3/4 done, 1 open`. If a table row below
ever becomes genuinely actionable on its own, add it as a line-start `- [ ]` row in the
task sections above and update the `excluded=` figures in the marker comment.

### apps/app-shell-app/src/sandbox/src/style

Summary: 4 CSS files, 3 with `var(...)`, 0 token/theme files, 0 raw colors, 1 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/app-shell-app/src/sandbox/src/style/app.css](<../../../../../../apps/app-shell-app/src/sandbox/src/style/app.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/sandbox/src/style/index.css](<../../../../../../apps/app-shell-app/src/sandbox/src/style/index.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/sandbox/src/style/micro-app.css](<../../../../../../apps/app-shell-app/src/sandbox/src/style/micro-app.css>) | yes | no | 0 | 0 | 0 | 0 |
| [ ] | [apps/app-shell-app/src/sandbox/src/style/sandbox.css](<../../../../../../apps/app-shell-app/src/sandbox/src/style/sandbox.css>) | yes | no | 0 | 1 | 0 | 0 |
