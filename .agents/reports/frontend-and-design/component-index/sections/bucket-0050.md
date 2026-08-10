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
