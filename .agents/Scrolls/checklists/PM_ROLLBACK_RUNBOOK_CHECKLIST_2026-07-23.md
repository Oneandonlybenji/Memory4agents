---
status: active
source-report: .agents/reports/app-project-management/from-moved-docs/apps/project-management-app/PM_ROLLBACK_RUNBOOK.md
source-basename: PM_ROLLBACK_RUNBOOK.md
category: app-project-management
lane: PMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/PM_ROLLBACK_RUNBOOK_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# PM_ROLLBACK_RUNBOOK — execution checklist

Source report: `PM_ROLLBACK_RUNBOOK.md` (`.agents/reports/app-project-management/from-moved-docs/apps/project-management-app/PM_ROLLBACK_RUNBOOK.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Projects Rollback Runbook — sections: State Contract; Entity Writes; Launch Checks.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-project-management/from-moved-docs/apps/project-management-app/PM_ROLLBACK_RUNBOOK.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — State Contract

- [ ] Assess & close: Treat `CURRENT_PROJECTS_STATE_VERSION` as the persisted Projects state contract.
- [ ] Assess & close: If a deploy changes the state shape, verify older payloads normalize before release.
- [ ] Assess & close: If state normalization fails after release, roll back the app and backend together so clients and persisted payloads agree.

### Phase 3 — Entity Writes

- [ ] Assess & close: Verify `POST /backend/projects` creates a project without corrupting the full Projects state payload.
- [ ] Assess & close: Verify `PUT /backend/projects/:projectId` updates only the selected project and preserves related tasks.
- [ ] Assess & close: Verify `DELETE /backend/projects/tasks/:taskId` removes the task and leaves project metadata intact.

### Phase 4 — Launch Checks

- [ ] Assess & close: Run `bun run check:projects-launch-readiness` before promoting a Projects build.
- [ ] Assess & close: Confirm production data comes from the live Projects backend, not `offline-mock`.
- [ ] Assess & close: Confirm fallback responses remain visibly degraded when the source is `not-yet-implemented`.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-project-management/from-moved-docs/apps/project-management-app/PM_ROLLBACK_RUNBOOK.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
