# Finance Ingestion

The finance tooling now supports a two-step adapter flow:

1. Convert a normalized raw finance export into the backend snapshot contract.
2. Send the snapshot payload to `PUT /backend/finance/snapshot`.

## Raw Export Adapter

Use the adapter below to turn a source-shaped export into the finance snapshot payload:

```bash
bun scripts/finance/adapt-raw-export.ts \
  --file scripts/finance/raw-export.sample.json \
  --out /tmp/finance.snapshot.json
```

Defaults:

- raw export file: `scripts/finance/raw-export.sample.json`
- output: stdout when `--out` is omitted

The raw export format is intentionally vendor-neutral. It is the boundary where a real ERP, BI warehouse, or finance ETL should land before ingestion.

## Snapshot Ingestion

Use the loader below to send a snapshot payload to the backend finance ingestion endpoint.

```bash
bun scripts/finance/ingest-snapshot.ts \
  --file /tmp/finance.snapshot.json \
  --token "$FINANCE_INGESTION_TOKEN" \
  --organization-id "00000000-0000-0000-0000-000000000123"
```

Or ingest a raw export directly through the adapter:

```bash
bun scripts/finance/ingest-snapshot.ts \
  --raw-export scripts/finance/raw-export.sample.json \
  --token "$FINANCE_INGESTION_TOKEN" \
  --organization-id "00000000-0000-0000-0000-000000000123"
```

Defaults:

- endpoint: `http://localhost:8080/backend/finance/snapshot`
- payload file: `services/chat-gateway/src/test/resources/finance/put-snapshot.sample.json`

Environment variables:

- `FINANCE_INTEGRATIONS_ENABLED`
- `FINANCE_INGESTION_WRITE_ENABLED`
- `FINANCE_SEEDED_FALLBACK_ENABLED`
- `FINANCE_TESTING_BANNER_ENABLED`
- `FINANCE_SNAPSHOT_URL`
- `FINANCE_INGESTION_TOKEN`
- `FINANCE_SNAPSHOT_FILE`
- `FINANCE_ORGANIZATION_ID`
- `FINANCE_WORKSPACE_ID`

Backend testing checklist:

- set `FINANCE_INTEGRATIONS_ENABLED=true`
- set `FINANCE_INGESTION_WRITE_ENABLED=true`
- keep `FINANCE_SEEDED_FALLBACK_ENABLED=true` for soft rollout, or set it to `false` to force integrated snapshots only
- set `FINANCE_TESTING_BANNER_ENABLED=true` so the finance UI clearly shows test mode
- set `FINANCE_INGESTION_TOKEN` for machine-authenticated writes

Runtime verification:

- `GET /backend/finance/status` returns the current integration mode for an authenticated finance user
- the finance shell banner will show whether the app is reading integrated snapshots, seeded fallback data, or no snapshot data
