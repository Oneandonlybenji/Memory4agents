# Finance Production Readiness

## Status

The finance app now has a credible read-only MVP path, but it is still not production-ready as a real finance product.

Execution docs:

- Use [PRE_PROD_QA_CHECKLIST.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/finance-pre-prod-qa-checklist.md) for staging and pre-production validation.
- Use [OBSERVABILITY_RUNBOOK.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/finance-observability-runbook.md) for finance alert routing and log review.

Current state:

- The app shell route, proxying, and session gate for `/finance` exist.
- The Vite app is wired for deployment under `/finance/`.
- The frontend MVP routes now read from backend APIs instead of `src/app/data/mock-data.ts`.
- `services/chat-gateway` now exposes `GET /backend/finance/overview`, `GET /backend/finance/accounts`, `GET /backend/finance/cash-flow`, `GET /backend/finance/vendors`, and `PUT /backend/finance/snapshot`.
- The finance app is trimmed to a read-only MVP surface. `employees` and `reports` are not part of the production path.
- Route-level loading and error states exist, non-MVP actions were removed, account masking is in place, and the bundle is split cleanly enough for release.
- The backend now has a finance SQL schema, a JDBC read path, a snapshot upsert path, and a sample JSON payload in `services/chat-gateway/src/test/resources/finance/put-snapshot.sample.json`.
- The biggest remaining blocker is data truth: the app still falls back to seeded backend data until real finance snapshots are loaded into the database on a schedule.
- Release coverage is still thin. There is no end-to-end smoke coverage for `/finance`, and deployment-level alert routing for finance failures still needs to be wired.

## Current Status Snapshot

### Completed

- [x] Scope-lock the finance MVP to read-only routes.
- [x] Hide `employees` and `reports` from the production navigation path.
- [x] Remove write-like and export-like actions from the MVP UI.
- [x] Add backend finance read endpoints in `services/chat-gateway`.
- [x] Replace frontend mock usage on the kept MVP routes with backend API calls.
- [x] Replace hard-coded reporting date behavior with deterministic route behavior.
- [x] Add route-level loading and failure states.
- [x] Add the finance SQL schema and JDBC repository layer.
- [x] Add snapshot ingestion with `PUT /backend/finance/snapshot`.
- [x] Create a reusable sample snapshot payload for manual seeding and local testing.
- [x] Run `bun run check-types:finance`.
- [x] Run `bun run build:finance`.
- [x] Run `bun run build:backend`.

### Remaining

- [ ] Replace seeded backend fallback with real finance snapshot ingestion.
- [ ] Define and enforce the final production finance role model.
- [ ] Add audit logging and failure monitoring.
- [ ] Add end-to-end smoke coverage for `/finance`.
- [ ] Validate deployment and rollback for the finance slice.

## Build Checklist

### Need To Haves

- [ ] Real snapshot data in staging and production.
  The finance UI cannot ship as a trustworthy product while it still depends on seeded fallback data.
- [ ] Seeded fallback disabled outside local/dev testing.
  Staging and production should fail clearly when snapshot ingestion is broken instead of silently showing fake data.
- [x] Production finance role model in code.
  Backend finance access now expects explicit finance permissions instead of generic org/workspace read or update permissions.
- [ ] Production finance role rollout in environments.
  The exact users and roles still need to be assigned and verified in staging and production.
- [x] Ingestion write path locked down in code.
  `PUT /backend/finance/snapshot` should only be callable through the machine-authenticated ingestion path with `FINANCE_INTEGRATIONS_ENABLED=true`, `FINANCE_INGESTION_WRITE_ENABLED=true`, and a managed `FINANCE_INGESTION_TOKEN`.
- [x] Integration status visible in test environments.
  Keep `GET /backend/finance/status` and the finance testing banner enabled in staging so testers can tell whether they are on `integrated`, `seeded`, or `unavailable`.
- [ ] Snapshot freshness and failure monitoring.
  Freshness detection now exists in code and the UI banner via `FINANCE_MAX_SNAPSHOT_AGE_DAYS`, but deployment-level alert routing still needs to be wired for stale snapshots, backend 5xx, and frontend route failures.
- [x] Audit-style finance logging in code.
  At minimum, log snapshot writes with org/workspace scope, source system, counts, and failure reasons.
- [x] Finance-specific frontend failure and runtime alert events in code.
  The finance app now emits `finance.route.load_failed`, `finance.runtime.snapshot_stale`, and `finance.runtime.snapshot_unavailable` through the shared platform-events pipeline.
