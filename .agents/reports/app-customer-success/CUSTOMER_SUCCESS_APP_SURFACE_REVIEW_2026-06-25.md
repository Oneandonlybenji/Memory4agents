# Customer Success App Surface Review - 2026-06-25

Scope: `apps/customer-success-app/src/app`, `services/customer-success/customer-success-service`, shared contract `apps/app-shell-app/contracts/customer-success`, Customer Success report/checklist lanes.

Review type: source audit plus focused local proof gates. No live browser or production host proof was completed in this pass.

Execution checklist: [CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md](../../apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md)

## Verdict

Customer Success is no longer just a read-only lifecycle dashboard. The current checkout has a real authenticated product surface under `/success`, a tenant-scoped Kotlin backend library loaded by `services/chat/chat-gateway`, write-side frontend mutation hooks, write controllers, audit/event tables, and expanded lifecycle screens for accounts, onboarding, renewals, escalations, QBRs, feedback, and portal workspaces.

It is not release-green as-is. The strongest blockers are proof and governance drift: the full frontend test suite fails from a mirrored App Shell import resolution error, the production build did not finish in this review window, write authorization appears to require only an organization-scoped session, and the shared route/telemetry contract plus app labels still describe the surface as read-focused while the actual app exposes write workflows.

## Surface Inventory

| Surface | Route | Status | Notes |
| --- | --- | --- | --- |
| Index | `/success` | Implemented | Entry screen delegates into the workspace shell. |
| Overview | `/success/overview` | Implemented | Portfolio summary, risk/workload panels, audit log, feedback logging. |
| Accounts | `/success/accounts` | Implemented | Account list, filters, CSV/export and account creation. |
| Account detail | `/success/accounts/:accountId` | Implemented | Account edit, owner transfer, stakeholder edit/delete, activity logging, QBR/action items, feedback, account brief. |
| Onboarding | `/success/onboarding` | Implemented | Milestone editing, template creation, template application. |
| Renewals | `/success/renewals` | Implemented | Renewal editing and renewal-stage event logging. |
| Escalations | `/success/escalations` | Implemented | Escalation creation/editing and save-plan posture. |
| Client Portal | `/success/portal` | Implemented | Portal workspace creation/editing and publish toggle. |

Evidence: route objects define `/success` children for overview, portal, accounts, account detail, onboarding, renewals, and escalations in `apps/customer-success-app/src/app/customer_succes_components/routes.tsx:32-51`; the workspace frame exposes six nav destinations in `apps/customer-success-app/src/app/customer_succes_components/Layout.tsx:10-16`.

## What Is Strong

- The backend is real and routed. `CustomerSuccessService.status` reports `status = implemented`, `dataMode = postgres-backed`, 22 implemented backend routes, and 16 owned `success_*` tables in `services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/CustomerSuccessService.kt:40-95`.
- The frontend write path is broad. `api.ts` calls backend POST/PATCH/DELETE paths for accounts, activities, owner transfer, onboarding milestones/templates, renewals/stage events, stakeholders, escalations, QBRs/action items, portal workspaces, and feedback in `apps/customer-success-app/src/app/api.ts:65-260`.
- Mutations are centralized. `useSuccessAccountMutations` invalidates the shared workspace overview query after writes and reports mutation failures in `apps/customer-success-app/src/app/hooks/useSuccessAccountMutations.ts:147-166`.
- The backend write repository is designed around tenant scoping. Its interface requires session-derived organization/workspace inputs and documents parent-scope checks before updates/appends in `services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/CustomerSuccessWriteRepository.kt`.
- Focused backend proof passed from the owning runtime: `services/chat/chat-gateway/gradlew :customer-success-service:test --tests chat.gateway.customersuccess.CustomerSuccessServiceTest --tests chat.gateway.customersuccess.JdbcCustomerSuccessReadRepositoryTest` completed `BUILD SUCCESSFUL`.
- Frontend type checking passed: `bun run --cwd apps/customer-success-app/src/app check-types`.

## Findings

### P0 - Full frontend proof is not green

`bun run --cwd apps/customer-success-app/src/app test` ended with 211 passing tests, then 2 failed test files and 2 unhandled errors. The root error was:

`Cannot find module '@wa-aas/static-server/lib/api' from 'design_system/base/mirrored-components/apps/app-shell-app/platform/app-shell/src/preferences/shader-preference.ts'`

This blocks a clean surface-proof claim even though most model, route-contract, and observability tests passed. The failure should be fixed at the package/export or mirror-alias boundary, then the same full app test command should be rerun.

### P0 - Production build proof is inconclusive

`bun run --cwd apps/customer-success-app/src/app build` reached `Creating an optimized production build ...` and stayed silent for roughly two minutes. I stopped it with Ctrl-C and did not count it as pass or fail. A release review needs a completed build or a narrowed build-time diagnosis.

### P1 - Write authorization is too coarse for a mutation-heavy surface

Each write service path calls `session.requireOrganization()` and then writes through the tenant-scoped repository; examples include create/update account in `CustomerSuccessService.kt:98-130`. I did not find a Customer Success-specific permission, workspace role, or `403` authorization gate in the customer-success service or tests. Tenant scoping is necessary, but it does not answer which org members may change owners, portal state, renewals, QBRs, feedback, or escalations.

