# Business Logic Review — product-app

## Scope & Coverage

App: `apps/product-app` — a Next.js (React Router, TanStack Query) frontend surface for **product/commerce operations**: catalog + SKU management, inventory ledger (ERP movements/valuation), procure‑to‑pay (purchase orders, goods receipts), demand/supply planning (replenishment runs, ATP, suggestion→PO convert), returns/RMA, seasonal offers, and review moderation. ~198 ts/tsx files.

**Verdict on architecture:** This app is a **thin client over a backend service**. All product domain operations are HTTP calls through `@wa-aas/static-server`'s `fetchBackendData` to a Micronaut backend (`services/product/...`, mounted at `PRODUCT_API_BASE_PATH`). The app does **response validation** (defensive parsing of backend payloads) but **no request‑side business validation** — the backend is authoritative for writes, permissions, and data integrity. The only first‑party server code in the app is a **self‑contained diagnostics tool** (`src/app/diagnostics/*` + two API routes) and an **unused** drizzle DB singleton.

Files read in full or near‑full (high confidence): `src/app/api.ts`, `src/app/contract.ts` (all validators), `src/app/api/diagnostics/run/route.next.ts`, `src/app/api/diagnostics/latest/route.next.ts`, `src/app/diagnostics/{cron,runner,report-store}.ts`, `src/app/diagnostics/checks/env-setup.ts`, `src/app/diagnostics/db-probe.ts`, `src/lib/db/{env,index}.ts`, `src/app/product-list-state.ts`, `src/app/routes.tsx`, `src/app/runtime-env.ts`, `src/app/hooks/{useProductWorkspaceModel,useProductRuntimeMutation,useProductPlanning,useProductPurchaseOrders}.ts`. Verified by grep: permission‑gate usage in pages, query‑key consistency, TODO/mock markers.

Not deeply read (presentational / low logic density): page components under `src/app/pages/*` (rendering), the gated mock surfaces (`standalone-imports/offer-*`, `models/tracking-app-mock-data.ts`), `models/product.ts` (touch‑surface table), `product-route-data-state.ts`.

## Business Logic Map

### Data fetch / mutation layer (`src/app/api.ts`)
All functions delegate to the backend via `fetchBackendData`. Reads parse/assert the response; writes wrap in try/catch and emit `reportProductMutationFailed` on error, then rethrow.

| Operation | Method → backend path | Validation |
| --- | --- | --- |
| `fetchProductOverview` | GET `overview` | `assertProductOverviewResponse` (appId+backendMount header check) |
| `fetchSeasonalOfferDetail(id)` | GET `productSeasonalOfferDetailPath(id)` | none (typed cast only) |
| `fetchProductInventoryMovements(query)` | GET `inventoryMovements?…` | `parseProductInventoryMovementsResponse` |
| `fetchProductInventoryValuation(query)` | GET `inventoryValuation?…` | `parse…ValuationResponse` |
| `submitProductInventoryPosting` | POST `inventoryPostings` | response only |
| `fetchProductPurchaseOrders` / `…Detail(id)` | GET | response only |
| `createProductPurchaseOrder` | POST `purchaseOrders` | response only |
| `submitProductGoodsReceipt(id)` | POST `…/receipts` | response only |
| `fetchProductPlanningRuns` / `fetchProductAtp` | GET | response only |
| `runProductPlanningRun` | POST `planningRuns` | response only |
| `convertProductPlanningSuggestion(id)` | POST `…/convert` | response only |
| `fetchProductReturns` / `createProductReturn` | GET/POST `returns` | response only |
| `transitionProductReturn(id, action)` | POST `productReturnTransitionPath(id, action)` | response only |
| `submitProductRuntimeMutation` | POST `mutation` | `assertProductMutationResponse` (header check) |

### Response validation (`src/app/contract.ts`)
Hand‑written defensive assertions for every read shape (catalog, SKU, fulfillment node, shipment, review, offer, seasonal offer, creative action, inventory transaction/valuation, PO summary/line, planning run/suggestion/ATP, returns). `extractArray` accepts either `{ key: [...] }` envelope or a bare array so the UI degrades to empty/error rather than fabricated data. Only `overview` and `mutation` responses validate `appId === "product"` and `backendMount === PRODUCT_API_BASE_PATH`; the ERP sub‑surfaces intentionally skip the header check (documented).

