# Projects Production Launch Checklist

Last reviewed: 2026-08-01 (triage pass — see "Triage legend" below; no rows flipped).

Goal: make the Projects workspace production-ready on a public URL, with paid signup, onboarding, tenant-safe project data, and supportable operations.

Related checklists (paths re-measured 2026-08-01; the `apps/project-management/**` directory does not exist in this tree, so every prior citation under it was dead):

- App Shell production feature pass: `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md` — **moved out of the PM lane on 2026-08-01**. Rows below that depend on it are upstream App Shell dependencies; they cannot be closed from PM.
- Credential/testing pass: `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`
- Rollback runbook: `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md`

## Current Evidence

- Active app package: `apps/project-management-app/src/app/package.json`.
- Active route tree: `apps/project-management-app/src/app/routes.ts`. The legacy `apps/project-management/projects_pages` folder no longer exists anywhere in the tree (`find apps -type d -name projects_pages` → no match, 2026-08-01), so the "is it in the active router" question is moot by deletion.
- Active UI components and tokens: `apps/project-management-app/src/app/project_mangement_components/project-ui-theme.ts` (verified present).
- Production data contract: `libraries/contracts/projects/src/api-contract.ts` requires `source: "postgres-projects"` for overview and tasks. Verified: the path resolves (`readlink -f`) to `apps/app-shell-app/contracts/projects/src/api-contract.ts`, which exports `PROJECTS_PRODUCTION_PROJECTS_SOURCE = "postgres-projects"` and pins it for overview, summary, tasks, state, notifications, sprints, attachments, and recurring-task-rule responses.
- Frontend live-data guard: `apps/project-management-app/src/features/projects/api.ts` rejects non-Postgres sources in production.
- Session/profile bootstrap: `apps/project-management-app/src/app/project_mangement_components/current-user.tsx` loads `/backend/profile` and fails closed outside allowed lab/offline modes.
- Permissions: `apps/project-management-app/src/app/permissions.ts` maps `app.projects.access`, workspace, content, organization, and platform permissions.
- Native database schema: `apps/project-management-app/src/lib/db/schema.ts` creates workspace-scoped Projects tables in schema `project_management`.
- Launch gate script: `scripts/quality/check-projects-launch-readiness.mjs`. **Invoke it by path — there is no root `bun run` alias.** Measured 2026-08-01: `bun scripts/quality/check-projects-launch-readiness.mjs --help` → exit 0, usage banner printed; `bun run check:projects-launch-readiness -- --help` → `error: Script not found`. See "Root-alias drift" below.
- Existing app env example is database-only: `apps/project-management-app/src/app/.env.example` (7 keys, all `DATABASE_*`). It carries none of the app-URL, backend-origin, auth, email, realtime, analytics, or payment keys that the P0 env row requires; the full contract lives in `CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md` §Credential Inventory (13 groups, verified present 2026-08-01).
- Shared billing UI/API exists in App Shell at `libraries/platform/app-shell/src/settings/features/billing/api.ts`; Projects should consume App Shell auth, checkout, billing, entitlement, and permission claims instead of exposing a parallel local payment/auth flow.

## No-Credential Pass Completed

These items were completed from repository evidence without production/staging credentials.

- [x] Confirmed active production route ownership is `apps/project-management-app/src/app/routes.ts`, not the legacy `projects_pages` folder.
- [x] Added `apps/project-management/projects_pages/README.md` to label legacy/prototype pages as non-production evidence.
  Superseded 2026-08-01: the whole `apps/project-management/` directory, `projects_pages` included,
  has been deleted from the tree. The intent (stop validating production work against inactive pages)
  is satisfied by deletion; the artifact this row names is gone. Not a regression, but not re-checkable
  either.
- [x] Confirmed active UI/token surfaces are under `apps/project-management-app/src/app/project_mangement_components` and app-shell workspace tokens.
- [x] Confirmed production Projects overview/tasks require `source: "postgres-projects"` through the shared Projects API contract and frontend validation.
- [x] Confirmed the launch readiness script probes core Projects routes and backend endpoints and rejects fallback sources.
  **PROPOSED REOPEN 2026-08-02 (wave 23) — left `[x]` for the conductor to arbitrate; not flipped here.**
  The probe *logic* is real and unit-tested (`bun test scripts/quality/check-projects-launch-readiness.test.ts`
  → 5/5), which is why this row looks earned. But the probes are **unreachable at runtime**, so the
  script does not in fact "probe core Projects routes and backend endpoints" — it can never get there.
  Measured: `bun run check:projects-launch-readiness -- --skip-types --skip-build --skip-tests --json`
  → **exit 1 after 6 ms**, output
  `{"id":"projects-lint","cwd":"apps/project-management/src/app","error":"ENOENT: no such file or directory, posix_spawn 'bun'"}`.
  Two compounding causes in `services/App-Shell/scripts/quality/check-projects-launch-readiness.mjs`:
  (1) line 14 sets `projectsDir` to `apps/project-management/src/app`, deleted in the rename to
  `project-management-app`; (2) the `projects-lint` step is unconditional — there is no `--skip-lint`,
  so **no** flag combination reaches `smokeRunning()` / `evaluateProjectsLaunchProbe()`.
  Net: the unit tests exercise `evaluateProjectsLaunchProbe` directly, never through the CLI, so a
  green unit suite and a dead gate coexist. Fix is outside the PM partition (App Shell owns that file).
- [ ] Added the missing root `check:projects-launch-readiness` script alias for the launch gate. **REOPENED 2026-08-01 (wave 13, conductor-verified).** The claim is about the **root** script and the root does not have it. `grep -c '"check:projects-launch-readiness"' package.json` -> **0**; `launch/package.json` -> **1**. Root `package.json` is NOT a symlink to `launch/` (different inodes, verified) — they are divergent files — so `bun run check:projects-launch-readiness` from the repo root still fails. Fix: add the alias to the ROOT package.json, or reword the row to name `launch/package.json`.
  **DISPUTED 2026-08-01 — this claim does not hold at HEAD.** The alias is absent from the repo-root
  `package.json`; `bun run check:projects-launch-readiness -- --help` → `error: Script not found`. It
  exists only in `launch/package.json:366`, which `bun run` at the root does not read. The script
  itself is fine by path. Left `[x]` for the conductor to arbitrate; the fix is a root-`package.json`
  edit, which is App Shell's.
  **ALIAS ADDED 2026-08-02 (wave 23) — but DO NOT flip this row: the gate underneath it is broken.**
  The alias now exists in the ROOT `package.json` and resolves:
  `bun run check:projects-launch-readiness -- --help` → usage text, **exit 0** (was
  `error: Script not found`). That closes the root-vs-launch divergence this reopen named.
  It does **not** make the launch gate runnable. Measured, with every skippable step skipped:
  `bun run check:projects-launch-readiness -- --skip-types --skip-build --skip-tests --json`
  → **exit 1** in 6 ms with
  `{"id":"projects-lint","cwd":"apps/project-management/src/app","error":"ENOENT: no such file or directory, posix_spawn 'bun'"}`.
  Root cause: `services/App-Shell/scripts/quality/check-projects-launch-readiness.mjs:14` still sets
  `projectsDir = path.join(rootDir, "apps", "project-management", "src", "app")`, a directory deleted
  when the app was renamed to `project-management-app`. Every step spawns with that dead `cwd`, so the
  gate has not actually executed lint/types/build/tests since the rename — it fails fast and would do
  so even against a live staging `--base-url`, because the local steps run before any probe.
  Second defect in the same file: the `projects-lint` step is **unconditional** — there is no
  `--skip-lint`, so no flag combination can reach the probe stage.
  Fix belongs in `services/App-Shell/scripts/quality/check-projects-launch-readiness.mjs`, which is
  **outside the PM partition**. Deferred, not done.