- [x] Finance-specific backend ingestion and runtime health events in code.
  The backend now publishes `finance.ingestion.*` and `finance.snapshot.*` events to the shared finance platform-events topic alongside the finance logs.
- [ ] End-to-end smoke coverage for `/finance`.
  One deployed smoke path should verify auth, route load, and at least one known snapshot-backed value.
- [x] Backend and finance-logic test coverage for integration mode.
  Cover disabled-ingestion behavior, strict no-fallback mode, authorized snapshot writes, and read-after-write behavior.
- [x] Controlled rollout config support in code and docs.
  The deployment environment needs the full finance env set:
  `FINANCE_INTEGRATIONS_ENABLED`, `FINANCE_INGESTION_WRITE_ENABLED`, `FINANCE_SEEDED_FALLBACK_ENABLED`, `FINANCE_TESTING_BANNER_ENABLED`, `FINANCE_MAX_SNAPSHOT_AGE_DAYS`, `FINANCE_INGESTION_TOKEN`.
- [x] Cutover and rollback checklist.
  The launch and rollback checklist is now captured below; the remaining work is to execute it in staging and production.

### Nice To Haves

- [x] Stricter finance-specific permissions.
  The backend now uses explicit `finance:view` and `finance:ingest` permissions instead of relying on broad org/workspace permissions.
- [x] Frontend stale-data treatment.
  The finance shell now shows freshness metadata, stale snapshot warnings, and a clearer `unavailable` state when integrations are enabled but the current org has no snapshot yet.
- [ ] Integration source adapters per system.
  Add source-specific adapters for the real upstream systems once the vendor is chosen, rather than relying only on the normalized raw-export boundary.
- [ ] Snapshot validation report.
  Emit a human-readable validation summary during ingestion so bad fields are easier to debug before they hit the database.
- [ ] Admin/operator runbook.
  Add a short internal doc covering env setup, ingestion commands, status checks, and rollback steps.
- [ ] Stronger frontend test coverage.
  Add route tests for the integration banner, seeded-fallback banner, and `unavailable` mode rendering.
- [ ] Snapshot lineage in the UI.
  Surface source system and snapshot date more prominently for finance users if operational trust becomes a support issue.
- [ ] Expanded observability.
  Dashboard metrics for snapshot cadence, ingestion latency, and finance route success rate.
- [ ] Workspace-scoped finance if the business model needs it.
  The schema supports workspace snapshots, but this should only be expanded if workspace-level finance is a real product requirement.
- [ ] Future product surfaces.
  Reports, approvals, exports, and employee/expense workflows stay out of scope until they have real backend workflows and audit controls.

## Definition Of Ready

Consider a finance route production-ready only when all of the following are true:

- It reads from real backend APIs, not local mock modules.
- Any approval, export, create, or edit action is backed by a real server-side workflow.
- Access control is enforced server-side and reflected in the UI.
- Numbers, dates, currencies, and statuses are deterministic and auditable.
- Loading, empty, and failure states are handled.
- Release-critical tests and smoke checks exist for the route.

## Cross-Cutting Checklist

### Platform

- [ ] Define the production data contract for finance APIs in `services/chat-gateway`.
- [ ] Replace direct imports from `src/app/data/mock-data.ts` with typed API hooks.
- [ ] Add environment-driven frontend config for any finance-specific API or feature flags.
- [ ] Add route-level error handling and a visible failure state for backend outages.
- [ ] Add route-level lazy loading to reduce the eager finance bundle.
- [ ] Confirm the production hosting contract for `/finance`, `/finance-upstream`, and `/backend`.

### Security And Controls

- [ ] Define finance roles and permissions for viewers, approvers, controllers, and admins.
- [ ] Enforce finance authorization server-side; the current shell session check is not enough.
- [ ] Hide unauthorized finance routes and actions in the sidebar, command palette, and page actions.
- [ ] Add audit logging for approval decisions, exports, policy changes, and vendor changes.
- [ ] Review whether sensitive account, employee, and vendor data needs masking or scoped exposure.

### Data Integrity

- [ ] Remove generated sample values from `mock-data.ts`; current `Math.random()` usage makes data nondeterministic.
- [ ] Replace the hard-coded March 8, 2026 date logic in `date-range-context.tsx` with real current-time or backend-driven ranges.
- [ ] Define source-of-truth systems for bank balances, transactions, budgets, vendors, expenses, and reports.
- [ ] Define reconciliation rules for stale or delayed upstream finance data.
- [ ] Confirm currency conversion, timezone, and reporting-period rules before exposing totals.

### Quality

