# Benji All Projects Visibility Checklist - 2026-07-31

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **5/5 (100%), 0 open.** State: **CLOSED**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Scope: Attach the complete active Project Management project set to Benji's organization/workspace visibility without moving tenant ownership or weakening access policy.

Target user:

- Benji FB Tucker, `benji@leadcaravan.com`

Target scope:

- Organization: Lead Caravan (`9f670186-97c6-4a5e-bebd-699afb1ae046`)
- Workspace: Benjilee94 Workspace (`f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`)

## Execution

- [x] Confirm PM access model and table ownership before mutation.
  - Evidence: `ProjectsAccessPolicy.hasElevatedProjectReach` and `ProjectsFrontendReadService.gateByMembership` show non-elevated overview reads are filtered by `project_management_project_members`; privileged roles keep broad in-scope reach.
- [x] Inspect live project scopes and Benji's current memberships.
  - Evidence: live Postgres readback showed 58 active project rows across two scopes, 40 distinct project IDs total, and all distinct IDs already represented in Lead Caravan / Benjilee94 Workspace. Benji had 1 explicit project membership before this pass.
- [x] Insert missing Benji membership rows for every active Lead Caravan project.
  - Evidence: insert-only SQL transaction created 39 missing `project_management_project_members` rows and preserved the existing `project-keystroke-lock` membership row.
- [x] Verify Benji has membership on every active Lead Caravan project row and that distinct project coverage is complete.
  - Evidence: live Postgres readback showed `lead_caravan_active_projects=40`, `distinct_active_projects=40`, `local_test_missing_from_lead_caravan=0`, `benji_covered=40`, `missing=0`, and all 40 rows have role `member`.
- [x] Capture scoped status and note runtime/browser proof limits.
  - Evidence: `project_management_projects` has no native `type` / `category` column. Lead Caravan scope currently has `state_project_groups=0`, `native_task_templates=0`, and `native_saved_views=0`, so this pass grants project visibility only; it does not create template/client/internal project classification filters.
  - Evidence: `http://127.0.0.1:3000/projects/` is reachable and returns the expected login redirect when unauthenticated.
