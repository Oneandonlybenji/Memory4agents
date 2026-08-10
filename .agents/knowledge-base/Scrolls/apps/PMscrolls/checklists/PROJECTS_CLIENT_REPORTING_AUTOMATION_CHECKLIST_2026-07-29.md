# Projects Client Reporting Automation Checklist - 2026-07-29

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **17/17 (100%), 0 open.** State: **CLOSED**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Scope: implement Project Management client reporting automation for Tuesday team-update intake, Thursday client review, and Monday client report delivery, moving Monday delivery to Tuesday when the delivery date is a holiday.

- [x] Confirm existing Projects reporting, notification, and scheduled-job ownership.
- [x] Add backend scheduling definitions for the three client-reporting jobs.
- [x] Implement holiday-aware due-date logic and scheduled-job execution for team update intake, client review, and client report delivery.
- [x] Add focused backend tests for cadence, holiday fallback, idempotency, and job-run wiring.
- [x] Surface the automation cadence from the Project Management app.
- [x] Update the Projects README with the client-reporting automation behavior.
- [x] Run focused verification and record residual risk.

## External Reporting Pages and Sitemap Links

- [x] Add three Project Management pages for Tuesday team updates, Thursday client review, and Monday client report delivery.
- [x] Wire the automation registry handoffs to those pages.
- [x] Add the three routes to the Projects router and route contract.
- [x] Add the Lead Caravan `External reporting` sitemap card at the bottom of the site map.
- [x] Run focused route, app, sitemap, and whitespace verification for the page/link update.

## External Reporting Backend-Synced Forms

- [x] Add shared report-period contract values for the three external reporting form types.
- [x] Convert the three external-reporting pages into real backend-synced report forms.
- [x] Widen the backend reports allowlist and database check constraint for the new report types.
- [x] Add focused frontend, contract, backend, and migration tests for the form sync path.
- [x] Run focused verification and record residual risk.

## Verification

- Passed: initial automation `bun test apps/project-management-app/src/app/projects-client-reporting-automation.test.ts` (3 tests).
- Passed: `bun test apps/project-management-app/src/app/projects-client-reporting-automation.test.ts` (4 tests) after adding external-reporting pages and automation handoffs.
- Passed: `bun test apps/project-management-app/src/app/route-contract.test.ts` (14 tests).
- Passed: `bun apps/project-management-app/scripts/quality/check-route-ownership-parity.mjs`.
- Passed: `node_modules/.bin/tsc --ignoreConfig --jsx react-jsx --moduleResolution bundler --module ESNext --target ES2022 --lib DOM,DOM.Iterable,ES2022 --strict --noUncheckedIndexedAccess --skipLibCheck --allowSyntheticDefaultImports --esModuleInterop --noEmit apps/project-management-app/src/app/project_mangement_components/ExternalReportingPages.tsx`.
- Passed: `bun build apps/project-management-app/src/app/project_mangement_components/ExternalReportingPages.tsx --outdir /tmp/projects-external-reporting-page-build --external=react --external=react-router --external=lucide-react`.
- Passed: `bun test sites/leadcarvan/src/external-reporting-sitemap.test.ts` (1 test).
- Passed: `bun run --cwd sites/leadcarvan check-types` (0 errors; existing unrelated hints remain).
- Passed: `git diff --check` for the tracked touched files and trailing-whitespace scan for new files.
- Passed: `GRADLE_OPTS=-Xmx4g ./gradlew --no-daemon -Dorg.gradle.jvmargs=-Xmx4g :test --tests chat.gateway.projects.ProjectsClientReportingAutomationTest --tests chat.gateway.projects.ProjectRecurringTaskSweepSchedulerTest` from `services/chat/chat-gateway`.
- Passed: initial automation `git diff --check` for the tracked touched files and trailing-whitespace scan for the new test files.
- Passed: backend-synced forms `bun test apps/app-shell-app/contracts/projects/src/index.test.ts` (10 tests).
- Passed: backend-synced forms `bun test apps/project-management-app/src/features/projects-reports/api.test.ts` (3 tests).
- Passed: backend-synced forms `bun test apps/project-management-app/src/app/projects-client-reporting-automation.test.ts` from `apps/project-management-app/src/app` (5 tests).
- Passed: backend-synced forms `bun build apps/project-management-app/src/app/project_mangement_components/ExternalReportingPages.tsx --outdir /tmp/projects-external-reporting-page-build --external=react --external=react-router --external=lucide-react --external=@tanstack/react-query`.
- Passed: backend-synced forms `bun --no-install scripts/db/check-schema-model-contracts.mjs`.
- Passed: backend-synced forms `bun run db:migrations:check-duplicates`.
- Passed: backend-synced forms `node apps/app-shell-app/platform-ops/scripts/quality/check-applied-migration-edits.mjs --base HEAD`.
- Passed: backend-synced forms `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs --strict-triggers`.
- Passed: backend-synced forms `git diff --check` for touched files, targeted trailing-whitespace scan, and `git check-ignore -v` for touched reporting files.
- Residual: `:app-shell:test --tests chat.gateway.scheduling.ScheduledJobRegistryTest` is blocked before the registry test by an unrelated syntax error in `services/App-Shell/app-shell/src/test/kotlin/chat/gateway/marketing/MarketingContentControllerTest.kt`.
- Residual: `bun run --cwd apps/project-management-app/src/app check-types` is blocked by existing baseline type errors, including Bun test type gaps, missing workspace dependency declarations, and pre-existing `unknown` query data errors.
- Residual: focused Gradle backend reports tests are not complete in this checkout. The sandbox run fails before build with `Could not determine a usable wildcard IP for this machine`; the escalated run gets past startup but fails during `:kspKotlin` with a missing generated `ProfileOperations.class`, and a no-parallel retry was interrupted after several minutes without terminal output.
- Residual: `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-port-app-filename-guard.mjs` fails on existing Phase 2 mapping manifest drift across many migrations, including the new V313 migration among older unmapped files.
- Residual: `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs --source-only --compat` fails on existing source-version gaps after V268 and V287.
- Residual: `bun run quality:boundaries` is not defined; direct `check-boundaries.mjs` and `bun run check:repo-structure` runs were interrupted after several minutes without terminal output.