- [ ] Add tests for finance route rendering, API load states, and permission gating.
- [ ] Add smoke coverage for the deployed `/finance` path behind the app shell.
- [ ] Add tests for export/report flows once they are real.
- [ ] Add monitoring and error reporting for frontend failures and failed finance API calls.
- [ ] Add product sign-off on which surfaces are MVP, read-only, or internal-only.

## Cutover And Rollback Checklist

### Staging Cutover

- [ ] Set `FINANCE_INTEGRATIONS_ENABLED=true`.
- [ ] Set `FINANCE_INGESTION_WRITE_ENABLED=true`.
- [ ] Set `FINANCE_SEEDED_FALLBACK_ENABLED=false`.
- [ ] Set `FINANCE_TESTING_BANNER_ENABLED=true`.
- [ ] Set `FINANCE_MAX_SNAPSHOT_AGE_DAYS` to the agreed freshness SLA.
- [ ] Set and rotate `FINANCE_INGESTION_TOKEN` through the deployment secret store.
- [ ] Apply database migrations, including `V27__create_finance_schema.sql`.
- [ ] Load one real finance snapshot through `PUT /backend/finance/snapshot`.
- [ ] Verify `GET /backend/finance/status` reports `activeMode=integrated`, `snapshotAvailable=true`, and `snapshotStale=false`.
- [ ] Open `/finance` and confirm the dashboard renders integrated values for one known org.
- [ ] Validate one or two known numbers with the finance owner.

### Production Cutover

- [ ] Repeat the staging env settings in production, keeping seeded fallback off.
- [ ] Load the first production snapshot before exposing the finance route broadly.
- [ ] Verify `/backend/finance/status` and `/finance` for the launch org immediately after ingestion.
- [ ] Confirm snapshot age stays within the configured SLA after the next scheduled load.
- [ ] Capture the final finance-owner sign-off on rendered values.

### Rollback

- [ ] If finance data is wrong or stale, remove finance route exposure before re-enabling seeded fallback.
- [ ] Disable `FINANCE_INTEGRATIONS_ENABLED` or remove finance navigation exposure while investigating.
- [ ] Revoke and rotate `FINANCE_INGESTION_TOKEN` if the failure path involved ingestion auth.
- [ ] Keep the database snapshot rows for debugging unless there is a clear data-retention reason to delete them.
- [ ] Re-run the staging verification flow before attempting a second production cutover.

## Prioritized MVP Plan

Recommended MVP: ship finance as a read-only authenticated reporting surface first. Do not ship editable workflows, approvals, exports, or generated reports in the first production slice unless they are backed by real APIs and audit controls.

## Finish-Out Plan

This is the shortest path from the current MVP to a production launch. The sequencing matters. Do not start on reports, approvals, or employee workflows until the steps below are done.

### Step 1: Make The Data Plane Real

Goal: stop serving seeded fallback data in any environment that matters.

- Build one ingestion job or script that sends real snapshot payloads to `PUT /backend/finance/snapshot`.
- Choose the source of truth for each section:
  `overviewSummary`, `accounts`, `recentTransactions`, `cashFlowPeriods`, `departmentBudgets`, `vendors`, `vendorDetails`.
- Define snapshot cadence:
  recommended default is daily full snapshot plus ad hoc manual backfill support.
- Decide snapshot scope:
  org-level only first, or org-level plus workspace-level if the business model actually needs workspace finance separation.
- Add validation at the ingestion edge so bad source data fails before it is written.
- Stand up a staging data flow first, then production.

Exit criteria:

- Staging finance routes render entirely from database snapshots.
- No seeded fallback data is used in staging.
- A bad payload fails clearly and does not partially corrupt a snapshot.

### Step 2: Lock Down Authorization

Goal: align the backend and frontend with one explicit production permission model.

- Define the MVP production role, likely `finance_viewer`, and map it to the existing session permission model.
- Decide who can call `PUT /backend/finance/snapshot`. This should usually be a backend job identity or tightly scoped admin path, not a normal user path.
- Tighten server-side access checks for finance reads and writes so they are based on intentional finance permissions rather than broad org access alone.
- Verify the shell, route visibility, and backend access all agree on the same rules.

Exit criteria:

- Unauthorized users cannot hit finance APIs successfully.
- Authorized viewers can load all kept MVP routes.
- Snapshot writes are limited to an intentional actor.

### Step 3: Add Audit And Monitoring

Goal: make the system supportable once it is live.

