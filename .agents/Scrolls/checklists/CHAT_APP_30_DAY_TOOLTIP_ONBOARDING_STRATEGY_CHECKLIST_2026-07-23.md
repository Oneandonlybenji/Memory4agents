---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/chat-app-30-day-tooltip-onboarding-strategy.md
source-basename: chat-app-30-day-tooltip-onboarding-strategy.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/CHAT_APP_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CHAT_APP_30_DAY_TOOLTIP_ONBOARDING_STRATEGY — execution checklist

Source report: `chat-app-30-day-tooltip-onboarding-strategy.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/chat-app-30-day-tooltip-onboarding-strategy.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Chat App 30-Day Tooltip Onboarding Strategy — sections: Tooltip Rules; 30-Day Cadence; Retention Logic.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/chat-app-30-day-tooltip-onboarding-strategy.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Tooltip Rules

- [ ] Assess & close: Prioritize tooltips near the inbox, composer, contact context, owner assignment, and follow-up actions.
- [ ] Assess & close: Suppress tips while the user is actively typing, recording, or placing a call.
- [ ] Assess & close: Every tooltip event should include `tooltip_id`, `tooltip_day`, `conversation_state`, `channel_id`, `owner_status`, and `optimization_goal`.

### Phase 3 — Retention Logic

- [ ] Assess & close: If the user sends messages but never assigns owners, show ownership tooltips until assignment happens.
- [ ] Assess & close: If meetings are scheduled but no follow-up is recorded, prioritize day 26 style prompts.
- [ ] Assess & close: If the user opens chat three times without sending, show composer and context-panel tooltips before advanced features.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/chat-app-30-day-tooltip-onboarding-strategy.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
