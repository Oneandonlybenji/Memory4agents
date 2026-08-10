# Project Management — Consolidated Launch Runbook

**Generated:** 2026-06-09 · **Owner:** operations-team · **Module status:** `transitional` (`launch/module-catalog.yml`)

Single source of truth for taking the Projects surface to production. It supersedes the
overlapping per-lane checklists under `.agents/apps/PMscrolls/checklists/` (PM_PRODUCTION,
PRODUCTION_LAUNCH, PROJECT_MANAGEMENT_FINISH, CREDENTIAL_AND_TESTING_PASS, …), several of
which have drifted from the code. Where a checklist item references something that no longer
exists in the tree, it is dropped here and noted under "Stale items removed".

## 0. Architecture (verified 2026-06-09)

- **Frontend:** `apps/project-management-app/src/app` — Next.js sub-app, current package name `project-management-app`, typechecks clean.
  Proxies `/backend/*` **remote-only** to the backend origin (`next.config.ts` → `createSubAppNextConfig("projects", { backendProxyMode: "remote-only" })`).
- **Backend:** the Kotlin/Micronaut **`chat-gateway`** service —
  `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/`. Full CRUD is registered:
  `@Controller("/backend/projects")` (projects, tasks, comments, subtasks, dependencies,
  time-entries, favorites) + `@Controller("/backend/projects/state")`. No stubs/TODOs.
  > There is **no** separate runnable "projects backend". `services/project-management/projects-backend/`
  > is a docs-only ownership stub. The Projects app talks to `chat-gateway`.
- **Contract:** `libraries/contracts/projects` (`@wa-aas/projects-contracts`) is authoritative.
  `apps/app-shell-app/contracts` is a **symlink** to `libraries/contracts` — not a duplicate.

## 1. Verified this session (no staging needed)

- [x] App typechecks clean (`bun run --cwd apps/project-management-app/src/app check-types`).
- [x] Entity-write contract tests pass, incl. new round-trip + recoverable-conflict coverage
      (`features/projects-entities/*.test.ts`, 13 tests).
- [x] Backend route registration confirmed in `chat-gateway` projects controllers.
- [x] Compose `project-management` service repointed from a non-runnable stub command to the
      documented frontend command, wired like `app-shell` (`launch/compose.yaml`). **Unvalidated
      end-to-end** — see §4.
- [x] 2026-06-19 feature-completion refresh: saved views now have local feature proof for backend
      storage/CRUD permission checks, frontend save/update/rename/duplicate/pin/default/share/delete
      controls, project/task saved-view serialization, optimistic cache helpers, stale-reference
      pruning, and mocked browser refresh/default/delete coverage. Notification inbox browser proof now
      covers assignment/comment inbox creation plus durable read/read-all state, recurring/template
      browser proof distinguishes template-created tasks from recurring-generated instances after refresh,
      sprint browser proof covers create/assign/start/complete/refresh against the mocked Projects backend,
      and attachment browser proof now covers task/project link attachment readback after refresh.
- [x] 2026-06-19 mocked Projects browser smoke passed after the feature refresh:
      `PROJECTS_E2E_NO_WEBSERVER=1 PROJECTS_E2E_BASE_URL=http://127.0.0.1:3003 node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts --project=desktop-chrome --timeout=180000`
      after starting the PM dev server on `127.0.0.1:3003` (30 passed, 0 failed,
      3 live-backend tests skipped, 3.7m). Non-failing diagnostics remained: `motion.tsx`
      critical-dependency warnings and `NO_COLOR`/`FORCE_COLOR` warnings.
- [x] 2026-06-20 App Shell `/projects` route proof passed after the feature refresh:
      Projects and App Shell production builds passed, both were restarted locally
      (`127.0.0.1:3003` and `127.0.0.1:3000`), App Shell `/projects/?lab=true&seed=true`
      returned `200` with `x-wa-aas-app-route-state: live`, and the proxied HTML carried only
      the local-subapp CSP. Browser proof:
      `PROJECTS_E2E_NO_WEBSERVER=1 PROJECTS_E2E_BASE_URL=http://127.0.0.1:3000 node_modules/.bin/playwright test -c apps/app-shell-app/platform-ops/scripts/testing/playwright.projects.config.ts -g 'renders /projects/$' --project=desktop-chrome --timeout=120000`
      (1 passed, 31.1s). App Shell `next.config.ts` now scopes global security headers away
      from `/projects` so the local subapp proxy CSP is not stacked with the stricter shell CSP.

## 2. In-repo work still open (doable without credentials)

- [ ] **Live-backend integration tests.** §1 added *contract-level* round-trip/conflict tests with a
      mocked fetch. Add real round-trip coverage that runs against a live `chat-gateway` for:
      whole-task updates (comments/subtasks/dependencies), time-entry routes, and `409`/`baseUpdatedAt`
      conflict recovery on task-detail saves. (Driver: `PROJECTS_E2E_USE_MOCKS=0 bun run test:e2e:projects`.)
