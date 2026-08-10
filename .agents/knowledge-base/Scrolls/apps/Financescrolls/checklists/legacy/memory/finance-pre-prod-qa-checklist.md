# Finance Pre-Prod QA Checklist

Use this checklist for staging or any pre-production environment before exposing `/finance` to real users.

Scope:

- Finance MVP only: dashboard, bank accounts, cash flow, vendors
- Backend runtime status, snapshot ingestion, auth, and failure handling
- Read-only finance surface only

Environment under test:

- [ ] Environment name recorded: `____________`
- [ ] Test date recorded: `____________`
- [ ] QA owner recorded: `____________`
- [ ] Finance owner recorded: `____________`
- [ ] Launch decision recorded at end of run

## 1. Environment Setup

- [ ] `FINANCE_INTEGRATIONS_ENABLED=true`
- [ ] `FINANCE_INGESTION_WRITE_ENABLED=true`
- [ ] `FINANCE_SEEDED_FALLBACK_ENABLED=false`
- [ ] `FINANCE_TESTING_BANNER_ENABLED=true`
- [ ] `FINANCE_MAX_SNAPSHOT_AGE_DAYS` is set to the agreed SLA
- [ ] `FINANCE_INGESTION_TOKEN` is present in the deployment secret store
- [ ] Finance database migrations are applied, including `V27__create_finance_schema.sql`
- [ ] The finance frontend is reachable through the real app-shell path at `/finance`
- [ ] The backend is reachable through the real proxy path at `/backend/finance/*`

Notes:

- `FINANCE_SEEDED_FALLBACK_ENABLED` should stay off in pre-prod. If ingestion is broken, QA should see a clear failure, not fake seeded data.

## 2. Snapshot Load

- [ ] A real snapshot payload has been loaded through `PUT /backend/finance/snapshot`
- [ ] The ingested payload organization matches the org under test
- [ ] The payload source system is recorded: `____________`
- [ ] The payload `asOfDate` is recorded: `____________`
- [ ] The finance owner has identified 3 to 5 known values to validate in the UI

Suggested values to pre-select:

- [ ] Total liquidity
- [ ] Operating cash flow
- [ ] One known account balance
- [ ] One known cash-flow period net value
- [ ] One known vendor monthly spend

## 3. Runtime Status Checks

Check `GET /backend/finance/status` for the test org/session.

- [ ] Response returns `integrationsEnabled=true`
- [ ] Response returns `ingestionEnabled=true`
- [ ] Response returns `seededFallbackEnabled=false`
- [ ] Response returns `snapshotAvailable=true`
- [ ] Response returns `activeMode=integrated`
- [ ] Response returns `snapshotStale=false`
- [ ] `snapshotAsOfDate` matches the loaded snapshot
- [ ] `snapshotDataSource` matches the expected source
- [ ] `snapshotAgeDays` is within the configured SLA

Failure criteria:

- [ ] QA run is blocked if `activeMode=seeded`
- [ ] QA run is blocked if `activeMode=unavailable`
- [ ] QA run is blocked if `snapshotStale=true` unless there is explicit finance-owner approval

## 4. Auth And Access

Test with at least two accounts.

### Authorized Finance Viewer

- [ ] Authorized finance viewer can load `/finance`
- [ ] Authorized finance viewer can load dashboard
- [ ] Authorized finance viewer can load bank accounts
- [ ] Authorized finance viewer can load cash flow
- [ ] Authorized finance viewer can load vendors
- [ ] Authorized finance viewer does not see `employees`
- [ ] Authorized finance viewer does not see `reports`

### Unauthorized User

- [ ] Unauthorized user cannot successfully load finance API data
- [ ] Unauthorized user does not see finance routes in the expected production navigation path
- [ ] Unauthorized user does not have access to snapshot ingestion

### Ingestion Actor

- [ ] Snapshot ingestion works with the machine-authenticated token path
- [ ] Normal user session is not being used as the primary ingestion path
- [ ] Ingestion token rotation owner is known: `____________`

## 5. Route QA

### Dashboard

- [ ] Dashboard route loads without console-visible failure
- [ ] Totals render from the current snapshot
- [ ] The finance owner validated dashboard totals against the source snapshot
- [ ] Alerts render without malformed timestamps or statuses
- [ ] The testing banner is visible and reflects integrated mode

