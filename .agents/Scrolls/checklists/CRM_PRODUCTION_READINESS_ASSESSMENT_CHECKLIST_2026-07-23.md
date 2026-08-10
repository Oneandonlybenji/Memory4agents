---
status: active
source-report: .agents/reports/app-crm/CRM_PRODUCTION_READINESS_ASSESSMENT.md
source-basename: CRM_PRODUCTION_READINESS_ASSESSMENT.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/CRM_PRODUCTION_READINESS_ASSESSMENT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CRM_PRODUCTION_READINESS_ASSESSMENT — execution checklist

Source report: `CRM_PRODUCTION_READINESS_ASSESSMENT.md` (`.agents/reports/app-crm/CRM_PRODUCTION_READINESS_ASSESSMENT.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM Production Readiness Assessment — sections: TL;DR; What is real and working; In-repo work completed in this pass; Corrected drift findings (exploration claims that were WRONG — do NOT action); Blocked on operations / owner decision (cannot be done from the sandbox); Recommended next actions.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md` — 111/128 done (87%), name-overlap score 2
  - `.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md` — 39/87 done (45%), name-overlap score 2
  - `.agents/Scrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md` — 58/67 done (87%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md` — 34/58 done (59%), name-overlap score 2
  - `.agents/Scrolls/checklists/WEB_APPS_PRODUCTION_READINESS_CHECKLIST_2026-06-26.md` — 1/42 done (2%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_PRODUCTION_READINESS_ASSESSMENT.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — What is real and working

- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/` — `crm/writes/`, `documents/`,
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/` — `crm/review/`, `forms/`
- **Persistence:** 112 Flyway migrations (`V33` creates the ~40-table core CRM schema). Real JDBC repos.
- **Auth:** every controller requires a session (`requireSession`).
- **Multi-tenancy:** every query scoped by `organization_id` / `workspace_id`.
- **RLS:** `V121__add_rls_policy_baseline.sql` enforces row-level security as defense-in-depth.
- **Endpoints:** real CRUD for contacts/companies/properties/deals, documents + e-signing,
- react-router SPA under a Next catch-all; `@tanstack/react-query`.

### Phase 3 — In-repo work completed in this pass

- **LAUNCH-09 production safety gate — now locked with a regression test.**
- `config.ts`: `isCrmDevelopmentRuntime()` now reads `NODE_ENV` dynamically (more
- New `apps/crm-tool/src/features/crm-core/config.test.ts` asserts that in production
- Verified: `config.test.ts` + `operatingMode.test.ts` + `dev-auth.test.ts` (14 pass);
- **Removed the orphaned `apps/crm-tool/crm_pages/` tree (63 files).**
- `apps/crm-tool/scripts/check-crm-classes.mjs` — removed `crm_pages` scan root.
- `apps/crm-tool/src/app/crm-token-usage.test.ts` — removed `crm_pages` scan root.
- Left untouched (correctly): `apps/app-shell-app/platform-ops/scripts/quality/check-app-service-boundaries.mjs`

### Phase 4 — Corrected drift findings (exploration claims that were WRONG — do NOT action)

- **`crm_components/` is LIVE, not dead.** `ClientRoot.tsx`, `crm-route-manifest.ts`, and
- **Drizzle is fine.** `src/lib/db/schema.ts` is *intentionally* empty (documented
- **The "duplicate" contract is wired in.** `apps/app-shell-app/contracts/crm` is resolved

### Phase 5 — Blocked on operations / owner decision (cannot be done from the sandbox)

- [ ] Assess & close: **Deploy env:** set prod `PUBLIC_APP_ORIGIN`, `NEXT_PUBLIC_API_BASE_URL`,
- [ ] Assess & close: **Payment provider (owner decision):** pick + document launch provider, product IDs,
- [ ] Assess & close: **Data:** apply CRM migrations to prod Postgres; `bun run db:crm:smoke` against
- [ ] Assess & close: **Onboarding (verify in prod):** signup creates default org/workspace; buyers land in
- [ ] Assess & close: **A11y + observability:** desktop/mobile review, reduced-motion, forced-colors, keyboard
- [ ] Assess & close: **Gates to re-run in a clean env:** `bun run quality:crm-e2e`, browser E2E for

### Phase 6 — Recommended next actions

- [ ] Assess & close: Stand up the production environment + secrets, then work the operational checklist
- [ ] Assess & close: Owner picks the launch payment provider — it unblocks a whole cluster of checklist items.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_PRODUCTION_READINESS_ASSESSMENT.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
