# Product App Closeout Blockers Checklist

Created: 2026-06-18

Purpose: Track the current Product app blockers found during the finish-readiness review. These rows should stay open until the exact proof listed under each item passes in the current checkout.

## P0 - Restore Product App Contract And Test Health

- [x] Fix Product seasonal-offer contract drift.
  - [x] Add `seasonalOffers` and `seasonalOfferDetail` keys to the shared Product route contract in `libraries/contracts/product/src/routes.ts`.
  - [x] Export a `productSeasonalOfferDetailPath(id)` helper from `@wa-aas/product-contracts`.
  - [x] Keep `apps/product-app/src/app/api.ts` importing the helper from the shared contract rather than hardcoding the path locally.
  - [x] Confirm mounted seasonal routes in `apps/product-app/src/app/routes.tsx` resolve to defined contract paths.
  - [x] Re-run `bun test .` from `apps/product-app/src/app` and verify the route/export warning cluster is gone.
  - [x] Re-run `WA_AAS_PRESERVE_PACKAGE_NODE_MODULES=true bun run build` from `apps/product-app/src/app` and verify no `productSeasonalOfferDetailPath` warning remains.
  - Proof: `bun test .` from `apps/product-app/src/app` passed `95 pass, 0 fail`; `bun run check-types` passed; Product build exited `0` with no `productSeasonalOfferDetailPath` warning.

- [x] Fix diagnostics path drift.
  - [x] Update `apps/product-app/src/app/diagnostics/product-schema.ts` so `PRODUCT_SCHEMA_FILES` matches the on-disk `3006_product_*.sql` files under `apps/product-app/schema_product/postgres`.
  - [x] Update the niche-catalog research check/test to use the current canonical niche/template source, or make the missing catalog an explicit skip/warn when the directory is absent.
  - [x] Remove the stale `apps/product-app/templates/Niches` assumption from `apps/product-app/src/app/diagnostics/research-enrichment.test.ts`.
  - [x] Re-run `bun run diagnostics -- --standalone --no-toolchain` from `apps/product-app/src/app` and verify schema, route registry, and research checks no longer fail from path drift.
  - [x] Re-run `bun test .` from `apps/product-app/src/app` and verify diagnostics tests pass.
  - Proof: diagnostics standalone returned `7 pass / 4 warn / 0 fail / 3 skip`; research/schema focused tests passed `6 pass, 0 fail`; full Product app tests passed `95 pass, 0 fail`.

## P0 - Restore Local Runtime Proof

- [ ] Fix local runtime launch/proxy for Product.
  - [x] Make the App Shell runtime resolve `subapps.json` from the current checkout instead of a stale absolute path from another workspace.
  - [ ] Ensure the backend service expected by App Shell is actually listening, or update the local proxy target away from dead `localhost:8080`.
  - [ ] Verify unauthenticated `GET /backend/product/status` returns the expected auth response through the local App Shell/proxy path.
  - [x] Verify `GET /product` no longer returns `500` through the local App Shell route.
  - [ ] Keep `.agents/apps/Productscrolls/checklists/PRODUCT_APP_COMPLETION_CHECKLIST.md` live proof rows open until `/product` and `/backend/product/status` are verified in the running stack.
  - Proof: App Shell `bun run build` passed after manifest/launcher fixes; `curl http://127.0.0.1:3000/healthz` returned `200`; with Product running on `3006`, `curl http://127.0.0.1:3000/product` returned `200` and `x-wa-aas-app-route-state: live`.
  - Blocker: backend compose startup failed before serving Product, ending in Gradle `:kspKotlin` with `Unexpected owner function: null`; `curl http://127.0.0.1:3000/backend/product/status` still returns `500` via `http://host.docker.internal:8080/backend/product/status`.

## P1 - Complete Remaining Product Finish Gaps

- [ ] Finish Product writes where UI exposes actions.
  - [ ] Add or confirm real persistence for offer-state actions, not just catalog status, SKU inventory, review moderation, and shipment status.
  - [ ] Prove a supported Product mutation changes a row and the UI refreshes after success.

- [ ] Complete supplier and tracking list operations.
  - [ ] Extend search/filter/sort behavior to supplier surfaces once their backend contract is promoted.
  - [ ] Extend search/filter/sort behavior to tracking surfaces once tracking data is backend-backed.

- [ ] Finish Product accessibility proof.
  - [ ] Verify focus order through nav, tabs, tables, and dialogs.
  - [ ] Verify contrast on status badges, charts, and table rows.
  - [ ] Add or update automated checks where practical, and document any required manual browser proof.

- [ ] Promote alpha backend surfaces.
  - [ ] Define and persist offer creation backend contracts for offers, funnels, scenarios, and experiments.
  - [ ] Define and persist offer management backend contracts for campaigns, calendar items, approvals, assets, brands, locations, niches, services, products, and team assignments.
  - [ ] Define and persist tracking backend contracts for events, cohorts, funnels, journeys, identity resolution, privacy, reports, schema manager, alerts, users, and settings.
  - [ ] Connect schema, fields, and data-map routes to actual Product contract/database metadata.

- [ ] Add authenticated browser smoke for Product.
  - [ ] Cover dashboard load.
  - [ ] Cover record drilldown.
  - [ ] Cover missing-record recovery.
  - [ ] Cover tab deep-linking.
  - [ ] Cover failed-data retry.
  - [ ] Cover mutation success and post-mutation refresh.

## Done Definition

- [x] `bun test .` passes from `apps/product-app/src/app`.
- [x] `bun run check-types` passes from `apps/product-app/src/app`.
- [x] `WA_AAS_PRESERVE_PACKAGE_NODE_MODULES=true bun run build` passes without Product contract warnings from `apps/product-app/src/app`.
- [x] `bun run diagnostics -- --standalone --no-toolchain` does not fail from stale paths, missing contract routes, or missing template catalog assumptions.
- [x] Focused Product backend tests pass from `services/chat/chat-gateway`.
- [x] Local App Shell serves `/product` without `500`.
- [ ] Local backend/proxy serves `/backend/product/status` with the expected auth behavior.
- [ ] Authenticated browser smoke proves Product mutation success and UI refresh.
