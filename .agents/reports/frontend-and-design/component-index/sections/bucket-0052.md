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
