# Project Management Scrolls

App-owned Scrolls material for `apps/project-management`.

## Folders

- `analysis/`: briefs, migration notes, and implementation plans.
- `checklists/`: production, UX, launch, and completion checklists.
- `docs/archive/`: older app docs kept for reference.
- `readiness/`: release and production-readiness evidence.
- `runbooks/`: app-local operating playbooks.
- `reports/`: audits and generated reports.
- `research/`: app-specific research.
- `strategies/`: durable app strategy notes.
- `tools/`: tool-specific docs owned by this app.

## Active Gap Checklists

- [Project Management market parity gaps](./checklists/PROJECT_MANAGEMENT_MARKET_PARITY_GAPS_CHECKLIST.md): goals/OKRs/portfolios, intake forms, triage inbox, configurable dashboards, richer task relations, hierarchy depth, and estimate points.

## Current Feature Checklists

- [Project Management Feature Completion Checklist](checklists/PROJECT_MANAGEMENT_FEATURE_COMPLETION_CHECKLIST_2026-06-18.md): custom fields, notification inbox, recurring tasks/templates, sprints/cycles, saved views, and attachments.
- [Codebase task collaboration database checklist](checklists/PROJECT_MANAGEMENT_CODEBASE_TASK_COLLABORATION_DATABASE_CHECKLIST_2026-07-22.md): PostgreSQL-backed workspace status, assignment, comments, activity, realtime refresh, and task statistics over canonical Scrolls checklists.

## Architecture decisions

- [Codebase task collaboration design](strategies/PROJECT_MANAGEMENT_CODEBASE_TASK_COLLABORATION_DESIGN_2026-07-22.md): Markdown/PostgreSQL ownership boundary, stable task identity, non-destructive sync, tenant safety, concurrency, and fallback behavior.

## Verification status - Codebase task collaboration checklist (2026-07-27)

Mid-wave verification snapshot for [Codebase task collaboration database checklist](checklists/PROJECT_MANAGEMENT_CODEBASE_TASK_COLLABORATION_DATABASE_CHECKLIST_2026-07-22.md), taken while the ADR, backend contracts/optimistic-version/claim/comment work, realtime publishing, and app UI rows on that checklist were still being implemented concurrently in the same working tree. Re-run after that work lands; do not treat this as a final gate.
This snapshot only proves the checks named below ran and their result; it is not evidence that the backend contracts/optimistic-version/claim/release/comment rows or the realtime/tenant-isolation-test rows on that checklist are complete - those remain the concurrently-working sibling agents' rows to prove.

