# Finance App App Tokenization Checklist

Tracks strict tokenization work for CSS under `apps/finance-app`. The CSS files listed here are canonical migration targets; do not create duplicate tokenized copies.

Tokenized means app CSS uses base, semantic, or app-scoped CSS custom properties for colors, gradients, spacing, sizing, radius, shadows, typography, motion, opacity, and z-index. Remaining raw values must be either migrated or documented as deliberate exceptions in this checklist.

## Finance Styling Repair — 2026-08-01

- [x] Confirm the Finance style owner, preserve the clean worktree baseline, and start the current checkout on an isolated port.
  - Evidence: `libraries/platform/app-shell/src/style/finance` owns the Finance theme; the current checkout is running at `http://127.0.0.1:3104/finance/?dataSource=seed` because port `3004` was serving a stale build.
- [x] Capture the existing desktop and narrow visual states before editing.
  - Evidence: `output/playwright/finance-styling-before-desktop.png` and `output/playwright/finance-styling-before-mobile.png`.
- [x] Restore light-theme mobile header contrast and keep the desktop header controls from crowding the Finance title.
  - Evidence: mobile menu/search inherit the semantic muted foreground; the mobile header uses the compact brand and suppresses lower-priority snapshot/theme controls; the desktop search trigger collapses to 40 px below the wide breakpoint.
- [x] Strengthen the Finance workbench hierarchy, metric readability, and narrow-screen card flow using existing semantic tokens.
  - Evidence: the page heading renders at 24 px/600, KPI values at 22 px/700 with tabular numerals, and KPI columns resolve to 1/2/4/5 across the existing breakpoints.
- [x] Verify types/build, reduced motion, forced colors, desktop layout, and 320/375/414/768 px responsive states.
  - Evidence: `bun run --cwd apps/finance-app/src/app check-types`; focused Biome lint for `FinanceHeader.tsx`; browser proof at 320/375/414/768/1440 px with no horizontal overflow; dark, reduced-motion, and forced-colors emulation; computed changed-color contrast from 3.20:1 for status icons to 19.80:1 for metric text.
  - Captures: `output/playwright/finance-styling-after-desktop.png`, `finance-styling-after-375.png`, `finance-styling-after-768.png`, `finance-styling-after-dark.png`, and `finance-styling-after-forced-colors.png`.
  - Existing lane debt: app-wide `bun run --cwd apps/finance-app/src/app lint` still reports unrelated diagnostics in pre-existing modal, test, and declaration files; the changed header file passes focused lint.

## Current Token Coverage

- CSS files: 1
- Files with `var(...)`: 1
- App token/theme files: 0
- App custom property declarations: 5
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
- [x] Reduced motion: transitions and animations respect `prefers-reduced-motion` where motion exists.
- [x] Forced colors: interactive and text-heavy surfaces remain legible under `forced-colors: active`.
- [x] Raw value audit: every remaining raw visual value is either removed or documented as an exception.
- [x] Build/type check: at least one affected frontend build or type check has passed after migration work for this app begins.

## CSS File Inventory

### apps/finance-app/src/style

Summary: 1 CSS files, 1 with `var(...)`, 0 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/finance-app/src/style/app.css](<../../../../../apps/finance-app/src/style/app.css>) | yes | no | 0 | 0 | 0 | 0 |
