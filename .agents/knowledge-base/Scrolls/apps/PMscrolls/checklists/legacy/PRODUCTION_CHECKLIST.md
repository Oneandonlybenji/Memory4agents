# Projects Production Checklist

Use this checklist to move the Project Management app and related service surfaces from transitional rollout to production operation.

Primary scope:

- App: `apps/project-management`
- Backend/service contract: `services/project-management/projects-backend`
- Operator services: `services/project-management/code-pipeline`, `services/project-management/report-cycler`, and `services/project-management/service-run-console`
- Shared runtime: App Shell and chat-gateway backend routes that serve `/backend/projects*`

## Current Audit Snapshot

Audit date: 2026-05-25.

Local checks that passed in this audit:

- `bun run check:projects-launch-readiness -- --json`
  - Projects lint passed.
  - Projects TypeScript passed.
  - Projects production build passed after the gate's retry loop.
  - Projects app/lib unit tests passed: 89 tests.
- `bun run check:projects-launch-readiness -- --skip-build --json`
- `bun run --cwd apps/project-management check-types`
- `bun run --cwd apps/project-management lint`
- `bun run --cwd apps/project-management build`
- `bun test apps/project-management/src/app apps/project-management/src/lib`
- `bun run build:projects`
- `node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts`
  - Mocked Projects browser smoke passed: 9 tests.
  - Live staging smoke checks were skipped because no authenticated target was provided: 3 tests.
- `bun test packages/libraries/contracts/projects services/App-Shell/platform-ops/scripts/quality/check-projects-launch-readiness.test.ts apps/project-management/src/features/projects/api.test.ts`
- `bun run --cwd packages/libraries/contracts/projects check-types`
- `bun run --cwd apps/project-management schema:postgres`
- `node services/project-management/code-pipeline/scripts/smoke-test.js`
- `node services/project-management/report-cycler/scripts/smoke-test.js`

Checks not completed locally:

- Live backend Playwright smoke was not run because it requires a running authenticated backend target.
- Staging probes were not run because no staging URL/session was provided.
- Targeted chat-gateway Projects backend tests did not reach test execution. `./gradlew test --tests chat.gateway.projects.* --tests chat.gateway.integrations.airtable.frontend.AirtableProjectsFrontendControllerTest` failed in `:kspKotlin` because local generated KSP classes under `services/chat-app/chat-gateway/build` could not be deleted. A follow-up `./gradlew --stop` succeeded, but `./gradlew clean test --tests ...` still failed because local build output and Gradle lock files could not be removed.
- `bun run build:backend:ci` was attempted with elevated permissions after the sandbox blocked network-interface enumeration. The backend CI build progressed through KSP and Kotlin compilation, then failed in `:app-shell:processResources` while copying a generated Micronaut bean definition from `services/App-Shell/app-shell/build/generated/ksp/main/resources`.

First pass completed on 2026-05-25:

- Centralized Projects backend API paths and production source policy in `@wa-aas/projects-contracts/api-contract`.
- Updated the Projects app overview/tasks queries to use the shared backend endpoint and `source="postgres-projects"` production policy.
- Tightened the launch readiness probe so `/backend/projects` and `/backend/projects/tasks` fail on fallback sources or any source other than `postgres-projects`.
- Tightened live backend Playwright smoke coverage to reject `offline-mock`, `lab-seed`, and `not-yet-implemented`, and to require `postgres-projects` for overview/tasks.
- Added focused contract and launch-readiness tests for the new production source gate.

Roadmap integration reconciliation completed on 2026-05-25:

- Updated `ROADMAP.md` to show completed Phase 0/Phase 1 baseline work and the remaining app/service/package integration slices.
- Added `packages/docs/adr-projects-persistence-source-of-truth-2026-05-25.md`.
- Recorded that backend runtime migrations are the production source of truth while app-local Drizzle and schema packs remain mirrors or developer aids.
- Added URL-backed saved task focus views, command palette task actions, dependency cycle prevention, and direct blocker/blocked-by task summaries.
- Added Phase 3 planning pressure signals and explicit Google Calendar read-only import messaging for schedule and workload surfaces.

## 1. Scope And Ownership

- [x] Confirm `module-catalog.yml` still lists `project-management` as owned by `operations-team` and document any owner changes before launch.
  Current catalog status: `owner: operations-team`, `status: transitional`, path `apps/project-management`.
- [x] Keep app code in `apps/project-management` and service/operator code in `services/project-management`.
  Current module placement matches `repo.manifest.json`: app UI lives under `apps/project-management`; Projects service docs and operator tools live under `services/project-management`.
