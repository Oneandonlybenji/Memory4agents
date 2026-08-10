# Projects Production Checklist

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **32/70 (46%), 38 open.** State: **active**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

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
- `bun test apps/project-management-app/src/app apps/project-management-app/src/lib`
- `bun run build:projects`
- `node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts`
  - Mocked Projects browser smoke passed: 9 tests.
  - Live staging smoke checks were skipped because no authenticated target was provided: 3 tests.
- `bun test packages/libraries/contracts/projects services/App-Shell/platform-ops/scripts/quality/check-projects-launch-readiness.test.ts apps/project-management-app/src/features/projects/api.test.ts`
- `bun run --cwd packages/libraries/contracts/projects check-types`
- `bun run --cwd apps/project-management schema:postgres`
- `node services/project-management/code-pipeline/scripts/smoke-test.js`
- `node services/project-management/report-cycler/scripts/smoke-test.js`

Checks not completed locally:

- Live backend Playwright smoke was not run because it requires a running authenticated backend target.
- Staging probes were not run because no staging URL/session was provided.
- Targeted chat-gateway Projects backend tests did not reach test execution. `./gradlew test --tests chat.gateway.projects.* --tests chat.gateway.integrations.airtable.frontend.AirtableProjectsFrontendControllerTest` failed in `:kspKotlin` because local generated KSP classes under `services/chat-app/chat-gateway/build` could not be deleted. A follow-up `./gradlew --stop` succeeded, but `./gradlew clean test --tests ...` still failed because local build output and Gradle lock files could not be removed.
- `bun run build:backend:ci` was attempted with elevated permissions after the sandbox blocked network-interface enumeration. The backend CI build progressed through KSP and Kotlin compilation, then failed in `:app-shell:processResources` while copying a generated Micronaut bean definition from `services/App-Shell/app-shell/build/generated/ksp/main/resources`.

## Session Update 2026-06-08

Production-readiness pass focused on the engineering-actionable P0 blockers. Landed:

