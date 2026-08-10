<!-- bucket 0004 -->

#### apps/app-shell-app/platform/workspace-ui/src

### MessageList
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/MessageList.tsx`
- **Kind:** react
- **Purpose:** Renders a scrollable list of realtime transport messages/events with color-coded badges, timestamps, and formatted payloads; shows an empty state when there are none.
- **Props:** `{ messages: Message[]; maxHeight?: string; showClientId?: boolean }`
- **Variants/State:** color mapping per event name; empty-state card
- **Uses:** ScrollArea, Badge, Card (ui-kit)

### MobileHeader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/MobileHeader.tsx`
- **Kind:** react
- **Purpose:** Thin wrapper rendering `SandboxHeader` with `mobile` fixed to true.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** SandboxHeader

### ModeToggle
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ModeToggle.tsx`
- **Kind:** react
- **Purpose:** Two-button segmented control to switch app mode between "backend" and "frontend" via AppModeContext.
- **Props:** `none`
- **Variants/State:** active mode styling driven by `useAppMode()`
- **Uses:** contexts/AppModeContext, lucide-react icons

### NotificationDrawer
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/NotificationDrawer.tsx`
- **Kind:** react
- **Purpose:** Drawer listing seeded notifications (task/payment/team/client/system/approval) with mark-read, mark-all-read, dismiss, and navigate-to-action actions.
- **Props:** `{ open?: boolean; onOpenChange?: (open: boolean) => void; notificationCount?: number }`
- **Variants/State:** local `notifications` state; unread count badge; per-type icon/bg
- **Uses:** Drawer/Button/Badge/ScrollArea/Separator (ui-kit), react-router-dom, sandbox-toast

### OGImage
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/OGImage.tsx`
- **Kind:** react (util-with-jsx)
- **Purpose:** Static 1200x630 Open Graph marketing image markup (gradient background, stats grid) meant for screenshotting/SSR. Also exports `SearchResultPreview`, a mock Google search-result preview with SEO metrics.
- **Props:** `none` (both exports)
- **Variants/State:** —
- **Uses:** lucide-react icons only

### Offboarding
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Offboarding.tsx`
- **Kind:** page-level
- **Purpose:** Full HR offboarding dashboard: KPI cards, tabs for active departures list, by-stage view, offboarding checklist template, and analytics (exit reasons, dept breakdown, timeline, risk indicators).
- **Props:** `none`
- **Variants/State:** search query, selected stage; loading fallback when mock users unavailable
- **Uses:** Card/Badge/Button/Tabs/Progress/Input (ui-kit), SandboxRouteLoadingState, UserAvatar, lib/users

### Onboarding
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Onboarding.tsx`
- **Kind:** page-level
- **Purpose:** HR onboarding dashboard mirroring Offboarding's structure: KPI cards, stage pipeline, checklist, analytics tabs for new-hire tracking.
- **Props:** `none`
- **Variants/State:** selected stage; loading fallback when mock users unavailable
- **Uses:** Card/Badge/Button/Tabs/Progress (ui-kit), SandboxRouteLoadingState, UserAvatar, lib/users

### OptimizedImage
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/OptimizedImage.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper implementing lazy loading via IntersectionObserver, blur-in load state, and data-slot attributes for asset tracking.
- **Props:** `OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> { src: string; alt: string; className?: string; lazy?: boolean; quality?: number }`
- **Variants/State:** `isLoaded`, `isInView` local state
- **Uses:** cn (ui-kit)

### OptimizedSuspense
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/OptimizedSuspense.tsx`
- **Kind:** react
- **Purpose:** Wraps React Suspense with a default `PageLoader` fallback and a `minLoadTime` guard to prevent loading flashes; also exports `withOptimizedSuspense` HOC for lazy components.
- **Props:** `{ children: ReactNode; fallback?: ReactNode; minLoadTime?: number }`
- **Variants/State:** —
- **Uses:** PageLoader

### PageItemCard
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PageItemCard.tsx`
- **Kind:** react
- **Purpose:** Card representing a sandbox "page" entry with status (filtering/pushed/active/archive), a dropdown to change status, and link-out actions.
- **Props:** `{ page: PageItem; statusConfig: Record<PageStatus,{label;color;bgColor;icon}>; currentStatus: PageStatus; updatePageStatus: (path,status)=>void }`
- **Variants/State:** PageStatus variants (filtering/pushed/active/archive)
- **Uses:** Card, Badge, Button, DropdownMenu (ui-kit), motion/react, react-router-dom Link

### PageLoader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PageLoader.tsx`
- **Kind:** react
- **Purpose:** Route-aware loading placeholders; exports `PageLoader` (router-context aware) and `SpinnerLoader` (compact variant), plus an internal fallback for non-router contexts.
- **Props:** `none` for exported components
- **Variants/State:** compact/full, headingLevel
- **Uses:** SandboxRouteLoadingState, react-router-dom

