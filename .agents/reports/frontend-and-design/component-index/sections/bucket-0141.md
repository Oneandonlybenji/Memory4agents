<!-- bucket 0141 -->

#### tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components

### SettingsApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SettingsApp.tsx`
- **Kind:** react
- **Purpose:** Settings screen for the productivity-suite tool: appearance (light/dark/system theme picker), notifications, and other preference sections rendered as cards.
- **Props:** `none`
- **Variants/State:** theme selection (light/dark/system) via `useTheme`; other toggles likely local state (file truncated at read).
- **Uses:** `useTheme` from local `ThemeContext`, `lucide-react` icons.

### SheetsApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SheetsApp.tsx`
- **Kind:** react
- **Purpose:** Full mock spreadsheet application (Google-Sheets-style) — grid editor with cell formatting (bold/italic/align/currency/percent), multiple sheet tabs, undo/redo, context menu, freeze rows/cols, and toolbar.
- **Props:** `none`
- **Variants/State:** large local state: per-cell data/styles per sheet tab, selected cell, undo history, frozen rows/cols, column widths, context-menu position, zoom/format state.
- **Uses:** `lucide-react` icon set (Bold, Italic, Filter, Sigma, etc.); no design-system imports (standalone mock app).

### SlidesApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SlidesApp.tsx`
- **Kind:** react
- **Purpose:** Mock presentation/slides editor (Google-Slides-style) — slide canvas with text/shape elements, presenter mode, speaker notes, themes/layouts/transitions pickers, slide menu, and zoom.
- **Props:** `none`
- **Variants/State:** local state for slides array, current/presenting slide index, selected element, sidebar/zoom/tool-mode, keyboard-shortcut driven navigation (arrow keys, Escape/q to exit present mode).
- **Uses:** `lucide-react` icons; standalone mock app, no design-system imports.

### ThemeProvider / useTheme
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ThemeContext.tsx`
- **Kind:** context/provider, hook
- **Purpose:** Provides a light/dark theme context for the productivity-suite tool, persisted to `localStorage` under `suite-theme`; exposes `theme`, `setTheme`, and `toggle`.
- **Props:** `{ children: ReactNode }` (ThemeProvider)
- **Variants/State:** theme = "dark" | "light", defaults to "dark", synced to localStorage via `useEffect`.
- **Uses:** React context/hooks only.

### ImageWithFallback
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps in a built-in base64 SVG "broken image" placeholder on load error, preserving the original src via `data-original-url`.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src, alt, style, className, ...rest)
- **Variants/State:** `didError` boolean local state toggled by `onError`.
- **Uses:** plain React only (Figma-import boilerplate component).

#### tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui (shadcn re-export barrels)

All 40 files below are one-line barrels: `export * from "@wa-aas/ui-kit/primitives";` — thin shims re-pointing the classic shadcn/ui component names onto the repo's shared `@wa-aas/ui-kit` primitives, with no local logic.

- **accordion** `.../ui/accordion.tsx` — re-exports ui-kit primitives as `accordion` _(barrel re-export)_
- **alert-dialog** `.../ui/alert-dialog.tsx` — re-exports ui-kit primitives as `alert-dialog` _(barrel re-export)_
- **alert** `.../ui/alert.tsx` — re-exports ui-kit primitives as `alert` _(barrel re-export)_
- **aspect-ratio** `.../ui/aspect-ratio.tsx` — re-exports ui-kit primitives as `aspect-ratio` _(barrel re-export)_
- **avatar** `.../ui/avatar.tsx` — re-exports ui-kit primitives as `avatar` _(barrel re-export)_
- **badge** `.../ui/badge.tsx` — re-exports ui-kit primitives as `badge` _(barrel re-export)_
- **breadcrumb** `.../ui/breadcrumb.tsx` — re-exports ui-kit primitives as `breadcrumb` _(barrel re-export)_
- **button** `.../ui/button.tsx` — re-exports ui-kit primitives as `button` _(barrel re-export)_
- **calendar** `.../ui/calendar.tsx` — re-exports ui-kit primitives as `calendar` _(barrel re-export)_
- **card** `.../ui/card.tsx` — re-exports ui-kit primitives as `card` _(barrel re-export)_
- **carousel** `.../ui/carousel.tsx` — re-exports ui-kit primitives as `carousel` _(barrel re-export)_
- **chart** `.../ui/chart.tsx` — re-exports ui-kit primitives as `chart` _(barrel re-export)_
- **checkbox** `.../ui/checkbox.tsx` — re-exports ui-kit primitives as `checkbox` _(barrel re-export)_
- **collapsible** `.../ui/collapsible.tsx` — re-exports ui-kit primitives as `collapsible` _(barrel re-export)_
- **command** `.../ui/command.tsx` — re-exports ui-kit primitives as `command` _(barrel re-export)_
- **context-menu** `.../ui/context-menu.tsx` — re-exports ui-kit primitives as `context-menu` _(barrel re-export)_
- **dialog** `.../ui/dialog.tsx` — re-exports ui-kit primitives as `dialog` _(barrel re-export)_
- **drawer** `.../ui/drawer.tsx` — re-exports ui-kit primitives as `drawer` _(barrel re-export)_
- **dropdown-menu** `.../ui/dropdown-menu.tsx` — re-exports ui-kit primitives as `dropdown-menu` _(barrel re-export)_
- **form** `.../ui/form.tsx` — re-exports ui-kit primitives as `form` _(barrel re-export)_
- **hover-card** `.../ui/hover-card.tsx` — re-exports ui-kit primitives as `hover-card` _(barrel re-export)_
- **input-otp** `.../ui/input-otp.tsx` — re-exports ui-kit primitives as `input-otp` _(barrel re-export)_
- **input** `.../ui/input.tsx` — re-exports ui-kit primitives as `input` _(barrel re-export)_
- **label** `.../ui/label.tsx` — re-exports ui-kit primitives as `label` _(barrel re-export)_
- **menubar** `.../ui/menubar.tsx` — re-exports ui-kit primitives as `menubar` _(barrel re-export)_
- **navigation-menu** `.../ui/navigation-menu.tsx` — re-exports ui-kit primitives as `navigation-menu` _(barrel re-export)_
- **pagination** `.../ui/pagination.tsx` — re-exports ui-kit primitives as `pagination` _(barrel re-export)_
- **popover** `.../ui/popover.tsx` — re-exports ui-kit primitives as `popover` _(barrel re-export)_
- **progress** `.../ui/progress.tsx` — re-exports ui-kit primitives as `progress` _(barrel re-export)_
- **radio-group** `.../ui/radio-group.tsx` — re-exports ui-kit primitives as `radio-group` _(barrel re-export)_
- **resizable** `.../ui/resizable.tsx` — re-exports ui-kit primitives as `resizable` _(barrel re-export)_
- **scroll-area** `.../ui/scroll-area.tsx` — re-exports ui-kit primitives as `scroll-area` _(barrel re-export)_
- **select** `.../ui/select.tsx` — re-exports ui-kit primitives as `select` _(barrel re-export)_
- **separator** `.../ui/separator.tsx` — re-exports ui-kit primitives as `separator` _(barrel re-export)_
- **sheet** `.../ui/sheet.tsx` — re-exports ui-kit primitives as `sheet` _(barrel re-export)_

Note: the file list for this bucket ends mid-directory at `sheet.tsx` (line 40 of the source list); the remaining `ui/*.tsx` barrels (sidebar, skeleton, slider, sonner, switch, table, tabs, textarea, toggle*, tooltip) belong to the next bucket.
