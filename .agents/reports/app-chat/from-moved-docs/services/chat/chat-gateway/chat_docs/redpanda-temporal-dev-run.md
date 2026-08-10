# Redpanda And Temporal Dev Run

This note documents the local event-stream, workflow, and service-run worker switches for `chat-gateway`.

## Runtime Shape

Local development uses three independent runtime concerns:

| Concern | Default | Purpose |
| --- | --- | --- |
| Platform events | Logged in Postgres, Redpanda publishing off | Accept frontend/backend events, route service-run and workflow recommendations, optionally publish to Kafka-compatible topics. |
| Temporal workflows | Off | Dispatch durable workflow commands from `workflow_command_outbox` when a Temporal server is available. |
| Service-run worker | Off | Execute queued local pipeline service commands and write reviewable artifacts. |

Keep these switches independent during debugging. A backend can accept events without Redpanda, enqueue workflow commands without running Temporal workers, and queue service runs without dispatching them.

## Redpanda

Redpanda is available in both local compose stacks:

- Repo root: `compose.yaml`, service `redpanda`, default Kafka port `127.0.0.1:9092`.
- Backend-local: `services/chat/chat-gateway/docker-compose.yml`, service `redpanda`, default Kafka port `127.0.0.1:9092`.

Start the root Redpanda service:

```bash
bun run events:up
```

Stop it:

```bash
bun run events:down
```

Start backend-local dependencies, including Postgres, Redis, and Redpanda when `DB_HOST` is local:

```bash
bun run --cwd services/chat/chat-gateway docker:up
```

Enable platform-event publishing from `chat-gateway`:

```bash
PLATFORM_EVENTS_ENABLED=true \
REDPANDA_BOOTSTRAP_SERVERS=127.0.0.1:9092 \
REDPANDA_TOPIC_PREFIX=waaas \
bun run --cwd services/chat/chat-gateway dev
```

Publishing is active only when both `PLATFORM_EVENTS_ENABLED=true` and `REDPANDA_BOOTSTRAP_SERVERS` is non-empty. Otherwise the backend uses the no-op publisher while still recording platform events and routing local recommendations.

Useful event endpoints:

- `GET /backend/platform-events/strategy`
- `GET /backend/platform-events/health`
- `POST /backend/platform-events`
- `GET /backend/scheduled-jobs`

Topic names come from the platform event catalog and use the configured prefix. The default prefix is `waaas`.

## Temporal

The repository currently has Temporal client and worker wiring, but no checked-in Temporal compose service. Use an external local Temporal dev server and point `chat-gateway` at it.

API-mode backend can enqueue workflow commands but does not run workers:

```bash
TEMPORAL_ENABLED=true \
TEMPORAL_MODE=api \
TEMPORAL_TARGET=127.0.0.1:7233 \
TEMPORAL_NAMESPACE=wa-aas \
bun run --cwd services/chat/chat-gateway dev
```

Worker-mode backend polls `workflow_command_outbox` and runs registered workflow workers:

```bash
TEMPORAL_ENABLED=true \
TEMPORAL_MODE=worker \
TEMPORAL_TARGET=127.0.0.1:7233 \
TEMPORAL_NAMESPACE=wa-aas \
TEMPORAL_TASK_QUEUE_PREFIX=waaas \
TEMPORAL_OUTBOX_POLL_ENABLED=true \
bun run --cwd services/chat/chat-gateway dev
```

Keep API and worker mode as separate processes when testing production-like behavior.

Useful workflow endpoints:

- `GET /backend/scheduled-jobs`
- `GET /backend/scheduled-jobs/workflow.outbox.dispatch/runs`
- `GET /backend/scheduled-jobs/workflow.outbox.dispatch/health`
- `GET /backend/scheduled-jobs/crm.webhooks.dispatch/runs`
- `GET /backend/scheduled-jobs/crm.webhooks.dispatch/health`
- `GET /backend/operations/dead-letter-summary`
- `GET /backend/operations/dead-letter-summary/snapshots`
- `GET /backend/workflows/outbox/status`
- `GET /backend/workflows/outbox/dead-letters/groups`
- `GET /backend/workflows/outbox/dead-letters`
- `GET /backend/workflows/outbox/run-refs/active`
- `POST /backend/workflows/outbox/:commandId/retry`
- `GET /backend/platform-events/strategy`
- `GET /backend/platform-events/health`

Current workflow packs:

- Finance snapshot ingestion.
- CRM snapshot import and hygiene.
- Ops dead-letter summary.

Current service-run recommendations can be queued even when Temporal is off. Temporal should be used for backend workflow packs and long-running orchestration; service-run dispatch covers local pipeline adapters.

## Service-Run Worker

`service_runs` records are written by event-to-service routing. The worker is disabled by default so local pipeline adapters cannot accidentally apply results while the artifact policy is review-first.

