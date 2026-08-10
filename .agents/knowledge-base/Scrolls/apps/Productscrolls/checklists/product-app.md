# Product App App Tokenization Checklist

Tracks strict tokenization work for CSS under `apps/product-app`. The CSS files listed here are canonical migration targets; do not create duplicate tokenized copies.

Tokenized means app CSS uses base, semantic, or app-scoped CSS custom properties for colors, gradients, spacing, sizing, radius, shadows, typography, motion, opacity, and z-index. Remaining raw values must be either migrated or documented as deliberate exceptions in this checklist.

## Current Token Coverage

- CSS files: 16
- Files with `var(...)`: 4
- App token/theme files: 3
- App custom property declarations: 460
- Raw color count: 0 (0 outside app token/theme files)
- Raw unit count: 27 (27 outside app token/theme files)
- Raw effect count: 0 (0 outside app token/theme files)
- Raw typography count: 0 (0 outside app token/theme files)

## Required Tokenization Tasks

- [ ] Color: replace raw hex, rgb(a), hsl(a), oklch, lab, lch, and raw gradient stops with base, semantic, or app-scoped tokens.
- [ ] Surface: map backgrounds, foregrounds, borders, dividers, overlays, and focus rings to semantic or app-local surface tokens.
- [ ] Spacing and sizing: replace reusable px, rem, em, viewport, percentage, grid, and container units with spacing, size, or layout tokens where they express visual rhythm.
- [ ] Radius: replace raw border radius values with base radius tokens or documented app-local radius tokens.
- [ ] Shadow: replace box-shadow, text-shadow, filter shadow, and elevation values with shadow tokens.
- [ ] Typography: replace raw font family, font size, font weight, line height, and letter spacing values with typography tokens.
- [ ] Motion: replace transition and animation durations, easing, and repeated keyframe timing values with motion tokens.
- [ ] Z-index and opacity: replace numeric stacking and alpha values with z-index and opacity tokens.
- [ ] Accessibility states: token-map focus, hover, active, disabled, selected, error, success, reduced-motion, and forced-colors states.

## App-Scoped Token Plan

- [ ] Reuse existing base tokens before adding app tokens.
- [ ] Keep broad primitive and semantic additions in `design_system/base/tokens` or `design_system/base/themes`.
- [ ] Keep app-only values in the nearest existing app `tokens.css`, `theme.css`, `palette.css`, or CSS entrypoint.
- [ ] Do not use generated token names from `design_system/base/tokens/generated` directly in production app CSS.
- [ ] Record every remaining raw value exception below with file, selector/property, reason, and owner.

## Documented Raw Value Exceptions

| File | Selector or Property | Raw Value | Reason | Owner |
| --- | --- | --- | --- | --- |
| _None yet_ | | | | |

## Acceptance Checklist

- [ ] Import integrity: CSS entrypoints still import in the expected app style order and no duplicate tokenized copy files were introduced.
- [ ] Visual parity: representative desktop and mobile screens were reviewed before and after token migration.
- [ ] Reduced motion: transitions and animations respect `prefers-reduced-motion` where motion exists.
- [ ] Forced colors: interactive and text-heavy surfaces remain legible under `forced-colors: active`.
- [ ] Raw value audit: every remaining raw visual value is either removed or documented as an exception.
- [ ] Build/type check: at least one affected frontend build or type check has passed after migration work for this app begins.

## CSS File Inventory

### apps/product-app/src/style

Summary: 1 CSS files, 1 with `var(...)`, 0 token/theme files, 0 raw colors, 27 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [ ] | [apps/product-app/src/style/app.css](<../../../../../apps/product-app/src/style/app.css>) | yes | no | 0 | 27 | 0 | 0 |

### apps/product-app/src/style/offer-creation

Summary: 5 CSS files, 1 with `var(...)`, 1 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/product-app/src/style/offer-creation/fonts.css](<../../../../../apps/product-app/src/style/offer-creation/fonts.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/product-app/src/style/offer-creation/globals.css](<../../../../../apps/product-app/src/style/offer-creation/globals.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/product-app/src/style/offer-creation/index.css](<../../../../../apps/product-app/src/style/offer-creation/index.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/product-app/src/style/offer-creation/tailwind.css](<../../../../../apps/product-app/src/style/offer-creation/tailwind.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/product-app/src/style/offer-creation/theme.css](<../../../../../apps/product-app/src/style/offer-creation/theme.css>) | yes | yes | 0 | 0 | 0 | 0 |

### apps/product-app/src/style/offer-management

Summary: 5 CSS files, 1 with `var(...)`, 1 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/product-app/src/style/offer-management/fonts.css](<../../../../../apps/product-app/src/style/offer-management/fonts.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/product-app/src/style/offer-management/globals.css](<../../../../../apps/product-app/src/style/offer-management/globals.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/product-app/src/style/offer-management/index.css](<../../../../../apps/product-app/src/style/offer-management/index.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/product-app/src/style/offer-management/tailwind.css](<../../../../../apps/product-app/src/style/offer-management/tailwind.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/product-app/src/style/offer-management/theme.css](<../../../../../apps/product-app/src/style/offer-management/theme.css>) | yes | yes | 0 | 0 | 0 | 0 |

### apps/product-app/src/style/tracking-app

Summary: 5 CSS files, 1 with `var(...)`, 1 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/product-app/src/style/tracking-app/fonts.css](<../../../../../apps/product-app/src/style/tracking-app/fonts.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/product-app/src/style/tracking-app/globals.css](<../../../../../apps/product-app/src/style/tracking-app/globals.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/product-app/src/style/tracking-app/index.css](<../../../../../apps/product-app/src/style/tracking-app/index.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/product-app/src/style/tracking-app/tailwind.css](<../../../../../apps/product-app/src/style/tracking-app/tailwind.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/product-app/src/style/tracking-app/theme.css](<../../../../../apps/product-app/src/style/tracking-app/theme.css>) | yes | yes | 0 | 0 | 0 | 0 |
