# Key Stroke Lock Project Linkage Checklist - 2026-07-31

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **14/14 (100%), 0 open.** State: **CLOSED**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Purpose: create a Project Management app project for `sites/keystroke-lock` and keep its SaaS/keylogger niche metadata visible in Projects.

## Scope

- [x] Confirm the source site path, canonical hostname, and current domain attachment status.
  - Evidence: `sites/keystroke-lock/README.md` identifies `sites/keystroke-lock`, intended hostname `keystrokelock.com`, and says the domain is not attached yet.
- [x] Confirm the Project Management backend project/task mutation path.
  - Evidence: `ProjectsEntityWriteController.kt` exposes `POST /backend/projects` and `POST /backend/projects/tasks`; both call `ProjectsStateService` and persist through `projects_state` plus native replacement.
- [x] Create or update a Projects record named `Key Stroke Lock` linked to `sites/keystroke-lock`, niche `saas`, subtype `keylogger`.
  - Evidence: authenticated `POST /backend/projects` created `project-keystroke-lock`; authenticated `POST /backend/projects/tasks` created `t-keystroke-lock-site-linkage`.
- [x] Verify the project and linkage by backend/API or database readback.
  - Evidence: authenticated `GET /backend/projects` returned `source: postgres-projects`, project `project-keystroke-lock`, task `t-keystroke-lock-site-linkage`, and tags `saas`, `keylogger`, `niche-saas-keylogger`, `sites/keystroke-lock`, `keystrokelock.com`.
  - Evidence: authenticated `GET /backend/projects/state` returned `source: postgres-projects`, `updatedAt: 2026-07-31T05:23:41.369067Z`, project refs `site-keystroke-lock` and `niche-saas-keylogger`, and the same linkage task.
- [x] Capture any remaining runtime/domain caveats without overstating public-host proof.
  - Caveat: this proves the local authenticated Project Management backend state, not a public `keystrokelock.com` deployment. The site README still says the intended hostname is not attached.

## Project Members - 2026-07-31

- [x] Confirm the Projects membership attachment path.
  - Evidence: `ProjectMembershipController.kt` exposes `GET/POST /backend/projects/membership/{projectId}/members`; assignment takes a platform `memberUserId` UUID and role `lead`, `member`, or `viewer`.
- [x] Create or confirm platform users for Tim Sweeney, Benji FB Tucker, Stephen Santise, Elizabeth Lindsay, and Daniel Delgiorno in the active workspace.
  - Evidence: local signup created missing user records for Tim Sweeney, Stephen Santise, Elizabeth Lindsay, and Daniel Delgiorno; existing `benji@leadcaravan.com` was preserved. Profile names were normalized for all five users.
- [x] Attach all five users to `project-keystroke-lock` as project members.
  - Evidence: `project_management_project_members` contains `member` rows for all five requested emails under `project-keystroke-lock`.
- [x] Verify the team directory and project membership rows by authenticated backend readback.
  - Evidence: database readback confirmed each requested email has workspace role `member` and project role `member`: Tim Sweeney, Benji FB Tucker, Stephen Santise, Elizabeth Lindsay, and Daniel Delgiorno.
- [x] Remove temporary auth/session artifacts used for local verification.
  - Evidence: no cookie jar or credentials file was written; local API verification kept cookies and generated signup passwords in process memory only.

## 90-Day Offer Validation Roadmap - 2026-07-31

- [x] Add three roadmap stages to `project-keystroke-lock` as Project Management sprints.
  - Evidence: authenticated `GET /backend/projects/state` returned 3 `ksl-offer-validation-stage-*` sprints from `source: postgres-projects`.
- [x] Add offer-validation tasks for objectives, Month 1 offer tests, Month 2 optimization, Month 3 scaling, and Day 30/60/90 decision gates.
  - Evidence: authenticated `GET /backend/projects/state` returned 15 `ksl-90d-*` tasks for `project-keystroke-lock`.
- [x] Break each roadmap task into concrete subtasks.
  - Evidence: authenticated `GET /backend/projects/state` returned 85 subtasks across the 15 roadmap tasks.
- [x] Verify the roadmap by backend/API or database readback.
  - Evidence: authenticated backend state readback returned stage task counts of 6 for Stage 1, 5 for Stage 2, and 4 for Stage 3; direct Postgres counts matched 3 sprints, 15 tasks, and 85 subtasks.
