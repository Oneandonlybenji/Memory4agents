# Customer Success Production Readiness

Completion checklist: [../checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md](../checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md).

## Current ownership posture

- Route owner: `success`
- Backend status: contract-validated, tenant-scoped lifecycle reads from `/backend/customer-success` + typed handoffs for execution workflows
- Session requirement: authenticated workspace users
- Delivery focus: production-safe lifecycle and portal surfaces, with execution-owned handoffs

## Route matrix

| Route | State | Auth | Data policy | Fallback | Notes |
| --- | --- | --- | --- | --- | --- |
| `/success`, `/success/overview`, `/success/portal` | preview | session-required | backend | disabled | Core customer-success lifecycle + portal flow |
| `/success/accounts`, `/success/accounts/:accountId`, `/success/onboarding`, `/success/renewals` | preview/hidden | session-required | backend | disabled | Accounts, onboarding, and renewal context read from App-Shell Customer Success Postgres tables; account detail is direct-link only |

## Data ownership

- App-Shell owns `/backend/customer-success` and the production migration for `success_accounts`, `success_stakeholders`, `success_activity_events`, `success_onboarding_plans`, `success_onboarding_milestones`, `success_renewals`, and `success_portal_workspaces`.
- `packages/artifacts/schema-packs/customer-success/postgres` remains the portable schema-pack source of truth for external/local database bootstrap.
- `apps/customer-success-app/src/lib/db/schema.ts` is a frontend tooling shim only and must not introduce production-owned tables.

## Route ownership and boundaries

- Chat execution is owned by `chat-app` and should be invoked through explicit handoff surfaces.
- Task and schedule ownership remains with `project-management`.
- CRM-owned company, contract, and renewal document workflows remain delegated via dedicated CRM routes/contracts.
- Billing and collection context remains delegated to `finance-app`.

## Launch criteria

- Keep lifecycle reads on `@wa-aas/customer-success-contracts` and `/backend/customer-success`.
- Keep backend reads tenant-scoped by session organization/workspace.
- Keep `success.backend.miss` and `success.lifecycle.stale` telemetry wired before moving preview routes to ready.
- Run deployed route smoke against `/success`, `/success/overview`, `/success/accounts`, `/success/onboarding`, `/success/renewals`, and `/success/portal` before GA promotion.

## Fallback and observability

- Seeded lifecycle data is local/dev frontend bootstrap material only and must not be used as a backend production fallback.
- Route telemetry events use `success.navigation.viewed`, `success.workspace.bootstrapped`, `success.backend.miss`, and `success.lifecycle.stale`.
- Frontend routes must render explicit loading, empty, stale, and backend-error states.
