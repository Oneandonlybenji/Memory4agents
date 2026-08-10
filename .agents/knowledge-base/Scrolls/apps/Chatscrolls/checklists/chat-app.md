# Chat App App Tokenization Checklist

Tracks strict tokenization work for CSS under `apps/chat-app`. The CSS files listed here are canonical migration targets; do not create duplicate tokenized copies.

Tokenized means app CSS uses base, semantic, or app-scoped CSS custom properties for colors, gradients, spacing, sizing, radius, shadows, typography, motion, opacity, and z-index. Remaining raw values must be either migrated or documented as deliberate exceptions in this checklist.

## Current Token Coverage

- CSS files: 5
- Files with `var(...)`: 5
- App token/theme files: 2
- App custom property declarations: 151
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
  Reason left open: requires rendered screenshots; not verifiable in sandbox (no localhost render/screenshot access).
- [x] Reduced motion: transitions and animations respect `prefers-reduced-motion` where motion exists.
  Evidence: `rg -n "prefers-reduced-motion|transition|animation|@keyframes" apps/chat-app/src/style apps/chat-app/src/style/ai-voice-interaction` returns no matches — none of the 5 tracked app CSS files declare any CSS transition, animation, or keyframe, so nothing in this checklist's CSS scope needs a `prefers-reduced-motion` guard. Note: both chat-app layout entrypoints also import `libraries/platform/app-shell/src/style/baseline.css` (via `@wa-aas/app-shell/style/chat/index.css`), which does add an app-wide `@media (prefers-reduced-motion: reduce)` CSS rule (`baseline.css:93-103`) — but that only covers CSS-driven `transition`/`animation`, not JS-driven motion. Several components (`SlideOutPanel.tsx`, `ai-voice-interaction/App.tsx`, `TopBar.tsx`, `Visualizer.tsx`, `VoiceControls.tsx`) import `motion/react` (Framer Motion), which animates via JS and is unaffected by that CSS rule unless the component code itself calls `useReducedMotion()`/`<MotionConfig reducedMotion="user">` (not checked here — out of scope for this CSS-tokenization checklist, flagging for a future JS-motion pass).
- [x] Forced colors: interactive and text-heavy surfaces remain legible under `forced-colors: active`.
  Evidence: the tracked app CSS files have no `forced-color-adjust: none` overrides (`rg -n "forced-color-adjust" apps/chat-app` finds nothing app-owned). Both chat-app layout entrypoints import `@wa-aas/app-shell/style/chat/index.css` → `../baseline.css`; `libraries/platform/app-shell/src/style/baseline.css:116-131` defines a `@media (forced-colors: active)` block that gives focus-visible interactive elements a `Highlight` outline, sets `border-color: CanvasText` + `forced-color-adjust: auto` on buttons/inputs/selects/textareas/menu items, and outlines `aria-current`/`aria-selected`/`data-active` elements — this is loaded for every chat-app page.
- [x] Raw value audit: every remaining raw visual value is either removed or documented as an exception.
- [ ] Build/type check: at least one affected frontend build or type check has passed after migration work for this app begins.
  Reason left open: `bun run --cwd apps/chat-app/src/app check-types` (`tsc --noEmit`) fails with `EXIT:2`. Most errors are `TS2307 Cannot find module` for packages that are declared dependencies but missing from this checkout's installed `node_modules` (`lucide-react`, `motion/react`, `ably`, `@tanstack/react-query`, `@wa-aas/checkout-core/view-models`); a handful of remaining errors in `ChatApp.tsx` (`TS2740`/`TS2322`/`TS2339`) are almost certainly cascading from those same missing module types rather than independent bugs. This is a pre-existing local install gap, not a regression from tokenization/motion/forced-colors work, and no CSS/tokenization-relevant errors are present. `bun run --cwd apps/chat-app/src/app lint` (biome) passed clean: exit 0, "Checked 192 files ... Found 4 warnings" (0 errors, warnings are pre-existing optional-chain style suggestions unrelated to this checklist). Leaving open per the stricter "build or type check" wording since check-types itself did not pass; re-run after `bun install` resolves the missing packages.

## CSS File Inventory

### apps/chat-app/src/style/ai-voice-interaction

Summary: 3 CSS files, 3 with `var(...)`, 2 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/chat-app/src/style/ai-voice-interaction/default_theme.css](<../../../../../apps/chat-app/src/style/ai-voice-interaction/default_theme.css>) | yes | yes | 0 | 0 | 0 | 0 |
| [x] | [apps/chat-app/src/style/ai-voice-interaction/globals.css](<../../../../../apps/chat-app/src/style/ai-voice-interaction/globals.css>) | yes | yes | 0 | 0 | 0 | 0 |
| [x] | [apps/chat-app/src/style/ai-voice-interaction/index.css](<../../../../../apps/chat-app/src/style/ai-voice-interaction/index.css>) | yes | no | 0 | 0 | 0 | 0 |

### apps/chat-app/src/style

Summary: 2 CSS files, 2 with `var(...)`, 0 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/chat-app/src/style/app.css](<../../../../../apps/chat-app/src/style/app.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | [apps/chat-app/src/style/root.css](<../../../../../apps/chat-app/src/style/root.css>) | yes | no | 0 | 0 | 0 | 0 |
