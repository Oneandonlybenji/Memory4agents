---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/quarterly-retention-strategy.md
source-basename: quarterly-retention-strategy.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/QUARTERLY_RETENTION_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# QUARTERLY_RETENTION_STRATEGY — execution checklist

Source report: `quarterly-retention-strategy.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/quarterly-retention-strategy.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Quarterly Retention Strategy — sections: Objective; Quarterly Retention Principles; 90-Day Lifecycle; Quarterly Cadence; App-Specific Quarterly Plays; Quarterly Tooltip Strategy; Event Taxonomy; Quarterly Health Score.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/quarterly-retention-strategy.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Quarterly Retention Principles

- [ ] Assess & close: Every quarter should have one primary app habit and one secondary expansion path.
- [ ] Assess & close: Start with health and usage proof before recommending more features.
- [ ] Assess & close: Use quarterly prompts to clean stale data, refresh team ownership, and reconnect integrations.
- [ ] Assess & close: Keep the quarter measurable: one business outcome, one workflow metric, and one risk metric per account.

### Phase 3 — Event Taxonomy

- [ ] Assess & close: `retention_phase`
- [ ] Assess & close: `retention_quarter`
- [ ] Assess & close: `retention_week`
- [ ] Assess & close: `quarter_focus`
- [ ] Assess & close: `primary_app`
- [ ] Assess & close: `workflow_area`
- [ ] Assess & close: `quarter_health_score`
- [ ] Assess & close: `risk_signal`

### Phase 4 — Reporting Dashboard

- [ ] Assess & close: What is the account’s quarter focus?
- [ ] Assess & close: Which app is the primary retention habit?
- [ ] Assess & close: Did the user complete three active weeks?
- [ ] Assess & close: What workflow deepened this quarter?
- [ ] Assess & close: Which stale data, sync, owner, or integration risks remain?
- [ ] Assess & close: Which teammate or role should be added next?
- [ ] Assess & close: What is the recommended next-quarter focus?

### Phase 5 — Implementation Notes

- [ ] Assess & close: Connect this doc to the 30-day onboarding tooltip docs and the yearly retention strategy.
- [ ] Assess & close: Use quarterly prompts for account-level planning, not granular daily education.
- [ ] Assess & close: A quarter can close as `keep`, `expand`, `repair`, or `retire` for each active workflow.
- [ ] Assess & close: Renewal planning should consume quarterly recaps so month 12 does not require rebuilding the value story from scratch.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/quarterly-retention-strategy.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
