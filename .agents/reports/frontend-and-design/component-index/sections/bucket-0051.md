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
