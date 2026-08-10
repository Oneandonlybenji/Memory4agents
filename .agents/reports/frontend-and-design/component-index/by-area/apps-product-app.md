# Component index — `apps/product-app`

_Original snapshot: 127 source files across 4 bucket(s); 127 catalogued entries._

[← master index](../INDEX.md)

> **Disposition (2026-07-24): retained historical catalogue.** A current ignored-file-aware scan (`rg --files apps/product-app -g '*.tsx' -g '*.astro'`) finds 130 source files. This snapshot contains 127 unique explicit paths; 126 still exist and 1 no longer does. The descriptions remain useful historical context, but this file is not a current completeness claim or an actionable component backlog. Its recorded generator and assembler are absent; the current app-owned component-directory inventory is [`design_system/checklists/app-components/product-app-components.md`](../../../../../design_system/checklists/app-components/product-app-components.md).

---

<!-- bucket 0050 -->

#### apps/product-app/product_components (root)

### App
- **Path:** `apps/product-app/product_components/App.tsx`
- **Kind:** react
- **Purpose:** Root product app component; wires the SPA router and a fixed light/dark theme toggle, showing a workspace loading shell until the router is ready.
- **Props:** `none` (default export)
- **Variants/State:** `router`, `theme` local state; also renders local `ProductRootThemeToggle` and `ProductShellLoadingScreen` helper components.
- **Uses:** `WorkspaceShellLoadingLayout`, `createProductRouter`, `ProductWorkspaceLoadingPanel`, lucide `Moon`/`Sun`, `RouterProvider`.

### ProductLayout
- **Path:** `apps/product-app/product_components/Layout.tsx`
- **Kind:** react | layout
- **Purpose:** Route layout wrapping product pages in the shared `WorkspaceAppFrame`, reporting navigation/bootstrap analytics events and rendering child routes via `<Outlet>`.
- **Props:** `none` (reads route location internally)
- **Variants/State:** tracks bootstrap-reported flag via `useRef`.
- **Uses:** `WorkspaceAppFrame`, `NavLink`, `getProductPageLabel`, `productWorkspaceNavItems`, observability reporters.

### ProductPageFrame
- **Path:** `apps/product-app/product_components/ProductPageFrame.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of the canonical `ProductPageFrame` from `src/app/product_components/ProductPageFrame`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### ProductRouteDataState
- **Path:** `apps/product-app/product_components/ProductRouteDataState.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of the canonical `ProductRouteDataState` module.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### ProductRouteLoadingState
- **Path:** `apps/product-app/product_components/ProductRouteLoadingState.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of the canonical `ProductRouteLoadingState` module (provides `ProductWorkspaceLoadingPanel`).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### RootLayout
- **Path:** `apps/product-app/product_components/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root HTML layout for the product app; imports global/shell CSS and sets page metadata title.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** app-shell product CSS, app-local `app.css`.

