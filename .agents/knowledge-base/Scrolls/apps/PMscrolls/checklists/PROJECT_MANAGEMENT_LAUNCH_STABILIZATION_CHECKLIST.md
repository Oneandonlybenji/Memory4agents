# Project Management Launch Stabilization Checklist

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **5/32 (16%), 27 open.** State: **active**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Last updated: 2026-08-01 (wave 13 — A/B/C/D triage of all 27 open rows, Phase 9 proof rewritten after a
third construction defect was found; no box flipped)

Strategy: [PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_STRATEGY.md](../strategies/PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_STRATEGY.md)

Goal: execute the bounded stabilize-and-launch-ready scope for `apps/project-management-app`. Workflow builder, folder-name spelling fix, and credential-gated execution are explicitly out of scope.

Source scope:

- Active app: `apps/project-management-app/src/app` (app-local scripts live in `apps/project-management-app/src/app/package.json`)
- Relocated backend: `services/project-management/project-mangement-service/projects/**` (packages stay `chat.gateway.projects.*`, compiled via `services/chat/chat-gateway/build.gradle.kts` srcDirs)
- Migrations: `services/chat/chat-gateway/src/main/resources/db/migration/<domain>/` (re-foldered; did NOT move to services/project-management)
- Launch gate: `apps/app-shell-app/platform-ops/scripts/quality/check-projects-launch-readiness.mjs`
- Flyway tooling: `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs <info|validate|migrate|repair> --target launch`
- Route contract: `libraries/contracts/projects/src/routes.ts` vs `apps/project-management-app/src/app/routes.ts`. Note (measured 2026-08-01): `libraries/contracts/projects/src/routes.ts` and `apps/app-shell-app/contracts/projects/src/routes.ts` are the **same inode** — editing either edits both, and `git status` reports the change under the `apps/` path only.

## Status Key

| Status | Meaning |
| --- | --- |
| `[ ]` | Not done or not proven in this checkout. |
| `[~]` | Partially done; keep open until evidence is attached. |
| `[!]` | Blocked by an upstream runtime, credential, or product decision. |
| `[x]` | Done and verified with cited evidence. |

## Triage legend (added 2026-08-01, wave 13)

Every open row in this file now carries exactly one category tag and a **named** prerequisite.
"Blocked" without a named owner or artifact is not an acceptable annotation here.

| Tag | Meaning |
| --- | --- |
| **(A)** | Tractable right now inside the PM service-doc partition. No credential, no origin, no session, no other lane's files. |
| **(B)** | Needs a runtime this tree cannot supply today: a deployed URL, credentials, a **disposable** database, an authenticated session, a running app on `:3003`, or an exclusive Gradle slot. |
| **(C)** | Another lane owns the file or the domain. App Shell owns auth, session, onboarding, checkout, billing, entitlements, root `package.json`, `launch/module-catalog.yml`, and everything under `apps/app-shell-app/platform-ops/**`. PM cannot self-serve these. |
| **(D)** | PM owns the work and no runtime is missing, but the edit lands **outside the PM service-doc partition** — app source (`apps/project-management-app/**`), the route contract, or another checklist file. Needs an agent whose partition covers that path. |

**Counts: A = 0, B = 9, C = 7, D = 11, across 27 open rows.**

Two things to read off that table rather than re-derive:

- **`A = 0` is the headline.** Not one open row in this file can be closed from the PM service-doc
  partition alone. This lane's throughput is gated on runtimes, on App Shell, and on partition
  routing — not on effort. An agent scoped to this file can annotate, re-site citations, and repair
  broken proof commands (all of which this wave did), but it cannot close a row.
- **`D = 11` is the actionable number.** Those eleven need no credential and no decision; they need a
  *differently-scoped agent*. Several are already finished in the working tree and are waiting only on
  a commit (Phase 4) — see the per-row notes.

Relationship to `PRODUCTION_LAUNCH_CHECKLIST.md`, which uses **A/B/C only**: the two legends are
compatible. (D) here is a split of what that file expresses in prose as "Outside the PM service
partition" on rows it tags (A). A (D) row in this file would be an (A)-with-partition-note row there.
A count mismatch between the two files is therefore expected and is **not** drift.

## Phase 1 - Protective Commit

- [x] Scoped `git add` of the relocation pathspecs (services/chat/chat-gateway, services/{project-management,creative,crm,legal,product}, apps/app-shell-app/platform-ops/scripts/db, apps/project-management-app, package.json) with zero `.agents` files staged. Evidence: `git diff --cached --name-status` showed 89 A / 15 D / 111 M / ~500 R, `.agents` grep count 0, 2026-07-02.
- [x] Commit the relocation on `checklist/repo/git-checklist-agent-setup`. Evidence: commit `4695a377`, 712 files changed, 2026-07-02.
- [x] Create backup pointer `backup/pm-backend-relocation`. Evidence: `git rev-parse --verify backup/pm-backend-relocation` → `4695a377e575d55abeb1426fbe18954f46b2376d`.

## Phase 2 - Make Committed State Green

- [ ] **(C)** Renumber the unapplied duplicate V231 migration to V233 (duplicate pair: `creative/V231__create_visitor_fingerprint_demo_snapshots.sql` vs `crm/V231__add_crm_customer_invoices.sql`; check applied state via `flyway-docker.mjs info --target launch --json`). Proof: `bun run db:migrations:check-duplicates` passes and `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs --source-only --json` returns `ok:true`.
  Prerequisite (re-measured wave 13, 2026-08-01): the renumber itself is **done** and its first proof passes — `bun run db:migrations:check-duplicates` → `OK: no duplicate Flyway versions across 2 migration root(s).`, **exit 0**. The second proof still fails: `migration-doctor.mjs --source-only --json` → `"ok": false`, `duplicateVersions: []`, `problems` exactly `["missing Flyway source versions after V268: V269", "missing Flyway source versions after V287: V288, V289, V290, V291"]` (source now 306 files, V1-V315). Per wave 6/9 these are never-authored version numbers, so only an `allowedVersionGaps` entry can close them — and that allowlist is `apps/app-shell-app/platform-ops/scripts/db/migration-duplicate-body-allowlist.json`. **Named owner: App Shell platform-ops.** PM cannot self-serve.
- [ ] **(D)** Replace the dead Kotlin path `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects` → `services/project-management/project-mangement-service/projects` in the 14 referencing test files under `apps/project-management-app/src/app/` (tenant-isolation, collaboration-phase2-foundation, backend-audit, observability-redaction, fixture-policy, approvals-foundation, approval-workflow-verification, activity-log-inbox-coverage, realtime-tenant-scope, canvas-foundation, integration-credential-storage, integration-webhook-delivery-policy, figma-integration-policy, feature-tenant-isolation). Proof: `bun run --cwd apps/project-management-app/src/app test` passes.
  Prerequisite (re-measured wave 13): **the row's "14 files" is stale — one test file remains.** `rg -l "kotlin/chat/gateway/projects" apps/project-management-app/` → **2** files, and only one is a test: `apps/project-management-app/src/app/project_mangement_components/collaboration-expansion/wire.test.ts`. The other, `apps/project-management-app/PROJECT_MANAGEMENT_SURFACES_REVIEW_REPORT_2026-06-25.md`, is a dated historical report and should be left alone. Rewrite the row to name the single file. No credential and no decision is needed — the blocker is purely partition: `apps/project-management-app/**` is app source. **Needs an agent whose partition covers the PM app test lane.**
- [ ] **(C)** Fix `check-projects-launch-readiness.mjs:14` to `path.join(rootDir, "apps", "project-management-app", "src", "app")`. Proof: script runs with `--skip-build` without ENOENT.
  Prerequisite (re-verified wave 13): line 14 is still `path.join(rootDir, "apps", "project-management", "src", "app")` and `apps/project-management` does not exist. The file is `apps/app-shell-app/platform-ops/scripts/quality/check-projects-launch-readiness.mjs`, reachable through `scripts/` and through the `services/project-management/platform-ops` **symlink** — all one inode, so there is no PM-side copy to patch. **Named owner: App Shell platform-ops.** This one line blocks Phase 6 rows 1-2; it is the highest-leverage single edit in the file and it is not PM's to make.
