# Key Stroke Lock Workspace Transfer Checklist - 2026-07-31

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **7/7 (100%), 0 open.** State: **CLOSED**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Scope: Move `project-keystroke-lock` and its Project Management-owned records out of the shared Lead Caravan workspace into a dedicated workspace, preserving project data and project members.

Target project:

- `project-keystroke-lock` / Key Stroke Lock

Target organization:

- Lead Caravan (`9f670186-97c6-4a5e-bebd-699afb1ae046`)

Requested roles:

- Benji FB Tucker (`benji@leadcaravan.com`) as workspace account manager.
- Tim Sweeney (`tsweeney@windmillvitamins.com`) as client point of contact.

## Execution

- [x] Confirm source project scope, project-linked row counts, and available role representation.
  - Evidence: `project-keystroke-lock` was in Lead Caravan / Benjilee94 Workspace. Linked native PM counts before transfer: 1 project, 16 tasks, 87 subtasks, 3 sprints, 5 project members, 0 dependencies, 0 comments, 0 attachments, 0 time entries, 0 saved views, 0 workflow/collaboration rows. Workspace role strings support Projects access as `manager` / `member`; project member role supports `lead` / `member` / `viewer`.
- [x] Create or reuse a dedicated Key Stroke Lock workspace under Lead Caravan.
  - Evidence: created workspace `Key Stroke Lock` (`0c4c921a-aed4-4c14-a38c-7fc7f6c8d8fa`) under Lead Caravan with `created_by_user_id = c3b865c8-584f-4b2f-951e-acd9770c524d` (Benji FB Tucker).
- [x] Move the project and every linked PM/collaboration record to the dedicated workspace.
  - Evidence: `project_management_projects.workspace_id` for `project-keystroke-lock` now reads `0c4c921a-aed4-4c14-a38c-7fc7f6c8d8fa`. Linked native rows now in the new workspace: 1 project, 16 tasks, 87 subtasks, 3 sprints, 5 project members. Project-linked comments, dependencies, time entries, attachments, saved views, agent runs, workflow, and collaboration rows were zero before transfer and were included in the transfer predicates.
- [x] Ensure project participants are workspace members in the dedicated workspace.
  - Evidence: new workspace has 5 workspace memberships for the Key Stroke Lock project participants.
- [x] Represent Benji as the workspace account manager and Tim as the client point of contact with the strongest available structured fields.
  - Evidence: Benji's workspace membership role is `manager`. Tim's `project_management_project_members.role` for `project-keystroke-lock` is `lead`, assigned by Benji. The schema does not currently expose dedicated `account_manager_user_id` or `client_point_of_contact_user_id` columns, so these are represented through the existing role fields and a workspace activity log.
- [x] Verify old workspace no longer owns Key Stroke Lock rows and new workspace reads back complete project data.
  - Evidence: old workspace (`f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`) now has 0 Key Stroke Lock project rows, 0 Key Stroke Lock task rows, and 0 linked Key Stroke Lock subtask rows. The `projects_state` bridge was split and rebuilt: old bridge contains 0 `project-keystroke-lock` references; new bridge has 1 project, 16 tasks, 87 nested subtasks, and 3 sprints.
- [x] Record runtime/API proof and any schema limitations.
  - Evidence: Docker Compose shows `wa-aas-backend` and `wa-aas-postgres` healthy; unauthenticated `GET http://127.0.0.1:8080/backend/session/check` returned expected `401 Unauthorized`, proving the backend route is live but not an authenticated Benji browser/API read. Authenticated Benji UI proof was not run because no Benji session credentials were available in this turn.
