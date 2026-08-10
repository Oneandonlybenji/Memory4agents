# Project Management Launch Stabilization Strategy

Last updated: 2026-07-02

Execution checklist: [PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md](../checklists/PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md)

## Objective

Take the Project Management app (`apps/project-management-app`, shell route `/projects`, port 3003) from "feature-mostly-built but not launchable" to launch-ready, within an explicitly bounded scope:

- In scope: stabilize the half-finished backend relocation, repair broken gates/tests/migrations, sync the route contract, close the UI/UX P0 checklist, run the launch proofs, fix stale docs, and hand off credential-gated items.
- Out of scope (product decisions, 2026-07-01): the workflow builder (`PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md`, 102 items, 0 started), renaming the misspelled `services/project-management/project-mangement-service/` folder, and executing any credential-gated item.

## Situation Assessment (verified 2026-07-01)

What is already done and should not be re-planned:

- Market-parity features (custom fields, sprints, attachments, templates/recurring) — ~200/217 items done in `PROJECT_MANAGEMENT_FEATURE_COMPLETION_CHECKLIST_2026-06-18.md`.
- Collaboration expansion (whiteboards, mind-maps, proofing, integrations) — ~175/190 done in `PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md`.
- Dashboard redesign and admin design-system duplication checklists — fully complete.
- Production data posture is fail-closed: `/backend/projects*` requires `source: postgres-projects`; lab/seed only via `?lab=true&seed=true` in dev.

What blocks launch (root causes, not symptoms):

1. **Backend relocation was uncommitted.** Kotlin moved from `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/**` to `services/project-management/project-mangement-service/projects/**` (packages intentionally stay `chat.gateway.projects.*`; compiled via `kotlin.srcDirs` in `services/chat/chat-gateway/build.gradle.kts`). Flyway migrations did NOT move — they were re-foldered into domain subdirs under `services/chat/chat-gateway/src/main/resources/db/migration/`. Committed 2026-07-02 as `4695a377` (712 files) with backup branch `backup/pm-backend-relocation`.
2. **Gates were broken by the relocation:** `apps/app-shell-app/platform-ops/scripts/quality/check-projects-launch-readiness.mjs:14` points at the dead `apps/project-management/src/app`; 14 test files under `apps/project-management-app/src/app/` reference the deleted Kotlin path; `bun run db:migrations:check-duplicates` fails on duplicate V231 (creative vs crm; next free version V233).
3. **Launch DB is blocked:** V168 applied-checksum drift (applied `1374854834` vs source `427119901`; source is byte-identical to HEAD, so `flyway repair` is the correct fix) blocks applying V180–V182.
4. **Contract drift is silent:** `libraries/contracts/projects/src/routes.ts` is missing 9 routes the app router defines (`apps/project-management-app/src/app/routes.ts:331–368`), and `route-contract.test.ts` only self-checks the contract.
5. **One access-control gap:** `services/project-management/project-mangement-service/projects/github/ProjectsGitHubController.kt` never calls `ProjectsAccessPolicy`, unlike its sibling controllers.
6. **Dev-through-shell is broken by design:** `apps/app-shell-app/src/app/proxy.ts` is fetch-based and cannot forward WebSocket upgrades, so `/projects` via :3000 in dev sticks on the `loading.tsx` boundary (HMR socket never connects). Production builds load fine through the proxy.
7. **UI/UX P0** has 23 open items (degraded states, layout overlap, keyboard operability, contrast).
8. **59 items are credential-gated** (`CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`) and need human-supplied secrets, not engineering.

## Operating Principles

1. **Protect work first.** A concurrent Codex agent in this checkout runs `git reset --hard HEAD`; anything uncommitted is exposure. Commit early, scope `git add` by pathspec, never bare `git add -A` (unrelated `.agents` churn), never bare `git status` (times out — always pass pathspecs; use `git diff --cached --name-status` for staged review).
2. **Fix-forward in small scoped commits** after the protective commit; use `git -c core.hooksPath=/dev/null commit` if the broken absolute hooks path (`/mnt/a/WA-AAS/.githooks`) errors.
3. **Smallest relevant verification per phase**; real gates are `bun run lint`, `check-types`, `test:changed`, `check:catalog-paths`, `db:migrations:check-duplicates`, plus app-local scripts in `apps/project-management-app/src/app/package.json` (NOT the app root — it has no scripts).
4. **Evidence-gated checkboxes.** Flip a box only with a command/output citation, matching the house style of the other PMscrolls checklists.
5. **Adopt, don't duplicate.** Proofs that already have rows in `PROJECT_MANAGEMENT_FEATURE_COMPLETION_CHECKLIST_2026-06-18.md`, `PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md`, and `PROJECT_MANAGEMENT_UI_UX_P0_NEED_TO_HAVE_CHECKLIST.md` get flipped there; the new checklist tracks the stabilization arc itself.

## Phase Sequence

1 (protective commit — DONE `4695a377`) → 2 (gates/tests/V231 green) → 3 (V168 repair + V180–V182) ∥ 4 (route-contract sync) → 5 (GitHub controller policy) → 6 (launch proofs) → 7 (shell loader workaround + timeboxed HMR fix) → 8 (UI/UX P0 burn-down; may run any time after 1) → 9 (docs/catalog hygiene) → 10 (credential handoff list).

Phase 6 depends on 2+3. Phases 3 and 4 are independent after 2.

## Risks And Mitigations

- **Concurrent `git reset --hard`** → mitigated by the protective commit + `backup/pm-backend-relocation` pointer; keep committing forward.
- **Backend compile lane instability** (known KSP/FIR failures, e.g. `:app-shell:kspKotlin` `AgencyService` symbol error) → Phase 5 accepts compile-only (`compileKotlin`) as minimum proof; full `chat.gateway.projects.*` test lane when green.
- **Flyway repair on a shared launch DB** → `pg_dump -Fc` snapshot before `repair`; `repair` rewrites only history checksums, never schema.
- **HMR proxy fix rabbit hole** → hard 0.5-day timebox; the documented workaround (dev at :3003, shell integration against a production build) ships regardless.

## Related Artifacts

- Execution checklist (live record): `../checklists/PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md`
- Surfaces review that sourced the P0s: `apps/project-management-app/PROJECT_MANAGEMENT_SURFACES_REVIEW_REPORT_2026-06-25.md`
- Rollback: `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md`, `../runbooks/ROLLBACK_RUNBOOK.md`
- Credential gate: `../checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`
- Deferred feature: `../checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md`
