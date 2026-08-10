# Front End App Tokenization Checklist

Reconciliation status 2026-07-26: this Shellscrolls checklist now follows the current checkout source root `apps/front-end/src/app`. The previous `projects/wa-aas/src` root is absent in this checkout. The generated source artifact is [design_system/checklists/app-tokenization/apps/front-end.md](<../../../../../../design_system/checklists/app-tokenization/apps/front-end.md>).

Tokenized means app CSS uses base, semantic, or app-scoped CSS custom properties for colors, gradients, spacing, sizing, radius, shadows, typography, motion, opacity, and z-index. Remaining raw values must be either migrated or documented as deliberate exceptions in this checklist.

## Current Token Coverage

- CSS files: 1
- Files with `var(...)`: 1
- App token/theme files: 0
- App custom property declarations: 58
- Raw color count: 0 (0 outside app token/theme files)
- Raw unit count: 0 (0 outside app token/theme files)
- Raw effect count: 0 (0 outside app token/theme files)
- Raw typography count: 0 (0 outside app token/theme files)

Evidence: [design_system/checklists/app-tokenization/apps/front-end.md](<../../../../../../design_system/checklists/app-tokenization/apps/front-end.md>) and [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>).

## Required Tokenization Tasks

- [x] Color values are tokenized for Front End CSS; generated audit reports 0 raw colors. Evidence: [design_system/checklists/app-tokenization/apps/front-end.md](<../../../../../../design_system/checklists/app-tokenization/apps/front-end.md>) and [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>).
- [x] Surface values are mapped through design-system semantic tokens and app-scoped variables. Evidence: [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>).
- [x] Spacing and sizing values are tokenized; the compact breakpoint is an app-scoped variable. Evidence: [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>) and [design_system/checklists/app-tokenization/apps/front-end.md](<../../../../../../design_system/checklists/app-tokenization/apps/front-end.md>).
- [x] Radius values are tokenized; generated audit reports 0 raw units. Evidence: [design_system/checklists/app-tokenization/apps/front-end.md](<../../../../../../design_system/checklists/app-tokenization/apps/front-end.md>).
- [x] Shadow and effect values are tokenized or absent; generated audit reports 0 raw effects. Evidence: [design_system/checklists/app-tokenization/apps/front-end.md](<../../../../../../design_system/checklists/app-tokenization/apps/front-end.md>).
- [x] Typography values are tokenized; generated audit reports 0 raw typography declarations. Evidence: [design_system/checklists/app-tokenization/apps/front-end.md](<../../../../../../design_system/checklists/app-tokenization/apps/front-end.md>) and [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>).
- [x] Motion values are tokenized and reduced-motion handling disables the public loading sweep. Evidence: [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>).
- [x] Z-index and opacity values are tokenized or absent; generated audit reports 0 raw effects. Evidence: [design_system/checklists/app-tokenization/apps/front-end.md](<../../../../../../design_system/checklists/app-tokenization/apps/front-end.md>).
- [x] Accessibility states cover reduced-motion and forced-colors handling in Front End CSS. Evidence: [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>).

## App-Scoped Token Plan

- [x] Existing base and semantic tokens are imported from the design-system base token source. Evidence: [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>) and [design_system/base/tokens](<../../../../../../design_system/base/tokens>).
- [x] Broad primitive and semantic additions remain in design-system-owned token sources. Evidence: [design_system/base/tokens](<../../../../../../design_system/base/tokens>) and [design_system/base/themes](<../../../../../../design_system/base/themes>).
- [x] App-only layout values live in the Front End CSS entrypoint instead of a duplicate tokenized copy. Evidence: [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>).
- [x] Base generated token staging is not widened from this checklist; no direct production dependency was added on `design_system/base/tokens/generated`. Evidence: [design_system/base/tokens/generated](<../../../../../../design_system/base/tokens/generated>) and [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>).
- [x] Remaining raw visual value exceptions are empty because the generated Front End audit reports 0 raw colors, units, effects, and typography. Evidence: [design_system/checklists/app-tokenization/apps/front-end.md](<../../../../../../design_system/checklists/app-tokenization/apps/front-end.md>).

## Documented Raw Value Exceptions

| File | Area | Raw Value | Reason | Owner |
| --- | --- | --- | --- | --- |
| _None_ | | | | |

## Acceptance Checklist

- [x] Import integrity: Front End layout imports the current CSS entrypoint and no duplicate tokenized copy was created. Evidence: [apps/front-end/src/app/layout.next.tsx](<../../../../../../apps/front-end/src/app/layout.next.tsx>) and [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>).
- [ ] Visual parity: representative desktop and mobile screens still need browser review after token migration. Not closed in this pass because no before/after capture was produced.
- [x] Reduced motion: public loading sweep respects `prefers-reduced-motion`. Evidence: [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>).
- [x] Forced colors: public page, navigation, route status, actions, and loading surfaces have forced-colors mappings. Evidence: [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>).
- [x] Raw value audit: `bun run index:app-tokenization:check` passed after regeneration and Front End reports 0 raw values. Evidence: [design_system/checklists/app-tokenization/apps/front-end.md](<../../../../../../design_system/checklists/app-tokenization/apps/front-end.md>).
- [x] Build/type check: `bun run --cwd apps/front-end/src/app check-types` passed after the CSS and manifest import changes. `bun run --cwd apps/front-end/src/app build` still exits with a generic Next worker code 1 after successful webpack compile, so production build is not claimed as green evidence. Evidence: [apps/front-end/src/app/package.json](<../../../../../../apps/front-end/src/app/package.json>).

## CSS File Inventory

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/front-end/src/app/globals.css](<../../../../../../apps/front-end/src/app/globals.css>) | yes | no | 0 | 0 | 0 | 0 |
