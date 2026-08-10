---
status: active
source-report: .agents/reports/index-reports/Scrolls/indexes/REPORT_DOC_INDEX.report.md
source-basename: REPORT_DOC_INDEX.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/REPORT_DOC_INDEX_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# REPORT_DOC_INDEX_REPORT — execution checklist

Source report: `REPORT_DOC_INDEX.report.md` (`.agents/reports/index-reports/Scrolls/indexes/REPORT_DOC_INDEX.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Report-Doc Index (GYR + checklist completion) — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/index-reports/Scrolls/indexes/REPORT_DOC_INDEX.report.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source of truth & refresh command

- [ ] Assess & close: **Refresh:** `bun run index:refresh -- --only report-doc-index`
- [ ] Assess & close: **Check:** `bun run index:refresh:check -- --only report-doc-index`
- [ ] Assess & close: **Kind:** generated — the file's own header states "_Generated 2026-06-30T22:51:23.669Z by scripts/quality/strategy-report-index.mjs — regenerate with `bun run report:index`._" Note this repo-internal regenerate hint (`bun run report:index`) differs from the batch-assigned refresh command (`bun run index:refresh -- --only report-doc-index`); both target the same generator family but confirm which is current before relying on either name blindly.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/index-reports/Scrolls/indexes/REPORT_DOC_INDEX.report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
