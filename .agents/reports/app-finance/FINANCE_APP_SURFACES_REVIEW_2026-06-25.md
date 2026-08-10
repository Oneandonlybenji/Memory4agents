# Finance App Surfaces Review - 2026-06-25

## Scope

Reviewed the Finance app surfaces in this checkout across the browser route contract, frontend API client and hooks, App Shell backend endpoints, finance schema/data ownership, shell/public routing, and focused test coverage.

This is a source-and-test review. I did not run the live Playwright/browser smoke or verify a deployed `leadcaravan.com/finance` session in this pass.

## Current Verdict

Finance is a real App Shell-backed workspace with a narrow GA surface and a much larger preview surface.

The strongest production-backed surface is the snapshot read lane: `/finance/`, `/finance/accounts`, `/finance/cashflow`, `/finance/log`, and `/finance/vendors` consume App Shell finance endpoints backed by `finance_reporting_snapshots` and related tables, with runtime status at `/backend/finance/status`.

Approvals and reports are exposed as GA-ready web routes, but their backend API route contracts still classify the employee/report read and write endpoints as preview. That promotion-state mismatch is the main contract issue to resolve before treating the whole visible Finance workspace as fully GA.

Personal taxes and card management have meaningful backend wiring, persistence, and permission tests, but both remain preview surfaces. The migrated sandbox-finance routes and market analyzer tools remain transition/preview routes; several still carry local mock/static state and should not be treated as production finance workflows.

## Surface Inventory

