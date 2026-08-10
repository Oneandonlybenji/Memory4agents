# Tech Sandbox Import Audit

Last updated: 2026-06-05

Purpose: document the `apps/tech/src/app/App.tsx` dependency on sandbox page mirrors after the Tech app extraction.

## Finding

`apps/tech/src/app/App.tsx` still lazy-loads Tech pages from `@sandbox/pages/tech/*` and two development pages from `@sandbox/pages/development/*`. This is acceptable only as an internal mirror while the app keeps the promoted production slice small and backend-bound.

## Allowed Promoted Mirrors

These routes may stay mounted and visible while they are wrapped by `TechPromotedRouteDataBoundary` and consume App-Shell backend data:

- `/tech`
- `/tech/api-docs`
- `/tech/token-management`

## Internal-Only Mirrors

These routes may stay mounted for direct internal diagnostics, but they must not be visible in production app-frame navigation:

- `/tech/dns-handler`
- `/tech/responsive-demo`
- `/tech/hooks-management`
- `/tech/unlinked-pages`
- `/tech/page-index`
- `/tech/cicd`
- `/tech/debt`
- `/tech/app-speed`
- `/tech/master-schema`
- `/tech/content-schemas`
- `/tech/modals`
- `/tech/agents/*`
- `/tech/extra-pages`
- `/tech/extra-sections`

## Hidden Promotion Candidates

These deferred routes require an owner decision before promotion:

- `/tech/ide`
- `/tech/database-management`
- `/tech/integration-manager`
- `/tech/node-manager`
- `/tech/models`
- `/tech/datasets`
- `/tech/events-manager`
- `/tech/automation-rules`

## Guardrails

- Do not import app-local Drizzle/runtime database clients into promoted Tech UI code.
- Do not use sandbox schema packs as production fallback storage.
- Do not expose local mock backend shims in production unless explicit lab/development mode is enabled.
- Keep production navigation filtered to the promoted route set until an owner promotes additional routes.
