<!-- bucket 0017 -->

#### apps/app-shell-app/src/sandbox/src/pages/crm/records

### ContactInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/ContactInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single CRM contact record — profile header, tabs for details, activity, notes, social links.
- **Props:** `none` (route params via `useParams`)
- **Variants/State:** local `useState` for edit mode/tab; reads `id` from route params.
- **Uses:** sandbox `Layout`, ui-kit `Card`, `Badge`, `Input`, `Label`, `Separator`, `Tabs`, `Avatar`, lucide icons.

### ContactsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/ContactsPage.tsx`
- **Kind:** page-level
- **Purpose:** CRM contacts list/table page with search, filters, CRUD modal, and summary charts backed by an Airtable data layer.
- **Props:** `none`
- **Variants/State:** `contacts`, filter/search state, loading state; opens `ContactModal` for create/edit.
- **Uses:** sandbox `Layout`, ui-kit `Card`/`Table`/`Select`/`Dialog`/`DropdownMenu`/`Avatar`, `@wa-aas/workspace-ui/ContactModal`, Recharts via shell chart wrapper, `lib/airtable` data functions, sandbox toast.

### DealInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/DealInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single CRM deal — stage, value, contacts, activity tabs.
- **Props:** `none`
- **Variants/State:** `deal` state seeded from `mockDeal`; tab/dialog state.
- **Uses:** ui-kit `Card`/`Badge`/`Tabs`/`ScrollArea`/`Avatar`/`Select`/`Dialog`/`DropdownMenu`, lucide icons.

### LocationInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/LocationInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a CRM location/site record (address, contacts, tabs).
- **Props:** `none`
- **Variants/State:** `location` state seeded from `mockLocation`.
- **Uses:** ui-kit `Card`/`Badge`/`Tabs`/`ScrollArea`/`Avatar`/`Select`/`Dialog`/`DropdownMenu`, lucide icons.

### ManagerInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/ManagerInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a CRM manager record.
- **Props:** `none`
- **Variants/State:** `manager` state seeded from `mockManager`.
- **Uses:** ui-kit `Card`/`Badge`/`Tabs`/`ScrollArea`/`Avatar`/`Select`/`Dialog`/`DropdownMenu`, lucide icons.

### PropertiesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/PropertiesPage.tsx`
- **Kind:** page-level
- **Purpose:** CRM real-estate "properties" list/table with search/filter, CRUD dialogs, and summary charts.
- **Props:** `none`
- **Variants/State:** `properties` state seeded from `mockProperties`; filter state.
- **Uses:** ui-kit `Card`/`Table`/`DropdownMenu`/`Dialog`/`Select`/`Badge`/`Tabs`, Recharts via shell chart wrapper, sandbox toast.

### PropertyInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/PropertyInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single property record.
- **Props:** `none`
- **Variants/State:** `property` state seeded from `mockProperty`.
- **Uses:** ui-kit `Card`/`Badge`/`Tabs`/`ScrollArea`/`Avatar`/`Select`/`Dialog`/`DropdownMenu`, lucide icons.

### RegionInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/RegionInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single CRM region record (coverage, stats, contacts).
- **Props:** `none`
- **Variants/State:** local `useState`; `id` from route params.
- **Uses:** ui-kit `Card`/`Badge`/`Tabs`/`ScrollArea`/`Switch`/`Progress`/`Select`/`Dialog`/`DropdownMenu`, lucide icons.

### RegionsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/RegionsPage.tsx`
- **Kind:** page-level
- **Purpose:** CRM regions list/table with search/filter, CRUD dialogs and pie/bar chart summaries.
- **Props:** `none`
- **Variants/State:** `regions` state seeded from `mockRegions`.
- **Uses:** ui-kit `Card`/`Table`/`DropdownMenu`/`Dialog`/`Select`/`Badge`, Recharts via shell chart wrapper, sandbox toast.

### SalespersonInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/SalespersonInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single CRM salesperson record.
- **Props:** `none`
- **Variants/State:** `salesperson` state seeded from `mockSalesperson`.
- **Uses:** ui-kit `Card`/`Badge`/`Tabs`/`ScrollArea`/`Avatar`/`Select`/`Dialog`/`DropdownMenu`, lucide icons.

#### apps/app-shell-app/src/sandbox/src/pages/dashboard

### BizDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/BizDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Business-overview dashboard showing revenue/clients/growth/market-share metric cards.
- **Props:** `none`
- **Variants/State:** static local `bizMetrics` array; no runtime state.
- **Uses:** ui-kit `Card`, lucide icons.

### ClientDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/ClientDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Client-facing account dashboard with an 8-tab layout (overview, offers, product, service, campaigns, sales, billing, etc.).
- **Props:** `none`
- **Variants/State:** `Tabs` default `overview`.
- **Uses:** ui-kit `Card`/`Tabs`, lucide icons.

### ClientSuccessDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/ClientSuccessDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Client success metrics dashboard (satisfaction, retention, tickets).
- **Props:** `none`
- **Variants/State:** static local `clientMetrics` array.
- **Uses:** ui-kit `Card`, lucide icons.

### CounterSurveillanceDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/CounterSurveillanceDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Competitive-intelligence dashboard (competitors, threats, pricing/market-share) across multiple tabs and charts.
- **Props:** `none`
- **Variants/State:** `selectedTab` state; large mock `competitorsData`.
- **Uses:** ui-kit `Card`/`Tabs`/`Badge`/`Progress`/`Avatar`/`Button`, Recharts (line/bar/pie/radar) via shell chart wrapper, lucide icons.

### DeviceMonitoringPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/DeviceMonitoringPage.tsx`
- **Kind:** page-level
- **Purpose:** IoT/fleet device monitoring dashboard (status, location, health) with simulated async loading.
- **Props:** `none`
- **Variants/State:** `selectedTab`, `loading` (simulated timeout), `selectedLocation`.
- **Uses:** ui-kit `Card`/`Tabs`/`Badge`/`Progress`/`Button`, Recharts (line/bar/area/pie/radar/composed) via shell chart wrapper, lucide icons.

### LiveDataDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/LiveDataDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Real-time activity dashboard showing live-session/event metric cards with a pulsing "Live" badge.
- **Props:** `none`
- **Variants/State:** static local `realtimeMetrics` array.
- **Uses:** ui-kit `Card`/`Badge`, lucide icons.

### MarketingDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/MarketingDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Marketing analytics dashboard with 8 tabs (overview, campaigns, channels, partnerships, lead-gen, per-platform ad channels).
- **Props:** `none`
- **Variants/State:** `Tabs` default `overview`.
- **Uses:** ui-kit `Card`/`Tabs`, lucide icons.

### OffersDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/OffersDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Offer/product revenue dashboard with trend line, product-mix pie, and expense bar charts.
- **Props:** `none`
- **Variants/State:** static local mock datasets (`trendData`, `productServiceData`, expense data).
- **Uses:** ui-kit `Card`/`Tabs`, Recharts (line/bar/pie) via shell chart wrapper, lucide icons.

### ProductDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/ProductDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Product performance dashboard (rating, units sold, views) metric cards.
- **Props:** `none`
- **Variants/State:** static local `productMetrics` array.
- **Uses:** ui-kit `Card`, lucide icons.

### SalesDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/SalesDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Sales team dashboard across 7 tabs (overview, setters, closers, lead gen, KPIs, manager, team).
- **Props:** `none`
- **Variants/State:** `Tabs` default `overview`.
- **Uses:** ui-kit `Card`/`Tabs`, lucide icons.

### TeamDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/TeamDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Team engagement dashboard (members, hours, team score) metric cards.
- **Props:** `none`
- **Variants/State:** static local `teamMetrics` array.
- **Uses:** ui-kit `Card`, lucide icons.

#### apps/app-shell-app/src/sandbox/src/pages/dataroom

### DataRoomDataMap
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomDataMap.tsx`
- **Kind:** page-level
- **Purpose:** Reference/documentation page mapping the data room's entities/fields as a browsable map of links.
- **Props:** `none`
- **Uses:** `react-router-dom` `Link`, lucide icons.

### DataRoomMetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomMetricsPage.tsx`
- **Kind:** page-level
- **Purpose:** Data-room metrics dashboard (documents/legal/finance) with tabs and charts.
- **Props:** `none`
- **Uses:** sandbox `Layout`, ui-kit `Card`/`Tabs`/`Badge`, Recharts (bar/line/pie) via shell chart wrapper, lucide icons.

### DataRoomPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomPage.tsx`
- **Kind:** page-level
- **Purpose:** Main data room page with tabbed document categories (documents, contracts, legal, etc.) seeded from tools-lab seed data.
- **Props:** `none`
- **Variants/State:** `activeTab` state, defaults to `documents`.
- **Uses:** sandbox `Layout`, ui-kit `Tabs`/`Card`/`Badge`, `lib/tools-lab-seed-data`.

### DataRoomSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomSchemaPage.tsx`
- **Kind:** page-level
- **Purpose:** Visualizes the data room's entity schema (documents/contracts/legal types) with filtering and navigation.
- **Props:** `none`
- **Variants/State:** filter/select state, `useMemo`-derived entity list.
- **Uses:** ui-kit `Card`/`Badge`/`Button`/`Select`/`Progress`, lucide icons, `react-router-dom` navigate.

### new-file
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dataroom/new-file.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Empty placeholder file (0 bytes) — no exports or content.
- **Props:** `none`
- **Uses:** —

#### apps/app-shell-app/src/sandbox/src/pages/development