- [x] Keep frontend imports inside the allowed app/package/domain boundaries; do not import service implementation files from the app.
  Current audit found no direct `apps/project-management` imports from `services/**`; Projects route and state contracts are imported from packages.
- [x] Use existing generated contracts and package exports before creating duplicate request or response types.
  Current app route contracts re-export `@wa-aas/projects-contracts/routes`; state version and entity write contracts come from `@wa-aas/projects-contracts`.
- [x] Keep `/workspace/projects` gated by `app.projects.access` and `projects.enabled` in `services/App-Shell/platform/app-registry/apps.yml`.
  Current shell registry requires `app.projects.access`, launches `/projects?dataSource=backend`, and uses feature flag `projects.enabled`.
- [x] Decide and record the launch posture for each transition route before enabling broad access.

| Route | Launch posture | Current owner note |
| --- | --- | --- |
| `/projects/automation` | Internal transition | Hidden from sidebar; kept internal until automation run records are backend-owned. |
| `/projects/github` | Internal transition | Hidden from sidebar by current navigation and marked internal by the Projects route contract until GitHub integration ownership is launch-ready. |
| `/projects/workload/meetings` | Internal transition | Canonical route, internal-only readiness, launch-gated until meeting ownership is backed by production calendar contracts. |
| `/projects/workload/agents` | Internal transition | Canonical route, internal-only readiness, launch-gated until agent capacity and effort ownership are backend-owned. |
| `/projects/manager/task-log` | Internal transition | Canonical route, internal-only readiness, backend ownership still tightening. |
| `/projects/manager/library` | Internal transition | Canonical route, internal-only readiness, kept out of launch navigation until document/control ownership is backend-owned. |
| `/projects/manager/object-library` | Internal transition | Canonical route, internal-only readiness, kept out of launch navigation until object ownership and diagnostics are backend-owned. |

- [ ] If `/projects/github` is intended to launch as public preview, promote it consistently in `packages/libraries/contracts/projects/src/routes.ts`, `apps/project-management/src/app/navigation.ts`, the README route table, and this checklist.

## 2. Product Readiness

- [x] Verify the production route set covers dashboard, tasks, project detail, team, workload, schedule, data diagnostics, and manager views.
  Current guard: `apps/project-management/src/app/route-contract.test.ts` asserts each required route has backend readiness metadata and is not hidden.
- [x] Confirm transition-only routes are hidden from primary customer navigation or visibly marked as internal/read-only.
  Current guard: `apps/project-management/src/app/navigation.test.ts` keeps internal transition routes, including `/projects/github`, out of sidebar launch navigation.
- [ ] Complete a manual execution loop in staging:
  - Create a project.
  - Create a task in that project.
  - Assign an owner, priority, due date, comments, subtasks, and dependency links.
  - Reload the app and confirm the task survives backend round trip.
  - Update and delete/archive the task and confirm activity/diagnostic views reflect the change.
  Automated local guard: `services/App-Shell/platform-ops/scripts/e2e/project-management-smoke.spec.ts` now runs and passes the same loop with deterministic backend route mocks. Staging still requires a deployed URL and authenticated production-like session.
- [x] Confirm read-only users can view allowed surfaces without seeing active mutation controls.
  Current frontend state disables task/project mutation controls and now gates sidebar project creation/favorite actions with the same read-only reason.
- [x] Confirm permission-denied states are clear for task/project writes, archive/delete, team management, service-run retry, and operations views.
  Current coverage: Projects UI shows write/admin-denied reasons; team management and operations surfaces are read-only route views; App-Shell service-run retry controller tests cover viewer denial.
- [x] Confirm `/projects/data` shows backend source ownership clearly enough for support triage.
  Current data diagnostics include source owner, backend source, backend update time, resource source, write mode, and route consumers.
- [x] Confirm Google Calendar scheduling surfaces state their current write mode.
  Current pass labels Google Calendar as read-only import on schedule and workload surfaces. Projects-created event writes remain disabled until backend contracts and conflict behavior exist.

## 3. Backend And Data Contract

- [ ] Unblock targeted chat-gateway Projects backend tests so they run cleanly from a normal checkout.
  Current local blocker: Gradle/KSP build output is unstable in this checkout. Targeted tests could not delete generated classes under `services/chat-app/chat-gateway/build`, and backend CI later failed copying a generated App-Shell Micronaut bean definition during `:app-shell:processResources`.
- [ ] Confirm the backend routes listed in `services/project-management/projects-backend/README.md` are live in staging.
- [ ] Confirm `GET /backend/projects` and `GET /backend/projects/tasks` return `source="postgres-projects"` for saved production-like scopes.
- [x] Confirm production frontend builds fail closed for non-Postgres Projects sources on overview and tasks.
  Current guard: `apps/project-management/src/features/projects/api.test.ts` covers `validateProductionProjectsSource`, and the app uses `PROJECTS_PRODUCTION_PROJECTS_SOURCE` from the shared contract.
