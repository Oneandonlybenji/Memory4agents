# Finance Ingestion Runbook

## Purpose

This runbook covers Finance snapshot ingestion, stale snapshot handling, alert data ownership, and rollback decisions for the production Finance app.

## Ownership

- Frontend owner: `apps/finance-app`
- Backend owner: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance`
- Contract owner: `libraries/contracts/finance`
- Source adapter owner: `services/finance/db/personal-db/scripts/finance`

## Production Contract

- `GET /backend/finance/overview`, `/accounts`, `/cash-flow`, `/vendors`, and `/status` are GA session-authenticated read routes.
- `PUT /backend/finance/snapshot` is the operational ingestion route. It accepts `X-Finance-Ingest-Token`; production snapshot writes are machine-token only.
- Alerts are not a separate endpoint. Snapshot ingestion writes `finance_alerts`, and the overview read embeds them in `alerts`.
- Expense and report export endpoints remain preview workflow routes until audit controls and source ownership are fully validated.

## Required Configuration

- `finance.integrations.enabled=true`
- `finance.integrations.ingestion-enabled=true`
- `finance.integrations.seeded-fallback-enabled=false`
- `finance.integrations.testing-banner-enabled=false`
- `finance.ingestion.token` must be at least 32 characters in production.
- External ingestion callers must use HTTPS for non-local URLs.

## Ingestion Procedure

1. Validate the source export before submitting it. Account ids must be unique, transactions must reference known accounts, dates must use `YYYY-MM-DD`, and required account/vendor fields must be present.
2. Submit the snapshot with:

```bash
bun services/finance/db/personal-db/scripts/finance/ingest-snapshot.ts \
  --raw-export <path> \
  --url https://<host>/backend/finance/snapshot \
  --token <secret> \
  --organization-id <uuid> \
  --source-system <system> \
  --source-export-id <export-id>
```

3. Confirm the response returns `status: "queued"` or an upserted snapshot id.
4. Check `/backend/finance/status` for `activeMode: "integrated"`, `snapshotAvailable: true`, `snapshotStale: false`, and the expected lineage fields: `snapshotSourceSystem`, `snapshotSourceExportId`, `snapshotIngestionRunId`, and `snapshotTimestamp`.
5. Check `/finance/` for expected liquidity, alerts, transactions, and vendor headline values.

## Scheduled Ingestion

For recurring (unattended) ingestion, use the scheduled runner rather than the
interactive CLI:

- Runner: `services/finance/db/personal-db/scripts/finance/scheduled-ingestion.ts`
  (root script `bun run finance:ingest:scheduled`). It wraps the adapter with
  retry/backoff and emits the structured `finance.ingestion.*` signals below for
  log-based alerting.
- Workflow: `.github/workflows/finance-snapshot-ingest.yml`.

**Fail-closed guarantees.** Snapshot ingestion *replaces* the live snapshot, so
the runner refuses to:
- run without an explicit source (`--raw-export`/`--file` or
  `FINANCE_SNAPSHOT_SOURCE`/`FINANCE_SNAPSHOT_FILE`) — there is no sample default;
- PUT a bundled sample fixture (`raw-export.sample.json`,
  `put-snapshot.sample.json`) to a non-local endpoint;
- run without `FINANCE_INGESTION_TOKEN`.

Retryable failures (transport errors, HTTP 429/5xx without a disabled/unavailable
marker) are retried with exponential backoff up to `FINANCE_INGESTION_MAX_ATTEMPTS`
(default 3); `denied`, `rejected`, `blocked`, and `unavailable` outcomes are
terminal and are surfaced immediately.

**Operational handoff — required before enabling the cron.** The workflow is
`workflow_dispatch`-only on purpose; the `schedule:` trigger stays commented out
until both of these are assigned and recorded here:

1. **Upstream source export** — the real producer of the raw finance export the
   runner ingests.
   - Source adapter owner: `services/finance/db/personal-db/scripts/finance`
   - Production upstream source: **ASSIGNED 2026-07-01 — the `personal-db`
     Airtable→Postgres mirror (`personal_airtable` schema), exported with
     `bun run --cwd services/finance/db/personal-db snapshot:export-local`.**
     The export runs on the production host (the WSL2 box serving
     `leadcaravan.com` through the `launch/compose.yaml` stack), then feeds
     `bun run finance:ingest:scheduled` with `--raw-export` against
     `PUT /backend/finance/snapshot`. The GitHub Actions `schedule:` cron stays
     commented out until (a) `FINANCE_SNAPSHOT_URL` + `FINANCE_INGESTION_TOKEN`
     are provisioned in the repo's `production` environment and (b) the export
     is published somewhere the CI runner can fetch it; until then the
     production schedule is the host-side run below.
2. **Schedule owner** — the operator accountable for the cadence and alert
   triage.
   - Schedule owner: **ASSIGNED 2026-07-01 — finance-team / Benjamin
     (benjilee94@gmail.com).** Cadence: daily, alongside the
     `backup:scheduled` operator routine. One-shot command from the repo root:
     ```bash
     bun run --cwd services/finance/db/personal-db snapshot:export-local \
       --output-path=/tmp/finance-raw-export.json
     FINANCE_SNAPSHOT_URL=http://127.0.0.1:8080/backend/finance/snapshot \
       bun run finance:ingest:scheduled -- --raw-export /tmp/finance-raw-export.json \
       --source-system personal_airtable --source-export-id "manual-$(date +%Y%m%d)"
     ```
     (`FINANCE_INGESTION_TOKEN` and org/workspace IDs come from `launch/.env` /
     the operator environment; the runner fails closed without them.)

Required deployment configuration: `FINANCE_SNAPSHOT_URL` (production environment
variable) and `FINANCE_INGESTION_TOKEN` (production environment secret, ≥ 32
chars — enforced as a production-required key in `launch/env/registry.mjs`).

## Alerting Signals

- `finance.ingestion.queued`: ingestion request was accepted into the workflow path.
- `finance.ingestion.failed`: ingestion failed after validation or source processing and should trigger retry triage.
- `finance.ingestion.blocked`: runtime configuration disabled ingestion.
- `finance.ingestion.denied`: token authentication failed.
- `finance.ingestion.rejected`: payload or state validation failed.
- `finance.ingestion.unavailable`: ingestion token was not configured.
- `finance.runtime.snapshot_stale`: the current snapshot exceeded the configured freshness window.
- `finance.runtime.snapshot_unavailable`: integrations are enabled but no snapshot is available.

Ingestion and snapshot events include `source_system`, `source_export_id`, `ingestion_run_id`, and `snapshot_timestamp` for operator replay and audit lookup.

## Triage

- For `finance.ingestion.denied`, rotate the caller token and confirm no unauthorized source is retrying.
- For `finance.ingestion.unavailable`, configure `finance.ingestion.token` before retrying.
- For `finance.ingestion.blocked`, verify runtime flags and confirm the deployment is intended to accept ingestion.
- For `finance.ingestion.rejected`, fix the payload validation issue and resubmit.
- For `finance.ingestion.failed`, inspect workflow logs, source export completeness, and the lineage fields before retrying.
- For stale or unavailable snapshots, keep seeded fallback disabled in production and treat the Finance app as degraded until a valid snapshot is restored.

## Rollback

- Prefer restoring the last known-good source export and re-ingesting it with the same `source_export_id` plus a new `ingestion_run_id`.
- Do not re-enable seeded fallback in production as a rollback path.
- If the latest snapshot created incorrect data, submit a corrected snapshot for the same organization/workspace scope and verify overview alerts and status before closing the incident.
