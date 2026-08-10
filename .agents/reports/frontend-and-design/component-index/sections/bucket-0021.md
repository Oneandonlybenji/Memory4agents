<!-- bucket 0021 -->

All files below live under `apps/app-shell-app/src/sandbox/src/pages/` (Vite sandbox prototype pages, not the real app-shell routes).

#### sales/

### ManagementOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/ManagementOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Sales management overview dashboard with tabs, KPI cards, and charts summarizing team/pipeline performance.
- **Props:** `none`
- **Variants/State:** local `useState` tab state; `Tabs` variants.
- **Uses:** ui-kit Card/Badge/Button/Progress/Tabs, recharts (Bar/Pie/Area), lucide-react icons, react-router `Link`/`useNavigate`.

### MapPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/MapPage.tsx`
- **Kind:** page-level
- **Purpose:** Sales deal/territory map view with mock location data, filters, and search.
- **Props:** `none`
- **Variants/State:** filter/search state, tab state (`useState`/`useEffect`/`useRef`).
- **Uses:** ui-kit Card/Badge/Button/Tabs/Input/Select, lucide-react icons.

### MarketResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/MarketResearchPage.tsx`
- **Kind:** page-level
- **Purpose:** Market research form/dashboard (notes, tabs, file upload UI) inside sandbox Layout.
- **Props:** `none`
- **Variants/State:** local tab/form state.
- **Uses:** `@sandbox/sandbox_components/Layout`, ui-kit Card/Badge/Button/Input/Label/Textarea/Tabs/Separator, lucide-react icons.

### MeetingMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/MeetingMatrixPage.tsx`
- **Kind:** page-level
- **Purpose:** Grid/matrix view of scheduled meetings with `MeetingData` records, filters and tabs.
- **Props:** `none`
- **Variants/State:** `MeetingData` interface; search/filter state.
- **Uses:** Layout, `toSandboxRouteHref`, ui-kit Card/Badge/Button/Input/Tabs/ScrollArea, lucide-react icons.

### PropertyResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/PropertyResearchPage.tsx`
- **Kind:** page-level
- **Purpose:** Real-estate/property research form and detail dashboard with tabs.
- **Props:** `none`
- **Variants/State:** form/tab state.
- **Uses:** Layout, ui-kit Card/Badge/Button/Input/Label/Textarea/Tabs/Separator, lucide-react icons.

### RegionResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/RegionResearchPage.tsx`
- **Kind:** page-level
- **Purpose:** Regional market/demographic research page with tabs and data cards.
- **Props:** `none`
- **Variants/State:** form/tab state.
- **Uses:** Layout, ui-kit Card/Badge/Button/Input/Label/Textarea/Tabs/Separator, lucide-react icons.

### ResearchOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/ResearchOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Overview dashboard aggregating research activity (property/region/market) with charts.
- **Props:** `none`
- **Variants/State:** tab state.
- **Uses:** Layout, ui-kit Card/Badge/Button/Progress/Tabs, recharts, lucide-react icons, react-router `Link`/`useNavigate`.

### RouteMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/RouteMatrixPage.tsx`
- **Kind:** page-level
- **Purpose:** Matrix/grid of sales routes/territories (`RouteData`) with search and filters.
- **Props:** `none`
- **Variants/State:** `RouteData` interface; filter/search state.
- **Uses:** Layout, `toSandboxRouteHref`, ui-kit Card/Badge/Button/Input/Tabs/ScrollArea, lucide-react icons.

### SalesManagementOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/SalesManagementOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Manager-facing sales team overview with tabs for accountability/coaching KPIs.
- **Props:** `none`
- **Variants/State:** `selectedTab` state.
- **Uses:** Layout, ui-kit Card/Badge/Button/Tabs/ScrollArea/Separator/Progress, lucide-react icons.

### SalesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/SalesPage.tsx`
- **Kind:** page-level
- **Purpose:** Thin wrapper that renders the shared `Sales` workspace-ui component inside the sandbox Layout.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@sandbox/sandbox_components/Layout`, `@wa-aas/workspace-ui/Sales`.

### SalesPipelinePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/SalesPipelinePage.tsx`
- **Kind:** page-level
- **Purpose:** Kanban/list pipeline view of deals with stage columns, search/filter, and stats.
- **Props:** `none` (default export function)
- **Variants/State:** extensive local state (filters, sort, view mode).
- **Uses:** ui-kit Card/Button/Input/Badge/Tabs/Progress/Avatar/ScrollArea, lucide-react icons.

### SalesResourcesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/SalesResourcesPage.tsx`
- **Kind:** page-level
- **Purpose:** Resource/scheduling hub listing calendar slots, docs, and shareable links for sales reps.
- **Props:** `none`
- **Variants/State:** `selectedDate` state; mock `calendarSlots` data.
- **Uses:** Layout, ui-kit Card/Tabs/Badge/Button/Calendar, lucide-react icons.

### TagMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/TagMatrixPage.tsx`
- **Kind:** page-level
- **Purpose:** Matrix of CRM tags (`TagData`) with usage/revenue stats and filters.
- **Props:** `none`
- **Variants/State:** `TagData` interface; search/filter state.
- **Uses:** Layout, ui-kit Card/Badge/Button/Input/Tabs/ScrollArea, lucide-react icons.

### TeamAccountabilityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/TeamAccountabilityPage.tsx`
- **Kind:** page-level
- **Purpose:** Team accountability tracker (daily activity checklist/streaks) with tabs and progress bars.
- **Props:** `none`
- **Variants/State:** tab/checklist state.
- **Uses:** Layout, ui-kit Card/Badge/Button/Tabs/ScrollArea/Progress/Separator, lucide-react icons.

### TeamMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/TeamMatrixPage.tsx`
- **Kind:** page-level
- **Purpose:** Grid of team members (`TeamMemberData`) with performance stats, search/filter.
- **Props:** `none`
- **Variants/State:** `TeamMemberData` interface; filter state.
- **Uses:** Layout, `toSandboxRouteHref`, ui-kit Card/Badge/Button/Input/Tabs/ScrollArea, lucide-react icons.

#### sales/display-pages/

### ContactsPage (re-export)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/display-pages/ContactsPage.tsx`
- **Kind:** util-with-jsx
- **Purpose:** One-line barrel re-exporting `ContactsPage` from `../../crm/records/ContactsPage` as the default export.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../../crm/records/ContactsPage`.

### SocialPostsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/display-pages/SocialPostsPage.tsx`
- **Kind:** page-level
- **Purpose:** CRUD UI for social media posts backed by Airtable (list, create/edit dialog, calendar scheduling, analytics chart).
- **Props:** `none`
- **Variants/State:** posts/loading/dialog/editing state; platform icon/color maps for Facebook/Instagram/Twitter/LinkedIn/TikTok.
- **Uses:** Layout, `lib/airtable` CRUD helpers, ui-kit Button/Card/Input/Textarea/Select/Label/Dialog/Badge/Tabs/Calendar/Popover, recharts LineChart, `sandbox-toast`.

### SourcesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/display-pages/SourcesPage.tsx`
- **Kind:** page-level
- **Purpose:** Lead-source management table/grid (CRM sources) with filters, search, and animated rows.
- **Props:** `none` (default export function)
- **Variants/State:** search/filter/pagination state.
- **Uses:** ui-kit Card/Button/Badge/Input/Select/Table, `motion/react` (`useReducedMotion`), lucide-react icons.

#### settings/

### Browse
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/Browse.tsx`
- **Kind:** page-level
- **Purpose:** Onboarding/discovery feed of tasks/announcements/tips (`Task` items) with completion tracking.
- **Props:** `none` (default export function)
- **Variants/State:** `Task` interface with category union; completion state; haptics on interaction.
- **Uses:** ui-kit Card/Badge/Button/Progress/ScrollArea/Separator, `useHaptics` hook, lucide-react icons.

### IntegrationsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/IntegrationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Catalog of third-party integrations (`Integration`) with connect/status badges and category tabs.
- **Props:** `none` (default export function)
- **Variants/State:** `IntegrationStatus` union (connected/available/coming-soon); category filter.
- **Uses:** ui-kit Card/Button/Input/Badge/Tabs, lucide-react icons.

### PermissionsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/PermissionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Zanzibar-style permissions/roles admin UI — table of tuples, create/edit dialogs, namespace definitions.
- **Props:** `none` (default export function)
- **Variants/State:** loaded tuples/roles state.
- **Uses:** ui-kit Card/Button/Input/Badge/Tabs/Label/Select/Dialog/Table, `lib/zanzibar` (`getZanzibarService`, `AuthTuple`, `NAMESPACE_DEFINITIONS`), `sandbox-toast`, lucide-react icons.

### SettingsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/SettingsPage.tsx`
- **Kind:** page-level
- **Purpose:** Large tabbed account/workspace settings page (profile, notifications, billing, theme, team) — 5500+ lines.
- **Props:** `none` (memoized default export)
- **Variants/State:** many tab sections; theme via `useTheme` context.
- **Uses:** Layout, ui-kit Card/Label/Input/Button/Switch/Separator/Tabs/Badge/Select/Textarea/Sheet, `useIsMobile`, `TeamMemberDialog`, `ChatPreferenceControls` (workspace-ui), `toSandboxRouteHref`, `ThemeContext`, lucide-react icons.

### ViewOptionsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/ViewOptionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Emergency cache-busting stub that logs an error and force-redirects stale browsers to `/view-settings`.
- **Props:** `none` (default export function)
- **Variants/State:** none beyond redirect `useEffect`.
- **Uses:** `APP_BASE_PATH` from `app/runtime-env`.

### ViewOptionsPageNew
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/ViewOptionsPageNew.tsx`
- **Kind:** page-level
- **Purpose:** Rebuilt "view options" settings page (toggle feature visibility across app areas) with cards and icons.
- **Props:** `none` (default export function)
- **Variants/State:** toggle state per feature/category via `useState`/`useMemo`.
- **Uses:** ui-kit Card/Button/Switch/Label/Badge, react-router `useNavigate`, lucide-react icons.

### ViewOptionsRedirect
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/ViewOptionsRedirect.tsx`
- **Kind:** page-level
- **Purpose:** Emergency cache-bust warning screen instructing users to hard-refresh, with a redirect button.
- **Props:** `none` (default export function)
- **Variants/State:** —
- **Uses:** react-router `useNavigate`, ui-kit Button, lucide-react (`Settings`, `RefreshCw`).

#### stats/

### LocationsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/stats/LocationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Stats dashboard breaking down activity/leads by physical location with charts and tabs.
- **Props:** `none`
- **Variants/State:** tab state.
- **Uses:** ui-kit Card/Badge/Button/Progress/Tabs, recharts (BarChart etc.), lucide-react icons, react-router `Link`/`useNavigate`.

### StatsOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/stats/StatsOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Top-level stats/analytics overview dashboard (messages, contacts, deals) with charts and tabs.
- **Props:** `none`
- **Variants/State:** tab state.
- **Uses:** ui-kit Card/Badge/Button/Progress/Tabs, recharts (Bar/Pie/Line), lucide-react icons, react-router `Link`/`useNavigate`.

#### store/

### CartPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/store/CartPage.tsx`
- **Kind:** page-level
- **Purpose:** Shopping cart page with line items, promo code, subtotal/shipping/tax summary.
- **Props:** `none` (default export function)
- **Variants/State:** `cartItems`/`promoCode`/`discount` state; listens for `cartUpdated` window event.
- **Uses:** ui-kit Button/Card/Input/Badge, `workspace-ui` `CartItem`/`StoreHeader`/`Footer`, `lib/store-data` helpers, lucide-react icons.

### CheckoutPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/store/CheckoutPage.tsx`
- **Kind:** page-level
- **Purpose:** Storefront checkout form (shipping/billing/card fields) that creates an order and clears the cart.
- **Props:** `none` (default export function)
- **Variants/State:** `formData` object state, `isProcessing` flag.
- **Uses:** ui-kit Input/Button/Card/Label/Badge/Tabs, `workspace-ui` `StoreHeader`/`Footer`, `lib/store-data`, `sandbox-toast`, lucide-react icons.

### CollectionPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/store/CollectionPage.tsx`
- **Kind:** page-level
- **Purpose:** Product collection/browse page with search, category filter, sort, and grid/list view toggle.
- **Props:** `none` (default export function)
- **Variants/State:** `viewMode` (grid|list), `sortBy`, `selectedCategory`, `searchQuery`.
- **Uses:** ui-kit Input/Button/Badge/Card, `workspace-ui` `ProductCard`/`StoreHeader`/`Footer`, `lib/store-data`, lucide-react icons.

### OrderConfirmationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/store/OrderConfirmationPage.tsx`
- **Kind:** page-level
- **Purpose:** Post-purchase confirmation page showing order summary, shipping/tracking steps, copy-to-clipboard fields.
- **Props:** `none` (default export function)
- **Variants/State:** `order`, `selectedStep`, `copiedField` state.
- **Uses:** ui-kit Button/Badge/Card, `workspace-ui` `StoreHeader`/`Footer`, `lib/store-data`, lucide-react icons.

### ProductPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/store/ProductPage.tsx`
- **Kind:** page-level
- **Purpose:** Product detail page (images, quantity selector, add-to-cart, related products) with not-found fallback.
- **Props:** `none` (default export function, reads `id` via `useParams`)
- **Variants/State:** `quantity`, `selectedImage`, `isFavorite` state.
- **Uses:** ui-kit Button/Badge/Card/Input/Tabs, `workspace-ui` `StoreHeader`/`Footer`/`ProductCard`, `lib/store-data`, `sandbox-toast`, lucide-react icons.

#### team/

### DealsPageTeam
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/team/DealsPageTeam.tsx`
- **Kind:** page-level
- **Purpose:** Team-scoped deals table with create/edit dialog, filters, and pie/bar/line charts (`Deal` records).
- **Props:** `none` (default export function)
- **Variants/State:** `Deal` interface; table filter/sort state.
- **Uses:** Layout, ui-kit Card/Button/Input/Select/Badge/Table/DropdownMenu/Dialog/Label/Textarea, recharts, `sandbox-toast`, lucide-react icons.

### ManagersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/team/ManagersPage.tsx`
- **Kind:** page-level
- **Purpose:** Roster/table of sales managers (`Manager`) with performance radar/pie/bar charts and CRUD dialogs.
- **Props:** `none` (default export function)
- **Variants/State:** `Manager` interface; filter/sort state.
- **Uses:** Layout, ui-kit Card/Button/Input/Select/Badge/Table/DropdownMenu/Dialog/Label/Textarea, recharts (incl. RadarChart), `sandbox-toast`, lucide-react icons.

### SalesPeoplePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/team/SalesPeoplePage.tsx`
- **Kind:** page-level
- **Purpose:** Roster/table of salespeople (`Salesperson`) with performance charts and CRUD dialogs.
- **Props:** `none` (default export function)
- **Variants/State:** `Salesperson` interface; filter/sort state.
- **Uses:** Layout, ui-kit Card/Button/Input/Select/Badge/Table/DropdownMenu/Dialog/Label/Textarea, recharts, `sandbox-toast`, lucide-react icons.

#### tech/

### APIDocsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/APIDocsPage.tsx`
- **Kind:** page-level
- **Purpose:** Internal API reference/docs browser listing endpoints (`APIEndpoint`) with search and copy-to-clipboard code samples.
- **Props:** `none`
- **Variants/State:** `useEndpointCatalog()` local hook builds endpoint list; search state.
- **Uses:** Layout, ui-kit Card/Tabs/Badge/Button/Input/Separator/Alert/ScrollArea, lucide-react icons.

### AirtableIntegrationManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/AirtableIntegrationManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** Manager view for configured Airtable table mappings — stats, list, config modal launcher.
- **Props:** `none` (default export function, named `AirtableIntegrationPage` internally)
- **Variants/State:** `configModalOpen`, `isConfigured`, `mappings`, `stats` state.
- **Uses:** Layout, `toSandboxRouteHref`, ui-kit Card/Button/Badge/Alert, `AirtableConfigModal` (workspace-ui), `lib/airtableIntegration`, `sandbox-toast`.

### AirtableIntegrationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/AirtableIntegrationPage.tsx`
- **Kind:** page-level
- **Purpose:** Simpler Airtable connect/test-connection page with a config modal trigger.
- **Props:** `none` (default export function)
- **Variants/State:** `showConfig`, `isConnected` state.
- **Uses:** Layout, ui-kit Card/Button/Badge, `AirtableConfigModal` (workspace-ui), `sandbox-toast`.

### AppSpeedPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/AppSpeedPage.tsx`
- **Kind:** page-level
- **Purpose:** App performance dashboard (load times, bundle size, network) with tabs, gauges, and alerts.
- **Props:** `none` (default export function)
- **Variants/State:** tab state; simulated metrics via `useEffect`.
- **Uses:** ui-kit Card/Tabs/Badge/Button/Progress/Separator/Alert/ScrollArea, lucide-react icons.

### AutomationRulesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/AutomationRulesPage.tsx`
- **Kind:** page-level
- **Purpose:** Automation-rule builder/list (`AutomationRule`) for entities like creative/asset/project with trigger/metric types.
- **Props:** `none` (default export `AutomationRulesPage`)
- **Variants/State:** `EntityType`, `TriggerType`, `MetricType` unions; rule list/search/filter state.
- **Uses:** Layout, ui-kit Card/Button/Input/Badge, lucide-react icons.
