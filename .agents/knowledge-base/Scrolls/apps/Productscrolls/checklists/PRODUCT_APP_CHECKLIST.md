# Product App Checklist

Current checkout refresh 2026-06-11: Product remains transitional and registry-disabled, with 20 open / 5 done rows here. Current launch risk is not route discovery; it is replacing or gating seeded/offline success paths, proving mutation flows and refresh behavior, adding permissions, IA/a11y/E2E coverage, URL state, list scaling, schema/data-map contracts, analytics, and responsive proof.

## Must Ship

- [x] Fix module resolution and test stability for the active `src/app` runtime suite so the app shell and router tests run cleanly again.
- [x] Decide the canonical runtime structure around `src/app` as the active product runtime, and isolate legacy runtime surfaces outside that package boundary.
- [x] Define which routes are production user workflows and which are still alpha or placeholder routes.
- [x] Replace mock/demo offer and tracking data with backend-backed queries, or explicitly gate those routes as internal/alpha.
- [x] Ensure production never falls back to seed/demo data for real users.
- [ ] Add real loading, error, and empty states for offer creation, offer management, and tracking routes using the shared product route-state pattern.
- [ ] Add real mutation flows for core user actions such as updating product records, inventory state, review moderation, and offer state.
- [ ] Add retry, failure handling, and post-mutation refresh behavior for product mutations.
- [ ] Improve record-detail flows so missing IDs show clear recovery paths and related records are easy to reach.
- [x] Restore live Product frontend/backend runtime sync so `/product` can hydrate against `/backend/product` without Product bean or contract errors.
- [ ] Add role and permission handling for user-facing routes and actions.
- [ ] Audit the route IA and labels so `overview`, `management`, `catalog`, `offers`, and `tracking` are distinct and understandable to users.
- [ ] Add accessibility coverage for headings, focus order, tab behavior, action labels, and contrast across the main routes.
- [ ] Add end-to-end coverage for critical user journeys: dashboard load, record drilldown, missing-record recovery, tab deep-linking, and failed-data retry.

## Current State

- Active runtime shell components now live under `apps/product-app/src/app`, and the `bun test apps/product-app/src/app` suite is passing.
- Alpha route classification now exists in the product route registry, and seeded growth surfaces are no longer treated as stable primary-user routes by default.
- Offer creation, offer management, and tracking tabs now support deep-linking via `?tab=...`, and missing record-detail routes show a recovery state instead of a silent redirect.
- 2026-07-30 runtime proof: `wa-aas-backend` was force-recreated from this checkout (`/workspace` bind mount points at `b4288d57...`) and is healthy; authenticated `GET /backend/product/status` returned `200` with `dataMode="postgres-backed"` and Product readiness; authenticated browser smoke at `http://127.0.0.1:3000/product` returned the live Product route with `/backend/product` `200`, no Unauthorized state, and no Product payload contract error. The backend currently returns an empty Product workspace, so the UI shows the explicit empty-state prompt to seed or sync catalog/SKU/fulfillment/shipment/review rows.
- 2026-06-06 focused proof passed with `bun test apps/product-app/src/app/route-contract.test.ts apps/product-app/src/app/route-registry.test.ts apps/product-app/src/app/hooks/useProductWorkspaceModel.test.ts apps/product-app/src/app/product-route-data-state.test.ts apps/product-app/src/app/product-api-contract.test.ts`: `25 pass`, `0 fail`. Coverage proves Product routes are session-owned with disabled fallback, backend-backed routes render empty states instead of seed data, production mode rejects development seed data by default, and seeded offer/tracking surfaces require explicit alpha-route exposure.

## 2026-07-31 Runtime Recheck

