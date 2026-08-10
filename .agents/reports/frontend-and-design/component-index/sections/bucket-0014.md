<!-- bucket 0014 -->

#### apps/app-shell-app/src/sandbox/sandbox_components

### GrowthMetrics
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/GrowthMetrics.tsx`
- **Kind:** react
- **Purpose:** Barrel re-export of `GrowthMetrics` (and `MetricType`/`SimpleMetric` types) from `@wa-aas/workspace-ui`.
- **Props:** `none` (re-export only)
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/GrowthMetrics`

### IdleTracker
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/IdleTracker.tsx`
- **Kind:** react
- **Purpose:** Detects user idle/active state and shows a "Are you still there?" warning dialog before logging out; shows a small dev-only idle/active indicator badge.
- **Props:** `{ idleTimeout?: number; warningTimeout?: number; onIdle?: () => void; onActive?: () => void }`
- **Variants/State:** local `showWarning` toggle; dev-only debug indicator gated by `isDevelopmentBuild()`
- **Uses:** `useIdle`, `useToggle` hooks; ui-kit `Dialog`, `Button`; lucide `Clock`/`Activity`

### IncomeTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/IncomeTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Income Log" tab — filterable/paginated table of mock income records with a collapsible add/edit fields form and a GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit `Card/Badge/Button/Input/Select/Collapsible`

### InternalTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/InternalTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Internal Accounts" tab — filterable/paginated team-member table with add/edit form and GrowthMetrics summary. Same structural pattern as IncomeTab.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### IssuesTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/IssuesTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Payment Issues" tab — filterable/paginated table of failed-payment/chargeback/refund/dispute records with add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### LeadsTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/LeadsTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Leads" tab — filterable/paginated leads table with contact fields, lead score, status badges, add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### MatrixTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/MatrixTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Communication Matrix" tab — filterable/paginated table of campaign/contact communications (channel + status) with add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### MeetingsTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/MeetingsTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Meetings & Appointments" tab — filterable/paginated meetings table (title/date/duration/attendees/status) with add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### MobileHeader
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/MobileHeader.tsx`
- **Kind:** react
- **Purpose:** Barrel re-export of `MobileHeader` from `@wa-aas/workspace-ui`.
- **Props:** `none` (re-export only)
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/MobileHeader`

### MobileNav
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/MobileNav.tsx`
- **Kind:** react
- **Purpose:** Full mobile navigation shell — bottom nav bar (6 quick items) plus a swipe-up/menu-triggered full-screen Sheet with searchable, collapsible hierarchical navigation sections (Sales, Finance, Projects, Tools, Legal, etc.) and edge-swipe gestures to open/close.
- **Props:** `none` (reads route/mode from hooks/context)
- **Variants/State:** menuOpen, searchQuery, expandedSections, touch-swipe tracking state
- **Uses:** ui-kit `Sheet/Button/ScrollArea/Separator/Badge/Collapsible`, `useHaptics`, `useAppMode`, `prefetchToolsExperience`, many lucide icons

### OrdersTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/OrdersTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Orders & Commissions" tab — filterable/paginated orders table (amount/commission/status) with add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### PostsTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/PostsTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Social Media Posts" tab — filterable/paginated posts table (channel/status/engagement) with add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### PreloadResources
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/PreloadResources.tsx`
- **Kind:** react
- **Purpose:** Headless component (renders null) that prefetches likely-next route documents via `requestIdleCallback` based on current path, and preconnects to font CDN domains.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `toSandboxRouteHref`, `react-router-dom` `useLocation`

### PropertiesTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/PropertiesTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Custom Properties" tab — filterable/paginated table of custom field definitions (name/type/value/status) with add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### ResponsiveDataTable
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/ResponsiveDataTable.tsx`
- **Kind:** react (generic)
- **Purpose:** Generic breakpoint-aware data table: renders swipeable cards on mobile and a full sortable/searchable/paginated table with CSV export on desktop.
- **Props:** `{ data: T[]; columns: Column<T>[]; title?: string; searchable?: boolean; filterable?: boolean; exportable?: boolean; onRowClick?; onEdit?; onDelete?; renderMobileCard? }`
- **Variants/State:** breakpoint-based mobile/desktop render branch; search/sort/pagination local state persisted via `useLocalStorage`
- **Uses:** `useBreakpoint`, `useDebounce`, `useLocalStorage`, `SwipeableCard`, ui-kit `Table/Input/Button/Badge/Card/Select`

