---
status: active
source-report: .agents/reports/app-project-management/from-moved-docs/services/project-management/report-cycler/examples/input/sample-report.md
source-basename: sample-report.md
category: app-project-management
lane: PMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/SAMPLE_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# SAMPLE_REPORT — execution checklist

Source report: `sample-report.md` (`.agents/reports/app-project-management/from-moved-docs/services/project-management/report-cycler/examples/input/sample-report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Sample QA Report — sections: Failed Checks; Follow-Up Actions; Findings.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-project-management/from-moved-docs/services/project-management/report-cycler/examples/input/sample-report.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Fix missing accessible label on the projects task filter.
- [ ] Add regression coverage for the report export action.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-project-management/from-moved-docs/services/project-management/report-cycler/examples/input/sample-report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
