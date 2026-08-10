---
status: active
source-report: .agents/reports/index-reports/reports/frontend-and-design/component-index/INDEX.report.md
source-basename: INDEX.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/REPORTS_REPORTS_FRONTEND_AND_DESIGN_COMPONENT_INDEX_INDEX_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# REPORTS_REPORTS_FRONTEND_AND_DESIGN_COMPONENT_INDEX_INDEX_REPORT — execution checklist

Source report: `INDEX.report.md` (`.agents/reports/index-reports/reports/frontend-and-design/component-index/INDEX.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Repo Component Index — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/index-reports/reports/frontend-and-design/component-index/INDEX.report.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source of truth & refresh command

- [ ] Assess & close: **Refresh:** `bun run index:check:write`
- [ ] Assess & close: **Check:** `bun run index:check`
- [ ] Assess & close: **Kind:** generated — the file itself documents its own regeneration path (re-run the `component-index` workflow at `scratchpad/component-index.workflow.js`, then `scratchpad/assemble.py` to restitch `by-area/` + this index), which is distinct from the batch-supplied `index:check`/`index:check:write` commands. Both may be relevant: the workflow/assemble script produces the content; `index:check(:write)` is presumably the repo-wide link-integrity pass that also covers this index.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/index-reports/reports/frontend-and-design/component-index/INDEX.report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
