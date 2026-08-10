# Component index — `server-launcher`

_143 source files across 4 bucket(s); 79 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0067 -->

#### server-launcher/launch/apps/Browser/src/app (root)

### App
- **Path:** `server-launcher/launch/apps/Browser/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Top-level Browser app; owns the tab list/active tab state, syncs with a native browser shell (create/close/activate tabs), registers the PWA service worker, and renders `BrowserWindow` plus PWA install/update prompts.
- **Props:** `none` (default export, root component)
- **Variants/State:** local state `tabs`, `activeTabId`; subscribes to native shell events (snapshot/tab-updated/tab-created).
- **Uses:** `BrowserWindow`, `PWAInstallPrompt`, `PWAUpdateNotification`, `browser-shell` native-bridge helpers.

### browser-primitives (Button and friends)
- **Path:** `server-launcher/launch/apps/Browser/src/app/browser-primitives.tsx`
- **Kind:** react (util-with-jsx / local primitives module)
- **Purpose:** Local Tailwind-styled `Button` primitive (variant/size system) for the Browser app, independent of the shared ui-kit.
- **Props:** `ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: "default"|"ghost"|"outline"|"secondary"|"destructive"|"link"; size?: "default"|"sm"|"lg"|"icon" }`
- **Variants/State:** variant/size maps as above; forwardRef button.
- **Uses:** —

### AgentsPage
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/AgentsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Internal `browser://agents` settings page listing mock AI browsing agents (Shopping Assistant, Research Helper, etc.) with enable/disable switches.
- **Props:** `none`
- **Variants/State:** static mock `agents` array.
- **Uses:** `Button`, `Switch` from `@wa-aas/ui-kit/primitives`, lucide-react icons.

### AutomationsPage
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/AutomationsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Internal `browser://automations` settings page listing mock browser automations (auto-close duplicate tabs, clear cookies, etc.) with toggles.
- **Props:** `none`
- **Variants/State:** static mock `automations` array.
- **Uses:** `Button`, `Switch` from `@wa-aas/ui-kit/primitives`, lucide-react icons.

### BookmarksPage
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/BookmarksPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Internal `browser://bookmarks` page: folder list + bookmark grid/list with search and view-mode toggle.
- **Props:** `none`
- **Variants/State:** `viewMode: 'grid'|'list'` local state; static mock `folders`/`bookmarks` data.
- **Uses:** `Button`, `Input` from `@wa-aas/ui-kit/primitives`, lucide-react icons.

### BrowserFrame
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/BrowserFrame.tsx`
- **Kind:** react
- **Purpose:** Renders the active tab's content area — routes internal `browser://*` URLs to the matching settings page component, or shows loading/error state and the native webview surface for real URLs.
- **Props:** `{ tabId: string; url: string; onTitleChange: (title: string) => void; onNavigate: (url: string) => void }`
- **Variants/State:** `isLoading`, `hasError` local state; branches on `isSettingsPage`/`isPluginsPage`/etc.
- **Uses:** `SettingsPage`, `PluginsPage`, `ProfilePage`, `DevicesPage`, `AutomationsPage`, `AgentsPage`, `PermissionsPage`, `BookmarksPage`, `ZoomPage`, `PrintPage`, `NativeWebviewSurface`, `browser-shell` helpers.

### BrowserWindow
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/BrowserWindow.tsx`
- **Kind:** react (layout)
- **Purpose:** Composes the browser chrome: `TabBar` + `NavigationBar` + `BrowserFrame` for the active tab, wiring navigate/title-change callbacks back to tab state.
- **Props:** `{ tabs: Tab[]; activeTabId: string; onTabSelect: (id:string)=>void; onTabClose: (id:string)=>void; onTabAdd: ()=>void; onTabUpdate: (id:string, updates:Partial<Tab>)=>void }`
- **Variants/State:** derives `activeTab` from `tabs`.
- **Uses:** `TabBar`, `NavigationBar`, `BrowserFrame`.

### DevicesPage
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/DevicesPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Internal `browser://devices` page listing synced devices (MacBook, iPhone, iPad, Windows desktop) with last-active info.
- **Props:** `none`
- **Variants/State:** static mock `devices` array.
- **Uses:** `Button` from `@wa-aas/ui-kit/primitives`, lucide-react icons.

