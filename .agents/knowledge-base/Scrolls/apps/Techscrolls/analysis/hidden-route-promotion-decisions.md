# Tech Hidden Route Promotion Decisions

Last updated: 2026-06-05

Purpose: keep sandbox-derived Tech tools out of production navigation until a route owner promotes the route with backend data, access tests, and a runtime owner.

## Current Production Slice

Promoted admin routes:

- `/tech`: keep promoted. Requires `/backend/tech` overview data and `/backend/tech/status` source/readiness metadata.
- `/tech/api-docs`: keep promoted. Requires App-Shell route catalog/status metadata; no sandbox fixture fallback.
- `/tech/token-management`: keep promoted. Requires App-Shell-backed operational status; no local mock preference or platform-event fallback in production.

## Deferred Routes

| Route | Decision | Owner Needed | Promotion Requirements |
| --- | --- | --- | --- |
| `/tech/ide` | Keep hidden. | Platform tooling | Authenticated admin smoke, backend audit trail, explicit write-safety policy. |
| `/tech/database-management` | Keep hidden. | Data platform | Read-only/live backend binding, write lockout, database access runbook. |
| `/tech/integration-manager` | Keep hidden. | Integrations | Replace sandbox integration mirrors with App-Shell integration APIs. |
| `/tech/node-manager` | Keep hidden. | Workflow platform | Bind nodes to workflow-builder/service catalog ownership. |
| `/tech/models` | Keep hidden. | AI/platform | Model registry source metadata and provider access policy. |
| `/tech/datasets` | Keep hidden. | Data platform | Dataset catalog backend source, sensitivity labels, retention policy. |
| `/tech/events-manager` | Keep hidden. | Platform events | Event catalog schemas, retention, and production telemetry proof. |
| `/tech/automation-rules` | Keep hidden. | Automation platform | Executable automation schema, dry-run mode, and audit trail. |

## Rule

Hidden routes may remain mounted for internal diagnostics, but the Tech app-frame navigation must only show promoted routes. A route can move from hidden to promoted only after the route contract, backend source metadata, browser smoke, and non-admin denial tests are updated in the same change set.
