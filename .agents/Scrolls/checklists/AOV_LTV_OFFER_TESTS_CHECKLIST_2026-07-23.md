---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/aov-ltv-offer-tests.md
source-basename: aov-ltv-offer-tests.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/AOV_LTV_OFFER_TESTS_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# AOV_LTV_OFFER_TESTS — execution checklist

Source report: `aov-ltv-offer-tests.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/aov-ltv-offer-tests.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** AOV to LTV Offer Tests — sections: Measurement Rules; Offer 1: Annual Core Workspace Prepay; Offer 2: 90-Day Activation Sprint; Offer 3: Multi-App Operating Bundle; Offer 4: Team Expansion Pack; Offer 5: Quarterly Growth and Operations Retainer; Test Ladder; Decision Matrix.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/aov-ltv-offer-tests.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Measurement Rules

- [ ] Assess & close: AOV metric: first checkout value, including setup, annual prepay, seats, bundles, and add-ons.
- [ ] Assess & close: LTV metric: retained gross revenue over 12 months, expansion revenue, and renewal probability.
- [ ] Assess & close: Primary conversion events: `shell.pricing.plan.selected`, `shell.cart.checkout.started`, `shell.checkout.status.resolved`, `shell.checkout.onboarding.opened`, `shell.onboarding.completed`.
- [ ] Assess & close: Primary retention events: `retention.quarter_focus.selected`, `retention.weekly_review.completed`, `retention.saved_workflow.created`, `retention.quarter_value_recap.viewed`, `retention.renewal_summary.viewed`.
- [ ] Assess & close: Test one major lever at a time per traffic segment. Keep all other levers fixed for clean attribution.

### Phase 3 — Test Ladder

- [ ] Assess & close: 90-Day Activation Sprint
- [ ] Assess & close: Annual Core Workspace Prepay
- [ ] Assess & close: Team Expansion Pack
- [ ] Assess & close: Multi-App Operating Bundle
- [ ] Assess & close: Quarterly Growth and Operations Retainer
- [ ] Assess & close: Can users pay more upfront when activation help is clear?
- [ ] Assess & close: Do multi-app and team packages increase retained usage without hurting activation?
- [ ] Assess & close: Does a quarterly operating cadence create enough value to justify the longest LTV motion?

### Phase 4 — Recommended Starting Test

- [ ] Assess & close: `90-Day Activation Sprint` for buyers who need help getting live.
- [ ] Assess & close: `Annual Core Workspace Prepay` for buyers who know their first workflow.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/aov-ltv-offer-tests.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
