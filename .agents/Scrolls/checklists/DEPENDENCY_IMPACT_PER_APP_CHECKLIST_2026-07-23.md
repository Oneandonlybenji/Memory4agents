---
status: active
source-report: .agents/reports/strategy-and-assessments/DEPENDENCY_IMPACT_PER_APP.md
source-basename: DEPENDENCY_IMPACT_PER_APP.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2
queued-from: .agents/Scrolls/checklists-queue/DEPENDENCY_IMPACT_PER_APP_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# DEPENDENCY_IMPACT_PER_APP — execution checklist

Source report: `DEPENDENCY_IMPACT_PER_APP.md` (`.agents/reports/strategy-and-assessments/DEPENDENCY_IMPACT_PER_APP.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Dependency Impact — Per-App Breakdown — sections: App / layer sizes (files with imports); Top dependencies within each app; Dependency × App matrix (files touched); Single-app dependencies (used in exactly one app/layer).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/DEPENDENCY_IMPACT_PER_APP.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/DEPENDENCY_IMPACT_PER_APP.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