### SandboxHeader
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/SandboxHeader.tsx`
- **Kind:** react
- **Purpose:** Top app header for sandbox/tools workspace — logo/home link, route breadcrumb/title, theme toggle, mode toggle (frontend/backend), and user avatar block.
- **Props:** `{ mobile?: boolean; showSidebarTrigger?: boolean }`
- **Variants/State:** derives title/section from `getSandboxRouteMeta`; theme/mode via context hooks
- **Uses:** `useAppMode`, `useTheme`, `getSandboxRouteMeta`, `UserAvatar`, ui-kit `Button/SidebarTrigger`

### SandboxLoadingState (SandboxRouteLoadingState)
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/SandboxLoadingState.tsx`
- **Kind:** react
- **Purpose:** Wraps the shared `WorkspaceRouteLoadingState` with sandbox-specific theme/copy, building loading stage items (Section/Route/Status) from the current pathname's route metadata.
- **Props:** `{ pathname: string; title?: string; description?: string; items?: WorkspaceLoadingItem[]; compact?: boolean; headingLevel?: 1|2|3 }`
- **Variants/State:** —
- **Uses:** `@wa-aas/app-shell` `WorkspaceRouteLoadingState`, `getSandboxRouteMeta`

### Layout (SandboxSpaLayout)
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/SandboxSpaLayout.tsx`
- **Kind:** layout
- **Purpose:** Root SPA layout switching between Mobile (bottom nav), Desktop-with-sidebar, and bare Auth layouts based on breakpoint/auth route; wires platform body classes and records navigation/mode-change telemetry to short-term memory and observability events.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** nested-layout guard via context; sidebar open/collapsed via `useLocalStorage`; mobile vs desktop vs auth branch
- **Uses:** lazy `AppSidebar`/`MobileNav`, `MobileHeader`, `SandboxHeader`, `SandboxChromeProvider`, `useAppMode`, ui-kit `SidebarProvider`, `useIsMobile`

### SourcesTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/SourcesTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Lead & Contact Sources" tab — filterable/paginated table of marketing/lead sources with a large add/edit fields form (UTM, tracking, owner, cost/lead) and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### SwipeableCard
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/SwipeableCard.tsx`
- **Kind:** react
- **Purpose:** Card wrapper enabling swipe-left (delete) / swipe-right (favorite) gestures with background action indicators and desktop hover action buttons (favorite/edit/archive/delete).
- **Props:** `{ children: ReactNode; onEdit?; onDelete?; onArchive?; onFavorite?; className? }`
- **Variants/State:** swipe direction/distance via `useSwipe`
- **Uses:** `useSwipe`, ui-kit `Card`, `cn`, lucide `Trash2/Edit/Archive/Star`

### TableWithPagination
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/TableWithPagination.tsx`
- **Kind:** react
- **Purpose:** Barrel re-export of `TableWithPagination` from `@wa-aas/workspace-ui`.
- **Props:** `none` (re-export only)
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/TableWithPagination`

### UserAvatar
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/UserAvatar.tsx`
- **Kind:** react
- **Purpose:** Barrel re-export of `UserAvatar` from `@wa-aas/workspace-ui`.
- **Props:** `none` (re-export only)
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/UserAvatar`

#### apps/app-shell-app/src/sandbox/src/app, contexts, notifications, next

### App (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/app/App.tsx`
- **Kind:** page-level
- **Purpose:** Root sandbox SPA router — defines ~200+ lazy-loaded page routes (auth, core, sales, dashboards, marketing, account-management, HR, product, agents, tools, tech, legal-lander, store, etc.), including many `CrossAppRedirect` routes that forward legacy sandbox paths to the new per-app shells (`/creative`, `/finance`, `/crm`, `/projects`, `/success`).
- **Props:** `none`
- **Variants/State:** isClient/showToaster bootstrap state; route table + legacy-redirect table
- **Uses:** `react-router-dom` Routes/Route, `ThemeProvider`, `AblyProvider`, `AppModeProvider`, `Layout`, `PreloadResources`, `PageLoader`, `PixelLoader`, `ToolsCatalogLoader`, `SandboxToaster`, dozens of lazy page imports