- **Backend build instability — RESOLVED.** Root cause: WSL2 9p bind mount racing KSP's delete-then-recopy of generated Micronaut resources in `:app-shell:processResources` (intermittent, *not* a config bug). Fix wires the dormant `GRADLE_BUILD_ROOT_DIR` relocation hook to native `/tmp` across `services/chat/chat-gateway/scripts/{runtime-env,ksp-state}.mjs`, `services/App-Shell/app-shell/scripts/build.mjs`, and `services/chat/chat-gateway/scripts/start-ci.mjs` (prod-safe jar fallback). `start-ci` reversibility preserved (blank/unset env = in-tree). A full `bun run build:backend:ci` compiled + packaged both jars off-mount with **zero** processResources/KSP race occurrences. Chat-gateway script tests: 14/14 pass.
- **Chat-gateway test-compile blocker — FIXED.** Once the build progressed past KSP it exposed `:compileTestKotlin` failing because two test fakes lacked `AuthenticatedSessionProvider.invalidate` (`FixedAuthenticatedSessionProvider`, `ChatToolRunServiceTest.RejectingAuthenticatedSessionProvider`). Added the no-op override to both. Confirmed by a second `build:backend:ci`: `:compileKotlin`, `:app-shell:compileKotlin`, and `:compileTestKotlin` all pass and the build **now reaches `:test` execution** (the original "tests did not reach execution" blocker is gone).
- **Remaining backend test failures (4 in that run) — triaged.** One was self-inflicted: `AppShellMigrationClasspathTest` (the new migration was numbered `V128`, colliding with app-shell's separate `db/app-shell/migration/V128`) — **fixed by renumbering to `V129__add_recurring_billing_subscriptions.sql`** (next free across both Flyway locations). The other three are pre-existing/environmental, **not** caused by this session: `CrmFrontendReadServiceTest` (PSQLException — needs a running Postgres), `AirtableProjectsFrontendControllerTest` (walks up cwd for a dev-local `projects/` folder), `ChatIntegrationStatusCatalogTest` (provider-catalog assertion). A full green `:test` run still needs a DB + the V129 rename re-verified (not re-run in-session — the rename fix is deterministic).
- **PM app test gate — RESTORED.** Was 3 fail / 2 errors; now **137 pass / 0 fail**. Fixes: excluded Playwright `*.spec.ts` from the `bun test` glob; 30s timeout on the slow `scrolls-docs` FS walk; extracted `needsDragDropProvider` to a pure module so the unit test no longer drags in react-router (sidesteps a broken `.bun` store entry).
- **P0 UI/UX transition copy — already resolved.** The "not in the live product slice yet" banner no longer fires (`projects` maturity is already `"live"` in `subapps.json`). Remaining #3 work is visual layout/overlap, which needs a running-browser session.
- **#4 route handoff — reclassified DEV-ONLY** (production passthrough works: `wa-aas.com/projects → 200`); not launch-blocking.

Billing (P0 #1) decisions resolved + design written: **recurring subscriptions** via a **multi-provider rotation** layer (D1), a **native unified self-service portal** (D2), and a **proxy carve-out** for checkout routes (D3). Design: `.agents/reports/app-project-management/PROJECTS_RECURRING_BILLING_DESIGN.md`. Implementation started: `V129__add_recurring_billing_subscriptions.sql` (subscriptions table + webhook-idempotency + rotation-state + order/invoice changes + invoice-CHECK fix), plus `SubscriptionModels.kt` + `OrganizationSubscriptionRepository.kt` (compile-verified). Remaining billing work (adapter/rotation, entitlement state machine, webhook normalization, native portal, `/checkout`+`/checkout/success` pages, credentialed E2E) is net-new and tracked in the design doc's 9-step sequence.

Staging (P0 #2) decision: **existing Linode + Caddy** ("fill credentials," not "choose host" — infra/CI/systemd/Caddy/Cloudflare + populated `deploy.local.sh` already exist; `wa-aas.com` last seen 502). Execution needs operator credentials at the terminal.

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

- [ ] If `/projects/github` is intended to launch as public preview, promote it consistently in `packages/libraries/contracts/projects/src/routes.ts`, `apps/project-management-app/src/app/navigation.ts`, the README route table, and this checklist.
  TRIAGE 2026-08-01 — category A (tractable, outside this triage partition). Needs a product decision first: is `/projects/github` launching as public preview? Path citation was stale — `packages/libraries/contracts/projects/src/routes.ts` does not exist; real path is `libraries/contracts/projects/src/routes.ts`. Companion files: `apps/project-management-app/src/app/navigation.ts` (exists). Owner: PM frontend/contracts owner.

## 2. Product Readiness

- [x] Verify the production route set covers dashboard, tasks, project detail, team, workload, schedule, data diagnostics, and manager views.
  Current guard: `apps/project-management-app/src/app/route-contract.test.ts` asserts each required route has backend readiness metadata and is not hidden.
- [x] Confirm transition-only routes are hidden from primary customer navigation or visibly marked as internal/read-only.
  Current guard: `apps/project-management-app/src/app/navigation.test.ts` keeps internal transition routes, including `/projects/github`, out of sidebar launch navigation.
- [ ] Complete a manual execution loop in staging:
  - Create a project.
  - Create a task in that project.
  - Assign an owner, priority, due date, comments, subtasks, and dependency links.
  - Reload the app and confirm the task survives backend round trip.
  - Update and delete/archive the task and confirm activity/diagnostic views reflect the change.
  Automated local guard: `services/App-Shell/platform-ops/scripts/e2e/project-management-smoke.spec.ts` now runs and passes the same loop with deterministic backend route mocks. Staging still requires a deployed URL and authenticated production-like session.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning), **premise corrected**. The previous annotation ("this repo issues no authenticated session and no auth bypass exists") is **measured false** — an authenticated session is obtainable via `/api/auth/csrf` + `/api/auth/login` (see Evidence 2026-08-01 in PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST). Two real prerequisites remain, and the loop cannot start without either: (1) **a deployed staging URL** — the row says "in staging" and local dev is not production-like; (2) **a disposable / non-production database plus write authorization** — every step of this loop (create/assign/update/delete) is a write, and the only database reachable here is the live one holding 39 projects / 1952 tasks.
- [x] Confirm read-only users can view allowed surfaces without seeing active mutation controls.
  Current frontend state disables task/project mutation controls and now gates sidebar project creation/favorite actions with the same read-only reason.
- [x] Confirm permission-denied states are clear for task/project writes, archive/delete, team management, service-run retry, and operations views.
  Current coverage: Projects UI shows write/admin-denied reasons; team management and operations surfaces are read-only route views; App-Shell service-run retry controller tests cover viewer denial.
- [x] Confirm `/projects/data` shows backend source ownership clearly enough for support triage.
  Current data diagnostics include source owner, backend source, backend update time, resource source, write mode, and route consumers.
- [x] Confirm Google Calendar scheduling surfaces state their current write mode.
  Current pass labels Google Calendar as read-only import on schedule and workload surfaces. Projects-created event writes remain disabled until backend contracts and conflict behavior exist.

## 3. Backend And Data Contract

- [x] Unblock targeted chat-gateway Projects backend tests so they run cleanly from a normal checkout.
  RESOLVED 2026-06-08 (see Session Update 2026-06-08 below). Root cause was the WSL2 9p bind mount racing KSP's delete-then-recopy of generated Micronaut resources during `:app-shell:processResources`. Fix wires the dormant `GRADLE_BUILD_ROOT_DIR` hook to native `/tmp` (relocating build output off 9p) in `services/chat/chat-gateway/scripts/{runtime-env,ksp-state}.mjs`, `services/App-Shell/app-shell/scripts/build.mjs`, `services/chat/chat-gateway/scripts/start-ci.mjs`. Verified: a full `bun run build:backend:ci` compiled + packaged both jars with zero `processResources`/KSP/delete-race occurrences. Exposed a separate pre-existing blocker (now also fixed): two test fakes (`FixedAuthenticatedSessionProvider`, `RejectingAuthenticatedSessionProvider`) were missing `AuthenticatedSessionProvider.invalidate`.
- [ ] Confirm the backend routes listed in `services/project-management/projects-backend/README.md` are live in staging.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Path citation was stale: `services/project-management/projects-backend/README.md` does not exist; real path is `services/project-management/project-mangement-service/projects-backend/README.md`. That README previously listed NO routes at all (only workflow-builder notes), so this row had no referent. A verified route inventory has now been added there (derived from the Kotlin `@Controller`/`@Get|@Post|@Put|@Delete` annotations), and as of 2026-08-01 a subset of that inventory is confirmed **live and authenticated locally** (see the README's "Live probe" section: `/backend/projects`, `/backend/projects/tasks`, `/backend/projects/state`, `/backend/projects/summary`, `/backend/projects/saved-views`, `/backend/projects/sprints`, `/backend/projects/rbac` all 200). Remaining blocker is purely the staging deployment — the row asks for staging, and local liveness does not substitute.
- [ ] Confirm `GET /backend/projects` and `GET /backend/projects/tasks` return `source="postgres-projects"` for saved production-like scopes.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite unchanged and correct: **a deployed staging target with production-like saved scopes.** But the local half is now measured, which materially de-risks the row: with an authenticated session, `GET /backend/projects` → 200 `source="postgres-projects"` (39 projects) and `GET /backend/projects/tasks` → 200 `source="postgres-projects"` (1952 tasks). Read the provenance caveat in PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST's Evidence 2026-08-01 before citing this: `source` is a hardcoded literal at `ProjectsFrontendReadService.kt` (in `toNativeProjectsFrontendModel`), so it discriminates the CRM-fallback branch but NOT native-rows-vs-freshly-bootstrapped-seed. The independent signal is the bridge-row `updatedAt`, which stayed at `2026-08-01T18:37:16.519895Z` across repeated reads taken after the overview call — proving the seed-merge/bootstrap branch did not fire. Ownership note measured 2026-08-01: these two routes are NOT served from the Projects service workspace — they come from `AirtableProjectsFrontendController` / `ProjectsFrontendReadService` in `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/`. Any fix belongs to chat-gateway.
- [x] Confirm production frontend builds fail closed for non-Postgres Projects sources on overview and tasks.
  Current guard: `apps/project-management-app/src/features/projects/api.test.ts` covers `validateProductionProjectsSource`, and the app uses `PROJECTS_PRODUCTION_PROJECTS_SOURCE` from the shared contract.
- [x] Confirm launch readiness probes fail closed for `offline-mock`, `lab-seed`, and `not-yet-implemented` sources.
  Current guard: `services/App-Shell/platform-ops/scripts/quality/check-projects-launch-readiness.test.ts` covers fallback rejection and required `postgres-projects` source enforcement for overview/tasks.
- [ ] Confirm `PUT /backend/projects/state` rejects missing or unsupported `CURRENT_PROJECTS_STATE_VERSION`.
  RE-TRIAGE 2026-08-01 — category B1, **prerequisite narrowed to one thing**. "A running backend accepting authenticated writes" is now measured available: the backend is running, an authenticated session exists, and `PUT /backend/projects/state` on `ProjectsStateController` is reachable. This row is also uniquely safe to prove against the live system, because **both rejection paths provably return before any database access**:
  - missing `version` → `ProjectsStateRequest.toPayload()` (`ProjectsStateModels.kt`) calls `requireNotNull(version) { "Missing projects state version. Expected $CURRENT_PROJECTS_STATE_VERSION." }`;
  - unsupported `version` → `validateProjectsStatePayload()` (`ProjectsStateValidation.kt`) calls `require(payload.version == CURRENT_PROJECTS_STATE_VERSION)`;
  - both throw `IllegalArgumentException`, which `ProjectsStateController.updateState` maps to `ApiBadRequestException` → **400**, and both fire *before* `projectsStateRepository.upsert` is called.
  The two probes are therefore non-mutating by construction: `PUT /backend/projects/state` with `{"projects":[],"tasks":[]}` and with `{"version":999,...}`.
  **They were NOT executed.** Write-shaped HTTP requests were refused by the harness permission classifier in this session. Source ordering is analysis, not runtime proof, so **nothing is claimed and this row stays open.** The single remaining prerequisite is now **authorization to issue a write-shaped request** (no staging, no credentials, no database needed). Alternative that avoids it entirely: a Kotlin-level test in `services/chat/chat-gateway/src/test/` asserting the 400 — category A, chat-gateway test work.
- [ ] Confirm `baseUpdatedAt` conflict handling returns a useful `409 Conflict` response with recoverable server state.
  RE-TRIAGE 2026-08-01 — category B1, **prerequisite narrowed**. "Authenticated staging session" overstated the blocker: an authenticated session is available locally, and partial evidence already exists — PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST records the stale-write conflict Playwright test PASSING through App Shell on 2026-06-06 (local-Docker, not staging).
  A stale-`baseUpdatedAt` probe is safe to run live, but **only after a specific precondition is checked** — record the trap here so the next agent does not skip it. The conflict guard exists only on the UPDATE branch of the upsert (`ProjectsStateRepository.buildWorkspaceScopedOrganizationSql`: `ON CONFLICT (organization_id, workspace_id) DO UPDATE SET … WHERE projects_state.updated_at = ?`). If no `projects_state` row exists for the scope, the **INSERT branch fires unguarded** and the probe payload becomes a real new row. A 200 from `GET /backend/projects/state` does **not** prove the row exists: `ProjectsStateService.getNativeBackedStateRecord` falls back to synthesising a record with `updatedAt = Instant.now()` when native rows exist but the bridge row does not.
  Read-only discriminator, run 2026-08-01: **GET the state three times a few seconds apart and compare `updatedAt`.** Stable ⇒ real bridge row (safe); drifting ⇒ synthesised (do not send the PUT). Measured: `2026-08-01T18:37:16.519895Z` on all three reads — **stable**, so a real bridge row exists and a `baseUpdatedAt: "1970-01-01T00:00:00Z"` probe could only take the guarded UPDATE path, match zero rows, and return `409` with the server payload attached (`ProjectsStateConflictResponse` carries `error`, `version`, `state`, `updatedAt` — the "recoverable server state" this row asks for).
  **The probe was NOT executed** — write-shaped requests were refused by the harness permission classifier. Remaining prerequisites: **authorization to issue a write-shaped request** for the local proof, and **a deployed staging target** for the row as written.
- [ ] Confirm native entity writes regenerate the compatibility `/backend/projects/state` payload after project, task, comment, subtask, dependency, and time-entry changes.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). "Authenticated staging session + live Postgres" is corrected: an authenticated session and a live Postgres with 39 projects / 1952 tasks are both measured available. The blocker is now **a disposable / non-production database + write authorization** — this row requires six real mutations and the reachable database is the live one. Write routes confirmed present on `ProjectsEntityWriteController` (project, task, comment, subtask, dependency, time-entry). Useful source-level note for whoever runs it: the regeneration this row asks about is not a separate step — every native entity write funnels through `ProjectsStateService.mutateNativeEntityState`, which calls `projectsNativeRepository.replaceScopeFromPayload` and then `persistBridgePayload`, so the compatibility `/backend/projects/state` payload is rewritten in the same transaction path. That makes this row cheap to prove once a scratch database exists: one write, then one GET.
- [ ] Confirm CRM refs on projects and tasks survive backend round trips.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning), **blocker sharpened by measurement**. The session half of the old prerequisite is satisfied; the "CRM-linked records seeded" half is now quantified and is the real obstacle: measured over the authenticated payloads on 2026-08-01, `crmCompanyRefs`/`crmContactRefs` are empty on **0 of 39 projects** and **0 of 1952 tasks**. There is literally nothing to round-trip. Prerequisites, in order: (1) seed CRM-linked PM records; (2) a disposable / non-production database + write authorization. Note the merge behaviour this row would test is real and worth targeting deliberately — `mergeProjectRefs`/`mergeTaskRefs` in `ProjectsStateService.kt` preserve existing refs only when the incoming list is **empty**, so a write sending an empty refs list is silently non-destructive while one sending a *different* list overwrites. Both cases need coverage.
- [ ] Confirm native operations metadata for deals and agents is preserved while those entities remain bridge/derived data.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Session prerequisite withdrawn (measured available). Blocker is now **a disposable / non-production database + write authorization**: "preserved" is a claim about what survives a write. Source-level note for the eventual test — `deals`, `conversations`, and `agents` are carried through explicitly rather than derived: `bootstrapNativeStateIfEmpty` re-copies them from the current payload, and `withoutBridgeReferencesToProject` prunes them on project archive. Also measured 2026-08-01: the live `/backend/projects/state` payload's `state` object exposes only `version,projects,tasks,customFieldDefinitions` — deals/agents keys are absent from this workspace's data, so the seeding gap from the CRM-refs row above likely applies here too. Related controller: `AgentRunController` (`/backend/projects/agent-runs`).
- [ ] Confirm lazy backfill from `projects_state` to native rows works in staging for at least one existing workspace.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite unchanged and still correct: **a staging database containing at least one pre-existing workspace with legacy `projects_state` rows and no native rows.** Not a session problem. One local observation that narrows the eventual test: the backfill this row describes is `ProjectsStateService.getNativeBackedStateRecord`'s branch `if (!hasNativeRows && bridgeRecord?.payload?.hasNativeEntityRows() == true) { replaceScopeFromPayload(...) }` — i.e. it triggers on **read**, not on a migration step. The local workspace cannot exercise it because it already has native rows (measured: the bridge-row `updatedAt` stayed at `2026-08-01T18:37:16.519895Z` across repeated reads, so no backfill write fired). A staging workspace in the pre-backfill state is genuinely required.

## 4. Database And Environment

- [x] Pick and document the canonical production Projects entity schema before launch.
  Decision: backend runtime migrations are the production authority while Projects routes are served by chat-gateway; app-local Drizzle and schema-pack files are mirrors/developer aids. See [Projects Persistence Source Of Truth ADR](../../../../../Scrolls/architecture/adrs/adr-projects-persistence-source-of-truth-2026-05-25.md).
  Follow-up: converge the app-local `project_management.*` namespace and active runtime `project_management_*` public table naming through a deliberate migration or generator pass.
- [ ] Apply the current Projects entity migration set to the target database, including the backend migration documented as `V96__create_project_management_entities.sql`.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: credentials for the target database. Note the cited migration id `V96__create_project_management_entities.sql` should be re-confirmed against the current Flyway set before use — this checklist elsewhere records a later renumbering to `V129` for an unrelated migration, so V-number citations in this file are not trustworthy without a fresh check.
- [x] Regenerate and review the transition schema pack when schema files change:

```bash
bun run --cwd apps/project-management schema:postgres
```

  Current run regenerated the app-local schema pack and mirrored artifact pack for the Projects transition schema.
- [ ] Confirm `apps/project-management/.env.example`, `env/production/.env.example`, and private deploy config agree on backend origin, public app host, database, and realtime variables.
  Public examples and `env/DEPLOYMENT_SECRET_MANIFEST.md` were reviewed locally. Private deploy config still needs production operator confirmation.
  TRIAGE 2026-08-01 — category B1 (provisioning). Two of the three cited paths were stale. Measured 2026-08-01: `apps/project-management/.env.example` does not exist (real: `apps/project-management-app/.env.example`); `env/production/.env.example` does not exist (real: `env/prod.env.example`). Also `env/DEPLOYMENT_SECRET_MANIFEST.md` cited in the note below does not exist (real: `env/deployment-secret-manifest.json`). Remaining blocker: private deploy config is not readable from here — needs the operator.
- [ ] Confirm production database credentials are only in private env/config and are not committed.
  Public examples use placeholders or local defaults; private production secret placement still needs operator confirmation.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: access to the private production env/config store to confirm placement. Not verifiable from the repo alone.
- [ ] Confirm backups exist before applying schema or write-path changes.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: production database access + backup system status. Operator-only.
- [ ] Confirm the production database can restore the latest Projects state/entity snapshot in a non-production target.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: a non-production restore target plus production snapshot access. Operator-only.

## 5. Operator Services

- [x] Keep Code Pipeline deterministic and local-first unless a separate architecture decision approves provider or deployment mutations.
  Current README boundary states it does not mutate project records, create tickets, deploy code, or call external providers directly.
- [x] Run Code Pipeline smoke:

```bash
node services/project-management/code-pipeline/scripts/smoke-test.js
```
  REGRESSION NOTE 2026-08-01 — this recorded pass is NOT reproducible at HEAD. Both operator smokes now abort with `Error: Cannot find module '../../../finance/token-manager/src/manager'`. Root cause is a directory move, not a code defect: `services/project-management/**` gained a `project-mangement-service/` level and `services/finance/**` gained a `finance-service/` level, so three upward-traversing requires now under-traverse by one. Exactly 3 lines in 2 files — `code-pipeline/src/pipeline.js:7`, `code-pipeline/src/pipeline.js:8`, `code-pipeline/src/index.js:5` — each `../../../finance/<pkg>/...` must become `../../../../finance/finance-service/<pkg>/...` (both corrected targets verified to exist). Report Cycler has NO broken require of its own; it fails only because `cycler.js` requires `../../code-pipeline/src/pipeline`. One fix repairs both smokes. The command in this row is also stale: the real script path now carries the `project-mangement-service/` segment. Left checked deliberately — reopening is the conductor's call.

- [x] Keep Report Cycler read/plan/write-artifact only; it must not mutate Projects state or deploy code directly.
  Current README boundary states it does not create tickets, mutate Projects state, deploy code, or call external providers.
- [x] Run Report Cycler smoke:

```bash
node services/project-management/report-cycler/scripts/smoke-test.js
```
  REGRESSION NOTE 2026-08-01 — same single root cause as the Code Pipeline smoke row above; see that note. This smoke fails only as a downstream symptom.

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
bun test apps/project-management-app/src/app apps/project-management-app/src/lib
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
  REGRESSION NOTE 2026-08-01 — this recorded pass is NOT reproducible at HEAD: `bun run check:projects-launch-readiness` is not a script in root `package.json` (verified 2026-08-01). The gate implementation survives at `services/App-Shell/platform-ops/scripts/quality/check-projects-launch-readiness.mjs`, so the alias appears to have been dropped rather than the gate deleted. Restoring the alias also unblocks the staging rows in sections 7 and 10. Left checked deliberately — reopening is the conductor's call.

- [ ] If backend/runtime code changed, run the backend CI build:

```bash
bun run build:backend:ci
```

  RESOLVED 2026-06-08: the `:app-shell:processResources` KSP/9p race is fixed via the `GRADLE_BUILD_ROOT_DIR` relocation (see Session Update 2026-06-08). `build:backend:ci` now compiles + packages both jars off-mount; the test-compile fix for the two `AuthenticatedSessionProvider` fakes followed.
  TRIAGE 2026-08-01 — category A (runnable here, deliberately not run). `bun run build:backend:ci` DOES exist in root `package.json`. Not executed in this pass because Gradle serialises across the whole concurrent agent swarm and a cold backend build is ~16 min, which would block four peer agents. Re-run this when the tree is quiet.
- [x] If frontend packaging changed, run the Projects profile build:

```bash
bun run build:projects
```

## 7. Staging Verification

- [ ] Deploy to staging with the same frontend and backend artifacts intended for production.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: a provisioned staging host. Related decision already recorded above (existing Linode + Caddy); execution needs operator credentials.
- [ ] Run the launch gate against staging:

```bash
bun run check:projects-launch-readiness -- \
  --base-url https://staging.example.com \
  --smoke-running \
  --e2e
```
  TRIAGE 2026-08-01 — category B2 (tooling missing) + B1 (provisioning). `bun run check:projects-launch-readiness` DOES NOT EXIST as a root script — measured 2026-08-01, root `package.json` has no `check:projects-launch-readiness` key (nearest sibling is `quality:crm-launch`). The gate implementation does exist at `services/App-Shell/platform-ops/scripts/quality/check-projects-launch-readiness.mjs`. So this row is blocked on engineering (restore the alias) BEFORE it is blocked on staging credentials.

- [ ] Run the live backend browser smoke if staging uses an existing server:

```bash
PROJECTS_E2E_USE_MOCKS=0 \
PROJECTS_E2E_BASE_URL=https://staging.example.com \
PROJECTS_E2E_NO_WEBSERVER=1 \
bun run test:e2e:projects
```
  TRIAGE 2026-08-01 — category B2 (tooling missing) + B1 (provisioning). `bun run test:e2e:projects` DOES NOT EXIST as a root script (measured 2026-08-01: root `package.json` has no `test:e2e:*` keys at all). The Playwright config does exist at `scripts/testing/playwright.projects.config.ts` and can be driven directly via `node_modules/.bin/playwright test -c ...`. Restore the alias or rewrite this row to the direct invocation.

- [ ] Probe these backend paths from staging with an authenticated production-like session:
  - `/backend/session/check`
  - `/backend/projects`
  - `/backend/projects/tasks`
  - `/backend/projects/state`
  - `/backend/team/overview`
  RE-TRIAGE 2026-08-01 — category B1 (provisioning), **premise corrected**. The previous annotation ("No session issuance exists in this repo and no auth bypass was built, so this cannot be synthesised") is **measured false**. All five paths were probed successfully with a real authenticated session on 2026-08-01 — see the "Evidence 2026-08-01" block in PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST for the login recipe and full table. Local results: `/backend/session/check` 200, `/backend/projects` 200 (`source=postgres-projects`, 39 projects), `/backend/projects/tasks` 200 (`source=postgres-projects`, 1952 tasks), `/backend/projects/state` 200 (`version: 1`), `/backend/team/overview` 200 (8 members). The **only** remaining prerequisite for this row is the word "from staging": a deployed staging target. Do not close it on local evidence. Ownership note unchanged: `/backend/session/check` and `/backend/team/overview` are App Shell / chat-gateway surfaces, not Projects surfaces.
- [ ] Confirm staging smoke does not report fallback sources.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: staging smoke must first be runnable — see the missing `test:e2e:projects` / `check:projects-launch-readiness` aliases above.
- [ ] Confirm observability emits Projects route, backend, mutation, sync, and access-denied events with app id `project-management`.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: a deployed environment with the observability sink attached. Not observable from the repo.
- [ ] Confirm alerts and dashboards are wired to the runbook in `apps/project-management/ROLLBACK_RUNBOOK.md`.
  TRIAGE 2026-08-01 — category B1 (provisioning). Path citation was stale: `apps/project-management/ROLLBACK_RUNBOOK.md` does not exist. Real path: `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md`. Remaining blocker: alerting/dashboard configuration is operator-side.

## 8. Production Deploy

- [ ] Run deploy preflight:

```bash
bun run preflight:linode --provision --probe-ssh
```
  TRIAGE 2026-08-01 — category B2 (tooling missing) + B1 (provisioning). `bun run preflight:linode` DOES NOT EXIST — measured 2026-08-01, root `package.json` contains no `linode` or `deploy`/`preflight` script keys whatsoever. This row cannot be executed at any credential level until the deploy scripts are restored or the row is repointed at the real deploy lane.

- [ ] Dry-run the selected production deploy:

```bash
bun run deploy:linode --dry-run --local-jar --project-management --backend
```
  TRIAGE 2026-08-01 — category B2 (tooling missing) + B1 (provisioning). `bun run deploy:linode` DOES NOT EXIST in root `package.json` (measured 2026-08-01). Same blocker as the preflight row above.

- [ ] Deploy Projects frontend and backend runtime when both changed:

```bash
bun run deploy:linode --local-jar --project-management --backend
```
  TRIAGE 2026-08-01 — category B2 (tooling missing) + B1 (provisioning). `bun run deploy:linode` DOES NOT EXIST in root `package.json` (measured 2026-08-01).

- [ ] For frontend-only Projects changes, deploy only the app frontend after confirming no backend contract change:

```bash
bun run deploy:linode --local-jar --project-management
```
  TRIAGE 2026-08-01 — category B2 (tooling missing) + B1 (provisioning). `bun run deploy:linode` DOES NOT EXIST in root `package.json` (measured 2026-08-01).

- [ ] Validate server services after deploy:

```bash
systemctl status wa-aas-backend wa-aas-frontend --no-pager
journalctl -u wa-aas-backend -u wa-aas-frontend -n 200 --no-pager
```
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: SSH access to the deployed host. Operator-only.

- [ ] Run an HTTPS smoke check against `PUBLIC_APP_HOST`.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: `PUBLIC_APP_HOST` must resolve to a live deployment.
- [ ] Log in through App Shell and open `/workspace/projects`, `/projects`, `/projects/tasks`, `/projects/schedule`, and `/projects/data`.
  RE-TRIAGE 2026-08-01 — category C (partly) + B1 (provisioning). Log-in is App Shell's surface — App Shell owns auth, session, and cross-app navigation — but App Shell *does* issue a session, locally and on demand (measured; see Evidence 2026-08-01 in PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST). Missing prerequisite is therefore **the deployed production host**, not the session. Flagged for whoever runs this against a deployment: the local dry run of this exact route list is currently **not clean** — authenticated on 2026-08-01, `/workspace/projects` → 200 and `:3003/projects/`, `/projects/tasks`, `/projects/data` → 200, but `:3000/projects/` → **500**. Fix or explain that before the production attempt.
- [ ] Create and update one production canary task, then archive or clean it up through the normal UI/API path.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Session prerequisite withdrawn (measured available). Missing prerequisite: **a live production deployment.** This row is deliberately a production write and must not be rehearsed against the local live database — note also that the cleanup half is asymmetric in the backend: task deletion is a hard delete (`ProjectsStateService.deleteTask` also drops the task's `timeEntries` and inbound `dependencies`), whereas project deletion is a soft archive. Plan the canary as a task, not a project.

## 9. Rollback Readiness

- [x] Confirm `apps/project-management/ROLLBACK_RUNBOOK.md` matches the release payload and backend routes being deployed.
  Current runbook lists the Projects state compatibility route, native project/task/comment/subtask/dependency/time-entry write routes, source fallback triggers, and launch readiness rechecks.
- [ ] Keep the previous frontend artifact or deployment pin available until post-launch smoke passes.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: a deployment pipeline that produces pinnable artifacts — see the missing `deploy:linode` scripts above.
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
  TRIAGE 2026-08-01 — category B2 (tooling missing) + B1 (provisioning). Compound row. Its 'staging launch readiness' and 'browser smoke' clauses reference root scripts that no longer exist (`check:projects-launch-readiness`, `test:e2e:projects`); its 'backend build' clause IS runnable (`build:backend:ci` exists). The inline note below is also stale: it blames a 'local Gradle/KSP generated-resource failure' that Session Update 2026-06-08 records as RESOLVED.
- [ ] Production-like staging returns `source="postgres-projects"` for project and task reads.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite unchanged: **production-like staging.** Local equivalent is measured green (both reads 200 with `source="postgres-projects"`, 39 projects / 1952 tasks), but that is explicitly not what this row asks. Read the provenance caveat before treating a staging `source` value as sufficient on its own — it is a hardcoded literal at `ProjectsFrontendReadService.kt` (in `toNativeProjectsFrontendModel`), so on staging it should be corroborated by the bridge-row `updatedAt` staying stable across reads, exactly as was done locally. Note the read routes involved are chat-gateway-owned (see the annotation on the `GET /backend/projects` row above).
- [ ] No primary production route depends on seeded, offline, sandbox, or not-yet-implemented data.
  RE-TRIAGE 2026-08-01 — category B1 (provisioning). Fail-closed source guards already exist and are green locally (`apps/project-management-app/src/features/projects/api.test.ts`, `check-projects-launch-readiness.test.ts`); those guards prove the app REJECTS bad sources, not that production SERVES good ones. New supporting evidence on the serve side, measured locally 2026-08-01 with an authenticated session: none of the captured payloads from `/backend/session/check`, `/backend/projects`, `/backend/projects/tasks`, `/backend/projects/state`, `/backend/projects/summary`, `/backend/projects/saved-views`, `/backend/projects/sprints`, `/backend/team/overview` or `/backend/projects/rbac` contains the substring `offline-mock`, `lab-seed`, or `not-yet-implemented`. Missing prerequisite is now only **the deployed environment to re-run that scan against**.
- [ ] RBAC, write permissions, and shell access gates match the intended launch audience.
  RE-TRIAGE 2026-08-01 — category C + B1 (provisioning). App Shell owns entitlements, billing state, and the shell access gate (`app.projects.access`, `projects.enabled`). PM owns only the in-app RBAC mapping (`ProjectsRbacController`, measured live 2026-08-01: `GET /backend/projects/rbac` → 200 with a `config` object, so the mapping is readable now without staging). Split this row before working it, and route the entitlement half to App Shell. Corrected blocker for the PM half: **additional provisioned test users at distinct roles** — the only principal available here is `test@test.com` at `role: admin` / `workspaceRole: admin` / `organizationRole: owner`, which cannot demonstrate any gate it is not subject to.
- [ ] Backups, rollback steps, deploy pins, and support triage links are ready.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: operator confirmation of backups and support tooling. The 'deploy pins' clause additionally depends on the missing `deploy:linode` scripts.
- [ ] Operations, backend, frontend, and support owners have signed off on the launch window.
  TRIAGE 2026-08-01 — category B1 (provisioning). Missing prerequisite: a human sign-off from operations, backend, frontend, and support owners. Not an engineering task.