- [ ] Fixed the Projects Playwright config so `bun run test:e2e:projects` starts the real app package at `apps/project-management-app/src/app`. **REOPENED 2026-08-01 (wave 13, conductor-verified).** Same root-vs-launch divergence: `grep -c '"test:e2e:projects"' package.json` -> **0**, `launch/package.json` -> **1**. The Playwright config may well be fixed, but the row's own proof command is unreachable from the root, so the claim as written does not hold.
  **PARTIALLY DISPUTED 2026-08-01.** `scripts/testing/playwright.projects.config.ts` exists, and
  `bun test scripts/quality/check-projects-launch-readiness.test.ts` passes (5/5). But
  `bun run test:e2e:projects` → `error: Script not found`: the root `package.json` has **no
  `test:e2e:*` key at all**; the alias lives only at `launch/package.json:292`. The config fix may
  well be real — the command quoted as evidence for it is not runnable.
  **RESOLVED 2026-08-02 (wave 23) — both halves now measured; safe for the conductor to flip.**
  (a) Alias: `test:e2e:projects` and `test:e2e:projects:headed` added to the ROOT `package.json`
  (copied verbatim from `launch/package.json:292-293`; the binary they name,
  `apps/app-shell-app/src/app/node_modules/.bin/playwright`, exists).
  `PROJECTS_E2E_NO_WEBSERVER=1 bun run test:e2e:projects -- --list` → **exit 0**, config parsed,
  **43 tests** enumerated from `project-management-smoke.spec.ts`. Previously `error: Script not found`.
  (b) The config claim itself, verified by *resolving the exported config object* rather than reading
  source text — `bun -e 'import("./scripts/testing/playwright.projects.config.ts")'` →
  `webServer.command = bun run --cwd <repo>/apps/project-management-app/src/app dev -- --host 127.0.0.1 --port 3003`,
  `webServer.url = http://127.0.0.1:3003/projects/?lab=true&seed=true`.
  So the webServer does target the real app package, as the row claims.
  **Proven:** the root alias resolves; the config parses and enumerates its 43 tests; the webServer is
  configured to launch the real app package at `apps/project-management-app/src/app`. That is the
  entire defect this row was reopened for, and it is fixed.
  **Not proven:** that the dev server actually boots and those 43 tests pass — the server was not
  started (out of scope this wave; booting it is a build on a contended host). That residual belongs
  to the separate mocked-smoke row, not to this one.
- [x] Confirmed mocked Playwright Projects smoke passes local route and workflow coverage without credentials.
- [x] Confirmed live backend staging smoke already exists behind `PROJECTS_E2E_USE_MOCKS=0`.
- [x] Added `apps/project-management/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md` to make App Shell the explicit owner for Projects auth, billing, checkout, onboarding, app access, and permission claims.
  Path updated 2026-08-01: the file now lives at
  `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md`
  and was **moved out of the PM lane**. The claim still holds; the citation was dead.
- [x] Documented the credentialed staging and production pass in `apps/project-management/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`.
  Path updated 2026-08-01:
  `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`.
  Contents verified this pass: 114 lines, 13 credential groups including the payment-provider group
  (provider choice, sandbox + live credentials, product/price IDs, webhook signing key, checkout
  success/cancel URLs, customer portal URL). The env-contract claim is earned.
- [x] Patched deploy scaffolding to include `AUTH_LOGIN_CHALLENGE_SIGNING_SECRET`, which production startup validation requires.
- [x] Added the missing login challenge secret to backend/deploy env examples.
- [x] Fixed the shared shader preference hook so the workspace loader renders hydration-stable markup before reading browser storage.
- [x] Documented that App Shell billing settings exist, while Projects-aware App Shell checkout, subscription, webhook, and entitlement wiring remains open.
- [x] Documented the Drizzle output mismatch that must be resolved before staging migrations.
- [x] Added a shared App Shell Projects entitlement helper for paid `starter`, `professional`, and `enterprise` plans in `active`, `trialing`, `grace`, or `comped` states.
- [x] Extended App Shell registry/session mapping so an active Projects entitlement grants `app.projects.access`, and inactive billing states strip that app permission from normal users.
- [x] Updated Projects frontend permissions so read/write/manage controls require both Projects entitlement and the existing App Shell role/permission claims.
- [x] Updated backend Projects access policy so read/write/manage checks require Projects entitlement before role or permission checks.
- [x] Removed the stale `apps/project-management/db/drizzle` generated output. The canonical Projects migration path is now `apps/project-management-app/src/app/drizzle` using schema `project_management`.

External references used for payment and deploy readiness:

- Stripe go-live checklist: https://docs.stripe.com/get-started/checklist/go-live
- Stripe Checkout overview: https://docs.stripe.com/payments/checkout
- Stripe webhooks: https://docs.stripe.com/webhooks
- Next.js deploying: https://nextjs.org/docs/app/getting-started/deploying

## Triage legend (2026-08-01)

Every open row below carries exactly one category tag and a **named** prerequisite. "Blocked"
without a name is not an acceptable annotation in this file.

| Tag | Meaning |
| --- | --- |
| **(A)** | Source- or doc-tractable now. No credential, no origin, no session, no third party. If it is still open it is because the work has not been done, or because a named *decision owner* has not decided — not because the environment is missing. |
| **(B)** | Needs a deployed URL, a public origin, credentials, live Postgres rows, a provider/billing account, or an authenticated session. |
| **(C)** | Not PM's. App Shell owns auth, session, onboarding, checkout, billing, entitlements, and cross-app routing/shell chrome. PM cannot close these; the pointer names who can. |

