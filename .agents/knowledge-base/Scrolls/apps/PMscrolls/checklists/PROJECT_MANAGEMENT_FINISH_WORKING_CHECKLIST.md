# Project Management Finish Working Checklist

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **34/64 (53%), 30 open.** State: **active**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Last updated: 2026-06-06

Goal: finish the active Project Management app so it can be proven through App Shell with authenticated `postgres-projects` data, real mutation persistence, and clean launch gates.

## Current Scope

- [x] Treat `apps/project-management-app/src/app` as the active app.
- [x] Treat `projects_pages` and other prototypes as non-production evidence.
- [x] Keep App Shell/auth/billing ownership out of Project Management code.
- [x] Require live backend proof for "working as intended"; static page render and mocked browser smoke are not enough.

## Completed In This Pass

- [x] Fixed the current Project Management app lint blockers from the launch gate:
  - `apps/project-management-app/src/app/lib/scrolls-approvals.ts`
  - `apps/project-management-app/src/app/project_mangement_components/ScrollsLibraryPage.tsx`
  - `apps/project-management-app/src/features/projects-state/api.ts`
- [x] Closed the launch-readiness probe gap so `/backend/projects/state` requires `source: "postgres-projects"` like overview and tasks.
- [x] Confirmed app-local launch readiness passes without build:
  - `bun run check:projects-launch-readiness -- --skip-build --json`
  - `projects-lint`: pass
  - `projects-types`: pass
  - `projects-tests`: pass, 126 tests
- [x] Confirmed full app-local launch readiness passes with build:
  - `bun run check:projects-launch-readiness -- --json`
  - `projects-lint`: pass
  - `projects-types`: pass
  - `projects-build`: pass
  - `projects-tests`: pass, 126 tests
- [x] Confirmed the launch-readiness probe unit test passes after state-source enforcement:
  - `bun test apps/app-shell-next/platform-ops/scripts/quality/check-projects-launch-readiness.test.ts`
  - 5 tests passed
  REGRESSION NOTE 2026-08-01 — the cited test path does not exist at HEAD: `apps/app-shell-next/platform-ops/scripts/quality/check-projects-launch-readiness.test.ts` is absent. The real file is `services/App-Shell/platform-ops/scripts/quality/check-projects-launch-readiness.test.ts`. PM_PRODUCTION_CHECKLIST cites the correct path for the same file, so these two checklists disagree — reconcile before trusting either. Left checked deliberately — reopening is the conductor's call.
- [x] Confirmed the frontend has native entity API helpers for projects, tasks, comments, subtasks, dependencies, and time entries.
- [x] Reopened Docker runtime and confirmed the core services are now locally provable:
  - `docker compose -f launch/compose.yaml ps -a` reports `backend` healthy, `app-shell` up, and `project-management` up.
  - `http://127.0.0.1:3003/projects/` returns HTTP 200 from the rebuilt Project Management container.
  - `http://127.0.0.1:3000/backend/projects/state` and direct PM `/backend/projects/state` both return HTTP 200 with `source: "postgres-projects"` after App Shell restart.
- [x] Repaired the mocked Projects browser smoke harness and reran it successfully:
  - `node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts`
  - Result: 22 passed, 3 live-only tests skipped.
- [x] Repaired direct live Projects browser smoke for sparse state and CSRF writes:
  - `PROJECTS_E2E_USE_MOCKS=0 PROJECTS_E2E_BASE_URL=http://127.0.0.1:3003 PROJECTS_E2E_NO_WEBSERVER=1 PROJECTS_E2E_STORAGE_STATE=/tmp/pm-storage-state.json node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts --project=desktop-chrome --grep "project management live backend staging smoke"`
  - Result: 3 passed.

## App-Local Finish Items

- [x] Rerun `bun run check:projects-launch-readiness -- --skip-build --json` after this lint cleanup and record the result here.
- [x] Rerun the full `bun run check:projects-launch-readiness -- --json` with build enabled and record the result here.
- [x] Decide whether the main Project context should call fine-grained entity routes for comments, subtasks, dependencies, and time entries instead of whole-task `PUT /backend/projects/tasks/:taskId`.
  Decision: keep whole-task task-detail updates as the current UI path until live backend round-trip proof is available; fine-grained helpers remain API coverage and future optimization points.