### loading (default export)
- **Path:** `apps/product-app/product_components/loading.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Thin re-export shim pointing at the canonical Next.js route loader `src/app/loading.next.tsx`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

#### apps/product-app/product_components/offer-creation

### DashboardLayout
- **Path:** `apps/product-app/product_components/offer-creation/layout/dashboard-layout.tsx`
- **Kind:** react | layout
- **Purpose:** Collapsible sidebar shell for the "Funnel AI" offer-creation dashboard with nav links, theme toggle, and command palette trigger; renders child routes via `<Outlet>`.
- **Props:** `none`
- **Variants/State:** `sidebarOpen` boolean, `theme` from `next-themes`.
- **Uses:** `Button`, `cn` (ui-kit), lucide icons, `NavLink`/`Outlet`.

### ScenarioComparison
- **Path:** `apps/product-app/product_components/offer-creation/scenario/scenario-comparison.tsx`
- **Kind:** react
- **Purpose:** Modal dialog comparing multiple revenue scenarios side-by-side as charts and a metrics table, with diff highlighting.
- **Props:** `{ open: boolean; onClose: () => void; scenarios: Scenario[]; onRemoveScenario: (id: string) => void }`
- **Variants/State:** chart vs table tab view.
- **Uses:** `Dialog`, `Card`, `Badge`, `Tabs` (ui-kit), shell chart primitives (`LineChart`/`BarChart`), `calculateScenarioMetrics`/`calculateDiff`.

### ScenarioCreator
- **Path:** `apps/product-app/product_components/offer-creation/scenario/scenario-creator.tsx`
- **Kind:** react
- **Purpose:** Modal form to name, describe, and tag a scenario before saving it to local storage.
- **Props:** `{ open: boolean; onClose: () => void; currentInputs: ScenarioInputs; existingScenario?: Scenario; onSave: (scenario: Scenario) => void }`
- **Variants/State:** `name`, `description`, `tagInput`, `tags` local state.
- **Uses:** `Dialog`, `Input`, `Label`, `Textarea`, `Badge` (ui-kit), `createScenario`/`saveScenarioToLocalStorage`.

### ScenarioLibrary
- **Path:** `apps/product-app/product_components/offer-creation/scenario/scenario-library.tsx`
- **Kind:** react
- **Purpose:** Modal browser for saved scenarios with search/tag filtering, load/edit/duplicate/delete actions.
- **Props:** `{ open: boolean; onClose: () => void; onLoad: (s: Scenario) => void; onEdit: (s: Scenario) => void }`
- **Variants/State:** `scenarios`, `searchQuery`, `selectedTags`.
- **Uses:** `Dialog`, `Input`, `Badge`, `Card` (ui-kit), scenario-utils persistence helpers.

### ScenarioTemplates
- **Path:** `apps/product-app/product_components/offer-creation/scenario/scenario-templates.tsx`
- **Kind:** react
- **Purpose:** Modal gallery of pre-built scenario templates grouped by category for quick scenario creation.
- **Props:** `{ open: boolean; onClose: () => void; onSelect: (template: ScenarioTemplate) => void }`
- **Variants/State:** icon lookup map by template category.
- **Uses:** `Dialog`, `Card`, `Badge` (ui-kit), `scenarioTemplates` data.

### WhatIfStudio
- **Path:** `apps/product-app/product_components/offer-creation/scenario/what-if-studio.tsx`
- **Kind:** react
- **Purpose:** Interactive "what-if" modal letting users apply named change sets/sliders to baseline inputs and preview projected metrics on a chart before applying or saving as a scenario.
- **Props:** `{ open: boolean; onClose: () => void; baselineInputs: ScenarioInputs; onApply: (inputs) => void; onSaveAsScenario: (inputs) => void }`
- **Variants/State:** active change sets, live-computed metrics.
- **Uses:** `Dialog`, `Card`, `Slider`, `Badge` (ui-kit), shell `LineChart`, `calculateScenarioMetrics`.

#### apps/product-app/product_components/offer-creation/screens

### AIOptimization
- **Path:** `apps/product-app/product_components/offer-creation/screens/ai-optimization.tsx`
- **Kind:** react | page-level
- **Purpose:** Screen listing AI-generated optimization recommendations (impact, confidence, estimated lift/revenue) with apply/dismiss actions.
- **Props:** `none`
- **Variants/State:** static recommendation dataset; local UI state for applying/expanding items.
- **Uses:** `Card`, `Badge`, `Progress` (ui-kit), `motion/react`.

### AnalyticsCenter
- **Path:** `apps/product-app/product_components/offer-creation/screens/analytics-center.tsx`
- **Kind:** react | page-level
- **Purpose:** Analytics dashboard screen with traffic/device/engagement charts and export action.
- **Props:** `none`
- **Variants/State:** tabbed views via `Tabs`.
- **Uses:** `Card`, `Tabs` (ui-kit), shell chart primitives (Bar/Line/Pie).

### AnalyticsHub
- **Path:** `apps/product-app/product_components/offer-creation/screens/analytics-hub.tsx`
- **Kind:** react | page-level
- **Purpose:** Combined analytics + experiments hub screen showing traffic metrics, A/B test results, and revenue charts.
- **Props:** `none`
- **Variants/State:** tabbed sections (analytics/experiments), play/pause experiment state.
- **Uses:** `Card`, `Badge`, `Tabs` (ui-kit), shell chart primitives.

### Dashboard
- **Path:** `apps/product-app/product_components/offer-creation/screens/dashboard.tsx`
- **Kind:** react | page-level
- **Purpose:** Main offer-creation dashboard screen showing KPI cards (revenue, conversion) and trend charts.
- **Props:** `none`
- **Variants/State:** static `kpis` dataset drives cards.
- **Uses:** `Card`, `Badge`, `Button` (ui-kit), shell `LineChart`/`BarChart`/`AreaChart`.

### ExperimentComparison
- **Path:** `apps/product-app/product_components/offer-creation/screens/experiment-comparison.tsx`
- **Kind:** react | page-level
- **Purpose:** Screen comparing running/completed A/B experiments with variant metrics, confidence, and winner call-outs.
- **Props:** `none`
- **Variants/State:** tabbed views; run/pause experiment controls.
- **Uses:** `Card`, `Badge`, `Tabs` (ui-kit), shell `Bar`/`LineChart`.

### FunnelBuilder
- **Path:** `apps/product-app/product_components/offer-creation/screens/funnel-builder.tsx`
- **Kind:** react | page-level
- **Purpose:** Large drag-and-drop visual funnel builder screen for constructing multi-step marketing funnels (pages, emails, checkout) with settings, experiments, and launch controls.
- **Props:** `none`
- **Variants/State:** extensive local state for funnel steps, drag/drop, panels; largest file in this bucket (3321 lines).
- **Uses:** `react-dnd` (`useDrag`/`useDrop`), many lucide icons, presumably ui-kit primitives (not fully enumerated for budget).

### RevenueSimulator
- **Path:** `apps/product-app/product_components/offer-creation/screens/revenue-simulator.tsx`
- **Kind:** react | page-level
- **Purpose:** Revenue-simulation screen with sliders/inputs for pricing assumptions, integrating scenario creator/library/templates/comparison and what-if studio modals plus charts.
- **Props:** `none`
- **Variants/State:** scenario inputs, active modal toggles.
- **Uses:** `Card`, `Input`, `Slider`, `Badge` (ui-kit), `ScenarioCreator`, `ScenarioLibrary`, `ScenarioTemplates`, `ScenarioComparison`, `WhatIfStudio`, shell charts.

### Settings
- **Path:** `apps/product-app/product_components/offer-creation/screens/settings.tsx`
- **Kind:** react | page-level
- **Purpose:** Account/workspace settings screen with tabs for profile, billing, notifications, security, team members.
- **Props:** `none`
- **Variants/State:** `Tabs` sections; static `teamMembers` dataset.
- **Uses:** `Card`, `Input`, `Switch`, `Tabs`, `Badge`, `Separator` (ui-kit).

#### apps/product-app/product_components/offer-management

### AIAssistant
- **Path:** `apps/product-app/product_components/offer-management/AIAssistant.tsx`
- **Kind:** react
- **Purpose:** Panel offering AI-generated caption, hashtag, and posting-time suggestions for a social content post, with one-click apply.
- **Props:** `{ platform: ContentPost['platform']; brandName?: string; productName?: string; onApplySuggestion: (caption, hashtags?) => void }`
- **Variants/State:** copy-to-clipboard state, active suggestion tab.
- **Uses:** `@radix-ui/react-tabs`, `generateCaptionSuggestions`/`generateHashtagSuggestions`/`getPostingTimeRecommendations`.

### AdvancedFilters
- **Path:** `apps/product-app/product_components/offer-management/AdvancedFilters.tsx`
- **Kind:** react
- **Purpose:** Popover filter UI for content posts (search, platform, status, brand, date range).
- **Props:** `{ filters: FilterOptions; setFilters: (f) => void; brands: Brand[] }` (also exports `FilterOptions` type)
- **Variants/State:** `isFilterOpen`; derives `hasActiveFilters`.
- **Uses:** `@radix-ui/react-popover`.

### AnalyticsDashboard
- **Path:** `apps/product-app/product_components/offer-management/AnalyticsDashboard.tsx`
- **Kind:** react
- **Purpose:** Content-marketing analytics dashboard computing post performance, brand comparisons, and insights from published posts.
- **Props:** `{ contentPosts: ContentPost[]; brands: Brand[] }`
- **Variants/State:** `timeframe` selector; memoized performance/insight calculations.
- **Uses:** shell chart primitives, `generateMockPerformance`/`calculateBrandPerformance`/`generateInsights`.

### ApprovalWorkflow
- **Path:** `apps/product-app/product_components/offer-management/ApprovalWorkflow.tsx`
- **Kind:** react
- **Purpose:** Small approval-status widget (pending/approved/rejected) with approve/reject/submit actions, gated by user permission flags.
- **Props:** `{ item: {...}; onApprove; onReject; onSubmitForApproval; users: User[]; currentUser: User; canApprove: boolean; canSubmit: boolean }`
- **Variants/State:** —
- **Uses:** lucide `CheckCircle`/`XCircle`/`Clock`/`Send`.

### AssetLibrary
- **Path:** `apps/product-app/product_components/offer-management/AssetLibrary.tsx`
- **Kind:** react
- **Purpose:** Dialog-based media asset library for uploading, tagging, searching, exporting, and selecting images/videos.
- **Props:** `{ assets: Asset[]; setAssets; selectionMode?: boolean; selectedAssets?: string[]; onSelectionChange?; maxSelection? }` (also exports `Asset` type)
- **Variants/State:** upload dialog open, search/tag filters, selection mode.
- **Uses:** `@radix-ui/react-dialog`, `exportAssetsToCSV`.

### BrandsManager
- **Path:** `apps/product-app/product_components/offer-management/BrandsManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager screen/panel for brand records (create/edit/delete, CSV export).
- **Props:** `{ brands: Brand[]; setBrands: (b) => void }`
- **Variants/State:** dialog open, editing brand, form data.
- **Uses:** `@radix-ui/react-dialog`, `exportBrandsToCSV`.

### BulkActionsToolbar
- **Path:** `apps/product-app/product_components/offer-management/BulkActionsToolbar.tsx`
- **Kind:** react
- **Purpose:** Floating toolbar shown when items are multi-selected, offering delete/duplicate/reschedule/status-change/clear actions.
- **Props:** `{ selectedCount: number; onClear; onDelete; onDuplicate?; onReschedule?; onChangeStatus? }`
- **Variants/State:** renders `null` when `selectedCount === 0`.
- **Uses:** `motion/react` for enter/exit animation.

### CalendarListView
- **Path:** `apps/product-app/product_components/offer-management/CalendarListView.tsx`
- **Kind:** react
- **Purpose:** List-style rendering of scheduled content posts with platform icon/color, status, and selection checkboxes.
- **Props:** `{ posts: ContentPost[]; brands: Brand[]; onPostClick; selectedPosts: Set<string>; onToggleSelect }`
- **Variants/State:** platform icon/color lookup maps.
- **Uses:** `date-fns` `format`, `motion/react`.