- [ ] **(C)** Land Phase 2 as one fix-forward commit.
  Prerequisite: commit authority. Burndown waves in this lane are explicitly forbidden to commit, and the three rows above are owned by two other lanes, so there is nothing PM can land. **Named owner: the burndown conductor**, once rows 1-3 have been executed by their owners.

Phase 2 measurement, 2026-08-01 (V231 row — half proven, stays open):

- The renumber itself is **done in the tree**: the duplicate pair is gone and
  `creative/V231__create_visitor_fingerprint_demo_snapshots.sql` is now
  `creative/V233__create_visitor_fingerprint_demo_snapshots.sql`, with
  `crm/V231__add_crm_customer_invoices.sql` left in place.
  `bun run db:migrations:check-duplicates` → `OK: no duplicate Flyway versions
  across 2 migration root(s).` (exit 0).
- The row's **second** proof still fails: `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs
  --source-only --json` → `"ok": false` (exit 1). `duplicateVersions` is `[]` and
  `unallowedDuplicateBodies` is `[]` — the failure is entirely version **gaps**:
  `missing Flyway source versions after V268: V269` and `after V287: V288, V289,
  V290, V291`.
- Named blocker: those gaps are not Project Management's. Every tracked migration
  is gap-free through V268; the holes are produced by **untracked** working-tree
  migrations in other lanes (`app-shell/.../crm/V267`, `crm/V272`, `crm/V292`,
  `finance/V293`, `creative/V287`, `creative/V294`, `platform/V296`, …). The fix is
  an `allowedVersionGaps` entry (with owner + reason) in
  `apps/app-shell-app/platform-ops/scripts/db/migration-duplicate-body-allowlist.json`,
  or landing/removing those untracked files — both owned by App Shell / the
  creative + CRM lanes, not by PM.
- Layout durably recorded 2026-08-01 in `services/project-management/db/README.md`
  (new). It documents the two real Flyway roots from `MIGRATION_ROOTS` in
  `migration-locations.mjs`, the actual PM migration directory
  (`services/chat/chat-gateway/src/main/resources/db/migration/project-management/`,
  29 files, V26-V313), the global-version-sequence rule that produced the V231
  collision in the first place, and — the trap this note exists to kill — that
  `services/project-management/db/` is **not** a Flyway location, so a
  `V###__*.sql` dropped there is silently ignored with no duplicate-version error
  and no `flyway_schema_history` row. Documentation only; there is no automated
  guard yet (see the Phase 9 note below).

## Phase 3 - Launch DB: V168 Repair + V180/V185/V186

> Citation correction, 2026-08-01 (rows stay OPEN — this re-sites version numbers
> only, it closes nothing). The migrations this phase names were renumbered after
> the phase was written. `V181` and `V182` now refer to **different, unrelated CRM
> migrations** (`app-shell/.../crm/V181__add_lead_caravan_booking_niche_fields.sql`,
> `crm/V182__seed_lead_caravan_solar_niche.sql`), so executing the rows verbatim
> would migrate the wrong things. Measured mapping from `git ls-files`:
>
> | Was cited | Now | File |
> | --- | --- | --- |
> | V181 (PM attachment metadata) | **V185** | `services/chat/chat-gateway/src/main/resources/db/migration/project-management/V185__add_project_management_attachment_asset_metadata.sql` |
> | V182 (recurring/template RLS) | **V186** | `.../project-management/V186__harden_project_management_recurring_template_rls.sql` |
> | V172 (recurring tasks/templates) | **V175** | `.../project-management/V175__add_project_management_recurring_tasks_and_templates.sql` |
> | V180 (product ERP) | V180 (unchanged) | `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/product/V180__add_product_erp_supply_chain_tables.sql` |
>
> Also: source has advanced to **V315** (`migration-doctor --source-only`, 306
> files, latest `crm/V315__version_crm_document_access_code_hashes.sql`). The
> pending set is therefore no longer "V180-V182" and must be re-derived from
> `flyway-docker.mjs info --target launch --json` at execution time rather than
> assumed from this checklist.

All four Phase 3 rows are **(B)**. The shared, named prerequisite: **a disposable Postgres**. The only
database reachable from this host is the live launch DB (39 real projects / 1952 real tasks), and
authenticated access to it has not been authorised by the owner — a prior wave was correctly blocked by
the safety classifier for attempting exactly this. `repair` and `migrate` are destructive-by-nature
operations against schema history; they must not be pointed at live data on an unauthorised session.
Do not re-attempt any of these until a throwaway database exists. Per-row detail below.

- [ ] **(B)** Snapshot the launch DB before repair (`pg_dump -Fc` to a non-repo location). Attach dump path as evidence.
  Prerequisite: DB credentials plus a writable non-repo dump target, and owner authorisation to read live customer rows. `pg_dump` of the live database is itself a bulk read of real data.
- [ ] **(B)** `flyway-docker.mjs repair --target launch` clears the V168 checksum drift (applied `1374854834` vs source `427119901`; source byte-identical to HEAD, so repair-not-revert is correct). Proof: `validate --target launch --ignore-missing` reports a pending set re-derived from `info --target launch --json` (the original "only V180-V182" expectation is stale; see the correction note above).
  Prerequisite: a disposable DB and migration-operator credentials. Note `migration-doctor --source-only` currently returns `ok:false` on version gaps owned by App Shell (see Phase 2 row 1), so even after a successful repair the `--target launch` doctor proof may stay red for a reason that is not PM's.
- [ ] **(B)** `flyway-docker.mjs migrate --target launch` applies V180 (product ERP), V185 (PM attachment metadata), V186 (recurring/template RLS) plus whatever else `info` reports pending. Proof: post-migrate `validate` clean; `migration-doctor.mjs --target launch --json` → `ok:true`.
  Prerequisite: the row above must land first, and the pending set must be **re-derived** from `info --target launch --json` at execution time — the version numbers in this row were re-sited once already (V181→V185, V182→V186, V172→V175) and source has since advanced to V315. Executing the row against the numbers as written would migrate unrelated CRM migrations.
- [ ] **(B)** Flip the migration-blocked rows in `PROJECT_MANAGEMENT_FEATURE_COMPLETION_CHECKLIST_2026-06-18.md` (V168-drift block ~line 257 and the dependent live-attachment-metadata tenant row).
  Prerequisite: gated on the two rows above producing evidence — there is nothing to flip until the migration actually runs. Secondary blocker once unblocked: the edit target is another checklist file, outside the PM service-doc partition, so it also needs an agent scoped to `PROJECT_MANAGEMENT_FEATURE_COMPLETION_CHECKLIST_2026-06-18.md`. Re-derive the "~line 257" citation before executing; line numbers in that file have drifted.

## Phase 4 - Route Contract Sync

> **DO NOT RE-IMPLEMENT PHASE 4 — the code exists. Re-verified wave 13, 2026-08-01.** All 9 routes are
> present in `libraries/contracts/projects/src/routes.ts` (each grepped individually; every one hits) and
> the parity suite is green at **22 pass / 0 fail**. What is missing is a **commit**, not code. Confirmed
> again this pass: `git show HEAD:apps/app-shell-app/contracts/projects/src/routes.ts | grep -c
> '"/projects/scrolls"'` → **0**. A revert of that file un-does both rows. This is why these rows read as
> open; treat them as "awaiting commit", and do not let a peer re-add the routes on top.

