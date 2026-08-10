# Projects Client Weekly Reporting Fields Audit - 2026-07-29

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **8/8 (100%), 0 open.** State: **CLOSED**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Source report: [PROJECTS_CLIENT_WEEKLY_REPORTING_FIELDS_AUDIT_2026-07-29.md](../../../../../reports/app-project-management/PROJECTS_CLIENT_WEEKLY_REPORTING_FIELDS_AUDIT_2026-07-29.md)

## Scope

Identify the report routes currently available in Projects, inspect the Figma `Weekly Reporting ` frame from the Lead Caravan deck, and record the fields that should drive client weekly/monthly reports.

## Checklist

- [x] Read repo instructions and Projects ownership context.
- [x] Search existing PM checklists for matching report/client-reporting work.
- [x] Inspect the Figma file URL and locate the `Weekly Reporting ` frame.
- [x] Extract readable field signals from the Figma weekly reporting slide frames.
- [x] Inspect current Projects report routes, report form fields, route contracts, navigation, API helper, and database migration.
- [x] Compare current repo fields against the Figma weekly/client reporting field needs.
- [x] Publish the durable report in `.agents/reports/app-project-management/`.
- [x] Verify the new artifact links and line references.

## Findings Summary

- Current routed reports: `/projects/reports/eod`, `/projects/reports/weekly`, `/projects/reports/monthly`.
- Current weekly payload fields: `wins`, `risks`, `teamHealth`, `nextWeekPriorities`.
- Figma weekly reporting wants a richer client report: client/report metadata, summary, feedback needed, goals/objectives, status buckets (`in review`, `in queue`, `active`, `completed`), week-over-week metrics, next-milestone goal-vs-actual metrics, risks/wins/priorities, and supporting links.
- Backend storage is `project_management_team_reports.payload_json`, so the next implementation can standardize frontend payload shape without an immediate table migration. A client-facing contract should add typed validation before launch.
