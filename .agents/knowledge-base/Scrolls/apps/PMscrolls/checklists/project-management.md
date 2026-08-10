# Project Management App Tokenization Checklist

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **0/20 (0%), 20 open.** State: **active**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Tracks strict tokenization work for CSS under `apps/project-management`. The CSS files listed here are canonical migration targets; do not create duplicate tokenized copies.

Tokenized means app CSS uses base, semantic, or app-scoped CSS custom properties for colors, gradients, spacing, sizing, radius, shadows, typography, motion, opacity, and z-index. Remaining raw values must be either migrated or documented as deliberate exceptions in this checklist.

## Current Token Coverage

- CSS files: 1
- Files with `var(...)`: 1
- App token/theme files: 0
- App custom property declarations: 70
- Raw color count: 0 (0 outside app token/theme files)
- Raw unit count: 70 (70 outside app token/theme files)
- Raw effect count: 0 (0 outside app token/theme files)
- Raw typography count: 2 (2 outside app token/theme files)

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

### apps/project-management-app/src/style

Summary: 1 CSS files, 1 with `var(...)`, 0 token/theme files, 0 raw colors, 70 raw units, 0 raw effects, 2 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [ ] | [apps/project-management-app/src/style/app.css](<../../../../../apps/project-management-app/src/style/app.css>) | yes | no | 0 | 70 | 0 | 2 |