- [ ] **(D)** Add the 9 missing routes to `libraries/contracts/projects/src/routes.ts`: `/projects/scrolls`, `/projects/whiteboards`, `/projects/mind-maps`, `/projects/approvals`, `/projects/docs`, `/projects/integrations`, `/projects/slas`, `/projects/email-in`, `/projects/automation/builder` (follow the existing `/projects/automation` entry shape; keep `/projects/github` internal-only).
  Prerequisite: **a commit, by the conductor.** The work is done in the working tree and verified above. The file is also outside the PM service-doc partition twice over — it is the shared route contract, and it is the **same inode** as `apps/app-shell-app/contracts/projects/src/routes.ts` (`stat -c %i` → `5066549581562694` for both), so editing it edits an App Shell path and `git status` reports the change under `apps/` only.
- [ ] **(D)** Add a router-vs-contract parity assertion to `apps/project-management-app/src/app/route-contract.test.ts` so contract drift fails tests instead of staying silent.
  Prerequisite: **a commit.** `describe("projects router vs contract parity")` exists and covers router→contract, contract→router, exposure resolution, and discovery/direct-access classification. Blocker is identical to the row above; the file is app source, outside this partition.
- [ ] **(C)** Proof: app-local `check-types` + `route-contract.test.ts` pass; root `bun run check-types` (covers consumer `apps/app-shell-app/src/lib/dashboardHub.ts`) and `bun run test:changed` pass.
  Prerequisite: **the `bun run test:changed` clause is the sole reason this row is open, and it is not PM's to fix.** That script is unscoped on this branch — it selects every workspace and fails in packages this change never touched — so it cannot yield a signal about the contract work at any effort level. Every other clause of this row already passes. **Named owner: App Shell / root `package.json`** for scoping `test:changed`; until then the row should be rewritten to drop that clause rather than left to look like a code failure.

Phase 4 verification, 2026-08-01:

- All 9 routes are present in `libraries/contracts/projects/src/routes.ts` —
  `/projects/scrolls`, `/projects/whiteboards`, `/projects/mind-maps`,
  `/projects/approvals`, `/projects/docs`, `/projects/integrations`,
  `/projects/slas`, `/projects/email-in`, `/projects/automation/builder` — with
  `/projects/github` still in `PROJECTS_INTERNAL_ONLY_ROUTE_PATHS`.
  **Caveat: this is uncommitted working-tree state, not HEAD.** `libraries/contracts/projects/src/routes.ts`
  and `apps/app-shell-app/contracts/projects/src/routes.ts` are the *same inode*
  (hardlink), and `git diff HEAD` shows the additions as unstaged. A revert of
  that file un-does this row.
- The parity assertion exists:
  `describe("projects router vs contract parity")` in
  `apps/project-management-app/src/app/route-contract.test.ts`, with assertions
  for router→contract, contract→router, exposure resolution, and
  discovery/direct-access classification.
- Ran `bun test route-contract.test.ts` from `apps/project-management-app/src/app`
  → **14 pass / 0 fail, 537 expect() calls**. Ran `bun run check-types` and
  `bun test src/` in `libraries/contracts/projects` → **tsc clean (0 errors)** and
  **69 pass / 0 fail**.
- The `bun run test:changed` clause of the proof row is **not runnable on this
  branch** (it is unscoped and selects every workspace, failing in packages this
  change never touched). That clause, not the contract work, is why the proof row
  is still open.

## Phase 5 - GitHub Controller Access Policy

- [ ] **(D)** Gate every route in `services/project-management/project-mangement-service/projects/github/ProjectsGitHubController.kt` with `ProjectsAccessPolicy` (session → policy → 403), matching `ProjectsCollaborationController.kt` / `ProjectsEntityWriteController.kt` in the same tree.
  Prerequisite (path re-confirmed wave 13 — the file exists at the cited relocated path): **the gating source is already written.** All six routes carry `authenticatedSessionResolver.requireSession(sessionToken)` then `ProjectsAccessPolicy.requireInternalAccess(session)`. What this row still needs is *evidence*, and the evidence it needs is a **Micronaut request test asserting 403 for a non-internal session per endpoint** — the existing guard `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/github/ProjectsGitHubControllerTest.kt` reads the controller *source* and asserts substrings, which cannot observe a 403 and would break under a behaviour-identical refactor. That new test lands in `services/chat/chat-gateway/src/test/**` (Kotlin test lane), outside the PM service-doc partition. **Needs an agent scoped to the chat-gateway Kotlin test tree.**
- [ ] **(B)** Proof: restricted-profile Gradle lane (`WA_AAS_GRADLE_PROFILE=restricted ./gradlew :test --tests 'chat.gateway.projects.*' -x kspKotlin --no-daemon` from `services/chat/chat-gateway`); compile-only (`compileKotlin`) is the accepted minimum while the known KSP/FIR failures persist.
  Prerequisite: **an exclusive Gradle slot.** Gradle serialises across the whole concurrent agent swarm on this host, and a run needs `--project-cache-dir` or it produces a phantom ~5,820-error compile break. Second, standing correction: the row's own fallback is wrong for its purpose — **`compileKotlin` cannot close this row**, because it proves the file compiles, not that the policy fires. Do not accept compile-only as the minimum for a security row.
- [!] `/projects/github` promotion decision (promote to contract nav vs keep internal) — product decision, record outcome here.

Phase 5 measurement, 2026-08-01 (source complete, proof NOT met — stays open):

- `services/project-management/project-mangement-service/projects/github/ProjectsGitHubController.kt`
  gates **all six** routes — `@Get` dashboard, `@Post("/sync")`,
  `@Post("/worktrees")`, `@Post("/pull-requests")`, `@Post("/actions/dispatch")`,
  `@Post("/actions/rerun")` — each with
  `authenticatedSessionResolver.requireSession(sessionToken)` followed by
  `ProjectsAccessPolicy.requireInternalAccess(session)`. The controller is also
  `@Requires(property = "projects.github.enabled", value = "true")`.
- **Why this is not yet proof.** The existing guard,
  `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/github/ProjectsGitHubControllerTest.kt`,
  does not exercise the gate — it `Files.readString`s the controller *source* and
  asserts substrings between annotation markers. It cannot observe a 403, and a
  behaviour-identical refactor (e.g. an interceptor or a shared `@Secured`
  annotation) would fail it while the gate still fired. Source-text assertions do
  not satisfy this checklist's evidence bar for a security row.
- That test *does* already resolve the relocated backend path correctly
  (`readProjectsSource` tries `../../project-management/project-mangement-service/projects/`
  and `services/project-management/project-mangement-service/projects/`), so no
  re-siting is needed there.
- Blocker: the row's own proof lane (`WA_AAS_GRADLE_PROFILE=restricted ./gradlew
  :test --tests 'chat.gateway.projects.*'`) was **not run** — Gradle serializes
  across the concurrent swarm on this host. Note that `compileKotlin` alone would
  not close this row either: it proves the file compiles, not that the policy
  fires. What this row actually needs is a Micronaut request test asserting 403
  for a non-internal session per endpoint.

## Phase 6 - Launch Proofs

- [ ] **(C)** Full `check-projects-launch-readiness.mjs` run (lint, check-types, build, tests) passes.
  Prerequisite: **the Phase 2 line-14 fix, owned by App Shell platform-ops.** Re-measured wave 13 — the gate is invocable by path (`bun scripts/quality/check-projects-launch-readiness.mjs`, one inode shared with `apps/app-shell-app/platform-ops/…`) but its `projectsDir` constant points at the non-existent `apps/project-management`, which is the `cwd` for four `spawnSync` calls. The uniform `0.0s` on all four FAILs is the signature of spawns that never started, not of real failures. Re-confirmed absent from the root manifest this pass: `bun run check:projects-launch-readiness` → `error: Script not found`. Nothing about this row is PM-fixable.
- [ ] **(C)** Running smoke: app up on :3003 + platform DB, `check-projects-launch-readiness.mjs --base-url http://127.0.0.1:3003 --smoke-running` passes.
  Prerequisite: same App Shell line-14 fix as the row above (primary), then a running app on `:3003` plus the platform DB (secondary, (B)-shaped). Sequence it after that row; running it first only re-measures the same broken spawn.
