# CRM And Project Management Data Setup Hardening Checklist

Status: in progress - source contracts, client guards, CRM collection/document/automation provenance metadata, shared static gate, Projects drift/backfill proof, Projects data-health surface, native CRM-ref round-trip DB proof, and `personal_airtable.tasks` operator-only import guard implemented; live runtime, Projects native-write cutover cleanup, and focused backend Gradle proof remain open.
Created: 2026-07-25
Owner lanes: CRM (`crm-team`), Project Management (`operations-team`), backend/runtime proof (`platform-backend`, `messaging-team`)

## Scope

Harden the CRM and Project Management data setup so production surfaces read from one explicit backend source, reject seed/mock sources where live data is required, and have a repeatable authenticated proof gate.

This checklist covers three workstreams:

1. CRM source contract and single bootstrap payload.
2. Project Management native cutover and bridge retirement.
3. Shared CRM/Projects data-readiness gate and provenance visibility.

## Source Baseline

- CRM runtime owner: `services/chat/chat-gateway`, with CRM domain code under `services/crm/crm-service` and SQL authority under `services/chat/chat-gateway/src/main/resources/db/migration/crm`.
- CRM frontend data entry: `apps/crm-app/src/features/crm-core/api.ts`.
- CRM root API contract: `apps/app-shell-app/contracts/crm/src/api-contract.ts`.
- CRM backend controller/read service: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendController.kt` and `CrmFrontendReadService.kt`.
- CRM Postgres repository: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmFrontendRepository.kt`.
- Projects runtime owner: `apps/project-management-app`, with compatibility backend routes still served through `services/chat/chat-gateway`.
- Projects frontend data entry: `apps/project-management-app/src/features/projects/api.ts`, `apps/project-management-app/src/features/projects-state/api.ts`, and `apps/project-management-app/src/app/store/ProjectContext.tsx`.
- Projects API contract: `apps/app-shell-app/contracts/projects/src/api-contract.ts`.
- Projects state/native services: `services/project-management/project-mangement-service/projects/ProjectsStateService.kt`, `ProjectsNativeRepository.kt`, and `ProjectsStateRepository.kt`.
- Projects bootstrap compatibility source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PersonalAirtableProjectsRepository.kt`.

## Acceptance Bar

- Production CRM and Projects reads fail closed when backend source is missing, stale, seed-backed, or mock-backed.
- CRM no longer needs a frontend patch step that loads `/backend/crm` and separately replaces contacts from `/backend/crm/contacts`.
- Projects native `project_management_*` tables are the normal read/write path; `projects_state` and `personal_airtable.tasks` are documented rollback/import lanes only.
- The proof gate uses authenticated backend/API evidence, not page HTML alone.
- Runtime evidence records source, row counts, workspace/org scope, and write-smoke results without exposing secrets.

## Workstream 1 - CRM Source Contract And Single Bootstrap

- [x] Add a CRM production source constant and endpoint source map alongside `CRM_API_ENDPOINTS`, mirroring the Projects `PROJECTS_API_REQUIRED_SOURCES` pattern.
- [x] Define the accepted CRM production source names for `/backend/crm`, `/backend/crm/contacts`, `/backend/crm/deals`, `/backend/crm/pipeline/board`, `/backend/crm/documents`, and `/backend/crm/automations`.
- [x] Add frontend validation so production CRM queries reject Airtable-cache, embedded snapshot, lab seed, offline mock, or unknown source payloads.
- [x] Replace the current client-side root-payload-plus-contacts patch in `apps/crm-app/src/features/crm-core/api.ts` with one explicit backend bootstrap contract or make `/backend/crm` return authoritative Postgres contacts directly.
- [x] Preserve paginated `/backend/crm/contacts` as the list/detail lane for contact-heavy pages, but stop using it to repair the root bootstrap payload.
- [x] Add backend response metadata for CRM collection provenance: source, generatedAt/updatedAt, organizationId/workspaceId presence, and per-collection row counts.
- [x] Add focused frontend tests for rejected CRM source values and accepted Postgres CRM source values.
- [x] Add backend tests proving `/backend/crm` and `/backend/crm/contacts` resolve contacts from `PostgresCrmFrontendRepository`.
- [ ] Run CRM focused verification: `apps/crm-app/src/features/crm-core/api.test.ts` plus the smallest backend CRM read-service/repository tests.
- [ ] Prove authenticated runtime: `/backend/session/check`, `/backend/crm`, `/backend/crm/contacts`, and one write-smoke path return expected status and source metadata.

## Workstream 2 - Project Management Native Cutover

- [x] Inventory every live read path that still depends on `projects_state`, `personal_airtable.tasks`, directory seed data, or CRM-derived fallback data.
- [x] Document which paths are rollback/import only and which paths are still production-critical.
- [x] Add or update tests proving `/backend/projects`, `/backend/projects/tasks`, and `/backend/projects/state` require `source="postgres-projects"` in production.
- [ ] Move any remaining normal read/write behavior off the `projects_state` JSON bridge and onto `project_management_*` normalized tables.
- [x] Keep `projects_state` as a rollback bridge with a clear exit condition, version validation, and conflict handling.
- [x] Keep `personal_airtable.tasks` as an explicit import/bootstrap source only; require an operator action before it can clear native rows and re-bootstrap.
- [x] Add a drift report comparing `projects_state` payload rows to native `project_management_projects`, `project_management_tasks`, custom fields, sprints, saved views, attachments, and time entries.
- [x] Add data migration/backfill proof for one existing workspace where native rows already exist.
- [x] Prove CRM refs on projects/tasks survive native round trips without depending on CRM snapshot fallback.
- [ ] Run Projects focused verification: Projects contract tests, Projects frontend API/state tests, and native repository/state-service tests.
- [ ] Prove authenticated runtime: `/backend/session/check`, `/backend/projects`, `/backend/projects/tasks`, `/backend/projects/state`, and one safe state/write smoke return `source="postgres-projects"`.

## Workstream 3 - Shared Data-Readiness Gate And Provenance Visibility

- [x] Create a repo-owned CRM/Projects data-readiness script that authenticates or accepts a redacted existing session cookie.
- [x] Check backend health and `/backend/session/check` before any app-specific data probes.
- [x] Probe CRM endpoints: `/backend/crm`, `/backend/crm/contacts`, `/backend/crm/deals`, `/backend/crm/pipeline/board`, and `/backend/crm/documents`.
- [x] Probe Projects endpoints: `/backend/projects`, `/backend/projects/tasks`, `/backend/projects/state`, and any promoted Projects extension endpoints that require `postgres-projects`.
- [x] Query non-secret row counts for decisive tables: `crm_contacts`, `crm_companies`, `crm_deals`, `crm_deal_stage_history`, `crm_sources`, `project_management_projects`, `project_management_tasks`, `project_management_time_entries`, and `projects_state`.
- [x] Record workspace/org scope for each proof run without printing session tokens or credentials.
- [x] Fail the gate when CRM or Projects returns seed/mock/offline sources in production mode.
- [x] Fail the gate when page HTML is reachable but authenticated backend/API proof is missing.
- [x] Emit a JSON proof artifact under `.agents/reports/evidence-and-runs/` with endpoint statuses, source values, row counts, and write-smoke results.
- [x] Add a small data-health UI/admin surface showing active source, row counts, last updated time, scope, and any fallback/import bridge in use.
- [x] Document the gate in the nearest CRM/Projects operational runbooks.
- [x] Add the gate to the relevant launch/readiness checklist so future CRM/Projects data claims use the same proof lane.

## Implementation Evidence - 2026-07-25

- CRM contract/source map: `apps/app-shell-app/contracts/crm/src/api-contract.ts` now declares `CRM_PRODUCTION_SOURCES`, `CRM_TRANSITION_FALLBACK_SOURCES`, `CRM_API_REQUIRED_SOURCES`, and `isCrmProductionSource`.
- CRM frontend guard: `apps/crm-app/src/features/crm-core/api.ts` now validates the normalized root payload source in production and no longer patches `/backend/crm` with a parallel `/backend/crm/contacts` bootstrap fetch.
- CRM list lane preserved: `fetchPostgresCrmContacts()` remains as the paginated contacts utility and still uses `/backend/crm/contacts`.
- CRM backend provenance: `FrontendPipelineBoard` includes `source`, and `FrontendAutomationCollection` includes `source` plus `snapshotVersion`.
- Projects provenance surface: `apps/project-management-app/src/app/project_mangement_components/ProjectsDataPage.tsx` now renders a Data Health panel with active source, row count, updated timestamp, workspace/org/user scope, and rollback/import bridge labels.
- Projects scope propagation: `apps/project-management-app/src/app/store/ProjectContext.tsx` now exposes backend `workspaceId` and `organizationId` from Projects overview/tasks payloads so source proof is tied to the runtime scope.
- Projects health model: `apps/project-management-app/src/app/logic/projectsData.ts` now exports `buildProjectsDataHealth()` and inventories `projects_state` plus `personal_airtable.tasks` as bridge labels instead of production read paths.
- Projects bridge inventory: `quality:crm-projects-data -- --skip-runtime --skip-row-counts --no-output --json` reports three allowed `projects_state` references: the data-health bridge label, the `projectsData.ts` SQL-source inventory row, and the `schema.ts` replacement comment; no `localStorage`/`sessionStorage` references are present in the scanned production read paths.
- Projects drift report: `apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.mjs` now emits `projectsDrift` comparisons for projects, tasks, custom fields, sprints, saved views, attachments, and time entries by comparing service-native `public.project_management_*` tables to `projects_state.state_json` array counts when database proof is available.
- Database proof runner: `check-crm-projects-data-readiness.mjs` now supports `--database-runner docker-compose`, using `docker compose -f launch/compose.yaml exec -T postgres psql ...`, so local DB row-count/drift proof no longer depends on host `psql`.
- Projects rollback bridge: `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md` now documents the `projects_state` exit condition, version guard, conflict guard, drift-gate requirement, and operator-only native-row clearing/rebootstrap rule.
- Projects rollback source guard: `check-crm-projects-data-readiness.test.mjs` now asserts the runbook keeps the bridge rollback-only and that `ProjectsStateService.kt`/`ProjectsStateValidation.kt` keep native-backfill, conflict, `expectedUpdatedAt`, and current-version guards in place.
- Projects import bootstrap guard: `apps/project-management-app/scripts/sync-airtable-to-projects.mjs` now keeps native `project_management_*` / `projects_state` clearing disabled by default and requires `--reset-native-after-import --confirm-reset-native=RESET_NATIVE_PROJECTS_STATE` before a non-dry-run import can force re-bootstrap.
- Projects import runbooks: `apps/project-management-app/scripts/README.md`, `apps/project-management-app/scripts/sync-airtable-to-projects.md`, and `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md` now document `personal_airtable.tasks` as an operator-only import/bootstrap lane, not a normal production read source.
- Projects import static guard: `check-crm-projects-data-readiness.mjs` now inventories `personal_airtable.tasks` references in production Projects read paths and only allows data-health bridge labels / SQL-source inventory rows.
- Projects CRM-ref round-trip test fixture: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsNativeRepositoryTest.kt` now writes project/task CRM company/contact refs into native JSON columns and rehydrates non-empty refs from native rows; focused Gradle execution remains blocked by the local backend Gradle/Kotlin environment before the test class can run.
- CRM collection provenance headers: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendResourceController.kt` now wraps contacts, companies, niches, properties, locations, sources, offers, deals, units, and channels with non-breaking `X-CRM-*` response headers for source, generated/updated timestamps, collection id, org/workspace scope, and row counts.
- CRM collection provenance static guard: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendResourceControllerTest.kt` now asserts raw collection read endpoints use the shared provenance response helper and that the helper emits the required `X-CRM-*` headers.
- CRM runtime probe provenance: `check-crm-projects-data-readiness.mjs` now parses `X-CRM-*` response headers, records them in runtime probe output, and requires header provenance for raw CRM contacts/deals array endpoints.
- CRM documents provenance: `services/legal/legal-service/documents/CrmDocumentsController.kt` owns `/backend/crm/documents`, and `CrmDocumentsListResponse` now returns `source="postgres-crm-live"`, `generatedAt`, `updatedAt`, `organizationId`, `workspaceId`, `workspacePresent`, `rowCount`, and `documents`.
- CRM automations provenance: `FrontendAutomationCollection` now carries `generatedAt`, `updatedAt`, `organizationId`, `workspaceId`, `workspacePresent`, and `rowCount` alongside `source` and `snapshotVersion`.
- CRM documents runtime probe provenance: `check-crm-projects-data-readiness.mjs` now requires `/backend/crm/documents` to include source, generated/updated timestamps, org scope, workspace-present status, and row count metadata.
- Projects native CRM-ref proof: a rollbacked Docker Postgres transaction inserted native `project_management_projects` and `project_management_tasks` rows with CRM company/contact refs, read the refs back from native JSON columns, verified `projects_state_rows=0`, then rolled back and confirmed no `codex-crm-ref-*` rows remained.
- Shared gate: `apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.mjs` is exposed as `bun run quality:crm-projects-data`.