### PaginationControls
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PaginationControls.tsx`
- **Kind:** react
- **Purpose:** Pagination UI with page-number buttons (ellipsis truncation), prev/next/first/last controls, and items-per-page selector.
- **Props:** `{ currentPage; totalPages; onPageChange; startIndex; endIndex; totalItems; itemsPerPage?; onItemsPerPageChange? }`
- **Variants/State:** computed visible page-number window
- **Uses:** Button, Select (ui-kit), lucide-react

### PaidAdsManager
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PaidAdsManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager for paid ad campaigns backed by Airtable (create/update/delete/list), with a form dialog and stat cards.
- **Props:** `none`
- **Variants/State:** ads list, loading, dialog open, form data (Platform/Status/Budget/Spent/etc.)
- **Uses:** lib/airtable, Card/Input/Select/Dialog/Badge/Progress/Tabs (ui-kit), sandbox-toast, SandboxRouteLoadingState

### PerformanceMonitor
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PerformanceMonitor.tsx`
- **Kind:** react (util-with-jsx)
- **Purpose:** Headless component that initializes `performanceMonitor` and logs a summary after 5s in dev; renders nothing.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lib/performance-monitor

### PhoneDialer
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PhoneDialer.tsx`
- **Kind:** react
- **Purpose:** In-app phone dialer popover: contact search, dial pad, call history (inbound/outbound/missed), and Twilio call integration.
- **Props:** `PhoneDialerProps` (`onCall` handler, per grep at line 62)
- **Variants/State:** call history tabs, search results, active call state
- **Uses:** Popover/Input/Badge/ScrollArea/Tabs/Avatar/DropdownMenu/Select (ui-kit), lib/airtable, lib/calls (Twilio)

### PixelLoader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PixelLoader.tsx`
- **Kind:** react (util-with-jsx) + hook
- **Purpose:** Bootstraps configured tracking pixels from localStorage on app init; renders nothing. Also exports `usePixelTracking` hook.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lib/pixelTracking

### PixelTrackingDetailsModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PixelTrackingDetailsModal.tsx`
- **Kind:** react
- **Purpose:** Modal detailing a lander's pixel-tracking config: enabled platforms, tracked events, and optimization target.
- **Props:** `PixelTrackingDetailsModalProps` (lander data, open state — see interfaces `PixelTrackingData`, `LanderData`)
- **Variants/State:** —
- **Uses:** Dialog/Badge/Card/ScrollArea/Separator (ui-kit), react-router-dom

### PriorityDropdown
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PriorityDropdown.tsx`
- **Kind:** react
- **Purpose:** Dropdown to select a task/item priority level with color-coded options.
- **Props:** `{ value: PriorityType; onChange: (p)=>void; variant?: 'default'|'badge'|'button'; disabled?: boolean; className?: string }`
- **Variants/State:** `default | badge | button` variant; open state
- **Uses:** DropdownMenu, Button, Badge (ui-kit), ./status-priority

### ProcessorComparisonModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ProcessorComparisonModal.tsx`
- **Kind:** react
- **Purpose:** Modal comparing payment processors (fees, features, ratings) side by side.
- **Props:** `ProcessorComparisonModalProps` (see exported `PaymentProcessor` interface for data shape)
- **Variants/State:** —
- **Uses:** Dialog/Badge/Button/Separator/ScrollArea (ui-kit)

### ProductModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ProductModal.tsx`
- **Kind:** react
- **Purpose:** Create/edit modal for a `Product` (name, price, images, dimensions, barcode, etc.) with tabbed sections.
- **Props:** `{ open; onOpenChange; product: Product; onSave }`
- **Variants/State:** form fields; tabs
- **Uses:** Dialog/Input/Label/Textarea/Select/Tabs/Badge/ScrollArea/ImageWithFallback (ui-kit), sandbox-toast