- [ ] **(B)** Mocked Playwright smoke: `PROJECTS_E2E_NO_WEBSERVER=1 PROJECTS_E2E_BASE_URL=http://127.0.0.1:3003 playwright test -c scripts/testing/playwright.projects.config.ts --project=desktop-chrome` (last known green: 30 passed).
  Prerequisite: **an app running on `:3003`.** The config path resolves and the suite is enumerable without an app, but listing is not running. Invoke Playwright by path — `test:e2e:projects` does not exist in the root `package.json` (re-confirmed wave 13: `error: Script not found`).
  **"30 passed" IS STALE — do not re-cite it. Measured at HEAD: 43 tests in 1 file**
  (wave 9, `--list`). 4 are in the live-backend describe and **3 of those 4 mutate rows**
  (task priority, project-state write, workflow publish). Blocker is a **disposable
  database**, not a session — a session is obtainable, but the only reachable DB is live
  (39 projects / 1952 tasks). See Wave 9 verification pass item 3.
- [ ] **(B)** Live smoke with `PROJECTS_E2E_USE_MOCKS=0` against the repaired launch DB (unblocked by Phase 3); flip matching route-smoke/live-data rows in `PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md`.
  Prerequisite: **a disposable database — not a session.** This is the precise blocker and it should be cited in this form everywhere in the PM lane. A session is obtainable; what is not is a database safe to write to. Three of the four tests in the `project management live backend staging smoke` describe **mutate rows** (task priority update, project-state write, workflow publish + task mutation surviving refresh). They self-restore, but a self-restoring write against live data is still a write and an interrupted run leaves it half-restored. The only reachable DB holds 39 real projects / 1952 real tasks. Do not run this leg until a throwaway DB exists.
- [ ] **(B)** Tenant-isolation proof (two orgs/workspaces, 403/404 negatives) — flip the rows in `PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md` / feature-completion checklist where they live.
  Prerequisite: **two seeded tenants in a disposable database**, plus two authenticated sessions. Seeding two organisations/workspaces is itself a write, so this inherits the row above's blocker. Prove this together with the P0 tenant-isolation row in `PRODUCTION_LAUNCH_CHECKLIST.md` — they are the same experiment, do not run it twice. Source inspection of `ProjectsAccessPolicy` is explicitly **not** a substitute: the row asks for observed 403/404 on cross-tenant HTTP.
- [ ] **(B)** Rollback rehearsal per `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md`; record evidence here and in the finish-working checklist.
  Prerequisite: a deployed app and backend to roll back, and a database to restore — a rehearsal against nothing is not a rehearsal. Runbook citation **re-verified present wave 13**; note the sibling `.agents/knowledge-base/Scrolls/apps/PMscrolls/runbooks/ROLLBACK_RUNBOOK.md` is a *different* document that other PM checklists cite, so the two are not interchangeable evidence.

Phase 6 measurement, 2026-08-01 (all six rows stay OPEN — this records a single
shared root cause and re-sites the citations; it closes nothing):

- **The gate script is not where these rows say it is, and it is not a `bun run`
  script at all.** Rows 1-2 cite it as a bare `check-projects-launch-readiness.mjs`.
  The real, only tracked copy is
  `apps/app-shell-app/platform-ops/scripts/quality/check-projects-launch-readiness.mjs`.
  `grep -n "launch-readiness" package.json` returns **one** hit and it is
  `quality:crm-launch` (the *CRM* gate) — there is **no** root
  `check:projects-launch-readiness` / `quality:projects-launch` script. Any row in
  any PM checklist that claims this gate "ran" via `bun run` is citing a script
  that does not exist and cannot be trusted without a by-path invocation log.
- **Root cause for rows 1-2: the script's own `projectsDir` is a dead path.**
  `check-projects-launch-readiness.mjs:14` is
  `path.join(rootDir, "apps", "project-management", "src", "app")`.
  `ls apps/project-management` → `No such file or directory` (the app is
  `apps/project-management-app`). That constant is used as the `cwd` of four
  `spawnSync` calls (lines 225, 231, 238, 245 — lint, check-types, tests, build).
  Measured: `bun apps/app-shell-app/platform-ops/scripts/quality/check-projects-launch-readiness.mjs --skip-build`
  → `FAIL projects-lint (0.0s)`, `FAIL projects-types (0.0s)`,
  `FAIL projects-tests (0.0s)`, `FAIL Projects launch gate`, exit 1. The uniform
  0.0s is the signature of a spawn that never started, not of three real failures.
  Rows 1 and 2 are therefore **unreachable** until Phase 2's line-14 fix lands.
- **Named owner / blocker for the line-14 fix.** That file is App Shell
  platform-ops, not PM. Note that `services/project-management/platform-ops` is a
  **symlink** to `../App-Shell/platform-ops` → `apps/app-shell-app/platform-ops`
  (`readlink -f`; `migration-locations.mjs` is the same inode through both paths),
  so there is no PM-side copy to patch — the one-line fix must be made by the App
  Shell platform-ops owner. PM cannot self-serve this.
- **Row 3 citation checks out.** `scripts/testing/playwright.projects.config.ts`
  resolves (`scripts/` → `apps/app-shell-app/platform-ops/scripts/`). The row was
  not run: Playwright needs an app on :3003, and rows 1-2 have to pass first for
  the "30 passed" baseline to mean anything.
- **Rows 4-6 remain credential/runtime blocked**, unchanged: row 4 needs the
  repaired launch DB from Phase 3; row 5 needs two seeded orgs/workspaces against
  live Postgres; row 6 needs a rehearsal window. Row 6's runbook citation is
  **valid** — `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md` exists (note
  the sibling `.agents/knowledge-base/Scrolls/apps/PMscrolls/runbooks/ROLLBACK_RUNBOOK.md`
  is a different document; other PM checklists cite that one, so do not treat the
  two as interchangeable evidence).

## Phase 7 - Shell /projects Loader

- [x] Document the workaround in `apps/project-management-app/README.md`: dev iteration at :3003 direct; shell-integration testing against a production build (`build` + start, no HMR), which loads through the proxy fine. Root cause: `apps/app-shell-app/src/app/proxy.ts` is fetch-based and cannot forward WebSocket upgrades, so `/_next/webpack-hmr` never connects via :3000 and dev sticks at the `loading.tsx` boundary. Independently verified 2026-08-01: README §"Shell Integration And The `/projects` Dev HMR Websocket" (lines 52-105) documents all three `/projects` lanes, the loading-boundary failure signature, and the working rules. Every factual claim re-checked against source by the verifier, not accepted: `proxy.ts` has ZERO `upgrade`/`websocket` hits (42589 bytes, fetch-based); `dev.mjs` `findSubAppHmrTarget` (l.120-127) matches `${basePath}/_next/webpack-hmr`, `proxyUpgrade` (l.169-210) pipes via `net.connect`, wired on `server.on("upgrade")` (l.263-274) with the `proxyHttpRequest` fallback (l.212-217). The row's stated root cause was CORRECTED while documenting it — the shell dev proxy *can* tunnel the upgrade, so the stall is lane-specific — and the README carries an explicit "Status caveat" that the forwarding path is read-from-source and the runtime 101 handshake is still outstanding, so the doc does not overclaim.
- [x] Timeboxed (0.5 day): investigate an assetPrefix/dev-origin hook in `apps/app-shell-app/platform/app-shell/src/next/createSubAppNextConfig.ts` so the HMR client connects to :3003 directly. If not small, file as a shell-owned follow-up and close this row with the workaround. (Path corrected 2026-08-01: `createSubAppNextConfig/` is not a directory.) Independently verified 2026-08-01 — closed via the row's OWN escape hatch ("file as a shell-owned follow-up and close this row with the workaround"), so PM ships no code. Verifier re-ran the investigation rather than accepting it: `ls .../createSubAppNextConfig/` → "Not a directory"; `grep -rn 'assetPrefix|allowedDevOrigins' apps/app-shell-app/platform/app-shell/src/next/` → zero `assetPrefix` hits anywhere, only `allowedDevOrigins` at `createSubAppNextConfig.ts:488,489,507` (an accept-list, not an endpoint move). Filing half satisfied: `.agents/Scrolls/architecture/adrs/adr-2026-08-01-projects-shell-dev-hmr-websocket-boundary.md` names the owner ("Owner: App Shell (dev server + proxy). Project Management is a consumer only.") and carries an "Outstanding (shell-owned follow-up)" section with two concrete actions (runtime 101-handshake proof; replace the source-text `dev-proxy.test.ts` guard with a real upgrade test). NOTE for the conductor: the ADR sits under `.agents/Scrolls/`, which `.gitignore:252` excludes (`git check-ignore` confirms) — the decision is mirrored into this tracked checklist and the README points at both, which is why this still counts as filed.

