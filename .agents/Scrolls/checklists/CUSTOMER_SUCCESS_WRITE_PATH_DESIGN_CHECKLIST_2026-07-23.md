---
status: active
source-report: .agents/reports/app-customer-success/CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md
source-basename: CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md
category: app-customer-success
lane: CustomerSuccessscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11,12
queued-from: .agents/Scrolls/checklists-queue/CUSTOMER_SUCCESS_WRITE_PATH_DESIGN_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CUSTOMER_SUCCESS_WRITE_PATH_DESIGN — execution checklist

Source report: `CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md` (`.agents/reports/app-customer-success/CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Customer Success Write Path — Design Ticket — sections: Why a design ticket; Current shape (grounding); §1 Proposed write actions (NEEDS PRODUCT SIGN-OFF); §2 Endpoint conventions; §3 Request DTOs + validation; §4 Write repository; §5 AuthZ (closes the P1 coarse-authz gap for writes); §6 Concurrency.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/archive/checklists/by-source/design_system/base/checklists/runtime-source/apps/customer-success.md` — 1/508 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/VP_CUSTOMER_SUCCESS_FEATURE_GAP_CHECKLIST_2026-06-22.md` — 70/99 done (71%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md` — 29/44 done (66%), name-overlap score 2
  - `.agents/Scrolls/checklists/DS-checklists/app-components/customer-success-components.md` — 35/39 done (90%), name-overlap score 2
  - `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/customer-success.md` — 33/36 done (92%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-customer-success/CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Current shape (grounding)

- [ ] Assess & close: Controller: `CustomerSuccessController.kt` — `@ExecuteOn(BLOCKING)`, `@SessionTokenValue` →
- [ ] Assess & close: Models: `CustomerSuccessModels.kt` (`@Serdeable` DTOs).
- [ ] Assess & close: Read repo: `JdbcCustomerSuccessReadRepository` (parameterized JDBC, app-layer
- [ ] Assess & close: Schema (`V100`): all `success_*` tables have `created_at`/`updated_at` (DEFAULT now()), **no
- [ ] Assess & close: `success_accounts.health` ∈ `{At Risk, Watch, Good}`
- [ ] Assess & close: `success_onboarding_milestones.status` ∈ `{blocked, in_progress, done}`
- [ ] Assess & close: `success_renewals.status` ∈ `{overdue, due-soon, healthy}`
- [ ] Assess & close: RLS: V121 already has INSERT/UPDATE/DELETE policies for all `success_*` (dormant — see

### Phase 3 — §2 Endpoint conventions

- [ ] Assess & close: REST, sibling to the existing `@Get`s, same controller (or split into
- [ ] Assess & close: Same `@SessionTokenValue` + `requireSession` auth; `@ExecuteOn(BLOCKING)`.
- [ ] Assess & close: PATCH = partial update (only provided fields change). Return the **updated** resource
- [ ] Assess & close: POST activity returns the created event (201).

### Phase 4 — §3 Request DTOs + validation

- [ ] Assess & close: Enum fields validated against the allowed sets in §current-shape. **Recommend formalizing
- [ ] Assess & close: Non-blank `label`/`detail`; length caps; `occurredAt`/`dueDate` parse as ISO date.
- [ ] Assess & close: Reject empty PATCH bodies (no fields set) → 400.

### Phase 5 — §4 Write repository

- [ ] Assess & close: New `CustomerSuccessWriteRepository` (interface + `Jdbc…` impl), mirroring the read repo's
- [ ] Assess & close: Every UPDATE/INSERT carries `organization_id = ?` (and workspace scope) in the `WHERE` /
- [ ] Assess & close: Bump `updated_at = now()` on every UPDATE.
- [ ] Assess & close: Use `UPDATE … WHERE id = ? AND organization_id = ? … RETURNING *` (or a follow-up SELECT) so a

### Phase 6 — §8 Contract + frontend

- [ ] Assess & close: Extend `@wa-aas/customer-success-contracts`
- [ ] Assess & close: Frontend: mutation hooks (`@tanstack/react-query` `useMutation`) that call the new endpoints and

### Phase 7 — §10 Migrations (next-free V129, in db/app-shell/migration/)

- [ ] Assess & close: (Recommended) `CHECK` constraints formalizing the health/status enums (§3).
- [ ] Assess & close: (If §6b) `version` column.
- [ ] Assess & close: Coordinate version number with the RLS ticket — both want `V129`; whichever lands first takes
- [ ] Assess & close: RLS restricted role (when that ticket lands) needs `GRANT INSERT/UPDATE` on `success_*` + the

### Phase 8 — §11 Tests (validate in CI — not locally compilable)

- [ ] Assess & close: Unit: write repo against a recording/fake DataSource (mirror `JdbcCustomerSuccessReadRepositoryTest`)
- [ ] Assess & close: Service/controller: authz 403 path, validation 400 path, happy-path 200/201 with re-projection.
- [ ] Assess & close: Integration (Testcontainers, shared with the RLS harness if built): write then read-back under

### Phase 9 — §12 Suggested sequencing

- [ ] Assess & close: Land enum `CHECK`s migration + DTOs + validation (no behavior change yet).
- [ ] Assess & close: Write repo + write controller for **A + B**, with authz + logging. Ship behind the existing
- [ ] Assess & close: Contract + frontend mutations for A + B; verify in a real build.
- [ ] Assess & close: Add C + D. Add event emission. Then revisit `seeded → live` promotion.

### Phase 10 — Open product/auth questions

- [ ] Assess & close: Confirm the v1 action set (§1: A+B first?).
- [ ] Assess & close: The write-authz role/permission (§5).
- [ ] Assess & close: `success_onboarding_plans`: wire a writer, or drop from `ownedTables` as overstated (§1)?
- [ ] Assess & close: Optimistic concurrency now or later (§6)?

### Phase 11 — Files to create / modify

- [ ] Assess & close: `customersuccess/CustomerSuccessWriteController.kt` (new)
- [ ] Assess & close: `customersuccess/CustomerSuccessWriteService.kt` (new; or extend `CustomerSuccessService`)
- [ ] Assess & close: `customersuccess/CustomerSuccessWriteRepository.kt` (new)
- [ ] Assess & close: `customersuccess/CustomerSuccessModels.kt` (+ request/response DTOs)
- [ ] Assess & close: `db/app-shell/migration/V129…` (enum CHECKs; version col if §6b)
- [ ] Assess & close: `apps/app-shell-app/contracts/customer-success/src/index.ts` (+ endpoints/types/validators)
- [ ] Assess & close: `apps/customer-success-app/src/app/` mutation hooks + page edit UIs + `contract.ts` validators
- [ ] Assess & close: tests per §11

### Phase 12 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-customer-success/CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
