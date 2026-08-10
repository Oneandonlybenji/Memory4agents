# Finance Readiness Backlog

Completion checklist: [../../FINANCE_DATA_READINESS_CHECKLIST.md](../../FINANCE_DATA_READINESS_CHECKLIST.md).

This document captures the concrete work required to bring the finance app up to production speed based on the current repo state.

## Wave 2 Status

- Finance API contract groups now explicitly cover GA reads, preview workflow writes, snapshot ingestion, and embedded alert ownership in `@wa-aas/finance-contracts`.
- Finance runtime links now preserve `dataSource=backend`, and the ready finance routes resolve to the backend-backed dashboard, accounts, cash-flow, log, and vendor pages.
- Source-level contract tests pin ingestion auth headers, ingestion failure telemetry, Temporal retry routing, and `finance_alerts` read/write ownership.
- The production ingestion, stale snapshot, alert, and rollback process is documented in `apps/finance-app/scrolls/runbooks/INGESTION_RUNBOOK.md`.
- Real upstream source credentials, scheduled source ownership, and deployed staging smoke validation remain external rollout blockers.

## P0

1. `API`: lock the production finance contract to `GET /overview`, `GET /accounts`, `GET /cash-flow`, `GET /vendors`, `GET /status`, and `PUT /snapshot`.
2. `API`: remove or explicitly mark `employees`, `approvals`, `reports`, and export endpoints as non-production until they have real audited workflows.
3. `API`: create a shared schema or typed contract between frontend and backend so `apps/finance-app/src/features/finance/api.ts` does not drift from `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceController.kt`.
4. `Controllers`: restrict snapshot writes to machine-token ingestion only in production; stop relying on normal user sessions for ingestion.
5. `Controllers`: finalize one finance permission model for `viewer`, `ingestion`, `approver`, and `admin`, and make UI visibility match backend enforcement.
6. `Consumers`: build the real upstream ingestion job or adapter that submits finance snapshots on a schedule; the repo currently has workflow plumbing, not a real source consumer.
7. `Consumers`: add ingestion payload validation and a clear validation report before snapshot replacement.
8. `Data`: disable seeded and offline fallback outside local development in both frontend and backend.
9. `Events`: route `finance.ingestion.*`, `finance.snapshot.*`, and `finance.route.load_failed` into real alerting so failures are actionable.
10. `QA`: add one deployed `/finance` smoke test covering auth, route load, runtime status, and one known snapshot-backed value.

## P1

1. `API`: decide whether `/finance/log` is a real MVP route or should be removed from navigation and docs.
2. `Controllers`: review sensitive-data exposure for employees, exports, vendor details, and approvals before enabling those surfaces.
3. `Events`: add metrics and dashboards for snapshot freshness, ingestion latency, finance API failure rate, and frontend route failures.
4. `Consumers`: support retry visibility, dead-letter visibility, and operator diagnostics around the ingestion workflow and outbox path.
5. `Frontend`: remove remaining mock and offline assumptions from `apps/finance-app/src/features/finance/api.ts` once the real data flow is live.
6. `QA`: add route-level frontend tests for integrated, stale, unavailable, and unauthorized states.
7. `Docs`: update readiness and QA docs to match current migrations, current routes, and real rollout steps.

## P2

1. `API`: add versioning or explicit compatibility rules for finance payload evolution.
2. `Events`: add lineage metadata everywhere so the UI and logs show source system, snapshot date, and ingestion run ID.
3. `Consumers`: support source-specific adapters if finance data will come from multiple systems.
4. `Product`: revisit employees, approvals, reports, and exports only after audit controls and ownership are in place.
5. `Ops`: create a short operator runbook for ingestion, rollback, stale snapshot handling, and token rotation.

## Recommended Execution Order

1. Real ingestion consumer
2. Lock down snapshot controller and auth
3. Disable fallback in non-development environments
4. Wire alerts and event routing
5. Add smoke coverage
6. Clean up docs and non-MVP endpoints

## Notes

- Current production path appears to be the read-only MVP: dashboard, accounts, cash flow, and vendors.
- The backend already has controller, repository, workflow, and platform-event plumbing, but it still needs a real upstream ingestion source and production operational wiring.
- Treat employees, approvals, reports, and exports as follow-on scope unless they are backed by audited server-side workflows.
