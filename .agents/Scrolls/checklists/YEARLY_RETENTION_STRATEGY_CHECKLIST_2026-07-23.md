---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/yearly-retention-strategy.md
source-basename: yearly-retention-strategy.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/YEARLY_RETENTION_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# YEARLY_RETENTION_STRATEGY — execution checklist

Source report: `yearly-retention-strategy.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/yearly-retention-strategy.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Yearly Retention Strategy — sections: Objective; Retention Principles; Year One Lifecycle; Monthly Retention Cadence; App-Specific Retention Loops; Retention Tooltip Strategy; Event Taxonomy; Health Scoring.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/yearly-retention-strategy.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Retention Principles

- [ ] Assess & close: Anchor every retention play to a real job completed inside an app.
- [ ] Assess & close: Move users from setup to habit before asking for expansion.
- [ ] Assess & close: Use cross-app handoffs only when they reduce work, not as generic discovery.
- [ ] Assess & close: Treat team invites, integrations, repeat sessions, and saved defaults as retention infrastructure.
- [ ] Assess & close: Measure both activity and quality: a user returning to clean up bad data is not the same as a user returning to advance work.

### Phase 3 — Event Taxonomy

- [ ] Assess & close: `retention_phase`
- [ ] Assess & close: `retention_month`
- [ ] Assess & close: `retention_play`
- [ ] Assess & close: `primary_app`
- [ ] Assess & close: `workflow_area`
- [ ] Assess & close: `habit_signal`
- [ ] Assess & close: `risk_signal`
- [ ] Assess & close: `expansion_signal`

### Phase 4 — Reporting Dashboard

- [ ] Assess & close: Which app is the account’s primary habit?
- [ ] Assess & close: Which workflows repeat weekly?
- [ ] Assess & close: Which team members are active, blocked, or missing?
- [ ] Assess & close: Which integrations reduce manual work?
- [ ] Assess & close: Which data objects are stale or unowned?
- [ ] Assess & close: Which outcomes can be shown before renewal?
- [ ] Assess & close: Which expansion path is justified by actual usage?

### Phase 5 — Implementation Notes

- [ ] Assess & close: Connect this strategy to the 30-day tooltip docs in `docs/onboarding-tooltips/`.
- [ ] Assess & close: Start with read-only tracking and tooltip strategy before adding automated lifecycle messaging.
- [ ] Assess & close: Keep yearly retention prompts account-aware: a finance-heavy account should not receive creative-first retention prompts unless usage supports it.
- [ ] Assess & close: Build renewal summaries from platform events, app-specific activity, and saved user context rather than static marketing copy.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/yearly-retention-strategy.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
