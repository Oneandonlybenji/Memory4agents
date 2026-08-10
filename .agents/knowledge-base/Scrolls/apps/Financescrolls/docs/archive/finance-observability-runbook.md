# Finance Observability Runbook

Use this runbook when validating or operating the finance MVP in staging or production.

Scope:

- Finance snapshot ingestion health
- Snapshot freshness and missing snapshot detection
- Finance frontend route failures

## Signals Now Wired

### Backend finance logs

Review `chat-gateway` logs for these messages:

- `finance snapshot upserted`
  Successful snapshot replacement with record counts.
- `finance ingestion denied`
  Invalid ingestion token use.
- `finance ingestion blocked`
  Ingestion attempted while integrations or ingestion writes are disabled.
- `finance ingestion rejected`
  Bad snapshot request shape or invalid org/workspace context.
- `finance ingestion failed`
  Token-authenticated ingestion failed with a service-level error.
- `finance snapshot stale`
  Runtime status detected a snapshot older than `FINANCE_MAX_SNAPSHOT_AGE_DAYS`.
- `finance snapshot unavailable`
  Integrations are enabled but no current snapshot is available.
- `finance snapshot recovered`
  Runtime status moved from stale or unavailable back to healthy.
- `finance read denied`
  A user hit finance APIs without the required finance permission.

### Finance platform events

The finance topic now carries both frontend finance alerts and backend finance health events.

Topic:

- `<topic-prefix>.finance.app-events.v1`

Verify publisher configuration with:

- `GET /backend/platform-events/strategy`

Expected frontend finance events:

- `finance.route.load_failed`
- `finance.runtime.snapshot_stale`
- `finance.runtime.snapshot_unavailable`

Expected backend finance events:

- `finance.ingestion.unavailable`
- `finance.ingestion.denied`
- `finance.ingestion.blocked`
- `finance.ingestion.failed`
- `finance.ingestion.rejected`
- `finance.snapshot.upserted`
- `finance.snapshot.stale`
- `finance.snapshot.unavailable`
- `finance.snapshot.recovered`

Useful metadata:

- `route_title`
- `error_message`
- `reason`
- `active_mode`
- `snapshot_as_of`
- `snapshot_age_days`
- `stale_after_days`
- `snapshot_data_source`
- `snapshot_available`
- `snapshot_stale`
- `seeded_fallback_enabled`
- `testing_banner_enabled`
- `integrations_enabled`
- `ingestion_enabled`
- `previous_health_state`
- `trigger`

## Alert Routing Recommendations

### Page or high-urgency alert

- `finance ingestion failed`
- `finance.ingestion.failed`
- repeated `finance ingestion denied`
- repeated `finance.ingestion.denied`
- `finance snapshot unavailable` in production with seeded fallback disabled
- `finance.snapshot.unavailable` in production with seeded fallback disabled

### Warning alert

- `finance snapshot stale`
- `finance.snapshot.stale`
- repeated `finance.route.load_failed`
- `finance.route.load_failed` on multiple distinct routes within a short window

## Log Review Procedure

### Snapshot ingestion

1. Confirm the latest `finance snapshot upserted` log exists for the target org/workspace.
2. If absent, look for `finance ingestion denied`, `finance ingestion blocked`, `finance ingestion rejected`, or `finance ingestion failed`.
3. Verify the log includes the expected `asOfDate` and `dataSource`.
4. Review the finance topic for `finance.ingestion.*` or `finance.snapshot.upserted` to confirm the monitoring pipeline is receiving the same transition.

### Snapshot freshness

1. Call `GET /backend/finance/status` as an authorized finance viewer.
2. Confirm `activeMode=integrated`, `snapshotAvailable=true`, and `snapshotStale=false`.
3. If stale or unavailable, match the status response with the corresponding backend log and backend event (`finance.snapshot.stale` or `finance.snapshot.unavailable`).

### Frontend route failures

1. Confirm platform event publishing is enabled from `GET /backend/platform-events/strategy`.
2. Review the finance topic for `finance.route.load_failed`.
3. Group by route plus error message to find repeated failures instead of one-off user refreshes.

## Pre-Prod Exit Checks

- A failed ingestion attempt is visible in backend logs without reproducing locally.
- A failed ingestion attempt also appears on the finance platform-event topic with the expected `finance.ingestion.*` event name.
- A stale snapshot produces both backend log evidence and a visible finance shell warning.
- A stale or recovered snapshot transition also appears on the finance platform-event topic.
- A broken finance route emits `finance.route.load_failed` and remains diagnosable by route and error message.