## Landed-Green Audit - 2026-08-01 (owner `pm-burndown-wave3-audit-landed-green`)

All 17 `[x]` rows were re-verified against live evidence, not re-read from the prose above. Nothing was reopened.

- Scheduling definitions (row 6) are real, not a frozen constant: `ScheduledJobRegistry.kt:69-71` declares `projects.client-reporting.{team-update-intake,client-review,client-report}`, each with a cron cadence (`0 0 9 ? * TUE` / `THU` / `MON,TUE`) and a distinct `scheduled-job:*` lock key.
- Holiday logic (row 7) is invoked, not merely defined: `ProjectsClientReportingAutomationScheduler.enqueueDueNotifications` resolves `configuration.holidayLookup()` into `resolveClientReportingDueDecision` and short-circuits on `!shouldRun`; `PostgresProjectsClientReportingAutomationRepository.insertClientReportingNotifications` performs the real `INSERT`.
- Backend tests (row 8) assert behaviour, not source text: 10 `@Test` cases in `ProjectsClientReportingAutomationTest.kt` covering day gating, Monday-holiday -> Tuesday fallback, dedupe, disabled-scheduler inertness, and recipient bounds. Gradle was NOT re-run (it serializes across the concurrent swarm); this is a source-level confirmation of test intent only.
- Allowlist + DB constraint (row 25) both re-verified: `PROJECTS_REPORT_PERIOD_TYPES` in `ProjectsReportsModels.kt` and live `project_management_team_reports_period_type_check` each contain `client_team_update`, `client_review`, `client_report`.
- Backend-synced forms (row 24) are genuinely wired: `ExternalReportingPages.tsx` passes the three `periodType` values into `ReportFormScaffold`, which calls `submitProjectsReport` -> `fetchBackendApi(POST /backend/projects/reports)`; `ProjectsReportsRepository` has the matching `INSERT INTO project_management_team_reports`.
- Cited checks re-run green on 2026-08-01: `bun test apps/app-shell-app/contracts/projects/src/index.test.ts` (10 pass), `bun test apps/project-management-app/src/app/projects-client-reporting-automation.test.ts apps/project-management-app/src/app/route-contract.test.ts` (19 pass), `bun test apps/project-management-app/src/features/projects-reports/api.test.ts` (3 pass), `bun test sites/leadcarvan/src/external-reporting-sitemap.test.ts` (1 pass), `bun apps/project-management-app/scripts/quality/check-route-ownership-parity.mjs` (passed, 26 README rows vs 51 canonical routes).
- Audit limitation: no authenticated end-to-end submission was exercised, so the form -> `project_management_team_reports` round trip is proven by code path and unit tests, not by a live authenticated write.
