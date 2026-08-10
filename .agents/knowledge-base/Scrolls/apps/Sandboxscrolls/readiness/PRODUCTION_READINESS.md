# Sandbox Production Readiness

Completion checklist: [../checklists/SANDBOX_APP_COMPLETION_CHECKLIST.md](../checklists/SANDBOX_APP_COMPLETION_CHECKLIST.md).

## Current ownership posture

- Route owner: `sandbox`
- Backend status: experimental extraction surface with extensive legacy content
- Session requirement: admin-only through the shell registry and direct route proxy
- Deployment posture: keep lab routes and tool mirrors separated from customer production surfaces

## Route matrix

| Route | State | Auth | Data policy | Fallback | Notes |
| --- | --- | --- | --- | --- | --- |
| `/sandbox`, `/sandbox/launchpad` | preview | admin-only | internal-external | disabled | Minimal admin-facing shell-backed entry points |
| all remaining `/sandbox/*` | internal | admin-only | seeded | disabled | Experimental and migration-surface routes |

## Route ownership and boundaries

- `/sandbox` remains experimental and should not be considered a production GA workspace.
- Cross-app handoff routes (e.g., `/sandbox/contracts`, `/sandbox/finance`, `/sandbox/tech`) must remain intentional compatibility redirects only.
- Keep lab-only tools in internal route paths and out of primary customer app recommendations.

## Launch criteria

- Hard-gate all Sandbox routes behind platform-admin access, `app.sandbox.access`, and `sandbox.enabled`.
- Add route-level policy checks so hidden/internal routes are not surfaced by nav in customer profiles.
- Keep class/style contracts and route registry checks in CI as the production acceptance bar for this workspace.

## Fallback and observability

- Fallback disabled for all experimental routes.
- Direct non-admin `/sandbox/*` access redirects to `/workspace/sandbox?deniedPath=...`; the shell emits `shell.route.access_denied` with `target_app_id=sandbox`.
- Runtime telemetry should use `sandbox.route.*` for load, stale data, and authorized admin-route tracking after access is granted.

## Runbook

- [Sandbox/Tech route access runbook](../runbooks/tech-access-runbook.md)
