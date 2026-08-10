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