- [x] Rerun the mocked browser route suite and verify it is clean.
  Evidence: `node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts` returned 22 passed, 3 skipped.
- [ ] Add coverage proving whole-task updates round-trip comments, subtasks, and dependencies against the live backend.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). The previous annotation's premise ("requires a CSRF-bearing authenticated session, which this repo cannot issue") is **measured false** — a CSRF-bearing authenticated session IS issuable through `/api/auth/csrf` + `/api/auth/login`, see Evidence 2026-08-01 under Required Live Proof. Remaining prerequisite is now **a disposable / non-production database + write authorization**: a round-trip test must write, and the reachable database is the live one holding 39 projects / 1952 tasks.
- [ ] Add coverage proving time-entry routes round-trip against the live backend.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Same corrected prerequisite as the row above (disposable DB + write authorization; the session exists). Routes confirmed to exist: `POST /backend/projects/time-entries`, `PUT|DELETE /backend/projects/time-entries/{entryId}` on `ProjectsEntityWriteController`.
- [ ] Add or update frontend integration tests around conflict handling for native entity mutations, especially task-detail saves.
  TRIAGE 2026-08-01 — category A (tractable NOW, outside this triage partition). Conflict handling can be exercised against a mocked `409` response — it does not need a live backend, unlike the two rows above. Work belongs in `apps/project-management-app/src/features/**` and must assert BEHAVIOUR (state after a 409), never source text. Owner: PM frontend owner.

## Full-Stack Runtime Blockers

- [x] Fix backend health so `docker compose -f launch/compose.yaml ps -a` reports backend healthy, not only `health: starting`.
- [ ] Fix App Shell route handoff so `/projects` leaves the "Opening projects workspace" loader and renders the Project Management app through port 3000.
  Current evidence: direct Project Management browser smoke passes on port 3003, App Shell backend proxies return HTTP 200, but App Shell Playwright route checks on port 3000 time out waiting for `Dashboard`/`Tasks` while the page remains on `Opening projects workspace`.
  Additional evidence captured 2026-06-06:
  - App Shell dev proxy work in `apps/app-shell-next/src/app/dev.mjs` now runs shell Next on internal port 4000 and reserves port 3000 for a dev proxy, with direct `/projects` HTTP routing to the Project Management dev server target.
  - Authenticated direct PM browser diagnostics against `http://127.0.0.1:3003/projects/` render the dashboard and receive Next HMR frames.
  - Authenticated App Shell browser diagnostics against `http://127.0.0.1:3000/projects/` still load only the initial PM Next scripts and remain on `Opening projects workspace`.
  - Raw PM websocket handshakes to `127.0.0.1:3003/projects/_next/webpack-hmr` return the expected Next `sync` and `isrManifest` frames even with shell-style host/origin headers.
  - Raw App Shell websocket handshakes to `127.0.0.1:3000/projects/_next/webpack-hmr` return no bytes, so the remaining blocker is the App Shell dev websocket tunnel, not the PM app bundle or backend data.
  TRIAGE 2026-08-01 — category C. App Shell owns this. The measured blocker recorded in the evidence below is the App Shell dev websocket tunnel (`:3000/projects/_next/webpack-hmr` returns no bytes while `:3003` returns proper Next frames) — that is shell proxy work, not Projects work. CROSS-CHECKLIST INCONSISTENCY: PM_PRODUCTION_CHECKLIST's Session Update 2026-06-08 reclassified this same issue as DEV-ONLY and explicitly NOT launch-blocking (production passthrough returns 200), while this file still carries it as a Full-Stack Runtime Blocker. The two files must be reconciled by the conductor before either is trusted.
  RE-MEASURED 2026-08-01 (authenticated, curl): the symptom has **changed shape and is currently worse** — `:3000/projects/` now returns **HTTP 500**, not a 200 stuck on the loader. The response is the generic Next `_error` page with no message in the body, so no cause is asserted here. Same session, same moment: `:3000/workspace/projects` → 200, `:3003/projects/` → 200, `:3003/projects/tasks` → 200, `:3003/projects/data` → 200, and all `/backend/projects*` proxies through `:3000` → 200. So the failure is confined to the shell's `/projects` route handoff; the PM app and the backend proxy are both healthy. A peer agent in this shared tree reported an in-flight app-registry edit ("Registry app crm is onboardingRequired but not enabled") around the same window — treat the 500 as possibly transient tree state and re-measure before acting. Category C either way: App Shell owns it.