- [ ] **README auto-nav generator.** `apps/project-management-app/README.md`'s navigation block is
      auto-generated and still emits the dead `packages/docs/...` path on regen. Fixed in the file this
      session, but fix the generator template so it doesn't revert.
- [ ] Decide `/projects/github` status: keep "Native transition" or promote to public preview
      (then update `libraries/contracts/projects/src/routes.ts`, `navigation.ts`, README route table).

## 3. Release gates (run before promoting; no external creds)

```bash
bun run --cwd apps/project-management-app/src/app lint
bun run --cwd apps/project-management-app/src/app check-types
bun run --cwd apps/project-management-app/src/app test
bun run --cwd apps/project-management-app/src/app build
node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts
```

## 4. Compose / local-stack caveat

`launch/compose.yaml` is a **best-effort reconstruction** (original was a dangling symlink with no
git history — see its header + `.agents/reports/platform-and-devops/DOCKER_WIRING_REPORT.md`). The whole app tier
(`backend`, `app-shell`, `project-management`) is inferred and unvalidated, and `backend` is a
JVM/Micronaut service currently pointed at a Bun image. Before relying on `docker:projects`:

- [ ] Give `backend` a real Gradle/JDK image so `chat-gateway` actually boots.
- [ ] Validate `project-management` (now `… --cwd apps/project-management-app/src/app dev`, port 3002→3000,
      `INTERNAL_API_BASE_URL=http://backend:8080`, `depends_on: [backend]`) serves `/projects` and proxies
      `/backend/projects` to the running `backend`.
- [ ] Reconcile the `postgres` vs `cold-postgres` naming note in the compose header.

## 5. Needs live staging + credentials (CREDENTIAL_AND_TESTING_PASS)

Cannot be closed from the repo. Required env is inventoried in
`.agents/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md` (deploy target, public
host/TLS, `INTERNAL_API_BASE_URL`/`LINODE_BACKEND_ORIGIN`, Micronaut prod env + auth/session secrets,
Postgres + backups, Redis/hot-data, Mailgun, Ably/realtime).

**Data & contract (staging):**
- [ ] `GET /backend/projects` and `/backend/projects/tasks` return `source="postgres-projects"` for saved scopes.
- [ ] `PUT /backend/projects/state` rejects missing/unsupported `CURRENT_PROJECTS_STATE_VERSION`.
- [ ] `baseUpdatedAt` conflict returns `409` with recoverable server state.
- [ ] Native entity writes regenerate the `/backend/projects/state` compatibility payload.
- [ ] CRM refs on projects/tasks survive round trips; deal/agent operations metadata preserved.
- [ ] Lazy backfill `projects_state` → native rows works for an existing workspace.

**Migrations:**
- [ ] Apply the Projects entity migration set incl. `V96__create_project_management_entities.sql`
      on a clean DB **and** a representative existing DB.
- [ ] Confirm backups exist before schema/write-path changes; rehearse restore in a non-prod target.

**RBAC & tenancy (staging):**
- [ ] Read-only users see allowed routes without mutation controls.
- [ ] Unpaid/suspended/unauthorized sessions cannot mutate.
- [ ] editor / manager / owner / platform-admin map to expected capabilities.
- [ ] Two orgs and two workspaces cannot read/write/subscribe/infer each other's records.
- [ ] Realtime updates are scoped to the correct workspace.

**Observability & go-live:**
- [ ] Route/backend/mutation/sync/access-denied events emit with app id `project-management`.
- [ ] Alerts/dashboards wired to `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md`.
- [ ] Production canary: create→update→archive one task through the normal UI/API path.
- [ ] Keep previous frontend artifact pinned until post-launch smoke passes.
- [ ] ops / backend / frontend / support sign-off on the launch window.

## 6. Staging launch-readiness gate

```bash
bun run check:projects-launch-readiness -- --base-url https://staging.example.com --smoke-running --e2e
PROJECTS_E2E_USE_MOCKS=0 bun run test:e2e:projects     # live-backend browser smoke
```

## Stale items removed (drift found 2026-06-09)

- "Opening projects workspace" loader fix (PROJECT_MANAGEMENT_FINISH): the referenced string no
  longer exists in the app; the App-Shell `/projects` handoff is gated by permission `ln`/`projects.enabled`
  in `apps/app-shell-app/src/lib/workspaceRegistry.ts` — verify the handoff there instead.
- "Resolve `libraries/contracts/projects` vs `apps/app-shell-app/contracts/projects` duplication":
  not a duplicate — the latter is a symlink to the former.
- "Confirm the projects-backend service routes are live": there is no separate projects-backend
  service; confirm against `chat-gateway` instead.