### Bank Accounts

- [ ] Bank accounts route loads
- [ ] Account balances match the expected snapshot sample
- [ ] Account numbers remain masked
- [ ] Account statuses render correctly
- [ ] Recent transactions render with the expected direction and currency

### Cash Flow

- [ ] Cash flow route loads
- [ ] Actual periods render
- [ ] Forecast periods render
- [ ] Current net value matches the expected snapshot sample
- [ ] Department budgets render without empty or malformed labels

### Vendors

- [ ] Vendors route loads
- [ ] Vendor list matches the expected snapshot sample
- [ ] Vendor monthly spend values match the expected sample
- [ ] Vendor detail panel opens successfully
- [ ] Contract dates, invoices, contacts, and spend history render for a known vendor
- [ ] No add/edit/export actions appear in the MVP surface

## 6. UI State And Banner QA

- [ ] Integration testing banner is shown in pre-prod
- [ ] Banner snapshot date matches the runtime status endpoint
- [ ] Banner source system matches the runtime status endpoint when present
- [ ] No seeded fallback messaging appears during a healthy integrated run
- [ ] Empty states look intentional and readable
- [ ] Route error states render clearly when a finance API call fails

## 7. Failure Mode QA

Run only if safe in the test environment.

### Missing Snapshot

- [ ] With no snapshot available and seeded fallback disabled, `/finance` fails clearly
- [ ] Runtime status switches away from healthy integrated mode
- [ ] QA confirmed that the app does not silently show seeded data

### Stale Snapshot

- [ ] With a snapshot older than `FINANCE_MAX_SNAPSHOT_AGE_DAYS`, the runtime status reports `snapshotStale=true`
- [ ] The finance shell shows the stale snapshot warning
- [ ] The stale warning includes the snapshot date or age

### Backend Failure

- [ ] A finance API failure produces a visible route-level error state
- [ ] The failure is diagnosable in backend logs
- [ ] The app shell remains navigable even if a single route fails

## 8. Data Quality Spot Check

Perform a short finance-owner validation against the source system or approved snapshot extract.

- [ ] Dashboard total liquidity matches source
- [ ] Dashboard operating cash flow matches source
- [ ] One account balance matches source
- [ ] One recent transaction matches source
- [ ] One cash-flow period matches source
- [ ] One vendor monthly spend value matches source
- [ ] Currency and sign conventions are correct
- [ ] Dates use the expected reporting period

## 9. Logging And Observability

- [ ] Review [OBSERVABILITY_RUNBOOK.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/finance-observability-runbook.md) before the pre-prod run
- [ ] Successful snapshot ingestion is visible in backend logs
- [ ] Successful snapshot ingestion is also visible on the finance platform-event topic as `finance.snapshot.upserted`
- [ ] Denied finance access is visible in backend logs
- [ ] Missing or stale snapshot conditions are diagnosable from runtime status and logs
- [ ] Failed or rejected ingestion attempts are visible on the finance platform-event topic as `finance.ingestion.*`
- [ ] The team knows where backend finance logs are reviewed in pre-prod
- [ ] The team knows where frontend error signals are reviewed in pre-prod
- [ ] `finance.route.load_failed` events are visible for a forced finance route failure
- [ ] `finance.runtime.snapshot_stale` or `finance.runtime.snapshot_unavailable` events are visible when those conditions are reproduced safely
- [ ] `finance.snapshot.stale`, `finance.snapshot.unavailable`, and `finance.snapshot.recovered` backend events are visible when those transitions are reproduced safely

## 10. Release Decision

### Must Pass Before Go-Live

- [ ] Real integrated snapshot loaded
- [ ] Seeded fallback disabled
- [ ] Authorized user flow passes
- [ ] Unauthorized user flow passes
- [ ] All 4 MVP routes pass
- [ ] Snapshot is not stale
- [ ] Finance owner validated the agreed sample values
- [ ] No blocker defects remain open

### Outcome

- [ ] Go
- [ ] No-go

Blocking issues:

- [ ] None
- [ ] Recorded below

Issue log:

1. `____________________________________________________________`
2. `____________________________________________________________`
3. `____________________________________________________________`

Approvals:

- [ ] QA owner sign-off: `____________`
- [ ] Finance owner sign-off: `____________`
- [ ] Engineering owner sign-off: `____________`
