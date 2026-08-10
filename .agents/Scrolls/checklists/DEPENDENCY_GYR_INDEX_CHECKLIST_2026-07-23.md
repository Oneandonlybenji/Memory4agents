---
status: active
source-report: .agents/reports/platform-and-devops/DEPENDENCY_GYR_INDEX.md
source-basename: DEPENDENCY_GYR_INDEX.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2
queued-from: .agents/Scrolls/checklists-queue/DEPENDENCY_GYR_INDEX_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# DEPENDENCY_GYR_INDEX — execution checklist

Source report: `DEPENDENCY_GYR_INDEX.md` (`.agents/reports/platform-and-devops/DEPENDENCY_GYR_INDEX.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Dependency GYR Index — sections: Status legend (version freshness); 🔴 Major behind / deprecated; 🟡 Minor / patch behind; ⚪ Unknown / not resolvable; 🟢 Up to date; Full alphabetical index (external); Internal / workspace packages (not version-tracked).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/DEPENDENCY_GYR_INDEX.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/DEPENDENCY_GYR_INDEX.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