Phase 7 evidence, 2026-08-01 — investigation done, taken via the row's own
"file as a shell-owned follow-up" escape hatch:

- The root-cause sentence above is **incomplete as written**. `proxy.ts` is indeed
  `fetch`-based and cannot upgrade, but it is not the only `/projects` server on
  :3000. `apps/app-shell-app/src/app/dev.mjs` (the shell's `dev:raw` entry, reached
  by `bun run --cwd apps/app-shell-app/src/app dev`) already forwards
  `<basePath>/_next/webpack-hmr` with a raw `net.connect` tunnel — `findSubAppHmrTarget`
  matches from the sub-app manifest (Projects = `/projects` → `3003`), and
  `proxyUpgrade` is wired on both `server.on("upgrade")` and an HTTP-handler
  fallback. So the stall is lane-specific, not unconditional.
- `assetPrefix` does **not** exist in `createSubAppNextConfig.ts`; the only
  dev-origin surface is `allowedDevOrigins` (lines 488-507), which does not move
  the HMR endpoint. Decision recorded: do not add one — the fix belongs at the
  shell dev-server layer, which App Shell owns.
- ADR: `.agents/Scrolls/architecture/adrs/adr-2026-08-01-projects-shell-dev-hmr-websocket-boundary.md`.
  README: `apps/project-management-app/README.md` → "Shell Integration And The
  `/projects` Dev HMR Websocket".
- Still outstanding and **shell-owned** (does not block Project Management): a
  runtime 101-upgrade proof, and replacing the source-text guard in
  `apps/app-shell-app/src/app/dev-proxy.test.ts` with a behavioural one.

## Phase 8 - UI/UX P0 Burn-Down

Work `PROJECT_MANAGEMENT_UI_UX_P0_NEED_TO_HAVE_CHECKLIST.md` (23 open) in clusters; flip boxes there, track cluster completion here.

All four clusters are **(D)**: every file they name is app source under
`apps/project-management-app/src/app/project_mangement_components/**`, and the boxes they track live in
`PROJECT_MANAGEMENT_UI_UX_P0_NEED_TO_HAVE_CHECKLIST.md`. Neither path is in the PM service-doc partition.
No credential, no runtime, and no decision blocks any of them — **they need an agent whose partition
covers PM app source**, and clusters 2-4 additionally need a rendered browser to judge.

**Standing warning for whoever takes these** (seven logged false regressions in this lane): assert
**behaviour**, never literal JSX text. A test asserting `onKeyDown={handleKeyDown}` is wrong the moment
someone refactors to `addEventListener` — the code would be behaviour-identical and the test would be the
defect. This bites cluster 3 hardest.

- [ ] **(D)** Cluster 1: degraded/blank launch-route states — no "not in the live product slice yet" dead-ends (`Dashboard.tsx`, `TasksWorkspacePage.tsx`, `RootProvider.tsx` under `src/app/project_mangement_components/`).
  Prerequisite: PM-app-source partition. This is the one cluster judgeable largely from source, so it is the highest-yield of the four.
- [ ] **(D)** Cluster 2: layout/overlap — sidebar/header/canvas bounds (`Layout.tsx`, `Sidebar.tsx`).
  Prerequisite: PM-app-source partition, plus a rendered browser — overlap and bounds are observed-render properties, not source properties.
- [ ] **(D)** Cluster 3: keyboard operability for board/list/table (Biome `lint:apps:a11y` does NOT cover keyboard/focus/contrast — manual pass required).
  Prerequisite: PM-app-source partition, plus a real keyboard-driven pass in a browser. The row is right that `lint:apps:a11y` is not evidence here; do not let a green a11y lint stand in for it.
- [ ] **(D)** Cluster 4: state language, read-only affordances, contrast + spacing fit (also closes `PROJECT_MANAGEMENT_SPACING_FIT_CHECKLIST.md` remainder).
  Prerequisite: PM-app-source partition, a rendered browser at both themes, and a second checklist file (`PROJECT_MANAGEMENT_SPACING_FIT_CHECKLIST.md`) that is also outside this partition. Contrast is measurable only against rendered pixels.

## Phase 9 - Docs/Catalog Hygiene

- [ ] **(C)** `module-catalog.yml`: fix memory-refresh (~line 109) and checklist-refresh (~line 115) paths to `services/project-management/project-mangement-service/...`; reconcile projects `transitional` (line 96) vs `subapps.json` maturity `"live"` when promotion is decided.
  Prerequisite: `launch/module-catalog.yml` is a root-config file (the repo-root `module-catalog.yml` is a symlink into `launch/`) — **owner: App Shell / repo config**, not PM. Two further corrections before anyone executes it: the cited line numbers have drifted (lines 104-107 are now the `project-management` app entry itself, not the refresh entries), so **re-derive them**; and the root script is **already correct** — `package.json:12` is `"memory:refresh": "bun --no-install services/project-management/project-mangement-service/memory-refresh/src/index.js"` and that target exists. The `transitional`-vs-`"live"` half is a **promotion decision**, not an edit, and the catalog entry's own `notes` field already records that the two fields answer different questions.
- [ ] **(D)** Replace dead paths in the six stale PMscrolls checklists (`apps/project-management/src` → `apps/project-management-app/src`, `apps/app-shell-next` → `apps/app-shell-app`, old Kotlin path → relocated path): FINISH_WORKING, PRODUCTION_LAUNCH, CREDENTIAL_AND_TESTING_PASS, APP_SHELL_PRODUCTION_FEATURE, PROJECTS_COMPLETION_BEST_PRACTICES, PM_PRODUCTION, UI_UX_P0. (`apps/project-management-app/db/postgres-schema/README.md` is already correct — skip.)
  Prerequisite: six of the seven named files are outside the PM service-doc partition — **needs agents scoped to each**. Two corrections to the row itself: `APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md` has **moved out of the PM lane** to `Shellscrolls/` (staged deletion visible in `git status`), so it should be dropped from this list and re-targeted at the Shell lane; and the row says "six" but names **seven** files.
  **PARTIALLY DISCHARGED wave 13, 2026-08-01:** `PRODUCTION_LAUNCH_CHECKLIST.md` is in this wave's partition and its share is done — all four remaining `apps/app-shell-next/…` **command citations** in its Verification Gates were re-sited to `apps/app-shell-app/…`, each keeping a provenance note. Executable dead-path citations in that file: **4 → 0**. Its *file-level* grep count did not move, for the reason the row below now explains.
