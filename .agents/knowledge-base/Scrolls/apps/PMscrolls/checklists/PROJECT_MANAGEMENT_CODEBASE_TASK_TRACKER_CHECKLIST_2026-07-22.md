# Project Management Codebase Task Tracker Checklist

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **27/31 (87%), 4 open.** State: **active**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Status: partial - source implementation complete; backend compile and exact-checkout runtime proof blocked
Owner: operations-team / Projects
Date: 2026-07-22

Goal: surface every canonical Scrolls checklist item in the Project Management app with honest codebase-wide progress statistics while keeping Markdown as the read-only source of truth.

## Discovery and contract

- [x] Read repo, Codex workflow, PM runbook, checklist, placement, contract, component, accessibility, testing, and verification guidance.
- [x] Confirm the existing private Scrolls manifest, Postgres ingestion, authenticated backend routes, and `/projects/scrolls` UI are the owning integration seam.
- [x] Confirm the existing Scrolls backend sync checklist is complete and does not expose checkbox-level task records or repository-wide task statistics.
- [x] Define shared task-index states, records, rollups, scope classification, and endpoint constants without duplicating the production Projects task tables.

## Static and backend task index

- [x] Parse canonical Markdown checkbox rows, including open, complete, in-progress, blocked, and nonstandard markers outside fenced examples.
- [x] Generate a private static `scrolls-task-index.json` alongside the existing manifest and search index.
- [x] Expose the same task index through the session-gated `/backend/projects/scrolls/task-index` endpoint over ingested Postgres documents.
- [x] Keep static fallback, noindex/cache-control policy, source IDs, document paths, task line numbers, headings, and timestamps aligned between static and backend payloads.

## Project Management UI

- [x] Add a keyboard-accessible Codebase Tasks view to `/projects/scrolls` without making repo-owned Markdown editable.
- [x] Show repository-wide totals, completion, open, in-progress, blocked, archived/template scope, checklist-file counts, and per-source progress.
- [x] Add task search, status/source/scope filters, bounded rendering, and task-to-source-document navigation.
- [x] Preserve the existing document browser, full-text search, Postgres status, and approval workflow.

## App workspace grouping - 2026-07-31

- [x] Extend the Scrolls task projection so each app-local Scrolls source is represented as an app workspace containing its checklist documents and task rows.
- [x] Add PM UI controls that filter and summarize Codebase Tasks by app workspace while keeping source/document navigation intact.
- [x] Regenerate the static Scrolls task index from the canonical checkout source.
- [x] Add focused tests for workspace extraction, rollups, and filtering metadata.
- [x] Run the smallest relevant PM verification commands and record any blockers.

## Lead Caravan orphan task workspace - 2026-07-31

- [x] Route central unassigned Scrolls Knowledge Base task rows into the Lead Caravan workspace in the TypeScript and Kotlin task-index projections.
- [x] Extend focused frontend, backend, and generated-artifact tests for the Lead Caravan workspace fallback.
- [x] Regenerate the static Scrolls task indexes and read back Lead Caravan/no-orphan task totals.
- [x] Run focused PM and backend verification and record any blockers.

## Standalone site workspaces - 2026-07-31

- [x] Split the generic `sites` task bucket into per-site workspaces for every recognized standalone site checklist.
- [x] Keep Lead Caravan site checklist tasks in the existing Lead Caravan workspace instead of creating a duplicate workspace.
- [x] Extend focused TypeScript, Kotlin, and generated-artifact tests for per-site workspace assignment.
- [x] Regenerate the static Scrolls task indexes and read back site workspace totals.
- [x] Run focused PM and backend verification and record any blockers.

## Verification and durable documentation