- [x] Fix Project Management dev-origin handling so Docker/host access does not block Next dev resources from `host.docker.internal`.
- [x] Fix Projects dev-server readiness for `http://127.0.0.1:3003/projects/?lab=true&seed=true` so the mocked browser smoke can start.
- [x] Start Project Management and App Shell containers cleanly through `launch/compose.yaml`.
- [x] Confirm the correct Docker backend target remains `PROJECTS_DEV_BACKEND_TARGET=http://backend:8080`.

## Required Live Proof

- [x] Authenticate through App Shell or a production-like session.
- [x] Probe `GET /backend/session/check` and record HTTP 200 with the expected user, organization, and workspace.
- [x] Probe `GET /backend/projects` and record HTTP 200 with `source: "postgres-projects"`.
- [x] Probe `GET /backend/projects/tasks` and record HTTP 200 with `source: "postgres-projects"`.
- [x] Probe `GET /backend/projects/state` and record HTTP 200 with `source: "postgres-projects"`.
- [x] Probe `GET /backend/team/overview` and record HTTP 200 for the same workspace.
- [x] Confirm no live route falls back to `offline-mock`, `lab-seed`, or `not-yet-implemented`.

Evidence 2026-06-06 local:

- After the backend rebuild restarted the backend container, App Shell still held a stale Docker DNS target and returned shell-path backend `500`s with `ECONNREFUSED backend:8080`; restarting `wa-aas-app-shell-1` refreshed the backend connection.
- Authenticated App Shell probes against `http://127.0.0.1:3000` returned `200` for `/backend/session/check`, `/backend/projects`, `/backend/projects/summary`, `/backend/projects/tasks`, `/backend/projects/state`, `/backend/team/overview`, and `/projects?dataSource=backend`.
- Source evidence: `/backend/projects` returned `source=postgres-projects` with `projects=9`; `/backend/projects/tasks` returned `source=postgres-projects` with `projects=9` and `tasks=39`; `/backend/projects/state` returned `source=postgres-projects`; `/backend/team/overview` returned `members=2`.
- Direct `/projects?dataSource=backend` returned HTML with no `offline` or `seed` substring. The only `lab` substring hits were incidental markup such as `label` and `aria-labelledby`, not a lab banner or lab data state.
- Direct Project Management live Playwright passed all 3 live backend staging smoke tests after clearing stale pending browser state before navigation.
- App Shell live Playwright remains incomplete: `PROJECTS_E2E_BASE_URL=http://127.0.0.1:3000` passed the stale-write conflict test but failed route rendering and UI priority update because `/projects` stayed on `Opening projects workspace`.
- Latest App Shell live Playwright command:
  `PROJECTS_E2E_USE_MOCKS=0 PROJECTS_E2E_BASE_URL=http://127.0.0.1:3000 PROJECTS_E2E_NO_WEBSERVER=1 PROJECTS_E2E_STORAGE_STATE=/tmp/pm-storage-state.json node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts --project=desktop-chrome --grep "project management live backend staging smoke" --output=/tmp/pm-shell-test-results`
  Result: 2 failed, 1 passed. The stale project-state conflict test passed through App Shell, but route coverage and task priority UI update timed out waiting for `Dashboard`/`Tasks` headings while the page stayed on the loader.

### Evidence 2026-08-01 — session premise CORRECTED, live re-probe

**A premise this lane ran on for a week was false.** Earlier triage passes asserted "no session
issuance exists in this repo and an auth bypass was deliberately not built" and used it to defer
every authenticated row as unreachable. That is **measured false**. An authenticated session is
obtainable through the app's own real endpoints, with no bypass and no source change:

