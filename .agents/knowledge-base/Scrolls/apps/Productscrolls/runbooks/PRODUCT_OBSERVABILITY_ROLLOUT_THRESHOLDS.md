# Product Observability Rollout Thresholds

This runbook defines the Product app rollout thresholds used with the platform GA observability panels.

## Thresholds

| Signal | Event | Alert rule | Window | Threshold | Action |
| --- | --- | --- | --- | --- | --- |
| Unauthorized access | `shell.route.access_denied` | `access-denied-spike` | `15m` | `10 denied Product route events` | Pause Product route promotion and inspect shell route policy, session state, and workspace access assignments. |
| Backend miss | `product.backend.miss` | `backend-data-degradation` | `10m` | `3 backend miss events` | Hold rollout, keep fallback disabled, and verify Product backend/session connectivity before expanding traffic. |
| Stale data | `product.data.stale` | `backend-data-degradation` | `10m` | `3 stale Product snapshots` | Freeze promotion and inspect Product query invalidation, backend freshness, and data source lag. |
| Mutation failure | `product.mutation.failed` | `mutation-sync-failure` | `5m` | `1 failed Product mutation on a GA write path` | Stop write rollout, verify ownership checks and database writes, then replay the failed mutation in staging. |

## Verification

- Source of truth: `apps/product-app/src/app/observability/platform-events.ts`.
- Test coverage: `apps/product-app/src/app/observability/platform-events.test.ts`.
- Dashboard alignment: `services/App-Shell/platform/observability/full-ga-observability.ts`.