- [ ] Add focused TypeScript parser/index/UI contract tests and Kotlin service/controller tests. **REOPENED 2026-08-01 (burn-down wave 1, conductor-applied after independent verification).** The 'UI contract tests' leg fails under BOTH readings. Reading A (tests of the components): before this wave, ZERO test files rendered ScrollsTaskTracker / ScrollsTaskCollaborationPanel / ScrollsLibraryPage. Reading B (tests of the contract the UI consumes): only the first of three blocks in projects-docs-scrolls-verification.test.ts validates consumed artifact shape.
  **WAVE 6 TAIL SWEEP (2026-08-01, owner `pm-burndown-wave6-tail-sweep`) — Reading A materially advanced for the tracker; row STAYS OPEN on two named blockers.**
  *Added:* `apps/project-management-app/src/app/project_mangement_components/ScrollsTaskTrackerContract.test.tsx`
  — 19 tests that render the real `ScrollsTaskTracker` with `react-dom/server` and assert the HTML it
  emits. They cover the half of the UI contract the existing `ScrollsTaskDisclosureA11y.test.tsx`
  (5 tests, ARIA wiring) does not: which tasks the first paint actually shows for a given index
  (default `active` status filter hides completed/cancelled; default `active` scope filter hides
  archived/template; tasks whose `documentId` has no document are dropped), the ordering contract
  (blocked → in progress → open, then P0 → P1 → P2 → unprioritised, then most-recently-updated
  document), the 200-row page cap with the load-more affordance, agreement between the `role="status"`
  match count and the rows actually painted, every degraded state (loading, fatal error, error-with-
  stale-index, collaboration-unavailable notice, empty-filter message, empty-workspace message), and
  row provenance (path + line + the markdown-vs-Postgres status divergence badge).
  *These are behaviour assertions, not source greps* — every assertion reads emitted HTML through the
  per-task accessible name or the rendered copy, so refactoring the filter implementation, the element
  tags or the class names keeps them green.
  *Measured:* 24 pass / 0 fail / 57 expect() calls across `ScrollsTaskTrackerContract.test.tsx` +
  `ScrollsTaskDisclosureA11y.test.tsx`. `biome lint` on the new file → exit 0. **See the environment
  blocker below for how that run had to be obtained.**
  **BLOCKER 1 — PM app-local tests cannot run in this checkout right now.**
  `apps/project-management-app/src/app/node_modules` is **missing**; it is the only `apps/*/src/app`
  workspace in the tree without one. Consequence: `error: Cannot find module 'react/jsx-dev-runtime'`
  for *every* React-rendering test in this app, including the pre-existing
  `ScrollsTaskDisclosureA11y.test.tsx`, and `check-types` degrades from **29 errors** (measured 12:52
  the same day, healthy) to **192**, of which **183 are TS2307** unresolved-module. This is the
  documented "node_modules hidden by a killed subapp build" trap; `.turbo/next-subapp-hidden-node-modules/`
  exists but holds only dated snapshots from 2026-07-04 … 2026-07-26, none from today, so there is no
  same-day stash to restore. Repair is `bun install`, which this lane is forbidden to run, and no build
  process was running when this was measured. The green figures above were obtained by temporarily
  reconstructing a diagnostic `node_modules` (sibling app's resolved packages, with `react-router`
  corrected from v6 to the v7.14.0 this app pins); **that scaffold was removed afterwards and the tree
  restored to its prior state**, because a partial resolution graph is more misleading than a missing
  one — with it present `check-types` reported 36 errors instead of the healthy 29.
  **BLOCKER 2 — the row's other two legs are untouched.** `ScrollsLibraryPage` still has no test that
  renders it. `ScrollsTaskCollaborationPanel` is covered by a peer's live work
  (`ScrollsTaskCollaborationReadOnly.test.tsx`) and is excluded from this partition. Reading B
  (`projects-docs-scrolls-verification.test.ts`) is untouched — and note it should NOT be extended in
  kind: its `expect(scrollsPageSource).toContain(...)` blocks are exactly the source-grep pattern this
  lane has logged seven false regressions from. The Kotlin service/controller leg is also untouched
  (Gradle serialises across the whole swarm).
  **Do not flip this row** until `ScrollsLibraryPage` is covered, Reading B asserts parsed artifact
  shape rather than source text, the Kotlin leg runs, and the app's `node_modules` is restored so the
  suite is runnable by anyone re-checking.
  **WAVE 10 TAIL (2026-08-01, owner `pm-burndown-wave10-tail-and-tokens`) — wave 6's BLOCKER 1 is gone,
  wave 6's tests are now PROVEN RUNNABLE, and Reading A is complete. Row STILL OPEN on Reading B and Kotlin.**
  - *Environment repaired.* `apps/project-management-app/src/app/node_modules` is present again.
    Wave 6 wrote `ScrollsTaskTrackerContract.test.tsx` type-clean and lint-clean but could only run it
    against a hand-reconstructed resolution graph. **Run for real now, unmodified:**
    `bun test project_mangement_components/ScrollsTaskTrackerContract.test.tsx
    project_mangement_components/ScrollsTaskCollaborationReadOnly.test.tsx
    project_mangement_components/ScrollsTaskDisclosureA11y.test.tsx` → **31 pass / 0 fail / 71 expect()**,
    exit 0. Wave 6's work stands on its own merits; nothing in it needed changing.
  - *Reading A's last gap closed.* Added
    `apps/project-management-app/src/app/project_mangement_components/ScrollsLibraryPageContract.test.tsx`
    — 8 tests that mount the **real** `ScrollsLibraryPage` through its **real** providers
    (`MemoryRouter`, `ProjectsRealtimeProvider`, `ProjectsCurrentUserProvider` fed a session by priming
    the query cache) and assert the emitted DOM. They pin the page's own first-paint decisions, which
    neither component-level file could reach: it lands on the codebase-task view (`aria-pressed`) rather
    than the document browser; it paints the eight task KPI cards and none of the five document-browser
    ones; every metric degrades to a concrete `0`/`0%` instead of `undefined`/`NaN` before an index
    arrives; the tracker is mounted immediately with its live-region count agreeing with its zero painted
    rows; the read-only-source policy is stated on the surface; **the default task view paints no textarea
    and no create/edit/delete/publish control** (see the scope caveat below — this does *not* amount to
    covering the read-only-Markdown invariant); and a read-only session sees byte-identical visible text
    to a writer, with the two sessions asserted to genuinely differ via
    `resolveProjectsWorkspacePermissions(...).canWrite`. No assertion reads component source.
  - *All eight tests were proven capable of failing, not merely observed green.* Mutation 1 — default
    `viewMode` flipped `"tasks"` → `"documents"` → **6 of 8 fail**. Mutation 2 — tracker gated on
    `taskPermissions.canWrite` → **both session-wiring tests fail**. Mutation 3 — a `<button>New document</button>`
    and a `<textarea>` added to the tasks-view branch → **the authoring-affordance test fails** (it was the
    one test neither earlier mutation reached, so it would otherwise have been the only unproven assertion
    in the file). Component file byte-identical to its pre-mutation backup after each revert (`diff` clean).
  - **Scope caveat on the authoring-affordance test, recorded so nobody over-reads it.** First paint is
    `viewMode === "tasks"`. Scrolls **Markdown** — the content whose identity must stay repo-owned — renders
    only in the *documents* view (`MarkdownViewer` plus the approval controls), and `viewMode` is
    component-internal state reachable only through `onClick`, which `renderToStaticMarkup` cannot dispatch.
    So the test pins "the default task view has no authoring control"; it does **not** pin "the app cannot
    edit Markdown". An editing affordance added to the documents view would stay green. **The read-only-
    Markdown invariant remains uncovered by any test.** Closing that needs either a DOM harness — the tree
    has none (`happy-dom`, `jsdom`, `@testing-library/*` all absent from `node_modules`, measured) — or
    lifting the view switch behind an injectable seam. Not faked here.
  - *A real defect was found and fixed in the new file before it landed.* Statically importing the page
    made the file **fail at module load in the app-wide suite** (contributing +1 fail / +1 error and
    **zero** passes) while passing in isolation: the page's graph reaches `@/features/realtime`, which
    constructs a frontend query client at module scope and calls `window.addEventListener`; an earlier
    file in the app-wide run leaves a partial `window` stub, so the guard `typeof window !== "undefined"`
    passes and the call throws. Fixed by importing the graph under a top-level await with the `window`
    descriptor temporarily removed and restored. **Measured both ways:** without the file
    `1111 pass / 17 fail / 2 errors / 1128 tests`; with it `1119 pass / 17 fail / 2 errors / 1136 tests`
    — exactly `+8 pass`, no new failure, no new error. (An earlier draft measured
    `1111 pass / 18 fail / 3 errors`, which is how the defect was caught.) Underlying cause is App Shell's
    `createFrontendQueryClient` guarding on the existence of `window` rather than of `addEventListener`;
    that file is not PM's to change and is recorded here, not fixed.
  - *Other checks:* `bun run --cwd apps/project-management-app/src/app lint` → 0 diagnostics on the new
    file (20 pre-existing warnings elsewhere, unchanged). `check-types` → **25 errors, none in the new
    file** (the 28-error post-repair baseline, now 25 after peer fixes; this lane's delta is 0).
  - **Reading B remains the blocker, and it is OUT OF THIS PARTITION.** `projects-docs-scrolls-verification.test.ts`
    blocks 2 and 3 are still `expect(scrollsPageSource).toContain(...)` / `expect(routesSource).toContain(...)`
    source greps (block 2 is 100% source text; block 3 mixes real contract assertions with `routesSource`
    greps). Re-asserting them in kind would add the eighth logged false-regression in this lane. That file
    sits at `src/app/` root and asserts on `routes.ts` and the collaboration page — a peer owns all three.
  - **The Kotlin leg is unrun, not absent.** The service/controller tests exist —
    `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ScrollsTaskCollaborationServiceTest.kt`,
    `ScrollsTaskCollaborationRepositoryTest.kt`, `ScrollsTaskCollaborationContractTest.kt`,
    `ScrollsTaskCollaborationTenantIsolationTest.kt`, `ScrollsTaskCollaborationBoundsTest.kt`,
    `ScrollsTaskCollaborationRealtimeTest.kt`, `ScrollsDocsControllerTest.kt`, `ScrollsTasksTest.kt` —
    but Gradle serialises across the entire swarm, so this wave did not run them and makes no claim about them.
  **Remaining to close:** (1) Reading B rewritten to assert parsed artifact shape — owner: the peer holding
  `projects-docs-scrolls-verification.test.ts` / `routes.ts`; (2) the eight Kotlin test classes run green
  under `--project-cache-dir`.
- [x] Refresh the generated private Scrolls artifacts and record actual checklist/task/stat totals.
- [ ] Run Projects contract, app-local lint/type/test, backend focused tests, repo structure/boundary checks, and relevant accessibility checks.
- [ ] Run browser/runtime proof when the exact checkout is mounted and the Projects route is available; otherwise record the blocker without treating source proof as live proof.
- [ ] Update the PM README/access policy and close this checklist only with exact proof and residual risks recorded.

## Evidence log

- 2026-07-22: Existing `PROJECT_MANAGEMENT_SCROLLS_BACKEND_SYNC_CHECKLIST_2026-07-20.md` confirms document-level static/Postgres/backend/UI sync is complete but its manifest carries only `{checked,total}` per file; individual checklist rows and repository-wide task rollups are not exposed.
- 2026-07-22: Current generated manifest contains 741 entries and 270 files recognized by the legacy open/checked parser, totaling 12,024 recognized tasks with 6,077 checked before this implementation. Nonstandard `[~]` and `[!]` rows exist and are not included in those totals.
- 2026-07-22: Added the read-only `ScrollsTaskRecord`/`ScrollsTaskStats`/`ScrollsTaskIndex` projection and Projects contract endpoints. The projection keeps Markdown paths and line numbers instead of creating duplicate rows in the production project/task tables.
- 2026-07-22: Focused TypeScript parser/docs proof passed: `bun test app/lib/scrolls-tasks.test.ts app/lib/scrolls-docs.test.ts` from `apps/project-management-app/src` completed 15 tests / 765 assertions with 0 failures.
- 2026-07-22: Refreshed static artifacts from the canonical filtered corpus. `scrolls-task-index.json` contains 12,705 tasks across 283 checklist files: 6,289 complete, 6,141 open, 210 in progress, 65 blocked, 0 cancelled; overall completion is 49.5%. Scope totals are 10,461 active, 2,206 archived/legacy, and 38 template/example tasks. The compact private JSON is 3,133,300 bytes and caps task previews at 1,000 characters while source navigation opens the full Markdown document.
- 2026-07-22: Static generation produced 780 manifest entries and 552 searchable documents. The canonical filter excludes generated `projects/*checklist-tasks/tasks/**` projections and central `Scrolls/apps/**` mirrors so stats do not double-count tasks already represented by their owning Markdown checklist. Postgres ingest now uses this same `shouldIncludeInScrollsStaticManifest` filter.
- 2026-07-22: Focused PM proof passed after the compact index and corpus-alignment changes: `bun test app/lib/scrolls-tasks.test.ts app/lib/scrolls-docs.test.ts app/projects-docs-scrolls-verification.test.ts app/projects-scrolls-access-policy.test.ts` completed 20 tests / 867 assertions with 0 failures. Projects contract package proof separately passed 7 tests / 203 assertions.
- 2026-07-22: App-local Biome lint completed with exit 0. It reported 14 warnings and one info item in pre-existing unrelated files; no touched file produced an error.
- 2026-07-22: App `check-types` remains red on unrelated existing module/type drift (unknown navigation members plus unresolved package/test dependencies outside the task tracker files). The focused task-index tests and app lint are green.
- 2026-07-22: Focused Kotlin service/controller execution is blocked before these tests compile: `:app-shell:compileKotlin` fails in `LeadCaravanInquiryService.kt` on unresolved `onboarding`, `DynamicOnboardingService`, and `issueForLeadCaravanInquiry` references. No unrelated backend repair was included.
- 2026-07-22: Runtime/browser proof is not valid from this checkout. `wa-aas-project-management` is running, but Docker inspection shows `/workspace` mounted from checkout `/61c89deb26ef...`, not this requested `/f6d57a3b8d...` checkout. The runtime row remains open rather than claiming the stale surface proves this implementation.
- 2026-07-22: Final source proof after formatting remained green: focused PM tests 20/20 with 867 assertions, Projects contract tests 7/7 with 203 assertions, app-local lint exit 0, `check:ui-boundaries` passed, and scoped `git diff --check` passed.
- 2026-07-22: `check:repo-structure` and the all-app `contract:check` generator remained silent without completion for more than 15 minutes on the bind mount and were interrupted; they are not claimed green. The focused Projects contract package is green.
- 2026-07-22: The checklist verifier completed when redirected to `/tmp`, reporting 14 checked and 3 open rows. Its default durable report write is blocked by the session's read-only `.agents/Scrolls/indexes` policy (`EROFS`), so that generated verifier report was not persisted into the repo.
- 2026-07-31: Added app workspace grouping to the Scrolls task projection and Projects backend response: `ScrollsTaskDocument` and `ScrollsTaskRecord` now carry `appWorkspaceId`/`appWorkspaceLabel`, and `ScrollsTaskIndex` exposes `appWorkspaces` with per-workspace checklist/task rollups. The PM Codebase Tasks UI now filters by app workspace and lists workspace progress while preserving source/document navigation.
- 2026-07-31: Regenerated the static PM Scrolls indexes with `bun run --cwd apps/project-management-app/src/app sync:scrolls -- --skip-postgres`; output reported 913 manifest entries, 675 searchable docs, 24,354 codebase tasks, 386 checklist files, 16 apps, 27 services, and 8 sites. Readback of `apps/project-management-app/public/scrolls-task-index.json` found 14 app workspaces; `project-management` contains 35 checklist files and 1,627 task rows.
- 2026-07-31: Focused PM tests passed: `bun test app/lib/scrolls-tasks.test.ts app/logic/projectOverviewDashboard.test.ts app/projects-docs-scrolls-verification.test.ts` from `apps/project-management-app/src` returned 8 pass / 0 fail / 107 expectations.
- 2026-07-31: Focused backend proof passed from `services/chat/chat-gateway` after allowing the Gradle wrapper distribution download: `GRADLE_BUILD_ROOT_DIR=/tmp/wa-aas-gradle-proof-scrolls-workspaces GRADLE_USER_HOME=/tmp/wa-aas-gradle-home WA_AAS_GRADLE_PROFILE=restricted ./gradlew --project-cache-dir /tmp/chat-gateway-gradle-project-cache-scrolls-workspaces test --rerun-tasks ... --tests chat.gateway.projects.ScrollsTasksTest --tests chat.gateway.projects.ScrollsDocsServiceTest --tests chat.gateway.projects.ScrollsTaskCollaborationServiceTest` completed `BUILD SUCCESSFUL in 5m 41s`. JUnit XML: `ScrollsTasksTest` 4/4, `ScrollsDocsServiceTest` 4/4, `ScrollsTaskCollaborationServiceTest` 4/4.
- 2026-07-31: App lint passed with pre-existing warnings only: `bun run --cwd apps/project-management-app/src/app lint` checked 379 files, found 16 warnings and 1 info, and exited 0. App typecheck remains red on unrelated existing Projects gaps after touched-test type errors were removed: unknown fetch payload members, workflow import result narrowing, `ImportMeta.dir`, schema-pack Bun test typings/arity, missing `@tanstack/react-query`/`date-fns`/`ably`/`drizzle-orm`/`postgres`/`next/script`, and checkout-core view-model resolution. Repo-wide `check-boundaries.mjs` and `bun run check:repo-structure` were both silent for roughly two minutes and were interrupted; they are not claimed green. Targeted import scan of touched PM app files found no forbidden app-to-service import, only a test fixture path string.
- 2026-07-31: Routed the central `scrolls-knowledge-base` task source into the `lead-caravan` app workspace while preserving `sourceId="scrolls-knowledge-base"` and `sourceLabel="Scrolls Knowledge Base"` on documents/tasks. Regenerated `scrolls-task-index.json` with `bun run --cwd apps/project-management-app/src/app sync:scrolls -- --skip-postgres`; output reported 24,363 codebase tasks from 386 checklist files. Readback found 15 workspaces, `lead-caravan` at 11,504 tasks / 44 checklist files, and `orphanTasks=0`, `orphanDocs=0`.
- 2026-07-31: Lead Caravan fallback verification passed: `bun test app/lib/scrolls-tasks.test.ts app/logic/projectOverviewDashboard.test.ts app/projects-docs-scrolls-verification.test.ts` from `apps/project-management-app/src` returned 8 pass / 0 fail / 110 expectations. App lint remained green with the same pre-existing 16 warnings and 1 info. `bun run --cwd apps/project-management-app/src/app check-types` remains red only on the existing Projects payload/workflow/import-meta/schema-pack/missing-dependency diagnostics after the touched test type was fixed.
- 2026-07-31: Backend fallback verification passed from `services/chat/chat-gateway`: sandboxed Gradle failed before compile on wildcard-IP file-lock setup; the corrected `:test` task then needed a scoped heap increase after restricted 2 GiB KSP OOM. Final command `GRADLE_BUILD_ROOT_DIR=/tmp/wa-aas-gradle-proof-scrolls-lead-caravan GRADLE_USER_HOME=/tmp/wa-aas-gradle-home GRADLE_OPTS='-Dorg.gradle.jvmargs=-Xmx6g -XX:MaxMetaspaceSize=1g --enable-native-access=ALL-UNNAMED' ./gradlew --no-daemon --max-workers=2 --project-cache-dir /tmp/chat-gateway-gradle-project-cache-scrolls-lead-caravan :test --rerun-tasks --tests chat.gateway.projects.ScrollsTasksTest --tests chat.gateway.projects.ScrollsDocsServiceTest --tests chat.gateway.projects.ScrollsTaskCollaborationServiceTest` completed `BUILD SUCCESSFUL in 11m 25s`. JUnit XML: `ScrollsTasksTest` 4/4, `ScrollsDocsServiceTest` 4/4, `ScrollsTaskCollaborationServiceTest` 4/4.
- 2026-07-31: Split the `sites` source task bucket into standalone site workspaces by checklist path/filename. `Book with Benji`, `Keystroke Lock`, `One and Only Benji`, `Starter Template`, `WA-AAS`, `Your HVAC Info`, and `Your Solar Info` each have their own workspace; Lead Caravan site tasks merge into the existing `lead-caravan` workspace alongside central Scrolls Knowledge Base tasks. The PM task filter copy now uses the generic "Workspace" label instead of "App workspace".
- 2026-07-31: Regenerated static PM Scrolls indexes with `bun run --cwd apps/project-management-app/src/app sync:scrolls -- --skip-postgres`; output reported 24,379 codebase tasks from 386 checklist files. Readback found 21 workspaces, 21 `sites` documents, no generic `sites` workspace, and site-document workspace counts: `bookwithbenji=1`, `keystroke-lock=1`, `lead-caravan=14`, `oneandonlybenji=1`, `_starter-template=1`, `wa-aas=1`, `yourhvacinfo=1`, `yoursolarinfo=1`. The merged `lead-caravan` workspace now contains 11,673 tasks across 58 checklist files.
- 2026-07-31: Site workspace verification passed: `bun test app/lib/scrolls-tasks.test.ts app/logic/projectOverviewDashboard.test.ts app/projects-docs-scrolls-verification.test.ts` from `apps/project-management-app/src` returned 8 pass / 0 fail / 131 expectations. Backend focused proof passed from `services/chat/chat-gateway` with `GRADLE_BUILD_ROOT_DIR=/tmp/wa-aas-gradle-proof-scrolls-site-workspaces GRADLE_USER_HOME=/tmp/wa-aas-gradle-home GRADLE_OPTS='-Dorg.gradle.jvmargs=-Xmx6g -XX:MaxMetaspaceSize=1g --enable-native-access=ALL-UNNAMED' ./gradlew --no-daemon --max-workers=2 --project-cache-dir /tmp/chat-gateway-gradle-project-cache-scrolls-site-workspaces :test --rerun-tasks --tests chat.gateway.projects.ScrollsTasksTest --tests chat.gateway.projects.ScrollsDocsServiceTest --tests chat.gateway.projects.ScrollsTaskCollaborationServiceTest`; it completed `BUILD SUCCESSFUL in 10m 17s`, with JUnit XML showing all three targeted test classes at 4/4.
- 2026-07-31: App lint remained green with the same pre-existing 16 warnings and 1 info. `bun run --cwd apps/project-management-app/src/app check-types` remains red on existing unrelated Projects payload/workflow/import-meta/schema-pack/missing-dependency diagnostics, with no touched Scrolls files listed. Targeted app import scan found no forbidden app-to-service import, and scoped `git diff --check` passed. `bun run check:repo-structure` emitted only its script banner and was interrupted after roughly 90 seconds with no diagnostics; it is not claimed green.
- 2026-08-01 (owner `pm-burndown-wave1-task-tracker`): Closed the Codebase Tasks disclosure accessibility gap that row 44 of the sibling collaboration checklist had recorded as "residual polish". `ScrollsTaskCollaborationPanel.tsx` now exports `scrollsTaskCollaborationPanelId` and `scrollsTaskDisclosureAttributes`; the panel `<section>` carries that id plus `aria-busy={isSaving}`, and `ScrollsTaskTracker.tsx` spreads the helper onto the Collaborate button. Two real defects fixed: (a) the disclosure had `aria-expanded` but no `aria-controls`, and because the panel is conditionally mounted, `aria-controls` is emitted **only** while expanded so a collapsed row never carries a dangling IDREF; (b) every Collaborate button had the identical accessible name "Collaborate" across up to 200 rendered rows — it now reads `Collaborate on task at <document> line <n>`, keeping "Collaborate" as the prefix for WCAG 2.5.3 Label in Name. Deliberately **not** added: `aria-pressed` on claim/release. That button already swaps its label between "Claim task" and "Release", and WAI-ARIA APG directs authors not to combine a changing action label with `aria-pressed`; adding it would double-announce and contradict the visible text.
- 2026-08-01: New behavioural accessibility coverage at `apps/project-management-app/src/app/project_mangement_components/ScrollsTaskDisclosureA11y.test.tsx` — 5 tests / 19 expectations, green. Measured finding: this app has **no** RTL/jsdom harness, but `react-dom/server`'s `renderToStaticMarkup` renders both `ScrollsTaskTracker` and `ScrollsTaskCollaborationPanel` under `bun test` (verified by spike). The tests therefore assert on **emitted HTML attributes**, not on component source text — unlike the pre-existing `projects-wcag-accessible-names.test.ts`, which self-describes as "source-level assertions; they protect the wiring, not the rendered ... AT behaviour". Assertions were mutation-verified: forcing `aria-controls` unconditional and flattening the `aria-label` back to the bare string "Collaborate" produced `3 fail / 2 pass`; reverting restored `5 pass / 0 fail`. The expanded branch is unreachable from a static render (`expandedTaskKey` is internal state), so the proof chain is stated in the test header: helper asserted directly for both branches, rendered collapsed button asserted to match the helper attribute-for-attribute, panel rendered separately and asserted to carry the id the expanded branch points at.
- 2026-08-01: Row 57 check sweep. **Green:** focused Scrolls suite `bun test app/projects-scrolls-access-policy.test.ts app/projects-docs-scrolls-verification.test.ts app/lib/scrolls-tasks.test.ts app/lib/scrolls-docs.test.ts app/logic/projectScrollsSections.test.ts app/project_mangement_components/ScrollsTaskDisclosureA11y.test.tsx` from `apps/project-management-app/src` → 28 pass / 0 fail / 1,250 expectations. Projects contract package → `bun test src/index.test.ts src/scrolls-task-collaboration.test.ts` 18 pass / 0 fail / 274 expectations and `bun run check-types` RC=0. Biome on the three touched files → "Checked 3 files, No fixes applied", zero diagnostics. Targeted boundary scan of the touched files for `services/**`, `@wa-aas/*-service`, and `apps/subapps` imports → no matches; hardcoded hex/px scan → no matches.
- 2026-08-01: Row 57 check sweep, **red legs, all measured as outside this partition.** App-wide `bun run --cwd apps/project-management-app/src/app lint` now exits 1 with 2 errors / 19 warnings / 1 info; both errors are `lint/correctness/useExhaustiveDependencies` in `app/store/ProjectContext.tsx`, which this wave did not touch. This is drift against the 2026-07-31 evidence line above (which recorded exit 0 with 16 warnings) and was introduced by a concurrent session in this shared tree. `bun run check:ui-boundaries` exits 1 on 2 violations, in `apps/app-shell-app/src/sandbox/...` and `apps/creative-app/src/app/features/...`; zero PM paths, and this too is drift against the 2026-07-22 evidence line recording it green. `bun scripts/quality/check-boundaries.mjs` did not complete within a 240s timeout and is **not** claimed. `bun run check:repo-structure` was **not** run: it is a measured host defect on this bind mount (interrupted at 15 min, ~90 s, and ~2 min in the evidence lines above), so it stays a named blocker rather than a silent omission.
- 2026-08-01: `check-types` delta method and result. Captured `bun run --cwd apps/project-management-app/src/app check-types` before and after the change and diffed the sorted output rather than comparing raw counts, because the package is red at baseline and a concurrent session is moving that baseline. The new test file initially added exactly one diagnostic (`ScrollsTaskDisclosureA11y.test.tsx(145,12): TS2339 Property 'replace' does not exist on type 'never'`, from `String.match(...) ?? []` widening to `never[]`); it was fixed with an explicit `string[]` annotation and the re-run diff shows that line as the **only** change. Final run: 28 error lines remain, and `grep -E "ScrollsTaskTracker|ScrollsTaskCollaborationPanel|ScrollsTaskDisclosureA11y|ScrollsLibraryPage|projectScrollsSections"` over the output returns **zero** matches. Net delta introduced by this wave: **0**.
- 2026-08-01: Row 59 documentation landed. `apps/project-management-app/README.md` gained a "Codebase task ownership boundary" subsection: a two-row owner table (Markdown owns task identity/text/marker/path/line and is read-only from the app; PostgreSQL owns workflow status/assignee/comments/version/activity), the `sourceStatus` vs effective `status` rule stated as a boundary invariant rather than a display detail, a pointer to the ADR, the disclosure ARIA contract with its test, and an explicit known-red baseline warning telling future readers to judge `check-types` by delta and that `check:repo-structure` is not a usable gate on this host. `apps/project-management-app/SCROLLS_ACCESS_POLICY.md` gained a "Task collaboration state" section covering the six rules the prior policy did not state at all: Markdown-only task identity with no write path, PostgreSQL-only collaboration state, effective-vs-source status kept separately representable, session-derived actor/tenant with no user id accepted from a request body, comment bodies as workspace content that never enters a generated static artifact, and the read-only-by-construction static fallback.
- 2026-08-01: Row 58 (browser/runtime proof) deliberately **left open**. Blocker unchanged from the 2026-07-22 line above and re-confirmed as still governing: the requested checkout is not what the running `wa-aas-project-management` container mounts, so no runtime observation from this host is proof of this source tree. Compounding blocker recorded on the sibling collaboration checklist: the App Shell gate on port 3000 cannot be driven with two distinct authenticated sessions, and port 3003 bypasses that gate. No source-level result in this wave is offered as runtime proof.
- 2026-08-01: Accessibility check leg of row 57, run rather than inferred. `timeout 300 bun scripts/quality/lint-all-apps.mjs --a11y --app project-management-app` → `project-management-app ... 428 files, 0 error(s), 0 warning(s)`, RC=0. This is the repo's only a11y enforcement target (`lint:apps:a11y`) and it force-enables all 37 Biome a11y rules across the full app tree, not just `src/app`. Scoped with `--app` so the run covers this owner's app rather than all 12. The pre-existing a11y-adjacent test also still passes: `bun test app/projects-wcag-accessible-names.test.ts` → 10 pass / 0 fail / 46 expectations, so no existing accessibility assertion regressed under the ARIA changes. Caveat kept explicit: a green Biome a11y run is static-rule evidence, not screen-reader evidence; the disclosure's actual announcement behaviour is unproven and belongs to the still-open runtime row.
- 2026-08-01: Row 57 is **left open** rather than claimed. Five of its named legs are red or unrun: app-wide `lint` exits 1 (2 pre-existing `useExhaustiveDependencies` errors in `app/store/ProjectContext.tsx`), `bun scripts/quality/check-boundaries.mjs` timed out at 240 s, `bun run check:repo-structure` is a measured host defect and was not attempted, the app-local full `test` suite was **not** re-run this wave (only focused files were), and backend focused Kotlin tests were not re-run — this wave touched no `.kt`, so the 2026-07-31 `BUILD SUCCESSFUL` runs above stand, but they are prior evidence and not a fresh measurement. The accessibility, focused-test, contract, and touched-file lint/type legs are green as recorded above.