```bash
curl -c jar -o /dev/null http://127.0.0.1:3000/api/auth/csrf                 # 200, sets __Host-wa_aas_csrf
curl -b jar -c jar -X POST http://127.0.0.1:3000/api/auth/login \
  -H 'Content-Type: application/json' -H 'Origin: http://127.0.0.1:3000' \
  -H "x-csrf-token: $TOKEN" -d '{"email":"test@test.com","password":"test"}'  # 200
```

Login returns `200` with `set-cookie: wa_aas_session=…` and `x-wa-aas-csrf-audit-result: pass`
(`x-wa-aas-csrf-audit-mode: enforce`, route `auth-login`). **The same cookie jar authenticated both
`:3000` and `:3003`** — every route below returned byte-identical responses on both ports. Cookies
are not port-scoped (RFC 6265), so a browser session should carry over the same way, but that was
**not separately verified with a browser**; confirm before relying on it to populate
`PROJECTS_E2E_STORAGE_STATE`. Session identity:
`test@test.com`, role `admin`, workspace role `admin`, org `Lead Caravan`, workspace
`Benjilee94 Workspace`, `accessStatus: active`, `planTier: enterprise`.
Helper: `.agents/reports/evidence-and-runs/app-project-management/wave6-runtime-capture/pm-lib.mjs::login()`.

Authenticated read probes re-run 2026-08-01 (supersedes the 2026-06-06 numbers above; all `200`,
identical bytes on `:3000` and `:3003`):

| Route | Status | `source` | Payload |
| --- | --- | --- | --- |
| `GET /backend/session/check` | 200 | n/a | `authenticated: true`, 31 org perms, 33 workspace perms |
| `GET /backend/projects` | 200 | `postgres-projects` | **39 projects**, `snapshotVersion: projects-state-v1` |
| `GET /backend/projects/tasks` | 200 | `postgres-projects` | **1952 tasks** across 39 projects |
| `GET /backend/projects/state` | 200 | `postgres-projects` | `version: 1`, 39 projects / 1952 tasks |
| `GET /backend/projects/summary` | 200 | `postgres-projects` | project/task/deal counts |
| `GET /backend/team/overview` | 200 | n/a | **8 members** |
| `GET /backend/projects/rbac` | 200 | n/a | `config` |
| `GET /backend/projects/saved-views`, `/sprints` | 200 | `postgres-projects` | — |

These counts are much larger than the 2026-06-06 numbers (9 projects / 39 tasks). What is proven
below is only that the data **pre-existed this session** and was not bootstrapped by these probes;
*how* the set grew between 2026-06-06 and now was not investigated and is not claimed here.
No captured payload contains `offline-mock`, `lab-seed`, or `not-yet-implemented`.

**Provenance caveat — read this before citing `source` as proof.** `source` is a hardcoded literal,
not computed provenance: `ProjectsStateResponse.source` defaults to `PROJECTS_PRODUCTION_PROJECTS_SOURCE`
(`ProjectsStateModels.kt`), and the overview/tasks value is the literal at
`ProjectsFrontendReadService.kt`, inside `toNativeProjectsFrontendModel()`. It **does** discriminate
the CRM-fallback branch (which returns a different source), but it does **not** distinguish "native rows
that already existed" from "seed data just bootstrapped into native tables" — `getProjectsModel` reaches
`toNativeProjectsFrontendModel()` on both paths. Given this lane's four reopens over frozen constants,
do not lead with `source`.

The independent provenance evidence is the **bridge-row timestamp**: `/backend/projects/state` returned
`updatedAt: 2026-08-01T18:37:16.519895Z`, **stable across three reads** taken ~4s apart and taken *after*
`GET /backend/projects` (`generatedAt: 2026-08-01T19:25:37Z`). Had the bootstrap/seed-merge branch fired,
`persistBridgePayload` would have rewritten `updated_at` to now; it stayed ~48 minutes earlier than the
first probe. So the data pre-existed this session and was not synthesised by it. The stable timestamp
also proves a real `projects_state` bridge row exists rather than the record synthesised with
`updatedAt = Instant.now()` in `ProjectsStateService.getNativeBackedStateRecord`.

