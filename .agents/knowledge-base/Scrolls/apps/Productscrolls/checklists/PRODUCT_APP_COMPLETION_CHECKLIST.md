# Product App Completion Checklist

This checklist tracks the concrete work needed to move `apps/product-app` from structurally working to production-ready for real users.

## Current Verified Baseline

- [x] App-local Product runtime tests pass with `bun test .` from `apps/product-app/src/app`.
- [x] Product app typecheck passes with `bun run check-types` from `apps/product-app/src/app`.
- [x] Product app production build passes with `bun run build` from `apps/product-app/src/app`.
- [x] Backend container can serve `/backend/product/status` and correctly returns `401 Unauthorized` without a session.
- [x] Product backend controller is session-gated at `/backend/product`.
- [x] Product SQL schema pack exists under `apps/product-app/schema_product/postgres`.
- [x] Product app frontend suite passes after backend contract updates.
- [x] Product app typecheck and production build pass after backend contract updates.
- [x] Running `wa_aas` Postgres has Product domain tables loaded.
- [x] Product backend reads actually query Product Postgres tables.
- [x] Product mutations persist state changes instead of only acknowledging the request.
- [x] Focused backend Product test compiles and passes after repository changes.

## Latest Verification Notes

- `bun test .`, `bun run check-types`, and `bun run build` passed from `apps/product-app/src/app` after the Product contract update.
- Latest Product app suite passes with 72 tests after production seed-fallback, Product mutation refresh, route-specific empty-state, record-detail guard, list-state, observability, permission, accessibility, loading skeleton, route data-state render, and IA decision updates.
- Focused Product accessibility proof covers shared route `h1` ownership, tablist/tab/tabpanel wiring, tab keyboard navigation, and icon action labeling.
- Focused Product route-state render proof covers route-shaped loading skeleton output, empty-state recovery copy, error retry copy, stale notices, and stale content visibility.
- Product route loading skeletons now preserve dashboard/list/tabbed/detail/schema loading dimensions with hero, quick-link, metric, control, and content-row placeholders while keeping the existing loading status card as the live region.
- Product IA decisions are first-class route-registry metadata: Overview, Management, Catalog, Offers, and Tracking have distinct user jobs; Offers and Tracking are alpha-gated out of stable production nav; storefront/checkout stays in the public frontend/checkout boundary; `/product/tools/*` remains sandbox-owned through compat redirects; detail routes remain direct-link only until object-level backend promotion.
- Focused Product IA proof passed with `bun test route-registry.test.ts route-contract.test.ts sandbox-route-smoke.test.ts`: `21 pass`, `0 fail`.
- 2026-06-06 focused seed-fallback and route-gating proof passed with `bun test apps/product-app/src/app/route-contract.test.ts apps/product-app/src/app/route-registry.test.ts apps/product-app/src/app/hooks/useProductWorkspaceModel.test.ts apps/product-app/src/app/product-route-data-state.test.ts apps/product-app/src/app/product-api-contract.test.ts`: `25 pass`, `0 fail`.
- Final Product build passed with `WA_AAS_PRESERVE_PACKAGE_NODE_MODULES=true bun run build` to avoid Docker Desktop bind-mount `node_modules` rename `EACCES`.
- Product workspace catalog/SKU, inventory/fulfillment, order/shipment, and review lists now support URL-backed search, filter, sort, pagination, selected record state, and shipment ETA date range controls.
- Product mutation success telemetry is now part of the shared Product API route contract and is emitted after successful frontend mutation refresh.
- Product rollout thresholds for unauthorized access, backend misses, stale data, and mutation failures are defined in `apps/product-app/scrolls/runbooks/PRODUCT_OBSERVABILITY_ROLLOUT_THRESHOLDS.md` and covered by `observability/platform-events.test.ts`.
- Product read, write, admin, and review-moderation capabilities are defined in `ProductAccessPolicy`; backend Product mutations are role/capability-gated before repository writes, and frontend mutation actions are hidden when permissions are unavailable.
- Focused backend Product permission proof passed from `services/chat/chat-gateway` with `GRADLE_BUILD_ROOT_DIR=/tmp/wa-aas-product-gradle-build ./gradlew --no-daemon --no-build-cache -Dorg.gradle.parallel=false -Dkotlin.compiler.execution.strategy=in-process -Dkotlin.incremental=false -Dksp.incremental=false :app-shell:test --tests chat.gateway.product.ProductServiceTest --tests chat.gateway.product.ProductRepositoryTest --tests chat.gateway.product.ProductAccessPolicyTest`.
- Product tables were applied to local `wa_aas` Postgres and seeded with two catalogs, two SKUs, two inventory nodes, two shipments, and two reviews.
- Product row counts were verified nonzero in local Postgres.
- `bun run --cwd services/chat/chat-gateway check-types` was blocked by shared Gradle/KSP generated-output cleanup failures outside the Product app.
- Isolated backend proof passed with `GRADLE_BUILD_ROOT_DIR=/tmp/wa-aas-product-gradle-build ./gradlew --no-daemon --no-build-cache -Dorg.gradle.parallel=false -Dkotlin.compiler.execution.strategy=in-process -Dkotlin.incremental=false -Dksp.incremental=false :app-shell:test --tests chat.gateway.product.ProductServiceTest --tests chat.gateway.product.ProductRepositoryTest`.
- Flyway history records `113:create product runtime tables:true`.
- Docker backend is healthy and unauthenticated `GET /backend/product/status` returns `401 Unauthorized`.
- Authenticated signup smoke account `product-proof-20260606-0430-1@example.com` can call `GET /backend/product/status` and `GET /backend/product`.
- Authenticated Product overview returns `dataMode: "postgres-backed"` and two scoped catalogs, SKUs, inventory nodes, shipments, and reviews.
- Authenticated `POST /backend/product/mutations` with `product.write.catalog.status` changed catalog `00000000-0000-0000-0000-00000000c101` to `paused`; Postgres and follow-up `GET /backend/product` both reflected the change.
- 2026-06-06 Product/Projects handoff review: Product stable pages now expose a cross-app quick link to `/projects/tasks` so Product follow-up work can be managed in the Project Management task workspace instead of staying as disconnected route notes.
- 2026-06-06 template scan: canonical `projects/templates/*` manifests are validated by `libraries/content/templates/src/index.test.ts`, but most `projects/wa-aas/templates/*` copies do not have `template.manifest.json`; only Integrated Factoring currently has Project Management ownership metadata in that mirror.