### CalendarTimelineView
- **Path:** `apps/product-app/product_components/offer-management/CalendarTimelineView.tsx`
- **Kind:** react
- **Purpose:** Gantt-style timeline view of content posts overlaid with campaign date ranges.
- **Props:** `{ posts; brands; campaigns: Campaign[]; currentDate: Date; onPostClick; onCampaignClick? }`
- **Variants/State:** —
- **Uses:** `date-fns` interval helpers, `motion/react`.

### CalendarViewSwitcher
- **Path:** `apps/product-app/product_components/offer-management/CalendarViewSwitcher.tsx`
- **Kind:** react
- **Purpose:** Segmented control to switch the content calendar between month/week/list/timeline views.
- **Props:** `{ activeView: CalendarView; onViewChange: (v) => void }` (also exports `CalendarView` type)
- **Variants/State:** active view highlight.
- **Uses:** lucide `Calendar`/`List`/`LayoutGrid`/`Clock`.

### CalendarWeekView
- **Path:** `apps/product-app/product_components/offer-management/CalendarWeekView.tsx`
- **Kind:** react
- **Purpose:** Week-grid view of scheduled content posts by day with platform icons/colors and selection.
- **Props:** `{ posts; brands; currentDate: Date; onPostClick; selectedPosts: Set<string>; onToggleSelect }`
- **Variants/State:** —
- **Uses:** `date-fns` week helpers.

### CampaignManager
- **Path:** `apps/product-app/product_components/offer-management/CampaignManager.tsx`
- **Kind:** react
- **Purpose:** Full campaign CRUD/management screen combining campaign list/edit dialog, performance metrics, approval workflow, and comments per campaign.
- **Props:** `{ campaigns; setCampaigns; brands; contentPosts; setContentPosts; users; currentUser; comments; setComments; notifications; setNotifications }`
- **Variants/State:** dialog open/editing, progress bars.
- **Uses:** `@radix-ui/react-dialog`, `@radix-ui/react-progress`, `date-fns`, `generateMockPerformance`, `ApprovalWorkflow`, `CommentsPanel`.

### CommentsPanel
- **Path:** `apps/product-app/product_components/offer-management/CommentsPanel.tsx`
- **Kind:** react
- **Purpose:** Threaded comment list + input for a post or campaign item, notifying mentioned users.
- **Props:** `{ itemId; itemType: 'post' | 'campaign'; comments; setComments; users; currentUser; notifications; setNotifications }`
- **Variants/State:** comment input text.
- **Uses:** lucide `Send`/`Trash2`.

### ContentCalendar
- **Path:** `apps/product-app/product_components/offer-management/ContentCalendar.tsx`
- **Kind:** react | page-level
- **Purpose:** Top-level content calendar screen orchestrating month grid, drag-and-drop rescheduling, post editor dialog, filters, asset picker, AI assistant, validations, approvals, and comments.
- **Props:** `{ contentPosts; setContentPosts; brands; products; assets; setAssets; campaigns; users; currentUser; comments; setComments; notifications; setNotifications }`
- **Variants/State:** month navigation, dialog/tab state, drag-drop.
- **Uses:** `DndProvider`/`react-dnd`, `date-fns`, `AssetLibrary`, `AdvancedFilters`, `AIAssistant`, `ApprovalWorkflow`, `CommentsPanel`, `exportContentPostsToCSV`, `validatePost`.

### EmptyState
- **Path:** `apps/product-app/product_components/offer-management/EmptyState.tsx`
- **Kind:** react
- **Purpose:** Generic empty-state placeholder with icon, title, description, optional action button and illustration.
- **Props:** `{ icon: LucideIcon; title: string; description: string; action?: { label; onClick }; illustration?: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `motion/react` for entrance animation.

### LocationsManager
- **Path:** `apps/product-app/product_components/offer-management/LocationsManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager for business location records (address, type, contact info) with search and empty state.
- **Props:** `{ locations: Location[]; setLocations }` (also exports `Location` type)
- **Variants/State:** dialog open/editing, search query.
- **Uses:** `@radix-ui/react-dialog`, `motion/react`, `EmptyState`.

### NicheManager
- **Path:** `apps/product-app/product_components/offer-management/NicheManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager for target-audience "niche" records (name, description, audience, keywords, color).
- **Props:** `{ niches: Niche[]; setNiches }`
- **Variants/State:** add/edit form toggle, form data.
- **Uses:** lucide `Plus`/`Pencil`/`Trash2`/`Target`/`Users`/`Hash`.

### NotificationsPanel
- **Path:** `apps/product-app/product_components/offer-management/NotificationsPanel.tsx`
- **Kind:** react
- **Purpose:** Dropdown/panel listing notifications with mark-as-read (single/all) actions.
- **Props:** `{ notifications: Notification[]; setNotifications; users: User[]; onClose: () => void }`
- **Variants/State:** —
- **Uses:** lucide `X`/`CheckCircle`/`MessageSquare`/`AlertCircle`/`XCircle`.

### ProductsManager
- **Path:** `apps/product-app/product_components/offer-management/ProductsManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager for product/service catalog entries scoped to a brand, with availability toggle and CSV export.
- **Props:** `{ products: Product[]; setProducts; brands: Brand[] }`
- **Variants/State:** dialog open/editing, brand filter, form data.
- **Uses:** `@radix-ui/react-dialog`, `@radix-ui/react-select`, `exportProductsToCSV`.

<!-- bucket 0051 -->

#### apps/product-app/product_components/offer-management

### ServicesManager
- **Path:** `apps/product-app/product_components/offer-management/ServicesManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager for brand "services" (consulting/support/training/etc.) with search, brand filter, and add/edit dialog.
- **Props:** `{ services: Service[]; setServices: (services: Service[]) => void; brands: Brand[] }`
- **Variants/State:** local dialog open/edit state, search query, brand filter; `Service.category` union of 6 values
- **Uses:** Radix Dialog, motion/react, local `EmptyState`, lucide-react icons

### TeamManager
- **Path:** `apps/product-app/product_components/offer-management/TeamManager.tsx`
- **Kind:** react
- **Purpose:** Manages team/user list — add user, delete user (self-delete blocked), toggle active/inactive status.
- **Props:** `{ users: UserType[]; setUsers: (users: UserType[]) => void; currentUser: UserType }`
- **Variants/State:** `showAddUser` toggle, `newUser` form state
- **Uses:** lucide-react icons

#### apps/product-app/product_components/tracking-app

### Layout (tracking-app)
- **Path:** `apps/product-app/product_components/tracking-app/layout.tsx`
- **Kind:** layout
- **Purpose:** Route-level shell rendering the tracking-app `Sidebar` plus a scrollable `<Outlet/>` content area.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** react-router `Outlet`, local `Sidebar`

### MetricCard
- **Path:** `apps/product-app/product_components/tracking-app/metric-card.tsx`
- **Kind:** react
- **Purpose:** Small stat card showing a title, value, and trend indicator (up/down) with an icon badge.
- **Props:** `{ title: string; value: string; change: number; icon: LucideIcon; color: string }`
- **Variants/State:** positive/negative trend styling derived from `change`
- **Uses:** lucide-react TrendingUp/TrendingDown

### PageHeader (tracking-app)
- **Path:** `apps/product-app/product_components/tracking-app/page-header.tsx`
- **Kind:** react
- **Purpose:** Page title/subtitle header with an optional date-range dropdown picker.
- **Props:** `{ title: string; subtitle?: string; showDatePicker?: boolean }`
- **Variants/State:** `selectedRange` (from a fixed date-range list), `showDropdown` toggle
- **Uses:** lucide-react Calendar/ChevronDown

### Sidebar (tracking-app)
- **Path:** `apps/product-app/product_components/tracking-app/sidebar.tsx`
- **Kind:** react
- **Purpose:** Collapsible "TrackPulse" analytics nav sidebar with links to dashboard/events/funnels/users/etc.
- **Props:** `none`
- **Variants/State:** `collapsed` toggle changes width via CSS vars
- **Uses:** react-router `NavLink`, lucide-react icon set

#### apps/product-app/product_pages

### BizModel
- **Path:** `apps/product-app/product_pages/BizModel.tsx`
- **Kind:** page-level
- **Purpose:** Business-model overview page (revenue streams, key resources, customer segments) using tabbed cards.
- **Props:** `none`
- **Variants/State:** static mock arrays; Tabs for sections
- **Uses:** ui-kit Card/Button/Badge/Tabs, lucide-react icons

### DeviceMonitoringPage
- **Path:** `apps/product-app/product_pages/DeviceMonitoringPage.tsx`
- **Kind:** page-level
- **Purpose:** Large device/fleet monitoring dashboard with tabs, charts (line/bar/area/pie/radar), and location filter; simulates async loading.
- **Props:** `none`
- **Variants/State:** `selectedTab`, `loading`, `selectedLocation`
- **Uses:** ui-kit Card/Tabs/Badge/Progress/Button, shell chart components, recharts-style chart primitives, lucide-react icons

### DevicesAssetsPage
- **Path:** `apps/product-app/product_pages/DevicesAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table-based asset register for devices (laptops/phones/monitors/etc.) with add/edit/delete affordances.
- **Props:** `none`
- **Variants/State:** local `DeviceAsset[]` state, search
- **Uses:** `Layout` (LegacyWorkspaceLayout), ui-kit Table/Card/Input/Badge, lucide-react icons

