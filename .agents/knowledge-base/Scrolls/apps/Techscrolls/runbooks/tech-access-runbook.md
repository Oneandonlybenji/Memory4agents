# Tech Route Access Runbook

## Scope

This runbook covers the admin-only Tech app surface under `/tech`.

Promoted preview routes:

- `/tech`
- `/tech/api-docs`
- `/tech/token-management`

Deferred hidden routes:

- `/tech/ide`
- `/tech/database-management`
- `/tech/integration-manager`
- `/tech/node-manager`
- `/tech/models`
- `/tech/datasets`
- `/tech/events-manager`
- `/tech/automation-rules`

## Access Rules

- Tech routes require an authenticated admin session.
- Non-admin direct access to `/tech/*` should redirect through `/workspace/tech?deniedPath=...`.
- Denied access should emit `shell.route.access_denied` with `target_app_id=tech`.
- Hidden and internal routes may remain mounted for admins, but must not appear in production navigation unless their route owner is promoted.

## Backend Checks

Use the authenticated backend before declaring Tech ready:

```sh
curl --max-time 8 --include --silent --show-error http://127.0.0.1:8080/backend/session/check
curl --max-time 8 --include --silent --show-error http://127.0.0.1:8080/backend/tech
curl --max-time 8 --include --silent --show-error http://127.0.0.1:8080/backend/tech/status
```

Expected `/backend/tech` evidence:

- `source.dataSource` is `app-shell-postgres`.
- `source.rowCounts` includes the Tech owned tables.
- `source.degraded` is `false` when rows exist, or `true` with a clear `degradedReason` when tables are empty/unavailable.
- `services`, `datasets`, and `agents` are sourced from App-Shell runtime tables, not browser fixtures.

Expected `/backend/tech/status` evidence:

- `dataMode` is `postgres-backed`.
- `readiness.schemaVersion` is `tech/postgres`.
- `ownedTables` includes all Tech runtime tables.
- `implementedRoutes` includes `GET /backend/tech` and `GET /backend/tech/status`.

## Browser Smoke

After backend login, smoke the direct Tech sub-app route and shell-proxied route:

- `/tech`
- `/tech/api-docs`
- `/tech/token-management`

For production readiness, also verify:

- Hidden/internal routes are absent from production navigation.
- A non-admin session cannot directly enter `/tech/*`.
- The shell denial URL preserves the attempted path in `deniedPath`.
