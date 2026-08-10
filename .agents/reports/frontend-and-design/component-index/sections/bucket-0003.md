<!-- bucket 0003 -->

#### apps/app-shell-app/platform/workspace-ui/src

### Conversations
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Conversations.tsx`
- **Kind:** react
- **Purpose:** Analytics dashboard for team conversations — KPI cards, channel breakdown, timeline/response-time charts, and pod leaderboard, all from local mock data.
- **Props:** `none`
- **Variants/State:** `selectedPeriod`, `selectedChannel` local filters
- **Uses:** ui-kit Card/Badge/Button/Tabs/Progress/Input/Select, shell_components chart (Line/Bar/Pie), `UserAvatar`, `getAllUsers`, `CallLog`

### CookiesBanner
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CookiesBanner.tsx`
- **Kind:** react
- **Purpose:** Bottom-of-page cookie consent banner with accept-all/reject/customize actions, persisted via localStorage; opens `CookiesModal` for granular choices.
- **Props:** `none`
- **Variants/State:** `showBanner`, `showModal`; animated in/out via motion
- **Uses:** `Button` (ui-kit), `CookiesModal`, `motion/react`

### CookiesModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CookiesModal.tsx`
- **Kind:** react
- **Purpose:** Dialog-like modal for detailed cookie preference management (necessary/analytics/marketing/personalization toggles).
- **Props:** `{ isOpen: boolean; onClose: () => void }`
- **Variants/State:** `showSettings`, `preferences` (loaded/saved to localStorage)
- **Uses:** ui-kit Card/Switch/Separator/Badge/Tabs, `toast` from sandbox-toast

### CouponModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CouponModal.tsx`
- **Kind:** react
- **Purpose:** Detail dialog for a marketing coupon showing usage stats, revenue charts, and edit/delete/duplicate/status actions.
- **Props:** `{ coupon: Coupon | null; open: boolean; onOpenChange: (open) => void; onEdit?; onDelete?; onDuplicate?; onStatusChange? }`
- **Variants/State:** exports `Coupon` interface; tabs for detail sections
- **Uses:** ui-kit Dialog/Badge/Separator/Tabs/Progress, shell_components chart (Line/Area), `copyToClipboard`, `toast`

### CronTaskManager
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CronTaskManager.tsx`
- **Kind:** react
- **Purpose:** Dialog-triggered manager for scheduled ("cron") tasks — create/edit/delete/toggle recurring meetings/tasks/deadlines.
- **Props:** `{ trigger?: React.ReactNode }`
- **Variants/State:** `isOpen`, `cronTasks`, `editingTask`, `formData`; listens for a `cron-tasks-updated` window event
- **Uses:** ui-kit Dialog/Input/Label/Textarea/Switch/Badge/Card/ScrollArea/Select, `lib/cronScheduler` helpers, `toast`

### CustomTabEnhanced
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CustomTabEnhanced.tsx`
- **Kind:** react
- **Purpose:** Custom analytics tab with a live-updating gauge metric, goal slider, and campaign ROI sparkline charts.
- **Props:** `{ campaignROI: Array<{ campaign: string; roi: number; spend: number; revenue: number }> }`
- **Variants/State:** `selectedMetric`, `goalValue`, `refreshKey`, `liveMetric` (interval-updated)
- **Uses:** shell_components chart (RadialBar/Line/Area), ui-kit Card/Badge/Button/Slider/Input/Label/Select, `toast`

### DataEventModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/DataEventModal.tsx`
- **Kind:** react
- **Purpose:** Detail dialog for a single tracked analytics/data event (conversion, pageview, click, etc.) showing device/location/campaign metadata.
- **Props:** `{ event: DataEvent | null; open: boolean; onOpenChange: (open) => void }`
- **Variants/State:** exports `DataEvent` interface; icon/color varies by `eventType`
- **Uses:** ui-kit Dialog/Badge/Separator/Tabs/ScrollArea, `copyToClipboard`, `toast`

