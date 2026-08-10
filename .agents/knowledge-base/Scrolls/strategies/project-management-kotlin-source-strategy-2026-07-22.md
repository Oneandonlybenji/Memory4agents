# Project Management Kotlin Source Strategy — 2026-07-22

Operating plan for generating the missing Kotlin files in the projects domain and steering the eventual backend cutover. Facts and full gap lists: `.agents/reports/app-project-management/kotlin-generation-gap-report-2026-07-22.md`. Execution tracking: `.agents/Scrolls/checklists/project-management-kotlin-generation-checklist-2026-07-22.md`.

## Ground truth (verified 2026-07-22)

- Kotlin mains: `services/project-management/project-mangement-service/projects/**` — 71 files, package `chat.gateway.projects`, compiled into chat-gateway via `kotlin.srcDirs` (`services/chat/chat-gateway/build.gradle.kts:225-233`).
- Kotlin tests: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/**` — 29 files; only `main` srcDirs are wired, so tests cannot live in the service folder today.
- Route parity is **complete**: every `/backend/projects/*` family the app calls has a Kotlin controller. The gap is tests + cutover wiring, not endpoints.

## Lanes, in priority order

### Lane 1 — Generate Tier-1 tests (27 behavior classes) — the actual "files to generate"

Author `<Name>Test.kt` peers in the gateway test tree, following the style of existing peers (`ProjectsAccessPolicyTest.kt`, `ProjectsCollaborationControllerTest.kt`, `ProjectsNotificationServiceTest.kt`). Order by risk:

1. **Membership/RBAC** (`ProjectMembershipController/Repository/ProjectMembership`, `ProjectsRbacController`) — auth-gating logic on the active branch `feature/chat-projects-membership-gate`; test tenancy scoping and deny-by-default.
2. **Entity-write adjacency** (`ProjectsCollaborationService/Repository/Redaction/Observability`, `ProjectsSlaClockRepository`) — mutating + redaction paths.
3. **Workflows** (`ProjectWorkflowController/Service`, `ProjectTaskMutator`, `ProjectWorkflowTestRunExecutor`) — the 10 existing workflow tests show the harness pattern; extend it.
4. **Read surfaces** (`ProjectsSearchController/Service`, `ProjectsReportsController/Repository`, `ProjectsHiringController/Repository`, `AgentRunController/Repository`, `ProjectsStateController/Service`, `ScrollsApprovalService`, `ProjectsRealtime`, `FigmaCommentsClient`, `ProjectsGitHubController`).

Tier-2 model files get tests only where they carry logic (custom serialization/validation); plain data classes are exempt by repo convention.

Verify per batch: `cd services/chat/chat-gateway && ./gradlew test --tests 'chat.gateway.projects.*'` (respect the gradle project-cache-dir workaround if the cold-cache flake appears; jar-backend rebuild is ~16 min cold — batch test runs, don't rebuild per file).

### Lane 2 — Retire the 8 parked `route.next.ts` files

Confirm each Kotlin equivalent handles the parked route's payload shape, then delete the parked file. Figma comments → `ProjectsCollaborationController` `/integrations/figma/*`; airtable → `AirtableProjectsFrontendController` (chat-gateway). Design-system routes: hand to design-system steward — not projects-owned.

### Lane 3 — Cutover pre-work (decide before generating anything)

- Tests co-location: either add a `test` srcDirs entry mirroring the main wiring, or record an ADR that tests stay gateway-owned until the service gets its own Gradle build.
- Migrations: `services/project-management/db/` is an empty placeholder; the 23 live Flyway files are gateway-owned. Moving them is a runtime/data-flow decision → ADR required.
- Do **not** rename `project-mangement-service` (typo is load-bearing: `build.gradle.kts:230`, Kotlin index, ~51 files — worklist in `.agents/Scrolls/architecture/adrs/adr-2026-07-22-project-mangement-service-directory-rename.md`). Note: `module-catalog.yml` does not reference the typo'd path. If ever fixed, it's one coordinated change per that ADR's worklist.

## Standing rules

- After adding/removing any `.kt` file: `python3 scripts/gen-kotlin-index.py` (regenerates `.agents/knowledge-base/KOTLIN_SOURCE_INDEX.md`; never hand-edit it).
- New endpoints follow the existing quad convention: `<Feature>Controller/Models/Repository[/Service].kt` under `projects/`, `@Controller("/backend/projects/<family>")`.
- Boundaries: app never imports `services/**`; all app↔backend traffic goes through `/backend/projects/*` route contracts (`projects-backend/README.md` boundary doc).