- [x] Confirm launch readiness probes fail closed for `offline-mock`, `lab-seed`, and `not-yet-implemented` sources.
  Current guard: `services/App-Shell/platform-ops/scripts/quality/check-projects-launch-readiness.test.ts` covers fallback rejection and required `postgres-projects` source enforcement for overview/tasks.
- [ ] Confirm `PUT /backend/projects/state` rejects missing or unsupported `CURRENT_PROJECTS_STATE_VERSION`.
- [ ] Confirm `baseUpdatedAt` conflict handling returns a useful `409 Conflict` response with recoverable server state.
- [ ] Confirm native entity writes regenerate the compatibility `/backend/projects/state` payload after project, task, comment, subtask, dependency, and time-entry changes.
- [ ] Confirm CRM refs on projects and tasks survive backend round trips.
- [ ] Confirm native operations metadata for deals and agents is preserved while those entities remain bridge/derived data.
- [ ] Confirm lazy backfill from `projects_state` to native rows works in staging for at least one existing workspace.

## 4. Database And Environment

- [x] Pick and document the canonical production Projects entity schema before launch.
  Decision: backend runtime migrations are the production authority while Projects routes are served by chat-gateway; app-local Drizzle and schema-pack files are mirrors/developer aids. See [Projects Persistence Source Of Truth ADR](../../packages/docs/adr-projects-persistence-source-of-truth-2026-05-25.md).
  Follow-up: converge the app-local `project_management.*` namespace and active runtime `project_management_*` public table naming through a deliberate migration or generator pass.
- [ ] Apply the current Projects entity migration set to the target database, including the backend migration documented as `V96__create_project_management_entities.sql`.
- [x] Regenerate and review the transition schema pack when schema files change:

```bash
bun run --cwd apps/project-management schema:postgres
```

  Current run regenerated the app-local schema pack and mirrored artifact pack for the Projects transition schema.
- [ ] Confirm `apps/project-management/.env.example`, `env/production/.env.example`, and private deploy config agree on backend origin, public app host, database, and realtime variables.
  Public examples and `env/DEPLOYMENT_SECRET_MANIFEST.md` were reviewed locally. Private deploy config still needs production operator confirmation.
- [ ] Confirm production database credentials are only in private env/config and are not committed.
  Public examples use placeholders or local defaults; private production secret placement still needs operator confirmation.
- [ ] Confirm backups exist before applying schema or write-path changes.
- [ ] Confirm the production database can restore the latest Projects state/entity snapshot in a non-production target.

## 5. Operator Services

- [x] Keep Code Pipeline deterministic and local-first unless a separate architecture decision approves provider or deployment mutations.
  Current README boundary states it does not mutate project records, create tickets, deploy code, or call external providers directly.
- [x] Run Code Pipeline smoke:

```bash
node services/project-management/code-pipeline/scripts/smoke-test.js
```

- [x] Keep Report Cycler read/plan/write-artifact only; it must not mutate Projects state or deploy code directly.
  Current README boundary states it does not create tickets, mutate Projects state, deploy code, or call external providers.
- [x] Run Report Cycler smoke:

```bash
node services/project-management/report-cycler/scripts/smoke-test.js
```

- [x] Confirm Service Run Console endpoints are operator-gated:
  - `GET /backend/service-runs/status`
  - `GET /backend/service-runs/recent`
  - `POST /backend/service-runs/:runId/retry`
  Code path: `ServiceRunsController` requires operator read access for status/recent/detail and operator write access for create/retry. `ServiceRunsControllerTest` covers restricted sessions and viewer retry denial, but local Gradle execution is covered by the backend test blocker above.
- [x] Confirm retry behavior preserves source event, scope, artifact references, and audit context.
  Code path: `ServiceRunRepository.retryFailed` requeues failed runs without replacing the original run scope or artifact references; `ServiceRunWorkerTest` covers failed runs remaining terminal until explicit retry. Local Gradle execution is covered by the backend test blocker above.

## 6. Automated Release Gates

- [x] Run the focused app checks:

```bash
bun run --cwd apps/project-management check-types
bun run --cwd apps/project-management lint
bun run --cwd apps/project-management build
bun test apps/project-management/src/app apps/project-management/src/lib
```

  Exact focused commands passed in this audit.
- [x] Run the mocked browser smoke:

```bash
bun run test:e2e:projects
```

  Executed via `node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts`; mocked smoke passed, live staging checks skipped.