Counts: **A = 6, B = 18, C = 25** across 49 open rows. Of the six (A) rows, **two are PM-owned
decisions that could be made today** (canonical migration source; delete/archive semantics — and per
the evidence below they are really one decision), two are engineering work that lands in
`apps/project-management-app/**` and so needs an agent whose partition covers app source, one is a
retention plan waiting on a named data-retention owner, and one is a stale note now corrected.
So the honest read is: **no (A) row is closable by the PM service-doc partition alone**, and the lane's
throughput is gated on decisions and on App Shell, not on effort.

### Measured environment facts these tags rest on

Re-measured 2026-08-01 on this host; do not re-derive from prose.

- **No authenticated session issuance exists**, and an auth bypass was deliberately not built. Every
  row whose proof needs a logged-in user is (B) and stays open, however easy it looks.
- Runtime: `http://127.0.0.1:3003/` responds (HTTP 404 at `/`, i.e. the server is up and routing);
  `http://127.0.0.1:3000/` responds 200 and is auth-gated. Postgres is up.
- All six backend routes the launch gate probes resolve through the running stack and return **401**,
  not 404/502: `/backend/profile`, `/backend/session/check`, `/backend/projects`,
  `/backend/projects/tasks`, `/backend/projects/state`, `/backend/team/overview`. Route existence is
  therefore proven; *response content* is not, and cannot be until sessions exist.
- `apps/app-shell-next/` **no longer exists**; it is now `apps/app-shell-app/`. Four Verification
  Gate rows cited the old path. All four were replayed at the corrected path this pass — three still
  pass, and `workspaceRegistry.test.ts` is now **0 pass / 17 fail** on an App Shell registry-config
  error. See the Verification Gates section; that file carries the App Shell half of the Projects
  entitlement evidence.
- Do **not** build the app to satisfy any row here: `next build` is type-blind for every subapp, and
  a peer agent may hold the shared `.next` build lock.

### Root-alias drift (affects several rows and three prior `[x]` claims)

`package.json` (repo root) and `launch/package.json` are two separate tracked files that have
diverged. The Projects launch/E2E aliases exist **only** in `launch/package.json`:
`check:projects-launch-readiness` (line 366), `test:e2e:projects` / `:headed` (lines 292-293),
`check-types:projects` (line 268). From the repo root all three fail with `error: Script not found`.
The underlying scripts are fine and run by path. Fixing this is a root-`package.json` / App Shell
call, not PM's. Fuller measurement: `services/project-management/db/README.md` §"Why those aliases
'disappeared'".

Consequence for this file: rows 36 and 37 of "No-Credential Pass Completed" and the
`bun run check:projects-launch-readiness -- --help` gate assert commands that do not exist at the
root. They are flagged in place rather than flipped.

### Two migration systems are live at once (drives the P0 migration row and Open Decision "canonical migration source")

Measured 2026-08-01, and this is the highest-value unresolved fact in the lane:

- **Flyway** — `services/chat/chat-gateway/src/main/resources/db/migration/project-management/`,
  29 versioned files (`V26__add_projects_state.sql` … `V96__create_project_management_entities.sql`).
  V96 creates **flat, prefixed tables in the default schema**: `project_management_projects`,
  `project_management_tasks`, `project_management_task_comments`,
  `project_management_task_dependencies`, `project_management_task_subtasks`,
  `project_management_time_entries`, `project_management_activity_logs`.
- **Drizzle** — `apps/project-management-app/src/app/drizzle/` (`0000`, `0001`, `0002`). Creates
  **27 schema-qualified tables** under `project_management.*`: `project_management.projects`,
  `.tasks`, `.task_comments`, `.task_dependencies`, `.task_subtasks`, `.time_entries`,
  `.activity_logs`, plus 20 with no Flyway counterpart (portfolios, objectives, intake forms,
  dashboards, triage inbox, CRM refs, …).
- **The serving backend reads the Flyway tables only.** `ProjectsNativeRepository.kt`,
  `ProjectsSearchRepository.kt`, `ProjectsInboundEmailTenantResolver.kt`, and
  `ProjectsClientReportingAutomation.kt` all reference `project_management_projects`; a grep for
  `project_management.projects` / `project_management.tasks` across the Kotlin sources returns
  **zero** hits. The Drizzle output is not what production reads.

- **They encode opposite delete semantics.** Drizzle: 42 foreign keys, **all 42 `ON DELETE NO ACTION`**.
  Flyway `V96`: 21 foreign keys, **all 21 `ON DELETE CASCADE`**. Same seven entities, inverted
  behaviour — under the system production actually reads, deleting a project destroys its tasks,
  comments, subtasks, dependencies, time entries, and activity logs.

So the seven overlapping entities exist twice, in two shapes, in two schemas, under two migration
tools, with opposite delete behaviour. The `[x]` row that "reconciled the two Projects Drizzle
outputs" reconciled `db/drizzle` vs `src/app/drizzle` only — a narrower claim that still holds; it
did **not** reconcile Drizzle against Flyway, and nothing in this file previously said so.

Full working, including the exact commands: `services/project-management/db/README.md`
§"Flyway is not the only migration system in this lane".

## P0 Blockers

These must be closed before accepting real customers or live payments.

- [ ] **(C)** Decide the production URL and route ownership: public app URL, shell entry URL, `/projects/` canonical route, and redirects from marketing/signup/payment success.
  Prerequisite: App Shell owns cross-app routing and the shell entry URL; the marketing/signup/payment-success redirects are checkout-flow surfaces. PM can name `/projects/` as its canonical subpath and nothing else. Blocked on the App Shell routing owner + `Shellscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md`.
- [ ] **(B)** Configure production deployment for a server-capable Next.js target. Next supports Node.js server and Docker deployments for full feature support; do not treat this app as a static export. Credentialed host setup is tracked in `CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`.
  Monthly closeout 2026-06-05: `apps/project-management-app/src/app/next.config.ts` uses `createSubAppNextConfig("projects", ...)`, sets `backendProxyMode: "remote-only"`, and has no static export setting. Production still needs a concrete Node/server or Docker host selection and credentialed deployment proof.
  Prerequisite (2026-08-01): the source half is already satisfied and re-verified — `next.config.ts:11,14` still shows `createSubAppNextConfig("projects", ...)` with `backendProxyMode: "remote-only"` and no `output: "export"`. What remains is entirely credentialed: `REMOTE_HOST` / `REMOTE_USER` / `REMOTE_ROOT` / deploy key per `CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md` §Credential Inventory row 1, plus a hosting-provider decision (see Open Decisions). Not closable from source.