### ProgressiveFeatures
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ProgressiveFeatures.tsx`
- **Kind:** react (util-with-jsx)
- **Purpose:** Defers loading of non-critical features (IdleTracker, PerformanceMonitor, KeyboardShortcuts) until the page is idle/interactive, via lazy + requestIdleCallback.
- **Props:** `{ enablePerformanceMonitor?: boolean; enableIdleTracker?: boolean; enableKeyboardShortcuts?: boolean }`
- **Variants/State:** `isReady` gate
- **Uses:** lazy-loaded IdleTracker/PerformanceMonitor/KeyboardShortcuts, app/runtime-env

### ProjectModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ProjectModal.tsx`
- **Kind:** react
- **Purpose:** Detail/edit modal for a `Project` (budget, timeline, team, status) with tabs and progress display.
- **Props:** `ProjectModalProps` (see exported `Project` interface)
- **Variants/State:** tabs
- **Uses:** Dialog/Badge/Separator/Tabs/Progress/ScrollArea (ui-kit)

### Promotions
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Promotions.tsx`
- **Kind:** page-level
- **Purpose:** Dashboard tracking employee promotion candidates: KPIs, candidate list with approve/reject actions, and stage-based views.
- **Props:** `none`
- **Variants/State:** selected stage
- **Uses:** Card/Badge/Button/Tabs/Progress/Input/DropdownMenu (ui-kit), SandboxRouteLoadingState, UserAvatar, lib/users

### Recruiting
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Recruiting.tsx`
- **Kind:** page-level
- **Purpose:** Recruiting/hiring dashboard: KPIs (open positions, candidates, interviews), pipeline stages, candidate details.
- **Props:** `none`
- **Variants/State:** selected stage
- **Uses:** Card/Badge/Button/Tabs/Progress (ui-kit), UserAvatar, lib/users

### ResourceHints
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ResourceHints.tsx`
- **Kind:** react (util-with-jsx)
- **Purpose:** Injects `dns-prefetch`/`preconnect` link tags into `<head>` for external font/CDN domains to improve load performance; renders nothing.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### SOPModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SOPModal.tsx`
- **Kind:** react
- **Purpose:** Modal for viewing/editing a Standard Operating Procedure attached to a task: ordered steps, links/media, accordion sections.
- **Props:** `{ taskId; taskTitle; open; onOpenChange }`
- **Variants/State:** step edit/save state (see `SOPStep`/`SOP` interfaces)
- **Uses:** Dialog/Input/Label/Textarea/Badge/Separator/Checkbox/ScrollArea/Accordion (ui-kit), sandbox-toast

### Sales
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Sales.tsx`
- **Kind:** page-level
- **Purpose:** Sales dashboard: pipeline KPIs, charts (line/bar/pie/area via recharts wrapper), deal stages, rep performance.
- **Props:** `none`
- **Variants/State:** selected stage; mobile-responsive chart layout via `useIsMobile`
- **Uses:** Card/Badge/Button/Tabs/Progress (ui-kit), chart primitives (ui-kit apps/app-shell-app/shell_components/chart), UserAvatar, lib/users

### SandboxHeader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SandboxHeader.tsx`
- **Kind:** react (layout)
- **Purpose:** Shared top header for sandbox-hosted workspaces: brand link, route title/breadcrumb, theme toggle, mode toggle, user summary; shared by app-shell sandbox and app-local layouts (e.g. tech-app) via `@wa-aas/workspace-ui`.
- **Props:** `SandboxHeaderProps { mobile?: boolean; showSidebarTrigger?: boolean }`
- **Variants/State:** mobile vs desktop layout
- **Uses:** Button, SidebarTrigger (ui-kit), contexts/AppModeContext, contexts/ThemeContext, ModeToggle, UserAvatar, lib/prefetch-tools-experience, lib/routeMeta

### SandboxLoadingState
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SandboxLoadingState.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Builds route-aware loading config/items (section/route/status labels) and renders `WorkspaceRouteLoadingState` themed as "Tools"; exports `SandboxRouteLoadingState`.
- **Props:** pathname/title/description/items/compact/headingLevel (per `buildSandboxRouteLoadingConfig`)
- **Variants/State:** —
- **Uses:** @wa-aas/app-shell workspace-loading-card, route-loading-panels/-types, lib/routeMeta

