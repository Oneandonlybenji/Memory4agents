---
status: active
source-report: .agents/reports/strategy-and-assessments/API_ARCHITECTURE_AND_INVENTORY_REPORT_2026-06-18.md
source-basename: API_ARCHITECTURE_AND_INVENTORY_REPORT_2026-06-18.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/API_ARCHITECTURE_AND_INVENTORY_REPORT_2026_06_18_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# API_ARCHITECTURE_AND_INVENTORY_REPORT_2026_06_18 — execution checklist

Source report: `API_ARCHITECTURE_AND_INVENTORY_REPORT_2026-06-18.md` (`.agents/reports/strategy-and-assessments/API_ARCHITECTURE_AND_INVENTORY_REPORT_2026-06-18.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS API Architecture and Inventory Report — sections: Executive Summary; Inventory Snapshot; What We Are Doing With APIs; Gaps and Risks; Recommended Next Work; Evidence Commands.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/API_INVENTORY_REMEDIATION_CHECKLIST_2026-06-25.md` — 31/32 done (97%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/API_ARCHITECTURE_AND_INVENTORY_REPORT_2026-06-18.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — What We Are Doing With APIs

- [ ] Assess & close: Finance: `apps/finance-app/src/features/finance/api.ts` uses `FINANCE_API_ENDPOINTS`.
- [ ] Assess & close: Creative: `apps/creative-app/src/app/data/creative-runtime/write-api.ts` uses `CREATIVE_API_ENDPOINTS`.
- [ ] Assess & close: CRM: CRM feature APIs use `fetchBackendData` across records, webhooks, outreach, Twilio, Infobip, documents, service integrations, and research.
- [ ] Assess & close: App Shell settings: team, preferences, integrations, company, billing, and account APIs call App Shell backend routes through the shared helper.
- [ ] Assess & close: Game/controller: `controllerGameApi.ts` calls `/backend/session/check` and `/backend/game/**` via shared backend query helpers.
- [ ] Assess & close: `launch/env/registry.mjs` carries 93 `INTEGRATION_*` keys and environment-specific webhook URL examples.
- [ ] Assess & close: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/**` contains most provider controllers.
- [ ] Assess & close: Payment checkout routes in Next proxy to backend checkout APIs rather than exposing provider credentials to the browser.

### Phase 3 — Gaps and Risks

- [ ] Assess & close: The backend sitemap is not serving as a source of truth.
- [ ] Assess & close: The default Next API ownership inventory is stale.
- [ ] Assess & close: Full GA inventory does not cover the whole backend repo.
- [ ] Assess & close: Owner metadata has stale paths.
- [ ] Assess & close: Contract coverage is uneven.
- [ ] Assess & close: Some sensitive/admin Next API routes default to `needs-review`.
- [ ] Assess & close: This audit did not prove live behavior.

### Phase 4 — Recommended Next Work

- [ ] Assess & close: Generate and commit the backend sitemap, or retire the sitemap check.
- [ ] Assess & close: Fix the default Next API ownership script.
- [ ] Assess & close: Extend the backend controller inventory to all service roots.
- [ ] Assess & close: Repair owner path drift.
- [ ] Assess & close: Promote route contracts for under-covered domains.
- [ ] Assess & close: Add runtime API proof suites by class of route.
- [ ] Assess & close: Keep external provider APIs server-side.

### Phase 5 — Evidence Commands

- [ ] Assess & close: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/**`
- [ ] Assess & close: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/**`
- [ ] Assess & close: `services/game/game-service/src/main/kotlin/chat/gateway/game/**`
- [ ] Assess & close: `services/tech/tech-service/src/main/kotlin/chat/gateway/tech/**`
- [ ] Assess & close: `services/product/product-service/src/main/kotlin/chat/gateway/product/**`
- [ ] Assess & close: `services/legal/legal-service/src/main/kotlin/chat/gateway/legal/**`
- [ ] Assess & close: `services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/**`
- [ ] Assess & close: `apps/app-shell-app/src/app/api/**`

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/API_ARCHITECTURE_AND_INVENTORY_REPORT_2026-06-18.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
