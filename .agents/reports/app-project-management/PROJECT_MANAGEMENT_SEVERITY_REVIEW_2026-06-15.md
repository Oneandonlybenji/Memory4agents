# Project-Management App — Multi-Agent Severity Review

_Generated: 2026-06-15 · Method: multi-agent — 6 dimension reviewers (prior, build, boundaries, security, data, quality/tests) + 2-lens adversarial severity consensus per finding · Scope: `apps/project-management` (frontend surface, db layer, tests, build hygiene) + `services/chat/chat-gateway` projects controllers (data owner)._

> 33 candidate findings were generated (9 re-verified from prior reports + new discovery); each was independently confirmed and severity-rated by two adversarial lenses. 32 confirmed, 1 rejected. Run: 73 agents.

## Executive Summary

| Severity | Count |
| --- | --- |
| CRITICAL | 0 |
| HIGH | 0 |
| MEDIUM | 12 |
| LOW | 20 |

The review found **no critical or high-severity defects** and confirmed the headline risks the task targeted are absent: no `apps/** → services/**` imports, no `@wa-aas/projects-contracts` duplication, and tenancy is consistently org/workspace-scoped at the data layer. The substantive issues cluster in two areas: **data-flow correctness** (silent version coercion, a project-create write race, and last-write-wins entity writes with no client precondition) and **quality-guard hygiene** (an enumerated lint allowlist that silently skips folders, a README generator pointing at a non-existent `packages/` path, and large interactive pages with no render/interaction tests). All security findings are fail-closed in a default production deploy; the remaining items are maintainability and verification-coverage drift on an explicitly transitional, build-excluded surface.

**Severity movement vs prior reports:** every prior **HIGH** finding from `APP_SHELL_DRIFT_REPORT.md` was **deflated to MEDIUM or LOW** after verification against the live tree (see the deflation table). The drift report's headline HIGH (stub package.json + npm lock + misspelled folder) splits into a MEDIUM naming/guard-coupling issue and several LOW hygiene items — the lint guard is *not* silently ineffective on the live dir, because the script path shares the same misspelling as the folder.

## Confirmed Findings