- [x] Define the production credential inventory and testing-pass env contract in `CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`.
- [ ] **(B)** Populate and validate production/staging env values for app URL, backend origin/proxy, auth/session, email, realtime, analytics, error reporting, payment provider keys, webhook secrets, price IDs, success/cancel URLs, and customer portal URL.
  Prerequisite: the credential values themselves. The *contract* is already written (`CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md` §Credential Inventory, 13 groups, verified 2026-08-01) — this row is now purely "obtain and set the secrets", which no source or doc pass can do. Also gated on the payment-provider choice (Open Decisions) for the last five items.
- [ ] **(B)** Confirm `backendProxyMode: "remote-only"` has a production backend origin and that `/backend/profile`, `/backend/session/check`, `/backend/projects`, `/backend/projects/tasks`, `/backend/projects/state`, and `/backend/team/overview` resolve from the public URL.
  Measured 2026-08-01 against the *local* stack: all six routes resolve and return **401** (not 404, not 502), so route existence and proxy wiring are proven locally. Prerequisite for closing: a public origin with TLS plus `LINODE_BACKEND_ORIGIN` / `NEXT_PUBLIC_API_BASE_URL` pointed at it, and a session to turn the 401s into 200s — no session issuance exists in this tree.
  Ownership note: `/backend/session/check` and `/backend/team/overview` are App Shell / chat-gateway surfaces, not Projects (see `services/project-management/project-mangement-service/projects-backend/README.md`); failures there are not Projects defects. `/backend/projects` and `/backend/projects/tasks` are served by `AirtableProjectsFrontendController` in chat-gateway, also outside the PM service workspace.
- [ ] **(C)** Complete the App Shell paid signup path: signup/login, email verification, organization creation, workspace creation, Projects permission assignment, subscription checkout, and first visit to `/projects/`.
  Prerequisite: App Shell owns auth, session, onboarding, and checkout end to end. Tracked in `Shellscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md`. PM's only share is the final hop into `/projects/`, which cannot be exercised without the preceding six steps.
- [ ] **(C)** Implement or verify App Shell checkout for the selected provider: create hosted checkout server-side, use live product/price IDs, set success/cancel URLs, pass `onboardingWorkspace=projects`, and never collect raw card data in Projects.
  Prerequisite: App Shell owns checkout; also blocked on the payment-provider decision. PM's obligation ("never collect raw card data in Projects") is satisfied by absence and needs no work.
- [ ] **(C)** Implement payment webhooks in the App Shell backend: HTTPS endpoint, signature verification, idempotent event processing, duplicate-event handling, out-of-order-event handling, and fast `2xx` acknowledgement before slow work.
  Prerequisite: App Shell backend owns billing webhooks. Note the row title says so itself. Not PM work in any part.
- [ ] **(C)** Persist billing state in App Shell backend tables/contracts: customer ID, subscription ID, price/plan, status, trial/cancel state, current period, latest invoice/payment references, provider event audit rows, and order metadata.
  Prerequisite: App Shell owns billing persistence and its migrations. PM consumes the resulting entitlement claim only (already wired — see the entitlement rows above).
- [x] Gate Projects access and writes by App Shell entitlement. `app.projects.access` is necessary but not enough for paid launch; App Shell registry mapping, Projects frontend permissions, and backend Projects policy now require paid `active`, `trialing`, `grace`, or `comped` entitlement states for normal users.
- [ ] **(C)** Add customer billing self-service through App Shell billing settings or provider portal: update payment method, view invoices, change/cancel plan, retry failed payment, and recover suspended access.
  Prerequisite: App Shell owns billing settings (`libraries/platform/app-shell/src/settings/features/billing/api.ts`) and the provider portal URL is a provider-account artifact. PM has no billing surface and should not grow one.
- [x] Reconcile the two Projects Drizzle outputs. The stale `db/drizzle/0000_special_johnny_storm.sql` output that created enum types under `public` has been removed; the canonical migration is `src/app/drizzle/0000_warm_clint_barton.sql`, which creates enum types under `project_management`.
- [ ] **(B)** Run migrations on staging from a clean database and from a representative existing database. Verify all Projects tables, indexes, constraints, and generated state payloads.
  Prerequisite: a staging Postgres plus migration-operator access (`CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md` §Credential Inventory, Database group).
  **Do not run this row until the canonical-migration-source decision below is made.** As measured 2026-08-01 there are two live migration systems producing seven overlapping entities in two different shapes (Flyway flat `project_management_*` tables vs Drizzle `project_management.*` schema tables — see "Two migration systems are live at once"). Applying both to one database yields duplicate entity storage of which the Kotlin backend reads only the Flyway half. Sequencing this row before the decision would produce a staging database that proves nothing.
