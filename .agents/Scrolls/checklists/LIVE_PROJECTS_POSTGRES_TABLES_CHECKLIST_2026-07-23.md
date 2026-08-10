---
status: active
source-report: .agents/reports/app-project-management/from-moved-docs/apps/project-management-app/db/postgres-schema/live-projects-postgres-tables.md
source-basename: live-projects-postgres-tables.md
category: app-project-management
lane: PMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/LIVE_PROJECTS_POSTGRES_TABLES_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# LIVE_PROJECTS_POSTGRES_TABLES — execution checklist

Source report: `live-projects-postgres-tables.md` (`.agents/reports/app-project-management/from-moved-docs/apps/project-management-app/db/postgres-schema/live-projects-postgres-tables.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Live Projects Postgres Table Catalog — sections: personal_airtable.tasks; public.projects_state.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/projects-swarm-activity-ledger-postgres-checklist-2026-07-22.md` — 0/8 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-project-management/from-moved-docs/apps/project-management-app/db/postgres-schema/live-projects-postgres-tables.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — personal_airtable.tasks

- [ ] Assess & close: Rows: 39
- [ ] Assess & close: Columns: 72

### Phase 3 — public.projects_state

- [ ] Assess & close: Columns: 7

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-project-management/from-moved-docs/apps/project-management-app/db/postgres-schema/live-projects-postgres-tables.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
