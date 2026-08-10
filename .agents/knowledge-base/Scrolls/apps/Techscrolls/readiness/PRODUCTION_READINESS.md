# Tech App Production Readiness

Completion checklist: [../checklists/TECH_APP_COMPLETION_CHECKLIST.md](../checklists/TECH_APP_COMPLETION_CHECKLIST.md).

## Current ownership posture

- Route owner: `tech`
- Backend status: internal/experimental diagnostics and engineering references
- Session requirement: admin-only through the shell registry and direct route proxy
- Deployment posture: keep all routes outside primary customer navigation

## Route matrix

| Route state | Meaning |
| --- | --- |
| `preview` (`/tech`, `/tech/api-docs`, `/tech/token-management`) | Admin-only operations routes that remain accessible for Full GA technical oversight |
| `hidden` (`/tech/ide`, `/tech/database-management`, `/tech/integration-manager`, `/tech/node-manager`, `/tech/models`, `/tech/datasets`, `/tech/events-manager`, `/tech/automation-rules`) | Deferred technical tools awaiting app or platform ownership before production exposure |
| `internal` (all other `/tech/*`) | Internal diagnostic/exploration routes, extracted from sandbox and not yet production-owned |

## Route ownership and boundaries

- No user-facing CRM/finance/sales routes should be added here without explicit ownership reassignment.
- Routes originating from sandbox tool extraction stay in this app only as an internal mirror until promoted by a dedicated owning app.

## Launch criteria

- Keep the reduced `/tech` slice admin-only and mark remaining routes as hidden/internal.
- Add contract-backed sources for engineering metadata currently carried via static fixtures.
- Keep route-level smoke tests with explicit deny-list coverage for non-admin entry points.

## Fallback and observability

- Fallback behavior is disabled for all `/tech` routes by default.
- Direct non-admin `/tech/*` access redirects to `/workspace/tech?deniedPath=...`; the shell emits `shell.route.access_denied` with `target_app_id=tech`.
- Runtime telemetry should continue to use `tech.route.*` events for access/latency and stale data alerts after admin access is granted.

## Runbook

- [Tech route access runbook](../runbooks/tech-access-runbook.md)