- [x] Confirm the currently running Product/App Shell/backend surfaces are not all mounted to this checkout before attributing runtime behavior. Initial proof: backend and App Shell were mounted to `/mnt/wsl/.../030b405...`; Product was mounted to `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send`.
- [ ] Rebuild and restart the current-checkout backend/app surfaces needed for `/product` hydration. Partial 2026-07-31: `backend`, `app-shell`, and `product` containers were force-recreated with `/workspace` mounted to this checkout; Product and App Shell `.next` builds succeeded and restarted. Full chat-gateway jar rebuild is still open: default AOT rebuild failed at root `:kspKotlin` with Java heap OOM after `:product-service:jar` completed; larger-heap no-AOT retry bypassed a stale lock but did not produce a fresh all-jar before the run was stopped.
- [x] Prove authenticated `/backend/session/check`, `/backend/product/status`, and `/backend/product` responses from the current checkout runtime. 2026-07-31: local dev-admin login succeeded; direct authenticated curl returned `200` for session, `200` for Product status with `dataMode="postgres-backed"`, and `200` for Product overview.
- [x] Prove browser hydration at `/product` without Product contract errors or unauthorized state. 2026-07-31 Playwright: authenticated App Shell `/product` stayed on `http://127.0.0.1:3000/product`, `/backend/product` returned `200`, UI rendered "No Product workspace data", and no unauthorized or Product payload-contract error was visible. Non-blocking console/network noise remains: `403` telemetry posts to `/backend/platform-events`, report-only CSP warning, WebGL ReadPixels warning, and missing `offline-sw.js` MIME warning.

## 2026-08-01 All Product Pages Runtime Follow-up

- [x] Reconcile the canonical Product route contract, live React Router table, and sidebar navigation inventory. Baseline: 43 canonical IDs, with seven non-root contract paths missing from the React Router table and three preview paths redirecting to `/product` in production.
- [x] Exercise every canonical Product page in the current-checkout runtime and classify route, render, auth, and backend failures separately. Chromium reproduced ten canonical URLs collapsing to the dashboard with no page error; the direct Product backend lane remains `401` without a session, and the configured dev-admin login probe currently returns `403`.
- [x] Implement the smallest route/page fixes needed so every declared Product page resolves inside the Product app. Internal ERP paths reuse their owning inventory/procurement surfaces, goods receipt reuses purchase-order detail, GL postings keeps a Product-to-Finance handoff page, and gated demo workflows render an honest preview state at their canonical URL.
- [x] Add focused regression coverage for complete Product route mounting and navigation coverage. Focused Product route/sidebar/accessibility suite: 35 pass, 0 fail, 294 assertions; Product TypeScript check passes.
- [x] Rebuild/restart the Product runtime and record desktop/mobile browser proof for the repaired page set. Product production build passed, `apps_product_next` was seeded with `BUILD_ID=ba2xnsqKQD4aXu7b48jqA`, and `wa-aas-product` restarted from this checkout. The exact ten-route regression set returns `200`, retains each canonical path, renders the expected `h1`, and reports no browser page errors. Screenshots: `output/playwright/product-all-pages-desktop.png` and `output/playwright/product-all-pages-mobile.png`.

## Next

- [ ] Persist more user state in the URL where appropriate: filters, sort, pagination, selected records, and date ranges.
- [ ] Add search and filtering to catalog, inventory, orders, reviews, and tracking surfaces.
- [ ] Add pagination or virtualization for list-heavy views so they scale beyond seed-sized datasets.
- [ ] Connect `schema`, `fields`, and `data-map` pages to actual contract and schema data instead of explanatory placeholders.
- [ ] Add analytics for key user actions and failure paths, not just bootstrap and navigation events.
- [ ] Test mobile and responsive behavior for the workspace frame, tab strips, cards, and dense data views.
- [ ] Document the app’s route map, backend endpoints, data contracts, and ownership boundaries.

## Later

- [ ] Consolidate or remove archived standalone-import artifacts once any remaining useful pieces are either integrated or intentionally retired.
- [ ] Add richer cross-record navigation between catalogs, SKUs, fulfillment nodes, shipments, reviews, offers, and tracking entities.
- [ ] Expand record detail pages into full operational workspaces instead of read-only detail summaries.
- [ ] Add saved views, pinned filters, and user-specific workspace preferences.
- [ ] Revisit information architecture once real data and permissions are in place, and simplify navigation around actual user jobs.