### FactoryInformationPage
- **Path:** `apps/product-app/product_pages/FactoryInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single factory record (params-driven), with tabs, dialogs, dropdown menus, and form fields.
- **Props:** `none` (reads route params via `useParams`)
- **Variants/State:** extensive local form state; multiple dialogs/menus
- **Uses:** ui-kit Card/Tabs/Dialog/DropdownMenu/Select/Switch/Progress/ScrollArea

### MaterialsAssetsPage
- **Path:** `apps/product-app/product_pages/MaterialsAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table-based asset register for raw materials with reorder-level/unit-cost tracking.
- **Props:** `none`
- **Variants/State:** local `MaterialAsset[]` state, search
- **Uses:** `Layout`, ui-kit Table/Card/Input/Badge, lucide-react icons

### MetricsPage
- **Path:** `apps/product-app/product_pages/MetricsPage.tsx`
- **Kind:** page-level
- **Purpose:** Growth product metrics dashboard (engagement, conversion funnel, revenue) with bar/line/area charts.
- **Props:** `none`
- **Variants/State:** static mock chart datasets
- **Uses:** `Layout`, ui-kit Card/Badge, shell chart components

### Offers
- **Path:** `apps/product-app/product_pages/Offers.tsx`
- **Kind:** page-level
- **Purpose:** Simple list of offer/package cards (name, price, status, customers, revenue).
- **Props:** `none`
- **Variants/State:** static mock `offers` array
- **Uses:** ui-kit Card/Button/Badge, lucide-react icons

### OffersDashboardPage
- **Path:** `apps/product-app/product_pages/OffersDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Offer/revenue analytics dashboard with trend line, product/service pie, and expense bar charts across tabs.
- **Props:** `none`
- **Variants/State:** static mock datasets; Tabs
- **Uses:** ui-kit Card/Tabs, shell chart components, lucide-react icons

### ProductCatalogInformationPage
- **Path:** `apps/product-app/product_pages/ProductCatalogInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single product catalog entry (params-driven), with tabs, dialogs, dropdown menus, form fields.
- **Props:** `none` (route params via `useParams`)
- **Variants/State:** extensive local form state
- **Uses:** ui-kit Card/Tabs/Dialog/DropdownMenu/Select/Switch/Progress/ScrollArea

### ProductCatalogPage
- **Path:** `apps/product-app/product_pages/ProductCatalogPage.tsx`
- **Kind:** page-level
- **Purpose:** Paginated data table of product catalog seed records with search filtering across name/sku/brand.
- **Props:** `none`
- **Variants/State:** `searchQuery`; memoized filtered data
- **Uses:** `DataTableWithPagination`, `Layout`, ui-kit Card/Button/Input/Badge, `getToolsLabSeedRecords`

### ProductCategoriesPage
- **Path:** `apps/product-app/product_pages/ProductCategoriesPage.tsx`
- **Kind:** page-level
- **Purpose:** Paginated data table of product categories (parent, product count, active status) with name search.
- **Props:** `none`
- **Variants/State:** `searchQuery`; memoized filtered data
- **Uses:** `DataTableWithPagination`, `Layout`, ui-kit Card/Button/Input/Badge

### ProductDashboardPage
- **Path:** `apps/product-app/product_pages/ProductDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Top-level product dashboard showing key metric cards (total products, avg rating, units sold, views).
- **Props:** `none`
- **Variants/State:** static mock `productMetrics` array
- **Uses:** ui-kit Card, lucide-react icons

### ProductDataMap
- **Path:** `apps/product-app/product_pages/ProductDataMap.tsx`
- **Kind:** page-level
- **Purpose:** Visual "data map" of product-related sub-areas (catalog, SKUs, categories, pricing, etc.) linking to their routes.
- **Props:** `none`
- **Variants/State:** static `dataCategories` config
- **Uses:** react-router `Link`, ui-kit Card/Badge/Separator, lucide-react icons

### ProductFieldsPage
- **Path:** `apps/product-app/product_pages/ProductFieldsPage.tsx`
- **Kind:** page-level
- **Purpose:** Tabbed hub listing product entity types (catalog, inventory, pricing, categories, suppliers, orders, reviews) with counts and links.
- **Props:** `none`
- **Variants/State:** `activeTab`; scroll-to-top on mount
- **Uses:** `Layout`, ui-kit Card/Badge/Button/Tabs, lucide-react icons

### ProductInventoryPage
- **Path:** `apps/product-app/product_pages/ProductInventoryPage.tsx`
- **Kind:** page-level
- **Purpose:** Paginated data table of inventory seed records (quantity/location/status/type) with search.
- **Props:** `none`
- **Variants/State:** `searchQuery`; memoized/derived mock data
- **Uses:** `DataTableWithPagination`, `Layout`, ui-kit Card/Button/Input/Badge

### ProductLendingPage
- **Path:** `apps/product-app/product_pages/ProductLendingPage.tsx`
- **Kind:** page-level
- **Purpose:** Large lending/rental-of-products management page with tabs, charts (bar/line/pie/radar), forms, and alerts.
- **Props:** `none`
- **Variants/State:** extensive local state
- **Uses:** ui-kit Card/Tabs/Select/Switch/Progress/Alert, shell chart components

### ProductManagementPage
- **Path:** `apps/product-app/product_pages/ProductManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Large general product-management page with tabs, charts, forms, and alerts (mirrors lending page structure for a different domain).
- **Props:** `none`
- **Variants/State:** extensive local state
- **Uses:** ui-kit Card/Tabs/Select/Switch/Progress/Alert, shell chart components

### ProductMetricsPage
- **Path:** `apps/product-app/product_pages/ProductMetricsPage.tsx`
- **Kind:** page-level
- **Purpose:** Sales/category metrics dashboard with bar/line/pie charts over static sales and category datasets.
- **Props:** `none`
- **Variants/State:** static module-level datasets; scroll-to-top on mount
- **Uses:** `Layout`, ui-kit Card/Tabs, shell chart components