Enable the worker locally:

```bash
SERVICE_RUNS_WORKER_ENABLED=true \
SERVICE_RUNS_WORKER_POLL_INTERVAL=30s \
SERVICE_RUNS_WORKER_BATCH_SIZE=10 \
bun run --cwd services/chat/chat-gateway dev
```

Current worker behavior:

- Claims queued `service_runs` records and marks them `running`.
- Uses `SERVICE_RUNS_WORKER_BATCH_SIZE` for each claim cycle; the repository clamps the claim limit to `1..100`.
- Dispatches supported handlers.
- Marks unsupported handlers `failed`.
- Persists handler output artifacts through `/backend/artifacts`.
- Publishes backend service-run outcome events for terminal/review statuses.
- Records `service-runs.dispatch` scheduled-job run history.
- Leaves failed service runs in `failed` until an operator requeues them with `POST /backend/service-runs/:runId/retry`.
- Exposes the scheduler as `service-runs.dispatch`, disabled by default, with cadence `${service-runs.worker.poll-interval:30s}` and scheduled-job retry policy `maxAttempts=3`, `retryDelaySeconds=30`.

Supported handlers:

| Service | Command | Current output |
| --- | --- | --- |
| `communication-matrix` | `conversation.analyze` | Conversation-intelligence review items and durable output artifacts. |
| `data-pipeline` | `crm.enrich_entity` | CRM-enrichment review items, provider plan summary, and dry-run `provider_run` artifacts when paid APIs are planned. |

Current handlers create review-required output and review-item JSON without mutating CRM records.

Useful service-run endpoints:

- `GET /backend/service-runs/status`
- `GET /backend/service-runs/recent`
- `GET /backend/service-runs/outcomes`
- `POST /backend/service-runs/:runId/retry`

Artifact and review endpoints:

- `POST /backend/artifacts`
- `GET /backend/artifacts/:artifactId`
- `GET /backend/artifacts/by-service-run/:serviceRunId`
- `GET /backend/artifacts/resolve?ref=...`
- `GET /backend/crm/review-queue`
- `POST /backend/crm/review-queue/:serviceRunId/actions`

Operator endpoints require an authenticated session and enforce organization/workspace scope before exposing run artifacts or applying review actions.

## Artifact Storage

Service-run handlers should persist raw inputs, normalized outputs, evidence bundles, provider-run dry-run reports, and proposed deltas as artifacts. Small artifacts are stored inline in Postgres. Large artifacts can be externalized when local object storage is enabled:

```bash
SERVICE_ARTIFACT_OBJECT_STORE_ENABLED=true \
SERVICE_ARTIFACT_OBJECT_STORE_LOCAL_DIR=service_artifacts \
SERVICE_ARTIFACT_LARGE_THRESHOLD_BYTES=262144 \
bun run --cwd services/chat/chat-gateway dev
```

Retention and legal-hold metadata live with `service_artifacts`. Local object-store files are generated output and should not become source-of-truth files.

## Outcome Events

Service-run terminal transitions publish backend platform events when platform events are available:

- `service_run.completed`
- `service_run.failed`
- `service_run.review_required`
- `service_run.applied`

These events are audit and operations signals. Product records should still be updated through approved backend services after review, not by the local pipeline handlers directly.

## Local Verification

Use this sequence when validating event-to-service behavior locally:

1. Start Postgres and Redis for the backend:

   ```bash
   bun run --cwd services/chat/chat-gateway docker:up
   ```

2. Start Redpanda if Kafka publishing is part of the test:

   ```bash
   bun run events:up
   ```

3. Start an API-mode backend to accept requests and enqueue commands:

   ```bash
   PLATFORM_EVENTS_ENABLED=true \
   REDPANDA_BOOTSTRAP_SERVERS=127.0.0.1:9092 \
   TEMPORAL_ENABLED=false \
   SERVICE_RUNS_WORKER_ENABLED=false \
   bun run --cwd services/chat/chat-gateway dev
   ```

4. Start a separate worker-mode backend when dispatching service runs:

   ```bash
   BACKEND_HTTP_ENABLED=false \
   SERVICE_RUNS_WORKER_ENABLED=true \
   SERVICE_RUNS_WORKER_POLL_INTERVAL=30s \
   SERVICE_RUNS_WORKER_BATCH_SIZE=10 \
   bun run --cwd services/chat/chat-gateway dev
   ```