- [ ] **(B)** Prove tenant isolation in backend reads and writes with two organizations and two workspaces. Cross-tenant project, task, comment, schedule, time-entry, and member requests must return 403 or 404.
  Prerequisite: two authenticated sessions in two distinct tenants. No session issuance exists in this tree and an auth bypass was deliberately not built, so this cannot be proven at any effort level today. Source inspection of the access policy is *not* a substitute — the row asks for observed 403/404 on cross-tenant requests. Nearest available partial evidence: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsAccessPolicyTest.kt` (file confirmed present 2026-08-01), which is unit-level and does not exercise HTTP. Not replayed this pass: Gradle serializes across the whole agent swarm, so a `./gradlew` run would block every other lane; the 2026-06-06 result below is the last measurement.
- [ ] **(B)** Confirm production responses never use `offline-mock`, `lab-seed`, or `not-yet-implemented` for launch routes.
  Prerequisite: production responses, i.e. a deployed origin plus a session. The guard exists and is real — `apps/project-management-app/src/features/projects/api.ts:14-24` rejects any response whose `source` is not `PROJECTS_PRODUCTION_PROJECTS_SOURCE` once `isProjectsProductionBuild()` is true — but a guard in source is not an observation of production output, which is what this row asks for.
- [ ] **(B)** Complete a rollback rehearsal using `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md`, including app rollback, backend rollback, and database restore or forward-fix.
  Path corrected 2026-08-01 (was `apps/project-management/PM_ROLLBACK_RUNBOOK.md`, a directory that no longer exists). Prerequisite: a deployed app + backend to roll back and a database to restore. A rehearsal against nothing is not a rehearsal.

## P1 Launch Hardening

- [x] Clearly label `apps/project-management/projects_pages` as legacy so production work is not validated against inactive pages.
  Superseded 2026-08-01: that directory no longer exists tree-wide. Satisfied by deletion.
- [ ] **(B)** Validate every active route in `src/app/routes.ts`: dashboard, project detail, tasks, team, workload, schedule, data, manager pages, automation, GitHub, matrix, merge, operations, and wildcard redirects.
  Prerequisite: an authenticated session. `apps/project-management-app/src/app/project_mangement_components/current-user.tsx` bootstraps from `/backend/profile` and **fails closed** outside lab/offline modes; `/backend/profile` returns 401 on the running stack. Every route therefore renders its failure state, not its real state, and "validated" would be meaningless. Enumerating the route table from source is tractable but is not what this row asks for.
- [ ] **(A)** Review all active components for demo-only copy, mock-only badges, broken links, placeholder CTAs, and inaccessible controls.
  Tractable from source now — no credential needed. **Outside the PM service partition**: the work lands in `apps/project-management-app/src/app/project_mangement_components/**` (app source). Needs an agent whose partition covers app source. Note for whoever takes it: assert behaviour, never literal JSX text — source-grep assertions are the top false-regression source in this lane.
- [ ] **(B)** Verify UI tokens across light/dark themes using `project-ui-theme.ts` plus app-shell workspace tokens. Fix contrast, focus rings, overflow, and mobile layout issues.
  Prerequisite: a rendered browser at both themes and viewports, behind the same auth gate as the route row above. Token *definitions* can be read from `apps/project-management-app/src/app/project_mangement_components/project-ui-theme.ts`, but contrast, focus rings, overflow, and mobile layout are all observed-render properties. Fixes also land in app source, outside the PM service partition.
- [ ] **(B)** Add browser smoke coverage for paid-user onboarding: signup/login, checkout test mode, webhook entitlement update, first project create, first task create, invite teammate, role downgrade, and read-only denial.
  Prerequisite: provider test-mode credentials, a webhook-reachable origin, and session issuance — the first three steps of the scenario are App Shell's and none of them can run today. Also note the harness alias this would hang off (`test:e2e:projects`) is absent from the root `package.json`; the Playwright config must be invoked by path.
- [ ] **(C)** Confirm app-shell team invites create usable membership records and send email. Cover invite accept, expired invite, duplicate invite, role change, removal, and resend.
  Prerequisite: App Shell owns invites and membership. Email delivery additionally needs the Mailgun-or-equivalent credentials in `CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md` §Credential Inventory, Email/invites group.
- [ ] **(A)** Add production-safe seed policy: no lab seed, legacy sandbox bridge, or localStorage-only workspace data in production except explicit degraded error state.
  Tractable now, and half-built: the flags already exist and are documented (`NEXT_PUBLIC_PROJECTS_USE_LAB_SEED_DATA`, `NEXT_PUBLIC_PROJECTS_ALLOW_OFFLINE_FALLBACK` — both must be unset/false in production per `CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`), and the source guard in `features/projects/api.ts` already rejects non-Postgres sources on a production build. What is missing is a *policy* plus a check that fails the build/deploy when either flag is truthy in a production target. **Outside the PM service partition**: the enforcement point is `apps/project-management-app/**` plus a root script registration.
- [ ] **(B)** Configure realtime production auth for Projects channels. Verify channel naming by workspace or organization and reject cross-workspace subscriptions.
  Prerequisite: `ABLY_API_KEY` (or the chosen provider's credentials) and a backend token endpoint reachable from a real origin. "Reject cross-workspace subscriptions" additionally needs two authenticated tenants, same blocker as the tenant-isolation row.
- [ ] **(B)** Verify error states for 401, 403, 404, 409 conflict, 429, backend down, payment failed, subscription inactive, and email unverified.
  Prerequisite: the ability to *produce* each state. 401 is the only one reachable today (measured on all six probe routes). 403/409/429 need an authenticated session; payment-failed, subscription-inactive, and email-unverified need App Shell billing/auth states that do not exist yet.
- [ ] **(A)** Decide delete/archive semantics for project-owned rows. Current native FKs mostly preserve rows by default; product behavior should be explicit for project deletion, task deletion, and member removal.
  **The premise of this row is only half true — measured 2026-08-01.** The two live migration systems encode *opposite* delete semantics on the same seven entities:
  - Drizzle (`src/app/drizzle/0000` + `0001`): **42 foreign keys, all 42 `ON DELETE NO ACTION`** — nothing cascades. This is the "mostly preserve rows by default" the row describes.
  - Flyway `V96__create_project_management_entities.sql`: **21 foreign keys, all 21 `ON DELETE CASCADE`** — deleting a project destroys its tasks, comments, subtasks, dependencies, time entries, and activity logs.
  Production reads the **Flyway** tables, so today's real behaviour is full cascade, i.e. the opposite of what this row assumes. That makes this row and the canonical-migration-source decision **one decision, not two** — picking the migration source picks the delete semantics.
  No environment blocker; named blocker is the Projects product owner, and they should be shown the table above before deciding. Full working: `services/project-management/db/README.md` §"The two systems encode opposite delete semantics".
- [ ] **(A)** Add retention/backfill plan for `projects_state`, native tables, activity logs, payment events, and personal Airtable transition tables.
  Doc-tractable; blocked on a named data-retention owner, not on tooling. Split the row: `projects_state`, native tables, activity logs, and the Airtable transition tables are PM's; **payment events are App Shell's** and should be dropped from the PM copy of this row. Depends on the migration-source decision for what "native tables" will mean.
- [ ] **(B)** Configure backups, PITR, restore runbook, and data export for customer account closure.
  Prerequisite: a live database and the backup/restore credentials (`CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md` §Credential Inventory, Database group: backup credentials, restore access). PITR is a hosting-provider capability, so it also waits on the hosting decision.
- [ ] **(C)** Add support surfaces: contact path, admin lookup by organization/workspace, payment status lookup, failed-webhook replay, and audit trail review.
  Prerequisite: four of the five are App Shell's — org/workspace admin lookup, payment-status lookup, and failed-webhook replay are all billing/identity surfaces, and the contact path is an org-level decision. Only Projects audit-trail review is PM's, and it has no independent value until the rest exists.

## P2 Post-Launch

- [ ] **(C)** Add plan limits and usage reporting for projects, tasks, team members, storage/integrations, realtime usage, and automation/GitHub surfaces.
  Prerequisite: App Shell owns entitlements, so it must publish the limit contract (which plan caps what) before PM can build counters against it. Also blocked on the plan-tiers Open Decision below. PM can build the usage *counters* once a limit shape exists; it cannot invent the limits.
- [ ] **(C)** Add lifecycle emails: welcome, trial ending, payment failed, subscription canceled, invite accepted, role changed, and workspace export complete.
  Prerequisite: six of seven are auth/billing/invite lifecycle events owned by App Shell; only "workspace export complete" is PM's, and it depends on the export surface from the backups row. Email provider credentials additionally required.
- [ ] **(C)** Add billing analytics and funnel tracking for checkout started/completed, subscription created, invoice paid, invoice payment failed, onboarding completed, and first value actions.
  Prerequisite: every event except "first value actions" is emitted from App Shell checkout/billing/onboarding. Tracking IDs are credentials (`CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md` §Credential Inventory, Analytics group).
- [ ] **(C)** Add admin tools for refunds, coupons, comped accounts, plan migrations, entitlement overrides, and webhook replay.
  Prerequisite: all six are billing/entitlement admin operations owned by App Shell. PM must not grow a parallel entitlement-override path — its entitlement checks are consumers of the App Shell claim.
- [ ] **(C)** Add compliance review for terms, privacy, refund/cancellation policy, tax handling, invoice requirements, data deletion, and security disclosures.
  Prerequisite: a legal/compliance owner at company level; tax handling, invoice requirements, and refund policy are properties of the App Shell billing integration and the chosen provider. PM's only slice is data deletion for Projects-owned rows, which is itself gated on the delete/archive-semantics decision above.

## Verification Gates

Latest no-credential run on 2026-06-01:

**Path note, 2026-08-01: `apps/app-shell-next/` no longer exists.** Every gate below citing it was
citing a dead path. The files all moved to `apps/app-shell-app/**`. Each was replayed at the corrected
path; results are recorded per row, and one of them no longer passes.

**Re-sited 2026-08-01 (wave 13).** The four gate rows that still quoted the deleted `apps/app-shell-next/…`
path in their *command text* now quote the live `apps/app-shell-app/…` path (rows 1-3 of this section and
the `orders`/`workspaceRegistry`/`permissions` row below); each keeps a one-line note recording that it was
originally written against the old path, so provenance is not lost. **Executable dead-path citations in
this file: 4 → 0.** Every remaining occurrence is prose *about* the rename, including this paragraph.

**And that is the finding, not a footnote.** The file-level count did **not** move: `rg -l
"apps/app-shell-next" .agents/knowledge-base/Scrolls/apps/PMscrolls apps libraries` returns **4 files
before and 4 after**, because this checklist still documents the rename in order to warn readers about it.
It cannot drop out of that grep without deleting its own explanation — and lines 113 and 256 above would
keep it in the hit set even if these provenance notes were removed. This is direct empirical evidence
that **the Phase 9 row-3 proof form in `PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md` is
unpassable by construction**: a file-presence grep cannot distinguish a stale citation from a correct
description of why the citation is stale. See that file's Phase 9 for the rewritten proof. No box flipped
here; the row-count is unchanged at 49 open / 39 done.

- [x] `bash -n apps/app-shell-app/platform-ops/scripts/deploy/provision-vps.sh`
  Command re-sited 2026-08-01 (was recorded at the now-deleted `apps/app-shell-next/…` path). Replayed at the live path → **exit 0**. Claim holds; only the citation was stale.
- [x] `bash apps/app-shell-app/platform-ops/scripts/deploy/provision-vps.sh --help`
  Command re-sited 2026-08-01 (was `apps/app-shell-next/…`). Replayed at the live path → **exit 0**, usage banner printed. Claim holds; only the citation was stale.
- [x] `bun test apps/app-shell-app/src/app-shell/preferences/shader-preference.test.ts` - 3 passed.
  Command re-sited 2026-08-01 (was `apps/app-shell-next/…`). Replayed at the live path → **3 pass / 0 fail**, 9 expect() calls. Claim holds; only the citation was stale.
- [x] `bun run --cwd apps/project-management-app/src/app lint` - 142 files checked.
- [x] `bun run --cwd apps/project-management-app/src/app check-types`
- [x] `bun run --cwd apps/project-management-app/src/app test` - 105 passed.
- [x] `bun run --cwd apps/project-management-app/src/app build` - passed after rerunning outside the sandbox so the build wrapper could restore `node_modules`.
- [x] `node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts` - 10 mocked Projects checks passed, 3 live-backend staging checks skipped until credentials are available.
- [x] Monthly closeout 2026-06-05: `bun run check-types:projects` was attempted. The root command exited 2 because upstream `@wa-aas/static-server` and `@wa-aas/app-shell` check-types failed; `project-management:check-types` itself replayed `tsc --noEmit` from cache. Do not treat this as clean launch evidence until the upstream package type-check failures are resolved.
  2026-08-01: `bun run check-types:projects` no longer exists at the root either (`error: Script not found`; it is at `launch/package.json:268`). The row's own caveat still stands and is the honest reading — the note remains useful, the command does not run.
- [x] `bun run check:projects-launch-readiness -- --help`
  **DISPUTED 2026-08-01 — command not runnable at HEAD.** `bun run check:projects-launch-readiness -- --help` → `error: Script not found`. Replayed successfully by path instead: `bun scripts/quality/check-projects-launch-readiness.mjs --help` → exit 0, full usage banner (`--base-url`, `--smoke-running`, `--e2e`, `--skip-build`, `--skip-types`, `--skip-tests`, `--json`). The gate is real; the invocation recorded here is not.
- [x] `bun test scripts/quality/check-projects-launch-readiness.test.ts apps/project-management-app/src/app/projects-rollback-runbook.test.ts` - 6 passed.
  Replayed in full 2026-08-01, both files, separately: `check-projects-launch-readiness.test.ts` → **5 pass / 0 fail** (5 expect() calls); `projects-rollback-runbook.test.ts` → **1 pass / 0 fail** (8 expect() calls). 5 + 1 = **6**, matching the recorded claim exactly. Earned.
- [x] `bun test apps/app-shell-app/src/lib/orders.test.ts apps/app-shell-app/src/lib/workspaceRegistry.test.ts apps/project-management-app/src/app/permissions.test.ts` - 25 passed after the Projects entitlement updates.
  Command re-sited 2026-08-01 (both App Shell paths were recorded under the now-deleted `apps/app-shell-next/…`).
  **DISPUTED 2026-08-01 — this is now RED, and it is the evidence row for the Projects entitlement work.** Replayed at the corrected `app-shell-app` paths:
  - `apps/project-management-app/src/app/permissions.test.ts` → **9 pass / 0 fail**, 31 expect() calls. These assert *behaviour*, not constants — inactive billing states are denied even with Projects permissions present; `trialing` / `grace` / `comped` are accepted; read-only sessions are denied even when claiming a lead role. The PM frontend half of the entitlement story is genuinely earned.
  - `apps/app-shell-app/src/lib/orders.test.ts` → **7 pass / 0 fail**, 23 expect() calls. (Corrected by independent verification 2026-08-01: the prior "11 pass" figure was an *inferred* split of a combined two-file run, not a measurement. Running the two files separately gives orders = 7 pass and workspaceRegistry = 4 pass; 7 + 4 = the 11 that the combined run reports.)
  - `apps/app-shell-app/src/lib/workspaceRegistry.test.ts` → **4 pass / 17 fail** across 21 tests, 11 expect() calls. (Corrected 2026-08-01: the prior "0 pass / 17 fail — every test in the file throws before asserting" was wrong on both counts; four tests do pass.) The 17 failures all throw `App registry validation failed: Registry app crm is onboardingRequired but not enabled` (`workspaceRegistry.ts:74`, via `loadResolvedWorkspaceRegistry`; the rule itself is `apps/app-shell-app/platform/app-shell-sdk/src/index.ts:703`). This is an **App Shell registry-config defect**, not a Projects defect and not a test-logic problem — a registry app is declared `onboardingRequired` without `enabled`, so `getAppRegistryDefinitionIssues` rejects the whole registry.
  **Confirmed pre-existing at HEAD, not caused by an in-flight peer edit.** `workspaceRegistry.ts` and `workspaceRegistry.test.ts` are both dirty in this shared tree, so the working-tree result alone did not establish this. Verified by running the HEAD copy of the test file in place: **4 pass / 16 fail** across 20 tests, same registry-validation error. The peer's uncommitted change adds one further test, not the failure.
  Consequence for this checklist: the tests that specifically cover the Projects entitlement mapping — "grants Projects workspace access to active paid plan entitlements", "does not grant … to inactive paid plan sessions", "… to unpaid sessions with app permissions", "… to suspended sessions with app permissions", and "keeps Projects gated by `app.projects.access` and `projects.enabled`" (**five**, not four) — **are among the 17 that cannot run**. The App Shell registry half of the `[x]` entitlement rows above therefore has no passing evidence at HEAD. Owner: App Shell (`apps/app-shell-app/platform/app-shell-sdk/src/index.ts` + the `crm` registry app definition). Not fixable from the PM partition; not flipped here.

  **RE-MEASURED 2026-08-01 (wave 13) — the App Shell half has partially recovered, but the row is still RED and the "25 passed" figure still does not hold.** All three files re-run separately this pass:
  - `apps/app-shell-app/src/lib/orders.test.ts` → **7 pass / 0 fail**, 23 expect() calls. Unchanged.
  - `apps/project-management-app/src/app/permissions.test.ts` → **9 pass / 0 fail**, 31 expect() calls. Unchanged; still the genuinely-earned PM half.
  - `apps/app-shell-app/src/lib/workspaceRegistry.test.ts` → **13 pass / 8 fail** across 21 tests, 56 expect() calls. Wave 9 recorded 4 pass / 17 fail, so a peer has repaired 9 of the 17 in the shared working tree. **Still red.**
  Of the five Projects-entitlement tests named above, `bun test … -t "Projects"` now gives **3 pass / 2 fail**: still failing are *"grants Projects workspace access to active paid plan entitlements"* and *"keeps Projects gated by `app.projects.access` and `projects.enabled`"* — i.e. the two that carry the load-bearing claim. So the App Shell registry half of the entitlement `[x]` rows remains **partially unproven**, not merely unrun. Combined total is 7 + 13 + 9 = **29 pass with 8 fail**, which is not the "25 passed" this row asserts under any grouping. Owner unchanged: App Shell. Not flipped here.
- [x] Confirmed no files remain under `apps/project-management/db/drizzle`; the only generated Projects Drizzle output is under `apps/project-management-app/src/app/drizzle`.
- [x] `./gradlew :test --tests chat.gateway.projects.ProjectsAccessPolicyTest` from `services/chat/chat-gateway` passed on 2026-06-06: `BUILD SUCCESSFUL in 1m 49s`, 12 actionable tasks. The earlier unqualified `./gradlew test --tests ...` command still fails before the target test because Gradle applies the filter to `:app-shell:test`, where no matching test class exists.

Known local verification limitation:

- [ ] **(C)** `bun run --cwd libraries/platform/app-shell check-types` currently fails before typechecking the change because `libraries/platform/app-shell/tsconfig.json` extends `/mnt/a/Users/Benjamin/projects/launch/tsconfig.frontend.base.json`, which is outside this workspace and unavailable here.
  **The stated cause is stale — re-measured 2026-08-01.** `libraries/platform/app-shell/tsconfig.json:2` now extends `../../../../tsconfig.frontend.base.json`, which resolves to the repo-root `tsconfig.frontend.base.json` and **is present**. The out-of-workspace `/mnt/a/...` path is no longer referenced. The command now reaches TypeScript and runs to completion: exit 2 with **685 `error TS` lines — 618 TS2307 (unresolved module), 24 TS2322, 17 TS2339, 14 TS2353, 6 TS2305, 4 TS2868, 2 TS2882**. So this is no longer a "cannot typecheck here" environment limitation; it is a real red type baseline in `libraries/platform/app-shell`, dominated by unresolved module specifiers (`@wa-aas/workspace-ui/*`, `motion/react`, `react-router-dom`, `@wa-aas/checkout-core/view-models`) reached largely through `src/sandbox/**` and mirrored design-system files. Owner: App Shell (`libraries/platform/app-shell`), not PM. Left open with the corrected cause.

Run these before staging promotion (invocations corrected 2026-08-01 — the `bun run` aliases below
previously cited do not exist in the repo-root `package.json`):

```bash
bun run --cwd apps/project-management-app/src/app lint
bun run --cwd apps/project-management-app/src/app check-types
bun run --cwd apps/project-management-app/src/app test
bun run --cwd apps/project-management-app/src/app build
# NOT `bun run test:e2e:projects` — no such root script. Invoke Playwright by path:
apps/app-shell-app/src/app/node_modules/.bin/playwright \
  test -c scripts/testing/playwright.projects.config.ts
```

Two cautions on the block above, both measured on this host and both easy to misread as green:

- `next build` is **type-blind** for every subapp (`createSubAppNextConfig.ts` sets
  `typescript.ignoreBuildErrors` after the options spread). A passing `build` is evidence of module
  resolution and transpile only — never of types.
- Do not run the app build while another agent holds the shared `.next` build lock.

Run these before production promotion:

```bash
# NOT `bun run test:e2e:projects` — no such root script.
PROJECTS_E2E_USE_MOCKS=0 apps/app-shell-app/src/app/node_modules/.bin/playwright \
  test -c scripts/testing/playwright.projects.config.ts
# NOT `bun run check:projects-launch-readiness` — no such root script.
bun scripts/quality/check-projects-launch-readiness.mjs \
  --base-url https://staging.example.com \
  --smoke-running \
  --e2e
```

Add payment/onboarding gates before live payments:

```bash
# Replace with the final provider-specific script names after implementation.
bun run test:e2e:projects:billing
bun run test:e2e:projects:onboarding
bun run check:billing-webhooks -- --base-url https://staging.example.com
```

## End-to-End Acceptance Scenario

Every row in this section is (B) or (C). None of it is closable from source, and none of it should be
attempted piecemeal: it is one ordered scenario, and step 2 (account creation) is the gate for steps
3-9. The per-row prerequisite is given so the sequencing is explicit.

- [ ] **(B)** New visitor reaches the production URL over HTTPS. — Needs a public origin + TLS. Nothing exists beyond `127.0.0.1:3000` / `:3003`.
- [ ] **(C)** User creates an account, verifies email, and creates or joins an organization. — App Shell owns signup, email verification, and organizations. **This is the hard gate for the whole scenario**: no session issuance exists anywhere in this tree and an auth bypass was deliberately not built.
- [ ] **(C)** User selects a Projects plan and completes checkout in provider test mode on staging. — App Shell owns checkout; additionally blocked on the payment-provider decision and on provider sandbox credentials.
- [ ] **(C)** Payment webhook updates subscription state and Projects entitlement without manual intervention. — App Shell owns webhooks and billing state. PM's consuming half (entitlement → `app.projects.access` → read/write gating) is already wired and behaviour-tested; it just has nothing upstream to consume.
- [ ] **(B)** User lands in `/projects/` with live `postgres-projects` data and no lab/offline banner. — Needs a session plus real rows in whichever tables win the migration-source decision. A UI render or a lab seed is explicitly **not** proof for this row.
- [ ] **(B)** User creates a project, creates a task, assigns a teammate, comments, adds a schedule item, logs time, and refreshes without losing data. — Needs a session; every write route (`POST /backend/projects`, `/backend/projects/tasks`, `/tasks/{id}/comments`, `/time-entries`) returns 401 today.
- [ ] **(B)** Invited teammate accepts invite, can read/write according to role, and cannot access another workspace. — Needs two sessions in two tenants plus a working invite (App Shell). Same blocker as the P0 tenant-isolation row; prove them together, not twice.
- [ ] **(C)** Billing admin updates payment method, opens customer portal, downloads/views invoice, and cancels or changes plan. — App Shell billing settings + provider portal URL.
- [ ] **(C)** Failed payment suspends or degrades access according to the product policy and shows a recoverable path. — App Shell drives the billing state; the product policy for degraded access is an undecided Open Decision below (unpaid-state behaviour).
- [ ] **(B)** Production readiness probe passes against staging with live backend and E2E enabled. — Needs a staging `--base-url`. Invoke by path: `bun scripts/quality/check-projects-launch-readiness.mjs --base-url <staging> --smoke-running --e2e` (there is no root `bun run` alias).

## Open Decisions

These are decisions, not tasks. None is blocked on tooling; each is blocked on a **named owner**. Two
of the eight are PM's own and are the only ones this lane can move.

- [ ] **(C)** Payment provider and product model: Stripe subscription, one-time purchase, usage-based billing, or existing provider. — Owner: App Shell / business. Blocks four P0 rows and three P2 rows. Highest-leverage decision in the file after the migration-source one.
- [ ] **(C)** Plan tiers, limits, trial length, grace period, and unpaid-state behavior. — Owner: App Shell (entitlements) / business. Note the *states* are already implemented and behaviour-tested in PM (`active`, `trialing`, `grace`, `comped` accepted; inactive denied — `permissions.test.ts`, 9 pass); what is undecided is the tier/limit content, not the state machine.
- [ ] **(C)** Whether billing is organization-level only or workspace-level for Projects. — Owner: App Shell. PM's permission model reads a claim and does not care which; App Shell's data model does.
- [ ] **(C)** Whether app-shell billing settings are sufficient or need Projects-specific billing pages. — Owner: App Shell. Standing PM guidance in "Current Evidence" is that Projects should **not** grow a parallel billing surface; the default answer should be "sufficient" unless App Shell says otherwise.
- [ ] **(A)** Canonical production migration source for Projects native schema.
  **PM owns this one, it is decidable today with no credentials, and it is the single highest-value open item in this lane.** Measured 2026-08-01: two migration systems are live simultaneously (full evidence in "Two migration systems are live at once" above).
  - Flyway `.../db/migration/project-management/` — 29 files; `V96` creates flat `project_management_*` tables in the default schema.
  - Drizzle `apps/project-management-app/src/app/drizzle/` — `0000`/`0001`/`0002`; 27 tables under a `project_management` schema, seven of them duplicating the Flyway entities in a different shape.
  - **The Kotlin backend that serves `/backend/projects/*` reads only the Flyway tables** (`ProjectsNativeRepository.kt`, `ProjectsSearchRepository.kt`, `ProjectsInboundEmailTenantResolver.kt`, `ProjectsClientReportingAutomation.kt`); zero references to `project_management.projects` / `.tasks` exist in the Kotlin sources.
  So the de-facto production source is **Flyway**, and the Drizzle output is currently unread by anything that serves production traffic. The decision is therefore narrow: either (i) declare Flyway canonical and give the 20 Drizzle-only tables (portfolios, objectives, intake forms, dashboards, triage inbox, CRM refs, …) a Flyway home or an explicit "app-local, not backend-served" status, or (ii) migrate the backend repositories onto the schema-qualified tables and retire the Flyway PM entity migrations. Do not run the P0 staging-migration row before this is decided.
  Named blocker: PM tech lead sign-off. Note the version-numbering constraint if (i) is chosen — Flyway versions are one global sequence shared across all owner directories in both roots; see `services/project-management/db/README.md`.
- [ ] **(A)** Data migration strategy from `projects_state` and Airtable transition tables into native tables. — PM's own, no credential needed to *design*, but it is downstream of the row above: "native tables" is exactly what that decision defines. Sequence it second. `V26__add_projects_state.sql` … `V44__backfill_projects_state_workspace_scope.sql` are the existing `projects_state` migrations to read first.
- [ ] **(C)** Production hosting provider, domain, deploy pipeline, and rollback owner. — Owner: platform-ops / App Shell. Blocks the P0 deployment row, the backups/PITR row, and the rollback rehearsal.
- [ ] **(C)** Support SLA, customer success ownership, and operational alert routing. — Owner: business / operations. Not an engineering blocker for launch mechanics, but it gates the P1 support-surfaces row.