### ProductOrdersPage
- **Path:** `apps/product-app/product_pages/ProductOrdersPage.tsx`
- **Kind:** page-level
- **Purpose:** Paginated data table of product orders (quantity, date, total, delivery status) with search.
- **Props:** `none`
- **Variants/State:** `searchQuery`; memoized filtered data
- **Uses:** `DataTableWithPagination`, `Layout`, ui-kit Card/Button/Input/Badge

### ProductOverviewPage
- **Path:** `apps/product-app/product_pages/ProductOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Software-engineering metrics overview (deployment frequency, code quality trends) with bar/line charts.
- **Props:** `none`
- **Variants/State:** static mock datasets
- **Uses:** `Layout`, ui-kit Card/Badge, shell chart components

### ProductPricingPage
- **Path:** `apps/product-app/product_pages/ProductPricingPage.tsx`
- **Kind:** page-level
- **Purpose:** Paginated data table of product pricing (base/sale price, margin) with search.
- **Props:** `none`
- **Variants/State:** `searchQuery`; memoized filtered data
- **Uses:** `DataTableWithPagination`, `Layout`, ui-kit Card/Button/Input

### ProductReviewsPage
- **Path:** `apps/product-app/product_pages/ProductReviewsPage.tsx`
- **Kind:** page-level
- **Purpose:** Paginated data table of product reviews (rating stars, status badge) with search across product/customer.
- **Props:** `none`
- **Variants/State:** `searchQuery`; memoized filtered data
- **Uses:** `DataTableWithPagination`, `Layout`, ui-kit Card/Button/Input/Badge

### ProductSKUInformationPage
- **Path:** `apps/product-app/product_pages/ProductSKUInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single SKU (params-driven) with tabs, dialogs, dropdown menus, form fields.
- **Props:** `none` (route params via `useParams`)
- **Variants/State:** extensive local form state
- **Uses:** ui-kit Card/Tabs/Dialog/DropdownMenu/Select/Switch/Progress/ScrollArea

### ProductSchemaPage
- **Path:** `apps/product-app/product_pages/ProductSchemaPage.tsx`
- **Kind:** page-level
- **Purpose:** Visualizes product entity schemas (fields, relationships, completion) with progress indicators and navigation.
- **Props:** `none`
- **Variants/State:** static `entities: EntitySchema[]` config; derived completion progress
- **Uses:** `Layout`, ui-kit Card/Badge/Button/Select/Progress, lucide-react icons

### ProductSuppliersPage
- **Path:** `apps/product-app/product_pages/ProductSuppliersPage.tsx`
- **Kind:** page-level
- **Purpose:** Paginated data table of product suppliers (contact, rating, status) with company-name search.
- **Props:** `none`
- **Variants/State:** `searchQuery`; memoized filtered data
- **Uses:** `DataTableWithPagination`, `Layout`, ui-kit Card/Button/Input/Badge

### ProductSystemDataMap
- **Path:** `apps/product-app/product_pages/ProductSystemDataMap.tsx`
- **Kind:** page-level
- **Purpose:** Visual system-wide data map of product-domain categories linking to related routes.
- **Props:** `none`
- **Variants/State:** static `dataCategories` config
- **Uses:** react-router `Link`, ui-kit Card/Badge/Separator, lucide-react icons

### ProductTemplatesPage
- **Path:** `apps/product-app/product_pages/ProductTemplatesPage.tsx`
- **Kind:** page-level
- **Purpose:** Gallery of product-page templates (conversion rate, funnel position, pixel events) with preview modal and "use template" flow.
- **Props:** `none`
- **Variants/State:** `selectedTemplate`, `showPreview`; sets global app mode via `useAppMode`
- **Uses:** `TemplatePreviewModal`, `useAppMode` context, ui-kit Card/Button/Badge

### RealEstateAssetsPage
- **Path:** `apps/product-app/product_pages/RealEstateAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table-based asset register for real estate (residential/commercial/industrial/land) with valuation fields.
- **Props:** `none`
- **Variants/State:** local `RealEstateAsset[]` state, search
- **Uses:** `Layout`, ui-kit Table/Card/Input/Badge, lucide-react icons

### RetailLocationInformationPage
- **Path:** `apps/product-app/product_pages/RetailLocationInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single retail location (params-driven) with tabs, dialogs, dropdown menus, form fields.
- **Props:** `none` (route params via `useParams`)
- **Variants/State:** extensive local form state
- **Uses:** ui-kit Card/Tabs/Dialog/DropdownMenu/Select/Switch/Progress/ScrollArea

### ReviewManagementPage
- **Path:** `apps/product-app/product_pages/ReviewManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Large review-moderation/analytics page with tabs, charts (bar/line/pie/radar), forms, and alerts.
- **Props:** `none`
- **Variants/State:** extensive local state
- **Uses:** ui-kit Card/Tabs/Select/Switch/Progress/Alert, shell chart components

### ShipmentInformationPage
- **Path:** `apps/product-app/product_pages/ShipmentInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single shipment record (params-driven) with tabs, dialogs, dropdown menus, form fields.
- **Props:** `none` (route params via `useParams`)
- **Variants/State:** extensive local form state
- **Uses:** ui-kit Card/Tabs/Dialog/DropdownMenu/Select/Switch/Progress/ScrollArea

### ToolsAssetsPage
- **Path:** `apps/product-app/product_pages/ToolsAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table-based asset register for tools/equipment with brand/serial/value tracking.
- **Props:** `none`
- **Variants/State:** local `ToolAsset[]` state, search
- **Uses:** `Layout`, ui-kit Table/Card/Input/Badge, lucide-react icons

### VehiclesAssetsPage
- **Path:** `apps/product-app/product_pages/VehiclesAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table-based asset register for vehicles (sedan/suv/truck/van/equipment) with make/model/year fields.
- **Props:** `none`
- **Variants/State:** local `VehicleAsset[]` state, search
- **Uses:** `Layout`, ui-kit Table/Card/Input/Badge, lucide-react icons

