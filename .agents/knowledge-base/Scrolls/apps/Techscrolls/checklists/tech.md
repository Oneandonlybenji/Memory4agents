# Tech App Tokenization Checklist

Tracks strict tokenization work for CSS under `apps/tech`. The CSS files listed here are canonical migration targets; do not create duplicate tokenized copies.

Tokenized means app CSS uses base, semantic, or app-scoped CSS custom properties for colors, gradients, spacing, sizing, radius, shadows, typography, motion, opacity, and z-index. Remaining raw values must be either migrated or documented as deliberate exceptions in this checklist.

## Current Token Coverage

- CSS files: 4
- Files with `var(...)`: 3
- App token/theme files: 0
- App custom property declarations: 118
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
- [ ] Visual parity: representative desktop and mobile screens were reviewed before and after token migration.
- [ ] Reduced motion: transitions and animations respect `prefers-reduced-motion` where motion exists.
- [ ] Forced colors: interactive and text-heavy surfaces remain legible under `forced-colors: active`.
- [x] Raw value audit: every remaining raw visual value is either removed or documented as an exception.
- [ ] Build/type check: at least one affected frontend build or type check has passed after migration work for this app begins.

## CSS File Inventory

### apps/tech/src/style

Summary: 4 CSS files, 3 with `var(...)`, 0 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/tech/src/style/app.css](<../../../../../apps/tech/src/style/app.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | [apps/tech/src/style/index.css](<../../../../../apps/tech/src/style/index.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/tech/src/style/micro-app.css](<../../../../../apps/tech/src/style/micro-app.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | [apps/tech/src/style/sandbox.css](<../../../../../apps/tech/src/style/sandbox.css>) | yes | no | 0 | 0 | 0 | 0 |
