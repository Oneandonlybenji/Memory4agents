<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# Projects Swarm Activity Ledger Postgres Checklist - 2026-07-22

Status: in progress

Scope: make the shared Codex/Claude checklist claim and usage ledger durable in Projects-owned PostgreSQL, expose it through the Projects service, and give authenticated Project Management users a live swarm activity surface for checklist and task work.

Parent control checklist: [yellow-1-cross-provider-swarm-control-checklist-2026-07-22.md](yellow-1-cross-provider-swarm-control-checklist-2026-07-22.md)

## Acceptance

- [ ] Add an additive Flyway migration for provider-neutral swarm runs, current claims, and append-only events.
- [ ] Make PostgreSQL claim acquisition atomic across Codex and Claude while retaining the local file ledger as an outage journal/fallback when no database is configured.
- [ ] Record reservation, completion usage, checklist paths, and task source references under one execution ID.
- [ ] Add a Projects-owned read API with authenticated access and `postgres-projects` source truth.
- [ ] Add shared Projects contract types and endpoint ownership for swarm activity.
- [ ] Add a discoverable `/projects/swarms` UI that polls current claims and recent runs and links activity to checklist/task references.
- [ ] Add regression coverage for database adapter propagation, repository scoping/read shape, API contracts, route/navigation exposure, and UI states.
- [ ] Run focused migration, backend, contract, app, swarm-control, type, and drift verification; record exact proof and any runtime blocker.

## Evidence log

- 2026-07-22 baseline: the cross-provider runtime writes reservations and observed usage to `services/App-Shell/repo-markdown-ingestor/reports/swarm-usage-executions.json` and claim lifecycle events to `reports/.swarm-locks/claim-ledger.jsonl`; neither ledger is yet visible through Projects or durable in PostgreSQL.

## Residual risk

- Pending implementation and live database verification.