### AblyProvider / useAbly
- **Path:** `apps/app-shell-app/src/sandbox/src/contexts/AblyContext.tsx`
- **Kind:** context/provider
- **Purpose:** Provides a lazily-initialized Ably realtime client (connection state tracking) to descendants; currently gated behind a placeholder API key so it stays disconnected unless configured.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** client/isConnected/connectionState
- **Uses:** dynamic `import('ably')`

### AppModeProvider / useAppMode
- **Path:** `apps/app-shell-app/src/sandbox/src/contexts/AppModeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Tracks and persists a "frontend" vs "backend" app mode in localStorage, toggling a body class and dispatching a custom `appModeChanged` event.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** mode ('frontend' | 'backend')
- **Uses:** localStorage, CustomEvent

### SandboxChromeProvider / useSandboxChrome
- **Path:** `apps/app-shell-app/src/sandbox/src/contexts/SandboxChromeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Simple context exposing whether the header chrome is active (used to suppress chrome on auth pages).
- **Props:** `{ children: ReactNode; value: { headerActive: boolean } }`
- **Variants/State:** —
- **Uses:** —

### ThemeProvider / useTheme
- **Path:** `apps/app-shell-app/src/sandbox/src/contexts/ThemeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Manages light/dark theme and a "glass mode" toggle, persisting both to localStorage and syncing document root classes.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** theme ('light'|'dark'), glassMode boolean
- **Uses:** localStorage, document.documentElement classList

### AgentWorkflowBuilderPage (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/features/agent-workflows/AgentWorkflowBuilderPage.tsx`
- **Kind:** page-level
- **Purpose:** Visual drag/connect workflow builder (React Flow canvas) for composing agent/prompt nodes into an exportable workflow script, with an agent/scroll palette, node inspector, and export/run actions calling `/tech/api/agent-workflows*`.
- **Props:** `none`
- **Variants/State:** nodes/edges (React Flow state), selectedId, meta (name/description/whenToUse), status message
- **Uses:** `@xyflow/react` ReactFlow/Background/Controls/MiniMap, ui-kit `Badge/Button/Input/Label`, local `Field`/`ScrollPicker`/`WorkflowNodeView` subcomponents, `graphToWorkflowScript`

### automation-workspace-components (multi-export module)
- **Path:** `apps/app-shell-app/src/sandbox/src/features/automation/components/automation-workspace-components.tsx`
- **Kind:** react (component bundle)
- **Purpose:** Large collection of automation-workspace UI pieces: `MiniFlowPreview`, `ConversionFunnel`, `MiniSparkline`, `HealthBadge`, `PerformanceChart`, `ThroughputTimeline`, `StatCardWithTrend`, `HealthSummaryPanel`, `StepTypeDistribution`, `TriggerDistribution`, `AutomationDetail` (slide-over detail panel), `TemplateGallery` (template picker modal) — plus icon/label/status lookup tables for automation step and trigger types.
- **Props:** each export has its own props (see file); e.g. `AutomationDetail({ automation, onClose, onToggleStatus, onEditFlow })`, `TemplateGallery({ templates, onUseTemplate, onStartBlank, onClose })`
- **Variants/State:** `HealthBadge` health variants (excellent/good/baseline/warning/critical); `TemplateGallery` category filter state
- **Uses:** recharts-style chart primitives from `@wa-aas/ui-kit/apps/app-shell-app/shell_components/chart`, many lucide icons, `analyzeWorkflow`/`countAutomationSteps`, `createAutomationTrendData`

### MicroAppMetricCard
- **Path:** `apps/app-shell-app/src/sandbox/src/micro-apps/_micro-app-kit/MicroAppMetricCard.tsx`
- **Kind:** react
- **Purpose:** Small metric tile (label/value/detail + optional toned status icon) used inside micro-app shells.
- **Props:** `{ metric: MicroAppMetric }`
- **Variants/State:** `data-tone` from `metric.tone`
- **Uses:** —

### MicroAppPanel
- **Path:** `apps/app-shell-app/src/sandbox/src/micro-apps/_micro-app-kit/MicroAppPanel.tsx`
- **Kind:** react
- **Purpose:** Titled section wrapper (title + optional description + body) for micro-app content blocks.
- **Props:** `{ title: string; description?: string; children: ReactNode }`
- **Variants/State:** —
- **Uses:** —