### DataTableWithPagination
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/DataTableWithPagination.tsx`
- **Kind:** react
- **Purpose:** Generic paginated data table — renders columns/rows with optional custom cell renderers and page controls.
- **Props:** `{ data: T[]; columns: Column<T>[]; itemsPerPage?: number }` (also exports `Column<T>` type)
- **Variants/State:** `currentPage`, `itemsPerPage`
- **Uses:** ui-kit Table primitives, `PaginationControls`

### Deals
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Deals.tsx`
- **Kind:** react
- **Purpose:** Sales-deals analytics dashboard — KPIs, pipeline stage breakdown, timeline chart, deal-size distribution, pod leaderboard, from mock data.
- **Props:** `none`
- **Variants/State:** `selectedPeriod`, `selectedStage`
- **Uses:** ui-kit Card/Badge/Button/Tabs/Progress/Input/Select, shell_components chart (Line/Bar/Pie), `UserAvatar`, `getAllUsers`

### DeviceInfoModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/DeviceInfoModal.tsx`
- **Kind:** react
- **Purpose:** Dialog trigger button showing detailed device/network/browser/viewport/battery/orientation diagnostics.
- **Props:** `none`
- **Variants/State:** none local; reads several device hooks
- **Uses:** hooks `useDeviceDetect`/`useNetworkState`/`useBattery`/`useViewport`/`useOrientation`/`useBreakpoint`, ui-kit Dialog/Card/Badge/Separator

### DistributionTabEnhanced
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/DistributionTabEnhanced.tsx`
- **Kind:** react
- **Purpose:** Analytics tab showing channel-distribution pie, conversion funnel, performance-score radial, and audience-metrics radar charts with summary stat cards.
- **Props:** `{ channelDistribution; conversionFunnel; performanceScore; audienceMetrics; handleEditChart: (chartName, data) => void }`
- **Variants/State:** `—`
- **Uses:** shell_components chart (Pie/Funnel/Treemap/RadialBar/Radar), ui-kit Card/Badge/Button

### EditorSetupNotice
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/EditorSetupNotice.tsx`
- **Kind:** react
- **Purpose:** Alert banner instructing the user how to enable a licensed image/video editor (Pintura or IMG.LY) that is currently disabled.
- **Props:** `{ editorName: 'Pintura' | 'IMG.LY'; setupUrl: string; licenseUrl: string }`
- **Variants/State:** `—`
- **Uses:** ui-kit Alert, Button

### EpicModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/EpicModal.tsx`
- **Kind:** react
- **Purpose:** Detail dialog for a project "epic" showing progress charts, task breakdown, and edit/delete/status actions.
- **Props:** `{ epic: Epic | null; open: boolean; onOpenChange; onEdit?; onDelete? }` (also exports `Epic` interface)
- **Variants/State:** tab sections
- **Uses:** ui-kit Dialog/Badge/Separator/Tabs/Progress/ScrollArea, shell_components chart (Bar/Pie), `toast`

### ErrorBoundary
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ErrorBoundary.tsx`
- **Kind:** react (class component)
- **Purpose:** App-wide error boundary catching render errors; includes special-cased auto-reload/cache-clear logic for a known `ViewOptionsPage` cache bug, plus a fallback error UI.
- **Props:** `{ children: ReactNode; fallback?: ReactNode }`
- **Variants/State:** class state `{ hasError, error, errorInfo }`
- **Uses:** ui-kit Button/Card, `toSandboxRouteHref`

### EventModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/EventModal.tsx`
- **Kind:** react
- **Purpose:** Detail dialog for a marketing/company event (webinar, workshop, etc.) with attendee list, notes, and edit/delete/status actions.
- **Props:** `{ event: Event | null; open: boolean; onOpenChange; onEdit?; onDelete?; onStatusChange? }` (exports `Event`, local `Note` interfaces)
- **Variants/State:** tabs; uses `UserAvatar`
- **Uses:** ui-kit Dialog/Badge/Separator/Tabs/Textarea/Progress, `UserAvatar`, `getUserByName`/`getAllUsers`, `TaskQuickView`, `toast`

### ExpenseModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ExpenseModal.tsx`
- **Kind:** react
- **Purpose:** Create/edit form dialog for a business expense (vendor, amount, category, recurrence, receipts, tax-deductible flag, etc.).
- **Props:** likely `{ expense?/open/onOpenChange/onSave }` (exports `Expense` interface; props interface truncated but same modal-form pattern)
- **Variants/State:** form state via multiple fields; tabs
- **Uses:** ui-kit Dialog/Input/Label/Textarea/Switch/Select/Tabs/Badge, `toast`

### FilterBar
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/FilterBar.tsx`
- **Kind:** react
- **Purpose:** Reusable search + multi-field filter bar with active-filter badges and a popover for filter options.
- **Props:** `{ searchQuery; onSearchChange; filterOptions: FilterOption[]; activeFilters; onFilterChange; onClearFilters; activeFilterCount?; placeholder? }` (also exports `FilterOption` type)
- **Variants/State:** `filterPopoverOpen`
- **Uses:** ui-kit Input/Button/Select/Badge/Popover/Label

### Footer
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Footer.tsx`
- **Kind:** react
- **Purpose:** Full site footer with grouped link columns (product/auth/store/resources/legal) and social icons.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `react-router-dom` Link, lucide-react icons

### GrowthMetrics
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/GrowthMetrics.tsx`
- **Kind:** react
- **Purpose:** Large collapsible growth-metrics panel covering many metric types (sources, contacts, leads, companies, channels, posts, etc.) with multiple chart types.
- **Props:** likely takes metric data (file is 2017 lines; exports `MetricType` union)
- **Variants/State:** `useMemo`/`useState` driven per-metric views
- **Uses:** ui-kit Card/Collapsible/Button, shell_components chart (Line/Area/Bar/Pie/Composed)

### Header
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Header.tsx`
- **Kind:** react
- **Purpose:** Authenticated-app top header with logo/launchpad link, system status bar, device info modal, and theme toggle.
- **Props:** `none`
- **Variants/State:** hides on auth pages; uses `useTheme`/`useAppMode` contexts
- **Uses:** ui-kit Button/DropdownMenu, `UserAvatar`, `PhoneDialer`, `NotificationDrawer`, `SystemStatusBar`, `DeviceInfoModal`

### HomeDashboardCard
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/HomeDashboardCard.tsx`
- **Kind:** react
- **Purpose:** Animated launchpad card linking to a page/app, with a gradient thumbnail and quick-view dialogs for analytics/team/work.
- **Props:** `{ page: PageItem }`
- **Variants/State:** `showAnalytics`, `showTeam`, `showWork`
- **Uses:** ui-kit Card/Badge/Button/Dialog, `motion/react`

### HomePageHeader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/HomePageHeader.tsx`
- **Kind:** react
- **Purpose:** Marketing/frontend-mode site header with scroll-aware styling, expandable nav sections, theme toggle, and mobile menu; hidden in backend mode.
- **Props:** `none`
- **Variants/State:** `mobileMenuOpen`, `scrolled`, `expandedSection`; gated by `useAppMode`/`useSandboxChrome`
- **Uses:** ui-kit Button, `ModeToggle`, `useTheme`, `useAppMode`, `useSandboxChrome`

### IdleTracker
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/IdleTracker.tsx`
- **Kind:** react
- **Purpose:** Detects user inactivity and shows a warning dialog before triggering idle/active callbacks (e.g. for auto-logout).
- **Props:** `{ idleTimeout?: number; warningTimeout?: number; onIdle?: () => void; onActive?: () => void }`
- **Variants/State:** `isIdle` (via `useIdle`), `showWarning`
- **Uses:** hooks `useIdle`/`useToggle`, ui-kit Dialog/Button, `isDevelopmentBuild`

### IncomeModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/IncomeModal.tsx`
- **Kind:** react
- **Purpose:** Create/edit form dialog for recording business income (client, amount, category, payment method, recurrence, tax fields).
- **Props:** form-dialog props (exports `Income` interface)
- **Variants/State:** tabs; multi-field form state
- **Uses:** ui-kit Dialog/Input/Label/Textarea/Switch/Select/Tabs/Badge, `toast`

### InvoiceModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/InvoiceModal.tsx`
- **Kind:** react
- **Purpose:** Create/edit dialog for an invoice with dynamic line items, tax/total calculation, and status.
- **Props:** `{ open; onOpenChange; invoice?: Invoice; onSave: (invoice) => void }` (exports `Invoice`, `InvoiceLineItem`)
- **Variants/State:** line-item add/remove; default invoice template
- **Uses:** ui-kit Dialog/Input/Label/Textarea/Select/Badge/ScrollArea, `toast`

### KeyboardShortcuts
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/KeyboardShortcuts.tsx`
- **Kind:** react
- **Purpose:** Global keyboard-shortcut handler and help dialog (opened via `?`), including a "g then d/c/p/s" navigation chord sequence.
- **Props:** `none`
- **Variants/State:** `isOpen` toggled via `useToggle`/`useKeyPress`
- **Uses:** hooks `useKeyPress`/`useToggle`, ui-kit Dialog/Badge/Card, `react-router-dom` navigate

### KeypadModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/KeypadModal.tsx`
- **Kind:** react
- **Purpose:** Animated phone dialer/keypad modal with recents/contacts/search tabs and call initiation.
- **Props:** `{ isOpen: boolean; onClose: () => void; onCall?: (phoneNumber) => void }`
- **Variants/State:** `phoneNumber`, `activeTab`
- **Uses:** ui-kit Button, `motion/react`, `toast`

### KpiDashboard
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/KpiDashboard.tsx`
- **Kind:** react
- **Purpose:** Home dashboard section showing a welcome header and a horizontally-scrolling quick-access strip of team members with status indicators, opening a member dialog on click.
- **Props:** `none`
- **Variants/State:** `selectedMember`, `memberDialogOpen`
- **Uses:** ui-kit Card/Badge, `UserAvatar`, `TeamMemberDialog`, `currentUser`/`getAllUsers`

### LandingFooter
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LandingFooter.tsx`
- **Kind:** react
- **Purpose:** Marketing-landing-page footer with brand block, quick links, and a cookies-preferences trigger/mode switcher.
- **Props:** `none`
- **Variants/State:** `showCookiesModal`; uses `useAppMode`
- **Uses:** `CookiesModal`, ui-kit Button, `react-router-dom` Link

### LandingHeader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LandingHeader.tsx`
- **Kind:** react
- **Purpose:** Scroll-aware marketing landing header with theme toggle, mode toggle, and cart-count badge; hidden in backend mode.
- **Props:** `none`
- **Variants/State:** `scrolled`, `cartCount` (listens for `cartUpdated` event)
- **Uses:** ui-kit Button/Badge, `ModeToggle`, `useTheme`, `useAppMode`, `useSandboxChrome`, `getCartItemCount`

### LandingPagesManager
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LandingPagesManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager for marketing landing pages backed by an Airtable-like data layer (list, create, delete) with a create dialog form.
- **Props:** `none`
- **Variants/State:** `pages`, `loading`, `dialogOpen`, `formData`
- **Uses:** `lib/airtable` (getLandingPages/createLandingPage/etc.), ui-kit Button/Card/Input/Select/Label/Dialog/Badge, `toast`, `SandboxRouteLoadingState`