## Product And Template Gap Review

- [x] Add a visible Product-to-Project-Management task handoff.
  - [x] Link Product page quick actions to `/projects/tasks`.
  - [x] Use a full cross-app anchor for the PM route so Product's standalone router does not redirect the task link back to `/product`.
  - [x] Add a source contract assertion covering the Projects task handoff.

- [ ] Promote Project template metadata consistently across template mirrors.
  - [x] Confirm canonical `projects/templates/*/template.manifest.json` files are validated by the content template package.
  - [ ] Add or generate `template.manifest.json` for every active `projects/wa-aas/templates/*` copy.
  - [ ] Include `projectManagement.owner`, `projectManagement.freshnessPolicy`, and review status on every active WA-AAS template copy.
  - [ ] Decide whether `projects/wa-aas/templates` should be generated from `projects/templates` or treated as a separately owned runtime mirror.
  - [ ] Add a guard that fails when an active WA-AAS template copy is missing Project Management metadata.

- [ ] Convert Product app gaps into PM-manageable work.
  - [ ] Create or ingest Project Management tasks for alpha offer creation backend promotion.
  - [ ] Create or ingest Project Management tasks for offer management backend promotion.
  - [ ] Create or ingest Project Management tasks for tracking workspace backend promotion.
  - [ ] Create or ingest Project Management tasks for Product accessibility focus-order and contrast proof.
  - [ ] Create or ingest Project Management tasks for authenticated browser smoke covering Product mutation success.

## P0 Finish Line

- [x] Promote Product schema into the App Shell Flyway migration path.
  - [x] Add a new migration under `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration`.
  - [x] Include Product tables from `apps/product-app/schema_product/postgres/010_product_core.sql`.
  - [x] Preserve organization scoping on every Product table.
  - [x] Preserve workspace scoping where Product records can be workspace-specific.
  - [x] Add indexes for common Product reads: organization, workspace, catalog, SKU, shipment status, review status, and updated time.
  - [x] Confirm `product_%` tables exist in the local `wa_aas` database.
  - [x] Run Flyway migration validation through the backend gate.

- [x] Replace fixture-backed Product reads with a repository.
  - [x] Add `ProductReadRepository` and `JdbcProductRepository` under `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/product`.
  - [x] Query `product_catalogs`, `product_skus`, `product_inventory_nodes`, `product_shipments`, and `product_reviews`.
  - [x] Scope every query by authenticated `organizationId`.
  - [x] Respect `workspaceId` with the same workspace/null semantics used by other app repositories.
  - [x] Return empty lists when the user has no organization instead of seeded data.
  - [x] Remove hardcoded Product lists from `ProductService`.
  - [x] Prove the repository-backed service compiles and passes focused backend tests.