### State / view‑model logic
- `product-list-state.ts` — pure URL‑param state machine: parse/normalize (`q`, `filter`, `sort`, `page`, `selected`, `etaFrom/To`), filter (all/attention/active/paused/delayed/reviews + ETA range on shipments), sort (name/status/risk/eta), paginate (page size 8). Well‑bounded and well‑tested.
- `useProductWorkspaceModel` — derives summary counts (low inventory `<25` units, delayed shipments, review queue, fulfillment risk) from the overview; uses dev‑only seed data as `placeholderData`.
- `useProductRuntimeMutation` — catalog status toggle (`paused`↔`active`); `canSubmitProductRuntimeMutation` gates UI on `canWrite` (or `canModerateReviews` for review moderation). Invalidates the overview query on success.
- `useProductPlanning` / `useProductPurchaseOrders` / `useProductReturns` — capability‑gated (`permissions.capabilities` includes `PLANNING_RUN`, `PROCUREMENT_WRITE`, etc.), fail‑closed. Mutations invalidate the correct sibling query keys (verified: convert‑suggestion invalidates `["product","purchase-orders"]` which matches `PRODUCT_PURCHASE_ORDERS_QUERY_KEY`).

### Auth / multi‑tenancy
None in the app. No tenant id is read or forwarded; the backend (via the shell session / cookies passed by `fetchBackendData`) owns identity, tenancy, and authorization. Client permission helpers are **advisory UI gates only** and correctly fail closed.

### Diagnostics tool (first‑party server logic)
- `POST /product/api/diagnostics/run` — runs env‑setup/health/research/readiness checks, folds in CLI `toolchainResults`, persists a timestamped JSON+MD report under `.agents/reports/evidence-and-runs/product-diagnostics/`, emits a platform event, returns 500 on any `fail`. Gated by optional `x-cron-secret`.
- `GET /product/api/diagnostics/latest` — returns the most recent report (JSON or `?format=md`). **No auth.**
- `db-probe.ts` — short‑lived Postgres probe (5s connect timeout) used by readiness/schema checks; resolves URL lazily, never throws.

### Integrations
Backend product service (all domain ops); `reportProduct*` platform events (observability); Postgres (diagnostics probe + dead drizzle singleton).

## Findings

### F1 — Diagnostics `run` endpoint fails OPEN when secret unset · MEDIUM
`src/app/diagnostics/cron.ts:41-44` — `isCronRequestAuthorized` returns `true` whenever `PRODUCT_DIAGNOSTICS_CRON_SECRET` is unset. The `POST /run` route (`run/route.next.ts:66`) relies on this. If the app is deployed without that env var set, **any unauthenticated caller** can trigger diagnostics runs: opens Postgres connections (db‑probe), reads the repo filesystem, **writes report files** to `.agents/reports/...`, and emits platform events. Fail‑open on a write/side‑effecting endpoint is the wrong default. Impact: unauthenticated resource/DoS + side effects in a misconfigured deploy. Recommend fail‑closed in production (require the secret when `NODE_ENV==="production"`).

### F2 — Diagnostics `latest` endpoint has no auth (info disclosure) · LOW‑MEDIUM
`src/app/api/diagnostics/latest/route.next.ts:11` — `GET /latest` returns the full persisted report to any caller. The report `detail` includes the DB host (credentials are redacted at `env-setup.ts:24`, good), env‑var presence (`NODE_ENV`, backend origin, alpha‑routes flag), schema‑file layout, and DB latency. Not catastrophic (no secrets), but it leaks internal infra topology if this surface is internet‑reachable. Recommend gating behind the same secret or an internal‑only guard.

### F3 — Non‑constant‑time secret comparison · LOW
`src/app/diagnostics/cron.ts:44` — `headerValue === expected` compares the shared secret with `===` (timing‑variable). Minor; use a constant‑time compare for the cron secret.

### F4 — Dead, side‑effecting DB singleton · LOW
`src/lib/db/index.ts` — exports a drizzle/postgres client created at **module import time** (`createDb()` calls `getDrizzleDatabaseUrl()` and `postgres(url)`). Grep shows **nothing imports it** at runtime; only `drizzle.config.ts` references the sibling `schema.ts`, and `db-probe.ts` explicitly avoids this module *because* its eager URL resolution throws when `DATABASE_URL` is unset. It is guarded by `import "server-only"` so it won't ship to the client, but it is unused code that would open a real connection on any accidental import. Recommend deleting or converting to a lazy factory. (Confidence: high — verified by grep across `src`.)