### SandboxRouteBridge
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SandboxRouteBridge.tsx`
- **Kind:** react (layout/util)
- **Purpose:** Wraps sandbox route trees with AppMode/Theme providers and a toaster, and intercepts in-content `<a>` clicks to route them through `resolveDestination`/router navigation. Also exports `wrapSandboxRoutePage` helper.
- **Props:** `SandboxRouteBridgeProps { children; className; resolveDestination: SandboxDestinationResolver; toaster?: ReactElement }`
- **Variants/State:** —
- **Uses:** contexts/AppModeContext, contexts/ThemeContext, notifications/sandbox-toast

### SkipToContent
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SkipToContent.tsx`
- **Kind:** react
- **Purpose:** Accessibility skip-link that jumps keyboard/screen-reader users to `#main-content`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### SocialPostsManager
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SocialPostsManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager for social media posts backed by Airtable (platform, status, scheduled date, engagement).
- **Props:** `none`
- **Variants/State:** posts list, loading, dialog open, form data
- **Uses:** lib/airtable, Card/Input/Textarea/Select/Dialog/Badge (ui-kit), sandbox-toast, SandboxRouteLoadingState

### SoftwareComparisonModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SoftwareComparisonModal.tsx`
- **Kind:** react
- **Purpose:** Modal comparing software tools (pricing model, ratings, features) side by side, analogous to ProcessorComparisonModal.
- **Props:** `SoftwareComparisonModalProps` (see exported `Software` interface)
- **Variants/State:** —
- **Uses:** Dialog/Badge/Button/Separator/ScrollArea (ui-kit)

### SpaceMembers
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SpaceMembers.tsx`
- **Kind:** react
- **Purpose:** Displays realtime collaborators in a shared "space" (presence list) with location and lock indicators.
- **Props:** `{ members: SpaceMember[]; currentMember?; locations?: Map; locks?: Map; showLocations?: boolean; showLocks?: boolean }`
- **Variants/State:** —
- **Uses:** Card/Avatar/Badge/ScrollArea (ui-kit)

### StatusDropdown
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/StatusDropdown.tsx`
- **Kind:** react
- **Purpose:** Dropdown to select a status value scoped by context (marketing/sales/project/approval/all), color-coded.
- **Props:** `{ value: StatusType; onChange: (s)=>void; context?; variant?: 'default'|'badge'|'button'; disabled?: boolean; className?: string }`
- **Variants/State:** context-filtered options; `default | badge | button` variant
- **Uses:** DropdownMenu, Button, Badge (ui-kit), ./status-priority

### SuspenseFallback
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SuspenseFallback.tsx`
- **Kind:** react
- **Purpose:** Simple Suspense fallback that renders `SpinnerLoader`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** PageLoader (SpinnerLoader)

### SystemStatusBar
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SystemStatusBar.tsx`
- **Kind:** react
- **Purpose:** Compact status bar showing online/offline, network quality, battery level, and device type icons with tooltips.
- **Props:** `none`
- **Variants/State:** derived from hooks (online, network, battery, device)
- **Uses:** hooks/useOnline, useNetworkState, useBattery, useDeviceDetect, Badge/Tooltip (ui-kit)

### TableWithPagination
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TableWithPagination.tsx`
- **Kind:** react
- **Purpose:** Generic paginated table wrapper combining column rendering with `PaginationControls`, plus optional per-row edit/delete actions.
- **Props:** `TableWithPaginationProps<T> { children?; currentPage; totalPages; onPageChange; startIndex?; endIndex?; totalItems; itemsPerPage; onItemsPerPageChange; data?: T[]; columns?: TableColumn<T>[]; onEdit?; onDelete? }`
- **Variants/State:** generic over row type `T`
- **Uses:** PaginationControls, Button (ui-kit)

### TaskCompletionTimeline
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TaskCompletionTimeline.tsx`
- **Kind:** react
- **Purpose:** Timeline/board of tasks with completion status, assignees, add/edit/delete dialog.
- **Props:** `none` (self-contained state)
- **Variants/State:** task CRUD dialog state (see `Task`/`TeamMember` interfaces)
- **Uses:** Avatar/Button/Card/Badge/Dialog/Input/Label/Select/DropdownMenu (ui-kit), sandbox-toast

### TaskModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TaskModal.tsx`
- **Kind:** react
- **Purpose:** Detail/edit modal for a single task: assignee, comments, time log entries, tags, SOP link, status/priority tabs.
- **Props:** `TaskModalProps` (see `Task`, `Comment`, `TimeLogEntry` interfaces)
- **Variants/State:** tabs (details/comments/time log)
- **Uses:** Dialog/Badge/Separator/Tabs/Textarea/Input (ui-kit), UserAvatar, lib/users, date-fns