- [x] Run the Projects launch readiness gate locally:

```bash
bun run check:projects-launch-readiness
```

- [ ] If backend/runtime code changed, run the backend CI build:

```bash
bun run build:backend:ci
```

  Current blocker: backend CI was attempted and failed in `:app-shell:processResources` while copying a generated KSP/Micronaut bean definition after KSP and Kotlin compilation.
- [x] If frontend packaging changed, run the Projects profile build:

```bash
bun run build:projects
```

## 7. Staging Verification

- [ ] Deploy to staging with the same frontend and backend artifacts intended for production.
- [ ] Run the launch gate against staging:

```bash
bun run check:projects-launch-readiness -- \
  --base-url https://staging.example.com \
  --smoke-running \
  --e2e
```

- [ ] Run the live backend browser smoke if staging uses an existing server:

```bash
PROJECTS_E2E_USE_MOCKS=0 \
PROJECTS_E2E_BASE_URL=https://staging.example.com \
PROJECTS_E2E_NO_WEBSERVER=1 \
bun run test:e2e:projects
```

- [ ] Probe these backend paths from staging with an authenticated production-like session:
  - `/backend/session/check`
  - `/backend/projects`
  - `/backend/projects/tasks`
  - `/backend/projects/state`
  - `/backend/team/overview`
- [ ] Confirm staging smoke does not report fallback sources.
- [ ] Confirm observability emits Projects route, backend, mutation, sync, and access-denied events with app id `project-management`.
- [ ] Confirm alerts and dashboards are wired to the runbook in `apps/project-management/ROLLBACK_RUNBOOK.md`.

## 8. Production Deploy

- [ ] Run deploy preflight:

```bash
bun run preflight:linode --provision --probe-ssh
```

- [ ] Dry-run the selected production deploy:

```bash
bun run deploy:linode --dry-run --local-jar --project-management --backend
```

- [ ] Deploy Projects frontend and backend runtime when both changed:

```bash
bun run deploy:linode --local-jar --project-management --backend
```

- [ ] For frontend-only Projects changes, deploy only the app frontend after confirming no backend contract change:

```bash
bun run deploy:linode --local-jar --project-management
```

- [ ] Validate server services after deploy:

```bash
systemctl status wa-aas-backend wa-aas-frontend --no-pager
journalctl -u wa-aas-backend -u wa-aas-frontend -n 200 --no-pager
```

- [ ] Run an HTTPS smoke check against `PUBLIC_APP_HOST`.
- [ ] Log in through App Shell and open `/workspace/projects`, `/projects`, `/projects/tasks`, `/projects/schedule`, and `/projects/data`.
- [ ] Create and update one production canary task, then archive or clean it up through the normal UI/API path.

## 9. Rollback Readiness

- [x] Confirm `apps/project-management/ROLLBACK_RUNBOOK.md` matches the release payload and backend routes being deployed.
  Current runbook lists the Projects state compatibility route, native project/task/comment/subtask/dependency/time-entry write routes, source fallback triggers, and launch readiness rechecks.
- [ ] Keep the previous frontend artifact or deployment pin available until post-launch smoke passes.
- [x] Keep `/backend/projects/state` available as the compatibility bridge while native entity writes roll out.
  Current runbook explicitly keeps `/backend/projects/state` available for rollback and reconciliation.
- [x] Document the feature flag or permission change that can remove broad Projects access quickly.
  Current runbook documents removing workspace content edit/admin permissions or revoking `app.projects.access`; shell registry also gates Projects with `projects.enabled`.
- [x] Capture `updatedAt`, `baseUpdatedAt`, workspace id, user id, request path, and response body for any failed write.
  Current runbook lists these fields under immediate containment.
- [x] Re-run the launch readiness gate before re-enabling writes after rollback or containment.
  Local launch readiness passed in this audit; deployed re-enable still requires the staging/production target command from the runbook.

## 10. Go/No-Go

Launch is a go only when all of these are true:

- [ ] App checks, service smokes, backend build, browser smoke, and staging launch readiness pass.
  Local app checks, service smokes, mocked browser smoke, profile build, and local launch readiness are green. Backend build and staging launch readiness remain blocked by local Gradle/KSP generated-resource failure and missing staging access.
- [ ] Production-like staging returns `source="postgres-projects"` for project and task reads.
- [ ] No primary production route depends on seeded, offline, sandbox, or not-yet-implemented data.
- [ ] RBAC, write permissions, and shell access gates match the intended launch audience.
- [ ] Backups, rollback steps, deploy pins, and support triage links are ready.
- [ ] Operations, backend, frontend, and support owners have signed off on the launch window.
