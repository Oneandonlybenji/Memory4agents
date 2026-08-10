---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/app-shell-next-30-day-tooltip-onboarding-strategy.md
source-basename: app-shell-next-30-day-tooltip-onboarding-strategy.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/APP_SHELL_NEXT_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# APP_SHELL_NEXT_30_DAY_TOOLTIP_ONBOARDING_STRATEGY — execution checklist

Source report: `app-shell-next-30-day-tooltip-onboarding-strategy.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/app-shell-next-30-day-tooltip-onboarding-strategy.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** App Shell 30-Day Tooltip Onboarding Strategy — sections: Tooltip Rules; 30-Day Cadence; Retention Logic.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/archive/checklists/by-source/design_system/base/checklists/runtime-source/apps/app-shell-next.md` — 1/2702 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_SHELL_NEXT_WORKING_CHECKLIST.md` — 14/22 done (64%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/current-source/APP_SHELL_NEXT_WORKING_CHECKLIST.md` — 14/22 done (64%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/current-source/APP_SHELL_NEXT_WORKING_CHECKLIST.previous.md` — 8/22 done (36%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/src/app/APP_SHELL_NEXT_WORKING_CHECKLIST.md` — 14/22 done (64%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/app-shell-next-30-day-tooltip-onboarding-strategy.md` and confirm which findings are still true in the current repo — 2026-08-03: this is a rules/strategy doc (tooltip cadence, suppression, funnel-event schema, day-7/day-14 retention nudges), not a code-state findings report — each row is a product-behavior requirement to verify against the tooltip implementation, not a drift claim to re-check. A real tooltip system exists (`apps/app-shell-app/shell_components/OnboardingTooltip.tsx`, `apps/app-shell-app/src/app-shell/onboarding/OnboardingTooltip.tsx`, `apps/app-shell-app/platform/app-shell/src/components/app-shell-tooltip.tsx` + test) so the rules are plausibly checkable, but doing so needs a real behavioral audit against that implementation, which this pass did not do.
- [x] Diff scope against the related checklists above; strike anything they already track — 2026-08-03: the cited related checklists (`APP_SHELL_NEXT_WORKING_CHECKLIST.md` copies, an archived `runtime-source/apps/app-shell-next.md` snapshot at 1/2702) track general App Shell Next work, not tooltip-cadence rules specifically; no overlap found to strike.
- [x] Decide scope: **not executed this pass.** 2026-08-03 (P1-06 lane): flagging this as **live, needs a real feature audit** (compare each Tooltip Rules/Retention Logic row against `OnboardingTooltip.tsx` and the onboarding event pipeline) — left open below rather than spot-flipped without that audit. Note also: this checklist's own frontmatter says `lane: Chatscrolls` while it physically lives in the global `.agents/Scrolls/checklists/` lane and its filename is App-Shell-named — a lane-metadata inconsistency worth the orchestrator's attention, though the file's current location matches this task's own scope rule (App-Shell-named filename in an active global lane), so it was not moved.

### Phase 2 — Tooltip Rules

- [ ] Assess & close: Trigger one primary tooltip per session, with a maximum of three secondary nudges.
- [ ] Assess & close: Do not show purchase-oriented tips after a successful checkout unless they point to activation or retention.
- [ ] Assess & close: Suppress tips while auth, checkout, or profile save requests are pending.
- [ ] Assess & close: Every tooltip event should include `tooltip_id`, `tooltip_day`, `route_section`, `funnel_name`, `conversion_stage`, and `optimization_goal`.

### Phase 3 — Retention Logic

- [ ] Assess & close: If the user has not completed onboarding by day 7, prioritize `shell.onboarding.step_viewed`, `shell.onboarding.step_advanced`, and `shell.onboarding.deferred` nudges.
- [ ] Assess & close: If the user completed purchase but has no app activity within 48 hours, show post-purchase activation tips on launchpad and onboarding.
- [ ] Assess & close: If the user has active app usage but no team invite by day 14, shift tips toward collaboration and ownership.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/app-shell-next-30-day-tooltip-onboarding-strategy.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