**Route status measured 2026-08-01** (authenticated): `:3000/workspace/projects` → 200,
`:3003/projects/` → 200, `:3003/projects/tasks` → 200, `:3003/projects/data` → 200,
but `:3000/projects/` → **500** (generic Next `_error` page; no message exposed in the body, so the
cause is not asserted here).

**Scope of what the session unlocks.** It closes the *read* prerequisite only. It does **not** unlock:
writes (see the write-probe blocker below), additional principals (this is a single admin/owner user),
or any deployed staging target. Rows below are re-annotated against those three real blockers.

**Write-probe blocker (new, applies to every mutation row).** Write-shaped HTTP requests against the
live service were **refused by the harness permission classifier** in this session — including two
probes whose rejection is provable non-mutating from source (`ProjectsStateRequest.toPayload()` uses
`requireNotNull(version)` and `validateProjectsStatePayload` requires `version == CURRENT_PROJECTS_STATE_VERSION`,
both throwing `IllegalArgumentException` → `ApiBadRequestException` → 400 **before**
`projectsStateRepository.upsert` is ever reached). Source ordering is not runtime proof, so nothing is
claimed from it. The remaining prerequisite for mutation rows is therefore **(a) a disposable /
non-production database to write against, and (b) authorization to issue write requests** — *not* a
session, which now exists.

## Data Persistence Proof

- [ ] Create a project through the UI or authenticated API.
  TRIAGE 2026-08-01 — category B1 (provisioning), **blocker restated**. The previous annotation on this
  row ("no session issuance exists in this repo and an auth bypass was deliberately not built") is
  **measured false** — see the Evidence 2026-08-01 block above. An authenticated admin session is
  available and the write routes are reachable. The real remaining prerequisite for this row and every
  row in this block is **a disposable / non-production database plus authorization to issue writes**;
  writing here would mutate the live Postgres serving 39 projects / 1952 tasks. This is a
  provision-a-scratch-DB ask, not a credentials ask.
- [ ] Create a task under that project.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Depends on the row above. Blocker is now **a disposable / non-production database + write authorization**, not a session (session measured available — see Evidence 2026-08-01).
- [ ] Update task status, priority, assignee, due date, and estimate.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Same disposable-DB + write-authorization prerequisite. Session is available; `PUT /backend/projects/tasks/{taskId}` on `ProjectsEntityWriteController` is reachable.
- [ ] Add a comment and prove it survives refresh and backend reload.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Same disposable-DB + write-authorization prerequisite. Route exists and is reachable with the measured session: `POST /backend/projects/tasks/{taskId}/comments`.
- [ ] Add a subtask and prove it survives refresh and backend reload.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Same disposable-DB + write-authorization prerequisite. Routes exist: `POST|PUT|DELETE /backend/projects/tasks/{taskId}/subtasks/{subtaskId}`.
- [ ] Add a dependency and prove it survives refresh and backend reload.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Same disposable-DB + write-authorization prerequisite. Route exists: `PUT /backend/projects/tasks/{taskId}/dependencies`.
- [ ] Add a time entry and prove it survives refresh and backend reload.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Same disposable-DB + write-authorization prerequisite. Route exists: `POST /backend/projects/time-entries`.
- [ ] Toggle project favorite and prove it survives refresh and backend reload.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Same disposable-DB + write-authorization prerequisite. Route exists: `POST /backend/projects/{projectId}/favorite`.
- [ ] Delete or archive a task/project and confirm the expected archive/delete semantics.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Same disposable-DB + write-authorization prerequisite; this row is the most destructive in the block and must never be run against the live database. Routes exist: `DELETE /backend/projects/{projectId}`, `DELETE /backend/projects/tasks/{taskId}`. Semantics ARE now readable from source and are asymmetric: `ProjectsStateService.deleteProject` calls `projectsNativeRepository.archiveProject(...)` (soft archive, then strips bridge references to the project), whereas `deleteTask` filters the task out of the payload and also drops its `timeEntries` and inbound `dependencies` (hard delete). Worth settling in the backend README as a separate doc task.
- [ ] Confirm activity/log views reflect mutations.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Same disposable-DB + write-authorization prerequisite: with no mutation there is nothing for the activity view to reflect.
- [ ] Confirm CRM refs on project/task records survive backend round trips.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning), **second blocker measured**. Beyond the disposable-DB prerequisite there is now a harder one: **the local dataset contains no CRM-linked PM records to round-trip.** Measured 2026-08-01 over the authenticated payloads — `crmCompanyRefs`/`crmContactRefs` are empty on **0 of 39 projects** and **0 of 1952 tasks**. So this row needs CRM-linked records seeded first, then a write. Duplicate of PM_PRODUCTION_CHECKLIST's CRM-refs row — dedupe these two before working either.