- [ ] **(D)** Proof (**rewritten wave 13 — command only; the row stays OPEN and no box was flipped**):
  ```bash
  # Dead MAIN Kotlin source path only — NOT the live src/test/ path.
  rg -l "apps/project-management/src|apps/app-shell-next|src/main/kotlin/chat/gateway/projects" \
    .agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md \
    .agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md \
    .agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md \
    .agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md \
    .agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_UI_UX_P0_NEED_TO_HAVE_CHECKLIST.md
  # Passes when this returns empty. Excludes PRODUCTION_LAUNCH (discharged; retains
  # prose describing the rename), this checklist, and PM.final.md — all three
  # document the renames and can never go empty. Historical dated reports excepted.
  ```
  Then run `bun run memory:refresh` if placement prose changed.

  **The rewritten proof was executed wave 13 and it now measures real work: 3 files remain**, down from
  "structurally unpassable". Exactly which files, so the next agent does not re-derive them:
  `PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md`, `CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`,
  `PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md`. **`PM_PRODUCTION_CHECKLIST.md` and
  `PROJECT_MANAGEMENT_UI_UX_P0_NEED_TO_HAVE_CHECKLIST.md` are already clean** (both verified present, both
  zero hits) — the row above over-states its target list and should be trimmed to three when executed.
  The row stays **open**: three files still carry dead citations, and none of them is in this partition.

  **Why the previous proof form was replaced — three independent construction defects, the third found this wave.**
  The original was `rg -l "apps/project-management/src|apps/app-shell-next|kotlin/chat/gateway/projects" .agents/knowledge-base/Scrolls/apps/PMscrolls apps libraries` returns empty.
  1. *Pattern corruption* (repaired wave 6): an over-broad search-and-replace had rewritten the proof's own pattern into the **correct current** path, which can never go empty.
  2. *Scope includes self* (found wave 9, unrepaired until now): the scope `…/PMscrolls` contains **this checklist**, which must quote all three patterns to describe the rewrite. Confirmed again empirically this wave — after re-siting every executable dead citation in `PRODUCTION_LAUNCH_CHECKLIST.md`, the `apps/app-shell-next` file count stayed at **4, not 3**, because that file still explains the rename in prose. A file-presence grep cannot distinguish a stale citation from a correct description of why it is stale.
  3. **NEW (wave 13): the Kotlin pattern matches a directory that EXISTS.** `kotlin/chat/gateway/projects` is a substring of **both** the dead main-source path and the **live** test path. Measured: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects` → *No such file or directory* (dead, 9 files cite it), while `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects` → **EXISTS** (live, 9 files cite it — correctly; Kotlin tests deliberately did **not** relocate with the main source). So the old pattern flagged 15 files of which **9 are citing a real, current directory**, and the proof could never reach empty even after every genuinely stale citation was fixed. The rewrite narrows to `src/main/kotlin/chat/gateway/projects`.
  Per-pattern counts over the **original** broad scope, re-measured wave 13 (wave 9 recorded 10 / 4 / 14): `apps/project-management/src` → **10**, `apps/app-shell-next` → **4**, `kotlin/chat/gateway/projects` → **15** (one new citation appeared under a peer); of that 15, only **9** match the narrowed main-source pattern.

Phase 9 repair, 2026-08-01 — **rows 2 and 3 had been corrupted by an over-broad
search-and-replace and are now restored. Both stay OPEN; only the command strings
were fixed.**

- The defect: a `apps/project-management/src` → `apps/project-management-app/src`
  rewrite was applied across this file *including the two rows that describe that
  rewrite*. It turned row 2's first pair into the no-op
  `apps/project-management-app/src` → `apps/project-management-app/src`, and turned
  row 3's proof grep into a search for the **correct current** path — which can
  never return empty, so the proof was unpassable-by-construction.
- Recovered from git, not guessed: `git show 6d395f2d3:<this file>` lines 85-86
  carry the original `apps/project-management/src` in both places. Restored verbatim
  to that text.
- The restored proof is real work, not a formality — all three patterns still have
  hits today (`rg -l … .agents/knowledge-base/Scrolls/apps/PMscrolls apps libraries`,
  run per-pattern): `apps/project-management/src` → **10** files,
  `apps/app-shell-next` → **5**, `kotlin/chat/gateway/projects` → **13**. (For
  contrast the corrupted pattern `apps/project-management-app/src` matches 94 files,
  which is why it could never go empty.)
- Rows left open: they name five checklists outside this wave's partition.

Deferred follow-up, migration layout (named so it is not silently dropped): the
`services/project-management/db/` trap documented in the Phase 2 note has **no
automated guard**. The behaviour a guard must assert is "a `V###__*.sql` file
anywhere under `services/project-management/**` is invisible to Flyway", i.e. the
check should fail when such a file exists outside the two `MIGRATION_ROOTS`. It
was not added in this wave because both plausible homes are outside PM's control:
the natural one is a sibling of
`apps/app-shell-app/platform-ops/scripts/db/check-flyway-duplicate-versions.test.ts`
(App Shell platform-ops), and wiring any new script needs a root `package.json`
entry. Owner: App Shell platform-ops, with PM supplying the rule.

> **PARTIALLY DISCHARGED 2026-08-01 (wave 6).** The rule now exists and is
> executable inside PM's own partition; only the CI wiring is still App Shell's.
> `services/project-management/db/check-flyway-location-guard.mjs` (+ `.test.ts`)
> imports the real `MIGRATION_ROOTS` rather than hard-coding paths, walks
> `services/project-management/**`, and exits 1 naming any `V###__*.sql` no root
> covers. Measured: clean → exit 0 in 0.195s; failing direction demonstrated
> manually at the CLI (probe `V995__*.sql` written into
> `services/project-management/db/` → exit 1 naming it; probe removed).
> `bun test services/project-management/db/check-flyway-location-guard.test.ts`
> → **11 pass / 0 fail**. The suite proves the failing direction against a
> temp-dir fixture only — never the real tree, since an interrupted run would
> strand exactly the phantom migration this guard exists to catch, in a working
> tree shared with concurrent agents. It deliberately does **not** follow symlinked
> directories — `services/project-management/platform-ops` symlinks into
> `apps/app-shell-app/platform-ops`, and following it would pull both real
> migration roots into the scan. **Still outstanding and still App Shell's:** a
> root `package.json` entry so this runs in CI rather than by path.

## Wave 6 verification pass, 2026-08-01 — commands re-run, no box flipped

Every row in this file that cites a command was re-executed. Four corrections and
one new repo-level blocker came out of it.

**1. `check:projects-launch-readiness` is missing from the ROOT manifest, but the
gate is reachable by path — and there are two divergent root manifests.**
`package.json` and `launch/package.json` are two separate tracked regular files
(`git ls-files -s` → both `100644`, different blobs), *not* a symlink pair, even
though root `repo.manifest.json` and `module-catalog.yml` **are** symlinks into
`launch/`. Root has **334** scripts, `launch/` has **430**; 189 keys are
root-only and 285 are launch-only. `check:projects-launch-readiness` and the whole
`test:e2e:*` family (including `test:e2e:projects`, `launch/package.json:292`)
exist **only** in `launch/package.json` — the root manifest has no `test:e2e:*` key
at all. Confirmed: `bun run test:e2e:projects` and
`bun run check:projects-launch-readiness` → `error: Script not found`.
`launch/package.json` is not runnable in place either — measured, not inferred:
`bun run --cwd launch check:projects-launch-readiness` →
`error: Module not found "scripts/quality/check-projects-launch-readiness.mjs"`,
exit 1 (its script bodies are repo-root-relative, and from `--cwd launch` the
`scripts/` prefix resolves through `launch/scripts`, a symlink to
`services/sandbox/scripts`, where that file does not exist).
**NAMED BLOCKER — owner: App Shell (root `package.json` / root scripts).** Whether
the 96 missing root aliases are a regression or an intentional trim is not PM's
call. PM cannot self-serve it.

**2. Phase 6 rows 1-2: "unreachable" is too strong — reachable, and it fails for
the reason Phase 2 row 3 states.** Root `scripts/` is a symlink to
`services/App-Shell/scripts`, and `scripts/quality/check-projects-launch-readiness.mjs`
is the **same inode** as `apps/app-shell-app/platform-ops/scripts/quality/check-projects-launch-readiness.mjs`
(`stat -c %i` → `4222124651003252` for both; `readlink -f` resolves both to the
platform-ops path). So there is exactly one copy, the checklists cite the right
file, and it can be invoked today. Re-measured:
`bun scripts/quality/check-projects-launch-readiness.mjs --skip-build` →
`FAIL projects-lint (0.0s)`, `FAIL projects-types (0.0s)`,
`FAIL projects-tests (0.0s)`, `FAIL Projects launch gate`, **exit 1** — the uniform
0.0s signature of spawns that never started, exactly as recorded. Line 14 is still
`path.join(rootDir, "apps", "project-management", "src", "app")` and
`apps/project-management` does not exist. Rows 1-2 stay open; the Phase 2 line-14
fix remains the prerequisite and remains App Shell platform-ops'.