Recommended next step: add a `customer-success:write` or equivalent workspace permission gate before write operations, test 403 behavior, and keep read access separate from mutation access.

### P1 - Shared contract metadata still models only reads

The shared contract defines `CustomerSuccessApiRouteMethod = "GET"` and data policies only for read/status routes in `apps/app-shell-app/contracts/customer-success/src/index.ts:53-56`, while `CUSTOMER_SUCCESS_READ_ROUTE_CONTRACTS` covers only overview and status in `apps/app-shell-app/contracts/customer-success/src/index.ts:293-316`. The same file later defines write endpoint helpers and DTOs in `apps/app-shell-app/contracts/customer-success/src/index.ts:544-570`.

This creates contract drift: tests can pass the read-route contract while missing write-route governance, telemetry expectations, and auth policy coverage. Add explicit write-route contracts for the 20 mutation routes reported by backend status.

### P1 - UI status copy underclaims the actual surface

The workspace frame still labels the app as `Backend lifecycle read model` in `apps/customer-success-app/src/app/customer_succes_components/Layout.tsx:48-53`. That was accurate for the old readiness report but is now misleading because the app exposes account creation, edits, owner transfer, lifecycle event logging, portal publishing, QBR actions, and feedback.

Recommended copy: use a lifecycle workspace label that reflects read/write operations, or surface read/write readiness separately.

### P1 - Report/checklist artifacts are stale against current ownership

The older production-readiness report still refers to `apps/customer-success/` and a read-only write-path design even though current source lives under `apps/customer-success-app/` and has implemented mutations. The app tokenization checklist also points to `apps/customer-success/src/style/app.css` and has unchecked proof rows in `.agents/apps/CustomerSuccessscrolls/checklists/customer-success.md:1-61`.

The generated component checklist is stale too: it lists 11 component files in `design_system/checklists/app-components/customer-success-components.md:5-37`, but the live `apps/customer-success-app/src/app/customer_succes_components` directory currently has 35 files. Regenerate or refresh Customer Success checklists after the source path rename and write-path expansion.

### P2 - Enum and data integrity rules are still mostly app-layer

The service comment explicitly notes lifecycle enums are app-layer enforced because the text columns have no `CHECK` constraints, and the migration search found tables/indexes but no check constraints under the Customer Success migration folder. This is acceptable for early iteration but weak for a mutation-heavy lifecycle app.

Recommended next step: add DB constraints for high-value statuses (`health`, milestone status, renewal status, escalation severity/status, QBR status, action item status, portal status/access) and keep TS/Kotlin validators aligned.

### P2 - Observability event catalog is split

Core read events come from `CUSTOMER_SUCCESS_PLATFORM_EVENTS`, but later governance/mutation events are inline string names because the contract package was not modified in `apps/customer-success-app/src/app/observability/platform-events.ts:199-205`. Mutation failure reporting exists in `apps/customer-success-app/src/app/observability/platform-events.ts:228-253`, but the shared contract does not own it.

Recommended next step: move mutation, empty-lifecycle, export, and escalation-created events into the shared contract and include them in route/write contracts.

## Proof Log

| Gate | Result | Notes |
| --- | --- | --- |
| `bun run --cwd apps/customer-success-app/src/app check-types` | Pass | `tsc --noEmit` exited 0. |
| `bun run --cwd apps/customer-success-app/src/app lint` | Pass with warnings | Biome found 3 `noExplicitAny` warnings in `bun-test.d.ts`; no errors. |
| `bun run --cwd apps/customer-success-app/src/app test` | Fail | 211 pass; 2 fail; 2 errors; missing `@wa-aas/static-server/lib/api` from mirrored App Shell shader preference import. |
| `services/chat/chat-gateway/gradlew :customer-success-service:test --tests chat.gateway.customersuccess.CustomerSuccessServiceTest --tests chat.gateway.customersuccess.JdbcCustomerSuccessReadRepositoryTest` | Pass | `BUILD SUCCESSFUL in 49s`. |
| `bun run --cwd apps/customer-success-app/src/app build` | Inconclusive | Stopped after roughly two minutes idle in Next production build phase. |

## Recommended Finish Order

1. Fix the `@wa-aas/static-server/lib/api` mirror/export resolution and rerun the full Customer Success Bun test suite.
2. Get a completed `customer-success-app` production build result; if it hangs again, profile the Next subapp build rather than treating it as a source-only pass.
3. Add write authorization gates and tests for the mutation routes.
4. Expand shared route contracts from read-only to read/write, including method, auth policy, telemetry, and data policy for every backend route in `CustomerSuccessService.status`.
5. Refresh the Customer Success report/checklist lane so stale `apps/customer-success` and read-only claims do not mislead future agents.
6. Add database-level constraints for lifecycle enum fields and keep contract/Kotlin validators aligned.

## Bottom Line

The Customer Success app has meaningful product surface now: it can view and mutate most of the customer lifecycle model. The next work is not another scaffold pass; it is release hardening: proof gates, write auth, contract governance, and stale documentation cleanup.