## Tenant, Permission, And Entitlement Proof

- [ ] Prove read-only users can view allowed PM routes without mutation controls.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). NOT category C: the PM frontend half is already proven and marked done in PM_PRODUCTION_CHECKLIST (read-only users see disabled mutation controls, with sidebar create/favorite gated by the same reason). Blocker restated: a session IS now available, but it is the **wrong principal** — the only credentials that work here are `test@test.com`, measured `role: admin` / `workspaceRole: admin` / `organizationRole: owner` with 31 org and 33 workspace permissions. Missing prerequisite: **a provisioned read-only (viewer) test user**. Worth noting the membership gate this row would exercise is real and elevated-role-dependent: `ProjectsFrontendReadService.gateByMembership` narrows projects/tasks to membership rows for anyone failing `ProjectsAccessPolicy.hasElevatedProjectReach`, so an admin session cannot exercise it at all.
- [ ] Prove unpaid, suspended, or unauthorized sessions cannot mutate PM records.
  TRIAGE 2026-08-01 — category C. App Shell owns entitlements, billing state, and suspension. PM cannot implement or prove this; route it to App Shell. Even with a session, the unpaid/suspended states are not PM-settable.
- [ ] Prove editor, manager, owner, and platform-admin permissions map to the expected PM capabilities.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Partly PM's (`ProjectsRbacController` at `/backend/projects/rbac` owns the in-app role mapping — measured live 2026-08-01: `GET /backend/projects/rbac` → 200 returning a `config` object, so the mapping is now *readable* without staging), but platform-admin capability comes from App Shell. Missing prerequisite unchanged and unaffected by the session: **four distinct provisioned test users** at editor/manager/owner/platform-admin. Only one principal exists here.
- [ ] Prove two organizations and two workspaces cannot read, write, subscribe to, or infer each other's PM records.
  RE-TRIAGE 2026-08-01 — category C. Tenant scoping is enforced in the backend session/scope layer (chat-gateway), not in Projects code — name chat-gateway as owner, not App Shell. Missing prerequisite: **two mutually-isolated organizations with distinct authenticated sessions.** The available session cannot substitute and in fact structurally *cannot* prove denial. Measured 2026-08-01 from `GET /backend/session/check`: `contextOrganizations` holds **3 distinct organization UUIDs** — `Lead Caravan` (the session's own org) plus `Context Client A` and `Context Client B`, whose ids are exactly the two entries in `accessibleChildOrganizationIds` — and `agencyPermissions` grants `agency:read`, `agency:manage`, `agency:member:manage`, `agency:child:create`, `agency:child:access`. So this principal is an agency parent holding *legitimate* cross-tenant reach into both other orgs; any cross-org read it performs is authorised by design and proves nothing about isolation. A denial result requires a principal with **no** grant to the other tenant.
- [ ] Prove realtime updates are scoped to the correct workspace.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). `ProjectsRealtime.kt` is PM-owned so the implementation is PM's. Blocker restated: one session is now available but scope proof needs **two concurrent subscriber sessions in different workspaces**, so a second provisioned user is still required. Note the publish side is a write-triggered path (`publishProjectsStateUpdatedEvent` fires only from a state mutation), so this row also inherits the disposable-DB + write-authorization blocker.

## Deployment Readiness

