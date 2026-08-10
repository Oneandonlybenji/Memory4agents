---
status: active
source-report: .agents/reports/app-project-management/from-moved-docs/apps/project-management-app/db/postgres-schema/live-projects-airtable-fields.md
source-basename: live-projects-airtable-fields.md
category: app-project-management
lane: PMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/LIVE_PROJECTS_AIRTABLE_FIELDS_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# LIVE_PROJECTS_AIRTABLE_FIELDS — execution checklist

Source report: `live-projects-airtable-fields.md` (`.agents/reports/app-project-management/from-moved-docs/apps/project-management-app/db/postgres-schema/live-projects-airtable-fields.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Live Projects Airtable Field Catalog — sections: Tasks (tblbCGiyJ6WBJZj8n).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-project-management/from-moved-docs/apps/project-management-app/db/postgres-schema/live-projects-airtable-fields.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Tasks (tblbCGiyJ6WBJZj8n)

- [ ] Assess & close: Slug: `tasks`
- [ ] Assess & close: Postgres table: `tasks`
- [ ] Assess & close: Primary field ID: `fldc0PU1dpipWUEtP`
- [ ] Assess & close: Fields: 69
- [ ] Assess & close: Records: 39

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-project-management/from-moved-docs/apps/project-management-app/db/postgres-schema/live-projects-airtable-fields.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