**3. Phase 6 row 3: the "last known green: 30 passed" baseline is STALE.** The
Playwright suite is enumerable without a running app. Measured:
`PROJECTS_E2E_NO_WEBSERVER=1 PROJECTS_E2E_BASE_URL=http://127.0.0.1:3003
apps/app-shell-app/src/app/node_modules/.bin/playwright test -c
scripts/testing/playwright.projects.config.ts --project=desktop-chrome --list`
→ **`Total: 43 tests in 1 file`** (config `testMatch` is the single
`project-management-smoke.spec.ts`, now 109 KB), of which **4** are in the
`project management live backend staging smoke` describe. Do not re-cite 30. The
row itself stays open — listing is not running, and it still needs an app on :3003.

**4. Phase 2 row 1 (V231): reproduced exactly, but the note's blocker sentence is
factually wrong and is corrected below.** `bun run db:migrations:check-duplicates`
→ exit 0, `OK: no duplicate Flyway versions across 2 migration root(s).`
`migration-doctor.mjs --source-only --json` → `"ok": false`, `duplicateVersions`
`[]`, disallowed gaps after **V268** (`[269]`) and after **V287**
(`[288,289,290,291]`). The claim that the holes are "produced by untracked
working-tree migrations in other lanes" does not hold: the *neighbours* are
untracked (V266 crm, V267 app-shell/crm, V268 project-management, V270 game, V286
crm, V287 creative, V292 app-shell/crm — all present on disk, all `U`), but V269
and V288-V291 are simply **never-authored version numbers** — no file with those
versions exists anywhere, tracked or untracked. Landing or removing untracked files
therefore cannot close these gaps; only an `allowedVersionGaps` entry can. That
allowlist is in `apps/app-shell-app/platform-ops/**` — **owner: App Shell
platform-ops.** Row stays open.

**5. Phase 2 row 2 is 13/14 done — one file left, outside this partition.** The row
names 14 test files still citing the dead Kotlin path. Measured:
`rg -l "kotlin/chat/gateway/projects" apps/project-management-app/src/app/` →
**1** file, `apps/project-management-app/src/app/project_mangement_components/collaboration-expansion/wire.test.ts`.
It is application source (`apps/project-management-app/**`), outside the wave-6
partition. **Owner: whoever owns the PM app test lane.** Rewrite the row to name
the single remaining file rather than 14.

PM migration inventory re-verified while here:
`services/chat/chat-gateway/src/main/resources/db/migration/project-management/`
holds **29** files spanning **V26-V313** (21 tracked, 8 untracked) — matches
`services/project-management/db/README.md`.

## Phase 10 - Credential Handoff (do not execute)

- [ ] **(D)** Append a grouped handoff section to `CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`: GitHub App/PAT, Figma, email-in provider, realtime, integration webhooks, staging DB creds — each with exact env var name, consumption site, and the verification command to run once supplied.
  Prerequisite: **partition only — no credential is needed to *write* the handoff.** The row's own heading says "do not execute", and that is right: this is documentation of what to ask for, not an attempt to obtain it. The edit target `CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md` is a different checklist file, outside this wave's partition (which covers only `PRODUCTION_LAUNCH_CHECKLIST.md` and this file). **Needs an agent scoped to that checklist.** Useful head start for them, verified wave 13: that file already carries **13 credential groups** including the payment-provider group, so the task is to add the six integration groups named here and cross-link them, not to build the inventory from scratch.

## Wave 9 verification pass, 2026-08-01 — every cited command re-executed, no box flipped

Scope: re-run each command this file cites, at HEAD, and report what changed. One new
structural defect was found (item 6). Nothing closed; three citations moved.

**0. HOST STATE THAT BOUNDS THIS PASS — the PM app has no install tree.**
Measured first, because it invalidates two of the gates below:
`ls apps/project-management-app/src/app/node_modules` → **`No such file or directory`**.
Root `node_modules/` holds **9** entries (`.bin` has 5); the packages themselves are in
the bun store (`node_modules/.bun/lucide-react@0.487.0+…/node_modules/lucide-react`
resolves) but the workspace link tree for this package is absent. No `bun install` was
running (`ps aux` checked). Consequences:
- **`check-types` is an install probe this pass, not a type gate.** Two runs minutes
  apart returned **103** and **194** errors; the 194-run breaks down as 185 × TS2307 +
  7 × TS2339 + 2 × TS2882, and the unresolved modules are ordinary declared deps —
  `lucide-react` (87), `react-router` (48), `@tanstack/react-query` (17), `next/server`
  (10), `date-fns` (5). All 63 dependencies are declared in
  `apps/project-management-app/src/app/package.json`. **Do not cite 103/194, and do not
  read either as a delta against the 28 recorded in `PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md`
  §7** — they measure the missing install, not the code.
- **The wave-5/6 structural diagnosis is not re-derivable today.** That diagnosis
  (`src/features/**` sits outside its package root) rested on a discriminating
  observation: in one run, `app/projects-dev-auto-login-gate.test.ts` resolved
  `@tanstack/react-query` while `features/offline-query.ts` could not — "an incomplete
  install would fail both". With the install tree gone, **both** legs now fail, which is
  exactly the signature that proof was built to exclude. This pass therefore neither
  confirms nor overturns it; it is unre-derivable until the install is restored.
- No repair attempted. `install:app-shell` is `bun install --cwd apps/app-shell-app/src/app`
  (root `package.json:6`) — it cannot restore this package's tree, and installing would
  mutate a tree concurrent agents are measuring.

**1. Phase 2 row 1 (V231) — reproduced exactly, unchanged.**
`bun run db:migrations:check-duplicates` → `OK: no duplicate Flyway versions across 2
migration root(s).`, **exit 0**.
`bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs --source-only --json`
→ `"ok": false`; `duplicateVersions` absent/empty; `problems` is exactly
`["missing Flyway source versions after V268: V269", "missing Flyway source versions
after V287: V288, V289, V290, V291"]`. Source now **306 files, V1-V315**, latest
`crm/V315__version_crm_document_access_code_hashes.sql`. Wave 6's correction stands:
only an `allowedVersionGaps` entry can close these. **Owner: App Shell platform-ops.**
Row stays open.

**2. Phase 2 row 3 / Phase 6 rows 1-2 — reproduced exactly, unchanged.**
`bun scripts/quality/check-projects-launch-readiness.mjs --skip-build` →
`FAIL projects-lint (0.0s)`, `FAIL projects-types (0.0s)`, `FAIL projects-tests (0.0s)`,
`FAIL Projects launch gate`, **exit 1**. Line 14 is still
`path.join(rootDir, "apps", "project-management", "src", "app")` and
`ls apps/project-management` → `No such file or directory`. The uniform 0.0s remains the
signature of spawns that never started. **Owner: App Shell platform-ops** (the file is
one inode reachable through both `scripts/` and `apps/app-shell-app/platform-ops/`).
Re-confirmed absent from the root manifest: `bun run check:projects-launch-readiness` and
`bun run test:e2e:projects` both → `error: Script not found`. Root has **334** scripts,
`launch/package.json` **430**; `grep -n "launch-readiness" package.json` still returns
exactly one hit and it is `quality:crm-launch`.

