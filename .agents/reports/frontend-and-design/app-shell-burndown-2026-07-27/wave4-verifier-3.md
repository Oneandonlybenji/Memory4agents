## Sampled rows
1. app-shell-next.md L24 Color — CONFIRMED via apps/app-shell-app/model-inventory/design-tokenization-audit.md (Generated 2026-07-27T16:08:28.380Z, row `apps/app-shell-app | 0 | 0 | 0 | 3277`) + rg for hex colors repo-wide only hit `--*:` declarations.
2. app-shell-next.md L28 Spacing/sizing (the 1fr fix) — CONFIRMED: LaunchpadToolsSection.module.css L2-5 declares `--tool-grid-compact-track-min: minmax(..., 1fr)`, L9 consumes it via var(). Property is defined, not just referenced.
3. app-shell-next.md L30 Radius — CONFIRMED: file L22 `border-radius: var(--app-css-app-shell-app-size-70ac841f6d)`.
4. app-shell-next.md L34 Typography — CONFIRMED: file L71-73 use var(--typography-font-size-rem-074) etc.
5. app-shell-next.md L47 Keep broad primitive additions in design_system/base/tokens — CONFIRMED: `git status --short -- design_system/base/tokens design_system/base/themes` empty.
6. app-shell-next.md L64 Import integrity — CONFIRMED: diff is one custom-property line inside an existing rule, no @import change.
7. sandbox.md L30 Spacing/sizing — CONFIRMED: sandbox.css token block declares `--app-css-sandbox-size-c8d4315931: 1fr` and consumes it via var(); micro-app.css:8 `--micro-app-workspace-min: minmax(0, 1fr)` precedent confirmed by direct read.
8. sandbox.md L51 Keep app-only values in nearest tokens file — CONFIRMED: micro-app.css `:root` block (L1-8) holds its own `--micro-app-*` vars, not hoisted.
9. sandbox.md L74 Raw value audit — CONFIRMED: sandbox.css read in full, all raw values (incl. 1fr) already live in its own token block; contradicts the file's own stale "Raw unit count: 1" header.
Additional spot checks (not counted rows, sanity only): CompanyPageTheme.module.css, FrontEndWorkspace.module.css, webgl-scene-styles.css — rg found only `@media (min/max-width: ...)` breakpoints, no raw property values, consistent with their [x] table-cell 0/0/0/0 rows.

## Orphan rows verdict
Confirmed genuine orphans. `apps/app-shell-app/src/style/legacy-token-bridge.css` and `apps/app-shell-app/src/style/palette.css` do not exist (`ls` → No such file or directory). Real files exist elsewhere with ambiguous 1:1 mapping: `apps/app-shell-app/platform/app-shell/src/style/{chat,creative,finance,projects}/legacy-token-bridge.css` (4 files) and `apps/app-shell-app/platform/app-shell/src/style/palette.css` (1 file, different ownership layer). Implementer correctly left these table-cell rows un-resolved/flagged rather than guessing — no action needed from me since they're table-cell rows, out of RYG scope anyway.

## Table-cell row count
- app-shell-next.md: 36 rows matching `^\| \[[ x]\] \|` (CSS File Inventory tables) — untouched, correctly left alone.
- sandbox.md: 4 rows matching `^\| \[[ x]\] \|` — untouched, correctly left alone.
Line-start `- [ ]`/`- [x]` bullets (the only RYG-counted rows): 20 per file, confirmed via `grep -cE '^- \[[ x]\]'`.

## Rows flipped
15 of 20 line-start bullets flipped per file (not 16 as the implementer's report claimed — see Corrections). Same pattern both files:
- Required Tokenization Tasks: 8 of 9 flipped (Color, Surface, Spacing/sizing, Radius, Shadow, Typography, Motion, Z-index/opacity). Accessibility states left `[ ]` (genuinely needs a runtime/manual pass).
- App-Scoped Token Plan: all 5 flipped (Reuse, Keep broad primitive, Keep app-only, Do not use generated names, Record every remaining).
- Acceptance Checklist: 2 of 6 flipped (Import integrity, Raw value audit). Left open: Visual parity, Reduced motion, Forced colors, Build/type check — correctly not statically provable.
Each flipped bullet got a dated "Verifier-3 (2026-07-27): ..." line citing the repo path/property I personally checked, appended after the implementer's existing evidence line — never citing the scratchpad.

## Corrections made
- The implementer's report claimed "16 of 20" rows evidenced/flippable per file; actual count is 15 of 20 (their own row-name list in the report only enumerates 15 items when counted). The 4th "left open" row set they named (Visual parity, Reduced motion, Forced colors, Build/type check) is real, but they undercounted — Accessibility states is a 5th open row, not folded into either bucket. I flipped only the 15 rows I could independently verify; Accessibility states stays `[ ]` in both files, consistent with its own evidence text ("leaving open").
- Note (not a checklist issue): `apps/app-shell-app/src/app/components/LaunchpadToolsSection.{module.css,tsx}` are both untracked (`git status` shows `??`, `git log` shows zero history) — this component was never committed by anyone. Doesn't affect the tokenization claims (verified on-disk content directly) but flag for the conductor since "complete" work sits in an uncommitted, unowned state.
- Tangential finding, not acted on: `DriverLicenseRenewalTool.module.css` references `var(--app-css-030b4058661a168e5de36cd4b36e76dd3b5cca0144f482a9239d6350b8137e1f-size-4324c07793)` (and siblings) that I could not find declared in any `.css` file via rg — possibly build-time generated, possibly a dangling reference. File's own table-cell row is untouched `[ ]` (155 raw units, stale), consistent with it being out of scope; flagging only as residual risk, no checklist row depends on it.