### F5 — No client‑side request validation on ERP writes · LOW (by‑design, flag only)
`src/app/api.ts` write functions (`createProductPurchaseOrder`, `submitProductGoodsReceipt`, `submitProductInventoryPosting`, `createProductReturn`, planning run) `JSON.stringify(request)` straight through with **no validation** — e.g. an empty `lines: []`, negative `orderedUnits`/`receivedUnits`/`quantityDelta`, or unknown `disposition`/`movementType` are not caught client‑side. This is acceptable for a thin client **iff the backend validates** (it is the authority). Flagged because the app's `contract.ts` validates responses but not requests, so data‑integrity rests entirely on the backend; there is no defense‑in‑depth and no inline UX validation for these forms. Suspected‑safe, not verified against backend.

### F6 — Shared pagination page index across two lists · INFORMATIONAL
`src/app/product-list-state.ts:102-127` — `createProductListViewModel` paginates the `commerce` and `operations` lists with the **same** `state.page`. `paginateItems` clamps each list to its own `pageCount` independently, so there is no out‑of‑range bug, but the two lists cannot be paged independently (page N applies to both). Minor UX coupling, not a correctness defect.

### F7 — Mock/alpha surfaces are correctly gated (verified, no finding) · OK
`routes.tsx:97-107,158-210` + `runtime-env.ts:7-9` — the offer‑creation, offer‑management, and tracking surfaces render **fabricated** data (`standalone-imports/offer-*`, `models/tracking-app-mock-data.ts`, ~990 lines of mock). They are gated by `shouldExposeProductAlphaRoutes()` (true only in non‑production or with `NEXT_PUBLIC_PRODUCT_ENABLE_ALPHA_ROUTES==="true"`); when disabled, direct links `Navigate` to `/product`. Nav gating and route gating share the same flag so they cannot drift. This is the right pattern — mock data is **not** stubbed‑as‑real in production. Noted as verified.

## Gaps & Risks

- **Backend is a single point of trust.** All authorization, tenancy, and write‑side validation live in `services/product`. This review cannot confirm those are correct — the app does its part (fail‑closed UI gates, response validation) but provides no defense‑in‑depth on writes (F5).
- **Diagnostics endpoints are the only real attack surface in‑app.** F1/F2/F3 are all in that tool. None touch product domain data, but F1 is the one worth fixing before any internet‑facing deploy.
- **No TODO/FIXME debt** in the domain logic; the only "stub/mock" markers are the intentionally‑gated alpha surfaces (F7) and the diagnostics "niche stub" classifier (a metric, not a fake).
- Header validation (`appId`/`backendMount`) is inconsistent — enforced on `overview`/`mutation`, deliberately skipped on ERP sub‑surfaces. Documented and defensible (avoids rejecting valid payloads on header mismatch), but means a misrouted ERP response wouldn't be caught by the app.

## Summary

`product-app` is a well‑structured **thin client** over the `services/product` backend: every product/commerce/ERP operation is an HTTP call, the app validates responses defensively (so it degrades to empty/error states instead of fabricating data), and all permission/tenancy authority correctly sits server‑side with UI gates that fail closed. The domain logic that *is* local (URL‑param list state, view‑model derivation, query invalidation) is clean and tested. The only first‑party server code with real risk is the self‑contained **diagnostics tool**, whose `run` endpoint fails **open** when its optional secret is unset and whose `latest` endpoint has no auth at all. There are no manufactured findings — the mock "alpha" surfaces are genuinely gated out of production.

**Top 3 findings:**
1. **F1 (MEDIUM)** — `cron.ts:41-44`: diagnostics `POST /run` fails open (unauthenticated DB probes + filesystem writes + events) when `PRODUCT_DIAGNOSTICS_CRON_SECRET` is unset; should fail closed in production.
2. **F2 (LOW‑MEDIUM)** — `latest/route.next.ts:11`: `GET /latest` returns the full diagnostics report (DB host, env config, schema layout) with no auth — internal info disclosure.
3. **F4 (LOW)** — `src/lib/db/index.ts`: dead drizzle/postgres singleton that opens a connection at import time and is imported by nothing at runtime; delete or make lazy.