- [ ] Make Product writes real.
  - [x] Define supported mutation actions instead of accepting arbitrary action strings.
  - [ ] Add write handlers for catalog status, SKU inventory, review moderation, shipment status, and offer state where the UI exposes actions.
  - [x] Add write handlers for catalog status, SKU inventory, review moderation, and shipment status.
  - [x] Validate record ownership before writes.
  - [x] Return a meaningful mutation result with changed record id, status, and updated timestamp.
  - [x] Refresh Product overview data after a successful mutation.
  - [x] Return structured errors for unsupported actions, missing records, validation failures, and permission failures.
  - [x] Prove the write repository compiles and passes focused backend tests.

- [x] Seed or backfill Product data for local/staging proof.
  - [x] Add local-safe seed rows for at least two catalogs, two SKUs, two inventory nodes, two shipments, and two reviews.
  - [x] Ensure seed data belongs to the dev organization/workspace used by authenticated smoke tests.
  - [x] Add a row-count verification command for the Product domain tables.
  - [x] Keep seed data out of production unless explicitly marked as bootstrap/demo data for non-customer environments.
  - [x] Verify local Product row counts are nonzero for catalogs, SKUs, inventory nodes, shipments, and reviews.

- [x] Prove authenticated backend behavior.
  - [x] Login through the backend auth flow.
  - [x] Call `GET /backend/product/status` with the session cookie and verify `200`.
  - [x] Call `GET /backend/product` with the session cookie and verify `dataMode: "postgres-backed"`.
  - [x] Verify response counts match Product table row counts for the authenticated organization.
  - [x] Submit a supported `POST /backend/product/mutations` action.
  - [x] Verify the changed row in Postgres.
  - [x] Verify a follow-up `GET /backend/product` reflects the mutation.

## P1 Product UX Completion

- [ ] Restyle the Product sidebar without changing shared shell behavior.
  - [x] Scope the visual treatment to Product's workspace sidebar.
  - [x] Keep Product sidebar colors and dimensions token-backed.
  - [ ] Verify the sidebar renders in an authenticated browser.

- [x] Remove real-user seed fallback paths.
  - [x] Keep `shouldUseProductDevelopmentSeedData()` restricted to explicit local/dev mode.
  - [x] Add tests proving production mode does not use `productSeedOverviewResponse`.
  - [x] Ensure route empty states render instead of demo records when backend data is empty.

- [x] Apply shared Product route-state behavior across all promoted routes.
  - [x] Use `ProductRouteDataState` for dashboard, overview, management, catalog, inventory, pricing, categories, suppliers, orders, reviews, lending, fields, metrics, schema, and data-map.
  - [x] Add route-specific empty-state copy and recovery actions.
  - [x] Add retry actions for backend read failures.
  - [x] Distinguish stale backend data from hard failures in the UI.

- [x] Finish record-detail behavior.
  - [x] Catalog detail resolves a real catalog id from backend data.
  - [x] SKU detail resolves a real SKU id from backend data.
  - [x] Shipment detail resolves a real shipment id from backend data.
  - [x] Warehouse, factory, and retail-location details resolve real fulfillment nodes.
  - [x] Missing records show a recovery path back to the parent list.
  - [x] Detail views link related catalog, SKU, shipment, review, and fulfillment records.

- [ ] Add list operations for real workloads.
  - [x] Search backend-backed catalog, inventory, orders, and reviews surfaces.
  - [ ] Extend search controls to supplier and tracking surfaces once those backend contracts are promoted.
  - [x] Persist filters, sort, pagination, selected records, and date ranges in the URL where useful.
  - [x] Add pagination or virtualization for large lists.
  - [x] Add loading skeletons that preserve layout dimensions.

- [x] Clarify IA and route labels.
  - [x] Make `Overview`, `Management`, `Catalog`, `Offers`, and `Tracking` distinct user jobs.
  - [x] Keep alpha surfaces out of production nav unless their backend contracts are complete.
  - [x] Decide whether storefront routes belong in Product app or a separate commerce boundary.
  - [x] Decide whether `/product/tools/*` routes should remain sandbox-owned or move into Product.
  - [x] Decide whether Product detail routes need dedicated backend endpoints before promotion.

## P1 Permissions And Safety