### CacheBustRedirect
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/development/CacheBustRedirect.tsx`
- **Kind:** page-level
- **Purpose:** Utility redirect page that shows a "Clearing Cache..." message then hard-navigates to the view-settings route after a delay.
- **Props:** `none`
- **Variants/State:** `useEffect` timer that triggers `window.location.href` navigation.
- **Uses:** `lib/route-loader` `toSandboxRouteHref`, lucide `RefreshCw`.

### ExtraPagesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/development/ExtraPagesPage.tsx`
- **Kind:** page-level
- **Purpose:** Dev-only catalog page listing "extra"/unmigrated sandbox pages with search and migration-status badges, linking to shell app routes.
- **Props:** `none`
- **Variants/State:** search/filter state via `useState`/`useMemo`.
- **Uses:** `@wa-aas/app-shell/routes` `getShellAppById`, sandbox `Layout`, ui-kit `Badge`/`Button`/`Card`/`Input`/`Tabs`, lucide icons.

### ExtraSectionsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/development/ExtraSectionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Dev reference page documenting duplicated UI section patterns across the app for refactoring reference.
- **Props:** `none`
- **Uses:** sandbox `Layout`, ui-kit `Card`/`Badge`, lucide icons.

#### apps/app-shell-app/src/sandbox/src/pages/editor

### AdsEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/AdsEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Thin wrapper rendering `LowProfileEditorPage` with the `ads` preset.
- **Props:** `none`
- **Uses:** `LowProfileEditorPage`, `lowProfileEditorPresets.ads`.

### AssetsOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/AssetsOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Media/asset library page with grid view, search/filter, and per-asset actions (download/view/edit/delete).
- **Props:** `none`
- **Variants/State:** search/filter `useState`.
- **Uses:** sandbox `Layout`, ui-kit `Button`/`Card`/`Badge`/`Input`/`Select`, lucide icons.

### CommunicationMatrixEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/CommunicationMatrixEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Editor for a channel/audience "communication matrix" (message templates by segment/channel).
- **Props:** `none`
- **Variants/State:** editor form state via `useState`.
- **Uses:** ui-kit `Button`/`Card`/`Badge`/`Input`/`Textarea`/`ScrollArea`/`Separator`/`Tabs`/`Select`/`Dialog`.

### KnowledgeBaseEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/KnowledgeBaseEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Editor for knowledge-base articles/entries (create/edit content with categorization).
- **Props:** `none`
- **Variants/State:** editor form state via `useState`.
- **Uses:** ui-kit `Button`/`Card`/`Badge`/`Input`/`Textarea`/`ScrollArea`/`Separator`/`Tabs`/`Select`/`Dialog`.

### LanderEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/LanderEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Thin wrapper rendering `LowProfileEditorPage` with the `lander` preset.
- **Props:** `none`
- **Uses:** `LowProfileEditorPage`, `lowProfileEditorPresets.lander`.

### ListEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/ListEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Thin wrapper rendering `LowProfileEditorPage` with the `list` preset.
- **Props:** `none`
- **Uses:** `LowProfileEditorPage`, `lowProfileEditorPresets.list`.

### LowProfileEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/LowProfileEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Shared low-code/no-frills section-based editor (used by ads/lander/list/post presets) with device preview (desktop/tablet/mobile/email), section reordering, undo/redo.
- **Props:** `{ preset: LowProfileEditorPreset }`
- **Variants/State:** device id, section list with tone/order, undo/redo history via `useState`/`useMemo`.
- **Uses:** sandbox `Layout`, ui-kit `Button`, lucide icons (ArrowUp/Down, Code2, Copy, Undo/Redo, etc.).

### PostEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/PostEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Thin wrapper rendering `LowProfileEditorPage` with the `post` preset.
- **Props:** `none`
- **Uses:** `LowProfileEditorPage`, `lowProfileEditorPresets.post`.

#### apps/app-shell-app/src/sandbox/src/pages/examples

### StatusDropdownExample
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/examples/StatusDropdownExample.tsx`
- **Kind:** page-level
- **Purpose:** Demo/showcase page for `StatusDropdown` and `PriorityDropdown` components across several mock contexts (marketing, sales, project, approval, general).
- **Props:** `none`
- **Variants/State:** several independent `StatusType`/`PriorityType` `useState` pairs.
- **Uses:** `@wa-aas/workspace-ui/StatusDropdown`, `@wa-aas/workspace-ui/PriorityDropdown`, `status-priority` color helpers, ui-kit `Card`/`Badge`.

#### apps/app-shell-app/src/sandbox/src/pages/giantstatbase

### GiantStatBaseDataMap
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/giantstatbase/GiantStatBaseDataMap.tsx`
- **Kind:** page-level
- **Purpose:** Reference/documentation page mapping "giant stat base" entities/metrics as a browsable link map.
- **Props:** `none`
- **Uses:** `react-router-dom` `Link`, lucide icons.

### GiantStatBaseMetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/giantstatbase/GiantStatBaseMetricsPage.tsx`
- **Kind:** page-level
- **Purpose:** Metrics dashboard for the "giant stat base" data source with tabs and trend charts.
- **Props:** `none`
- **Uses:** sandbox `Layout`, ui-kit `Card`/`Tabs`/`Badge`, Recharts (bar/line/area) via shell chart wrapper, lucide icons.
