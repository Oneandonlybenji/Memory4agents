# UI Component Coverage

This package treats `apps/app-shell-app/shell_components` as the canonical source until the component files move into package-owned source. `component-coverage.json` is the enforceable manifest for story, API, accessibility, keyboard, motion, and visual coverage.

## Required Story Matrix

Each exported component below is covered by the standard story matrix: default, variants, sizes, disabled, invalid, loading, focus-visible, dark, high-contrast, and responsive. Cases that do not apply to a component are documented as not applicable in the manifest by component kind.

## Required API Sections

Each component API entry covers props, slots, keyboard behavior, accessibility expectations, usage guidance, and anti-patterns. Components that wrap Radix, Vaul, Recharts, or native elements forward the underlying primitive props unless a local prop is documented.

## Automated Checks

The package contract tests verify that every public component export appears in this document and in `component-coverage.json`. They also enforce modal primitive hardening, icon-only button naming, minimum interactive target sizes, raw generated color token bans in production component code, a11y metadata, forced-colors visual coverage, and reduced-motion coverage.

## Component API Table

| Component | Props | Slots | Keyboard And Accessibility | Usage Guidance | Anti-Patterns |
| --- | --- | --- | --- | --- | --- |
| `accordion` | Radix accordion props plus local class names. | root, item, trigger, content. | APG accordion keys and focus states. | Use for related collapsible sections. | Do not nest unrelated navigation trees. |
| `alert-dialog` | Radix alert dialog props plus button variants. | root, trigger, portal, overlay, content, title, description, action, cancel. | Focus trap, accessible name, Escape policy, confirm action. | Use for destructive or blocking confirmations. | Do not use for passive status messages. |
| `alert` | Native div props and variant classes. | root, title, description. | Status semantics when used with role/status. | Use for inline feedback near the cause. | Do not hide actionable errors in color alone. |
| `aspect-ratio` | Radix aspect ratio props. | root. | Not interactive. | Use for fixed media framing. | Do not force content that needs intrinsic height. |
| `asset-slots` | Asset slot props for media states. | root, image, fallback, action. | Fallbacks must keep text alternatives. | Use for product/media placeholders. | Do not ship decorative placeholders without alt handling. |
| `avatar` | Radix avatar props and image/fallback props. | root, image, fallback. | Fallback text must identify the entity. | Use for people, teams, or objects. | Do not use initials as the only label when ambiguous. |
| `badge` | Variant props plus native span props. | root. | Static status text. | Use for compact status and metadata. | Do not use as the only control affordance. |
| `breadcrumb` | Native navigation/link props and `asChild`. | nav, list, item, link, page, separator, ellipsis. | Landmark label and link navigation. | Use for hierarchical page location. | Do not use for process steps. |
| `button` | Variant, size, `asChild`, and native button props. | root. | Enter/Space activation, focus-visible ring, icon-only accessible name. | Use for direct commands. | Do not use links for commands or icon-only buttons without names. |
| `calendar` | DayPicker props and local class overrides. | root, months, month, day, nav. | Grid keyboard navigation and selected states. | Use inside date pickers or date filters. | Do not remove visible selected/focus states. |
| `card` | Native div props. | root, header, title, description, content, footer, action. | Not interactive unless children are. | Use to group one repeated object. | Do not nest cards inside cards. |
| `carousel` | Carousel root, API, and navigation props. | root, content, item, previous, next. | Arrow navigation and named controls. | Use for ordered horizontal content. | Do not hide critical content behind auto-rotation. |
| `chart` | Chart config and Recharts wrapper props. | container, tooltip, legend, style. | Tooltip content must remain reachable and readable. | Use semantic chart tokens and labels. | Do not encode data by color alone. |
| `checkbox` | Radix checkbox props. | root, indicator. | Space toggles checked state. | Use for independent binary choices. | Do not use for mutually exclusive choices. |
| `collapsible` | Radix collapsible props. | root, trigger, content. | Enter/Space toggles disclosure. | Use for optional detail sections. | Do not hide required form fields in collapsed regions. |
| `command` | Command palette and dialog props. | dialog, input, list, item, group, separator, shortcut. | Combobox/list keyboard behavior. | Use for search and command execution. | Do not use as a replacement for primary navigation. |
| `context-menu` | Radix context menu props. | root, trigger, content, item, checkbox item, radio item, submenu. | Menu keyboard behavior and Escape close. | Use for contextual secondary actions. | Do not hide required actions only in a context menu. |
| `custom-modal` | Open state, close callback, title/subtitle, size, header/body classes. | overlay, content, title, description, close, body. | Radix dialog focus trap, name, description, Escape, focus restore. | Use when the standard modal needs layout customization. | Do not bypass the dialog primitive. |
| `date-picker` | Date, range, clearable, disabled, and disabled-date props. | trigger, popover, calendar, clear action. | Trigger is keyboard reachable; popover closes with Escape and calendar keeps grid navigation. | Use for date and date-range fields. | Do not use without a visible label or equivalent field context. |
| `dialog` | Radix dialog props and close-button option. | root, trigger, portal, overlay, content, title, description, footer, close. | Dialog focus management and accessible naming. | Use for interruptive workflows. | Do not render unnamed dialog content. |
| `drawer` | Vaul drawer props. | root, trigger, portal, overlay, content, header, footer, title, description, close. | Dialog-style focus management and Escape close. | Use for edge panels and mobile sheets. | Do not put page-level navigation in transient drawers. |
| `dropdown-menu` | Radix dropdown menu props. | root, trigger, content, item, checkbox item, radio item, label, separator, shortcut, submenu. | APG menu keyboard behavior. | Use for compact action sets. | Do not use for long forms. |
| `form` | React Hook Form provider and field props. | provider, field, item, label, control, description, message. | Labels, descriptions, invalid states, and messages must be wired. | Use for validated form fields. | Do not detach labels from controls. |
| `hover-card` | Radix hover card props. | root, trigger, content. | Hover/focus open and Escape close. | Use for supplementary previews. | Do not put required actions only in hover content. |
| `image-tooltips` | Hotspot, overlay, and before/after slider props. | overlay, hotspot, tooltip, slider, divider, handle. | Hotspots are named buttons; slider has ARIA value and arrow keys. | Use for annotated imagery. | Do not rely on pointer-only hotspots. |
| `image-with-fallback` | Image props plus fallback behavior. | image, fallback. | Alt text required when meaningful. | Use for resilient media rendering. | Do not use empty alt for meaningful images. |
| `input` | Native input props. | root. | Native text input behavior and invalid state. | Use with label, description, and message. | Do not use placeholder as the only label. |
| `input-otp` | OTP input props and slots. | root, group, slot, separator. | Arrow, delete, paste, and focus movement. | Use for short verification codes. | Do not use for long freeform values. |
| `label` | Radix label props. | root. | Associates text with controls. | Use visible labels for fields. | Do not hide labels unless another accessible name exists. |
| `launchpad-brand` | Link href, label, visibility, theme, text color, style. | link, mark, label. | Named link with Enter activation. | Use for shell brand navigation. | Do not hard-code generated colors. |
| `menubar` | Radix menubar props. | root, trigger, content, item, checkbox item, radio item, submenu. | APG menubar keyboard behavior. | Use for persistent application menus. | Do not use for simple page tabs. |
| `mini-area-chart` | Data, series, label key, and height. | svg, line, area, tooltip. | Tooltip content must remain readable. | Use for small trend summaries. | Do not omit data labels when values matter. |
| `mini-donut` | Data, dimensions, radius, padding angle. | svg, segment, tooltip. | Tooltip content must remain readable. | Use for compact proportional summaries. | Do not compare many similar segments. |
| `mobile-keyboard-provider` | Provider props for viewport adjustment, input scrolling, zoom prevention, and input selector. | provider, context values. | Preserves native input keyboard behavior and exposes focus/scroll helpers. | Use around mobile forms that must stay visible above the virtual keyboard. | Do not use as a replacement for explicit labels or validation messages. |
| `modal` | Open state, close/confirm callbacks, title, subtitle, size, children. | overlay, content, title, description, close, body, actions. | Radix dialog focus trap, name, description, Escape, focus restore. | Use for focused tasks and confirmations. | Do not implement fixed div overlays by hand. |
| `navigation-menu` | Radix navigation menu props. | root, list, item, trigger, content, link, viewport, indicator. | Navigation-menu keyboard behavior. | Use for global or workspace navigation. | Do not use for command menus. |
| `pagination` | Link/button props and active state. | nav, content, item, link, previous, next, ellipsis. | Named navigation links and controls. | Use for paged data. | Do not hide current page state visually only. |
| `popover` | Radix popover props. | root, trigger, content, anchor. | Focus management and Escape close. | Use for small contextual panels. | Do not use for blocking dialogs. |
| `progress` | Radix progress props. | root, indicator. | Progressbar semantics. | Use for determinate progress. | Do not omit value text when precision matters. |
| `radio-group` | Radix radio group props. | root, item, indicator. | Arrow and Space selection. | Use for mutually exclusive choices. | Do not use checkboxes for exclusive choices. |
| `resizable` | Panel group, panel, handle props. | group, panel, handle. | Separator-style resize keys and visible handle. | Use for adjustable workspace layouts. | Do not make handles pointer-only. |
| `scroll-area` | Radix scroll area props. | root, viewport, scrollbar, thumb, corner. | Region remains keyboard-scrollable. | Use for contained overflow. | Do not trap page scroll unexpectedly. |
| `select` | Radix select props. | root, trigger, value, content, item, group, label, separator. | APG select keyboard behavior. | Use for single-choice option sets. | Do not use for freeform search. |
| `separator` | Radix separator props. | root. | Decorative or semantic separator. | Use to divide related content. | Do not use as a focusable splitter unless resizable. |
| `sheet` | Side, close-button option, and Radix dialog props. | root, trigger, overlay, content, header, footer, title, description, close. | Dialog focus management and Escape close. | Use for side panels. | Do not render unnamed sheet content. |
| `sidebar` | Provider, rail, group, menu, menu item, action props. | provider, root, rail, trigger, group, menu, menu button, action, badge. | Named controls, 24px targets, tooltip names. | Use for workspace navigation. | Do not shrink interactive actions below target size. |
| `skeleton` | Native div props. | root. | Loading state should be announced by parent region. | Use for pending content placeholders. | Do not use as permanent decorative content. |
| `slider` | Radix slider props. | root, track, range, thumb. | Slider keyboard behavior and ARIA values. | Use for bounded numeric values. | Do not use for exact values without numeric input. |
| `sonner` | Toaster props. | toaster. | Status/toast announcements. | Use for transient feedback. | Do not use for critical errors requiring action. |
| `spinner` | Size, label, and native span props. | root. | Loading label and status semantics. | Use for short loading states. | Do not show indefinite spinners without context. |
| `switch` | Radix switch props. | root, thumb. | Space/Enter toggles state. | Use for immediate binary settings. | Do not use for form submission choices needing review. |
| `table` | Native table props. | table, header, body, footer, row, head, cell, caption. | Native table semantics. | Use for structured data. | Do not use tables for layout. |
| `tabs` | Radix tabs props. | root, list, trigger, content. | APG tabs keyboard behavior. | Use for peer views of the same context. | Do not use tabs for linear steps. |
| `textarea` | Native textarea props. | root. | Native multiline text editing and invalid state. | Use with label and message. | Do not use for short enumerated choices. |
| `toggle` | Variant, size, and Radix toggle props. | root. | Button toggle keyboard behavior. | Use for independent on/off commands. | Do not use for exclusive option groups. |
| `toggle-group` | Variant, size, type, and Radix toggle group props. | root, item. | Toolbar-style arrow navigation and Space. | Use for related formatting or mode choices. | Do not use without visible selected state. |
| `tooltip` | Radix tooltip provider/root/trigger/content props. | provider, root, trigger, content. | Escape dismisses and trigger keeps accessible name. | Use for supplementary labels and hints. | Do not put required information only in a tooltip. |