| Area | Current state | Evidence |
| --- | --- | --- |
| Public/shell route | `/finance` and `/finance/*` route directly to App Shell for `leadcaravan.com`; auth pages route through fallback but post-auth app routes do not. | `launch/cloudflared/leadcaravan-legacy.yml` |
| Module catalog | Finance is active but still transitional and excluded from optimized default build/start; use `profile:finance` or `profile:all-apps`. | `launch/module-catalog.yml` |
| Web route contract | 32 canonical finance routes: 7 ready, 24 preview, 1 hidden. Legacy aliases redirect to canonical paths. | `libraries/contracts/finance/src/routes.ts`, `apps/finance-app/src/app/routes.ts` |
| Ready web routes | `/finance/`, `/finance/accounts`, `/finance/cashflow`, `/finance/log`, `/finance/approvals`, `/finance/reports`, `/finance/vendors`. | `libraries/contracts/finance/src/routes.ts` |
| Preview web routes | Live dashboard aliases, accounting/planning/migrated sandbox finance routes, personal taxes, card management, board routes, and finance tools. Preview access requires local/dev/lab or `financePreviewRoutes=staged`/cookie. | `apps/finance-app/src/app/route-visibility.ts` |
| Hidden route | `/finance/invoice-customizer` is hidden and seeded/deferred. | `libraries/contracts/finance/src/routes.ts` |
| Frontend data client | Frontend reads and mutations use `@wa-aas/finance-contracts` API schema types and shared endpoint constants. | `apps/finance-app/src/features/finance/api.ts`, `apps/finance-app/src/features/finance/hooks` |
| Backend API | App Shell owns `/backend/finance/*` controller routes for snapshot reads, accounting/planning previews, expenses/approvals, reports, taxes, cards, card webhooks, authorization decisions, status, and snapshot ingestion. | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceController.kt` |
| Runtime/data authority | Backend service migrations/endpoints are authoritative; Finance app schema packs are transition mirrors. | `apps/app-shell-app/contracts/finance/data-ownership.json` |
| Schema substrate | Finance schema pack includes snapshot, vendor, workflow, personal tax, card, accounting, close, reconciliation, intercompany, statements, budget, and forecast tables. | `apps/finance-app/db/postgres-schema/schema-catalog.md`, `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance` |
| Observability | Finance has route-load, snapshot stale/unavailable, and ingestion-failed signals in platform tracking/observability. | `libraries/contracts/finance/src/api-contract.ts`, `services/App-Shell/platform/observability/full-ga-observability.ts` |

## Findings

### 1. Web GA and API GA do not line up for approvals/reports

`/finance/approvals` and `/finance/reports` are marked `ready` in the web route readiness contract. The API contract still keeps `employees`, `reports`, `createExpense`, `reviewExpense`, `createReportExport`, and `downloadReportExport` in `FINANCE_PREVIEW_API_ROUTE_CONTRACTS`; `FINANCE_PRODUCTION_API_ROUTE_CONTRACTS` only includes overview, accounts, cash-flow, vendors, status, and snapshot ingestion.

Impact: launchpad users may see approvals/reports as production Finance surfaces while backend/API governance still treats them as preview. Resolve by either promoting the corresponding API contracts after final proof or downgrading the web readiness state.

### 2. Snapshot reads are the cleanest production lane

The GA read endpoints are session-required and map to App Shell service methods. The read repository resolves latest finance snapshots, accounts, transactions, balances, cash-flow periods, vendors, and vendor detail tables. Runtime status reports integration mode, snapshot availability, staleness, lineage, and seeded fallback state.

Impact: this lane is ready to use as the Finance production baseline, but only with live proof that a non-stale snapshot exists for the active org/workspace.

### 3. Seed/lab fallback is intentionally available, but it is not production proof

The frontend can use lab/development seed data, and the backend can fall back to seeded data when configured. The route contract says production route fallback is disabled. Live smoke expects no "Lab data" or "Seeded fallback" text and requires `/backend/finance/status` to report `activeMode: integrated`, `snapshotAvailable: true`, and `snapshotStale: false`.

Impact: screenshots or browser passes using lab/dev seed data should not close live-readiness rows.

### 4. Personal taxes is real but preview-scoped

Personal taxes has a route, shared contract types, client mutations, service methods, permission gates, tax repository persistence, no-store responses, upload-intent integration, audit events, and tests. It is still explicitly preview-gated and export-only until compliance/provider decisions are approved.

Impact: keep `/finance/taxes` behind preview access and do not present it as a filed-tax workflow.

### 5. Card management is backend-backed but still preview

Card management uses backend card APIs instead of local mock-only card state. Tests assert no full PAN leakage, masked card displays, card-admin-only write commands, lifecycle/audit evidence, provider-neutral webhook/authorization behavior, and persisted card repository use when integrations are enabled.

Impact: strong preview substrate exists, but promotion still needs provider sandbox webhook proof, persisted row counts in the target environment, RBAC/audit evidence, and browser no-PAN proof.

### 6. Migrated sandbox-finance pages are mixed maturity

Some migrated surfaces are backend-backed or share accounting/planning APIs, while others still carry local mock/static state, especially AR/AP/invoices/payment processor/statement-style pages and finance tools. They are correctly preview-gated or hidden by route readiness.

Impact: treat these as parity/transition routes, not production finance workflows.

### 7. Data ownership is well-defined but the worktree already contains schema-pack drift

The finance data-ownership contract says runtime behavior belongs to App Shell service migrations/endpoints, while Finance app schema packs are mirrors. The current worktree had pre-existing modified finance schema-pack files before this report was added.

Impact: do not use the mirrored schema-pack diff alone as runtime proof. Reconcile or regenerate mirrors only from the backend migration authority.

## Proof Run

Passed:

```bash
bun test apps/finance-app/src/app/route-contract.test.ts apps/finance-app/src/app/finance-write-surfaces.test.ts apps/finance-app/src/app/finance-card-management.test.ts apps/finance-app/src/app/finance-api-contract.test.ts
```

Result: 22 pass, 0 fail.

Passed:

```bash
cd services/chat/chat-gateway
./gradlew :app-shell:test --tests chat.gateway.finance.FinanceServiceTest --tests chat.gateway.finance.FinanceControllerTest --tests chat.gateway.finance.JdbcFinanceReadRepositoryTest --tests chat.gateway.finance.JdbcFinanceWriteRepositoryTest --tests chat.gateway.finance.JdbcFinanceTaxRepositoryTest --tests chat.gateway.finance.JdbcFinanceCardRepositoryTest --tests chat.gateway.finance.FinancePersonalTaxSchemaTest --console=plain
```

Result: build successful.

Not run:

```bash
bun run test:e2e:finance
bun run test:e2e:finance:live
```

Reason: this review did not start the local app/browser stack or provide live Finance E2E credentials. The live suite is the right next proof for route rendering and integrated snapshot status.

## Recommended Finish Order

1. Resolve the approvals/reports promotion mismatch: either promote the matching API contracts with proof or return those web routes to preview.
2. Run live Finance smoke against a real session and record `/backend/finance/status` with integrated, non-stale snapshot data.
3. Run card-management live proof with row counts, provider webhook evidence, RBAC/audit rows, and no-PAN browser artifact checks.
4. Keep `/finance/taxes` preview-only until the compliance/provider and document-retention decisions are explicit.
5. Audit the migrated sandbox-finance pages one by one and either connect them to App Shell finance APIs or leave them preview/hidden with seeded labels.
6. Reconcile finance schema-pack mirror drift against backend migrations before using schema packs as proof artifacts.
