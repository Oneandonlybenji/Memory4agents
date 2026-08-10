---
status: active
source-report: .agents/reports/strategy-and-assessments/business-logic-review/customer-success-app.md
source-basename: customer-success-app.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/CUSTOMER_SUCCESS_APP_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# CUSTOMER_SUCCESS_APP — execution checklist

Source report: `customer-success-app.md` (`.agents/reports/strategy-and-assessments/business-logic-review/customer-success-app.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Business Logic Review — customer-success-app (app surface) — sections: Scope & Coverage; Business Logic Map; Findings (severity-tagged); Gaps & Risks; Summary.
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

- [ ] Re-read `.agents/reports/strategy-and-assessments/business-logic-review/customer-success-app.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Scope & Coverage

- [ ] Assess & close: API client: `src/app/api.ts` (276 LOC, 24 backend calls), `src/app/data.ts` (seed), `src/app/handoffs.ts`.
- [ ] Assess & close: Contract/runtime validation: `src/app/contract.ts` (326 LOC), `src/app/route-contract.ts`, `src/app/runtime-env.ts`.
- [ ] Assess & close: All 10 derivation models under `src/app/models/`: health-drivers, account-signals, onboarding-sla, portfolio-capacity, renewal-playbook, qbr-status, save-plan, account-filters, saved-views, csv-export, plus `success.ts` (routing/surfaces).
- [ ] Assess & close: Hooks: `useSuccessWorkspaceModel.ts`, `useSuccessAccountMutations.ts`.
- [ ] Assess & close: Observability: `observability/platform-events.ts`.
- [ ] Assess & close: DB shim: `src/lib/db/{index,schema,env}.ts`.
- [ ] Assess & close: Routing: `customer_succes_components/routes.tsx`, `[[...path]]/page.next.tsx`, `next/ClientRoot.tsx`.
- [ ] Assess & close: Schema: `schema_customer-success/postgres/3007_success_010_customer_success_core.sql`.

### Phase 3 — Business Logic Map

- [ ] Assess & close: `health-drivers` — rule-based risk drivers (manual flag, open issues, renewal proximity, CSAT bands, stale activity >30d, missing sponsor, stale QBR). Explicitly NOT a weighted/trained score; `stale` flag marks data gaps.
- [ ] Assess & close: `account-signals` — expansion / advocacy / detractor classifiers; excludes zero/missing CSAT from positive lists.
- [ ] Assess & close: `onboarding-sla` — breach = `status !== done` AND `dueDate` in past; unparseable dueDate = data gap, not breach.
- [ ] Assess & close: `portfolio-capacity` — owner load with tier-weighted capacity, ARR-tier fallback, threshold breaches, uncovered-account detection.
- [ ] Assess & close: `renewal-playbook` — static ARR-band × status guidance tables (generic best-practice, not data-driven).
- [ ] Assess & close: `qbr-status` — staleness (overdue, null/unparseable touch, >90d).
- [ ] Assess & close: `save-plan` — overdue save-plan = open/in_progress escalation with past targetSaveDate.
- [ ] Assess & close: `account-filters` / `saved-views` — pure filter application + localStorage-backed named presets + role starter views.

### Phase 4 — Gaps & Risks

- [ ] Assess & close: **Backend is the real logic.** The substantive CRUD, tenancy/RLS enforcement, audit
- [ ] Assess & close: **Two dead-code clusters** (F1 orphaned pages, F2 drizzle shim) inflate the surface and
- [ ] Assess & close: **Validation asymmetry** (F3): strong on read, absent on write responses/inputs.
- [ ] Assess & close: **No RLS in the in-app schema file**; tenant isolation is column-FK + backend policy,
- [ ] Assess & close: **Positive:** the 10 derivation models are genuinely high quality — pure, deterministic

### Phase 5 — Summary

- [ ] Assess & close: **F3 (LOW/MED):** mutation response/input validation is absent (24 calls in `api.ts`
- [ ] Assess & close: **F4 (LOW/MED):** `runtime-env.ts` shows fabricated seed accounts as placeholder data
- [ ] Assess & close: **F1 + F2 (LOW):** ~3,000 LOC orphaned `customer-success_pages/` set (already

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/business-logic-review/customer-success-app.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
