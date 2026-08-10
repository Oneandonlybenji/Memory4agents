---
status: active
source-report: .agents/reports/index-reports/Scrolls/indexes/CHECKLIST_RYG_YELLOW_RED_LIST_2026-06-30.report.md
source-basename: CHECKLIST_RYG_YELLOW_RED_LIST_2026-06-30.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/CHECKLIST_RYG_YELLOW_RED_LIST_2026_06_30_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CHECKLIST_RYG_YELLOW_RED_LIST_2026_06_30_REPORT — execution checklist

Source report: `CHECKLIST_RYG_YELLOW_RED_LIST_2026-06-30.report.md` (`.agents/reports/index-reports/Scrolls/indexes/CHECKLIST_RYG_YELLOW_RED_LIST_2026-06-30.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Checklist RYG Yellow And Red List (2026-06-30) — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/index-reports/Scrolls/indexes/CHECKLIST_RYG_YELLOW_RED_LIST_2026-06-30.report.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source of truth & refresh command

- [ ] Assess & close: **Refresh:** `bun run index:check:write`
- [ ] Assess & close: **Check:** `bun run index:check`
- [ ] Assess & close: **Kind:** generated snapshot, dated in both its filename (2026-06-30) and its stamped source-generation timestamp (2026-06-27) — these two dates don't match each other, which itself signals this file is a point-in-time export rather than a live view.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/index-reports/Scrolls/indexes/CHECKLIST_RYG_YELLOW_RED_LIST_2026-06-30.report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
