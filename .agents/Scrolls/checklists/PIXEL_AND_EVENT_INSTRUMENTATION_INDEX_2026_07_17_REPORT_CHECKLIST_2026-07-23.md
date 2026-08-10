---
status: active
source-report: .agents/reports/index-reports/knowledge-base/Scrolls/indexes/PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026-07-17.report.md
source-basename: PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026-07-17.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026_07_17_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026_07_17_REPORT — execution checklist

Source report: `PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026-07-17.report.md` (`.agents/reports/index-reports/knowledge-base/Scrolls/indexes/PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026-07-17.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026-07-17 — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/pixel-and-event-instrumentation-strategy-execution-checklist-2026-07-17.md` — 60/203 done (30%), name-overlap score 3
  - `.agents/Scrolls/checklists/pixel-and-event-instrumentation-index-audit-2026-07-17.md` — 10/10 done (100%), name-overlap score 3
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/index-reports/knowledge-base/Scrolls/indexes/PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026-07-17.report.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source of truth & refresh command

- [ ] Assess & close: **Refresh:** `bun run index:check:write`
- [ ] Assess & close: **Check:** `bun run index:check`
- [ ] Assess & close: **Kind:** cataloged (owner: agents)

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/index-reports/knowledge-base/Scrolls/indexes/PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026-07-17.report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