- [x] Add Product permissions.
  - [x] Define Product read/write/admin capabilities.
  - [x] Gate write actions by role.
  - [x] Gate review moderation separately from general Product reads.
  - [x] Add server-side permission checks before mutation handlers.
  - [x] Disable or hide unavailable UI actions for users without permission.

- [x] Add Product observability proof.
  - [x] Keep `product.backend.miss`, `product.data.stale`, and `product.mutation.failed` events.
  - [x] Add success events for important Product mutations.
  - [x] Add route telemetry for promoted routes.
  - [x] Add tests for mutation success and failure metadata.
  - [x] Define rollout thresholds for unauthorized, backend-miss, stale-data, and mutation-failure spikes.

- [ ] Add accessibility coverage.
  - [x] Verify one `h1` per route.
  - [ ] Verify focus order through nav, tabs, tables, and dialogs.
  - [x] Verify tabs use correct `tablist`, `tab`, and `tabpanel` semantics.
  - [x] Verify icon-only actions have accessible names.
  - [ ] Verify contrast on status badges, charts, and table rows.
  - [x] Verify keyboard operation for primary Product workflows.

## P2 Alpha Surface Promotion

- [ ] Offer creation backend promotion.
  - [ ] Define offer, funnel, scenario, and experiment contracts.
  - [ ] Persist funnel builder changes.
  - [ ] Persist revenue simulator scenarios.
  - [ ] Persist experiment comparisons.
  - [ ] Replace local offer workspace models with backend reads.

- [ ] Offer management backend promotion.
  - [ ] Persist campaigns, calendar items, approvals, assets, brands, locations, niches, services, products, and team assignments.
  - [ ] Wire approval and comment actions to backend mutations.
  - [ ] Add refresh and failure behavior after campaign/calendar mutations.

- [ ] Tracking workspace backend promotion.
  - [ ] Define backend contracts for events, cohorts, funnels, journeys, identity resolution, privacy, reports, schema manager, alerts, users, and settings.
  - [ ] Replace tracking mock data with backend reads.
  - [ ] Add privacy and identity permission gates.
  - [ ] Add event ingestion/source metadata so users can distinguish live, stale, and missing tracking data.

- [ ] Schema and data-map promotion.
  - [ ] Connect schema, fields, and data-map routes to actual Product contract and database metadata.
  - [ ] Show owned tables, field definitions, mappings, and migration status from backend data.
  - [ ] Add missing-contract warnings for alpha-only models.

## Required Tests And Proof

- [x] Backend unit tests.
  - [x] `ProductServiceTest` source proves repository-backed reads.
  - [x] `ProductServiceTest` passes through the backend Gradle test gate.
  - [x] Repository tests cover organization/workspace scoping.
  - [x] Mutation tests cover success, validation failure, missing record, unsupported action, and permission denial.

- [x] Frontend app tests.
  - [x] `bun test .` passes from `apps/product-app/src/app`.
  - [x] Tests prove production mode does not render seed data.
  - [x] Tests cover loading, empty, error, stale, retry, and post-mutation refresh states.
  - [x] Tests cover post-mutation Product overview refresh.
  - [x] Tests cover route labels, hidden routes, alpha routes, and direct-link detail recovery.
  - [x] Tests cover Product list search, filter, sort, pagination, URL selected state, and shipment ETA date range behavior.

- [x] Build and type gates.
  - [x] `bun run check-types` passes from `apps/product-app/src/app`.
  - [x] `bun run build` passes from `apps/product-app/src/app`.
  - [x] Backend compile/test gate passes for Product service changes.

- [ ] Live runtime proof.
  - [x] Docker backend is healthy.
  - [x] Postgres contains Product tables.
  - [x] Product table row counts are nonzero in local/staging proof data.
  - [x] Unauthenticated `/backend/product/status` returns `401`.
  - [x] Authenticated `/backend/product/status` returns `200`.
  - [x] Authenticated `/backend/product` returns live Postgres-backed data.
  - [ ] Authenticated Product mutation changes a row and refreshes the UI.
  - [ ] Browser smoke covers dashboard load, record drilldown, missing-record recovery, tab deep-linking, failed-data retry, and mutation success.

## Done Definition

- [x] No production route presents local seed/demo data to real users.
- [x] Product backend reads are database-backed and session-scoped.
- [ ] Product backend writes persist real changes and enforce ownership.
- [x] Product UI shows honest loading, empty, stale, error, retry, and permission states.
- [x] Alpha routes stay gated until their backend contracts are complete.
- [ ] App-local tests, typecheck, build, backend tests, database row-count proof, and authenticated browser smoke all pass.
