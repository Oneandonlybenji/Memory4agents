---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/creative-app-30-day-tooltip-onboarding-strategy.md
source-basename: creative-app-30-day-tooltip-onboarding-strategy.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/CREATIVE_APP_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CREATIVE_APP_30_DAY_TOOLTIP_ONBOARDING_STRATEGY — execution checklist

Source report: `creative-app-30-day-tooltip-onboarding-strategy.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/creative-app-30-day-tooltip-onboarding-strategy.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Creative App 30-Day Tooltip Onboarding Strategy — sections: Tooltip Rules; 30-Day Cadence; Retention Logic.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/ASTRO_TO_CREATIVE_LANDING_STRATEGY_EXECUTION_2026-06-25.md` — 4/21 done (19%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/creative-app-30-day-tooltip-onboarding-strategy.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Tooltip Rules

- [ ] Assess & close: Start with campaign, audience, and asset setup before channel operations.
- [ ] Assess & close: Treat preview/lab routes as optional exploration unless the user enters them intentionally.
- [ ] Assess & close: Every tooltip event should include `tooltip_id`, `tooltip_day`, `creative_area`, `asset_type`, `campaign_status`, and `optimization_goal`.

### Phase 3 — Retention Logic

- [ ] Assess & close: If users visit channel routes before campaign setup, nudge them back to audience and offer definition.
- [ ] Assess & close: If assets exist without campaigns, show campaign-linking tips.
- [ ] Assess & close: If reporting is viewed before conversion setup, prioritize pixel and conversion event education.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/creative-app-30-day-tooltip-onboarding-strategy.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