## Verification Evidence - 2026-07-25

- PASS: `bun test apps/app-shell-app/contracts/crm/src/index.test.ts` - 6 tests passed after CRM contract source-map changes.
- PASS: `bun test apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.test.mjs` - 8 tests passed after runtime, row-count error-path, bridge-inventory, Projects drift-report, database-runner command checks, and rollback bridge source guards.
- PASS: `bun run quality:crm-projects-data -- --skip-runtime --skip-row-counts --no-output --json` - static Projects bridge inventory passed.
- PASS: `bun test apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.test.mjs` - 9 tests passed after adding the `personal_airtable.tasks` operator-only import/bootstrap guard and source assertions.
- PASS: `bun test apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.test.mjs` - 9 tests passed after adding CRM raw-array provenance header parsing/validation.
- PASS: `bun test apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.test.mjs` - 11 tests passed after adding CRM documents/automations provenance metadata assertions and documents metadata runtime-evaluation coverage.
- PASS: `bun run quality:crm-projects-data -- --skip-runtime --skip-row-counts --no-output --json` - static inventory passed with two allowed `personal_airtable.tasks` references and zero unexpected import-bridge references in production Projects read paths.
- PASS: `bun run quality:crm-projects-data -- --skip-runtime --skip-row-counts --no-output --json` - static inventory still passes after making runtime CRM contacts/deals require provenance headers.
- PASS: `bun run quality:crm-projects-data -- --skip-runtime --skip-row-counts --no-output --json` - static inventory still passes after requiring CRM documents source/scope/freshness/count metadata in runtime evaluation.
- PASS: `node apps/project-management-app/scripts/sync-airtable-to-projects.mjs --help` - help output shows native reset disabled by default and documents `--reset-native-after-import --confirm-reset-native=RESET_NATIVE_PROJECTS_STATE`.
- PASS: `bun run quality:crm-projects-data -- --skip-runtime --database-runner docker-compose --no-output --json` - Docker Compose DB proof passed with required CRM rows (`crm_contacts=7391`, `crm_companies=33808`), required Projects native rows (`project_management_projects=57`, `project_management_tasks=2452`), `projects_state=2`, and `projectsDrift.driftCount=0`.
- PASS: `bun run quality:crm-projects-data -- --skip-runtime --database-runner docker-compose --no-output --json` - Docker Compose DB proof still passes after CRM documents/automations provenance changes, with required CRM rows (`crm_contacts=7391`, `crm_companies=33808`), `crm_documents=2`, required Projects native rows (`project_management_projects=57`, `project_management_tasks=2452`), `projects_state=2`, and `projectsDrift.driftCount=0`.
- PASS: `docker compose -f launch/compose.yaml exec -T postgres psql -U postgres -d wa_aas -Atqc "<scoped bridge/native count query>"` - workspace backfill proof returned `39|39` projects and `1952|1952` tasks for workspace `f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`, plus `18|18` projects and `500|500` tasks for workspace `63d222c8-ca37-423b-8c05-f1d22c6d4d41`.
- PASS: `bun test apps/project-management-app/src/app/logic/projectsData.test.ts apps/project-management-app/src/app/projects-snapshot-attachment.test.ts` - 9 tests passed after Projects data-health signal and page/context attachment changes.
- PASS: `git diff --check -- services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsNativeRepositoryTest.kt .agents/knowledge-base/Scrolls/checklists/crm-projects-data-setup-hardening-checklist-2026-07-25.md apps/project-management-app/src/app/logic/projectsData.ts apps/project-management-app/src/app/project_mangement_components/ProjectsDataPage.tsx apps/project-management-app/src/app/store/ProjectContext.tsx apps/project-management-app/src/app/logic/projectsData.test.ts apps/project-management-app/src/app/projects-snapshot-attachment.test.ts apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.mjs apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.test.mjs apps/app-shell-app/platform-ops/scripts/quality/README.md apps/project-management-app/PM_ROLLBACK_RUNBOOK.md` - no whitespace errors.
- PASS: `git diff --check -- .agents/knowledge-base/Scrolls/checklists/crm-projects-data-setup-hardening-checklist-2026-07-25.md apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.mjs apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.test.mjs apps/project-management-app/scripts/sync-airtable-to-projects.mjs apps/project-management-app/scripts/README.md apps/project-management-app/scripts/sync-airtable-to-projects.md apps/project-management-app/PM_ROLLBACK_RUNBOOK.md services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsNativeRepositoryTest.kt` - no whitespace errors after the `personal_airtable.tasks` operator guard pass.
- PASS: `git diff --check -- services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendResourceController.kt services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendResourceControllerTest.kt apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.mjs apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.test.mjs` - no whitespace errors after CRM provenance header wiring.
- PASS: `rg -n "[ \t]+$" .agents/knowledge-base/Scrolls/checklists/crm-projects-data-setup-hardening-checklist-2026-07-25.md apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.mjs apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.test.mjs apps/app-shell-app/platform-ops/scripts/quality/README.md services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendResourceController.kt services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendResourceControllerTest.kt` - no trailing whitespace found, including untracked checklist/gate files not covered by `git diff --check`.
- PASS: `rg -n "[ \t]+$" .agents/knowledge-base/Scrolls/checklists/crm-projects-data-setup-hardening-checklist-2026-07-25.md apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.mjs apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.test.mjs apps/app-shell-app/platform-ops/scripts/quality/README.md apps/crm-app/src/features/crm-documents/api.ts services/legal/legal-service/documents/CrmDocumentsModels.kt services/legal/legal-service/documents/CrmDocumentsService.kt services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableFrontendModels.kt services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendController.kt services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendResourceController.kt services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendControllerAutomationTest.kt services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendResourceControllerTest.kt` - no trailing whitespace found after CRM documents/automations provenance and runtime-blocker updates.
- PASS: `git diff --check -- apps/app-shell-app/platform-ops/scripts/quality/README.md apps/crm-app/src/features/crm-documents/api.ts services/legal/legal-service/documents/CrmDocumentsModels.kt services/legal/legal-service/documents/CrmDocumentsService.kt services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableFrontendModels.kt services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendController.kt services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendResourceController.kt services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendControllerAutomationTest.kt services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendResourceControllerTest.kt` - no whitespace errors in tracked touched files after CRM documents/automations provenance changes.
- PASS: `docker compose -f launch/compose.yaml exec -T postgres psql -U postgres -d wa_aas -Atqc "<rollbacked native CRM-ref round-trip transaction>"` - returned `project_company=crm-company-roundtrip`, `project_contact=crm-contact-roundtrip`, `task_company=crm-company-roundtrip-task`, `task_contact=crm-contact-roundtrip-task`, and `projects_state_rows=0`.
- PASS: `docker compose -f launch/compose.yaml exec -T postgres psql -U postgres -d wa_aas -Atqc "SELECT (SELECT count(*) FROM project_management_projects WHERE id LIKE 'codex-crm-ref-project-%') || '|' || (SELECT count(*) FROM project_management_tasks WHERE id LIKE 'codex-crm-ref-task-%');"` - returned `0|0`, confirming the rollbacked proof left no native temp rows behind.
- BLOCKED: `bun run quality:crm-projects-data -- --skip-row-counts --no-output --json` still fails `backend-health` for `http://127.0.0.1:8080` with `Was there a typo in the url or port?`; authenticated CRM/Projects runtime proof rows remain open until a backend is bound or a reachable `--backend-url` is supplied.
- BLOCKED: unsandboxed direct App Shell proxy probes against `http://127.0.0.1:3000` returned `500` for `/backend/session/check`, `500` for `/backend/projects`, and timed out for `/backend/crm`; response headers rewrote to `http://backend:8080`, confirming the App Shell proxy cannot satisfy backend runtime proof while backend is unavailable.
- BLOCKED: `bun run quality:crm-projects-data -- --backend-url http://127.0.0.1:3000 --skip-row-counts --no-output --json` failed with `backend-health` HTTP `500` and `auth-login` HTTP `500`; static inventory still passed.
- BLOCKED: `docker compose -f launch/compose.yaml up -d --build backend postgres hot-redis redpanda minio` rebuilt `wa-aas-backend-dev:latest` and started `wa-aas-backend` from the current checkout mount, but backend health stayed `starting`, then `unhealthy`; `curl http://127.0.0.1:8080/backend/session/check` reset the connection while Gradle was still compiling.
- BLOCKED: backend logs show Gradle startup failed at `:compileKotlin` on unrelated Creative compile errors in `services/creative/creative-service/creative/CreativeFrontendRepository.kt`: unresolved `DEFAULT_PIXEL_ID` at line `79` and a second companion object at line `1127`; final `docker compose -f launch/compose.yaml ps` has no `backend` service running.
- BLOCKED: `bun test apps/crm-app/src/features/crm-core/api.test.ts` and Projects API/state tests cannot resolve `@tanstack/react-query` because this checkout has no installed `node_modules/@tanstack/react-query`.
- BLOCKED: `bun run quality:crm-projects-data -- --skip-row-counts --no-output --json` returns a failed `backend-health` probe for `http://127.0.0.1:8080`; retry when the backend service is bound or pass a reachable `--backend-url`.
- BLOCKED: focused Projects Gradle command `./gradlew test --tests chat.gateway.projects.ProjectsNativeRepositoryTest --console=plain` from `services/chat/chat-gateway` failed before the test class at `:app-shell:compileKotlin` because Gradle could not delete generated classes under `services/App-Shell/app-shell/build/classes/kotlin/main`.
- BLOCKED: retry after `./gradlew --stop` with `./gradlew test --tests chat.gateway.projects.ProjectsNativeRepositoryTest --console=plain --max-workers=1` reached chat-gateway `:kspKotlin` but failed after 22m 41s with `java.lang.OutOfMemoryError: Java heap space`.
- BLOCKED: heap retry using the unqualified `test` task avoided the KSP heap failure but pulled unrelated service tasks and failed at `:game-service:compileKotlin` on pre-existing unresolved `chat.gateway.access/auth/http` references; use a qualified `:test` lane for future retries.
- BLOCKED: qualified retry `./gradlew :test --tests chat.gateway.projects.ProjectsNativeRepositoryTest --console=plain --max-workers=1 "-Dorg.gradle.jvmargs=-Xmx4096m -XX:MaxMetaspaceSize=1024m -Dfile.encoding=UTF-8"` got through cached service dependencies and into chat-gateway `:kspKotlin`, but stayed silent in target-module KSP for an extended window after a Kotlin daemon classpath-snapshot `FileNotFoundException` fallback; it was interrupted rather than claimed green.
- BLOCKED: focused Gradle command `./gradlew test --tests chat.gateway.integrations.airtable.frontend.CrmFrontendReadServiceTest --tests chat.gateway.integrations.airtable.frontend.AirtableCrmFrontendControllerAutomationTest` was stopped after a long silent compile phase; rerun when backend Gradle test startup is acceptable.
- BLOCKED: bounded focused Gradle retry `timeout 180 ./gradlew :test --tests chat.gateway.integrations.airtable.frontend.AirtableCrmFrontendResourceControllerTest --console=plain --max-workers=1 '-Dorg.gradle.jvmargs=-Xmx4096m -XX:MaxMetaspaceSize=1024m -Dfile.encoding=UTF-8'` required an unsandboxed run to get past Gradle wildcard-IP startup, progressed through dependent service compilation, then timed out at chat-gateway `:kspKotlin` with exit `124`; `./gradlew --stop` then stopped 2 daemons.

## Out Of Scope

- Public production credential rotation or secret inspection.
- Bulk data import from external providers unless explicitly requested as a separate task.
- UI redesign beyond minimal data-health/provenance visibility.
- Broad repo build cleanup unrelated to CRM/Projects data source truth.

## Verification Notes

- Treat source checks, backend/API checks, browser hydration checks, and public-host checks as separate evidence lanes.
- A green `/crm` or `/projects` page response does not prove real backend data.
- Unauthenticated `401` responses are only useful as auth-boundary evidence, not data-readiness evidence.
- Keep any blocked runtime proof rows open with the exact blocker, command, host, route, and retry condition.