**3. Phase 6 row 3 — the suite is 43 tests, and its live leg WRITES. Re-cite this row.**
`--list` against `scripts/testing/playwright.projects.config.ts --project=desktop-chrome`
→ **`Total: 43 tests in 1 file`**, spec 109,399 bytes. The
`project management live backend staging smoke` describe holds **4** tests, and their
names are load-bearing for the blocker: *"verifies authenticated bootstrap and live
backend route coverage"*, *"**persists** a live task priority update and restores the
original state"*, *"rejects stale project-state **writes** with a conflict response and
restores the state"*, *"**publishes** a workflow, test-runs it against a live task, and
the task **mutation** survives a page refresh"*.
**Named blocker, stated precisely (this corrects the vaguer "needs credentials" framing
elsewhere in the PM lane): the blocker is a DISPOSABLE DATABASE, not a session.** An
authenticated session is obtainable (`GET :3000/api/auth/csrf` then
`POST /api/auth/login`; cookies are port-agnostic across :3000/:3003). Three of these
four tests mutate task/workflow/project-state rows, and the only reachable database is
the live one (39 projects / 1952 tasks). They self-restore, but a self-restoring write
against live data is still a write, and an interrupted run leaves it half-restored.
Do not run this leg until a disposable DB exists. "last known green: 30 passed" is stale
— do not re-cite it.

**4. Phase 4 — the routes are still uncommitted; the parity suite grew.**
The hardlink claim holds: `stat -c %i` gives `5066549581562694` for **both**
`libraries/contracts/projects/src/routes.ts` and
`apps/app-shell-app/contracts/projects/src/routes.ts`.
All 9 routes are present in the working tree; **none is present at HEAD** (spot-checked
`/projects/scrolls`, `/projects/email-in`, `/projects/automation/builder` via
`git show HEAD:apps/app-shell-app/contracts/projects/src/routes.ts` → 0 hits each), and
`git status --porcelain` still reports ` M` on the `apps/` path only. Wave 6's caveat is
unchanged: **a revert of that file un-does this row.**
`bun test route-contract.test.ts` from `apps/project-management-app/src/app` →
**22 pass / 0 fail, 627 expect() calls** (wave 6 recorded 14 / 537 — a peer added
assertions). The proof row still stays open on its `bun run test:changed` clause, which
is unscoped on this branch.

**5. Phase 9 deferred follow-up (Flyway location guard) — re-verified green.**
`bun services/project-management/db/check-flyway-location-guard.mjs` →
`OK: no Flyway-invisible migrations under services/project-management/ (checked against
2 configured root(s))`, **exit 0**.
`bun test services/project-management/db/check-flyway-location-guard.test.ts` →
**11 pass / 0 fail, 17 expect() calls**. Unchanged and still unwired to CI —
**owner: App Shell platform-ops** for the root `package.json` entry.

**6. NEW DEFECT — Phase 9 row 3's proof is STILL unpassable by construction, for a
different reason than the one wave 6 repaired.**
Wave 6 fixed a search-and-replace that had rewritten the proof's *pattern*. The
surviving defect is the proof's **scope**. The row asks that
`rg -l "apps/project-management/src|apps/app-shell-next|kotlin/chat/gateway/projects"
.agents/knowledge-base/Scrolls/apps/PMscrolls apps libraries` return empty — but
`.agents/knowledge-base/Scrolls/apps/PMscrolls` **contains this checklist**, and this
checklist quotes all three patterns in Phase 9 rows 2-3 in order to describe the rewrite.
Measured: this file is among the hits for **all three** patterns. So the proof cannot
reach empty unless the row deletes its own text — the same class of self-defeating proof
wave 6 repaired, one level up.
Per-pattern counts re-measured this pass (wave 6 recorded 10 / 5 / 13):

| Pattern | Wave 6 | Wave 9 | Change |
| --- | --- | --- | --- |
| `apps/project-management/src` | 10 | **10** | none |
| `apps/app-shell-next` | 5 | **4** | one file cleaned |
| `kotlin/chat/gateway/projects` | 13 | **14** | one new citation appeared |

`apps/app-shell-next` (4): this file, FINISH_WORKING, PRODUCTION_LAUNCH,
CREDENTIAL_AND_TESTING_PASS.
`kotlin/chat/gateway/projects` (14): 10 under PMscrolls (incl. this file, PM.final.md,
the launch-stabilization strategy, and three runbooks), plus
`apps/project-management-app/PROJECT_MANAGEMENT_SURFACES_REVIEW_REPORT_2026-06-25.md`,
`apps/project-management-app/src/app/project_mangement_components/collaboration-expansion/wire.test.ts`,
`apps/app-shell-app/model-inventory/design-tokenization-audit.md`, and
`apps/app-shell-app/platform-ops/scripts/quality/platform-event-inventory.mjs`.
**Suggested corrected proof form** (not applied — rewriting row 3 is the conductor's
call, and the row also names five checklists outside this pass's partition):
scope the grep to the six checklists the row actually targets and exclude
self-describing prose, e.g. `rg -l "<pattern>" <the six named files>` with this
checklist and `PM.final.md` explicitly excluded, or require the count to reach the known
floor of self-references rather than zero.

**7. Phase 9 row 1 — the module-catalog citation has drifted and the row is half-stale.**
The row asks to fix `module-catalog.yml` memory-refresh (~line 109) and
checklist-refresh (~line 115) paths. Measured: `launch/module-catalog.yml` lines 104-107
are now the `project-management` app entry (`path: apps/project-management-app`,
`owner: operations-team`, `status: transitional`) — the line numbers no longer point at
memory-refresh/checklist-refresh entries. Separately, the **root script is already
correct**: `package.json:12` is
`"memory:refresh": "bun --no-install services/project-management/project-mangement-service/memory-refresh/src/index.js"`,
and that target file exists (14,538 bytes). Re-derive the catalog line numbers before
executing this row. The `transitional`-vs-`subapps.json` `"live"` reconciliation half is
already answered in prose in the catalog entry's own `notes` field (it records that the
two fields answer different questions), so what remains for that half is a promotion
decision, not an edit. **Not this partition** — `launch/module-catalog.yml` is a
root-config file.

**8. Session re-triage swept across all three wave-9 files — nothing is blocked on
session availability, and no row can be reopened on that basis.**
An authenticated session is now obtainable (`GET :3000/api/auth/csrf` then
`POST /api/auth/login`; cookies port-agnostic across :3000/:3003), so every row
previously deferred as "needs a session" was re-examined. Swept the open rows of this
file, `PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md`, and
`PROJECT_MANAGEMENT_UI_UX_P2_INTERESTING_TO_HAVE_CHECKLIST.md` for
`credential|session|logged.in|authenticated|sign.?up|login`. **12 hits, none of which
resolves to session availability**, and the P2 file has zero:
- **App Shell ownership** (BP §2 login/session-bootstrap/onboarding/billing rows, BP §9
  signup row) — App Shell owns these; PM must not implement them.
- **Third-party or operator-supplied credentials** (Phase 10 handoff; BP §7 credentialed
  E2E for signup/checkout/webhook) — GitHub App/PAT, Figma, email-in, realtime, staging
  DB. A user session does not supply these.
- **Disposable database** (BP §7 backend permission verification across unpaid /
  suspended / read-only / editor / manager / owner / platform-admin; Phase 6 rows 4-5) —
  needs seeded tenants and, for the permission matrix, writes. This is the real blocker,
  and it is the one to cite going forward instead of "needs credentials".
- **False positives** on substring matches (Phase 2 row 2, Phase 5 row 1, Phase 9 row 2)
  — `sessionToken` / `ProjectsAccessPolicy` inside a path or identifier, not a blocker.

**Not re-run, and why.** Phase 3 (all four rows): needs the launch DB and a `pg_dump`
target — and per item 3 above, the only reachable DB is live. Phase 5 proof: the
restricted-profile Gradle lane serializes across the concurrent swarm; note again that
`compileKotlin` alone cannot close it, since the row needs a request test observing a
403. Phase 6 rows 4-6, Phase 8, Phase 10: unchanged blockers.

## Out Of Scope (recorded decisions, 2026-07-01)

- Workflow builder (`PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md`, 102 open / 0 done) — separate future effort.
- Folder-name spelling fix for `project-mangement-service` — deliberately kept as-is.
- Executing any credential-gated item — human-supplied secrets required.
