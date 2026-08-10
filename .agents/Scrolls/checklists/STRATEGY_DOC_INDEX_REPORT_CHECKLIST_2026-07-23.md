---
status: active
source-report: .agents/reports/index-reports/Scrolls/indexes/STRATEGY_DOC_INDEX.report.md
source-basename: STRATEGY_DOC_INDEX.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/STRATEGY_DOC_INDEX_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# STRATEGY_DOC_INDEX_REPORT — execution checklist

Source report: `STRATEGY_DOC_INDEX.report.md` (`.agents/reports/index-reports/Scrolls/indexes/STRATEGY_DOC_INDEX.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Strategy Doc Index — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/index-reports/Scrolls/indexes/STRATEGY_DOC_INDEX.report.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source of truth & refresh command

- [ ] Assess & close: **Refresh:** `bun run index:check:write` (per this batch's assignment; the doc's own header additionally names `bun run strategy:verify -- --write` as its dedicated generator)
- [ ] Assess & close: **Check:** `bun run index:check` (doc header also names `bun run strategy:verify -- --horizon week|month|quarter|year` for drift tracking)
- [ ] Assess & close: **Kind:** Generated (auto-built table) with a hand-maintained companion ratings file (`strategy-impl-ratings.json`) for the implementation-GYR column.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/index-reports/Scrolls/indexes/STRATEGY_DOC_INDEX.report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
