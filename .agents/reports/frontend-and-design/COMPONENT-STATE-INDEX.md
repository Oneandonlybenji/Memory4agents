# Component & State Index — `@wa-aas/ui`

Generated 2026-06-26. Source: `apps/app-shell-app/platform/ui/src/*.tsx` (package `@wa-aas/ui`).

**What "states" means here:** the `cva` variant axes (`variant` / `size` / `shape`) a component
exposes as props, plus the interactive/visual states it actually styles in source — detected from
Tailwind selectors and props: `hover:`, `focus-visible:`, `active:`/`aria-pressed`/`data-[state=on]`,
`disabled:`, `aria-invalid` (**error**), `data-[state=open/closed]`, `data-[state=checked]`/`aria-checked`,
`aria-selected`/`data-[state=active]` (**selected**), `placeholder:`/`data-[placeholder]` (**empty**),
`loading`/spinner/`aria-busy`, `read-only`.

Counts: **82** files in `@wa-aas/ui` (≈64 exported components + 11 doc/showcase surfaces).
Sibling package `@wa-aas/workspace-ui` has **115** feature composites — see the last section.

---

## Form & input controls

| Component | Variants | Sizes | States coded |
| --- | --- | --- | --- |
| `button` | default, destructive, outline, secondary, ghost, link, success, warning, info | xs, sm, default, lg, icon, icon-sm, icon-lg | hover, focus, active/pressed, disabled, **error**, **loading** |
| `input` | — | — | hover, focus, disabled, empty(placeholder) |
| `textarea` | — | — | hover, focus, disabled, empty(placeholder) |
| `input-otp` | — | — | disabled, **error** |
| `checkbox` | — | — | focus, disabled, checked |
| `radio-group` | — | — | focus, disabled, **error** |
| `switch` | — | — | focus, disabled, checked |
| `slider` | — | — | hover, focus, disabled |
| `select` | — | — | hover, focus, disabled, open/closed, empty(placeholder) |
| `toggle` | default, outline | default, sm, lg | hover, focus, active/pressed, disabled, **error** |
| `toggle-group` | (inherits `toggle`) | (inherits `toggle`) | focus |
| `label` | — | — | disabled (peer) |
| `form` | — | — | **error** (field validation) |
| `date-picker` | — | — | hover, focus, disabled |
| `calendar` | — | — | hover, focus, disabled, selected |
| `checkout-form` | — | — | disabled |

## Status, feedback & loading

| Component | Variants | States coded |
| --- | --- | --- |
| `alert` | default, destructive, success, warning, info | — (static surface) |
| `badge` | default, secondary, destructive, outline, success, warning, info · sizes sm/default/lg · shapes default/pill | hover, focus, **error** |
| `progress` | — | (value-driven; no interactive states) |
| `skeleton` | — | (loading placeholder) |
| `spinner` | — | **loading** |
| `sonner` (toast) | — | — |
| `motion` | — | **loading** |
| `workspace-loader-bar` | — | — |
| `workspace-loading-card` | — | **loading** |
| `workspace-shell-loading` | — | **loading** |
| `lazy-chart` | — | **loading** |
| `image-with-fallback` / `ImageWithFallback` | — | **loading** (fallback on error) |
| `AppRouteStatusNotice` | — | — |

## Overlays & popovers

| Component | States coded |
| --- | --- |
| `dialog` | hover, focus, disabled, open/closed |
| `alert-dialog` | open/closed |
| `sheet` | hover, focus, disabled, open/closed |
| `drawer` | open/closed |
| `modal` / `custom-modal` | hover |
| `popover` | open/closed |
| `hover-card` | open/closed |
| `tooltip` | open/closed |
| `dropdown-menu` | focus, disabled, open/closed |
| `context-menu` | focus, disabled, open/closed |
| `menubar` | focus, disabled, open/closed |
| `command` (palette) | disabled, empty |

## Navigation & disclosure

| Component | Variants | States coded |
| --- | --- | --- |
| `navigation-menu` | — | hover, focus, disabled, open/closed |
| `tabs` | — | focus, disabled, selected |
| `breadcrumb` | — | hover, disabled |
| `pagination` | — | (link states via `button`) |
| `sidebar` | variant: default, outline · size: default, sm, lg | hover, focus, active/pressed, disabled, open/closed |
| `accordion` | — | hover, focus, disabled, open/closed |
| `collapsible` | — | open/closed (Radix) |

## Data display & layout

| Component | States coded |
| --- | --- |
| `table` | hover, selected (row) |
| `card` | — |
| `avatar` | — (fallback) |
| `separator` | — |
| `aspect-ratio` | — |
| `scroll-area` | focus |
| `resizable` | focus |
| `carousel` | disabled (prev/next) |
| `chart` / `mini-area-chart` / `mini-donut` | — (data-driven) |
| `cart-summary` / `pricing-table` / `checkout-form` | active/pressed (pricing-table) |
| `launchpad-brand` / `asset-slots` / `image-tooltips` | hover/focus/disabled (image-tooltips) |
| `mobile-keyboard-provider` | — (provider) |

## Onboarding / misc

| Component | States coded |
| --- | --- |
| `OnboardingTooltip` | disabled |
| `OnboardingMilestoneLink` | — |
| `WorkspaceWelcomeCard` | — |
| `AccountSwitcher` | hover, focus, disabled, loading, open/closed |

## Design-system documentation surfaces (not shipped UI primitives)

These render the living style guide rather than being reusable controls:
`AccessibilityGuide`, `AvatarLibrary`, `ColorPalette`, `ComponentShowcase`, `FullLibrary`,
`IconLibrary`, `SpacingSystem`, `ThemeConfiguration`, `ThemeSettings`, `TypographySystem`,
`ViewportsGuide`.

---

## `@wa-aas/workspace-ui` — 115 feature composites

`apps/app-shell-app/platform/workspace-ui/src/*.tsx`. These are app-level composites, **not** styled
with `cva` variant axes — their "states" are data states (loading / empty / error / saving) handled
ad hoc per component, not a shared variant API. By shape: **31 `*Modal`**, 5 `*Manager`, 4 `*Card`,
2 `*Notice`, 2 `*List`, plus portals/banners/tabs/charts (e.g. `ClientPortal`, `CookiesBanner`,
`DataTableWithPagination`, `*TabEnhanced` chart tabs).

If you want per-component data-state coverage for these (which modals show loading/error/empty),
that's a separate, deeper audit — flag it and I'll run it.

---

### How this was generated
Deterministic extraction over each `.tsx`: balanced-brace parse of `cva({ variants: {...} })` for the
variant axes, plus regex detection of state selectors/props listed at the top. Re-run:
`node <scratchpad>/extract.mjs apps/app-shell-app/platform/ui/src`.
