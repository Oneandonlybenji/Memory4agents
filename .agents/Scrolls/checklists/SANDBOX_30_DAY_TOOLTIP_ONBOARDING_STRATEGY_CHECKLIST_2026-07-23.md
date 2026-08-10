---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/sandbox-30-day-tooltip-onboarding-strategy.md
source-basename: sandbox-30-day-tooltip-onboarding-strategy.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/SANDBOX_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# SANDBOX_30_DAY_TOOLTIP_ONBOARDING_STRATEGY — execution checklist

Source report: `sandbox-30-day-tooltip-onboarding-strategy.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/sandbox-30-day-tooltip-onboarding-strategy.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Sandbox 30-Day Tooltip Onboarding Strategy — sections: Tooltip Rules; 30-Day Cadence; Retention Logic.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/sandbox-30-day-tooltip-onboarding-strategy.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Tooltip Rules

- [ ] Assess & close: Make the sandbox feel like a lab: explain what to try, what to inspect, and when to graduate work.
- [ ] Assess & close: Do not encourage production setup inside sandbox unless the surface is explicitly a mirrored tool.
- [ ] Assess & close: Every tooltip event should include `tooltip_id`, `tooltip_day`, `sandbox_area`, `experiment_type`, `graduation_target`, and `optimization_goal`.

### Phase 3 — Retention Logic

- [ ] Assess & close: If users repeatedly open the same sandbox tool, prompt them to document graduation criteria.
- [ ] Assess & close: If users hit mirrored app routes, point them to the owning app unless they are testing migration parity.
- [ ] Assess & close: If experiment review is overdue, prioritize keep/graduate/retire prompts over new-feature discovery.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/sandbox-30-day-tooltip-onboarding-strategy.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
