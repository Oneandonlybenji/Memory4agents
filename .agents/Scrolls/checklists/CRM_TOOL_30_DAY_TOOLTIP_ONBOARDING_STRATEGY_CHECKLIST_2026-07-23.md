---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/crm-tool-30-day-tooltip-onboarding-strategy.md
source-basename: crm-tool-30-day-tooltip-onboarding-strategy.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/CRM_TOOL_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CRM_TOOL_30_DAY_TOOLTIP_ONBOARDING_STRATEGY — execution checklist

Source report: `crm-tool-30-day-tooltip-onboarding-strategy.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/crm-tool-30-day-tooltip-onboarding-strategy.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM Tool 30-Day Tooltip Onboarding Strategy — sections: Tooltip Rules; 30-Day Cadence; Retention Logic.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/archive/checklists/by-source/design_system/base/checklists/runtime-source/apps/crm-tool.md` — 1/736 done (0%), name-overlap score 2
  - `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/crm-tool.md` — 18/36 done (50%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-tool.md` — 16/20 done (80%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/by-source/design_system/base/checklists/runtime-source/services/crm-tool.md` — 1/15 done (7%), name-overlap score 2
  - `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/crm-tool.md` — 0/5 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/crm-tool-30-day-tooltip-onboarding-strategy.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Tooltip Rules

- [ ] Assess & close: Start with record quality before automation.
- [ ] Assess & close: Show pipeline and growth prompts only after the user has at least one useful contact, company, account, or deal surface.
- [ ] Assess & close: Every tooltip event should include `tooltip_id`, `tooltip_day`, `record_type`, `route_group`, `conversion_stage`, and `optimization_goal`.

### Phase 3 — Retention Logic

- [ ] Assess & close: If the user creates records but no pipeline action, move tips toward deals and activity history.
- [ ] Assess & close: If the user visits automation before suppression, show consent and suppression education first.
- [ ] Assess & close: If the user views analytics without enough data, route them back to record quality and owner assignment.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/crm-tool-30-day-tooltip-onboarding-strategy.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