### [MEDIUM] Per-package lint script uses a hand-maintained folder allowlist that silently misses real source folders
- **Area:** build-hygiene
- **Files:** `apps/project-management/src/app/package.json:19`, `apps/project-management/src/app/package.json:20`, `apps/project-management/src/app/api/design-system/component-services/route.next.ts`, `apps/project-management/src/app/api/design-system/tokens/route.next.ts`, `launch/turbo.json:511`
- **Evidence:** `lint` enumerates an explicit allowlist (`app/data app/hooks app/lib … app/project_mangement_components app/realtime app/store 'app/[[...path]]' features`). Real source folders under `src/app` are absent: `app/api` (live Next route handlers), `app/admin`, `app/scripts`, `app/drizzle`. Root `lint` (`package.json:242`) only fans out via turbo (`turbo.json:511` → each package's own `lint`); there is no repo-wide biome sweep. Any new `src/app` folder is permanently, silently unlinted. `biome lint` is a blocking CI gate (`.github/workflows/ci.yml`).
- **Why this severity:** The silent-allowlist trap is genuine — the actual lint gate skips ~4 lintable files today and any future folder by default. Deflated from HIGH because `check-types` (`tsc --noEmit`, tsconfig include `**/*.ts(x)`) still covers `app/api` etc., so correctness/type errors are still caught; the only architecturally meaningful biome rule (`noRestrictedImports` services boundary) is warn-level, not a hard gate. Real problem that no demonstrable defect slips through today → MEDIUM.
- **Consensus:** 2/2 real (1 HIGH, 1 MEDIUM); confirmed MEDIUM on actual-impact grounds.
- _Prior rating → confirmed: HIGH → MEDIUM._
- **Fix:** replace the allowlist with a directory-level sweep (e.g. `biome lint app features`) so new folders are covered by default.

### [MEDIUM] Three inconsistent folder prefixes incl. misspelled 'mangement'; root component dirs stale and unlinted
- **Area:** build-hygiene
- **Files:** `apps/project-management/project_components`, `apps/project-management/projects_pages`, `apps/project-management/src/app/project_mangement_components`, `apps/project-management/src/app/package.json:19`, `apps/project-management/src/app/package.json:20`, `apps/project-management/src/app/routes.ts:13`
- **Evidence:** Three prefixes coexist: `project_components/` (root, 0 source files — empty/stale), `projects_pages/` (root, ~23 tracked `.tsx`, imported by nothing in `src/`, kept warm only by a Tailwind `@source` glob in `src/style/app.css:5`), and `src/app/project_mangement_components/` (misspelled, 62 files — the LIVE dir all routes import from). The lint script `cd ..` then lints `app/project_mangement_components`, matching the misspelled disk path, so the live dir IS linted; root dirs are out of scope and never linted.
- **Why this severity:** Reframed from prior HIGH — the lint guard is NOT silently ineffective on the live dir (script path and disk path share the typo). Real impact is fragile naming coupling (renaming to fix the typo would silently drop the dir from lint coverage), an empty stale dir, and ~23 orphaned unlinted page files. Maintainability drift that misleads; routing works.
- **Consensus:** 2/2 real, both MEDIUM.
- _Prior rating → confirmed: HIGH → MEDIUM._

### [MEDIUM] README auto-nav generator hard-codes a non-existent `packages/docs/README_INDEX.md` path
- **Area:** build-hygiene
- **Files:** `apps/app-shell-app/platform-ops/scripts/quality/check-readmes.mjs:8`, `apps/app-shell-app/platform-ops/scripts/quality/check-readmes.mjs:278`, `apps/project-management/README.md:5`
- **Evidence:** `README_INDEX_PATH = resolveFromRoot("packages/docs/README_INDEX.md")` (line 8); line 278 emits a literal `[packages/docs/README_INDEX.md](...)` link; line 613 fails "out of date". No root `packages/` dir exists (CLAUDE.md confirms). `buildNavigationBlock` would overwrite the project-management README's manual override (currently `../../.agents/MEMORY.md`) back to the phantom path on next `--write`. Wired as `quality:readmes` in `package.json:330` but NOT referenced in CI; it already exits non-zero (loudly broken), not silently.
- **Why this severity:** Active drift — `quality:readmes:write` reverts manual corrections to a dead path across every README. Above LOW (concrete trigger that reverts fixes). Below HIGH because it is manual-only, not in CI, and fails loudly rather than passing silently.
- **Consensus:** 2/2 real, both MEDIUM.

### [MEDIUM] `launch/compose.yaml` is a best-effort reconstruction; backend service uses a Bun image for a JVM/Micronaut runtime
- **Area:** data / runtime-ops
- **Files:** `launch/compose.yaml:4`, `launch/compose.yaml:134`, `launch/compose.yaml:143`, `launch/compose.yaml:212`
- **Evidence:** File header (lines 4–5) declares a "BEST-EFFORT RECONSTRUCTION". The `backend` service (line 134) builds `Dockerfile.dev` (`FROM oven/bun:1.3.14`, no JDK/Gradle), tags `wa-aas-dev:latest`, runs `bun … run-root-dev.mjs --backend-only`, while its own comment and line 212 admit the real default backend is the host Gradle Micronaut chat-gateway. The `--profile backend` is hard-coded into committed scripts `docker:projects` and `tunnel:up` and pulled via `depends_on` chains — so it is reachable via committed scripts, not "explicitly enabled" only.
- **Why this severity:** Deflated from HIGH. The Bun image cannot run the JVM service, but the `--backend-only` flow is fail-closed: `run-root-dev.mjs` runs a Java preflight (`requireJava:true`) and `process.exit(1)` with no JDK present, so it cannot silently run the JVM wrong or corrupt data. Default dev flow uses host Gradle; steady-state live backend is a separately-run external container. Impact is a misleading, end-to-end-unvalidated compose scaffold for a contributor on the Docker bring-up path.
- **Consensus:** 2/2 real, both MEDIUM. _(Note: both lenses corrected the proposed rationale's "opt-in, not on any default path" claim — the profile is in committed scripts.)_
- _Prior rating → confirmed: HIGH → MEDIUM._

### [MEDIUM] Projects DB schema + live Postgres client live in the frontend app while data is owned by a backend stub (split-brain ownership)
- **Area:** boundaries
- **Files:** `apps/project-management/src/lib/db/index.ts:1`, `apps/project-management/src/lib/db/schema.ts:25`, `apps/project-management/src/app/drizzle/0000_warm_clint_barton.sql:1`, `services/project-management/projects-backend/README.md:1`, `launch/module-catalog.yml:92`
- **Evidence:** `src/lib/db/index.ts` builds a live drizzle/postgres-js client + pool; `schema.ts` (~739 lines) defines the normalized `project_management` schema with a committed 18KB migration. The runtime never queries Postgres — features call the backend over HTTP (`fetchBackendApi` + `PROJECTS_API_ENDPOINTS`). The only importer of `lib/db` is `drizzle.config.ts` (build tooling). Data owner `services/project-management/projects-backend` is a README-only stub. `module-catalog.yml` marks the app transitional and excluded from default build/start.
- **Why this severity:** Genuine schema-ownership smell (schema + DB client for a service-owned datastore committed into the frontend tree), but inert at runtime, cutover explicitly in-progress, excluded from default build, no committed secrets. Real drift risk, not a live break → MEDIUM.
- **Consensus:** 2/2 real, both MEDIUM.

### [MEDIUM] `db/config.ts` re-exports `parseDrizzleDatabaseEnv` / `DrizzleDatabaseEnv` that are defined nowhere in the repo
- **Area:** correctness
- **Files:** `apps/project-management/src/lib/db/config.ts:1`, `apps/project-management/src/app/drizzle.config.ts:2`, `apps/app-shell-app/platform/contracts/index.ts:1`
- **Evidence:** `config.ts` re-exports both symbols from `@wa-aas/contracts`; a repo-wide source grep finds zero definitions anywhere. The only reachable consumer is `drizzle.config.ts` (drizzle-kit), so `bun run db:generate|migrate|studio` fails at config load. Invisible to `check-types` (tsconfig rooted at `src/app` + `../features`, never reaches `../lib`), to the `test`/`lint` globs (`app features` only), and to runtime (no app/feature imports `lib/db`). _(Verifier correction: the alias resolves to `libraries/platform/contracts`, not the app-shell path — both files are identical and neither defines the symbol, so the conclusion holds.)_
- **Why this severity:** Real dangling import, but its only reachable path is dev/migration tooling on an in-progress, build-excluded surface, invisible to every CI guard. Deflated from HIGH because no shipping path executes it; not LOW because the tooling is fully wired and fails the moment a developer runs it.
- **Consensus:** 2/2 real, both MEDIUM.

### [MEDIUM] db-layer tests are orphaned — outside the app's test and lint globs
- **Area:** tests
- **Files:** `apps/project-management/src/app/package.json:1`, `apps/project-management/src/lib/db/env.test.ts:1`
- **Evidence:** `test` runs `cd .. && bun test … app features`; `lint` covers `app/* … features`. `src/lib/db/env.test.ts` sits under `src/lib` (sibling of `src/app`), outside both globs, so the package's own commands never run it. Empirically, the package test glob ran only the `app`/`features` files and skipped the db test; invoking it directly fails on an unrelated module-resolution error — so it is not even green when run manually.
- **Why this severity:** A committed test the package's verification commands silently skip gives false confidence that the db env layer is covered, and would have surfaced the dangling export above. Missing coverage on a wired (if currently inert) path → MEDIUM. Fix: add `lib` to the test/lint globs.
- **Consensus:** 2/2 real, both MEDIUM.

### [MEDIUM] PUT design-system endpoints have no auth/permission check — gated only by an environment flag
- **Area:** security
- **Files:** `apps/project-management/src/app/api/design-system/tokens/route.next.ts:49-97`, `apps/project-management/src/app/api/design-system/component-services/route.next.ts:33-75`, `apps/project-management/src/app/lib/design-system/authoring-guard.server.ts:20-42`
- **Evidence:** Both PUT handlers perform server-side filesystem writes (`writeTokenEdits`, `writeComponentServiceRegistry`) with no session/identity/permission/CSRF check. The sole gate is `assertDesignAuthoringEnabled()`, which returns 403 when `NODE_ENV==='production'` and `WA_AAS_ENABLE_DESIGN_AUTHORING` is unset/false. No middleware and no `getServerSession`/`requireAuth` exist in front of these routes. Writes are bounded: tokens use an `ALLOWED_PATHS` allowlist + path-traversal guard + a CSS-injection guard (`/[;{}\n\r]/`); the registry write targets a fixed path not derived from payload.
- **Why this severity:** Fail-closed in a default prod deploy (deflates from CRITICAL). But it is authorization-by-environment-variable only — zero identity check. If the flag is flipped in any reachable env (staging with prod data, a misconfigured deploy), any unauthenticated caller can rewrite source-controlled CSS token files / the registry. Blast radius is limited by the allowlist and injection guards (no arbitrary-path write, no RCE) → MEDIUM.
- **Consensus:** 2/2 real, both MEDIUM.

### [MEDIUM] `addProject` fires two independent full-state-replacing mutations, can produce a transient stale-base / spurious 409
- **Area:** correctness
- **Files:** `apps/project-management/src/app/store/ProjectContext.tsx:1407`, `apps/project-management/src/app/store/ProjectContext.tsx:886`, `apps/project-management/src/app/store/ProjectContext.tsx:939`
- **Evidence:** `addProject` optimistically mutates local state then issues two separate backend writes (`createProjectRecord` with `replaceProjects`, then `createTaskRecord` with `replaceTasks`). Each resolves through `applyCommittedState`, which unconditionally overwrites `lastPersistedStateRef`/`lastPersistedUpdatedAtRef` from that response. On HTTP response-order inversion the refs retain a stale `updatedAt` and a state lacking the setup task; a subsequently queued bulk `saveProjectsState` then carries a stale `baseUpdatedAt` and the server rejects it with 409. Server-side optimistic concurrency confirmed in `ProjectsStateRepository.kt` / `ProjectsStateController`.
- **Why this severity:** Reachable on a common flow (creating a project) and surfaces a user-facing conflict prompt. But the server holds both records and returns authoritative regenerated state, and the conflict self-heals (keep-local flow) — no data loss → MEDIUM, not HIGH. _(Verifiers refined the mechanism: the trigger is response-order inversion of two independent fetches, not a save firing "between" the two writes.)_
- **Consensus:** 2/2 real, both MEDIUM.

### [MEDIUM] Entity-write clients rely entirely on the external server for conflict detection; no client-side optimistic token sent
- **Area:** data
- **Files:** `apps/project-management/src/features/projects-entities/api.ts:40`, `apps/project-management/src/features/projects-entities/api.ts:79`, `apps/project-management/src/features/projects-state/api.ts:116`, `apps/project-management/src/features/projects-entities/round-trip-conflict.test.ts:32`
- **Evidence:** Every per-entity writer (`createTaskRecord`, `updateTaskRecord`, `setProjectFavoriteState`, `deleteTaskRecord`, `updateTaskSubtaskRecord`, …) POSTs/PUTs only the entity body and reads a 409 back, sending no `baseUpdatedAt` — unlike `saveProjectsState`, which does. The live edit path in `ProjectContext.tsx` calls these for real user actions. The server (`ProjectsStateService.kt` → `persistBridgePayload`) CAS-anchors `expectedUpdatedAt` to the freshly-read DB value, not to the client's base payload; `updateTask` overwrites the whole record and never compares the client's `task.updatedAt`. So a stale-client edit is not detected as a conflict — last-write-wins.
- **Why this severity:** Genuine lost-update exposure on a live path. Bounded by scope: state is keyed per `(organizationId, workspaceId, userId)`, so the blast radius is a single user's own concurrent writers (multi-tab, or agent-run + user edit) clobbering each other within one state blob — not cross-user/cross-tenant loss. That caps it below CRITICAL/HIGH → MEDIUM. _(Verifiers corrected the proposed rationale's "server isn't here / unverifiable" hedge — the server is in-repo and the lost-update is provable.)_
- **Consensus:** 2/2 real, both MEDIUM.

### [MEDIUM] Large interactive workspace pages have zero behavioral/render test coverage despite a large test suite
- **Area:** tests
- **Files:** `apps/project-management/src/app/project_mangement_components/TeamWorkspacePages.tsx:1`, `apps/project-management/src/app/project_mangement_components/LogsPage.tsx:1`, `apps/project-management/src/app/project_mangement_components/Dashboard.tsx:1`, `apps/project-management/src/app/project_mangement_components/ProjectPage.test.ts:1`, `apps/project-management/src/app/project_mangement_components/RBACPage.test.ts:1`
- **Evidence:** No test imports `@testing-library`, `renderToString`, or renders a component; there are zero `.test.tsx` files and no DOM tooling (jsdom/happy-dom/testing-library) in devDependencies. The largest pages have no behavioral coverage (TeamWorkspacePages 2024 LOC, ProjectManagerWorkspacePages 1821, LogsPage 1639, ScheduleWorkspacePage 1361, TasksWorkspacePage 1181, Dashboard 987, TaskDetailPanel 957). The two component-named tests test an extracted helper or grep source strings. 100+ logic/store tests do pass. _(Actual test-file count is 43, not 37 — strengthens the finding.)_
- **Why this severity:** Real coverage gap on the app's primary user-facing flows. Not HIGH because the data-correctness layer (logic/store/features) is well covered, so the highest-risk code is not unguarded; the gap is degraded confidence on render/interaction wiring, not a known break.
- **Consensus:** 2/2 real, both MEDIUM.

### [MEDIUM] Several 'component' tests assert against source-file strings (`readFileSync` + `toContain`)
- **Area:** tests
- **Files:** `apps/project-management/src/app/projects-snapshot-attachment.test.ts:18`, `apps/project-management/src/app/project_mangement_components/RBACPage.test.ts:8`, `apps/project-management/src/app/projects-rollback-runbook.test.ts:1`
- **Evidence:** Tests read `.tsx`/`.ts`/`.md` source and assert substring presence rather than behavior: `projects-snapshot-attachment.test.ts` (18 `toContain`, e.g. `toContain("Snapshot {projectSnapshotVersion}")`), `RBACPage.test.ts` (12, e.g. `toContain("useState(false)")`, `not.toContain("rbacReadOnly = true")`), `projects-rollback-runbook.test.ts` (8). These pass even if a component throws at render and break on harmless refactors (var rename, reformat). All run in CI via turbo `test`. _(The finding correctly excludes `project-token-states.test.ts`, which asserts CSS token names against `app.css` — a legitimate approach.)_
- **Why this severity:** Test-quality/maintainability risk — inflates apparent coverage while decoupled from runtime behavior (green tests despite broken UI). Bounded: they encode some intent, no evidence of a masked bug today, single app → MEDIUM, not HIGH.
- **Consensus:** 2/2 real, both MEDIUM.

### [LOW] Stub root `package.json` for project-management app (devDeps only, no name/scripts)
- **Area:** build-hygiene
- **Files:** `apps/project-management/package.json:1`, `apps/project-management/src/app/package.json:2`
- **Evidence:** The app-root `package.json` is exactly `{ "devDependencies": { "@types/node": "25.9.2", "@types/react": "19.2.17" } }` — no name/version/private/scripts. The real manifest (name `project-management`, scripts, `workspace:*` deps) is at `src/app/package.json`. The root workspaces glob is `apps/*/src/app`, so the nested file is the registered workspace member and the stub is not a workspace member at all.
- **Why this severity:** Deflated from MEDIUM — the "buried under src/app" nesting is the universal repo convention, not drift; the stub is inert (not a workspace member, no scripts, not referenced by turbo/build, doesn't break install/build). Impact is a stray file that could mildly confuse a contributor → cosmetic hygiene.
- **Consensus:** 2/2 real; confirmed LOW.
- _Prior rating → confirmed: MEDIUM → LOW._

### [LOW] Top-level `package.json` is a name-less 2-devDep stub, anomalous vs every sibling app
- **Area:** build-hygiene
- **Files:** `apps/project-management/package.json:1`, `package.json:411`
- **Evidence:** No `name`, no scripts, only the two `@types` devDeps. The actual workspace package is `src/app/package.json`; the glob `apps/*/src/app` (package.json:411) excludes the top-level file. Only two apps have a top-level `package.json` at all; `crm-tool`'s carries a name and is load-bearing — project-management's is the lone name-less, script-less orphan. Nothing references it; its devDeps are not installed by any workspace resolution.
- **Why this severity:** Confirmed non-load-bearing repo-specific anomaly with zero functional effect — cosmetic/misleading drift. (Overlaps with the stub-package.json finding above; same file, build-dimension lens.)
- **Consensus:** 2/2 real, both LOW.

### [LOW] `projects_pages/` components are orphaned: imported by nothing, excluded from BOTH lint and type-check
- **Area:** build-hygiene
- **Files:** `apps/project-management/projects_pages/ProjectManagerPage.tsx`, `apps/project-management/src/app/tsconfig.json`, `apps/project-management/src/app/package.json:19`, `apps/project-management/src/style/app.css:5`
- **Evidence:** `projects_pages/` holds ~24 tracked files of real React components with no importer repo-wide. The dir sits at `apps/project-management/projects_pages` (sibling of `src`), outside `src/app/tsconfig.json` include → never type-checked, and outside the lint script's `app/* + features` scope → never linted. Its sole consumer is a Tailwind `@source` glob in `src/style/app.css:5`. The `[[...path]]` catch-all renders only `<ClientRoot/>` and never references it.
- **Why this severity:** Deflated from MEDIUM. Verified unimported and not rendered (no live type-unchecked-ship risk), and `projects_pages/README.md` explicitly documents the files as legacy/prototype and warns against using them as production evidence — which defuses the "misleading drift" rationale. Documented dead-code cleanup → LOW.
- **Consensus:** 1 MEDIUM / 1 LOW; confirmed LOW (the README disclaimer breaks the tie).
- _Prior rating → confirmed: MEDIUM → LOW._

### [LOW] `projects_pages/` is ~20k LOC of tracked, unimported legacy components
- **Area:** build-hygiene
- **Files:** `apps/project-management/projects_pages/README.md:1`, `apps/project-management/projects_pages/ProjectManagerPage.tsx:1`, `apps/project-management/projects_pages/Projects.tsx:1`
- **Evidence:** ~20,431 LOC across tracked `.tsx` components (actually 24 files, not 9 — strengthens the finding; `TasksPage.tsx` alone is 242KB). Zero importers repo-wide; active routing lives in `src/app/routes.ts` against the separate `project_mangement_components` tree. `README.md` states the files are "legacy/prototype… not part of the active Projects app router… Do not use this folder as production-readiness evidence."
- **Why this severity:** Dead, never-imported, non-executing code with no correctness/build/runtime/boundary impact; the README disclaimer neutralizes the misleading/discovery-hazard angle. Pure cleanup hygiene with mitigated downstream risk → LOW. (Same dir as the orphaned-from-guards finding above, viewed through the dead-code-scale lens.)
- **Consensus:** 1 MEDIUM / 1 LOW; confirmed LOW.
- _Prior rating → confirmed: MEDIUM → LOW._

### [LOW] Empty dead folder `project_components/` left in working tree
- **Area:** build-hygiene
- **Files:** `apps/project-management/project_components/`
- **Evidence:** Exists on disk but contains 0 files and 0 git-tracked files. The real component tree is `src/app/project_mangement_components` (62 files, misspelled). Empty and untracked → cannot be imported, zero build/functional/CI impact; purely local navigation/grep noise.
- **Why this severity:** Cosmetic stray directory; never committable. LOW.
- **Consensus:** 2/2 real, both LOW.

### [LOW] No live-backend integration tests for projects; all backend-touching tests mock fetch
- **Area:** tests
- **Files:** `apps/project-management/src/features/projects-entities/api.test.ts:25`, `apps/project-management/src/features/projects-workflows/api.test.ts:27`, `apps/project-management/src/app/route-contract.test.ts`
- **Evidence:** Every backend-interacting test reassigns `globalThis.fetch` to return canned Responses; contract/config tests assert shapes only; no test exercises a running chat-gateway. The repo-wide fetch-mock convention is shared by chat-app, app-shell-app, customer-success. The real backend is independently tested under `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/` (controller, repository, access-policy, RBAC tests), and the wire shape is contract-guarded by shared `@wa-aas/projects-contracts` + `route-contract.test.ts`.
- **Why this severity:** Deflated from MEDIUM. The path is covered piecewise (frontend contract + backend controller tests); only the full end-to-end agreement is unasserted, and a live harness needs staging infra (docker + Micronaut + Postgres). Nice-to-have hardening with low blast radius → LOW.
- **Consensus:** 1 MEDIUM / 1 LOW; confirmed LOW.
- _Prior rating → confirmed: MEDIUM → LOW._

### [LOW] Multiple competing sources of truth for the `project_management` Postgres schema
- **Area:** data
- **Files:** `apps/project-management/src/lib/db/schema.ts:25`, `apps/project-management/db/postgres-schema/3003_projects_010_projects_state_core.sql:1`, `apps/project-management/src/app/scripts/ingest-scrolls-postgres.mjs:19`
- **Evidence:** The Drizzle TS schema + generated migration are the sole definers of the 12 normalized `project_management.*` tables. The cited SQL pack `…_state_core.sql` actually defines a top-level `projects_state` compatibility table (mirrored from chat-gateway Flyway V26), NOT `project_management.*` — so the "three-way duplication" framing is overstated. The only genuine overlap is `scrolls_markdown_documents`, defined in both the ingest script and a generated schema-pack mirror; the two definitions are currently consistent and the ingest script is idempotent (drops/re-adds the generated `search_vector` column).
- **Why this severity:** Deflated from MEDIUM. The broad "competing sources of truth for the namespace" claim does not hold against the filesystem; the real issue is small-scope dual-maintenance of one table (ingest DDL vs a generated mirror pack that is never applied to the live DB), on a documented pre-promotion transition pack. Low-impact hygiene → LOW.
- **Consensus:** 1 MEDIUM / 1 LOW; confirmed LOW.
- _Prior rating → confirmed: MEDIUM → LOW._

### [LOW] Version mismatch is silently coerced to current, risking field loss on next save
- **Area:** data
- **Files:** `apps/project-management/src/app/store/projectContext.state-normalization.ts:408`, `…state-normalization.ts:436`, `apps/project-management/src/app/store/ProjectContext.tsx:264`, `apps/project-management/src/app/store/ProjectContext.tsx:1532`
- **Evidence:** `normalizeProjectsStatePayload` relabels any non-current `state.version` to `CURRENT_PROJECTS_STATE_VERSION` while `normalizeTask`/`normalizeProject` keep only known fields, with no rejection/downgrade/telemetry; the result is written back as current via `saveProjectsState`.
- **Why this severity:** Deflated from MEDIUM. The data-loss consequence is neutralized by server-side fail-closed validation (`ProjectsStateValidation.kt:27` requires `payload.version == CURRENT_PROJECTS_STATE_VERSION` before upsert), and a forward-version payload can only exist if the server already runs a newer version — which would reject the old client's write-back. Additionally the version family is single-valued today (`CURRENT_PROJECTS_STATE_VERSION = 1`), so the coercion branch is currently unreachable by any real cross-version payload. Residual is missing telemetry → LOW.
- **Consensus:** 1 LOW / 1 MEDIUM; confirmed LOW (server validation + currently-untriggerable break the tie). _(Dissent noted: the MEDIUM lens argued the client overwrites the version before save, defeating the guard; the confirming lens held that a newer server is required to produce the payload in the first place, and that same server rejects the stale write-back.)_
- _Prior rating → confirmed: MEDIUM → LOW._

### [LOW] `services/project-management/projects-backend` is a README-only stub; real backend is chat-gateway
- **Area:** boundaries
- **Files:** `services/project-management/projects-backend/README.md`, `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/`, `launch/compose.yaml:207`
- **Evidence:** The service dir contains only `README.md` (736 bytes), no source/start script; the README self-identifies as a docs-only ownership workspace. The real backend lives under `services/chat/chat-gateway/.../projects/`, and `compose.yaml:205-210` explicitly documents the stub and that `/backend/projects*` is served by the chat-gateway container.
- **Why this severity:** Intentional, doubly-documented ownership stub — not a defect. Only risk is orientation drift, already mitigated → LOW.
- **Consensus:** 2/2 real, both LOW.

### [LOW] App depends on a contracts package sourced from a sibling app's tree
- **Area:** boundaries
- **Files:** `apps/project-management/src/lib/db/config.ts:1`, `apps/project-management/src/tsconfig.json:46`, `CLAUDE.md:1`
- **Evidence:** `@wa-aas/contracts` symlinks (via node_modules) to `apps/app-shell-app/platform/contracts`. However the tsconfig alias resolves to `libraries/platform/contracts`, and `libraries/platform` is itself a git-tracked symlink to `apps/app-shell-app/platform` — so both paths resolve to byte-identical files (same inodes; `diff -rq` empty). There is therefore NO dual-source/divergence risk. 11 apps consume it the same way; not a `boundaries.yml` violation.
- **Why this severity:** Deflated from MEDIUM. The "fragile cross-app coupling / two sources can diverge" premise is false (single physical source via the committed `libraries/platform` symlink). Residual is genuine convention drift — shared platform contracts physically live under `apps/app-shell-app/platform` rather than truly under `libraries/`, masked by the symlink — but it is a single intentional centralized arrangement with no functional/security risk → LOW.
- **Consensus:** 1 NOT_A_FINDING / 1 LOW; confirmed LOW (the convention-drift kernel is real even though every distinctive coupling claim is false). _(Dissent: one lens argued isReal=false outright; the consensus retained LOW for the genuine placement-convention residual.)_
- _Prior rating → confirmed: MEDIUM → LOW._

### [LOW] RBAC/tenancy isolation for projects is unverified end-to-end (staging-gated)
- **Area:** security
- **Files:** `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsAccessPolicy.kt`, `…/ProjectsRbacController.kt`, `apps/project-management/src/app/permissions.test.ts`
- **Evidence:** Access-control code exists and is fail-closed: `ProjectsAccessPolicy` gates read/write/manage and throws `ApiForbiddenException` on denial; controllers resolve the session via `@SessionTokenValue` and require access before any data access; tenancy is server-derived (`projectsScope()` from `AuthenticatedSession`, parameterized org/workspace/user WHERE clauses in `ProjectsNativeRepository`). Backend unit tests exist but exercise permission logic / record SQL against a fake datasource rather than a real Postgres; no end-to-end tenant-isolation test against a running backend.
- **Why this severity:** Code is present, fail-closed, and server-scoped — this is "not yet tested against staging," not "known broken." Per the staging-gated-verification-gap rule → LOW. No observed bypass.
- **Consensus:** 2/2 real, both LOW.

### [LOW] Drizzle Postgres SSL defaults to `prefer` (opportunistic, not enforced)
- **Area:** security
- **Files:** `apps/project-management/src/lib/db/env.test.ts:75`, `apps/project-management/src/lib/db/index.ts:22`
- **Evidence:** `parseDrizzleDatabaseEnv` defaults `DATABASE_SSL_MODE` to `'prefer'`; `index.ts:22` passes `ssl=false` only when mode is exactly `'disable'`, otherwise hands the mode string to postgres-js. `'prefer'` permits silent fallback to plaintext if the server does not offer TLS. The mode is per-env configurable (the suite proves `require` works), and the db client has zero runtime consumers (only `drizzle.config.ts` reads the env).
- **Why this severity:** Weaker-than-`require` default is a hardening gap, not an active vuln — it only bites under MITM on the DB link AND a never-overridden flag AND a server not offering TLS, on a layer not currently exercised at runtime → LOW.
- **Consensus:** 2/2 real, both LOW.

### [LOW] GET design-system endpoints are ungated in production and disclose internal file topology / component→service routing
- **Area:** security
- **Files:** `apps/project-management/src/app/api/design-system/tokens/route.next.ts:14-32`, `apps/project-management/src/app/api/design-system/component-services/route.next.ts:15-31`
- **Evidence:** Both GET handlers return the token inventory / component-service registry plus `authoringEnabled` with no `assertDesignAuthoringEnabled()` call (only PUT gates). The inventory exposes repo-relative token file paths and the registry exposes component→service→route mappings. Reads are intentionally open (documented in `authoring-guard.server.ts` header).
- **Why this severity:** Internal repo-topology disclosure + an `authoringEnabled` boolean — no secrets, no tenant/user data, write path stays closed → LOW. Flagged for completeness (the task asked specifically about GET).
- **Consensus:** 2/2 real, both LOW.

### [LOW] Default-on dev auto-login posts hardcoded `test@test.com`/`test` credentials — fail-closed to localhost
- **Area:** security
- **Files:** `apps/project-management/src/app/project_mangement_components/current-user.tsx:133-210`
- **Evidence:** `ProjectsCurrentUserProvider` auto-attempts `loginWithDevAdmin()`, POSTing default `test@test.com`/`test` to `/backend/auth/login`. The feature is on by default (off only when `NEXT_PUBLIC_PROJECTS_DEV_AUTO_LOGIN === 'false'`), BUT `shouldAttemptDevAdminLogin()` also requires `isLocalhostRuntime()` (`window.location.hostname ∈ {localhost,127.0.0.1,::1,[::1]}`). The dev-login env vars appear in no prod env contract; the same pattern exists in `crm-tool`.
- **Why this severity:** Fail-closed — gated on the victim's own browser hostname being localhost, which an attacker cannot spoof for a production origin, and absent from any prod contract; the backend would reject `test`/`test` in prod regardless. Dev convenience with weak default creds, not a reachable production auth bypass → LOW.
- **Consensus:** 2/2 real, both LOW.

### [LOW] Workspace/permission gating is client-side UX only, not a server authorization boundary
- **Area:** boundaries
- **Files:** `apps/project-management/src/app/permissions.ts:109-157`, `apps/project-management/src/app/store/ProjectContext.tsx:1010-1524`, `libraries/platform/static-server/src/google-calendar.ts:119-185`
- **Evidence:** `resolveProjectsWorkspacePermissions` is consumed only in `ProjectContext.tsx`, where `canRead/canWrite/canManage` guard React mutation callbacks (`denyReadOnlyMutation` merely sets a save error). The app has no middleware and only two design-system server routes; all project/task/calendar mutations proxy to `/backend` via `fetchBackendApi` (with session cookie + CSRF, `credentials:'include'`). Client-supplied `ownerScope`/`ownerKey` are forwarded unverified by this app.
- **Why this severity:** Expected thin-subapp architecture — client gating is UX, the backend is the security boundary (out of scope here). No in-app bypass beyond what the backend already controls; documented for explicitness → LOW.
- **Consensus:** 2/2 real, both LOW.

### [LOW] Stray npm `package-lock.json` committed in a Bun-only monorepo (present in HEAD)
- **Area:** build-hygiene
- **Files:** `apps/project-management/package-lock.json`
- **Evidence:** `HEAD:apps/project-management/package-lock.json` exists (49,368 bytes, npm lockfileVersion 3). The repo is Bun-managed (`packageManager` `bun@1.3.14`; real lockfile `bun.lock` → `launch/bun.lock`). Working-tree status is ` D` (unstaged deletion, mid-removal). _(Minor: the "no other apps contain a package-lock.json" claim is overstated — `apps/product-app/templates/…/package-lock.json` exists, but in a template dir.)_
- **Why this severity:** Bun ignores npm lockfiles, so it cannot corrupt installs; impact is contributor/tooling confusion only, and it is already being deleted → LOW.
- **Consensus:** 2/2 real, both LOW.

### [LOW] `.gitignore` is written relative to the wrong app root while the real Next app lives in `src/app`
- **Area:** build-hygiene
- **Files:** `apps/project-management/.gitignore`, `apps/project-management/public/scrolls-docs/`, `apps/project-management/src/app/public/scrolls-docs/`
- **Evidence:** `.gitignore` ignores `public/scrolls-docs/`, `public/scrolls-manifest.json`, etc. with no leading slash. Because non-anchored gitignore patterns match at any depth, both the top-level `public/` and `src/app/public/` generated trees end up untracked (`git ls-files` = 0 for both), so nothing leaks today. A duplicate generated `public/` tree sits in the app dir. _(One verifier judged the finding's diagnosis inverted — the scrolls generator's `publicRoot` resolves to the top-level `public/`, which `.gitignore` correctly targets, and a near-identical `src/app/.gitignore` covers the nested tree directly — i.e. the ignore file is NOT aimed at the wrong root.)_
- **Why this severity:** Fail-safe (artifacts correctly untracked, no leak risk). The genuine, harmless residual is duplicate `public/scrolls-*` trees → LOW.
- **Consensus:** 1 NOT_A_FINDING / 1 LOW; confirmed LOW for the duplicate-tree residual, with the finding's "wrong root" diagnosis disputed.

### [LOW] Fail-closed-on-missing-backend holds for production reads (confirmation, not a defect)
- **Area:** data
- **Files:** `apps/project-management/src/features/offline-query.ts:134`, `apps/project-management/src/app/operatingMode.ts:209`, `apps/project-management/src/app/operatingMode.ts:142`, `apps/project-management/src/features/projects/api.ts:13`
- **Evidence:** All three production reads pass `forceLiveOnly: true`, making `shouldFallbackToLiveDataFallback` always false; seed fallback requires dev runtime + localhost; `shouldAllowProjectsOfflineFallback` returns false outright in a production build. So `queryFn` re-throws on backend failure instead of serving seeded/mock data, and `validateProductionProjectsSource` forces an error on source mismatch. The `createOffline*` seeded builders (`source 'offline-mock'`) are never wired into any `fallbackData` path.
- **Why this severity:** Confirmation that fail-closed holds for reads in production — not a defect. Only residue is effectively-unreachable seeded-data code → LOW (for traceability).
- **Consensus:** 2/2 real, both LOW.

### [LOW] Clean negatives: no `services/**` imports, no projects-contracts duplication, tenancy properly scoped
- **Area:** boundaries
- **Files:** `apps/project-management/src/features/projects-state/api.ts:7`, `apps/project-management/src/lib/db/schema.ts:140`, `launch/boundaries.yml:2`
- **Evidence:** (1) No `apps/** → services/**` imports — the only `services/` hits are a registry JSON string value and a comment. (2) Every consumer imports `@wa-aas/projects-contracts`; no hand-rolled duplicates. (3) Tenancy correctly scoped — tables carry `organizationId`+`workspaceId` (uuid, notNull) with composite indexes and composite foreign keys on `[organizationId, workspaceId, …]`.
- **Why this severity:** Required confirmation that the headline risks are absent. Informational; no action needed → LOW.
- **Consensus:** 2/2 real, both LOW.

### [LOW] 16 tests fail in this checkout due to a stale absolute-path symlink for `@wa-aas/projects-contracts` (environmental)
- **Area:** build-hygiene
- **Files:** `apps/project-management/src/features/projects-state/api.test.ts:1`, `apps/project-management/src/app/project_mangement_components/workflows/workflow-builder-model.test.ts:1`
- **Evidence:** `bun test src/` yields 112 pass / 16 fail; all failures are "Cannot find module `@wa-aas/projects-contracts/...`" plus a missing `@wa-aas/assets-contracts`. The root `node_modules/@wa-aas/projects-contracts` symlinks to a different docker bind-mount path that does not exist; the contract source is absent from this checkout. The dependency is legitimately declared in `src/app/package.json` and resolves on a correct workspace install. _(Correction: the dangling symlink is in ROOT node_modules, not app-local.)_
- **Why this severity:** Pure install/checkout artifact (dangling cross-mount symlink), not a code/repo defect; would not reproduce on a properly installed workspace. Reported so the failing-test count is not misread as a regression → LOW.
- **Consensus:** 2/2 real, both LOW.

## Deflated / Rejected Candidates

| Title | Proposed | Why not confirmed |
| --- | --- | --- |
| No SSRF in the `/backend` proxy and no committed secrets — reviewed and cleared | LOW | NOT_A_FINDING. `createSubAppNextConfig.ts:487-489` builds the rewrite destination from a fixed, env-derived, `new URL()`-validated origin (http/https + non-empty host); only the `:path*` segment is request-influenced, appended after the fixed host — no SSRF. `.env.example` holds only local docker defaults; a secret scan of `src/` returned only design-token false positives. A confirmed non-issue recorded for traceability. |

The following confirmed items were also **deflated from their proposed severity** during consensus (retained as findings above, listed here for reviewer visibility):

| Title | Proposed → Confirmed | Why deflated |
| --- | --- | --- |
| Per-package lint allowlist silently misses folders | HIGH → MEDIUM | `tsc` still type-checks the skipped folders; the missed biome rules are warn-level — no defect demonstrably slips through. |
| Three inconsistent folder prefixes incl. misspelled 'mangement' | HIGH → MEDIUM | The lint guard IS effective on the live dir (script path shares the typo); routing works — drift, not a functional break. |
| Compose backend uses a Bun image for a JVM runtime | HIGH → MEDIUM | Reachable via committed scripts but fail-closed (Java preflight `exit(1)`) — cannot run the JVM wrong or corrupt data. |
| db `config.ts` dangling re-export | HIGH (implied) → MEDIUM | Only reachable via dev/migration tooling on a build-excluded surface; no shipping path executes it. |
| Stub root `package.json` | MEDIUM → LOW | Inert non-workspace-member; nesting under `src/app` is the repo convention, not drift. |
| `projects_pages/` orphaned from guards | MEDIUM → LOW | Unimported AND not rendered, plus a README disclaimer — documented dead code. |
| `projects_pages/` ~20k LOC legacy | MEDIUM → LOW | Dead, never-imported, README explicitly warns it is not production evidence. |
| No live-backend integration tests | MEDIUM → LOW | Path covered piecewise (frontend contract + backend controller tests); live harness needs staging infra. |
| Competing schema sources of truth | MEDIUM → LOW | The "three-way" framing is wrong; real overlap is one table in a generated mirror never applied to the live DB. |
| Version mismatch silently coerced | MEDIUM → LOW | Server validation is fail-closed and the version family is single-valued today — break is currently untriggerable. |
| Contracts package from sibling app's tree | MEDIUM → LOW | tsconfig alias and node_modules symlink resolve to byte-identical files via `libraries/platform`; no divergence risk. |

## Recommended Order of Work

1. **Replace the lint allowlist with a directory-level sweep** (`apps/project-management/src/app/package.json:19-20` → `biome lint app features`). Cheap, removes a silent guard gap, and unblocks lint coverage for `app/api`, `app/scripts`, and any future folder.
2. **Add `lib` to the package test/lint globs** so `src/lib/db/env.test.ts` runs. Trivial, and it would have surfaced the dangling-export bug (#5) — fix together.
3. **Fix or delete the dangling `parseDrizzleDatabaseEnv` / `DrizzleDatabaseEnv` re-export** in `src/lib/db/config.ts` so `db:generate|migrate|studio` work. Small, but currently breaks all migration tooling.
4. **Point the README nav generator at a real index path** (`check-readmes.mjs:8`) so `quality:readmes:write` stops reverting manual corrections to a non-existent `packages/docs/` path.
5. **Add an identity/permission check to the PUT design-system endpoints** (or wire them behind the shared auth proxy), not just the env-flag gate — defense-in-depth before the flag is ever enabled in a reachable environment.
6. **Send a client optimistic-concurrency token (`baseUpdatedAt`) on per-entity writes**, and serialize/await `addProject`'s two writes (or merge them into one mutation) to close the lost-update exposure (entity-write finding) and the spurious-409 race (`addProject` finding).
7. **Add lightweight render/interaction tests for the top interactive pages** (add a DOM test runner + `.test.tsx` smoke/mount tests) and convert the `readFileSync`+`toContain` "component" tests to behavioral assertions — addresses both test-quality findings.
8. **Sweep the build-hygiene cruft** (cheap, batchable): delete the empty `project_components/` dir, remove the stray `package-lock.json` (already mid-removal) and the name-less root `package.json` stub, retire/relocate `projects_pages/`, and de-duplicate the generated `public/scrolls-*` trees.
9. **Resolve the JVM-on-Bun compose block and the schema split-brain** as part of the backend cutover: align the `backend` compose service with the real Micronaut runtime (or document it as non-functional), and move the `project_management` Drizzle schema/client out of the frontend tree once the backend owns the data.
10. **Defer the staging-gated verification items** (live RBAC/tenancy isolation test, live-backend integration harness, DB SSL `require` enforcement) to when staging infra is available; track `add telemetry on version coercion` as a small follow-up. The 16 environmental test failures need no code change — they resolve on a correct workspace install.

---

_Method note: candidate findings were produced by 6 parallel dimension reviewers (one re-verifying the 9 prior findings from `APP_SHELL_DRIFT_REPORT.md` + `PROJECT_MANAGEMENT_LAUNCH_RUNBOOK.md`, five fresh). Each candidate was then judged by two adversarial lenses (one confirming against the code, one challenging severity inflation); the confirmed severity is the conservative (lower-median) of the two votes, and a finding is kept only if ≥1 lens confirms it real and not a majority call it NOT_A_FINDING. Supersedes the project-management severity rows in `APP_SHELL_DRIFT_REPORT.md`._