### MicroAppShell
- **Path:** `apps/app-shell-app/src/sandbox/src/micro-apps/_micro-app-kit/MicroAppShell.tsx`
- **Kind:** react (layout)
- **Purpose:** Full-page micro-app scaffold: header (eyebrow/title/problem statement + stage/market-ready badges + action buttons) and a metrics grid, wrapping arbitrary children content.
- **Props:** `{ manifest: MicroAppManifest; eyebrow?: string; children: ReactNode; actions?: MicroAppAction[]; metrics?: MicroAppMetric[] }`
- **Variants/State:** —
- **Uses:** ui-kit `Badge`, `Button`

### MicroAppToolbar
- **Path:** `apps/app-shell-app/src/sandbox/src/micro-apps/_micro-app-kit/MicroAppToolbar.tsx`
- **Kind:** react
- **Purpose:** Simple two-slot toolbar (primary content + trailing actions) for micro-app pages.
- **Props:** `{ primary?: ReactNode; actions?: ReactNode }`
- **Variants/State:** —
- **Uses:** —

### ClientRoot (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/next/ClientRoot.tsx`
- **Kind:** react (Next.js client boot)
- **Purpose:** Client-side bootstrap for the sandbox subapp under Next.js — suppresses spurious CSSStyleSheet access errors, redirects legacy `/view-options` to `/view-settings`, and calls `bootstrapSubApp` (tracking/lifecycle wiring) before mounting `<App />` in StrictMode.
- **Props:** `none`
- **Variants/State:** shouldRedirectViewOptions, bootstrappedRef
- **Uses:** `@wa-aas/app-shell` `bootstrapSubApp`, `buildNextPublicTrackingConfig`, `App`, `getToolsLabRuntimeConfig`

### toast / SandboxToaster
- **Path:** `apps/app-shell-app/src/sandbox/src/notifications/sandbox-toast.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Thin wrapper around `sonner` toast — applies default durations per toast type (success/info/warning/error/loading) and exports a themed `<SandboxToaster>` using CSS-variable-driven colors.
- **Props (SandboxToaster):** `ToasterProps` (sonner) with sandbox default styling
- **Variants/State:** —
- **Uses:** `sonner` Toaster/toast

#### apps/app-shell-app/src/sandbox/src/pages/account-management

### BrandManagementPage (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/BrandManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Brand-management dashboard — brand health/awareness/sentiment/reach metric cards, timeframe selector, tabs for deeper brand analytics.
- **Props:** `none`
- **Variants/State:** timeframe local state
- **Uses:** ui-kit `Card/Button/Input/Badge/Tabs/Avatar/Progress`, many lucide icons

### BrandPage (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/BrandPage.tsx`
- **Kind:** page-level
- **Purpose:** Brand identity reference page — color palette (with copy-to-clipboard), brand assets list, brand values, tabbed sections.
- **Props:** `none`
- **Variants/State:** copied (clipboard feedback) state
- **Uses:** ui-kit `Card/Button/Input/Badge/Tabs/Avatar`, lucide icons

### CompanyManagementPage (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/CompanyManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Company/account CRUD-style management page — search, filter, add/edit dialogs, dropdown row actions, tabbed views over company records.
- **Props:** `none`
- **Variants/State:** (dialog open/search/filter state, not fully read)
- **Uses:** ui-kit `Card/Button/Input/Label/Badge/Tabs/Dialog/DropdownMenu/Select`, many lucide icons

### CompanyPage (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/CompanyPage.tsx`
- **Kind:** page-level
- **Purpose:** Company profile/about page — company info block, departments list, milestones timeline, certifications, tabs.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit `Card/Button/Input/Badge/Tabs/Avatar`, lucide icons

### LocationManagementPage (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/LocationManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Location/site CRUD-style management page — search, filter, add/edit dialogs, dropdown row actions, tabbed views over location records (warehouse/store/home icon variants).
- **Props:** `none`
- **Variants/State:** (dialog open/search/filter state, not fully read)
- **Uses:** ui-kit `Card/Button/Input/Label/Badge/Tabs/Dialog/DropdownMenu/Select`, many lucide icons