- Add audit events for snapshot ingestion success/failure and any finance-sensitive access if required by product or customers.
- Add structured logs around snapshot replacement counts, organization/workspace scope, and source system.
- Add monitoring and alerting for:
  failed snapshot ingestion, no fresh snapshot within SLA, finance API 5xx rate, and frontend route failures.
- Add freshness metadata to the UI if users need to know how old the current snapshot is.

Exit criteria:

- An ingestion failure is visible without manual log digging.
- An on-call engineer can tell whether finance data is stale, missing, or malformed.

### Step 4: Add Release-Critical Tests

Goal: prove the finance slice works end to end.

- Add backend tests that cover:
  snapshot write authorization, replacement semantics, invalid enum/date rejection, and read-after-write behavior.
- Add frontend smoke coverage for:
  dashboard load, accounts load, cash-flow load, vendors load, and controlled backend failure rendering.
- Add one app-shell level smoke test for `/finance` behind the real route/proxy path.
- Add one seeded staging verification flow:
  load snapshot, open `/finance`, verify one or two known values render.

Exit criteria:

- A broken finance deployment is caught by automation before release.
- The `/finance` path is verified through the same shell path users hit.

### Step 5: Ship With A Controlled Cutover

Goal: launch without ambiguity.

- Decide the launch environment order:
  local -> staging -> production.
- Prepare a production cutover checklist:
  run migration, load first real snapshot, verify freshness, run finance smoke test, verify auth, verify dashboard values with finance owner.
- Keep seeded fallback disabled or visibly blocked in staging and production so bad cutovers cannot look successful.
- Define rollback:
  revert frontend exposure, keep APIs up, and restore prior deployment if finance verification fails.

Exit criteria:

- Production has a successful first snapshot load.
- Finance owner signs off on rendered values.
- `/finance` is usable without seeded fallback.

## Recommended Order Of Work This Week

1. Build the ingestion caller for `PUT /backend/finance/snapshot`.
2. Load a staging snapshot and remove dependence on seeded fallback in staging.
3. Tighten finance auth for read and write paths.
4. Add logging, freshness checks, and failure monitoring.
5. Add end-to-end smoke coverage through the app shell.
6. Run final verification with `bun run check-types:finance`, `bun run build:finance`, and `bun run build:backend`.

### Phase 0: Scope Lock

Goal: reduce the MVP to the smallest credible finance surface.

- [ ] Ship only routes that can be backed by real read APIs.
- [ ] Default recommendation: keep `/finance/`, `/finance/accounts`, `/finance/cashflow`, and `/finance/vendors` only if they are read-only and backend-backed.
- [ ] Hide `/finance/employees` and `/finance/reports` from production nav unless real approval, policy, and reporting systems exist.
- [ ] Remove or disable UI actions that imply write behavior: export, add vendor, download PDF, approval actions, and bulk actions.
- [ ] Define one finance user role for MVP, such as `finance_viewer`, before expanding permissions.

### Phase 1: Backend Contract

Goal: make the app truthful before making it rich.

- [ ] Create finance API endpoints in `services/chat-gateway` for dashboard metrics, accounts, cash-flow periods, and vendors.
- [ ] Define stable response shapes for totals, dates, currencies, statuses, and pagination.
- [ ] Decide source systems and freshness expectations for each dataset.
- [ ] Add server-side authorization checks for all finance endpoints.
- [ ] Add minimal audit logging for finance data access if required by the product or customers.

Exit criteria:

- `/backend` exposes the minimum read endpoints needed for the kept MVP routes.
- Finance responses are deterministic and do not depend on frontend-generated sample values.

### Phase 2: Frontend Data Migration

Goal: replace mock-driven rendering with real API-backed rendering.

- [ ] Replace imports from `src/app/data/mock-data.ts` on the kept MVP routes with typed API hooks.
- [ ] Replace the hard-coded date logic in `date-range-context.tsx` with real current-date or backend-defined reporting windows.
- [ ] Add loading, empty, error, and stale-data states on each kept route.
- [ ] Remove any “live” or “forecast” labels that are not supported by backend semantics.
- [ ] Keep charts and tables only where the backend provides trustworthy numbers.

Exit criteria:

- The kept MVP routes render without `mock-data.ts`.
- A backend outage produces a controlled error state instead of broken UI.

### Phase 3: Production Hardening

Goal: make the MVP safe to expose.

- [ ] Hide non-MVP routes and unauthorized actions in nav, page chrome, and command palette.
- [ ] Add masking rules for account identifiers and any sensitive employee or vendor fields.
- [ ] Add route-level error boundaries or equivalent failure handling.
- [ ] Add monitoring and error reporting for finance frontend and API failures.
- [ ] Verify bundle size and add route-level lazy loading if the finance app remains heavy.