### NativeWebviewSurface
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/NativeWebviewSurface.tsx`
- **Kind:** react
- **Purpose:** Mounts/unmounts a native OS webview surface (bridged via `browser-shell`) keyed to a DOM element id, and navigates it when the URL changes.
- **Props:** `{ tabId: string; url: string }`
- **Variants/State:** derives stable `elementId` via `useMemo`; effects mount/unmount and navigate the native surface.
- **Uses:** `browser-shell` native bridge (`mountNativeTabSurface`, `navigateNativeTab`, `unmountNativeTabSurface`).

### NavigationBar
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/NavigationBar.tsx`
- **Kind:** react
- **Purpose:** Browser toolbar: back/forward/reload/home buttons, URL/search input (auto-prefixes https:// or falls back to a Google search), plus profile and settings menus.
- **Props:** `{ url: string; onNavigate: (url: string) => void }`
- **Variants/State:** `inputUrl`, `history`, `historyIndex` local state.
- **Uses:** `Button`, `Input` from `@wa-aas/ui-kit/primitives`, `ProfileMenu`, `SettingsDropdown`, lucide-react icons.

### PWAInstallPrompt
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/PWAInstallPrompt.tsx`
- **Kind:** react
- **Purpose:** Listens for the `beforeinstallprompt` event and shows a dismissible animated banner offering to install the app as a PWA.
- **Props:** `none`
- **Variants/State:** `deferredPrompt`, `showPrompt`, `isInstalled` local state; delays prompt by 3s.
- **Uses:** `motion`/`AnimatePresence` from `motion/react`, lucide-react icons.

### PWAUpdateNotification
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/PWAUpdateNotification.tsx`
- **Kind:** react
- **Purpose:** Watches the service worker registration for an available update and shows an animated "refresh to update" banner.
- **Props:** `none`
- **Variants/State:** `showUpdatePrompt`, `waitingWorker` local state.
- **Uses:** `motion`/`AnimatePresence` from `motion/react`, lucide-react icons.

### PermissionsPage
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/PermissionsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Internal `browser://permissions` page listing site-permission categories (camera, mic, location, notifications, etc.) with allowed/blocked counts.
- **Props:** `none`
- **Variants/State:** static mock `permissions` array.
- **Uses:** `Switch` from `@wa-aas/ui-kit/primitives`, lucide-react icons.

### PluginsPage
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/PluginsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Internal `browser://plugins` extensions manager: searchable list of installed plugins with enable/disable toggle and delete.
- **Props:** `none`
- **Variants/State:** `plugins: Plugin[]` local state seeded with mock data.
- **Uses:** `Input`, `Button`, `Switch` from `@wa-aas/ui-kit/primitives`, lucide-react icons.

### PrintPage
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/PrintPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Internal `browser://print` settings page for default printer, paper size, and print options.
- **Props:** `none`
- **Variants/State:** static UI (Select defaults, toggles).
- **Uses:** `Button`, `Switch`, `Select`/`SelectContent`/`SelectItem`/`SelectTrigger`/`SelectValue` from `@wa-aas/ui-kit/primitives`, lucide-react icons.

### ProfileMenu
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/ProfileMenu.tsx`
- **Kind:** react
- **Purpose:** Dropdown avatar/profile switcher in the nav bar — lists browser profiles, lets user switch/add profiles and sign out.
- **Props:** `{ onNavigate: (url: string) => void }`
- **Variants/State:** `isOpen`, `currentProfile` local state; static mock `profiles` list.
- **Uses:** `Button` from `@wa-aas/ui-kit/primitives`, lucide-react icons.

### ProfilePage
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/ProfilePage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Internal `browser://profile` page showing account info, avatar, and sync settings.
- **Props:** `none`
- **Variants/State:** static mock profile data.
- **Uses:** `Button`, `Input`, `Switch` from `@wa-aas/ui-kit/primitives`, lucide-react icons.

### SettingsDropdown
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/SettingsDropdown.tsx`
- **Kind:** react
- **Purpose:** Nav-bar dropdown menu linking to the various internal `browser://*` settings pages (devices, automations, agents, permissions, bookmarks, zoom, print, plugins, about).
- **Props:** `{ onNavigate: (url: string) => void }`
- **Variants/State:** `isOpen` local state; static `coreSettings` menu list.
- **Uses:** lucide-react icons.

### SettingsPage
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/SettingsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Internal `browser://settings` hub page with a search box and a grid of links into devices/automations/agents/extensions and other settings sections.
- **Props:** `{ onNavigate: (url: string) => void }`
- **Variants/State:** static `settingsSections` list, each with an `onClick` navigating via prop.
- **Uses:** `Input` from `@wa-aas/ui-kit/primitives`, lucide-react icons.

### TabBar
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/TabBar.tsx`
- **Kind:** react
- **Purpose:** Renders the row of browser tabs (favicon/title, close button, active-state styling) plus an "add tab" button.
- **Props:** `{ tabs: Tab[]; activeTabId: string; onTabSelect: (id:string)=>void; onTabClose: (id:string)=>void; onTabAdd: ()=>void }`
- **Variants/State:** active vs inactive tab styling driven by `activeTabId`.
- **Uses:** `Button` from `@wa-aas/ui-kit/primitives`, lucide-react icons.

### ZoomPage
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/ZoomPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Internal `browser://zoom` page for adjusting default and current page zoom level via presets, +/- buttons, and a slider.
- **Props:** `none`
- **Variants/State:** `defaultZoom`, `pageZoom` local state; static `zoomPresets` array.
- **Uses:** `Button`, `Slider` from `@wa-aas/ui-kit/primitives`, lucide-react icons.

### ImageWithFallback
- **Path:** `server-launcher/launch/apps/Browser/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** Figma-import helper: renders an `<img>` and swaps to a placeholder "broken image" SVG if the real image fails to load.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src, alt, style, className, ...rest)
- **Variants/State:** `didError` local state.
- **Uses:** —

#### server-launcher/launch/apps/Browser/src/app/components/ui (shadcn re-export shims)

All 18 files below have identical structure: `export * from "@wa-aas/ui-kit/primitives";` — thin compatibility shims re-exporting the shared ui-kit's primitives under the classic shadcn `components/ui/*` filenames, so shadcn-authored code (App.tsx-generation) importing `./components/ui/button` etc. resolves to the real design-system primitives.

- **accordion** `server-launcher/launch/apps/Browser/src/app/components/ui/accordion.tsx` — re-exports `@wa-aas/ui-kit/primitives` Accordion parts.
- **alert-dialog** `server-launcher/launch/apps/Browser/src/app/components/ui/alert-dialog.tsx` — re-exports `@wa-aas/ui-kit/primitives` AlertDialog parts.
- **alert** `server-launcher/launch/apps/Browser/src/app/components/ui/alert.tsx` — re-exports `@wa-aas/ui-kit/primitives` Alert parts.
- **aspect-ratio** `server-launcher/launch/apps/Browser/src/app/components/ui/aspect-ratio.tsx` — re-exports `@wa-aas/ui-kit/primitives` AspectRatio.
- **avatar** `server-launcher/launch/apps/Browser/src/app/components/ui/avatar.tsx` — re-exports `@wa-aas/ui-kit/primitives` Avatar parts.
- **badge** `server-launcher/launch/apps/Browser/src/app/components/ui/badge.tsx` — re-exports `@wa-aas/ui-kit/primitives` Badge.
- **breadcrumb** `server-launcher/launch/apps/Browser/src/app/components/ui/breadcrumb.tsx` — re-exports `@wa-aas/ui-kit/primitives` Breadcrumb parts.
- **button** `server-launcher/launch/apps/Browser/src/app/components/ui/button.tsx` — re-exports `@wa-aas/ui-kit/primitives` Button/buttonVariants.
- **calendar** `server-launcher/launch/apps/Browser/src/app/components/ui/calendar.tsx` — re-exports `@wa-aas/ui-kit/primitives` Calendar.
- **card** `server-launcher/launch/apps/Browser/src/app/components/ui/card.tsx` — re-exports `@wa-aas/ui-kit/primitives` Card parts.
- **carousel** `server-launcher/launch/apps/Browser/src/app/components/ui/carousel.tsx` — re-exports `@wa-aas/ui-kit/primitives` Carousel parts.
- **chart** `server-launcher/launch/apps/Browser/src/app/components/ui/chart.tsx` — re-exports `@wa-aas/ui-kit/primitives` Chart parts.
- **checkbox** `server-launcher/launch/apps/Browser/src/app/components/ui/checkbox.tsx` — re-exports `@wa-aas/ui-kit/primitives` Checkbox.
- **collapsible** `server-launcher/launch/apps/Browser/src/app/components/ui/collapsible.tsx` — re-exports `@wa-aas/ui-kit/primitives` Collapsible parts.
- **command** `server-launcher/launch/apps/Browser/src/app/components/ui/command.tsx` — re-exports `@wa-aas/ui-kit/primitives` Command parts.
- **context-menu** `server-launcher/launch/apps/Browser/src/app/components/ui/context-menu.tsx` — re-exports `@wa-aas/ui-kit/primitives` ContextMenu parts.
- **dialog** `server-launcher/launch/apps/Browser/src/app/components/ui/dialog.tsx` — re-exports `@wa-aas/ui-kit/primitives` Dialog parts.
- **drawer** `server-launcher/launch/apps/Browser/src/app/components/ui/drawer.tsx` — re-exports `@wa-aas/ui-kit/primitives` Drawer parts.

<!-- bucket 0068 -->

#### server-launcher/launch/apps/Browser/src/app/components/ui (shadcn-style barrel re-exports)

All 28 files below are single-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`) providing the local shadcn `ui/*` import surface for the Browser app, backed by the shared `@wa-aas/ui-kit` primitives package. Each is listed tersely.

- **dropdown-menu** `server-launcher/launch/apps/Browser/src/app/components/ui/dropdown-menu.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **form** `server-launcher/launch/apps/Browser/src/app/components/ui/form.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **hover-card** `server-launcher/launch/apps/Browser/src/app/components/ui/hover-card.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **input-otp** `server-launcher/launch/apps/Browser/src/app/components/ui/input-otp.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **input** `server-launcher/launch/apps/Browser/src/app/components/ui/input.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **label** `server-launcher/launch/apps/Browser/src/app/components/ui/label.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **menubar** `server-launcher/launch/apps/Browser/src/app/components/ui/menubar.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **navigation-menu** `server-launcher/launch/apps/Browser/src/app/components/ui/navigation-menu.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **pagination** `server-launcher/launch/apps/Browser/src/app/components/ui/pagination.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **popover** `server-launcher/launch/apps/Browser/src/app/components/ui/popover.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **progress** `server-launcher/launch/apps/Browser/src/app/components/ui/progress.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **radio-group** `server-launcher/launch/apps/Browser/src/app/components/ui/radio-group.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **resizable** `server-launcher/launch/apps/Browser/src/app/components/ui/resizable.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **scroll-area** `server-launcher/launch/apps/Browser/src/app/components/ui/scroll-area.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **select** `server-launcher/launch/apps/Browser/src/app/components/ui/select.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **separator** `server-launcher/launch/apps/Browser/src/app/components/ui/separator.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **sheet** `server-launcher/launch/apps/Browser/src/app/components/ui/sheet.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **sidebar** `server-launcher/launch/apps/Browser/src/app/components/ui/sidebar.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **skeleton** `server-launcher/launch/apps/Browser/src/app/components/ui/skeleton.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **slider** `server-launcher/launch/apps/Browser/src/app/components/ui/slider.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **sonner** `server-launcher/launch/apps/Browser/src/app/components/ui/sonner.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **switch** `server-launcher/launch/apps/Browser/src/app/components/ui/switch.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **table** `server-launcher/launch/apps/Browser/src/app/components/ui/table.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **tabs** `server-launcher/launch/apps/Browser/src/app/components/ui/tabs.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **textarea** `server-launcher/launch/apps/Browser/src/app/components/ui/textarea.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **toggle-group** `server-launcher/launch/apps/Browser/src/app/components/ui/toggle-group.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **toggle** `server-launcher/launch/apps/Browser/src/app/components/ui/toggle.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_
- **tooltip** `server-launcher/launch/apps/Browser/src/app/components/ui/tooltip.tsx` — re-exports ui-kit primitives module _(mirror/variant copy)_

#### server-launcher/launch/apps/Browser/src (entry)

### main (Browser entry point)
- **Path:** `server-launcher/launch/apps/Browser/src/main.tsx`
- **Kind:** react
- **Purpose:** App bootstrap; mounts the Browser `App` component into `#root` via `createRoot` and imports global styles.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `./app/App`, `./app/styles.css`

#### server-launcher/launch/apps/OS/src/app (OS shell entry + components)

### App (OS entry)
- **Path:** `server-launcher/launch/apps/OS/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Root component of the OS app; renders the `Desktop` shell.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Desktop`

### AssistantModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/AssistantModal.tsx`
- **Kind:** react
- **Purpose:** Full-screen glassmorphic AI-assistant chat modal with a textarea input, send button, and a grid of quick-action prompt buttons.
- **Props:** `{ isOpen: boolean; onClose: () => void }`
- **Variants/State:** local `input` text state; renders `null` when `isOpen` is false; custom `modalSlideUp` keyframe animation injected via `<style>`.
- **Uses:** `lucide-react` (X, Send, Sparkles)

### ContextMenu
- **Path:** `server-launcher/launch/apps/OS/src/app/components/ContextMenu.tsx`
- **Purpose:** Desktop right-click context menu with New Folder/File, Open Terminal, View/Sort submenus, and Personalize actions.
- **Kind:** react
- **Props:** `{ x: number; y: number; onClose: () => void; onNewFolder: () => void; onNewFile: () => void; onRefresh: () => void; onOpenTerminal: () => void; onOpenSettings: () => void }`
- **Variants/State:** items with `submenu` render hover-revealed flyout submenus (View, Sort By) instead of a direct action.
- **Uses:** `lucide-react` icons (FolderPlus, FileText, RefreshCw, Settings, Terminal, Image, Layers, Grid3x3)

### Desktop / DesktopContent
- **Path:** `server-launcher/launch/apps/OS/src/app/components/Desktop.tsx`
- **Kind:** react
- **Purpose:** Top-level desktop-OS shell: manages window lifecycle (open/close/minimize/maximize/focus/move), the app registry (Terminal, File Explorer, System Monitor, Media Player, Settings), notifications, start menu, and context menu; wraps content in `ThemeProvider`.
- **Props:** `none` (exported `WindowState` interface); inner `DesktopContent` takes all desktop state/handlers as props (typed `any`).
- **Variants/State:** `windows`, `showStartMenu`, `maxZIndex`, `contextMenu`, `notifications` state; theme-based background classes for dark/light/glass themes.
- **Uses:** `Window`, `Taskbar`, `StartMenu`, `apps/Terminal`, `apps/FileExplorer`, `apps/SystemMonitor`, `apps/MediaPlayer`, `apps/Settings`, `ContextMenu`, `NotificationBar`, `ThemeProvider`/`useTheme`

### LockScreen
- **Path:** `server-launcher/launch/apps/OS/src/app/components/LockScreen.tsx`
- **Kind:** react
- **Purpose:** Modal overlay presenting lock/switch-user/sign-out/task-manager actions with current time/date and user avatar.
- **Props:** `{ onClose: () => void; onLock: () => void; onSwitchUser: () => void; onSignOut: () => void; onTaskManager: () => void }`
- **Variants/State:** local `time` state (captured once via `useState(new Date())`).
- **Uses:** `lucide-react` (Lock, Users, LogOut, Activity, X)

### NotificationBar
- **Path:** `server-launcher/launch/apps/OS/src/app/components/NotificationBar.tsx`
- **Kind:** react
- **Purpose:** Stack of toast-style notification cards pinned to the top of the desktop, per-notification dismiss with fade/slide-out transition.
- **Props:** `{ notifications: Notification[]; onDismiss: (id: string) => void }` (exports `Notification` interface: id, appName, appIcon, message, type)
- **Variants/State:** `type` variant drives icon + color (info/warning/error/success); `visible` map tracks per-item fade-out before removal.
- **Uses:** `lucide-react` icons keyed by `appIcon`/`type`

### StartMenu
- **Path:** `server-launcher/launch/apps/OS/src/app/components/StartMenu.tsx`
- **Kind:** react
- **Purpose:** Start-menu overlay with an app-launch grid plus footer quick-access buttons for Weather, Traffic, Link Device, and Power (lock screen) modals.
- **Props:** `{ apps: App[]; onClose: () => void; onOpenApp: (app: App) => void }`
- **Variants/State:** `showWeather`/`showTraffic`/`showLockScreen`/`showLinkDevice` toggle nested modals.
- **Uses:** `WeatherModal`, `TrafficModal`, `LockScreen`, `LinkDeviceModal`, `lucide-react` icons

### Taskbar
- **Path:** `server-launcher/launch/apps/OS/src/app/components/Taskbar.tsx`
- **Kind:** react
- **Purpose:** Bottom OS taskbar: start button, open-window tabs, center AI-assistant launcher, and a system tray (network/volume/compute/gpu/energy/clock) each opening its own modal.
- **Props:** `{ windows: WindowState[]; onStartClick: () => void; onWindowClick: (id: string) => void }`
- **Variants/State:** live clock via `setInterval`; `activeModal` selects which tray modal is shown; `showAssistant` toggles `AssistantModal`.
- **Uses:** `NetworkModal`, `VolumeModal`, `ComputeModal`, `GpuModal`, `EnergyModal`, `TimeModal`, `AssistantModal`, `lucide-react` icons

### Window
- **Path:** `server-launcher/launch/apps/OS/src/app/components/Window.tsx`
- **Kind:** react
- **Purpose:** Draggable, focusable OS window chrome (title bar with minimize/maximize/close) that wraps arbitrary app content.
- **Props:** `{ id: string; title: string; position: {x,y}; size: {width,height}; zIndex: number; children: React.ReactNode; onClose: () => void; onMinimize: () => void; onMaximize: () => void; onFocus: () => void; onMove: (id, position) => void }`
- **Variants/State:** `isDragging`/`dragOffset` local state drives mouse-move drag repositioning; opacity dims while dragging.
- **Uses:** `lucide-react` (Minus, X, Maximize2)

#### server-launcher/launch/apps/OS/src/app/components/apps

### CloudStorageManager
- **Path:** `server-launcher/launch/apps/OS/src/app/components/apps/CloudStorageManager.tsx`
- **Kind:** react
- **Purpose:** Panel for connecting/managing cloud storage providers (iCloud, Google Drive, Dropbox, Adobe Cloud, OneDrive, custom) with per-provider storage usage, add/remove/update flows.
- **Props:** `{ providers: CloudProvider[]; onAddProvider: (p) => void; onRemoveProvider: (id) => void; onUpdateProvider: (id, updates) => void }` (also exports `CloudProvider` interface)
- **Variants/State:** provider `type` drives logo/color maps; `status` is connected/disconnected/syncing; local `showAddModal`, `selectedProvider`, `newProvider` form state.
- **Uses:** `lucide-react` icons (Cloud, Plus, Check, X, LinkIcon, Settings, AlertCircle, Trash2, RefreshCw)

### FileExplorer
- **Path:** `server-launcher/launch/apps/OS/src/app/components/apps/FileExplorer.tsx`
- **Kind:** react
- **Purpose:** In-window file browser app: hierarchical mock filesystem with grid/list/columns views, sorting, search, tags, starring, and a nested Cloud-storage page (via `CloudStorageManager`).
- **Props:** `none` (component takes no external props; all state is internal)
- **Variants/State:** `ViewMode` (grid/list/columns), `SortBy` (name/size/modified/type), `PageView` (files/cloud) type unions; large `fileSystem` mock data tree; extensive local UI state (selection, breadcrumbs, search, tag editing).
- **Uses:** `CloudStorageManager`/`CloudProvider`, many `lucide-react` icons

<!-- bucket 0069 -->

#### server-launcher/launch/apps/OS/src/app/components/apps

### MediaPlayer
- **Path:** `server-launcher/launch/apps/OS/src/app/components/apps/MediaPlayer.tsx`
- **Kind:** react
- **Purpose:** Cyberpunk-styled music player widget with album art, track info, progress bar, and transport controls.
- **Props:** `none`
- **Variants/State:** `isPlaying`, `currentTime` local state; spinning album art animates only while playing.
- **Uses:** lucide-react icons (Play, Pause, SkipBack, SkipForward, Volume2, Shuffle, Repeat) — `—`

### Settings
- **Path:** `server-launcher/launch/apps/OS/src/app/components/apps/Settings.tsx`
- **Kind:** react
- **Purpose:** Large (2364-line) OS settings app panel covering appearance, display/devices, network, security, notifications, users, storage, keyboard, and language sections.
- **Props:** `none` (top-level component; likely internal sub-sections)
- **Variants/State:** Many local `useState` toggles per settings section (theme, wifi, notifications, etc.) — file too large to enumerate exhaustively.
- **Uses:** lucide-react icon set (Palette, Monitor, Wifi, Shield, Bell, User, HardDrive, Keyboard, Globe, Sparkles, etc.) — `—`

### Settings_backup
- **Path:** `server-launcher/launch/apps/OS/src/app/components/apps/Settings_backup.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Empty placeholder file containing only a comment ("Temporary backup - will be deleted"); no exports.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `—`

### SystemMonitor
- **Path:** `server-launcher/launch/apps/OS/src/app/components/apps/SystemMonitor.tsx`
- **Kind:** react
- **Purpose:** Displays live-updating CPU/memory/disk/network usage bars, randomly simulated every 2s via an interval.
- **Props:** `none`
- **Variants/State:** `cpuUsage`, `memoryUsage`, `diskUsage`, `networkUsage`; internal `MetricCard` presentational subcomponent.
- **Uses:** lucide-react icons (Cpu, HardDrive, Activity, Zap) — `—`

### Terminal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/apps/Terminal.tsx`
- **Kind:** react
- **Purpose:** Faux terminal emulator supporting typed commands (help, clear, status, matrix, whoami) rendered as scrolling text lines.
- **Props:** `none`
- **Variants/State:** `lines` (output history), `input` (current command text); auto-scrolls to bottom via ref.
- **Uses:** `—`

#### server-launcher/launch/apps/OS/src/app/components/figma

### ImageWithFallback
- **Path:** `server-launcher/launch/apps/OS/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** Image wrapper that swaps in a built-in base64 SVG error placeholder if the source image fails to load.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src, alt, style, className, ...rest)
- **Variants/State:** `didError` local state toggled by `onError`.
- **Uses:** `—`

#### server-launcher/launch/apps/OS/src/app/components/modals

### ComputeModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/ComputeModal.tsx`
- **Kind:** react
- **Purpose:** Popover-style modal showing simulated CPU usage, temperature, frequency, and per-core load bars, updating every 2s.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** `cpuUsage`, `temperature`, `frequency`, generated `cores` array.
- **Uses:** lucide-react icons (Cpu, Zap, Thermometer) — `—`

### EnergyModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/EnergyModal.tsx`
- **Kind:** react
- **Purpose:** Popover modal for power/battery management showing battery level and charging state.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** `batteryLevel`, `isCharging`.
- **Uses:** lucide-react icons (Battery, BatteryCharging, Zap, TrendingDown) — `—`

### GpuModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/GpuModal.tsx`
- **Kind:** react
- **Purpose:** Popover modal showing simulated GPU usage, temperature, clock frequency, VRAM, and power draw, updating every 2s.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** `gpuUsage`, `temperature`, `frequency`, `memoryUsed`, `power`.
- **Uses:** lucide-react icons (Box, Zap, Thermometer, Activity) — `—`

### LinkDeviceModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/LinkDeviceModal.tsx`
- **Kind:** react
- **Purpose:** Modal for pairing a new device via a generated connection code / QR code with a countdown timer.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** `connectionCode`, `timeRemaining` (5-min countdown), `linkedDevices` list.
- **Uses:** `QRCodeSVG` from `qrcode.react`, lucide-react icons (X, Smartphone, Link2, RefreshCw, Check) — `—`

### NetworkModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/NetworkModal.tsx`
- **Kind:** react
- **Purpose:** Popover modal listing available Wi-Fi networks with signal strength, security, and connection status.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** static `networks` list (no local state beyond props).
- **Uses:** lucide-react icons (Wifi, WifiOff, Signal) — `—`

### TimeModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/TimeModal.tsx`
- **Kind:** react
- **Purpose:** Popover modal showing current time plus a set of world clocks with timezone offsets, ticking every second.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** `time` (updated via `setInterval`).
- **Uses:** lucide-react icons (Clock, Calendar, MapPin, Sunrise, Sunset) — `—`

### TrafficModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/TrafficModal.tsx`
- **Kind:** react
- **Purpose:** Modal listing traffic routes with status (heavy/moderate/clear), delay estimate, and incident count.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** static `routes` list.
- **Uses:** lucide-react icons (X, Navigation, Clock, AlertTriangle, CheckCircle) — `—`

### VolumeModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/VolumeModal.tsx`
- **Kind:** react
- **Purpose:** Popover modal with sliders for master/music/mic volume and a mute toggle.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** `masterVolume`, `musicVolume`, `micVolume`, `muted`.
- **Uses:** lucide-react icons (Volume2, VolumeX, Music, Mic) — `—`

### WeatherModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/WeatherModal.tsx`
- **Kind:** react
- **Purpose:** Full-screen-on-mobile modal showing a 5-day weather forecast with per-day icon/temp/condition.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** static `forecast` array; entrance animation via Tailwind `animate-in zoom-in-95 fade-in`.
- **Uses:** lucide-react icons (X, Cloud, Wind, Droplets, Sun, CloudRain, CloudSnow) — `—`

#### server-launcher/launch/apps/OS/src/app/components/ui

All of the following are thin barrel re-export shims (`export * from "@wa-aas/ui-kit/primitives"`), not local implementations:

- **accordion** `server-launcher/launch/apps/OS/src/app/components/ui/accordion.tsx` — re-exports ui-kit accordion primitives
- **alert-dialog** `server-launcher/launch/apps/OS/src/app/components/ui/alert-dialog.tsx` — re-exports ui-kit alert-dialog primitives
- **alert** `server-launcher/launch/apps/OS/src/app/components/ui/alert.tsx` — re-exports ui-kit alert primitives
- **aspect-ratio** `server-launcher/launch/apps/OS/src/app/components/ui/aspect-ratio.tsx` — re-exports ui-kit aspect-ratio primitive
- **avatar** `server-launcher/launch/apps/OS/src/app/components/ui/avatar.tsx` — re-exports ui-kit avatar primitives
- **badge** `server-launcher/launch/apps/OS/src/app/components/ui/badge.tsx` — re-exports ui-kit badge primitive
- **breadcrumb** `server-launcher/launch/apps/OS/src/app/components/ui/breadcrumb.tsx` — re-exports ui-kit breadcrumb primitives
- **button** `server-launcher/launch/apps/OS/src/app/components/ui/button.tsx` — re-exports ui-kit button primitive
- **calendar** `server-launcher/launch/apps/OS/src/app/components/ui/calendar.tsx` — re-exports ui-kit calendar primitive
- **card** `server-launcher/launch/apps/OS/src/app/components/ui/card.tsx` — re-exports ui-kit card primitives
- **carousel** `server-launcher/launch/apps/OS/src/app/components/ui/carousel.tsx` — re-exports ui-kit carousel primitives
- **chart** `server-launcher/launch/apps/OS/src/app/components/ui/chart.tsx` — re-exports ui-kit chart primitives
- **checkbox** `server-launcher/launch/apps/OS/src/app/components/ui/checkbox.tsx` — re-exports ui-kit checkbox primitive
- **collapsible** `server-launcher/launch/apps/OS/src/app/components/ui/collapsible.tsx` — re-exports ui-kit collapsible primitives
- **command** `server-launcher/launch/apps/OS/src/app/components/ui/command.tsx` — re-exports ui-kit command-palette primitives
- **context-menu** `server-launcher/launch/apps/OS/src/app/components/ui/context-menu.tsx` — re-exports ui-kit context-menu primitives
- **dialog** `server-launcher/launch/apps/OS/src/app/components/ui/dialog.tsx` — re-exports ui-kit dialog primitives
- **drawer** `server-launcher/launch/apps/OS/src/app/components/ui/drawer.tsx` — re-exports ui-kit drawer primitives
- **dropdown-menu** `server-launcher/launch/apps/OS/src/app/components/ui/dropdown-menu.tsx` — re-exports ui-kit dropdown-menu primitives
- **form** `server-launcher/launch/apps/OS/src/app/components/ui/form.tsx` — re-exports ui-kit form primitives
- **hover-card** `server-launcher/launch/apps/OS/src/app/components/ui/hover-card.tsx` — re-exports ui-kit hover-card primitives
- **input-otp** `server-launcher/launch/apps/OS/src/app/components/ui/input-otp.tsx` — re-exports ui-kit OTP input primitive
- **input** `server-launcher/launch/apps/OS/src/app/components/ui/input.tsx` — re-exports ui-kit input primitive
- **label** `server-launcher/launch/apps/OS/src/app/components/ui/label.tsx` — re-exports ui-kit label primitive
- **menubar** `server-launcher/launch/apps/OS/src/app/components/ui/menubar.tsx` — re-exports ui-kit menubar primitives

<!-- bucket 0070 -->

#### server-launcher/launch/apps/OS/src/app/components/ui

All 21 files below are one-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`) that alias the shadcn-style local `ui/` path to the shared `@wa-aas/ui-kit` primitives package. Each is listed tersely.

- **navigation-menu** `server-launcher/launch/apps/OS/src/app/components/ui/navigation-menu.tsx` — re-exports ui-kit navigation-menu primitives _(barrel re-export)_
- **pagination** `server-launcher/launch/apps/OS/src/app/components/ui/pagination.tsx` — re-exports ui-kit pagination primitives _(barrel re-export)_
- **popover** `server-launcher/launch/apps/OS/src/app/components/ui/popover.tsx` — re-exports ui-kit popover primitives _(barrel re-export)_
- **progress** `server-launcher/launch/apps/OS/src/app/components/ui/progress.tsx` — re-exports ui-kit progress primitives _(barrel re-export)_
- **radio-group** `server-launcher/launch/apps/OS/src/app/components/ui/radio-group.tsx` — re-exports ui-kit radio-group primitives _(barrel re-export)_
- **resizable** `server-launcher/launch/apps/OS/src/app/components/ui/resizable.tsx` — re-exports ui-kit resizable primitives _(barrel re-export)_
- **scroll-area** `server-launcher/launch/apps/OS/src/app/components/ui/scroll-area.tsx` — re-exports ui-kit scroll-area primitives _(barrel re-export)_
- **select** `server-launcher/launch/apps/OS/src/app/components/ui/select.tsx` — re-exports ui-kit select primitives _(barrel re-export)_
- **separator** `server-launcher/launch/apps/OS/src/app/components/ui/separator.tsx` — re-exports ui-kit separator primitives _(barrel re-export)_
- **sheet** `server-launcher/launch/apps/OS/src/app/components/ui/sheet.tsx` — re-exports ui-kit sheet primitives _(barrel re-export)_
- **sidebar** `server-launcher/launch/apps/OS/src/app/components/ui/sidebar.tsx` — re-exports ui-kit sidebar primitives _(barrel re-export)_
- **skeleton** `server-launcher/launch/apps/OS/src/app/components/ui/skeleton.tsx` — re-exports ui-kit skeleton primitives _(barrel re-export)_
- **slider** `server-launcher/launch/apps/OS/src/app/components/ui/slider.tsx` — re-exports ui-kit slider primitives _(barrel re-export)_
- **sonner** `server-launcher/launch/apps/OS/src/app/components/ui/sonner.tsx` — re-exports ui-kit sonner/toast primitives _(barrel re-export)_
- **switch** `server-launcher/launch/apps/OS/src/app/components/ui/switch.tsx` — re-exports ui-kit switch primitives _(barrel re-export)_
- **table** `server-launcher/launch/apps/OS/src/app/components/ui/table.tsx` — re-exports ui-kit table primitives _(barrel re-export)_
- **tabs** `server-launcher/launch/apps/OS/src/app/components/ui/tabs.tsx` — re-exports ui-kit tabs primitives _(barrel re-export)_
- **textarea** `server-launcher/launch/apps/OS/src/app/components/ui/textarea.tsx` — re-exports ui-kit textarea primitives _(barrel re-export)_
- **toggle-group** `server-launcher/launch/apps/OS/src/app/components/ui/toggle-group.tsx` — re-exports ui-kit toggle-group primitives _(barrel re-export)_
- **toggle** `server-launcher/launch/apps/OS/src/app/components/ui/toggle.tsx` — re-exports ui-kit toggle primitives _(barrel re-export)_
- **tooltip** `server-launcher/launch/apps/OS/src/app/components/ui/tooltip.tsx` — re-exports ui-kit tooltip primitives _(barrel re-export)_

#### server-launcher/launch/apps/OS/src (contexts, entry)

### ThemeProvider / useTheme
- **Path:** `server-launcher/launch/apps/OS/src/app/contexts/ThemeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Provides a `theme` value (`'dark' | 'light' | 'glass'`) and `setTheme` setter to descendants via React context; `useTheme()` hook reads it and throws if used outside the provider.
- **Props:** `{ children: ReactNode }` (ThemeProvider); `useTheme()` takes none
- **Variants/State:** Local `useState<Theme>` defaulting to `'dark'`; three theme variants (dark/light/glass)
- **Uses:** — (plain React context, no design-system imports)

### main (entry point)
- **Path:** `server-launcher/launch/apps/OS/src/main.tsx`
- **Kind:** util-with-jsx
- **Purpose:** App bootstrap — creates the React root and renders `<App />`, importing the OS design-system stylesheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `App` (local root component), design_system OS `style/index.css`
