---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/project-management-30-day-tooltip-onboarding-strategy.md
source-basename: project-management-30-day-tooltip-onboarding-strategy.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/PROJECT_MANAGEMENT_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# PROJECT_MANAGEMENT_30_DAY_TOOLTIP_ONBOARDING_STRATEGY — execution checklist

Source report: `project-management-30-day-tooltip-onboarding-strategy.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/project-management-30-day-tooltip-onboarding-strategy.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Project Management 30-Day Tooltip Onboarding Strategy — sections: Tooltip Rules; 30-Day Cadence; Retention Logic.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/archive/checklists/by-source/design_system/base/checklists/runtime-source/apps/project-management.md` — 1/610 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FEATURE_COMPLETION_CHECKLIST_2026-06-18.md` — 200/217 done (92%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md` — 175/190 done (92%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_MARKET_PARITY_GAPS_CHECKLIST.md` — 45/78 done (58%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md` — 34/64 done (53%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/project-management-30-day-tooltip-onboarding-strategy.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Tooltip Rules

- [ ] Assess & close: Start with tasks, ownership, and schedule before portfolio analytics.
- [ ] Assess & close: Surface sync and offline tips only when state indicates queued, stale, failed, or offline work.
- [ ] Assess & close: Every tooltip event should include `tooltip_id`, `tooltip_day`, `project_area`, `sync_state`, `owner_status`, and `optimization_goal`.

### Phase 3 — Retention Logic

- [ ] Assess & close: If tasks are created without owners, keep ownership tooltips active.
- [ ] Assess & close: If sync errors appear, suppress advanced tips and focus on recovery.
- [ ] Assess & close: If the user only views portfolio pages, route them back to actionable tasks and schedules.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/project-management-30-day-tooltip-onboarding-strategy.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