### LeadMagnetPopup
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LeadMagnetPopup.tsx`
- **Kind:** react
- **Purpose:** Scroll/time-triggered popup offering a downloadable lead magnet with email capture, dismissible and remembers state via localStorage.
- **Props:** `{ title?; description?; offerText?; ctaText?; scrollTrigger?: number; timeTrigger?: number }`
- **Variants/State:** `isVisible`, `email`, `isSubmitted`, `scrollPercentage`, `timeElapsed`
- **Uses:** ui-kit Button/Input/Card, `motion/react`

### LegacyWorkspaceLayout
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LegacyWorkspaceLayout.tsx`
- **Kind:** layout
- **Purpose:** Minimal legacy page shell with a skip-link, simple branded header, and a content-width-constrained main area.
- **Props:** `{ children: ReactNode; contentClassName?: string; workspaceName?: string }` (also exports as `Layout` and default)
- **Variants/State:** `—`
- **Uses:** none external (pure div/anchor markup)

### LineChartsTabEnhanced
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LineChartsTabEnhanced.tsx`
- **Kind:** react
- **Purpose:** Analytics tab with revenue-trend line/area/composed charts, forecasting, comparison mode, and metric/period selectors.
- **Props:** `{ campaignPerformance: any[]; handleEditChart: (chartName, data) => void }`
- **Variants/State:** `selectedMetric`, `selectedPeriod`, `comparisonMode`
- **Uses:** shell_components chart (Line/Area/Composed/Brush), ui-kit Card/Badge/Button/Select

### ListManager
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ListManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager for email-list contacts backed by Airtable-like data layer, with a table view and create dialog.
- **Props:** `none`
- **Variants/State:** `contacts`, `loading`, `dialogOpen`, `formData`
- **Uses:** `lib/airtable` (getEmailLists/createEmailList/etc.), ui-kit Button/Card/Input/Select/Label/Dialog/Badge/Table, `toast`, `SandboxRouteLoadingState`

### Cursor / LiveCursors
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LiveCursors.tsx`
- **Kind:** react
- **Purpose:** Renders a single fading-in colored cursor SVG with initials label (`Cursor`) and, per the file's continuation, a container (`LiveCursors`) that positions multiple collaborators' cursors for real-time presence.
- **Props:** `Cursor: { clientId; x; y; color?; name? }`; `LiveCursorsProps` (truncated, presumably a members/cursors list)
- **Variants/State:** `isVisible` fade-in
- **Uses:** none external besides React

### LivePresenceBar
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LivePresenceBar.tsx`
- **Kind:** react
- **Purpose:** Horizontal bar of avatar badges showing currently-present collaborators with hover cards revealing name/location/status.
- **Props:** `{ members: Member[]; locations?: Map<string, {...}>; className?: string }`
- **Variants/State:** deterministic gradient-per-client via hash
- **Uses:** ui-kit Badge/Avatar/HoverCard

### LocationModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LocationModal.tsx`
- **Kind:** react
- **Purpose:** Create/edit form dialog for a physical location (project site, warehouse, factory, filming set, etc.) with address, contact, and facility fields.
- **Props:** `{ open: boolean; onOpenChange: (open) => void; location?: any }`
- **Variants/State:** `formData` object; `locationTypes` list drives icon/type selection
- **Uses:** ui-kit Dialog/Input/Label/Select/Textarea/Tabs/Badge

### MainDashboardCard
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/MainDashboardCard.tsx`
- **Kind:** react
- **Purpose:** Animated launchpad card variant (secondary/accent gradient) linking to a page, with an analytics quick-view dialog.
- **Props:** `{ page: PageItem }`
- **Variants/State:** `showAnalytics`
- **Uses:** ui-kit Card/Badge/Button/Dialog, `motion/react`

### MapsTabEnhanced
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/MapsTabEnhanced.tsx`
- **Kind:** react
- **Purpose:** Geographic/maps analytics tab with scatter/composed charts for location-based metrics (traffic, devices, industries) and filter/export controls.
- **Props:** `{ handleEditChart?: (chartName, data) => void }`
- **Variants/State:** local selection state (tabs, filters)
- **Uses:** shell_components chart (Composed/Scatter/Bar/Line), ui-kit Card/Badge/Button/Select/Tabs
