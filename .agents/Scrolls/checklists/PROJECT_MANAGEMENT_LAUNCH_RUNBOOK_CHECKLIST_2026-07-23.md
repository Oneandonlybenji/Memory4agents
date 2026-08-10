---
status: active
source-report: .agents/reports/app-project-management/PROJECT_MANAGEMENT_LAUNCH_RUNBOOK.md
source-basename: PROJECT_MANAGEMENT_LAUNCH_RUNBOOK.md
category: app-project-management
lane: PMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/PROJECT_MANAGEMENT_LAUNCH_RUNBOOK_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# PROJECT_MANAGEMENT_LAUNCH_RUNBOOK — execution checklist

Source report: `PROJECT_MANAGEMENT_LAUNCH_RUNBOOK.md` (`.agents/reports/app-project-management/PROJECT_MANAGEMENT_LAUNCH_RUNBOOK.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Project Management — Consolidated Launch Runbook — sections: 0. Architecture (verified 2026-06-09); 1. Verified this session (no staging needed); 2. In-repo work still open (doable without credentials); 3. Release gates (run before promoting; no external creds); 4. Compose / local-stack caveat; 5. Needs live staging + credentials (CREDENTIAL_AND_TESTING_PASS); 6. Staging launch-readiness gate; Stale items removed (drift found 2026-06-09).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md` — 3/33 done (9%), name-overlap score 3
  - `.agents/Scrolls/archive/checklists/by-source/design_system/base/checklists/runtime-source/apps/project-management.md` — 1/610 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FEATURE_COMPLETION_CHECKLIST_2026-06-18.md` — 200/217 done (92%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md` — 175/190 done (92%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_MARKET_PARITY_GAPS_CHECKLIST.md` — 45/78 done (58%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-project-management/PROJECT_MANAGEMENT_LAUNCH_RUNBOOK.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] **Live-backend integration tests.** §1 added *contract-level* round-trip/conflict tests with a
- [ ] **README auto-nav generator.** `apps/project-management-app/README.md`'s navigation block is
- [ ] Decide `/projects/github` status: keep "Native transition" or promote to public preview
- [ ] Give `backend` a real Gradle/JDK image so `chat-gateway` actually boots.
- [ ] Validate `project-management` (now `… --cwd apps/project-management-app/src/app dev`, port 3002→3000,
- [ ] Reconcile the `postgres` vs `cold-postgres` naming note in the compose header.
- [ ] `GET /backend/projects` and `/backend/projects/tasks` return `source="postgres-projects"` for saved scopes.
- [ ] `PUT /backend/projects/state` rejects missing/unsupported `CURRENT_PROJECTS_STATE_VERSION`.
- [ ] `baseUpdatedAt` conflict returns `409` with recoverable server state.
- [ ] Native entity writes regenerate the `/backend/projects/state` compatibility payload.
- [ ] CRM refs on projects/tasks survive round trips; deal/agent operations metadata preserved.
- [ ] Lazy backfill `projects_state` → native rows works for an existing workspace.
- [ ] Apply the Projects entity migration set incl. `V96__create_project_management_entities.sql`
- [ ] Confirm backups exist before schema/write-path changes; rehearse restore in a non-prod target.
- [ ] Read-only users see allowed routes without mutation controls.
- [ ] Unpaid/suspended/unauthorized sessions cannot mutate.
- [ ] editor / manager / owner / platform-admin map to expected capabilities.
- [ ] Two orgs and two workspaces cannot read/write/subscribe/infer each other's records.
- [ ] Realtime updates are scoped to the correct workspace.
- [ ] Route/backend/mutation/sync/access-denied events emit with app id `project-management`.
- [ ] Alerts/dashboards wired to `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md`.
- [ ] Production canary: create→update→archive one task through the normal UI/API path.
- [ ] Keep previous frontend artifact pinned until post-launch smoke passes.
- [ ] ops / backend / frontend / support sign-off on the launch window.

### Phase 3 — 0. Architecture (verified 2026-06-09)

- [ ] Assess & close: **Frontend:** `apps/project-management-app/src/app` — Next.js sub-app, current package name `project-management-app`, typechecks clean.
- [ ] Assess & close: **Backend:** the Kotlin/Micronaut **`chat-gateway`** service —
- [ ] Assess & close: **Contract:** `libraries/contracts/projects` (`@wa-aas/projects-contracts`) is authoritative.

### Phase 4 — Stale items removed (drift found 2026-06-09)

- [ ] Assess & close: "Opening projects workspace" loader fix (PROJECT_MANAGEMENT_FINISH): the referenced string no
- [ ] Assess & close: "Resolve `libraries/contracts/projects` vs `apps/app-shell-app/contracts/projects` duplication":
- [ ] Assess & close: "Confirm the projects-backend service routes are live": there is no separate projects-backend

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-project-management/PROJECT_MANAGEMENT_LAUNCH_RUNBOOK.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
