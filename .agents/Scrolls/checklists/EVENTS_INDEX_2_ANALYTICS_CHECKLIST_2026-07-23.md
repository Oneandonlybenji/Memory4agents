---
status: active
source-report: .agents/reports/frontend-and-design/EVENTS_INDEX_2_ANALYTICS.md
source-basename: EVENTS_INDEX_2_ANALYTICS.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2
queued-from: .agents/Scrolls/checklists-queue/EVENTS_INDEX_2_ANALYTICS_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# EVENTS_INDEX_2_ANALYTICS — execution checklist

Source report: `EVENTS_INDEX_2_ANALYTICS.md` (`.agents/reports/frontend-and-design/EVENTS_INDEX_2_ANALYTICS.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Events Index 2 — Analytics / tracking events — sections: Regenerate / verify.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/EVENTS_INDEX_2_ANALYTICS.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/EVENTS_INDEX_2_ANALYTICS.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
