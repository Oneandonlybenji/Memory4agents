# Project Management — Kotlin Generation Gap Report — 2026-07-22

Scope: `apps/project-management-app` (Next.js surface) + `services/project-management/project-mangement-service` (Kotlin domain). Question answered: **which Kotlin files still need to be generated/authored**, and what structural gaps block a clean backend cutover.

## How the Kotlin backend is actually wired

- All 71 main-source `.kt` files live under `services/project-management/project-mangement-service/projects/**` (plus `projects/github/`, `projects/workflows/`), package **`chat.gateway.projects`**.
- They are **not a standalone Gradle project**. They compile into the chat gateway via `kotlin.srcDirs` at `services/chat/chat-gateway/build.gradle.kts:225-233` (same pattern as `crm/crm-service`, `creative/creative-service`, `legal/legal-service/documents`, `product/product-service/orders`, `experience/experience-service`).
- Tests (29 files) live in the gateway tree: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/**` — the service folder itself contains **zero tests** because only `main` srcDirs are wired.
- Flyway migrations live in the gateway too: `services/chat/chat-gateway/src/main/resources/db/migration/project-management/` (23 files). `services/project-management/db/` is an empty `.gitkeep` placeholder.
- Schema mirrors: `apps/project-management-app/db/postgres-schema/` (12 files, 44 tables in the combined pack) and `libraries/artifacts/schema-packs/projects/postgres-transition/` (12 files).

## Route-surface parity: frontend vs Kotlin controllers — NO missing endpoints

Every `/backend/projects/*` family the app calls has a Kotlin controller:

| Frontend call family | Kotlin handler |
| --- | --- |
| `/backend/projects/tasks|sprints|time-entries|saved-views|attachments|task-templates` | `ProjectsEntityWriteController.kt` (`@Controller("/backend/projects")`) |
| `/backend/projects/collaboration/**` (whiteboards, mind-maps, approvals, slas, figma/jira/slack integrations) | `ProjectsCollaborationController.kt` |
| `/backend/projects/state` | `ProjectsStateController.kt` |
| `/backend/projects/search` | `ProjectsSearchController.kt` |
| `/backend/projects/summary` | `ProjectsSummaryController.kt` |
| `/backend/projects/workflows/**` | `workflows/ProjectWorkflowController.kt` |
| `/backend/projects/scrolls`, `/scrolls-approvals` | `ScrollsDocsController.kt`, `ScrollsApprovalController.kt` |
| `/backend/projects/membership/**` | `ProjectMembershipController.kt` (current branch `feature/chat-projects-membership-gate`) |
| `/backend/team/overview` | app-shell `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/team/TeamController.kt` (App-Shell-owned, not a projects gap) |

## Gap 1 — Kotlin test files that need to be generated (45 of 71 mains untested)

Matching convention: `<Name>Test.kt` in `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/`.

**Tier 1 — behavior classes with no test (27 files, generate these):**
controllers: `AgentRunController`, `ProjectMembershipController`, `ProjectsHiringController`, `ProjectsRbacController`, `ProjectsReportsController`, `ProjectsSearchController`, `github/ProjectsGitHubController`, `workflows/ProjectWorkflowController`, `ProjectsStateController`;
services/logic: `ProjectsCollaborationService`, `ProjectsCollaborationObservability`, `ProjectsCollaborationRedaction`, `ProjectsSearchService`, `ProjectsStateService`, `ScrollsApprovalService`, `ProjectsRealtime`, `ProjectMembership`, `FigmaCommentsClient`, `workflows/ProjectTaskMutator`, `workflows/ProjectWorkflowService`, `workflows/ProjectWorkflowTestRunExecutor`;
repositories: `AgentRunRepository`, `ProjectMembershipRepository`, `ProjectsCollaborationRepository`, `ProjectsHiringRepository`, `ProjectsReportsRepository`, `ProjectsSlaClockRepository`.

Near-miss (partially covered, verify): `ProjectsSummaryController` → covered by `ProjectsSummaryTest.kt`; `ProjectsGitHubIntegration` → `ProjectsGitHubIntegrationTest.kt`.

**Tier 2 — models-only files with no test (17 files, low priority — pure data classes):**
`AgentRunModels`, `ProjectMembershipModels`, `ProjectNotificationModels`, `ProjectsApprovalReviewerModels`, `ProjectsCollaborationCrudModels`, `ProjectsCollaborationModels`, `ProjectsEntityWriteModels`, `ProjectsHiringModels`, `ProjectsNativeModels`, `ProjectsRbacModels`, `ProjectsReportsModels`, `ProjectsSearchModels`, `ProjectsSlaClockModels`, `ProjectsStateModels`, `ScrollsApprovalModels`, `ScrollsDocsModels`, `workflows/ProjectWorkflowModels`.

Highest-risk untested surfaces: **membership** (auth gate, active branch), **rbac**, **entity-write repositories touched by collaboration**, **workflow controller/service** (mutating runs).

## Gap 2 — structural cutover items (not new endpoints, but files/wiring to generate later)

1. **No test srcDir wiring** for the service folder — a true service split would need tests co-located (`services/project-management/project-mangement-service/.../*Test.kt`) plus a `test` srcDirs entry, or acceptance that tests stay gateway-owned.
2. **Migrations gateway-owned** — 23 Flyway files under chat-gateway resources; `services/project-management/db/` is empty. Cutover needs a documented owner decision before generating anything there.
3. **8 parked Next routes** (`route.next.ts`) under `apps/project-management-app/src/app/api/` (airtable tables/rows, figma comments ×3, design-system ×2, scrolls): Kotlin equivalents already exist for figma comments (`ProjectsCollaborationController` `/integrations/figma/comments*`) and airtable (`services/chat/chat-gateway/.../integrations/airtable/frontend/AirtableProjectsFrontendController.kt`). Verify equivalence, then delete the parked files. Design-system routes are not projects-owned — route to design-system steward.
4. **Directory-name typo** `project-mangement-service` is load-bearing (referenced by `build.gradle.kts:230`, the Kotlin index, and ~51 files total — itemized in `adr-2026-07-22-project-mangement-service-directory-rename.md`). Correction 2026-07-22: `module-catalog.yml` does NOT reference the typo'd path (earlier revision of this report claimed it did). Renaming is a coordinated change; do not drive-by fix.

## Index status

`.agents/knowledge-base/KOTLIN_SOURCE_INDEX.md` regenerated 2026-07-22 via `python3 scripts/gen-kotlin-index.py` — 1463 files / 12 modules; `project-management/project-mangement-service` = 71 files, consistent with the filesystem.

## Companion docs

- Strategy: `.agents/knowledge-base/Scrolls/strategies/project-management-kotlin-source-strategy-2026-07-22.md`
- Checklist (active lane): `.agents/Scrolls/checklists/project-management-kotlin-generation-checklist-2026-07-22.md`
- Related completed lane: `.agents/Scrolls/checklists/backend-hydration-port-project-management-app-2026-07-21.md` (page hydration — all 18 pages retired/native; distinct from this Kotlin lane).