### WarehouseInformationPage
- **Path:** `apps/product-app/product_pages/WarehouseInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single warehouse record (params-driven) with tabs, dialogs, dropdown menus, form fields.
- **Props:** `none` (route params via `useParams`)
- **Variants/State:** extensive local form state
- **Uses:** ui-kit Card/Tabs/Dialog/DropdownMenu/Select/Switch/Progress/ScrollArea

<!-- bucket 0052 -->

#### apps/product-app/product_pages/tracking-app

### AlertsPage
- **Path:** `apps/product-app/product_pages/tracking-app/alerts.tsx`
- **Kind:** react
- **Purpose:** Mock-data alert/anomaly monitoring page with a list of triggered/active alerts, severity styling, and a new-alert panel.
- **Props:** `none`
- **Variants/State:** `showNewAlert`, `filterStatus` (all/triggered/active), `selectedAlert`; severity color/icon helpers (critical/warning/high/medium/info).
- **Uses:** ui-kit chart primitives (AreaChart etc.), local `mock-data`.

### CohortsPage
- **Path:** `apps/product-app/product_pages/tracking-app/cohorts.tsx`
- **Kind:** react
- **Purpose:** Cohort builder page listing saved cohort definitions and a condition-based builder form.
- **Props:** `none`
- **Variants/State:** `showBuilder`, `selectedCohort`, `conditions` array with add/remove handlers.
- **Uses:** local `mock-data` (cohortDefinitions), lucide-react icons.

### DashboardPage
- **Path:** `apps/product-app/product_pages/tracking-app/dashboard.tsx`
- **Kind:** react
- **Purpose:** Tracking-app overview dashboard rendering metric cards and charts (events, top events, user segments, revenue by channel).
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** ui-kit chart primitives, local `MetricCard`, `PageHeader`, `mock-data`.

### EventsPage
- **Path:** `apps/product-app/product_pages/tracking-app/events.tsx`
- **Kind:** react
- **Purpose:** Event explorer listing recent/top events with search/filter and a bar chart of hourly volume.
- **Props:** `none`
- **Variants/State:** search/filter/expand state (implied by icons); `eventColors` map per event type.
- **Uses:** ui-kit chart primitives, local `PageHeader`, `mock-data`.

### FunnelsPage
- **Path:** `apps/product-app/product_pages/tracking-app/funnels.tsx`
- **Kind:** react
- **Purpose:** Funnel analysis page listing saved funnels plus funnel/retention/conversion-path charts.
- **Props:** `none`
- **Variants/State:** local `savedFunnels` static list.
- **Uses:** ui-kit chart primitives (BarChart/LineChart), local `PageHeader`, `mock-data`.

### IdentityResolutionPage
- **Path:** `apps/product-app/product_pages/tracking-app/identity-resolution.tsx`
- **Kind:** react
- **Purpose:** Identity graph page listing resolved/anonymous user profiles and merge history with status filtering.
- **Props:** `none`
- **Variants/State:** `selectedProfile`, `filterStatus` (all/verified/anonymous); status color helper.
- **Uses:** local `mock-data` (identityProfiles, identityMergeHistory).

### JourneysPage
- **Path:** `apps/product-app/product_pages/tracking-app/journeys.tsx`
- **Kind:** react
- **Purpose:** User-journey visualization page building a Sankey diagram from journey flow mock data.
- **Props:** `none`
- **Variants/State:** `timeframe`, `startingPoint` filters; computed `nodes`/`links`/`sankeyData`.
- **Uses:** ui-kit chart `Sankey`, local `mock-data`.

### PrivacyManagerPage
- **Path:** `apps/product-app/product_pages/tracking-app/privacy-manager.tsx`
- **Kind:** react
- **Purpose:** Privacy/consent management page with tabs for data-subject requests, consent settings, and audit log.
- **Props:** `none`
- **Variants/State:** `activeTab` (requests/consent/audit), `filterStatus`; status color helper.
- **Uses:** local `mock-data` (privacyRequests, consentSettings, privacyAuditLog).

### ReportsPage
- **Path:** `apps/product-app/product_pages/tracking-app/reports.tsx`
- **Kind:** react
- **Purpose:** Saved-reports listing page with line/bar/pie charts and a static `savedReports` table.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** ui-kit chart primitives, local `PageHeader`, `mock-data`.

### SchemaManagerPage
- **Path:** `apps/product-app/product_pages/tracking-app/schema-manager.tsx`
- **Kind:** react
- **Purpose:** Event schema governance page listing schemas and violations with status filtering and a new-schema form.
- **Props:** `none`
- **Variants/State:** `showNewSchema`, `selectedSchema`, `filterStatus`; status color helper.
- **Uses:** local `mock-data` (eventSchemas, schemaViolations).

### SessionReplayPage
- **Path:** `apps/product-app/product_pages/tracking-app/session-replay.tsx`
- **Kind:** react
- **Purpose:** Session-replay browser with a recording list, playback controls, and a session event timeline.
- **Props:** `none`
- **Variants/State:** `selectedSession`, `isPlaying`, `currentTime`, `filter` (all/errors/rage/converted); computed playback progress.
- **Uses:** local `mock-data` (sessionRecordings, sessionEvents).

### SettingsPage
- **Path:** `apps/product-app/product_pages/tracking-app/settings.tsx`
- **Kind:** react
- **Purpose:** Tracking-app settings page (general/tracking/team/integrations tabs) with API key display and tracking toggles.
- **Props:** `none`
- **Variants/State:** `activeTab`, `showApiKey`, `copied`, `trackingEnabled`, `autoTrack`, `sessionRecording`.
- **Uses:** local `PageHeader`.

### UsersPage
- **Path:** `apps/product-app/product_pages/tracking-app/users.tsx`
- **Kind:** react
- **Purpose:** User directory page with search and sortable table of user profiles.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `selectedUser`, `sortBy` (revenue/totalEvents/name), `sortDir`.
- **Uses:** local `PageHeader`, `mock-data` (userProfiles).

#### apps/product-app/src/app (shell)

### App
- **Path:** `apps/product-app/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Product subapp root: bootstraps the react-router router, wires theme sync (storage + custom event) and a fixed light/dark theme-toggle button, shows a loading screen until the router is ready.
- **Props:** `none` (default export)
- **Variants/State:** `router`, `theme`; also exports internal `ProductShellLoadingScreen` and `ProductRootThemeToggle` (not exported, module-local).
- **Uses:** `WorkspaceShellLoadingLayout`, `sharedTheme` helpers (@wa-aas/app-shell), `MotionConfig` (motion/react), `ProductWorkspaceLoadingPanel`, `createProductRouter`.

### ProductLayout
- **Path:** `apps/product-app/src/app/Layout.tsx`
- **Kind:** layout
- **Purpose:** Shared shell layout for all Product routes — renders `WorkspaceAppFrame` with nav items/current page title, an `Outlet` for child routes, and mounts the department chat panel; reports navigation/bootstrap observability events.
- **Props:** `none`
- **Variants/State:** uses `useLocation`, a ref to report bootstrap once.
- **Uses:** `WorkspaceAppFrame`, `DepartmentChatPanel` (@wa-aas/department-chat/react), local `navigation` and `observability/platform-events`.

### SubAppPage
- **Path:** `apps/product-app/src/app/[[...path]]/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js catch-all route entry that renders the client root for the product subapp; forces dynamic rendering.
- **Props:** `none` (default export)
- **Variants/State:** `—`
- **Uses:** `ClientRoot` (../../next/ClientRoot).

### AppError
- **Path:** `apps/product-app/src/app/error.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route-level error boundary UI showing the error message with a retry button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** `—`
- **Uses:** `—`

### GlobalError
- **Path:** `apps/product-app/src/app/global-error.tsx`
- **Kind:** page-level
- **Purpose:** Next.js root-level global error boundary rendering a full `<html>/<body>` fallback page with retry.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** `—`
- **Uses:** `—`

### RootLayout
- **Path:** `apps/product-app/src/app/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root layout injecting the theme bootstrap script and global CSS for the product app; exports page `metadata`.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** `—`
- **Uses:** `WorkspaceThemeBootstrapScript` (@wa-aas/app-shell).

### routes (createProductRouter / buildProductRouteObjects)
- **Path:** `apps/product-app/src/app/routes.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Defines the Product subapp's full react-router route table — lazy-loads all page components, wires legacy/compat redirects, and gates mock-only "alpha" surfaces (offer creation/management, tracking) behind `shouldExposeProductAlphaRoutes`.
- **Props:** n/a (module of functions/route builders)
- **Variants/State:** exports `createProductRouter`, `buildProductRouteObjects`, `productRouteObjects`; internal helpers `RedirectTo`, `LegacyDetailRedirect`, `productRouteElement`, `productMockAlphaRouteElement`.
- **Uses:** `ProductLayout`, `ProductRouteLoadingState`, `route-contract`, `runtime-env`, all lazy page components under `./pages`.

#### apps/product-app/src/app/pages

### InventoryMovementsPage
- **Path:** `apps/product-app/src/app/pages/InventoryMovementsPage.tsx`
- **Kind:** react
- **Purpose:** Inventory ledger workspace: lists inventory transactions with movement-type filters and a posting form, plus a valuation panel.
- **Props:** `none`
- **Variants/State:** movement type constants; uses `useProductInventoryMovements`, `useProductInventoryPosting`, `useProductInventoryValuation` hooks; permission gate `canPostInventory`.
- **Uses:** ui-kit `Badge`/`Button`/`Card`, `WorkspaceRouteDataState`, `ProductPageFrame`, `ProductQuickStat`, `useProductWorkspaceModel`.

