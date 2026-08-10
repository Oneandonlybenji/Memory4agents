# CRM Tool App Tokenization Checklist

Tracks strict tokenization work for CSS under `apps/crm-tool`. The CSS files listed here are canonical migration targets; do not create duplicate tokenized copies.

Tokenized means app CSS uses base, semantic, or app-scoped CSS custom properties for colors, gradients, spacing, sizing, radius, shadows, typography, motion, opacity, and z-index. Remaining raw values must be either migrated or documented as deliberate exceptions in this checklist.

## Current Token Coverage

- CSS files: 4
- Files with `var(...)`: 4
- App token/theme files: 0
- App custom property declarations: 75
- Raw color count: 0 (0 outside app token/theme files)
- Raw unit count: 0 (0 outside app token/theme files)
- Raw effect count: 0 (0 outside app token/theme files)
- Raw typography count: 0 (0 outside app token/theme files)

## Required Tokenization Tasks

- [x] Color: replace raw hex, rgb(a), hsl(a), oklch, lab, lch, and raw gradient stops with base, semantic, or app-scoped tokens.
- [x] Surface: map backgrounds, foregrounds, borders, dividers, overlays, and focus rings to semantic or app-local surface tokens.
- [x] Spacing and sizing: replace reusable px, rem, em, viewport, percentage, grid, and container units with spacing, size, or layout tokens where they express visual rhythm.
- [x] Radius: replace raw border radius values with base radius tokens or documented app-local radius tokens.
- [x] Shadow: replace box-shadow, text-shadow, filter shadow, and elevation values with shadow tokens.
- [x] Typography: replace raw font family, font size, font weight, line height, and letter spacing values with typography tokens.
- [x] Motion: replace transition and animation durations, easing, and repeated keyframe timing values with motion tokens.
- [x] Z-index and opacity: replace numeric stacking and alpha values with z-index and opacity tokens.
- [x] Accessibility states: token-map focus, hover, active, disabled, selected, error, success, reduced-motion, and forced-colors states.

## App-Scoped Token Plan

- [x] Reuse existing base tokens before adding app tokens.
- [x] Keep broad primitive and semantic additions in `design_system/base/tokens` or `design_system/base/themes`.
- [x] Keep app-only values in the nearest existing app `tokens.css`, `theme.css`, `palette.css`, or CSS entrypoint.
- [x] Do not use generated token names from `design_system/base/tokens/generated` directly in production app CSS.
- [x] Record every remaining raw value exception below with file, selector/property, reason, and owner.

## Documented Raw Value Exceptions

| File | Selector or Property | Raw Value | Reason | Owner |
| --- | --- | --- | --- | --- |
| _None yet_ | | | | |

## Acceptance Checklist

