---
status: active
source-report: .agents/reports/app-customer-success/CUSTOMER_SUCCESS_PROD_READINESS.md
source-basename: CUSTOMER_SUCCESS_PROD_READINESS.md
category: app-customer-success
lane: CustomerSuccessscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/CUSTOMER_SUCCESS_PROD_READINESS_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CUSTOMER_SUCCESS_PROD_READINESS — execution checklist

Source report: `CUSTOMER_SUCCESS_PROD_READINESS.md` (`.agents/reports/app-customer-success/CUSTOMER_SUCCESS_PROD_READINESS.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Customer Success — Production-Readiness Checklist — sections: Verdict; Already production-grade ✅; P0 — blockers; RLS — system-wide, CI-gated (corrected scope after research); P1 — before "live"; P2 — cleanup & hardening; Progress log.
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

- [ ] Re-read `.agents/reports/app-customer-success/CUSTOMER_SUCCESS_PROD_READINESS.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] **Layer 2 — runtime GUC propagation.** (request-scoped tenant context + ThreadLocal set
- [ ] **Layer 3 — role cutover.** Connect as a non-owner RLS-restricted role (the switch that
- [ ] **Write path.** API is read-only; `success_onboarding_plans` owned but never
- [ ] **Error handling / resilience.** No try/catch (DB failure → raw 500); latent
- [ ] **Coarse AuthZ.** Any authenticated org member sees all CS data; session
- [ ] **Resolve foreign nested code.** `apps/customer-success-app/Active/wa-aas` is the live
- [ ] **Delete dead cruft:** `customer_success_components/` (empty),
- [ ] **Rename typo dir** `src/app/customer_succes_components/` → `customer_success_components`.
- [ ] **Real-Postgres integration test** (current repo test uses a fake DataSource).
- [ ] **Fix `status.ownedTables`** overstatement (claims 7, reads 6, writes 0).
- [ ] **De-dup schema** between `apps/customer-success-app/schema_customer-success/postgres/`

### Phase 3 — Already production-grade ✅

- [ ] Assess & close: Frontend: 6 real lazy-loaded routes (Overview, Accounts, Account detail, Onboarding,
- [ ] Assess & close: End-to-end wiring: frontend → `@wa-aas/customer-success-contracts` → `/backend/customer-success`,
- [ ] Assess & close: Backend genuinely Postgres-backed (~100% of read path): 6 parameterized JDBC queries,
- [ ] Assess & close: AuthN + app-layer tenant scoping on every endpoint/query.
- [ ] Assess & close: Design system: tokens-only styling, real dark-mode/theme sync, built on `@wa-aas/ui`.
- [ ] Assess & close: Tests pass: 23/0 frontend; Kotlin service/repo/migration tests; lint clean.

### Phase 4 — P0 — blockers

- [ ] Assess & close: Added an slf4j `Logger`: `debug` on the read path (success w/ account/milestone/renewal
- [ ] Assess & close: Wrapped the DB orchestration in try/catch(`SQLException`) → new
- [ ] Assess & close: Fixed latent `longValueExact()` `ArithmeticException` (BigDecimal cents now truncate).
- [ ] Assess & close: NOT compiled locally (app-shell builds via the containerized launch pipeline; no gradle
- [ ] Assess & close: DEFERRED: platform-event emission to `waaas.success.app-events.v1`. Emitting domain
- [ ] Assess & close: FOLLOW-UP: add a DB-failure-path unit test (skipped here — can't compile/verify Kotlin

### Phase 5 — RLS — system-wide, CI-gated (corrected scope after research)

- [ ] Assess & close: **app-shell is a Micronaut *library* hosted by chat-gateway** — shared `default` DataSource,
- [ ] Assess & close: **Nothing to port** — chat-gateway's GUC propagation was never built (V121 is a dormant baseline).

### Phase 6 — Progress log

- [ ] Assess & close: 2026-06-08: Checklist created from frontend/backend/build audit.
- [ ] Assess & close: 2026-06-08: P0 type-check gate fixed (root symlink + `ignoreDeprecations` bump); `check-types`
- [ ] Assess & close: 2026-06-08: Backend observability + error handling landed in `CustomerSuccessReadRepository.kt`
- [ ] Assess & close: 2026-06-08: RLS research corrected scope (app-shell = library hosted by chat-gateway; Layer 1
- [ ] Assess & close: 2026-06-08: Added `apps/customer-success/README.md` (structure/ownership). Dead-dir deletion
- [ ] Assess & close: 2026-06-08: A11y + lint polish landed & verified (focus-visible, reduced-motion, forced-colors,

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-customer-success/CUSTOMER_SUCCESS_PROD_READINESS.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