5. Check the operational surfaces:

   ```bash
   curl -s http://127.0.0.1:8080/backend/platform-events/strategy
   curl -s http://127.0.0.1:8080/backend/platform-events/health
   curl -s http://127.0.0.1:8080/backend/scheduled-jobs/workflow.outbox.dispatch/health
   curl -s http://127.0.0.1:8080/backend/service-runs/status
   curl -s http://127.0.0.1:8080/backend/service-runs/recent
   curl -s http://127.0.0.1:8080/backend/workflows/outbox/status
   curl -s http://127.0.0.1:8080/backend/workflows/outbox/dead-letters/groups
   curl -s http://127.0.0.1:8080/backend/workflows/outbox/run-refs/active
   ```

When Temporal is in scope, run a separate Temporal dev server and use `TEMPORAL_ENABLED=true` with `TEMPORAL_MODE=api` for the request-serving backend and `TEMPORAL_MODE=worker` for the worker process.

## Workflow Outbox Redrive

Use this sequence when `workflow.outbox.dispatch` is alerting or commands are stuck:

1. Check scheduled dispatch health:

   ```bash
   curl -s http://127.0.0.1:8080/backend/scheduled-jobs/workflow.outbox.dispatch/health
   ```

2. Check outbox counts and dead-letter groups:

   ```bash
   curl -s http://127.0.0.1:8080/backend/workflows/outbox/status
   curl -s http://127.0.0.1:8080/backend/workflows/outbox/dead-letters/groups
   ```

3. Inspect a dead-letter group:

   ```bash
   curl -s "http://127.0.0.1:8080/backend/workflows/outbox/dead-letters?domain=crm&pack=snapshot-import"
   ```

4. Fix the missing handler, bad payload, or Temporal connectivity issue, then requeue only the affected failed or dead-lettered command:

   ```bash
   curl -s -X POST http://127.0.0.1:8080/backend/workflows/outbox/{commandId}/retry
   ```

5. Confirm the next dispatch run succeeds through the scheduled-job run list:

   ```bash
   curl -s http://127.0.0.1:8080/backend/scheduled-jobs/workflow.outbox.dispatch/runs
   ```

## Operational Checks

Before debugging workers, check:

- `PLATFORM_EVENTS_ENABLED` and `REDPANDA_BOOTSTRAP_SERVERS` for event publishing.
- `GET /backend/platform-events/strategy` for publisher id, enabled state, topic prefix, and per-app topics.
- `GET /backend/platform-events/health` for accepted event counts and in-process publish failures.
- `TEMPORAL_ENABLED`, `TEMPORAL_MODE`, `TEMPORAL_TARGET`, and `TEMPORAL_NAMESPACE` for workflow dispatch.
- `TEMPORAL_OUTBOX_POLL_ENABLED` and `TEMPORAL_OUTBOX_POLL_INTERVAL` for outbox polling.
- `SERVICE_RUNS_WORKER_ENABLED`, `SERVICE_RUNS_WORKER_POLL_INTERVAL`, and `SERVICE_RUNS_WORKER_BATCH_SIZE` for service-run dispatch.
- `GET /backend/scheduled-jobs/workflow.outbox.dispatch/health` for recent run health, consecutive failure alerts, and no-success alerts.
- `GET /backend/scheduled-jobs/workflow.outbox.dispatch/runs` for recent dispatch run metrics.
- `GET /backend/scheduled-jobs/crm.webhooks.dispatch/health` for CRM webhook dispatch health, consecutive failure alerts, and no-success alerts.
- `GET /backend/scheduled-jobs/crm.webhooks.dispatch/runs` for recent CRM webhook dispatch run metrics.
- `GET /backend/crm/webhooks/runtime/status` for CRM webhook delivery counts by status.
- `GET /backend/crm/webhooks/:recordKey/deliveries?status=dead_lettered` to inspect deliveries for one webhook by status.
- `POST /backend/crm/webhooks/:recordKey/deliveries/:deliveryId/redrive` to requeue one CRM webhook delivery after the endpoint or config issue is fixed.
- `GET /backend/workflows/outbox/status` for queued/running/failed/dead-lettered workflow commands.
- `GET /backend/workflows/outbox/dead-letters/groups` for grouped workflow dead-letter causes.
- `GET /backend/workflows/outbox/dead-letters` for recent dead-letter records, optionally filtered by `domain` and `pack`.
- `GET /backend/workflows/outbox/run-refs/active` for started, signaled, or running workflow refs.
- `POST /backend/workflows/outbox/:commandId/retry` to requeue failed or dead-lettered workflow commands.
- `GET /backend/operations/dead-letter-summary` for the current operator summary plus recent persisted summary snapshots.
- `GET /backend/operations/dead-letter-summary/snapshots` for persisted daily summary outputs from `ops.dead-letter.summary`.
- `GET /backend/service-runs/status` for queued/running/completed/failed/review-required service runs.
- `GET /backend/service-runs/outcomes` for terminal outcome rollups by service and command.
- `GET /backend/scheduled-jobs` for registered job status and cadence.
- `GET /backend/crm/review-queue` for review-required CRM deltas.