### OfferCreationPage
- **Path:** `apps/product-app/src/app/pages/OfferCreationPage.tsx`
- **Kind:** react
- **Purpose:** Mock-data "alpha" offer-creation workspace: funnel builder, revenue simulator, AI optimization panels, KPIs, experiments, scenarios.
- **Props:** `none`
- **Variants/State:** `—` (data-driven from `models/offer-workspace`)
- **Uses:** ui-kit `Badge`/`Button`/`Card`, `models/offer-workspace` mock data, lucide icons.

### OfferManagementPage
- **Path:** `apps/product-app/src/app/pages/OfferManagementPage.tsx`
- **Kind:** react
- **Purpose:** Mock-data "alpha" offer-management workspace covering brands, campaigns, content posts, locations, notifications, products, services, team members.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** ui-kit `Badge`/`Button`/`Card`, `models/offer-workspace` mock data, lucide icons.

### PlanningPage
- **Path:** `apps/product-app/src/app/pages/PlanningPage.tsx`
- **Kind:** react
- **Purpose:** Backend-backed replenishment planning page: ATP records, planning run history, and suggestion conversion.
- **Props:** `none`
- **Variants/State:** uses `useProductAtp`, `useProductPlanningRuns`, `useConvertProductPlanningSuggestion`, `useRunProductPlanning`; permission gates `canReadPlanning`/`canRunPlanning`.
- **Uses:** ui-kit `Badge`/`Button`/`Card`, `WorkspaceRouteDataState`, `ProductPageFrame`, `ProductQuickStat`.

### ProductDashboardPage
- **Path:** `apps/product-app/src/app/pages/ProductDashboardPage.tsx`
- **Kind:** react
- **Purpose:** Backend-backed Product workspace home page with quick links to schema and fulfillment.
- **Props:** `none`
- **Variants/State:** uses `useProductWorkspaceModel`.
- **Uses:** `ProductPageFrame`, `ProductQuickStat`, `ProductRouteDataState`, ui-kit `Button`/`Card`.

### ProductRecordDetailPage
- **Path:** `apps/product-app/src/app/pages/ProductRecordDetailPage.tsx`
- **Kind:** react
- **Purpose:** Generic record-detail page rendering catalog/SKU/shipment/retail-location/warehouse/factory detail from the workspace model, with a not-found fallback.
- **Props:** `{ kind: ProductRecordDetailKind }`
- **Variants/State:** derives record via `getProductRecordDetail`; also exports `getProductRecordFallbackRoute`, `getProductRecordKindRouteTitle`, `getProductRecordDetail` helpers and `ProductRecordDetailKind`/`ProductRecordDetailModel` types.
- **Uses:** `ProductPageFrame`, `ProductRouteDataState`, `useProductWorkspaceModel`, ui-kit `Button`/`Card`.

### ProductWorkspacePage
- **Path:** `apps/product-app/src/app/pages/ProductWorkspacePage.tsx`
- **Kind:** react
- **Purpose:** Generic paginated/filterable list workspace surface (catalog, inventory, pricing, categories, suppliers, orders, reviews, lending, fields, metrics, schema, data map, etc.) keyed by `pageId`; supports catalog status mutation.
- **Props:** `{ pageId: ProductWorkspacePageId }`
- **Variants/State:** query-param-driven list state (`parseProductListQueryState`, filters/sorts, pagination); mutation gating via `canSubmitProductRuntimeMutation`.
- **Uses:** `ProductPageFrame`, `ProductQuickStat`, `ProductRouteDataState`, `useProductRuntimeMutation`, `useProductWorkspaceModel`, `product-list-state`.

### PurchaseOrderDetailPage
- **Path:** `apps/product-app/src/app/pages/PurchaseOrderDetailPage.tsx`
- **Kind:** react
- **Purpose:** Purchase-order detail page with line items and a goods-receipt submission form.
- **Props:** `none`
- **Variants/State:** uses `useProductPurchaseOrderDetail`, `useSubmitProductGoodsReceipt`; permission gates `canApproveProcurement`/`canReceiveProcurement`.
- **Uses:** ui-kit `Badge`/`Button`/`Card`, `WorkspaceRouteDataState`, `ProductPageFrame`, `ProductQuickStat`.

### PurchaseOrdersPage
- **Path:** `apps/product-app/src/app/pages/PurchaseOrdersPage.tsx`
- **Kind:** react
- **Purpose:** Purchase-order list page with currency/date formatting helpers and permission-gated write access.
- **Props:** `none`
- **Variants/State:** uses `useProductPurchaseOrders`; `canWriteProcurement` gate.
- **Uses:** ui-kit `Badge`/`Button`/`Card`, `WorkspaceRouteDataState`, `ProductPageFrame`, `ProductQuickStat`.

### ReturnsPage
- **Path:** `apps/product-app/src/app/pages/ReturnsPage.tsx`
- **Kind:** react
- **Purpose:** Product returns workspace: list + create + transition returns, with disposition options (restock/scrap/repair/return_to_supplier).
- **Props:** `none`
- **Variants/State:** uses `useProductReturns`, `useCreateProductReturn`, `useTransitionProductReturn`; `canManageReturns` gate; `statusTone` helper.
- **Uses:** ui-kit `Badge`/`Button`/`Card`, `WorkspaceRouteDataState`, `ProductPageFrame`, `ProductQuickStat`.

### SandboxProductRouteFrame / wrapSandboxRoutePage / lazySandboxRoutePage
- **Path:** `apps/product-app/src/app/pages/SandboxProductRouteBridge.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bridges legacy sandbox routes into the Product subapp, resolving legacy redirects and allowed pass-through prefixes (/product, /finance, /sandbox).
- **Props:** `SandboxProductRouteFrame: { children: ReactNode }`
- **Variants/State:** `—`
- **Uses:** `SandboxRouteBridge`, `wrapSandboxRoutePage` (@wa-aas/workspace-ui), `resolveRouteRedirect` (@wa-aas/app-shell), `route-contract` redirects.

### SeasonalOfferDetailPage
- **Path:** `apps/product-app/src/app/pages/SeasonalOfferDetailPage.tsx`
- **Kind:** react
- **Purpose:** Seasonal offer detail page fetching offer copy via react-query and rendering markdown copy blocks.
- **Props:** `none`
- **Variants/State:** uses `useQuery` + `fetchSeasonalOfferDetail`.
- **Uses:** ui-kit `Badge`/`Button`/`Card`, local `CopyBlock` helper, `ProductRouteLoadingState`.

### SeasonalOffersPage
- **Path:** `apps/product-app/src/app/pages/SeasonalOffersPage.tsx`
- **Kind:** react
- **Purpose:** Lists seasonal offer records grouped by niche, with status-variant badges.
- **Props:** `none`
- **Variants/State:** `statusVariant` helper (active/paused/archived); uses `useProductWorkspaceModel`.
- **Uses:** ui-kit `Badge`/`Button`/`Card`, `ProductPageFrame`, `ProductQuickStat`.

### TrackingWorkspacePage
- **Path:** `apps/product-app/src/app/pages/TrackingWorkspacePage.tsx`
- **Kind:** react
- **Purpose:** Large mock-data "alpha" native tracking workspace (events, funnels, cohorts, journeys, identity, privacy, session replay, schema, alerts, reports) consolidated into one tabbed page.
- **Props:** `none`
- **Variants/State:** `—` (large static/tabbed content)
- **Uses:** ui-kit `Badge`/`Button`/`Card`, many lucide icons.

### roadmap-workspace-pages.test
- **Path:** `apps/product-app/src/app/pages/roadmap-workspace-pages.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test suite that server-renders `OfferCreationPage`, `OfferManagementPage`, and `TrackingWorkspacePage` and asserts key copy strings are present.
- **Props:** n/a (test file)
- **Variants/State:** `—`
- **Uses:** `react-dom/server`, `MemoryRouter`, the three migrated pages.

