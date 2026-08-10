# Game App Tokenization Checklist

Reconciliation status 2026-07-26: this Shellscrolls checklist now follows the current checkout source root `apps/game-app`, not the retired `apps/game` path. The generated source artifact is [design_system/checklists/app-tokenization/apps/game-app.md](<../../../../../../design_system/checklists/app-tokenization/apps/game-app.md>).

Tokenized means app CSS uses base, semantic, or app-scoped CSS custom properties for colors, gradients, spacing, sizing, radius, shadows, typography, motion, opacity, and z-index. Remaining raw values must be either migrated or documented as deliberate exceptions in this checklist.

## Current Token Coverage

- CSS files: 2
- Files with `var(...)`: 1
- App token/theme files: 0
- App custom property declarations: 72
- Raw color count: 0 (0 outside app token/theme files)
- Raw unit count: 0 (0 outside app token/theme files)
- Raw effect count: 0 (0 outside app token/theme files)
- Raw typography count: 0 (0 outside app token/theme files)

Evidence: [design_system/checklists/app-tokenization/apps/game-app.md](<../../../../../../design_system/checklists/app-tokenization/apps/game-app.md>), [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>), and [apps/game-app/src/app/style/index.css](<../../../../../../apps/game-app/src/app/style/index.css>).

## Required Tokenization Tasks

- [x] Color values are tokenized for Game CSS; generated audit reports 0 raw colors. Evidence: [design_system/checklists/app-tokenization/apps/game-app.md](<../../../../../../design_system/checklists/app-tokenization/apps/game-app.md>) and [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>).
- [x] Surface values are mapped through Game semantic tokens and app-scoped variables. Evidence: [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>) and [apps/game-app/src/app/style/index.css](<../../../../../../apps/game-app/src/app/style/index.css>).
- [x] Spacing and sizing values are tokenized; the remaining `100%` edit width and 55rem compact breakpoint were moved to app-scoped variables. Evidence: [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>) and [design_system/checklists/app-tokenization/apps/game-app.md](<../../../../../../design_system/checklists/app-tokenization/apps/game-app.md>).
- [x] Radius values are tokenized; generated audit reports 0 raw units. Evidence: [design_system/checklists/app-tokenization/apps/game-app.md](<../../../../../../design_system/checklists/app-tokenization/apps/game-app.md>) and [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>).
- [x] Shadow and effect values are tokenized or absent; generated audit reports 0 raw effects. Evidence: [design_system/checklists/app-tokenization/apps/game-app.md](<../../../../../../design_system/checklists/app-tokenization/apps/game-app.md>).
- [x] Typography values are tokenized; generated audit reports 0 raw typography declarations. Evidence: [design_system/checklists/app-tokenization/apps/game-app.md](<../../../../../../design_system/checklists/app-tokenization/apps/game-app.md>) and [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>).
- [x] Motion values are tokenized and reduced-motion handling now covers Game button and sidebar transitions. Evidence: [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>).
- [x] Z-index and opacity values are tokenized or absent; generated audit reports 0 raw effects. Evidence: [design_system/checklists/app-tokenization/apps/game-app.md](<../../../../../../design_system/checklists/app-tokenization/apps/game-app.md>).
- [x] Accessibility states cover focus-visible, reduced-motion, and forced-colors handling in Game CSS. Evidence: [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>).

## App-Scoped Token Plan

- [x] Existing base and semantic tokens are reused through the app-shell Game stylesheet import. Evidence: [apps/game-app/src/app/style/index.css](<../../../../../../apps/game-app/src/app/style/index.css>) and [apps/app-shell-app/platform/app-shell/src/style/game/index.css](<../../../../../../apps/app-shell-app/platform/app-shell/src/style/game/index.css>).
- [x] Broad primitive and semantic additions remain in design-system-owned token sources. Evidence: [design_system/base/tokens](<../../../../../../design_system/base/tokens>) and [apps/app-shell-app/platform/app-shell/src/style/game/tokens.css](<../../../../../../apps/app-shell-app/platform/app-shell/src/style/game/tokens.css>).
- [x] App-only layout values live in the Game CSS entrypoint instead of a duplicate tokenized copy. Evidence: [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>).
- [x] Base generated token staging is not widened from this checklist; no direct production dependency was added on `design_system/base/tokens/generated`. Evidence: [design_system/base/tokens/generated](<../../../../../../design_system/base/tokens/generated>) and [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>).
- [x] Remaining raw visual value exceptions are empty because the generated Game audit reports 0 raw colors, units, effects, and typography. Evidence: [design_system/checklists/app-tokenization/apps/game-app.md](<../../../../../../design_system/checklists/app-tokenization/apps/game-app.md>).

## Documented Raw Value Exceptions

| File | Area | Raw Value | Reason | Owner |
| --- | --- | --- | --- | --- |
| _None_ | | | | |

## Acceptance Checklist

- [x] Import integrity: Game CSS entrypoint imports the shared Game app-shell stylesheet before local app CSS. Evidence: [apps/game-app/src/app/style/index.css](<../../../../../../apps/game-app/src/app/style/index.css>) and `bun run --cwd apps/game-app/src/app build`.
- [ ] Visual parity: representative desktop and mobile screens still need browser review after token migration. Not closed in this pass because no before/after capture was produced.
- [x] Reduced motion: Game button and sidebar transitions respect `prefers-reduced-motion`. Evidence: [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>).
- [x] Forced colors: interactive and text-heavy Game surfaces have forced-colors border/background/text mappings. Evidence: [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>).
- [x] Raw value audit: `bun run index:app-tokenization:check` passed after regeneration and Game reports 0 raw values. Evidence: [design_system/checklists/app-tokenization/apps/game-app.md](<../../../../../../design_system/checklists/app-tokenization/apps/game-app.md>).
- [x] Build/type check: `bun run --cwd apps/game-app/src/app check-types` and `bun run --cwd apps/game-app/src/app build` passed after the CSS changes. Evidence: [apps/game-app/src/app/package.json](<../../../../../../apps/game-app/src/app/package.json>).

## CSS File Inventory

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/game-app/src/app/style/app.css](<../../../../../../apps/game-app/src/app/style/app.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | [apps/game-app/src/app/style/index.css](<../../../../../../apps/game-app/src/app/style/index.css>) | no | no | 0 | 0 | 0 | 0 |