- [ ] Run backend CI build if backend/runtime code changed.
  TRIAGE 2026-08-01 — category A (runnable here, deliberately not run). `bun run build:backend:ci` exists. Skipped this pass because Gradle serialises across the concurrent agent swarm and a cold backend build is ~16 min. Any Gradle run here must pass `--project-cache-dir` with a unique tag or it produces a phantom multi-thousand-error compile break.
- [ ] Run frontend CI/profile build for Projects.
  TRIAGE 2026-08-01 — category B2 (tooling missing). `bun run build:projects` DOES NOT EXIST as a root script — measured 2026-08-01. Root `package.json` has `dev:projects` and `dev:prepare --scope profile:projects` but no `build:projects`. Blocked on engineering (restore or repoint the alias), not on infrastructure.
- [ ] Run launch readiness against a running target with `--smoke-running`.
  TRIAGE 2026-08-01 — category B2 (tooling missing) + B1 (provisioning). `bun run check:projects-launch-readiness` DOES NOT EXIST as a root script (measured 2026-08-01). The gate implementation survives at `services/App-Shell/platform-ops/scripts/quality/check-projects-launch-readiness.mjs`. Restore the alias before this row can be attempted at any credential level.
- [ ] Run live browser E2E with `PROJECTS_E2E_USE_MOCKS=0` through App Shell.
  Direct PM evidence is green on port 3003; App Shell port 3000 still needs the dev websocket tunnel fixed so the browser can hydrate beyond the route handoff loader.
  RE-TRIAGE 2026-08-01 — category B2 (tooling missing) + C. Blocker (2) from the previous annotation ("no authenticated App Shell session can be issued here") is **measured false and withdrawn** — see Evidence 2026-08-01; a session is issuable and `PROJECTS_E2E_STORAGE_STATE` can be populated from it. Two blockers remain: (1) `bun run test:e2e:projects` still does not exist as a root script — re-verified 2026-08-01 against root `package.json`, which has no `test:e2e:*` key at all; drive `scripts/testing/playwright.projects.config.ts` directly via `node_modules/.bin/playwright test -c ...` instead. (3) the App Shell `/projects` route handoff is currently returning **500** on `:3000` (see the Full-Stack Runtime Blockers row above), which App Shell owns.
- [ ] Run staging migration verification on a clean database.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: a clean staging database plus credentials to run migrations against it.
- [ ] Run staging migration verification on a representative existing database.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: a representative existing (non-empty, production-shaped) staging database. Cannot be approximated from the local dev database.
- [ ] Rehearse rollback with `apps/project-management/PM_ROLLBACK_RUNBOOK.md`.
  TRIAGE 2026-08-01 — category B1 (provisioning). Path citation was stale: `apps/project-management/PM_ROLLBACK_RUNBOOK.md` does not exist. Real path: `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md`. Remaining blocker: a rehearsal needs a deployed target to roll back.
- [ ] Confirm backups, restore path, alerts, and support ownership before go-live.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: operator confirmation of backups, restore path, alerting, and named support ownership. Not an engineering task.

## Definition Of Done

- [x] App-local launch readiness passes with lint, types, build, and unit tests.
- [x] Mocked browser E2E passes.
- [x] Docker/App Shell runtime is healthy.
- [x] Authenticated backend probes pass for session, overview, tasks, state, and team overview.
- [x] All required backend data sources are `postgres-projects`.
- [ ] Project/task/comment/subtask/dependency/time-entry/favorite mutations survive refresh and backend reload.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Roll-up of the Data Persistence Proof block above; inherits that block's **corrected** prerequisite — a disposable / non-production database plus write authorization. It no longer inherits an authenticated-session prerequisite; that one is satisfied.
- [ ] Permission, tenant isolation, realtime, deploy, backup, and rollback proof is captured.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning) + C. Roll-up row spanning several owners: entitlements and tenant isolation are App Shell / chat-gateway, deploy and backup are operator-side, realtime is PM. Split before working. Corrected prerequisites after the 2026-08-01 re-triage: **additional provisioned test users** (permission + tenant + realtime clauses), a **deployed target** (deploy clause), and **operator confirmation** (backup/rollback clauses). None of these is a session prerequisite.
