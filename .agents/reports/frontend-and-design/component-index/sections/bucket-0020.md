<!-- bucket 0020 -->

All files in this bucket are sandbox demo/prototype page components under `apps/app-shell-app/src/sandbox/src/pages/`. They are page-level React components, typically wrapped in the sandbox `Layout` component, driven by mock/seed data (`getToolsLabSeedRecords` or hardcoded fixtures), built from `@wa-aas/ui-kit/primitives` (Card, Button, Input, Badge, etc.), `@wa-aas/ui-kit/.../shell_components/chart` for charts, and `@wa-aas/workspace-ui` widgets (DataTableWithPagination, modals, UserAvatar, CronTaskManager, pm). None take external props (each is a self-contained route-level page); state is local `useState`/`useMemo`.

#### product/

### ProductInventoryPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductInventoryPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Inventory management dashboard: searchable, paginated table of mock product stock (product id/name/type/quantity/location/status) with an "Add Stock" action.
- **Props:** `none`
- **Variants/State:** local `searchQuery` filter state; badge variants by item type/status.
- **Uses:** Card/Button/Input/Badge (ui-kit primitives), DataTableWithPagination (workspace-ui), Layout (sandbox_components), getToolsLabSeedRecords.

### ProductLendingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductLendingPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Large "Product Lending" dashboard page (charts + tables) for a product/equipment lending workflow demo.
- **Props:** `none`
- **Variants/State:** multiple local view/filter states (not fully enumerated — 1331-line file).
- **Uses:** ui-kit primitives, ui-kit chart component.

### ProductManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductManagementPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Product management overview dashboard showing performance metrics (e.g. totalProducts) with charts/cards.
- **Props:** `none`
- **Variants/State:** multiple local metric/filter states (1135-line file).
- **Uses:** ui-kit primitives, ui-kit chart component.

### ProductMetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductMetricsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Product - Metrics" analytics page with charts summarizing product KPIs.
- **Props:** `none`
- **Variants/State:** local chart/time-range state.
- **Uses:** ui-kit primitives, ui-kit chart component, Layout (sandbox_components).

### ProductOrdersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductOrdersPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Product Orders" page listing mock orders in a paginated data table.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, DataTableWithPagination (workspace-ui), Layout (sandbox_components).

### ProductOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductOverviewPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Engineering Performance" overview dashboard (product-team engineering metrics) with charts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, ui-kit chart component, Layout (sandbox_components).

### ProductPricingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductPricingPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Pricing Management" page: paginated table of mock product pricing data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, DataTableWithPagination (workspace-ui), Layout (sandbox_components).

### ProductReviewsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductReviewsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Product Reviews" page: paginated table of mock customer reviews.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, DataTableWithPagination (workspace-ui), Layout (sandbox_components).

### ProductSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductSchemaPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Product - Schema" documentation-style page describing the product data schema/entities.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### ProductSuppliersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductSuppliersPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Suppliers" page: paginated table of mock supplier records.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, DataTableWithPagination (workspace-ui), Layout (sandbox_components).

### ProductSystemDataMap
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductSystemDataMap.tsx`
- **Kind:** react (page-level)
- **Purpose:** Data-map/entity-relationship visualization page listing product data categories and counts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### ReviewManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ReviewManagementPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Larger "Review Management" dashboard (1017 lines) with charts and review-moderation workflow UI.
- **Props:** `none`
- **Variants/State:** multiple local filter/moderation states.
- **Uses:** ui-kit primitives, ui-kit chart component.

#### product/records/

### FactoryInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/records/FactoryInformationPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Record-detail page for a factory entity showing metrics like active POs, likely a directory/detail view of mock factory records.
- **Props:** `none`
- **Variants/State:** large file (1259 lines) with multiple local detail/filter states.
- **Uses:** ui-kit primitives.

### ProductCatalogInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/records/ProductCatalogInformationPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Record-detail page for the product catalog entity (totalProducts metric etc.).
- **Props:** `none`
- **Variants/State:** large file (935 lines) with local detail/filter states.
- **Uses:** ui-kit primitives.

### ProductSKUInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/records/ProductSKUInformationPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Record-detail page for SKU entities showing retail price and related SKU metadata.
- **Props:** `none`
- **Variants/State:** large file (1216 lines) with local detail/filter states.
- **Uses:** ui-kit primitives.

### RetailLocationInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/records/RetailLocationInformationPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Record-detail page for retail location entities (monthly sales metric etc.).
- **Props:** `none`
- **Variants/State:** large file (996 lines) with local detail/filter states.
- **Uses:** ui-kit primitives.

### ShipmentInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/records/ShipmentInformationPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Record-detail page for shipment entities (total value metric etc.).
- **Props:** `none`
- **Variants/State:** large file (829 lines) with local detail/filter states.
- **Uses:** ui-kit primitives.

### WarehouseInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/records/WarehouseInformationPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Record-detail page for warehouse entities (inventory value metric etc.).
- **Props:** `none`
- **Variants/State:** large file (1070 lines) with local detail/filter states.
- **Uses:** ui-kit primitives.

#### project/ & projectmanager/

### ProjectManagerDataMap (project/)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/project/ProjectManagerDataMap.tsx`
- **Kind:** react (page-level)
- **Purpose:** Data-map/entity-relationship visualization page for project-manager data categories.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### LibraryPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/LibraryPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** File/asset library page for the project manager sandbox (shows storage usage, e.g. "45.2 GB"), large file (947 lines) with browse/manage UI.
- **Props:** `none`
- **Variants/State:** local storage/browse state.
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### ObjectLibraryPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ObjectLibraryPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Very large (1957-line) object/asset library page with stat cards and browsing UI for the project manager sandbox.
- **Props:** `none`
- **Variants/State:** multiple local view/filter states.
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### ProjectManagerDataMap (projectmanager/)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerDataMap.tsx`
- **Kind:** react (page-level)
- **Purpose:** Data-map/entity-relationship visualization page listing project-manager data categories and counts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### ProjectManagerMetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerMetricsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Project Manager - Metrics" analytics page with charts summarizing project KPIs.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, ui-kit chart component, Layout (sandbox_components).

### ProjectManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Main project-manager dashboard page composed from the shared `@wa-aas/workspace-ui/pm` widget set.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, workspace-ui/pm, Layout (sandbox_components).

### ProjectManagerSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerSchemaPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Project Manager - Schema" documentation-style page describing the project manager data schema/entities.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### Projects
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/Projects.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Projects" listing page (project cards/grid) in the project manager sandbox.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** — (no ui-kit/sandbox aliased imports detected in header scan).

### SchedulePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/SchedulePage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Large (1265-line) scheduling/calendar page integrating cron tasks, events, projects, tasks, and time logs with modal editors and toast notifications.
- **Props:** `none`
- **Variants/State:** multiple modal-open states (event/project/task/time-log), calendar view state.
- **Uses:** ui-kit primitives, workspace-ui CronTaskManager/EventModal/ProjectModal/TaskModal/TimeLogModal/UserAvatar, sandbox-toast, Layout (sandbox_components).

### TaskLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/TaskLogPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Task activity/time log page (463 lines) listing logged task entries with user avatars.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, workspace-ui UserAvatar, Layout (sandbox_components).

### TasksPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/TasksPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Very large (6426-line) full task-management page: board/list views, epics, task detail modals, charts, and toast notifications.
- **Props:** `none`
- **Variants/State:** extensive local state for views/filters/modals (epic modal, task modal); not individually enumerated given file size.
- **Uses:** ui-kit primitives, ui-kit chart component, workspace-ui EpicModal/TaskModal/UserAvatar, sandbox-toast, Layout (sandbox_components).

#### research/

### ResearchOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/research/ResearchOverviewPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Research Overview" dashboard (642 lines) with charts summarizing research activity/metrics.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, ui-kit chart component.

#### sales/

### ColdOutreachPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/ColdOutreachPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Cold-outreach campaign page (850 lines) showing campaigns and open-rate metrics.
- **Props:** `none`
- **Variants/State:** local campaign-list/detail state.
- **Uses:** ui-kit primitives.

### CompanyResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/CompanyResearchPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Company research page (1172 lines) for sales prospecting, showing company-level research data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### CompetitiveResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/CompetitiveResearchPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Competitive research page (666 lines) for sales, comparing competitor data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### ContactResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/ContactResearchPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Contact research page (527 lines) for sales prospecting, showing contact-level research data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### ConversationMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/ConversationMatrixPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Sales conversation matrix page (1263 lines) showing active conversations count and conversation-tracking grid.
- **Props:** `none`
- **Variants/State:** local active-conversations state and matrix filters.
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### CustomerResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/CustomerResearchPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Customer research page (653 lines) for sales, showing customer-level research data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### DataPipelinePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/DataPipelinePage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Large (1632-line) sales data-pipeline page, likely visualizing a lead/deal pipeline with stages and stats.
- **Props:** `none`
- **Variants/State:** multiple local pipeline-stage/filter states.
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### DealMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/DealMatrixPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Deal matrix page (909 lines) showing total deal value (e.g. "$X.XXM") and a deal-tracking grid.
- **Props:** `none`
- **Variants/State:** local totalValue aggregation, matrix filters.
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### FarmPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/FarmPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Farm" (account-farming/nurture campaigns) page (802 lines) showing campaign engagement rates.
- **Props:** `none`
- **Variants/State:** local campaign-list state.
- **Uses:** ui-kit primitives.

### HuntPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/HuntPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Hunt" (prospecting/qualification) page (774 lines) showing campaign qualification rates.
- **Props:** `none`
- **Variants/State:** local campaign-list state.
- **Uses:** ui-kit primitives.