Exit criteria:

- The finance MVP is clearly read-only, authorized, and operationally observable.

### Phase 4: Release Verification

Goal: prove the shipped slice works end to end.

- [ ] Add release-critical tests for auth/session, finance API loading, and kept route rendering.
- [ ] Add a deployed smoke test for `/finance` through the app shell.
- [ ] Run `bun run check-types:finance`.
- [ ] Run `bun run build:finance`.
- [ ] Verify anonymous users and expired sessions are redirected correctly.
- [ ] Verify `/finance` works behind the shell rewrite and `/backend` proxying model.
- [ ] Verify deployment with `scripts/deploy/deploy-all.sh --finance-app`.

Exit criteria:

- The deployed finance MVP can be loaded, authenticated, and navigated without mock data or broken actions.

## Recommended Route Decisions For MVP

### Keep For MVP Only If Backend-Backed

#### `/finance/`

- Keep as the primary read-only dashboard.
- Cut any savings, “live”, or alert modules that cannot be sourced from real systems.

#### `/finance/accounts`

- Keep only as a read-only list/detail surface.
- Cut export and bulk actions in MVP unless they are real and authorized.

#### `/finance/cashflow`

- Keep only if actuals come from a real reporting source.
- Remove forecast display unless ownership and methodology are already defined.

#### `/finance/vendors`

- Keep only as read-only vendor spend visibility.
- Cut add/edit/export actions until procurement workflows exist.

### Defer From MVP

#### `/finance/employees`

- Defer unless there is a real expense and approval backend.
- Current route implies operational approval workflows that should not be faked in production.

#### `/finance/reports`

- Defer unless report generation, download, integrations, and efficiency metrics are real.
- Current route reads like a product surface, not a placeholder, so mock-backed behavior is high risk.

## Route Checklist

### `/finance/`

Status: partial

- [ ] Replace mock KPI, alert, transaction, savings, and trend data with backend-backed metrics.
- [ ] Remove any “live” indicators unless the data is actually near-real-time.
- [ ] Ensure the dashboard does not imply false liquidity, burn, or FX numbers.

### `/finance/accounts`

Status: not ready

- [ ] Replace mock bank accounts and transactions with real account and ledger data.
- [ ] Back filters, sorting, pagination, and detail panels with real query parameters or API responses.
- [ ] Implement or remove CSV export and bulk actions until they are real.
- [ ] Add masking and permission rules for account numbers and balances.

### `/finance/cashflow`

Status: not ready

- [ ] Replace hard-coded actuals and forecasts with real reporting data.
- [ ] Define forecast ownership and methodology before showing future cash positions.
- [ ] Validate budget-vs-actual numbers against a real budgeting source.
- [ ] Add empty and stale-data handling for incomplete accounting periods.

### `/finance/vendors`

Status: partial

- [ ] Replace mock vendor, contract, license, invoice, and savings-opportunity data with backend data.
- [ ] Implement or remove “Add Vendor” and export actions until they persist.
- [ ] Define whether savings insights are advisory only or tied to real procurement workflows.
- [ ] Add auditability for vendor status changes and contract review actions.

### `/finance/employees`

Status: not ready

- [ ] Replace mock employees, approval queue, and spend policy data with real systems of record.
- [ ] Implement real approval actions, status transitions, and policy enforcement.
- [ ] Add server-side permission checks for approvers and finance reviewers.
- [ ] Confirm whether this route is an expense-management surface or a read-only finance summary.

### `/finance/reports`

Status: not ready

- [ ] Replace mock executive summary, integrations, templates, and efficiency metrics with real sources.
- [ ] Implement or remove PDF/report download actions until they generate real reports.
- [ ] Define who can access operational efficiency and integration-health reporting.
- [ ] Add report freshness metadata so users can trust the reporting window.

## Release Checklist

- [ ] Decide the production MVP for finance. Recommended default: read-only dashboard plus any route backed by real APIs.
- [ ] Hide any finance route that remains mock-backed or local-state-only.
- [ ] Run `bun run check-types:finance`.
- [ ] Run `bun run build:finance`.
- [ ] Verify the finance app loads through the app shell at `/finance`.
- [ ] Verify session enforcement for anonymous and expired-session users.
- [ ] Verify finance API failures render a controlled UI instead of broken charts or blank tables.
- [ ] Verify deployment with `scripts/deploy/deploy-all.sh --finance-app` once the route is actually production-ready.
