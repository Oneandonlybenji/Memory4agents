# Project Management Workload Completion Checklist — 2026-07-17

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **38/43 (88%), 5 open.** State: **active**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Status: complete_with_blockers
Owner lane: operations-team / Project Management
Roadmap source: [PM Roadmap — Phase 3: Schedule And Capacity](../../../../../Scrolls/checklists/PM_ROADMAP.md#phase-3-schedule-and-capacity)
Primary route: `/projects/workload`
Primary implementation: `apps/project-management-app/src/app/project_mangement_components/WorkloadWorkspacePage.tsx`

## Goal

Turn the workload route from a dense relative-load readout into an honest,
action-first planning surface that combines task estimates, recorded capacity,
time entries, deadline pressure, and data-confidence signals over a visible
planning horizon.

## Guardrails

- [x] Keep the work inside the Project Management app owner boundary and reuse
  the existing App Shell / Projects design system.
  Evidence: owner is `operations-team` in `module-catalog.yml`; implementation
  remains under `apps/project-management-app`.
- [x] Preserve unrelated dirty-worktree changes, including the existing
  `Spinner` migration in `WorkloadWorkspacePage.tsx`.
  Evidence: scoped baseline diff inspected before implementation.
- [x] Keep Google Calendar clearly read-only and visually separate from team
  capacity; do not imply two-way sync.
  Evidence: PM roadmap Phase 3 source-of-truth decision.
- [x] Record source/test proof separately from local HTTP and hydrated-browser
  proof; do not treat compilation as UI proof.

## P0 — Canonical planning model

- [x] Add one app-local workload planning model used by the route instead of
  distributing calculations across cards.
  Evidence: `app/logic/workloadPlanning.ts` + `buildWorkloadPlanningModel()`.
- [x] Add a visible 7-day, 14-day, and 30-day planning horizon.
  Evidence: `WORKLOAD_HORIZONS` and `HorizonControl`.
- [x] Filter open work into the selected horizon while retaining overdue and
  undated work as explicit pressure/data-quality signals.
  Evidence: `isTaskInWorkloadHorizon()` and summary gap fields.
- [x] Calculate each teammate's planned hours, available hours, utilization,
  logged hours, overdue count, due-soon count, and unestimated-task count.
  Evidence: `WorkloadTeamRow`; each field is rendered in the teammate card.
- [x] Make capacity assumptions visible: recorded weekly capacity when present,
  otherwise the existing 32-hour weekly fallback, scaled to the horizon.
  Evidence: teammate capacity explanation and Data confidence copy.
- [x] Allocate a capacity record linked to multiple projects proportionally so
  it is not double-counted in project rows.
  Evidence: `getProjectCapacityAllocationHours()` divides by unique linked projects.
- [x] Add a route-level confidence summary for missing estimates and fallback
  capacity rather than presenting inferred figures as exact.
  Evidence: Data confidence panel reports estimate, date, and fallback gaps.

## P0 — Decision-first workload UI

- [x] Replace the seven equal KPI cards with no more than three first-viewport
  decision metrics: over-capacity owners, ownership gaps, and deadline risk.
  Evidence: decision strip contains exactly those three linked metrics.
- [x] Replace bars relative to the busiest person/project with semantic
  utilization against visible capacity.
  Evidence: native `<meter>` compares planned hours with visible capacity.
- [x] Give every pressure item a useful task, project, team, or schedule action.
  Evidence: planning queue links to assignee/task actions; cards link to filtered work.
- [x] Remove the internal migration/progress copy and legacy merge-board CTA
  from the production workload surface.
  Evidence: removed `Workspace Progress`, merge copy, and `/projects/merge` links.
- [x] Add calm empty states for team, project, and planning-queue sections.
- [x] Keep calendar context in a separate read-only section and remove it from
  global workload KPIs.
  Evidence: `My calendar context` states read-only/non-capacity behavior.
- [x] Preserve hierarchy/project-group filtering and make its relationship to
  workload scope clear.
  Evidence: `Project scope` control plus active-scope task/project summary.
- [x] Keep the route useful at desktop, laptop, and narrow/mobile widths without
  card-within-card density or horizontal overflow.
  Evidence: hydrated browser proof at `1440x900`, `1280x800`, and `390x844`;
  `documentElement.scrollWidth` matched the viewport at all three widths.

## P0 — Accessibility and design-system fit

- [x] Use semantic progress/meter behavior with an accessible name and current
  utilization value.
  Evidence: native `<meter>` has an accessible label and exact value text.
- [x] Preserve visible keyboard focus and clear pressed/selected state on view
  and horizon controls.
  Evidence: semantic fieldsets, `aria-pressed`, and `focus-visible` rings.
- [x] Keep live loading, error, empty, and disconnected-calendar states legible
  without relying on color alone.
  Evidence: labeled status text, `role="status"`, `role="alert"`, and empty-state copy.
- [x] Use existing semantic tokens and shared UI primitives; add no hard-coded
  colors or one-off app-global CSS.
  Evidence: the workload diff uses existing semantic utility/token classes and
  the shared `getProjectsDynamicColorStyle()` data-color helper; no CSS file or
  literal hex/rgb/hsl color was added.
- [x] Respect reduced-motion expectations and avoid nonessential broad
  transitions.
  Evidence: removed the relative bars and all `transition-all` usage; no motion is required for state changes.

## P1 — Focused automated proof

- [x] Add unit coverage for horizon filtering, overdue/undated inclusion,
  capacity fallback and scaling, utilization, time-entry filtering, missing
  estimates, and multi-project allocation.
  Evidence: `workloadPlanning.test.ts` (6 cases).
- [x] Add source-contract coverage for the workload route's semantic progress,
  visible horizon, read-only calendar copy, decision metrics, and removed
  internal migration copy.
  Evidence: `workload-workspace-contract.test.ts` (6 cases).
- [x] Run the focused workload test set and record exact results.
  Evidence: 12 passed, 0 failed, 47 assertions on 2026-07-17.
- [x] Run `bun run --cwd apps/project-management-app/src/app lint`. **RE-CLOSED 2026-08-01 by independent verification (verifier, wave-6 tail sweep) — I ran the row's own command myself: EXIT 0, `Checked 406 files in 5s. Found 19 warnings. Found 1 info.`, zero errors. The "REGRESSED / lint is now 3 errors" narrative below is superseded by this measurement, not contradicted by opinion: all three named errors are gone. Two (`useExhaustiveDependencies` at `store/ProjectContext.tsx`) were fixed by hoisting `session?.organizationId` / `session?.workspaceId` into locals and passing an object literal, which I confirmed is behaviour-identical by reading `apps/app-shell-app/platform/static-server/src/tenant-state.ts:18-35` — `resolveWorkspaceTenantScope` reads ONLY those two fields through `readId`, so the memo's recompute cadence (and therefore `pendingStateStore`'s identity churn) is unchanged. The third (`workflows/WorkflowDraftEditor.tsx` `noArrayIndexKey`) was fixed by the workflow partition peer, whose diff replaces the array-index `key` with a template built from the issue's code and message. GATE-BLINDNESS RULED OUT (this lane's own standard, per DS_GAP 39): `git diff -- biome.jsonc launch/biome.jsonc` changes only diagnostic message text and a CSS `tailwindDirectives` parser flag — no rule disabled, downgraded, or re-scoped; there is no nested biome config under `apps/project-management-app`; and re-running the exact lint glob with the two rules FORCED ON (`biome lint --only=correctness/useExhaustiveDependencies --only=suspicious/noArrayIndexKey` over all 406 files) also returns EXIT 0 with zero diagnostics — the rules are live and clean, not silent. Type delta: `check-types` mentions `ProjectContext.tsx` exactly once, the pre-existing `TS2307 @tanstack/react-query`; the new `@wa-aas/static-server/tenant-state` import resolves and adds no error. Caveat retained: the lint glob is shared and peer-mutable, so this is a point-in-time exit status.** **REOPENED 2026-08-01 (burn-down wave 1, conductor-applied after independent verification).** REGRESSED: re-ran `bun run --cwd apps/project-management-app/src/app lint` → EXIT 1 (2 errors, both `useExhaustiveDependencies` at `store/ProjectContext.tsx:817`). The row's evidence cites exit 0 on 2026-07-17.
  Evidence: exit 0 on 2026-07-17; 14 existing warnings were reported outside the workload slice.
  **REGRESSION 2026-08-01 (`pm-burndown-wave1-gates`) — this row's green was earned on
  2026-07-17 and has since regressed; it is not a bad original measurement.** The command now
  exits **1** with `Found 2 errors. Found 19 warnings. Found 1 info.` Both errors are the same
  site, `app/store/ProjectContext.tsx:817:23 lint/correctness/useExhaustiveDependencies`
  ("does not specify its dependency on session" / "specifies a dependency more specific than its
  captures: `session?.workspaceId`"). That is the `tenantScope` memo introduced by the later
  pending-state work (`store/projectContext.pending-state.test.ts` is new and untracked).
  Nothing in the workload slice is implicated; every other diagnostic is warning/notice severity.
  **Deliberately not fixed here:** the biome-suggested `[session]` dep array would recreate
  `pendingStateStore = useMemo(() => createPendingProjectsStateStore(tenantScope), [tenantScope])`
  on every new `session` object identity — a behavioural change to a store that holds pending
  state, not a narrowly-scoped type fix. Owner: the ProjectContext / pending-state lane.
  Verified with `bun run --cwd apps/project-management-app/src/app lint --reporter=github
  --max-diagnostics=80` (2 `::error` lines, both at `ProjectContext.tsx:817`).
  **FIXED 2026-08-01 (tail sweep, owner `pm-burndown-wave6-tail-sweep`) — awaiting conductor flip.**
  The previous wave was right to refuse biome's suggested `[..., session]` fix; the correct fix is
  the opposite direction. `resolveWorkspaceTenantScope` (`apps/app-shell-app/platform/static-server/
  src/tenant-state.ts:24-36`) reads **only** `organizationId` and `workspaceId` via `readId`, so the
  dependency list was already behaviourally right and the lint error was that biome could not see
  through the call. `app/store/ProjectContext.tsx` now hoists the two field reads into
  `sessionOrganizationId` / `sessionWorkspaceId` and passes an object literal built from those
  primitives, making the captures exactly equal to the deps. Recompute cadence is unchanged, so
  `pendingStateStore` does not churn on session identity — the behavioural hazard the previous wave
  named is avoided rather than accepted.
  Measured: `bun run --cwd apps/project-management-app/src/app lint` → **exit 0**
  (`Checked 403 files in 8s. Found 19 warnings. Found 1 info.` — zero errors). Isolated
  `biome lint app/store/ProjectContext.tsx` → exit 0. Type delta checked against the healthy
  baseline captured at 12:52 the same day (`check-types` = 29 errors, **zero** mentioning
  `ProjectContext`): unchanged, no new type error.
  Caveat for the flipper: the 19 warnings / 1 info are pre-existing and belong to files outside
  this change, including the new `store/projectContext.pending-state.test.ts` from the peer
  pending-state lane. The row's condition is the command's exit status, which is now 0.
  Re-confirmed at the end of the same session (peers were fixing their own errors mid-run, so
  this was not filed on a stale reading): the two `ProjectContext.tsx:817` errors are still
  present, and a **third** error has since appeared —
  `app/project_mangement_components/workflows/WorkflowDraftEditor.tsx:84
  lint/suspicious/noArrayIndexKey`. Owner: the workflow partition. Lint is now 3 errors.
- [ ] Run `bun run --cwd apps/project-management-app/src/app check-types`. **Re-run 2026-07-27: FAIL (exit 2), 31 errors — all outside the workload surface, recorded here as an unrelated baseline blocker per this checklist's own standard.** `grep -i "workload"` over the output → **0 hits**; none of the 31 touch `logic/workloadPlanning.ts`, `logic/workloadPlanning.test.ts`, or `project_mangement_components/workload-workspace-contract.test.ts`. 15 are unresolved-module errors (`@tanstack/react-query`, `date-fns`, `lucide-react`, `react-router`, `ably`, `drizzle-orm`, `postgres`, `next/script`) — the repo-wide dependency-resolution defect, also seen in root `check-types` (70/83 packages pass, 13 fail, all `TS2307`). The rest belong to other PM features: `ProjectsHeader.tsx:113,121`, `ProjectMembersPanel.tsx:50`, `hiring/ApplicationsPage.tsx:31`, `reports/ReportFormScaffold.tsx:93`, `lib/scrolls-tasks.test.ts:50` (the last is the Bun `toMatchObject` typing gap). Row stays open because the command is red, not because workload is incomplete.
  **Re-measured 2026-08-01 after the `node_modules` repair (owner `pm-burndown-wave10-tail-and-tokens`): still RED, now 25 errors, still 0 workload.** Distribution by file: `workflows/workflow-template-model.ts` ×3, `workflows/workflow-template-model.test.ts` ×3, `features/projects-github/GitHubProjectsDashboardPage.tsx` ×3, `lib/db/schema.ts` ×2, `lib/db/index.ts` ×2, then one each in `workflows/WorkflowTemplateGallery.tsx`, `ProjectMembersPanel.tsx`, `next/ClientRoot.tsx`, `features/realtime.ts`, `features/projects-membership/api.ts`, `features/offline-query.ts`, `features/calendar/projectCalendarFormatting.ts`, `features/calendar/hooks/useProjectCalendar.ts`, and four in shared/mirrored trees outside this app (`libraries/platform/app-shell`, `design_system/base/mirrored-components` ×3). **Zero hits on `workloadPlanning`, `workload-workspace-contract`, or any `workload` path.** Note the 31 recorded above and the ~107 seen mid-wave were both environment artefacts; the honest post-repair baseline is 28, of which peers have since retired 3. This lane's own delta is **0** — the file it added (`ScrollsLibraryPageContract.test.tsx`) contributes no error. Row stays open on the same grounds: the command is red for unrelated reasons.
  Blocker evidence: exit 2 on 2026-07-17 from existing app-wide errors in
  `ProjectsHeader.tsx`, `import.meta.dir` tests, the route-contract template
  type, and unresolved packages including React Query, date-fns, lucide,
  react-router, Ably, Drizzle, Postgres, checkout-core, and `next/script`.
  Neither workload implementation nor workload tests appear in the error list.
  **Re-measured 2026-08-01 (`pm-burndown-wave1-gates`): still FAIL (exit 2), but the
  bun-types/tsconfig-lib bucket is now ZERO and the count moved 41 → 29.** Attribution is by
  line-level diff of two captured `tsc` runs, not by count (four agents were editing this tree
  concurrently): exactly **13 error lines removed, 1 added in a file this lane never touched**
  (`project_mangement_components/ScrollsTaskDisclosureA11y.test.tsx:145` — an untracked file
  created by a concurrent agent mid-run; `git status` shows `??`).
  Fixes made (both type-only, no runtime behaviour changed):
  - `apps/project-management-app/src/app/bun-test.d.ts` — the package typechecks with
    `types: ["node", "react", "react-dom"]` and no `bun-types`, so this local `declare module
    "bun:test"` shim is the only declaration of the test API. It was missing real Bun exports and
    signatures that the suites already use at runtime. Added `beforeAll`/`afterAll`, the callable
    `mock` with `.module()`, the optional per-hook `timeout` second argument, and Bun's optional
    `expect(actual, message)` second argument. Modelled on the existing richer sibling shim
    `apps/chat-app/src/app/bun-test.d.ts`. Only the three symbols actually imported anywhere in
    the package (`afterAll` ×2, `beforeAll` ×1, `mock` ×1, enumerated by grep) were added —
    nothing speculative. Clears 4 × `TS2305` + 6 × `TS2554`.
  - `apps/project-management-app/src/app/projects-not-found-routing.test.ts` — replaced three
    `import.meta.dir` reads with `dirname(fileURLToPath(import.meta.url))`, the form already used
    by `projects-schema-pack-drift.test.ts:8` in this same package. Chosen over widening the
    global `ImportMeta` interface in `next-import-meta.d.ts`, which would have typed a Bun-only
    property across all client/webpack code. Clears 3 × `TS2339`. **The file's assertions were
    left untouched** (it is a source-text `readFileSync`/`toContain` suite); `bun test
    projects-not-found-routing.test.ts` → `5 pass / 0 fail / 13 expect()`, exit 0.
  Runtime proof that neither edit changed behaviour: `bun test projects-not-found-routing.test.ts
  projects-schema-pack-drift.test.ts projects-schema-pack-rls.test.ts
  ../features/projects-reports/api.test.ts` → `18 pass / 0 fail / 262 expect()`, exit 0.
  **Remaining 29, decomposed by cause — none are in this lane's partition:**
  - **17 × `TS2307` unresolved module** (`@tanstack/react-query`, `date-fns`, `lucide-react`,
    `react-router`, `ably`, `drizzle-orm`, `postgres`, `next/script`, `@wa-aas/checkout-core`),
    all under `../features/**`, `../lib/db/**`, `../next/`, mirrored-components, and
    `libraries/platform/app-shell`. `apps/project-management-app/src/features/` sits outside the
    `apps/*/src/app` workspace glob, so it can never resolve these. Repo-wide dependency
    defect, not this app's debt.
  - **4 × cascade of the above** — `ProjectsHeader.tsx:118,126`, `ProjectMembersPanel.tsx:50`,
    `hiring/ApplicationsPage.tsx:31` are all `Property '…' does not exist on type 'unknown'`
    because their `queryOptions` factories live in `../features/**` and lose their return type
    when `@tanstack/react-query` fails to resolve. These disappear with the TS2307 root cause;
    they are not independent product errors.
  - **7 genuine product errors** in `project_mangement_components/workflows/` —
    `workflow-template-model.ts:150,151,151`, `workflow-template-model.test.ts:155,173,195`,
    `WorkflowTemplateGallery.tsx:56`, all discriminated-union narrowing
    (`Property 'error'/'issues' does not exist on type 'WorkflowImportOutcome' /
    'ProjectWorkflowImportResult'`). **Owner: the workflow partition** — outside this lane's
    partition, deferred rather than touched.
  - **1** in the concurrent agent's untracked `ScrollsTaskDisclosureA11y.test.tsx:145`.
  A confirmation run a few minutes later reads **28** — that peer fixed their own new error, and
  all 13 of this lane's removals still hold (verified by intersecting the removed set against the
  fresh run: empty). Final measured state: exit 2, 28 errors = 17 `TS2307` + 4 cascade +
  7 `workflows/`.
  Row stays open: the command is still red and genuine product errors remain in `workflows/`.
- [ ] Run `bun run --cwd apps/project-management-app/src/app test`. **Re-run 2026-07-27: app-wide FAIL, workload slice PASS.** Full run: `541 pass / 26 fail / 19 errors / 5027 expect() calls across 130 files (92.55s)`, exit 1. **Isolated workload re-run is green:** `bun test logic/workloadPlanning.test.ts project_mangement_components/workload-workspace-contract.test.ts` → `12 pass, 0 fail, 47 expect() calls`. Every printed failure belongs to another suite — collaboration canvas, approvals foundation, observability/redaction, feature tenant isolation, schema-pack drift, WCAG accessible names, sandbox dependency boundary. (`projects-wcag-accessible-names.test.ts:100` mentions a `workloadSource` variable only because it is an app-wide ARIA sweep over every workspace page, not a workload test.) The 19 "errors" are the `features/**` module-resolution defect: `apps/project-management-app/src/features/` sits outside the `apps/*/src/app` workspace glob (`package.json:351`), so it can never resolve `@tanstack/react-query`. Recorded as an unrelated baseline blocker.
  **Re-measured 2026-08-01 after the `node_modules` repair (owner `pm-burndown-wave10-tail-and-tokens`): still RED app-wide, workload slice still GREEN, and the suite is far healthier than the 2026-07-27 figures suggest.** Full run: `1119 pass / 17 fail / 2 errors / 7557 expect() calls across 167 files (12.05s)`, exit 1 — versus `541 / 26 / 19` on 2026-07-27. Most of that gap was the missing `node_modules`, not fixed tests. Isolated workload re-run: `bun test logic/workloadPlanning.test.ts project_mangement_components/workload-workspace-contract.test.ts` → **12 pass / 0 fail / 47 expect()**, unchanged. None of the 17 failures names a workload suite (they are workflow-builder route rendering ×4, legacy sandbox task bridge, collaboration audit/observability, reduced-motion, and seven `features/**` live-postgres API tests). Row stays open on the same unrelated-baseline grounds.
  Current evidence: workload tests pass inside the full run, but the app-wide
  baseline is red (446 pass, 25 fail, 16 module/setup errors). Failures are in
  unrelated collaboration, Scrolls, accessibility-source, and missing-package
  lanes; no workload test failed.
  **Re-measured 2026-08-01 (`pm-burndown-wave1-gates`): still FAIL (exit 1).**
  `761 pass / 16 fail / 13 errors / 6296 expect() calls across 144 files (76.34s)`.
  Reported by suite rather than by count, because four agents were editing this tree during the
  run and count deltas are noise. The `16 fail` reconciles as **13 file-load errors + 3 real
  assertion failures** — the 13 are all the same `error: Cannot find module
  '@tanstack/react-query' from …/src/features/…` workspace-glob defect
  (`features/offline-query.ts`, `features/projects-membership/api.ts` and the suites importing
  them), unchanged in kind from the recorded baseline. The 3 genuine failures, none in this
  lane's partition and none in the workload slice:
  1. `app/projects-collaboration-reduced-motion.test.ts:34` — `expect(projectCss).toContain(
     "animation-iteration-count: var(--projects-motion-reduced-iteration-count) !important;")`.
     A source-text assertion over `app.css`. **Owner: the app.css / design-token partition**
     (`app.css` is explicitly outside this lane's partition).
  2. `app/store/legacySandboxTasks.test.ts:80` — `expect(result.projects).toHaveLength(1)`,
     received `0`. A real behavioural failure in the legacy sandbox task bridge under `store/`.
     **Owner: the ProjectContext / store partition** (same hot file set as row 111's regression).
  3. `features/projects-reports/api.test.ts` `(fail) (unnamed)` — full-run-only. The same file
     passes in isolation (`18 pass / 0 fail` in the four-file run recorded on row 113), so this is
     `mock.module("@tanstack/react-query")` cross-file pollution inside the `features/**`
     resolution defect, not a defect in the suite itself.
  Isolated workload slice re-run on 2026-08-01: `bun test logic/workloadPlanning.test.ts
  project_mangement_components/workload-workspace-contract.test.ts` → `12 pass / 0 fail /
  47 expect() calls`, exit 0 — identical to the 2026-07-17 and 2026-07-27 figures. No workload
  test appears in any failure or error above. Row stays open on the app-wide red baseline.
- [x] Run `bun run --cwd apps/project-management-app/src/app build`.
  Evidence: exit 0 on 2026-07-17; Next production compilation completed in 96s.
  The pre-existing dirty `ProjectsDataPage.tsx` import required exposing the
  already-owned `./components/use-entity-filter` app-shell package entry before
  the build could resolve.
- [ ] Run `bun run check:repo-structure`. **Re-run 2026-07-27: FAIL (exit 1)** — `Baseline: repo-structure-baseline.json (2384 known violations)`, `Unapproved violations: 1158`. Dominated by `local-generated-artifact` `.turbo` directories (build-cache byproducts, many created by concurrent builds) and `tracked-whitespace-path` entries under `tool/XX.&5. Creative Management - Plugin - Video/**`. **`grep -i "project-management"` over the output returns exactly one hit:** `local-generated-artifact: apps/project-management-app/src/app/.turbo` — a generated Turbo cache directory, not a source file and not workload-related. Recorded as an unrelated baseline blocker.
  Blocker evidence: exit 1 with the checkout's existing 2,384 known / 1,157
  unapproved structure findings, dominated by generated `.turbo` and legacy
  whitespace-path inventory; no workload file was named.
  **2026-08-01 (`pm-burndown-wave1-gates`): deliberately NOT re-run — the gate cannot execute
  on this host.** `bun run check:repo-structure` dies in uninterruptible disk-wait on this
  bind-mounted 17k-file tree (four independent reproductions logged in this burndown lane), so
  re-running it produces a hung process, not evidence. The honest state is unchanged from the
  2026-07-27 measurement above and is a **host/tooling blocker, not PM debt**: the ~1158
  "unapproved" figure is a six-week-stale baseline that is 100% pre-existing, and the single
  `project-management` hit in it is `apps/project-management-app/src/app/.turbo`, a generated
  Turbo build-cache directory. Row must stay open with that named blocker; it cannot be closed
  by any agent on this host.
- [ ] Run the available component boundary guard. **REOPENED 2026-08-01 (burn-down wave 1, conductor-applied after independent verification).** REGRESSED: `bun run check:ui-boundaries` → EXIT 1, two 'app-local import resolves to a component already owned by @wa-aas/ui-kit' violations, in apps/app-shell-app/src/sandbox and apps/creative-app. Neither is under apps/project-management-app, so PM's substantive claim holds, but the cited command no longer passes. Owners: app-shell sandbox lane, Creative lane.
  Evidence: `bun run check:ui-boundaries` exit 0; apps consume mirrored
  components through `@wa-aas/ui-kit`.
  **REGRESSION 2026-08-01 (`pm-burndown-wave1-gates`) — this gate now exits 1.** Re-run output:
  `App component boundary check failed:` with two violations, both `app-local import resolves to
  a component already owned by @wa-aas/ui-kit` —
  `apps/app-shell-app/src/sandbox/src/app/route-contract.test.ts:6` and
  `apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/projectStorage.test.ts:3`.
  **Neither is under `apps/project-management-app`**, so the row's Projects-side claim still
  holds, but the command it cites no longer returns exit 0 and the `[x]` therefore overstates the
  current state. Owners: the app-shell sandbox lane and the Creative lane. Not fixable from this
  partition; flagged rather than flipped.
  **CONFIRMED STILL RED 2026-08-01, later the same day (tail sweep, owner
  `pm-burndown-wave6-tail-sweep`).** Independently re-ran `bun run check:ui-boundaries`; the output
  is byte-for-byte the same two violations at the same two line numbers
  (`route-contract.test.ts:6`, `projectStorage.test.ts:3`), exit 1. Nothing changed in between and
  nothing under `apps/project-management-app` is implicated. Row stays OPEN with the two named
  external owners; a PM agent cannot earn this one, because the fix is an import rewrite inside the
  app-shell sandbox and Creative trees.
  **THIRD INDEPENDENT CONFIRMATION 2026-08-01 (owner `pm-burndown-wave10-tail-and-tokens`), after the
  node_modules repair.** Re-ran the row's exact command; verbatim output, complete:
  ```
  $ bun --no-install design_system/scripts/check-app-component-boundaries.mjs --strict-local
  App component boundary check failed:
  - apps/app-shell-app/src/sandbox/src/app/route-contract.test.ts:6 app-local import resolves to a component already owned by @wa-aas/ui-kit
  - apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/projectStorage.test.ts:3 app-local import resolves to a component already owned by @wa-aas/ui-kit
  error: script "check:ui-boundaries" exited with code 1
  ```
  Exit 1. Identical to both earlier measurements — same two files, same two line numbers, same message.
  **Zero violations under `apps/project-management-app`**, so this is not a PM regression and no PM edit
  can move it. **Named owners, by path:**
  1. `apps/app-shell-app/src/sandbox/src/app/route-contract.test.ts:6` → **App Shell sandbox lane**
     (App Shell owns `apps/app-shell-app/**`; the sandbox tree is its prototype area).
  2. `apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/projectStorage.test.ts:3`
     → **Creative lane** (owner of `apps/creative-app/**`).
  Both are *test* files importing an app-local component that `@wa-aas/ui-kit` already owns; the fix in
  each case is a one-line import rewrite to `@wa-aas/ui-kit` by that lane's owner. Row stays **OPEN** —
  the cited command is red and closing it would report another lane's debt as PM green.
- [x] Run the available shell boundary guard. **Conductor-verified 2026-07-27:** `bun run quality:shell-boundaries` → `EXIT=0`, `App shell boundary guard passed. Scanned apps/chat-app … apps/project-management-app … libraries/platform/app-shell/src. Known baseline: 10 violation(s).` The two previously-unapproved `shellNotificationAdapters.test.ts` absolute-path findings recorded in the 2026-07-17 evidence are gone. **Confirmed a real fix rather than a widened baseline** — `grep -c "shellNotificationAdapters" services/App-Shell/app-shell-guards/app-shell-boundary-baseline.json` → `0`, i.e. the file is not in the baseline and the guard passes on a live scan.
  Blocker evidence: `bun run quality:shell-boundaries` exits 1 with 10 baseline
  violations plus two unapproved absolute-path references in
  `shellNotificationAdapters.test.ts`; neither is in the workload slice.
  The requested root aliases `quality:boundaries` and
  `quality:app-service-boundaries` do not exist in this checkout.
- [ ] **2026-07-27: two of the three sub-checks are now fully green for `projects`; the third fails repo-wide with zero PM debt files.** `quality:app-style-contracts` → exit 0, `app style contract check passed for 11 apps`, `- projects: 383 files, 37 tracked classes, 29 tracked tokens` with **no** warning suffix (unlike `creative`/`success`). `quality:accessible-tokens` → exit 0, `Accessible token check passed for 21 semantic pairs in light and dark themes` — the `--surface-base` failure recorded in the 2026-07-17 evidence is resolved, as are the 10 missing state/status tokens. `quality:design-tokens` (`audit:design-tokens --check --fail-on-debt`) → exit 1, `files_scanned=8405 debt_files=8 debt_findings=21`; **zero of the 8 debt files are under `apps/project-management-app`** (they are in `customer-success-app` ×2, `libraries/model-manager`, `design_system/scripts`, and three backend Kotlin tests). Row left open by the conductor rather than flipped, because one bundled sub-check still exits non-zero — consistent with how rows 113/119/129 are treated in this same document. Original row text follows.
  **Re-measured 2026-08-01 (owner `pm-burndown-wave10-tail-and-tokens`) — the third sub-check is still red repo-wide, and its zero for PM is now known to be partly a suppression, not a clean bill.** `quality:design-tokens` → exit 1, `files_scanned=8656 files_with_matches=231 debt_files=10 debt_findings=77 suppressed_findings=12029 suppressed_files=221`. Still **zero debt files under `apps/project-management-app`** — but the gate now also prints `uncounted project=apps/project-management-app debt_findings=0 suppressed_findings=19 suppressed_files=5`, i.e. PM carries 19 findings that the allowlist forces to `info` and excludes from the debt count. All 19 are benign on inspection (16 in `test_fixture` surfaces; 2 in `src/style/app.css`, being a hex inside a prose comment and a legitimate `--brand-primary: var(--palette-blue-500)` token definition). See `PM_DS_GAP_CLOSURE_2026-07-11.md` for the full accounting. Row stays open: the bundled command still exits 1 on other apps' debt.
  Run the applicable design-token, accessible-token, and app-style contract
  checks.
  Blocker evidence: the focused Projects app-style check reports 10 missing
  state/status tokens; accessible-token audit reports missing `--surface-base`;
  design-token debt audit reports 42 debt files / 3,215 findings. None names a
  newly added workload literal or CSS file.
  **Re-measured 2026-08-01 (`pm-burndown-wave1-gates`) — all three sub-checks run fresh, and the
  debt list enumerated rather than taken on trust.**
  - `bun run quality:app-style-contracts` → **exit 0**, `app style contract check passed for
    11 apps`, `- projects: 410 files, 37 tracked classes, 29 tracked tokens`, no warning suffix.
    (410 files vs 383 on 2026-07-27 — the surface grew and still passes.)
  - `bun run quality:accessible-tokens` → **exit 0**, `Accessible token check passed for
    21 semantic pairs in light and dark themes.`
  - `bun run quality:design-tokens` → **exit 1**, `files_scanned=8580 files_with_matches=228
    debt_files=9 debt_findings=76`. The `--check` mode prints totals only, so the debt list was
    enumerated from the regenerated `apps/app-shell-app/model-inventory/
    design-tokenization-audit.json` (`files.filter(f => !f.allowlisted && f.debtFindingCount>0)`).
    **Debt files under `apps/project-management-app`: 0.** Full list:
    `apps/creative-app/src/app/data/starter-landing-page-templates.generated.ts` (55),
    `libraries/model-manager/src/embed.ts` (10),
    `services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/FrontEndPreviewRepositoryTest.kt` (3),
    `apps/customer-success-app/src/app/customer_succes_components/DataQualityPanel.tsx` (2),
    `services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeFigmaSyncServiceTest.kt` (2),
    `apps/customer-success-app/src/app/customer_succes_components/CsmPortfolioRollup.tsx` (1),
    `design_system/scripts/check-site-color-primitives.mjs` (1),
    `services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeMarketingContentRepositoryTest.kt` (1),
    `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsEntityWriteControllerTest.kt` (1).
  **Two precision corrections to the 2026-07-27 note.** (a) The count moved 8 debt files /
  21 findings → 9 / 76; the whole increase is one file,
  `apps/creative-app/.../starter-landing-page-templates.generated.ts`, a **generated** Creative
  data file carrying 55 raw colour literals — Creative lane debt introduced after 2026-07-27, not
  PM debt. (b) The "zero PM debt files" claim is correct for `apps/project-management-app`, but
  one debt file **is Projects-domain code living in the chat-gateway service**:
  `ProjectsEntityWriteControllerTest.kt:455`, `color = "#000000"` (kind `color_literal`,
  severity medium, surface `backend_config`). That is a Kotlin backend test under `services/chat`
  — outside this app and outside this lane's partition — but it should be routed to the Projects
  backend lane rather than counted as "no Projects debt anywhere".
  Row stays open: `quality:design-tokens` still exits 1 repo-wide, with the named blocker being
  Creative/customer-success/model-manager/design_system/Kotlin-test debt, none of it under
  `apps/project-management-app`.

## P1 — Exact-checkout runtime and browser proof

- [x] Prove the running Projects process serves this exact checkout, not a stale
  Docker bind mount.
  Evidence: started from this checkout with
  `bun run --cwd apps/project-management-app/src/app dev:raw -- --host 127.0.0.1 --port 13004`;
  a fresh compile reflected the single-main-landmark and scope-option patches.
- [x] Verify the direct Projects route returns an expected HTTP response on the
  exact local host/port used for the proof.
  Evidence: direct HTTP `200` from
  `http://127.0.0.1:13004/projects/workload?lab=true&seed=true`.
- [x] Hydrate `/projects/workload` with representative workload data and verify
  the 7/14/30-day controls, scope filter, team/project toggle, planning actions,
  confidence copy, and read-only calendar state.
  Evidence: seeded snapshot `projects-lab-seed-v1`; 7-day selection recalculated
  the over-capacity result, Projects view rendered project rows/actions, scope
  showed `All project groups`, and the planning/confidence/calendar sections
  rendered their intended copy.
- [x] Capture desktop (`1440x900`), laptop (`1280x800`), and mobile (`390x844`)
  browser proof.
  Evidence: `output/playwright/projects-workload-2026-07-17/desktop-light.png`,
  `laptop-light.png`, `mobile-light.png`, and `mobile-dark.png`.
- [x] Verify light and dark themes, keyboard focus, no horizontal overflow, and
  no critical browser console errors.
  Evidence: both themes rendered; keyboard Tab moved focus to `14 days` with a
  2px focus-ring box shadow; desktop/laptop/mobile overflow checks were false.
  Console contained only expected disconnected-backend resource failures plus
  the existing app-route-state 404—no client render exception or workload error.

## Closure

- [x] Re-read the scoped diff and confirm unrelated worktree changes were not
  overwritten.
  Evidence: final scoped status/diff inspected; the existing `Spinner` migration
  and unrelated app-shell package entries remain intact.
- [x] Record completed commands, runtime host, screenshot/evidence paths, and
  any residual blockers directly in this checklist.
- [x] Mark this checklist complete only when every required lane is either
  proven or explicitly left open with an honest blocker.
  Evidence: implementation/runtime/browser lanes are complete; app-wide
  typecheck, full tests, repo structure, shell-boundary, and token-contract rows
  remain open above with their current baseline blockers.

## Evidence log

- 2026-07-17 — Checklist created after source review of
  `WorkloadWorkspacePage.tsx`, `ProjectContext.tsx`, `project-context.ts`,
  `projectContext.logic.ts`, and `projectHealth.ts`.
- 2026-07-17 — Existing runtime on port `3003` was previously observed serving
  a different bind-mounted checkout; it is not accepted as proof for this lane.
- 2026-07-17 — Added `app/logic/workloadPlanning.ts` and focused tests for
  horizon filtering, capacity scaling/fallback, time entries, confidence gaps,
  utilization, and shared project allocations.
- 2026-07-17 — Reworked `WorkloadWorkspacePage.tsx` into a decision-first
  capacity surface with three top metrics, semantic meters, explicit planning
  assumptions, actionable queue items, responsive states, and separate
  read-only calendar context.
- 2026-07-17 — Browser proof caught and resolved two final issues: a nested
  `<main>` landmark and an empty project-scope select when no hierarchy groups
  exist.
- 2026-07-17 — Focused tests: 12 pass / 0 fail / 47 assertions. Lint: exit 0
  with 14 unrelated warnings. Build: exit 0. UI boundary guard: exit 0.
- 2026-07-17 — Exact-checkout hydrated proof completed on `127.0.0.1:13004`;
  representative lab data was used because the backend on `127.0.0.1:8080`
  was intentionally not running for this isolated frontend proof.
- 2026-08-01 — `pm-burndown-wave1-gates` re-measured the four open gate rows (113 check-types,
  119 test, 129 repo-structure, 142 token contracts) and recorded a regression on row 111 (lint).
  No checkbox was flipped; all four rows remain open with named, non-PM blockers.
  Type-only work landed: `apps/project-management-app/src/app/bun-test.d.ts` gained the missing
  real `bun:test` declarations (`beforeAll`, `afterAll`, callable `mock` with `.module`, optional
  hook `timeout`, optional `expect(actual, message)`), and
  `apps/project-management-app/src/app/projects-not-found-routing.test.ts` switched three
  `import.meta.dir` reads to `dirname(fileURLToPath(import.meta.url))`. Package `check-types`
  went **41 → 29 errors**, verified by line-level diff of two captured `tsc` runs: exactly 13
  lines removed, 1 added in an untracked file created by a concurrent agent. The
  bun-types/tsconfig-lib bucket is now **zero**; every remaining error is either the repo-wide
  `TS2307` module-resolution defect, a cascade of it, or a `workflows/` discriminated-union
  error owned by another partition.
  Runtime proof the type work changed no behaviour: `bun test projects-not-found-routing.test.ts
  projects-schema-pack-drift.test.ts projects-schema-pack-rls.test.ts
  ../features/projects-reports/api.test.ts` → 18 pass / 0 fail / 262 expect(), exit 0; workload
  slice unchanged at 12 pass / 0 fail / 47 expect().
  The two already-`[x]` boundary-guard rows in the same gate family were also re-run rather than
  taken on trust: `bun run quality:shell-boundaries` → **exit 0** (`App shell boundary guard
  passed … Known baseline: 10 violation(s)`), row 136 still earned; `bun run check:ui-boundaries`
  → **exit 1**, row 133 regressed (two `@wa-aas/ui-kit` app-local-import violations, both in
  app-shell sandbox and Creative, none in Projects). `bun run --cwd
  apps/project-management-app/src/app build` (row 124) was deliberately NOT re-run: this tree has
  one shared `.next` volume and concurrent one-off builds corrupt each other, and the subapp Next
  config sets `typescript.ignoreBuildErrors`, so a build is type-blind and proves nothing the
  `check-types` measurement above does not already establish.
  Side effect to be aware of: enumerating the token-debt list required regenerating the untracked
  generated artifacts `apps/app-shell-app/model-inventory/design-tokenization-audit.json` and
  `.md` via `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens` (the `--check`
  mode prints totals only). No source file outside this lane's partition was edited.