#### apps/product-app/src/app/product_components

### ProductPageFrame / ProductQuickStat
- **Path:** `apps/product-app/src/app/product_components/ProductPageFrame.tsx`
- **Kind:** react
- **Purpose:** Shared page chrome for Product pages — hero header with eyebrow/title/description/actions, quick-link cards (catalog/fulfillment/reviews/cross-app tasks), and a metric-card component.
- **Props:** `ProductPageFrame: { title: string; description: string; eyebrow?: string; actions?: ReactNode; children: ReactNode }`; `ProductQuickStat: { label: string; value: string; detail: string }`
- **Variants/State:** `QuickLinkCard` internal helper supports `crossApp` (plain `<a>` vs router `<Link>`).
- **Uses:** react-router `Link`, lucide icons.

### ProductRouteDataState
- **Path:** `apps/product-app/src/app/product_components/ProductRouteDataState.tsx`
- **Kind:** react
- **Purpose:** Wraps `WorkspaceRouteDataState` with Product-specific loading/empty/error copy and retry wiring based on the workspace data model.
- **Props:** `{ title: string; description?: string; model: ProductWorkspaceRouteDataModel & { refetch?: () => unknown }; children: ReactNode }`
- **Variants/State:** shows `ProductRouteLoadingState` + `ProductRouteLoadingSkeleton` while loading.
- **Uses:** `WorkspaceRouteDataState` (@wa-aas/app-shell), `ProductRouteLoadingState`/`ProductRouteLoadingSkeleton`, ui-kit `Button`, `product-route-data-state` helpers.

### Product route loading state (ProductRouteLoadingState / ProductRouteLoadingSkeleton / ProductWorkspaceLoadingPanel + config helpers)
- **Path:** `apps/product-app/src/app/product_components/ProductRouteLoadingState.tsx`
- **Kind:** react
- **Purpose:** Loading-state module for Product routes: builds per-route loading copy/config from keyword-matched profiles (catalog, operations, review, offer/tracking, schema), and renders full-page and skeleton loading UIs.
- **Props:** `ProductRouteLoadingState: { title?: string; compact?: boolean; className?: string }`; `ProductRouteLoadingSkeleton: { title?: string }`; `ProductWorkspaceLoadingPanel: none`
- **Variants/State:** exports `productLoadingTheme`, `productWorkspaceLoadingConfig`, `getProductLoadingConfig`, `getProductLoadingSkeletonProfile`; skeleton kinds: dashboard/list/tabbed/detail/schema.
- **Uses:** `WorkspaceRouteLoadingPanel`/`WorkspaceRouteLoadingScreen`/`WorkspaceRouteLoadingState`/`createWorkspaceRouteLoadingConfig` (@wa-aas/app-shell).

### product-route-data-state-render.test
- **Path:** `apps/product-app/src/app/product-route-data-state-render.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test suite for `ProductRouteDataState`, building mock `ProductWorkspaceRouteDataModel` fixtures and asserting render behavior (loading/empty/error paths).
- **Props:** n/a (test file)
- **Variants/State:** `—`
- **Uses:** `react-dom/server`, `MemoryRouter`, `ProductRouteDataState`.

### routes.test
- **Path:** `apps/product-app/src/app/routes.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test suite for `buildProductRouteObjects`/`productRouteObjects`, verifying mock-alpha routes redirect to `/product` when disabled and legacy/compat redirect wiring is correct.
- **Props:** n/a (test file)
- **Variants/State:** `—`
- **Uses:** `routes.tsx` exports, react-router `Navigate`/`RouteObject`.

<!-- bucket 0053 -->

#### apps/product-app/src/app/standalone-imports/offer-creation

### App (offer-creation)
- **Path:** `apps/product-app/src/app/standalone-imports/offer-creation/App.tsx`
- **Kind:** react
- **Purpose:** Root standalone app shell for the offer-creation tool; wires theme/DnD/router providers and defines routes for dashboard, funnel builder, revenue simulator, analytics, AI optimization, and settings screens.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** next-themes ThemeProvider, react-dnd DndProvider, react-router BrowserRouter/Routes, `@wa-aas/ui-kit/primitives` Toaster, local DashboardLayout + screen components (Dashboard, FunnelBuilder, RevenueSimulator, AnalyticsHub, AIOptimization, Settings)

### NextApp (offer-creation)
- **Path:** `apps/product-app/src/app/standalone-imports/offer-creation/NextApp.tsx`
- **Kind:** react
- **Purpose:** Client-boundary wrapper that mounts the offer-creation `App` inside a Next.js page ("use client").
- **Props:** `none`
- **Variants/State:** —
- **Uses:** local `App`

#### apps/product-app/src/app/standalone-imports/offer-management

### App (offer-management)
- **Path:** `apps/product-app/src/app/standalone-imports/offer-management/App.tsx`
- **Kind:** react
- **Purpose:** Standalone "Media Planning" dashboard app: sidebar-navigated tool for content calendar, niches, campaigns, brands, products, services, locations, analytics, and team management, with in-memory seeded mock state and a notification panel.
- **Props:** `none`
- **Variants/State:** Local state for currentUser, users, niches, brands, products, services, contentPosts, locations, campaigns, comments, notifications, activeTab, showNotifications; also exports domain types (Niche, User, Comment, Notification, Brand, Product, ContentPost, Campaign).
- **Uses:** lucide-react icons, local managers (BrandsManager, ProductsManager, ServicesManager, ContentCalendar, LocationsManager, AnalyticsDashboard, CampaignManager, TeamManager, NotificationsPanel, NicheManager)

### NextApp (offer-management)
- **Path:** `apps/product-app/src/app/standalone-imports/offer-management/NextApp.tsx`
- **Kind:** react
- **Purpose:** Client-boundary wrapper that mounts the offer-management `App` inside a Next.js page ("use client").
- **Props:** `none`
- **Variants/State:** —
- **Uses:** local `App`

#### apps/product-app/src/app/standalone-imports/tracking-app

### App (tracking-app)
- **Path:** `apps/product-app/src/app/standalone-imports/tracking-app/App.tsx`
- **Kind:** react
- **Purpose:** Root standalone app shell for the tracking-app tool; renders whatever routes are defined in the local `router` config via react-router's data router.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** react-router RouterProvider, local `router` from `./routes`

### NextApp (tracking-app)
- **Path:** `apps/product-app/src/app/standalone-imports/tracking-app/NextApp.tsx`
- **Kind:** react
- **Purpose:** Client-boundary wrapper that mounts the tracking-app `App` inside a Next.js page ("use client").
- **Props:** `none`
- **Variants/State:** —
- **Uses:** local `App`

#### apps/product-app/src/next

### ClientRoot
- **Path:** `apps/product-app/src/next/ClientRoot.tsx`
- **Kind:** react
- **Purpose:** Top-level client entry for the product-app Next.js host; bootstraps the sub-app (tracking/lifecycle metadata) once on mount and wraps the main `App` in a React Query provider.
- **Props:** `none`
- **Variants/State:** `bootstrappedRef` guards a single bootstrapSubApp call in a useEffect.
- **Uses:** `@tanstack/react-query` QueryClientProvider, `@wa-aas/app-shell/bootstrap/subApp` bootstrapSubApp, `@wa-aas/app-shell/tracking/next` buildNextPublicTrackingConfig, local `App` and `queryClient`
