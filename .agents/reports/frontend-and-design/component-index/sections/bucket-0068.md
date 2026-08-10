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