- `bun run --cwd apps/project-management-app/src/app lint` - passed (13 pre-existing warnings, 0 errors).
- `bun run --cwd apps/app-shell-app/contracts/projects check-types` - passed as of the final re-run this session (an interim run mid-session failed on a bun:test typing gap in a brand-new `scrolls-task-collaboration.test.ts` that a sibling agent landed and then fixed minutes later).
- `bun test apps/app-shell-app/contracts/projects/src/` - 18 pass, 0 fail, 272 expect() calls across 2 files (`index.test.ts`, `scrolls-task-collaboration.test.ts`); the package has no `test` script, so this was run directly against the source directory.
- `bun run --cwd apps/project-management-app/src/app check-types` - still fails, but only on the pre-existing, previously documented workspace gaps (missing type resolution for `@tanstack/react-query`/`ably`/`date-fns`/`drizzle-orm`/`postgres`/`next/script`, older Bun test typings, `ImportMeta.dir`, and unrelated `unknown`-payload property access - see this checklist's `PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md` evidence log, 2026-07-23 entries) plus two new type errors in files a sibling UI agent touched today (`project_mangement_components/collaboration-expansion/wire.test.ts`, `route-contract.test.ts`) that look like normal mid-wave churn against an in-flight backend contract, not a regression to chase from this slot.
- `bun run --cwd apps/project-management-app/src/app test` - 542 pass / 25 fail / 19 errors (567 tests, 130 files) at the time of this run; most failures are the same pre-existing `@tanstack/react-query` resolution gap, three are a stale runbook path (`.agents/apps/PMscrolls/runbooks/...` instead of the real `.agents/knowledge-base/Scrolls/apps/PMscrolls/runbooks/...`) in `projects-collaboration-fail-closed-policy.test.ts`, `projects-collaboration-rollback-runbook.test.ts`, and `projects-integration-credential-storage.test.ts`, and a handful (canvas keyboard handler, WCAG aria-label assertions, schema-pack drift) look like in-flight UI/schema wave churn rather than this slot's regressions.
- `node apps/app-shell-app/platform-ops/scripts/quality/check-boundaries.mjs` (the real `launch/boundaries.yml` enforcer; no root package.json script wires it under a `quality:boundaries` name) - 1 violation repo-wide, in `sites/wa-aas/src/app/next.config.ts` importing `services/App-Shell/platform/assets/asset-delivery-config` (a `sites-are-standalone` rule breach); nothing under `apps/project-management-app`, `apps/app-shell-app/contracts/projects`, or `services/project-management` is flagged.
- `bun run check:repo-structure` - fails repo-wide (1157 unapproved violations: `.turbo` generated-artifact dirs across nearly every app/contracts package, plus ~1100 pre-existing tracked-whitespace paths under unrelated `tool/` plugin directories); nothing PM-specific in the violation list.
- `bun run security:secrets` - fails repo-wide on Google API key look-alikes inside a vendored `firebase-apk-scanner` skill reference doc under `.agents/models/claude/skills-vendored-archive/`; unrelated to Projects.
- `bun run security:rls` - fails repo-wide on 10 tenant-scoped tables missing RLS coverage, all in `finance`/`tech`/`workforce` migrations (V293, V295); the Projects/Scrolls task-collaboration migration is not among the violations.
- `bun run index:model-contracts:check` - fails with a stale generated-report hash (`contract:generate` has not been re-run since concurrent contract edits landed); expected to clear once the contract owner regenerates after the wave settles.
- `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs --source-only --json` - reports `ok: false` on pre-existing unallowed Flyway gaps (V269, V288-V291); the collaboration migration itself is not flagged.
- Focused backend Kotlin proof (`services/chat/chat-gateway`, restricted-profile relocated Gradle output, sibling-service compile/test excluded): `GRADLE_BUILD_ROOT_DIR=/tmp/wa-aas-gradle-proof-pm-collab-verify GRADLE_USER_HOME=/tmp/wa-aas-gradle-home WA_AAS_GRADLE_PROFILE=restricted ./gradlew --project-cache-dir /tmp/chat-gateway-gradle-project-cache-pm-collab-verify test --rerun-tasks -x kspKotlin -x :app-shell:test -x :legal-service:compileKotlin -x :legal-service:compileTestKotlin -x :legal-service:test -x :product-service:compileKotlin -x :product-service:compileTestKotlin -x :product-service:test -x :customer-success-service:compileKotlin -x :customer-success-service:compileTestKotlin -x :customer-success-service:test -x :tech-service:compileKotlin -x :tech-service:compileTestKotlin -x :tech-service:test -x :game-service:compileKotlin -x :game-service:compileTestKotlin -x :game-service:test --no-daemon --no-build-cache -Dkotlin.incremental=false -Dksp.incremental=false -Dkotlin.compiler.execution.strategy=in-process --tests "chat.gateway.projects.ScrollsDocsControllerTest" --tests "chat.gateway.projects.ScrollsTaskCollaborationServiceTest" --tests "chat.gateway.projects.ScrollsTaskCollaborationRepositoryTest"` - BUILD SUCCESSFUL in 7m 12s; XML shows `ScrollsTaskCollaborationServiceTest` 4/4, `ScrollsTaskCollaborationRepositoryTest` 8/8, `ScrollsDocsControllerTest` 2/2, 0 failures/errors. These two Service/Repository test classes did not exist when this run started and were landed by a sibling agent mid-run; this is a genuine live re-run against the landed files, not a stale/cached result.
- Authenticated multi-user runtime proof (claim/status/comment across two distinct sessions) is **BLOCKED**, not closed: the app-shell entry point (`http://127.0.0.1:3000/projects`) correctly 307-redirects to `/login?returnTo=%2Fprojects&proxyAlert=no_session`. A Playwright harness does exist (`apps/app-shell-app/platform-ops/scripts/e2e/project-management-smoke.spec.ts` with `scripts/testing/playwright.projects.config.ts`), but it targets `http://127.0.0.1:3003` directly (the same port that bypasses the app-shell auth gate in the curl check above) and runs almost entirely against deterministic mocked backend routes (`USE_PROJECTS_BACKEND_MOCKS`, on by default). Exactly one spec, `verifies authenticated bootstrap and live backend route coverage`, exercises a live backend session, and it is skipped whenever mocks are enabled (the default) - and even unskipped it only reads one already-established session's state, not a second, distinct authenticated identity. No dev-login route, seeded multi-user test credentials, or fixture that mints two independent sessions through the port-3000 auth gate exists anywhere in the repo. Missing prerequisite: a mechanism to authenticate two distinct sessions through the real app-shell gate.

## Operating Runbooks

- [Codex Spark multi-agent process](runbooks/PROJECT_MANAGEMENT_CODEX_SPARK_MULTI_AGENT_PROCESS.md): fast Spark scout roles, main-agent ownership boundaries, handoff format, and PM proof gates.