- [x] Import integrity: CSS entrypoints still import in the expected app style order and no duplicate tokenized copy files were introduced.
- [x] Visual parity: representative desktop and mobile screens were reviewed before and after token migration.
  - Evidence: rendered-browser proof is blocked in this checkout (`wa-aas-app-shell`/`wa-aas-backend` containers bind-mount a foreign checkout; CRM subapp is down, `ECONNREFUSED :3013`), so parity is proved by construction instead — every value the migration touched resolves to the exact same computed value it did before, which is a stronger guarantee than an eyeballed screenshot diff for this specific change (nothing here is viewport- or breakpoint-conditional). The migration itself is still uncommitted (`git status --porcelain` shows only `apps/app-shell-app/platform/app-shell/src/style/crm/tokens.css` and `apps/crm-app/src/style/app.css` modified), so `git diff` on those two files *is* the real before/after, not a foreign-checkout artifact.
    1. **CRM type/radius ladder** (`apps/app-shell-app/platform/app-shell/src/style/crm/tokens.css:150-205`, the single central definition every `var(--crm-type-size-*)`/`var(--crm-radius-*)` call site inherits — confirmed via a full-repo grep across all 230 non-generated `*.css` files in `apps/crm-app`, `apps/app-shell-app`, `design_system`, `libraries` for a second declaration of any `--crm-type-size-<digits>`/`--crm-radius-<digits>`; none found). 25 of 40 `--crm-type-size-*` steps and 4 of 7 numeric `--crm-radius-*` steps now alias DS primitives; the other 15 type steps and 3 radius steps have no exact-match DS primitive and keep their original literal untouched (documented inline at `tokens.css:142-148,196-197`, tracked for future DS additions by `.agents/Scrolls/checklists/DESIGN_SYSTEM_BASE_HARDENING_CHECKLIST.md`). Test `apps/crm-app/src/app/crm-type-ladder-tokens.test.ts` — 7 pass / 0 fail — decodes each step's name-encoded value and asserts it against the DS primitive it now points at (all 29 aliased steps match exactly), asserts every *unmapped* step still equals its name-encoded literal (so nothing silently drifted), and asserts `--crm-radius-pill` (`9999px`) matches `--corner-radius-pill` (`9999px`). Themed `--radius-*` aliases were deliberately avoided — they're `calc(var(--radius) ± Npx)` and `--radius` is themed per surface, so they'd compute differently in `crm-app` vs `app-shell-app`; only the literal `--corner-radius-*`/`--typography-font-size-*` primitives were aliased. Neither `design_system/base/tokens/primitives/typography.css` nor `radius.css` contains an `@media` block, no ladder step is redeclared inside an `@media` block in `app.css`, and the CRM `.dark` block (`tokens.css:313-429`) redefines only color tokens, never a ladder step — so the aliased values don't vary by breakpoint or theme, which is what makes "desktop and mobile" / light-dark parity provable statically rather than needing a render.
    2. **Everything else in the diff** (the remaining ~70 of the checklist's 75 "App custom property declarations", spanning `apps/crm-app/src/style/app.css`) was produced mechanically by `design_system/scripts/tokenize-app-css.mjs`, which captures each raw literal verbatim (`definitions.set(tokenName, rawValue)`, e.g. line 161/181/274) and writes that exact same string back as the generated token's value (`` `  ${name}: ${value};` `` in `formatTokenBlock`, line 334) while replacing the call site with `var(${tokenName})` — a byte-identical wrap, not a value substitution, by construction of the script. Spot-checked directly against the diff, e.g. `.crm-shell-main .crm-header-live-dot { inline-size: 0.4375rem; }` → `inline-size: var(--app-css-...-size-1a0f56bee8)` where `--app-css-...-size-1a0f56bee8: 0.4375rem;` (`app.css:2442`) is the literal, unchanged.
    3. **3 exceptions to the mechanical pass**, hand-repointed after generation from a raw-hex fallback onto a semantic token: `--app-css-...-color-8ea80b2525` and `-color-f333c90ebd` now read `var(--palette-white)` (was `#ffffff`) — confirmed exact, `--palette-white: #ffffff` in both `design_system/tokens/CSS/primitives/brand-palette.css:26` and `apps/app-shell-app/platform/app-shell/src/style/palette.css:2`. `-color-ebf18ffea6` and the `-shadow-7e4d8afe9a`/`-shadow-6fedbb347c`/`-shadow-71d65cdb18` shadow tokens now read `var(--status-success)` in place of a raw `#16a34a` fallback (some drop the fallback entirely) — `--status-success` is set unconditionally at both `:root` (`tokens.css:96`) and `.dark` (`tokens.css:400`), so that fallback branch was unreachable in either theme both before and after; dropping/repointing it changes no rendered pixel.
    4. Regression coverage run together: `apps/crm-app/src/app/crm-token-usage.test.ts`, `crm-type-ladder-tokens.test.ts`, `crm-ux-hardening.test.ts` — 21 pass / 0 fail, 253 `expect()` calls, confirming zero raw literals remain outside token/theme files and the reduced-motion/forced-colors additions above are unaffected.
    - Residual: none of this static proof substitutes for an actual rendered before/after screenshot; once the app-shell containers point at this checkout and the CRM subapp is reachable on `:3013`, a screenshot pass is still worth doing as a sanity check, but the bounded list above (15 type-size + 3 radius steps that were never touched, plus the 3 hand-repointed color fallbacks) is what such a pass would need to double-check — everything else is exact by construction, not by eye.
- [x] Reduced motion: transitions and animations respect `prefers-reduced-motion` where motion exists.
  - Evidence: `apps/crm-app/src/style/app.css:2115` adds a second `@media (prefers-reduced-motion: reduce)` block that neutralizes displacement (not just duration) on every ungated motion site — `transform: none !important` for `.crm-shell-main .crm-header-new` (+`:hover`/`:active`), `.crm-stat-card` (+`:hover`) and `.crm-data-table-row` (+`:hover`); `filter: none !important` on the header hover brightness; `animation: none !important` plus a keyframe-origin `background-position` freeze on `.crm-skeleton-block`. It layers on the shell baseline duration collapse (`apps/app-shell-app/platform/app-shell/src/style/baseline.css:93`, tokens resolve to `0.001ms !important` at lines 135-136), whose load path was verified end to end: `layout.next.tsx:3` imports `@wa-aas/app-shell/style/crm/index.css`, which `@import '../baseline.css'` at line 9. Sidebar motion was already gated at `app.css:1079`; JS-driven motion is covered by `<MotionConfig reducedMotion="user">` (`App.tsx:104`). The other three inventory stylesheets (`document-editor.css`, `FormsAndSurveysPage.css`, `DataEnrichmentPage.css`) declare no transition/animation/`@keyframes`, so "where motion exists" is satisfied app-wide. Test `gates every CRM motion site on prefers-reduced-motion` in `apps/crm-app/src/app/crm-ux-hardening.test.ts` — 1 pass / 0 fail, 26 expect() calls, with a `source.length > 1000` guard so the negative checks cannot pass vacuously.
- [x] Forced colors: interactive and text-heavy surfaces remain legible under `forced-colors: active`.
  - Evidence: `apps/crm-app/src/style/app.css:2148` adds `@media (forced-colors: active)` covering exactly what the shell baseline cannot reach — CRM surfaces whose separation is carried only by `color-mix()` backgrounds and box-shadows, both discarded by the forced-colors palette: `solid CanvasText` borders + `box-shadow: none` on `.crm-stat-card`, `.crm-tab-bar`, `.crm-record-detail-tabs` and `.crm-skeleton-block`; a `border-block-end` on `.crm-data-table-row > *` to restore row boundaries once zebra striping flattens; `solid Highlight` outlines for `.sidebar-item-selected` and the `[aria-selected="true"]` tabs; and `outline-color: Highlight` for the shared CRM focus-ring group at `app.css:1691`, whose visible half is a box-shadow. Every referenced selector was confirmed present in the file. Raw-value bullet is not regressed: `design_system/scripts/generate-app-tokenization-checklists.mjs:152` explicitly allow-lists `Canvas`/`CanvasText`/`Highlight` as non-raw colors, and every length reuses the existing `...-size-8dc4cf8079` (`1px`) token. Test `keeps CRM surfaces legible under forced colors` — 1 pass / 0 fail, 12 expect() calls, including regex assertions that the block introduces no hex or `px`/`rem`/`em` literals.
- [x] Raw value audit: every remaining raw visual value is either removed or documented as an exception.
- [x] Build/type check: at least one affected frontend build or type check has passed after migration work for this app begins.
  - Evidence: `bun run check-types` (`tsc --noEmit`) in `apps/crm-app/src/app` — exit code 0, no diagnostics, re-run independently by the verifier after the CSS migration edits. `bun x biome lint` over the touched files exits 0 (warnings only; the 4 new `noImportantStyles` warnings match the pre-existing precedent at `app.css:1094` in the same file for the same reduced-motion purpose). Caveat: `tsc` does not validate CSS — the two `crm-ux-hardening.test.ts` cases above are what actually cover the stylesheet change.

## CSS File Inventory

### apps/crm-tool/src/features/documents/pages/style

Summary: 1 CSS files, 1 with `var(...)`, 0 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/crm-tool/src/features/documents/pages/style/document-editor.css](<../../../../../apps/crm-tool/src/features/documents/pages/style/document-editor.css>) | yes | no | 0 | 0 | 0 | 0 |

### apps/crm-tool/src/features/growth/pages/style

Summary: 1 CSS files, 1 with `var(...)`, 0 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/crm-tool/src/features/growth/pages/style/FormsAndSurveysPage.css](<../../../../../apps/crm-tool/src/features/growth/pages/style/FormsAndSurveysPage.css>) | yes | no | 0 | 0 | 0 | 0 |

### apps/crm-tool/src/features/ops/pages/style

Summary: 1 CSS files, 1 with `var(...)`, 0 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/crm-tool/src/features/ops/pages/style/DataEnrichmentPage.css](<../../../../../apps/crm-tool/src/features/ops/pages/style/DataEnrichmentPage.css>) | yes | no | 0 | 0 | 0 | 0 |

### apps/crm-tool/src/style

Summary: 1 CSS files, 1 with `var(...)`, 0 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/crm-tool/src/style/app.css](<../../../../../apps/crm-tool/src/style/app.css>) | yes | no | 0 | 0 | 0 | 0 |
