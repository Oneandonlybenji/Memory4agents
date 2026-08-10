# Projects Completion Best Practices Checklist

Last reviewed: 2026-06-11

Goal: consolidate the repo's existing Projects checklists into one execution checklist that finishes the active `apps/project-management-app` app to production best-practice standards.
(Path corrected 2026-08-01: the app was renamed to `project-management-app`; the old
`apps/project-management` directory no longer exists anywhere in the tree.)

Current checkout refresh 2026-06-11: Project Management remains transitional and registry-enabled. This checklist has 56 open / 20 done rows; broader PM app checklists have 487 open / 278 done rows. Current blockers are live `postgres-projects` data through App Shell auth, fallback/offline quarantine, credential/testing pass, workflow builder, route smoke, tenant isolation, realtime auth, rollback evidence, and public mirror synchronization.

## Checklists Reviewed

- [README](../README.md)
- [Production Launch Checklist](./PRODUCTION_LAUNCH_CHECKLIST.md)
- [Credential And Testing Pass Checklist](./CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md)
- [App Shell Production Feature Checklist](./APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md)
- [Rollback Runbook](../runbooks/ROLLBACK_RUNBOOK.md)
- [Project Management Page Checklist](../../../../../../tool/landing-page-design-system-inventory/checklists/app-pages/apps/project-management.md)
- [Project Management Component Checklist](../../../Scrolls/checklists/by-source/design_system/base/checklists/app-components/projects-components.md)
- [Project Management App Tokenization Checklist](../../../Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/project-management.md)
- [Project Management Runtime Source Checklist](../../../Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/project-management.md)
- [Project Management UI/UX P0 Need-To-Have Checklist](./PROJECT_MANAGEMENT_UI_UX_P0_NEED_TO_HAVE_CHECKLIST.md)
- [Project Management UI/UX P1 Nice-To-Have Checklist](./PROJECT_MANAGEMENT_UI_UX_P1_NICE_TO_HAVE_CHECKLIST.md)
- [Project Management UI/UX P2 Interesting-To-Have Checklist](./PROJECT_MANAGEMENT_UI_UX_P2_INTERESTING_TO_HAVE_CHECKLIST.md)
- [Project Management Collaboration Expansion Checklist](./PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md)

## Repo Facts This Checklist Is Based On

- [x] The active production app lives under `apps/project-management-app/src/app`.
- [x] The active router is `apps/project-management-app/src/app/routes.ts`.
- [ ] `apps/project-management/projects_pages` is explicitly documented as legacy and is not production evidence. **REOPENED 2026-08-01 (burn-down wave 1, conductor-applied after independent verification).** The cited path does not exist: `ls apps/project-management` → No such file or directory (the app was renamed to `project-management-app`). Re-site the citation to the real legacy location before re-closing.
  PROPOSED REOPEN 2026-08-01 (governance pass) — this `[x]` is not currently earned.
  Two defects, one of path and one of substance.

  **Path (stale):** the real committed path is
  `apps/project-management-app/projects_pages` (24 tracked files);
  `apps/project-management/` does not exist anywhere in the tree. Same rename drift
  as the legacy-exclusion row in `## Verified Local Evidence`.

  **Substance (contested):** the row asserts the folder "is not production evidence".
  The *documentation* half is true — the folder's committed `README.md` says "Do not
  use this folder as production-readiness evidence". But the same two counter-facts
  recorded on the legacy-exclusion row apply here and they bear on substance, not
  just wording:
  - `apps/project-management-app/src/style/app.css:5` carries
    `@source '../../projects_pages/**/*.{js,ts,jsx,tsx}';` — verified COMMITTED, so
    the legacy tree does feed the production Tailwind class scan. The folder is
    excluded from the router and from the typecheck program, but NOT from the
    production CSS build.
  - All 24 files including the exclusion `README.md` are deleted-but-unstaged (` D`)
    from a concurrent session, so the documenting artifact this row depends on may
    not survive the tree settling.

  NOT flipped by this pass — reopening is the conductor's decision. Resolve together
  with the legacy-exclusion row in `## Verified Local Evidence`; both rest on the
  same artifact and must not be answered differently.
  TRIAGE 2026-08-01 (wave 13): **[A]** — re-sited, still open, and the reason is now
  named precisely. The real legacy tree is `apps/project-management-app/projects_pages`
  (24 tracked files; all 24 still ` D` unstaged; `README.md` absent from disk). The
  blocker is **not** the citation — it is that **nothing enforces the exclusion**: no
  guard asserts "no active source imports `projects_pages`", and the production Tailwind
  lane still scans the tree via `@source "../../projects_pages/**/*.{js,ts,jsx,tsx}";` in
  `apps/project-management-app/src/style/app.css`. Prereqs, both outside this partition:
  land or abandon the pending deletion, then remove the `@source` directive
  (owner: PM app / design-system). Resolve jointly with the legacy-exclusion row in
  `## Verified Local Evidence`.
  WAVE 14, 2026-08-01 — **the two prereqs named above are now split: one is DONE, one is
  not.** The `@source` directive has been removed from
  `apps/project-management-app/src/style/app.css`, and the enforcement this row says is
  missing now exists as
  `apps/project-management-app/src/app/projects-legacy-pages-exclusion.test.ts`
  (mutation-tested). What remains is only "land or abandon the pending deletion", which
  belongs to whoever owns that concurrent change. Full detail is recorded once, on the
  legacy-exclusion row in `## Verified Local Evidence` — read it there rather than
  duplicating; these two rows must continue to be answered identically.
- [x] The app already has local lint, typecheck, test, build, mocked E2E, and launch-readiness gates documented.
  CAUTION 2026-08-01 (wave 5) — NOT proposed for reopen, but do not read this row as
  "the gates work". Its verb is *documented*, and that is defensible; the
  launch-readiness gate specifically is documented-but-unrunnable:
  - There is **no** root `bun run` script for it. `grep -n "launch-readiness"
    package.json` returns exactly one hit and it is `quality:crm-launch` (the CRM
    gate). Any downstream row claiming `check:projects-launch-readiness` ran is
    citing a script that does not exist.
  - The script itself is broken at HEAD.
    `apps/app-shell-app/platform-ops/scripts/quality/check-projects-launch-readiness.mjs:14`
    sets `projectsDir` to `apps/project-management/src/app`, a directory that does
    not exist (the app is `project-management-app`), and that constant is the `cwd`
    of the four `spawnSync` calls at lines 225/231/238/245. Measured: running it
    with `--skip-build` gives `FAIL projects-lint (0.0s)`, `FAIL projects-types
    (0.0s)`, `FAIL projects-tests (0.0s)`, exit 1 — three spawns that never started,
    not three real results.
  Owner: App Shell platform-ops (note `services/project-management/platform-ops` is
  a symlink into that same tree, so there is no PM-side copy to patch). Tracked as
  Phase 2 / Phase 6 in `PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md`.
  WAVE 13 RECHECK 2026-08-01 — **the CAUTION note above is still accurate at HEAD; do
  not read it as stale.** Re-measured both halves:
  `grep -n 'apps", "project-management"' apps/app-shell-app/platform-ops/scripts/quality/check-projects-launch-readiness.mjs`
  → **line 14**, `const projectsDir = path.join(rootDir, "apps", "project-management", "src", "app");`
  — a directory that does not exist (`ls apps/project-management` → No such file or
  directory), and that constant is still the `cwd` of the script's `spawnSync` calls.
  `bun run check:projects-launch-readiness` → **`error: Script not found`**; root
  `package.json` has **334** scripts and `grep -n "launch-readiness" package.json`
  returns exactly one hit, `"quality:crm-launch"` at **line 156**. Row NOT flipped and
  NOT proposed for reopen — its verb is *documented*, which remains defensible.
- [x] Production data is expected to come from `source: "postgres-projects"`.
- [x] Production-only hardening is still incomplete: credentialed staging pass, billing/onboarding flow, tenant isolation proof, and route-by-route live validation remain open.
- [ ] Fallback and transition code still exists in the active app tree, including `offline-mock`, `lab-seed`, `legacySandbox*`, `localStorage` persistence, and at least one visible `(not yet implemented)` state in the active layout.
  TRIAGE 2026-08-01 (wave 13): **[A]** source-tractable, but every edit lands in
  `apps/project-management-app/src/**` — application source, outside this partition.
  Prereq: PM app owner removes or quarantines `offline-mock`, `lab-seed`,
  `legacySandbox*`, the `localStorage` persistence layer, and the `(not yet implemented)`
  layout state. **Owner: PM app.**
  WAVE 14, 2026-08-01 — **row stays open; the fallback/transition inventory is
  unchanged.** Recording here because chasing this row's `offline-mock` / `lab-seed`
  machinery is what surfaced a **real production defect**, now fixed:
  `createOfflineQueryOptions` delegates to `createModalQueryOptions`, which appends the
  resolved data mode to the query key (`["projects-state","live"]`), specifically so
  live/seed/mock payloads cannot share a cache slot. Two consumers addressed the BARE
  constant with `getQueryData`/`setQueryData`, which match a key **exactly**:
  - `app/hooks/useProjectsSavedViews.ts` — the optimistic snapshot always read
    `undefined` and the optimistic write landed in an entry no observer subscribed to,
    so creating/updating/deleting a saved view produced **no optimistic feedback and no
    working rollback**; the UI only caught up on the `invalidateQueries` refetch (which
    worked, because invalidation matches by prefix).
  - `features/projects-github/GitHubProjectsDashboardPage.tsx` — the post-sync
    `setQueryData` likewise never reached the dashboard's own cache entry.
  Both now resolve the key through the query options themselves
  (`getProjectsSavedViewsCacheKey()` / `getProjectsStateCacheKey()` /
  `getProjectsGitHubCacheKey()`), so the two can never drift apart. Covered by new
  behaviour tests in `app/hooks/useProjectsSavedViews.test.ts` and
  `features/projects-github/api.test.ts` that assert through the query cache rather
  than inspecting which constant the source passes. **Both were verified by mutation
  test** — reverting the fix fails the new assertions and leaves the four pre-existing
  reducer tests green, which is exactly why the bug survived this long.

## 1. Scope And Ownership

- [x] Treat `apps/project-management-app/src/app/routes.ts` as the only production route inventory and verify each active route has an owner and expected data source.
- [x] Keep `projects_pages` out of launch scope unless code is migrated into the active app tree and retested.
- [ ] Decide which transition routes are truly launch scope versus post-launch: automation, GitHub, matrix, merge, and operations pages.
  Audit 2026-07-27 — STAYS OPEN even though all five now carry a scope label in the
  README ownership table. Those labels were TRANSCRIBED from the contract's existing
  readiness states, not decided: automation/GitHub `internal`, matrix/merge
  `preview`, operations `hidden`. No launch-scope decision was made here. The
  transcription is also only as good as the readiness states, and `/projects/merge`
  is the one that looks wrong (see the defect note on the next row).
  TRIAGE 2026-08-01 (wave 13): **[A]** — doc-tractable *after* a decision that this lane
  cannot make unilaterally. Prereq: a named launch-scope ruling from the PM product
  owner for automation / GitHub / matrix / merge / operations, then a readiness edit to
  `projectsProductionPaths` / `PROJECTS_INTERNAL_ONLY_ROUTE_PATHS` in
  `libraries/contracts/projects/src/routes.ts` — contract source, outside this
  partition.
- [ ] Remove or hide any active route that cannot be backed by live data, permissions, and support ownership on launch day.
  Audit 2026-07-27, defect found: `/projects/merge` — the Sandbox Merge surface for
  promoting prototype work into the active app tree — is contract readiness
  `preview` AND discoverable by default from BOTH the sidebar and the command
  palette to any session with Projects read. Every comparable operator surface
  (`/projects/automation`, `/projects/github`, `/projects/admin/design-system`) is
  held at `internal` and gated. `/projects/manager/schema` and
  `/projects/manager/data-map` are in the same position. Fixing this is a
  route-contract readiness change in `libraries/contracts/projects/src/routes.ts`
  (`projectsProductionPaths` / `PROJECTS_INTERNAL_ONLY_ROUTE_PATHS`), deliberately
  not made in this pass.
  TRIAGE 2026-08-01 (wave 13): **[A]** — the specific fix is already identified by the
  2026-07-27 defect note above. Prereq: move `/projects/merge`, `/projects/manager/schema`
  and `/projects/manager/data-map` from readiness `preview` to `internal` in
  `libraries/contracts/projects/src/routes.ts` — contract source, outside this partition.
  **Owner: PM app / contracts.**
- [x] Record a route-by-route release owner for dashboard, project detail, tasks, team, workload, schedule, data, manager, logs, GitHub, automation, matrix, merge, and operations.
  Audit 2026-07-27: this row was UNEARNED when audited. The `## Route Ownership`
  table in `apps/project-management-app/README.md` covered only 26 of 48 canonical
  routes; `matrix`, `merge`, `operations/*`, and the log surfaces
  (`manager/task-log`, `operations/time-log`) — five of the fourteen families this
  row names — had no ownership row at all, and the parity guard could not see them
  because rules R1-R5 only validate rows that exist. Remediated in-session: R6
  (coverage) added to `apps/project-management-app/scripts/quality/check-route-ownership-parity.mjs:126`,
  a `not-launch-scope` label kind added so `hidden` routes can be named at all
  (the old vocabulary made documenting them impossible), and the README table
  filled to 25 rows / 48-of-48 route coverage. Guard now prints
  "Checked 25 README ownership row(s) against 48 canonical routes (all covered)".

## 2. App Shell Integration

- [ ] Finish App Shell ownership for login, session bootstrap, onboarding, billing, checkout, and entitlement claims.
  TRIAGE 2026-08-01 (wave 13): **[D]** — **App Shell owns this.** Login, session
  bootstrap, onboarding, billing, checkout and entitlement claims are App Shell surfaces
  by repo policy. Do not implement any part of it in Projects.
- [ ] Verify `/projects/` always enters through App Shell auth and returns users to the correct route after login.
  TRIAGE 2026-08-01 (wave 13): **[D]** — **App Shell owns this** (auth entry and
  post-login return-route handling). Secondary blocker if PM were to verify it anyway:
  it needs an authenticated runtime session, and the only reachable database is the live
  one — see the `[B]` rows in sections 4 and 9.
- [ ] Verify incomplete onboarding stays in App Shell until organization and workspace creation are complete.
  TRIAGE 2026-08-01 (wave 13): **[D]** — **App Shell owns onboarding gating**
  (organization + workspace creation).
- [x] Ensure Projects does not ship any parallel auth, checkout, billing, or entitlement implementation.
- [ ] Add or finish App Shell tests for unpaid, trialing, active, grace, comped, suspended, past-due, and canceled access states.
  TRIAGE 2026-08-01 (wave 13): **[D]** — **App Shell owns entitlement-state coverage**
  for unpaid / trialing / active / grace / comped / suspended / past-due / canceled. The
  row's own subject line says "App Shell tests".

## 3. Production Data And Fallback Removal

- [ ] Prove the launch routes use live backend data only and return `source: "postgres-projects"` for overview, tasks, and state endpoints.
  Audit 2026-07-27, partial: the client-side half is wired for all three and more —
  `validateProductionProjectsSource` (`src/features/projects/api.ts:13`) is passed as
  `validateData` for overview (`api.ts:41`), tasks (`api.ts:84`), state
  (`projects-state/api.ts:145`), plus swarms, hiring, reports, saved-views, and
  notifications. `forceLiveOnly: true` on the projects queries makes
  `createOfflineQueryOptions` rethrow rather than fall back
  (`src/features/offline-query.ts:159`). Still open because the row asks for PROOF
  from a live backend: no run against `postgres-projects` has been captured, and
  `validateProductionProjectsSource` short-circuits to `null` whenever
  `isProjectsProductionBuild()` is false, so nothing in the local lane exercises it
  end-to-end.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **provisioned disposable database**.
  This is deliberately *not* a credentials ask: an authenticated session is obtainable
  (`GET :3000/api/auth/csrf` then `POST /api/auth/login`, cookies are port-agnostic
  across :3000/:3003). The blocker is that the only reachable postgres is **LIVE**
  (39 real projects / 1952 real tasks) and authenticated runtime access against it has
  not been owner-authorized. Even the read-only half of this proof means signing in to
  production data. The client-side wiring is already done (see the 2026-07-27 audit
  above); what is missing is a database it is safe to prove it against.
- [ ] Disable production use of lab seed data, offline mock data, and local-only fallback paths except for explicit degraded error handling.
  TRIAGE 2026-08-01 (wave 13): **[A]** — app source under
  `apps/project-management-app/src/features/**`, outside this partition.
  **Owner: PM app.**
- [ ] Remove or quarantine remaining active references to `offline-mock`, `lab-seed`, `legacySandbox*`, and `not yet implemented` UX from the launch surface.
  TRIAGE 2026-08-01 (wave 13): **[A]** — app source, outside this partition.
  **Owner: PM app.** Pairs with the fallback row in `## Repo Facts This Checklist Is
  Based On`; close them together or the two will drift.
- [ ] Audit all `localStorage` usage in the active app and confirm each item is either harmless client preference state or replaced by server-backed persistence.
  TRIAGE 2026-08-01 (wave 13): **[A]** — a grep-and-classify pass over
  `apps/project-management-app/src/**`, followed by replacing the non-preference cases
  with server-backed persistence. All app source, outside this partition.
  **Owner: PM app.**
  WAVE 14 AUDIT, 2026-08-01 — **the grep-and-classify half is DONE; the row stays open
  on the replace half.** Eight `localStorage` consumers in active source
  (`app/hooks/usePersistentState.ts`, `app/memory/projects-memory.ts`,
  `app/project_mangement_components/current-user.tsx`, `.../Layout.tsx`,
  `.../TableView.tsx`, `app/store/legacySandboxTasks.ts`,
  `app/store/projectContext.pending-state.ts`, `app/store/recurringSchedule.ts`).
  Classification:
  - **Tenant-scoped and fail-closed (7 of 8)** — every one routes its key through
    `getActiveWorkspaceTenantStorageKey` / `buildWorkspaceTenantStorageKey` and returns
    its default when no scope resolves, so nothing is read or written in an unscoped
    session.
  - **Deliberately unscoped (1)** — `SIDEBAR_COLLAPSED_STORAGE_KEY`
    (`"projects.sidebar.collapsed"`) in `Layout.tsx`. Pure chrome preference; spanning
    workspaces is the desired behaviour, not a leak.
  - **Still client-only DOMAIN data, and therefore why this row cannot close:**
    `recurringSchedule.ts` (`wa-aas-cron-tasks`) persists recurring task schedules with
    no server-backed equivalent, and `legacySandboxTasks.ts` (`wa-aas-tasks`) is the
    legacy sandbox bridge tracked by the transition-code rows. `projectContext.pending-state.ts`
    is legitimately client-side (an offline outbox) and is **not** a candidate for
    replacement.
  Tenant scoping is the only thing keeping one workspace's schedule out of another's,
  so it is now covered behaviourally rather than assumed: new tests in
  `app/store/recurringSchedule.test.ts` assert that no key is read without a resolved
  scope and that two tenants never address the same entry, and
  `app/store/legacySandboxTasks.test.ts` gained the same fail-closed assertion.
  **Remaining work, unchanged in scope: server-backed persistence for the recurring
  schedule. Owner: PM app + backend.**
- [x] Verify the app fails closed in production when backend profile, session, or projects data is unavailable.

## 4. Data Model, Migrations, And Tenant Safety

- [ ] Run the canonical Drizzle migration path from `apps/project-management-app/src/app/drizzle` on a clean staging database.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **provisioned disposable (clean)
  database**. Path citation verified present at HEAD. Blocked a second time on a
  decision, not just infrastructure: the canonical migration source is still unsettled —
  `services/project-management/db/README.md` ("Flyway is not the only migration system in
  this lane") measures 29 Flyway files against 3 Drizzle files for the same 7 entities,
  and shows the serving Kotlin repositories read the **Flyway** tables, not the
  schema-qualified Drizzle ones. A staging database built from both proves nothing about
  either. Prereq order: canonical-source ruling, *then* a disposable DB.
- [ ] Run the same migration path on a representative existing staging database and capture the result.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **disposable clone of a representative
  existing database**. Same canonical-source prerequisite as the row above; a clone of
  the live DB is not a substitute, because this row's whole point is to apply
  migrations to it.
- [x] Verify all schema objects land in `project_management` and no stale `public` enum path remains in use.
- [ ] Validate CRUD persistence for projects, tasks, subtasks, comments, dependencies, schedule items, time entries, activity logs, favorites, and CRM references.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **disposable database**. Inherently
  write-heavy (create/update/delete across 11 entity families) and must never be
  exercised against the live one.
- [ ] Decide and document archive/delete semantics for project-owned rows before launch.
  TRIAGE 2026-08-01 (wave 13): **[A]** — doc-tractable, and the measurement half is
  already done in this partition. `services/project-management/db/README.md` records the
  conflict: Flyway `V96__create_project_management_entities.sql` has **21 FKs, all
  `ON DELETE CASCADE`**; the Drizzle `0000`+`0001` output has **42 FKs, all
  `NO ACTION`** — same seven entities, exactly inverted semantics. Prereq: an owner
  ruling on the canonical migration source, because **that ruling picks the delete
  semantics whether or not anyone intends it**. Do not design a soft-delete story on the
  "FKs mostly preserve rows" assumption; that is true of Drizzle and false of the Flyway
  schema production reads.
- [ ] Prove tenant isolation with two organizations and two workspaces across reads, writes, invites, realtime, and route access.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **disposable database** seeded with two
  organizations and two workspaces. Cannot be staged on the live DB: seeding a second
  tenant there is itself a production write.
- [ ] Rehearse rollback using [ROLLBACK_RUNBOOK.md](../runbooks/ROLLBACK_RUNBOOK.md) with app, backend, and database recovery steps.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **disposable database to restore into**.
  Runbook path verified present at HEAD, and rollback SQL exists
  (`services/project-management/db/rollback/rollback-V132__*.sql`,
  `rollback-V311__*.sql`, with `rollback-parity.mjs` + its test). Rehearsing a restore
  against the live database is precisely the thing not to do, so the artifacts being
  ready does not make this row closable.

## 5. UX, Accessibility, And Design-System Quality

- [ ] Close the P0 UI/UX need-to-have checklist before launch-readiness is claimed.
  TRIAGE 2026-08-01 (wave 13): **[A]** — app source, tracked in
  `PROJECT_MANAGEMENT_UI_UX_P0_NEED_TO_HAVE_CHECKLIST.md`. Outside this partition.
  **Owner: PM app.**
- [ ] Use the P1 UI/UX nice-to-have checklist to simplify information hierarchy after P0 blockers are fixed.
  TRIAGE 2026-08-01 (wave 13): **[A]** — app source, gated on the P0 row above by its
  own wording. **Owner: PM app.**
- [ ] Keep P2 UI/UX ideas out of launch scope unless they directly remove a P0/P1 blocker.
  TRIAGE 2026-08-01 (wave 13): **[A]** — doc-tractable: this row closes by recording a
  scope ruling, not by writing code. Prereq: the same launch-scope decision that gates
  section 1.
- [ ] Work through the page checklist for the 40 inventoried page/surface files and confirm each still belongs to the active product surface.
  TRIAGE 2026-08-01 (wave 13): **[A]** — app source plus the sibling page checklist
  (40 files). Outside this partition. **Owner: PM app.**
- [ ] Work through the component checklist for the 42 component files and identify which should stay app-owned versus move to shared UI.
  TRIAGE 2026-08-01 (wave 13): **[A]** — app source plus shared-UI placement calls
  (42 files). Outside this partition. **Owner: PM app / design-system.**
- [ ] Complete tokenization acceptance evidence: desktop/mobile visual parity, reduced-motion review, forced-colors review, and a post-change build/typecheck.
  TRIAGE 2026-08-01 (wave 13): **[B]** — the visual-parity, reduced-motion and
  forced-colors halves all need a **running app instance** (:3003), which in this
  environment means an authenticated session against the live database. The
  "post-change build/typecheck" half *is* measurable now and is **RED**: `check-types`
  → 25 errors (see section 7). Note also that a green subapp `build` is **not** typecheck
  evidence — `createSubAppNextConfig.ts` sets `typescript.ignoreBuildErrors` after the
  `...nextOptions` spread.
  **RE-MEASURED 2026-08-02 (wave 23). Row STAYS OPEN, but two of the wave-13 claims above are stale
  and one clause is now genuinely done.**
  1. *"reduced-motion … needs a running instance"* — **not entirely true, and the "it is red" claim
     elsewhere in this file is wrong.** `bun test projects-collaboration-reduced-motion.test.ts` →
     **3 pass / 0 fail / 21 expect()**. It is green, not red. Completeness is also now measured, by
     parsing `app.css` and diffing selector sets rather than pinning literal text: of every rule in
     the stylesheet that declares `animation*`/`transition*`, **0** fall outside the
     `@media (prefers-reduced-motion: reduce)` block (20 named selectors plus the
     `[class*="transition-"]` / `[class*="animate-"]` catch-alls). **The reduced-motion review clause
     is satisfied for `app.css`.** What still needs a browser is only whether the reduction *looks*
     right, not whether a surface was missed.
  2. *forced-colors* — the same diff found **one real gap**: `.projects-state-disabled` (and the
     `.projects-interactive-state:disabled` / `[aria-disabled="true"]` selectors it shares a rule
     with) conveyed "disabled" using `opacity` only. `forced-colors` does **not** override `opacity`,
     so the dimming survived into a high-contrast theme and *lowered* contrast against `Canvas` —
     the opposite of what a user who enables high contrast wants. **Fixed in `app.css`**: those
     selectors now resolve to `color/border-color: GrayText; opacity: 1` inside
     `@media (forced-colors: active)`, letting the OS express the state. The change is scoped
     entirely inside that media block, so it cannot affect normal rendering.
     `.projects-collaboration-remote-cursor` also shows as "uncovered" but is a **false positive** —
     it is layout-only (`z-index`/`display`/`pointer-events`), carries no colour, and its `::before`
     arrow is forced automatically by the default `forced-color-adjust: auto`.
     Remaining forced-colors blocker: whether the *chosen* system-colour mapping reads correctly still
     needs a browser in forced-colors mode. **Named blocker, not hand-waved.**
  3. *desktop/mobile visual parity* — **still fully blocked.** Needs a running instance at :3003 plus
     an authenticated session. Not attempted.
  4. *post-change build/typecheck* — **still RED, and the wave-13 number is stale.** Measured directly
     (`./node_modules/.bin/tsc --noEmit -p tsconfig.json` in `apps/project-management-app/src/app`,
     which is exactly what that package's `check-types` script runs): **11 errors** at the start of
     this wave, not 25 and not the 28 quoted in the wave-23 brief. Composition: 7 × TS2339 (real
     property errors on the workflow-export envelope) + 4 × TS2307 (unresolved
     `@wa-aas/checkout-core/view-models` ×3 in `design_system/base/mirrored-components`, `next/script`
     ×1 in `libraries/platform/app-shell`). It rose to **15** *during* this wave — 4 new TS2741s in
     `project_mangement_components/workflows/{WorkflowBuilderPage.tsx,workflow-lifecycle-operations.test.ts}`
     from a concurrent agent's in-flight `deleteWorkflow` API. **Not caused by this wave**: the only
     files touched here were `app.css` and root `package.json` script keys, neither of which `tsc`
     reads. Wave-23 typecheck delta = **0**.
  Token-debt datapoint for this row, from the repaired gate (`bun run quality:design-tokens`),
  run **twice — before and after this wave's `app.css` edit** — with byte-identical PM numbers:
  `apps/project-management-app` has **debt_findings=0**, and repo-wide counted debt is **76 findings
  across 9 files**, none of them PM's, in both runs. So the forced-colors fix above added **zero**
  token debt (system colour keywords like `GrayText` and `opacity: 1` are not raw-value debt).
  But the gate now prints the honest caveat and it applies here: that zero comes with **97 suppressed
  findings across 12 files**, all in allowlisted surfaces (`test_fixture`, `token_source`). Zero
  means "not counted", not "not present" — do not cite it as tokenization acceptance on its own.
- [ ] Review every active interactive surface for keyboard access, focus visibility, contrast, responsive behavior, and empty/error/loading states.
  TRIAGE 2026-08-01 (wave 13): **[A]** — app source, outside this partition.
  **Owner: PM app.** One measured datapoint that belongs on this row: the app test lane
  currently fails
  `projects collaboration reduced-motion handling > routes collaboration motion surfaces
  through the PM reduced-motion media query`, so the reduced-motion leg is not merely
  unreviewed, it is red.
  **CORRECTION 2026-08-02 (wave 23): that datapoint is stale — the named test is GREEN.**
  `bun test projects-collaboration-reduced-motion.test.ts` in `apps/project-management-app/src/app`
  → **3 pass / 0 fail**, and the specific test quoted above ("routes collaboration motion surfaces
  through the PM reduced-motion media query") is one of the three passing. Re-measured together with
  `projects-collaboration-forced-colors.test.ts`, `project-token-states.test.ts` and
  `projects-source-text-assertion-ratchet.test.ts`: **14 pass / 0 fail across 4 files**. The
  reduced-motion leg is *unreviewed-in-browser*, not red. The rest of this row (keyboard access,
  focus visibility, contrast, responsive, empty/error/loading) is untouched and still **[A] PM app**.
- [ ] Remove demo copy, placeholder CTAs, mock-only badges, broken links, and visible transition labels from production routes.
  TRIAGE 2026-08-01 (wave 13): **[A]** — app source, outside this partition.
  **Owner: PM app.**
- [ ] Verify light and dark theme behavior using `project-ui-theme.ts` and shared workspace tokens.
  TRIAGE 2026-08-01 (wave 13): **[A]** — app source, outside this partition.
  **Owner: PM app.** Path note so the next auditor does not hunt for it: the file is
  `apps/project-management-app/src/app/project_mangement_components/project-ui-theme.ts`
  (verified via `git ls-files`). There is **no** `src/app/project-ui-theme.ts`; the bare
  filename in this row has misled at least one prior sweep.

## 6. Runtime Source Cleanup

- [ ] Triage the runtime-source audit findings for 16 exact duplicate groups, 55 same-filename drift groups, 62 naming findings, and 1 structure finding.
  TRIAGE 2026-08-01 (wave 13): **[A]** — the triage itself is doc-work against the
  sibling runtime-source checklist, but every resulting fix lands in app source.
  Outside this partition. **Owner: PM app.**
- [ ] Normalize naming in `project_mangement_components` and related folders where the audit identifies inconsistent conventions.
  TRIAGE 2026-08-01 (wave 13): **[A]** — app source rename under
  `apps/project-management-app/src/app/project_mangement_components/` (note the folder
  name itself carries the misspelling this row is about). Outside this partition.
  **Owner: PM app.**
- [ ] Reduce drift between active app code and legacy/prototype sources before more production work lands.
  TRIAGE 2026-08-01 (wave 13): **[A]** — app source; overlaps the two `projects_pages`
  rows and should be sequenced after the pending deletion resolves. Outside this
  partition. **Owner: PM app.**
- [ ] Promote only stable, repeated components into shared packages after ownership and API shape are clear.
  TRIAGE 2026-08-01 (wave 13): **[A]** — app source plus `design_system/base`
  placement. Outside this partition. **Owner: PM app / design-system.**
- [ ] Keep generated, test, and production source boundaries explicit so future audits stay trustworthy.
  TRIAGE 2026-08-01 (wave 13): **[A]** — doc- and guard-tractable, but a new guard needs
  a home and a root `package.json` entry, and root-script registration is **App Shell
  platform-ops**'s call. Precedent for the by-path pattern exists in this lane:
  `services/project-management/db/check-flyway-location-guard.mjs` is a real guard with
  tests and no CI wiring for exactly this reason.

## 7. Testing And Verification

- [ ] Keep these local gates green: `lint`, `check-types`, `test`, `build`, and mocked `test:e2e:projects`. **REOPENED 2026-07-27 — re-measured, and two of the five are RED.** `lint` **green** (374 files, 0 errors, 13 pre-existing warnings). `check-types` **RED: 49 errors** — and crucially **9 are independent of the module-resolution cascade**: 3 × `TS2305 bun:test has no exported member 'afterAll'`, 6 × `TS2554` arity in `projects-schema-pack-{drift,rls}.test.ts` and `projects-docs-scrolls-verification.test.ts`. `test` **RED** — the `features` lane is `16 pass / 9 fail / 9 errors`, all module resolution. `build` and `test:e2e:projects` **not run** (host under heavy contention), so they are unverified rather than green. **Root cause of the module-resolution half is structural, not a stale install:** `src/features/**` sits outside its own package root — deps are declared in `src/app/package.json` and installed to `src/app/node_modules`, and nothing under `features/` resolves them when bun-test loads those files directly, which is exactly what the app's `test` script does. **Proof it is layout, not a bad install:** in one run from one cwd, `app/projects-dev-auto-login-gate.test.ts` resolves `@tanstack/react-query` transitively and passes while `features/offline-query.ts` cannot — an incomplete install would fail both.
  **PARTIAL RE-MEASURE 2026-08-02 (wave 23) — the `check-types` number above is badly stale; row stays open.**
  `check-types` is **11 errors**, not 49, measured as `./node_modules/.bin/tsc --noEmit -p tsconfig.json`
  in `apps/project-management-app/src/app` (that package's `check-types` script is literally
  `tsc --noEmit`, so this is the gate, not a proxy). Composition: **7 × TS2339** on the workflow-export
  envelope + **4 × TS2307** (`@wa-aas/checkout-core/view-models` ×3 under
  `design_system/base/mirrored-components`, `next/script` ×1 under `libraries/platform/app-shell`).
  None of the 2026-07-27 signatures survive: **0 × TS2305 `bun:test`/`afterAll`**, **0 × TS2554**.
  Those were artefacts of the missing-`node_modules` environment since repaired — do not keep quoting 49.
  It drifted to **15 during this wave** (+4 × TS2741 in
  `project_mangement_components/workflows/{WorkflowBuilderPage.tsx,workflow-lifecycle-operations.test.ts}`)
  from a concurrent agent's in-flight `deleteWorkflow` API — a live-tree artefact, not a wave-23 regression.
  Still **RED**, so the row does not close; but it is red for 11 reasons, not 49, and the reasons changed.
  `test`/`build`/`test:e2e:projects` were **not** re-measured this wave — the `features` module-resolution
  analysis below still stands unchallenged. Superseded detail follows:
  PROPOSED REOPEN (audit 2026-07-27). Re-measured on this checkout:
  `lint` green (374 files, 0 errors, 13 pre-existing warnings);
  `check-types` RED — 49 errors: 17 `TS2307 Cannot find module`
  (`@tanstack/react-query`, `date-fns`, `drizzle-orm`, `ably`, …), 16 `TS2339`
  in `src/app/**` files that import from the unresolved `features` tree (plausible
  cascade), and 9 that are independent of module resolution — 3 `TS2305`
  (`bun:test` has no exported member `afterAll`) and 6 `TS2554` arity errors in
  `projects-schema-pack-drift.test.ts`, `projects-schema-pack-rls.test.ts`, and
  `projects-docs-scrolls-verification.test.ts`. Those 9 make the gate red on their
  own merits.
  `test` RED — the `features` half of the app lane is 16 pass / 9 fail / 9 errors,
  every failure a module-resolution error. Root cause is layout, not a stale
  install: the runtime deps are declared in
  `apps/project-management-app/src/app/package.json` and installed into
  `src/app/node_modules`, but `src/features/**` sits OUTSIDE that package root.
  Proof it is structural — in ONE run from the same cwd,
  `app/projects-dev-auto-login-gate.test.ts` resolves `@tanstack/react-query`
  through `current-user.tsx` and passes while `features/offline-query.ts` cannot.
  An incomplete install would fail both. The app's own `test` script loads the
  failing half directly (`cd .. && bun test … app features`).
  `build` and `test:e2e:projects` were not re-run (host contention).

  RE-MEASURED 2026-08-01 (wave 5). Row STAYS OPEN — the two legs traded places.
  All commands run from `apps/project-management-app/src/app`. This pass changed no
  application source, so every number below is an observation, not a delta this
  pass caused.

  - **`check-types` improved but is still RED: 28-30 errors** (was 49 on
    2026-07-27). Two readings this pass, minutes apart, via
    `bun run check-types 2>&1 | grep -oE "error TS[0-9]+" | sort | uniq -c`:
    run A = `17 TS2307` + `11 TS2339` (28 total); run B = `17 TS2307` +
    `11 TS2339` + `1 TS2304` + `1 TS2305` (30 total). **Stable core across both:
    17 × TS2307** (unresolved module) + **11 × TS2339** (cascade from those, down
    from 16). The tail fluctuates because a concurrent session is editing the tree
    — treat 28/30 as a range, not a figure.
  - **The 2026-07-27 "9 errors independent of module resolution" claim is now
    largely stale, but do not over-read it.** All **6 × TS2554** arity errors in
    `projects-schema-pack-{drift,rls}.test.ts` and
    `projects-docs-scrolls-verification.test.ts` are gone in **both** readings.
    The 3 × `TS2305 bun:test has no exported member 'afterAll'` are down to **0
    in run A and 1 in run B** — reduced, not reliably eliminated. So that note's
    "those 9 make the gate red on its own merits" clause no longer carries the
    gate: what remains is dominated by the structural
    `src/features/**`-outside-its-package-root cascade the same note diagnosed,
    and this leg cannot go green until that layout is fixed. Do not re-cite the
    flat 49/9 figures.
  - **`lint` is RED now** (it was green with 0 errors on 2026-07-27).
    `bun run lint` → **exit 1**, `Found 2 errors` + 19 warnings + 1 info.
    Do NOT record this as a clean "regression": the checked-file count moved
    374 → 399 → 401 across this pass's own runs, so an unknown part of the change
    is scope rather than new breakage, and biome config drift was not checked.
    The load-bearing fact is the **exit code**, which is enough to keep this row
    open — it cannot close on the strength of the earlier "lint green" reading.
  - **The lint detail is VOLATILE — a concurrent session is editing these files
    mid-measurement.** Two `--reporter=json` runs minutes apart disagreed:
    run A (399 files) reported error-severity
    `lint/correctness/useExhaustiveDependencies` in **both**
    `app/project_mangement_components/Dashboard.tsx` (×4) and
    `app/store/ProjectContext.tsx` (×2), plus a fixable
    `lint/correctness/noUnusedImports` at `Dashboard.tsx:52`; run B (401 files)
    reported the ProjectContext.tsx pair **only**, with every Dashboard.tsx
    diagnostic gone. Run A also showed a summary/diagnostic mismatch
    (`summary.errors: 2` against 6 error-severity diagnostics) that run B did not
    (`summary.errors: 2` against exactly 2) — consistent with reading a
    half-written tree rather than with a reporter bug. **Invariant across both
    runs, and the only part safe to cite:** exit 1, `summary.errors: 2`, rule
    `lint/correctness/useExhaustiveDependencies`, at least
    `app/store/ProjectContext.tsx`. Re-measure after the tree settles before
    acting on the Dashboard.tsx half.
  - **Named blocker / owner.** The lint errors are in
    `apps/project-management-app/src/app/**` — application source, outside this
    pass's partition (Flyway/migration layout + service-side docs). They belong to
    whoever owns the ProjectContext / Dashboard surface (UI/UX P0 Cluster 1 touches
    `Dashboard.tsx` directly). Not fixed here.
  - **`test`, `build`, `test:e2e:projects` not re-run** — unchanged status,
    unverified rather than green. Note `build` would not settle anything anyway:
    `next build` is type-blind for every subapp because
    `createSubAppNextConfig.ts` sets `typescript.ignoreBuildErrors` after the
    `...nextOptions` spread, so a green `build` is evidence of module resolution
    and transpile only, never of types.

  WAVE 6, 2026-08-01 — the **fifth gate cannot be invoked as this row writes it**,
  and that is a separate reason from the four measured above. `test:e2e:projects`
  is not a root script: root `package.json` has no `test:e2e:*` key at all, and
  `bun run test:e2e:projects` → `error: Script not found`. It is defined only in
  the divergent `launch/package.json` (line 292). The suite itself is intact and
  enumerable — `--list` against `scripts/testing/playwright.projects.config.ts`
  reports **43 tests in 1 file** — so this leg is *unwired*, not broken. This pass
  deliberately did **not** re-measure `lint` / `check-types` / `test`: their
  failures are in `apps/project-management-app/src/app/**` and in the
  `src/features/**`-outside-its-package-root layout, both outside the wave-6
  partition (Flyway/migration layout under `services/project-management/**` +
  service-side docs), so a fourth reading would change nothing. Row stays open.
  Named blockers, unchanged: (a) `src/features/**` package-root layout — PM app
  owner; (b) `lint` errors in `ProjectContext.tsx` / `Dashboard.tsx` — PM app
  owner; (c) missing root `test:e2e:projects` alias — **App Shell / root scripts**.

  WAVE 9 RE-MEASUREMENT, 2026-08-01. Row STAYS OPEN. **One gate genuinely went green;
  two became unmeasurable for a host reason, not a code reason.** All commands run from
  `apps/project-management-app/src/app`. This pass changed no application source.

  - **`lint` is GREEN — blocker (b) above is discharged.** `bun run lint` → **exit 0**,
    run twice to defeat the volatility wave 5 warned about: both runs
    `Checked 419 files`, **0 errors**, 19 warnings, 1 info, and no `Found N errors`
    line at all. Wave 5 measured exit 1 / `Found 2 errors` /
    `lint/correctness/useExhaustiveDependencies` in `app/store/ProjectContext.tsx`; that
    is gone, and the checked-file count has settled (374 → 399/401 → **419**, stable
    across both runs). A peer fixed it; this pass did not. Blocker (b) can be struck.
    **Ruled out that this is a scope artifact rather than a fix** — the obvious wrong
    reading is "the erroring files left the scan", so it was tested directly. Both files
    still exist (`Dashboard.tsx` 65,433 bytes; `ProjectContext.tsx` 153,267 bytes) and
    both are explicitly in the lint globs: the script is
    `biome lint --files-ignore-unknown=true app/*.ts app/*.tsx … app/project_mangement_components
    … app/store … features`, which names both directories. Linting the two files on
    their own → `Checked 2 files`, **exit 0**, no diagnostics, and the JSON reporter
    gives `skipped: 0`. The `useExhaustiveDependencies` errors are genuinely gone.
    **Caveat worth carrying: `biome lint` is clean, `biome check` is not.** `biome check`
    on those same two files → **exit 1, 4 errors**, all of them
    `assist/source/organizeImports` (×2) and `format` (×2). The app's `lint` script runs
    `biome lint`, so this row's gate is satisfied as written; but anyone who widens the
    gate to `biome check`, or who assumes "lint green" means "biome clean", will get
    exit 1 on formatting and import ordering. Not a lint regression — a different gate.
  - **`check-types` and `test` are UNMEASURABLE this pass — the package has no install
    tree.** Measured before anything else:
    `ls apps/project-management-app/src/app/node_modules` →
    **`No such file or directory`**. Root `node_modules/` holds 9 entries; the packages
    exist in the bun store (`node_modules/.bun/lucide-react@0.487.0+…` resolves) but the
    workspace link tree for this package is absent, and no `bun install` was running
    (`ps aux` checked). Two `check-types` runs minutes apart gave **103** and **194**
    errors; the 194-run is 185 × TS2307 + 7 × TS2339 + 2 × TS2882, and the unresolved
    names are ordinary declared deps — `lucide-react` (87), `react-router` (48),
    `@tanstack/react-query` (17), `next/server` (10), `date-fns` (5) — all 63 of which
    are declared in this package's own `package.json`. **These numbers measure the
    missing install. Do not cite 103/194 as a figure, and do not read either as a delta
    against the 28 recorded in the wave-5 note above.** No repair attempted:
    `install:app-shell` is `bun install --cwd apps/app-shell-app/src/app`
    (root `package.json:6`) and cannot restore this package's tree; installing would
    also mutate a tree concurrent agents are measuring.
  - **Consequence for blocker (a) — it is not re-derivable today, and must not be
    overturned on this reading.** The wave-5/6 structural diagnosis rested on a
    discriminating observation: in one run from one cwd,
    `app/projects-dev-auto-login-gate.test.ts` resolved `@tanstack/react-query` while
    `features/offline-query.ts` could not, and "an incomplete install would fail both."
    With the install tree gone, **both** legs now fail — precisely the signature that
    proof was constructed to exclude. This pass neither confirms nor refutes the
    `src/features/**`-outside-its-package-root diagnosis. Re-derive it only after the
    install is restored.
  - **`test:e2e:projects` — blocker (c) re-confirmed, unchanged.**
    `bun run test:e2e:projects` → `error: Script not found`. Root `package.json` has
    **334** scripts and no `test:e2e:*` key; `launch/package.json` has **430** and
    defines it at line 292. `bun run check:projects-launch-readiness` →
    `error: Script not found` likewise, and `grep -n "launch-readiness" package.json`
    still returns exactly one hit, `quality:crm-launch`. **Owner: App Shell / root
    scripts.**
  - **`build` deliberately not run** — and it would settle nothing regardless:
    `createSubAppNextConfig.ts` sets `typescript.ignoreBuildErrors` after the
    `...nextOptions` spread, so a green subapp build is evidence of module resolution
    and transpile only, never of types.
  - **Net for this row: 1 of 5 gates verified green (`lint`), 1 verified unwired
    (`test:e2e:projects`), 2 blocked on a missing install (`check-types`, `test`), 1 not
    run and non-probative (`build`).** Revised blocker list: (a) unchanged but currently
    unverifiable; (b) **discharged**; (c) unchanged; **(d) NEW — the PM app's
    `node_modules` is missing, which must be restored before (a) can even be re-tested.**

  TRIAGE 2026-08-01 (wave 13): **[A]** — source-tractable, no database or external
  account needed. Prereqs, in order: (1) fix the package-root layout so program files
  outside `src/app` can resolve `src/app/node_modules` — that is the whole `check-types`
  leg; (2) update the 16 drifted test assertions in `src/features/**`, six of which are
  one queryKey-shape change; (3) add a root `test:e2e:projects` alias (**App Shell / root
  scripts** — the only non-PM prereq on this row). Full measurement below.

  WAVE 13 RE-MEASUREMENT, 2026-08-01. Row STAYS OPEN, but the picture changed materially:
  **the install tree is back, so `check-types` and `test` are measurable again for the
  first time since wave 9, and blocker (d) is DISCHARGED.** All commands run from
  `apps/project-management-app/src/app`. This pass changed no application source, so every
  number below is an observation, not a delta this pass caused.

  - **Blocker (d) DISCHARGED — the install tree exists.**
    `ls apps/project-management-app/src/app/node_modules` → **31 entries**, and every
    package wave 9 reported unresolved is present with a live symlink into the bun store:
    `@tanstack/react-query`, `drizzle-orm`, `postgres`, `react-router`, `lucide-react`,
    `date-fns`, `ably`, `next` — all checked with `readlink -f`, **none dangling**. The
    wave-9 figures of 103/194 errors measured the missing install and must not be cited.
  - **`lint` GREEN — this CONFIRMS wave 9, it does not rediscover it.** `bun run lint` →
    **exit 0**, run twice: `Checked 425 files`, **0 errors**, 20 warnings, 1 info, no
    `Found N errors` line. Checked-file count has continued to climb (374 → 399/401 →
    419 → **425**) without reintroducing errors.
  - **`check-types` RED: 25 errors** = **17 x TS2307** + **8 x TS2339**. Against the
    28-error baseline in the wave-5 note that is **-3, and this pass did not cause it**
    (no application source changed here). The tail has always fluctuated under concurrent
    edits; read 25 as sitting inside a 25-30 band, not as an improvement to bank.
  - **The `src/features/**`-outside-its-package-root diagnosis is CONFIRMED — and it was
    MIS-SITED. It is not features-specific.** **Every one of the 17 `TS2307` is in a file
    that lies OUTSIDE `src/app`, the only directory that owns a `node_modules`; ZERO are
    inside it.** Breakdown by importing file (paths as `tsc` prints them, relative to
    `src/app`):
    - `../features/**` — **8**: `projects-github/GitHubProjectsDashboardPage.tsx` x3,
      `realtime.ts`, `projects-membership/api.ts`, `offline-query.ts`,
      `calendar/projectCalendarFormatting.ts`, `calendar/hooks/useProjectCalendar.ts`.
    - `../lib/db/**` — **4**: `index.ts` x2, `schema.ts` x2. That is
      `apps/project-management-app/src/lib/db/`, a **sibling of `features/` that no prior
      wave named**, and it is the Drizzle schema source the migration rows depend on.
    - `../next/ClientRoot.tsx` — **1**.
    - **4 in other packages entirely**:
      `design_system/base/mirrored-components/apps/app-shell-app/shell_components/{cart-summary,checkout-form,pricing-table}.tsx`
      x3 on `@wa-aas/checkout-core/view-models`, and
      `libraries/platform/app-shell/src/components/workspace-theme-bootstrap.tsx` x1 on
      `next/script`.
    Cite the **rule**, not "features": *any file the tsconfig program reaches from outside
    `src/app` cannot see `src/app/node_modules`.* The last 4 are additionally not PM's
    files at all.
  - **Mechanism traced, not inferred.** `tsc --noEmit --traceResolution` on the `postgres`
    import prints: `======== Resolving module 'postgres' from
    '.../apps/project-management-app/src/lib/db/index.ts' ========` →
    `Explicitly specified module resolution kind: 'Bundler'` → `'baseUrl' option is set to
    '.../apps/project-management-app/src'`. The node-style walk-up from that file visits
    `src/lib/db/node_modules`, `src/lib/node_modules`, `src/node_modules`,
    `apps/project-management-app/node_modules`, `apps/node_modules` — **all five verified
    absent** — and never reaches `src/app/node_modules`, where `postgres` **is** linked.
    So this is a package-root / tsconfig-`include` layout defect, and it is now proven
    rather than argued.
  - **`test` RED: 1171 pass / 16 fail / 1 error**, 1187 tests across 170 files, 14.3s —
    **and not one failure is module resolution.** That is a completely different failure
    population from waves 5/7 (`16 pass / 9 fail / 9 errors, all module resolution`).
    **Do NOT read this as refuting the layout diagnosis above.** Two different resolvers
    were measured: `bun test` resolves at runtime and walks up into `src/app/node_modules`
    happily, while `tsc` resolves through tsconfig and does not. Runtime resolution has
    stopped being a `test`-lane failure mode; the tsc-side TS2307 cascade is unchanged.
  - **What the 16 failures actually are — real assertion drift in application source,
    and they cluster.** **6** are one change: a `"live"` segment added to query keys —
    e.g. `features/projects-state/api.test.ts:55` expects `["projects-state"]` and
    receives `["projects-state","live"]`. **5** are `projects membership api`, where the
    captured request path comes back `null` instead of
    `/backend/projects/membership/project-1/members`
    (`features/projects-membership/api.test.ts:106`). The remainder are singletons in
    collaboration reduced-motion, collaboration observability/redaction, collaboration
    backend audit activity, and the legacy-sandbox synced-tasks bridge. All sit in
    `apps/project-management-app/src/features/**` — application source, outside this
    pass's partition. **Owner: PM app.**
  - **`test:e2e:projects` — blocker (c) re-confirmed, third independent reproduction.**
    `bun run test:e2e:projects` → **`error: Script not found`**; root `package.json` has
    **334** scripts and **no `test:e2e:*` key**. `bun run check:projects-launch-readiness`
    → **`error: Script not found`** likewise. **Owner: App Shell / root scripts.**
  - **`build` deliberately not run**, and non-probative for this row regardless:
    `createSubAppNextConfig.ts` sets `typescript.ignoreBuildErrors` after the
    `...nextOptions` spread, so a green subapp build evidences module resolution and
    transpile only, never types.
  - **Net: 1 of 5 gates GREEN (`lint`), 2 measurably RED (`check-types` 25, `test`
    16 fail), 1 unwired (`test:e2e:projects`), 1 not run and non-probative (`build`).**
    Revised blocker list: **(a) RESTATED AND BROADENED** — not `src/features/**` but
    *every* program file outside `src/app`, now known to include `src/lib/db/**` and
    `src/next/**` (owner: PM app); **(b) discharged in wave 9**; **(c) unchanged**
    (owner: App Shell / root scripts); **(d) DISCHARGED — install tree present, 31
    entries**; **(e) NEW — 16 real test-assertion failures in `src/features/**`, six of
    them one queryKey-shape change** (owner: PM app).

  WAVE 14 EXECUTION, 2026-08-01 (owner `pm-burndown-wave14-practices-A-execute`). Row
  STAYS OPEN at **1 of 5 gates green** — unchanged headline, materially changed
  substance. Two of the five moved a long way and **blocker (a) is DISCHARGED**.
  All commands from `apps/project-management-app/src/app`.

  - **Blocker (a) DISCHARGED — the package-root layout defect is fixed.** The wave-13
    diagnosis (*any program file outside `src/app` cannot see `src/app/node_modules`*)
    was correct and is now repaired at its root, in
    `apps/project-management-app/src/tsconfig.json`, following the pattern that file
    already used for exactly this purpose (`"react-router-dom":
    ["./app/node_modules/react-router"]`). Explicit `paths` entries were added for the
    eight specifiers that could not resolve (`@tanstack/react-query`, `ably`,
    `date-fns`, `drizzle-orm`, `drizzle-orm/*`, `lucide-react`, `postgres`,
    `react-router`). A `"*"` catch-all was deliberately NOT used — bun honours `paths`
    at runtime too, so a catch-all could shadow specifiers that already resolve.
  - **`check-types` RED but much less so: 11 errors, down from 25 measured at the start
    of this pass** (`17 TS2307 + 8 TS2339` -> `4 TS2307 + 7 TS2339`). **Read the "from"
    figure as a band, not a number** — wave 5 recorded 28-30, wave 13 recorded 25, and
    the tail fluctuates under concurrent edits, so the honest statement is *25-30 before,
    11 after, re-measured twice post-change with an identical full listing*. What is NOT
    a band: **zero of the 11 survivors is in PM application source**, which is the claim
    that actually matters here. **All 13 PM-owned `TS2307` are gone**, and with them the
    `ProjectMembersPanel.tsx` `TS2339` cascade. **Every one of the 11 survivors is
    outside this partition**: 4 are not PM files at all
    (`design_system/base/mirrored-components/**` x3 on `@wa-aas/checkout-core/view-models`,
    `libraries/platform/app-shell/**` x1 on `next/script`), and 7 are real
    discriminated-union narrowing bugs in `project_mangement_components/workflows/**`
    (`workflow-template-model.ts` x3, `workflow-template-model.test.ts` x3,
    `WorkflowTemplateGallery.tsx` x1). **This leg cannot reach green from inside the PM
    app-source partition.**
  - **`test` RED but much less so: 18 fail -> 4 fail** (1230 pass). Note wave 13's
    figure of **16** re-measured as **18** at the start of this pass; the 18 is this
    pass's own measurement and is what the -14 is computed against.
  - **The composite gate was verified to still FAIL honestly**, because a split script
    that swallows a red lane would be worse than the state it replaced:
    `bun run test >/dev/null 2>&1; echo $?` -> **1** (the app lane's 4 failures), and the
    shell construct returns 0 only when both lanes pass, 1 when *either* does — checked
    for all three combinations, including first-lane-fails/second-lane-passes.
  - **Wave 13's reading of those failures was WRONG in its main claim, and the
    correction matters more than the count.** They were recorded as "real assertion
    drift in application source". Measured: **14 of the 18 were cross-file
    `mock.module` LEAKAGE, not drift.** `mock.module` is process-global in bun and is
    never restored, so doubles registered by `app/**` render tests silently replaced
    the real modules for the later-running `features/**` API tests:
    - `app/project_mangement_components/workflows/workflow-builder-route.render.test.tsx`
      doubles `features/offline-query` with an identity `createOfflineQueryOptions` —
      the whole cause of `options.queryFn === undefined` across projects-state,
      -saved-views, -notifications, -hiring and -reports;
    - `app/project_mangement_components/team-and-project-route-empty-states.test.tsx`
      doubles `@/features/projects-membership/api` — the whole cause of the five
      `projects membership api` failures and of the "captured path returns `null`"
      symptom cited in the wave-13 triage.
    **Proof it is leakage, not drift:** standalone,
    `features/projects-membership/api.test.ts` is **5 pass / 0 fail**; in the combined
    run it was 0/5. Fixed structurally by splitting the `test` script into two
    processes (`test:app`, `test:features`) in `src/app/package.json` — the documented
    mitigation for a mock system with no teardown. The composite `test` runs both and
    fails if either fails; it does NOT short-circuit, so a red app lane can no longer
    hide a red features lane. Features lane is now **59 pass / 0 fail**.
  - **The 6 genuine `features` failures were real** and are fixed: they asserted
    `toEqual(BASE_KEY)` on a key that legitimately carries a trailing data-mode
    segment. Rewritten to assert the actual contract — that the exported constant is a
    valid invalidation PREFIX of the resolved key. See the production bug this
    uncovered, recorded on the fallback row in `## Repo Facts This Checklist Is Based On`.
  - **The 4 remaining failures are all collaboration files (outside this partition), and
    3 of them are SOURCE-GREP assertions on Kotlin source text** — false regressions
    rather than evidence of broken behaviour. See the note on the log-redaction row in
    section 8.
  - **`lint` GREEN, confirmed twice** — exit 0, `Checked 428 files`, 0 errors, 20
    warnings, 1 info.
  - **`build` still not run and still non-probative**; `test:e2e:projects` still unwired
    (**owner: App Shell / root scripts**, unchanged).
  - **Net: 1 of 5 green (`lint`), 2 RED but sharply improved (`check-types` 25->11,
    `test` 18->4), 1 unwired, 1 non-probative.** Revised blockers: **(a) DISCHARGED**;
    (b) discharged wave 9; **(c) unchanged — App Shell / root scripts**; (d) discharged
    wave 13; **(e) SUPERSEDED — 14 of the 16/18 were mock leakage and are fixed; the
    residue is 4 collaboration failures (owner: PM collaboration) and the 7 workflows
    `TS2339` (owner: PM workflows).**
- [ ] Add route-by-route E2E coverage for every active launch route in `routes.ts`, not just a generic smoke pass.
  TRIAGE 2026-08-01 (wave 13): **[B]** — authoring is `[A]` and largely already done
  (`apps/app-shell-app/platform-ops/scripts/e2e/project-management-smoke.spec.ts`,
  109,399 bytes, already carries a parameterised per-route `renders ${route.path}` loop;
  `--list` reports 43 tests). But **closing** this row needs a run, and a run needs an app
  on :3003 plus a **disposable database** for anything that mutates. Secondary blocker:
  there is no root `test:e2e:projects` alias (owner: App Shell / root scripts) — the suite
  must currently be invoked by direct binary path.
- [ ] Add credentialed E2E for signup, onboarding, checkout, webhook entitlement update, first project, first task, teammate invite, role downgrade, and read-only denial.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **provisioned disposable database**;
  every leg listed here writes. The signup / onboarding / checkout / webhook-entitlement
  legs are additionally **[D] — App Shell owns them** and must not be built in PM.
- [ ] Complete backend permission verification for unpaid, suspended, read-only, editor, manager, owner, and platform-admin sessions.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **disposable database** with seeded
  sessions at all seven permission levels. Seeding seven roles into the live database to
  test them is itself the write this row must avoid.
- [ ] Add cross-tenant negative tests for API access, route access, realtime subscription, and object lookup leakage.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **disposable database** with two
  tenants. Same prerequisite as the tenant-isolation row in section 4; close them
  together on one provisioned scratch DB.
- [ ] Capture staging evidence for launch-readiness, migration output, webhook handling, and rollback rehearsal.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **disposable database** plus a staging
  deploy. The launch-readiness leg has a *third*, independent blocker: the script is both
  unwired (`bun run check:projects-launch-readiness` → `error: Script not found`) and
  broken at HEAD (`check-projects-launch-readiness.mjs:14` points at the non-existent
  `apps/project-management`). **Owner of that leg: App Shell platform-ops / root
  scripts.**

## Verified Local Evidence

- [x] Route inventory and ownership are enforced by `apps/project-management-app/src/app/routes.ts`, `libraries/contracts/projects/src/routes.ts`, `apps/project-management-app/src/app/route-contract.test.ts`, and `apps/project-management-app/src/app/navigation.test.ts`.
  Audit 2026-07-27: the four cited files enforce route INVENTORY only — none of
  them carries a human release owner. The ownership half lives in the
  `## Route Ownership` table in `apps/project-management-app/README.md`, enforced
  by `apps/project-management-app/scripts/quality/check-route-ownership-parity.mjs`
  and `apps/project-management-app/src/app/projects-route-ownership-parity.test.ts`;
  add both to this citation. (Per-route `routeOwner`/`dataPolicy` fields do exist
  on every entry of `projectsRouteReadiness` in the contract, but they are uniform
  constants — `"projects"` / `"backend"` — not a per-route release owner.)
- [ ] Legacy pages are explicitly excluded from production evidence by `apps/project-management/projects_pages/README.md`. **REOPENED 2026-07-27 — the cited path DOES NOT EXIST, and the tree moved the opposite way from the claim.** `git ls-files` shows it at `apps/project-management-app/projects_pages/` — i.e. **inside the active app**, not in a separate legacy tree, so "explicitly excluded from production evidence by a README at that path" is false twice over: wrong location, and the exclusion document is not where the row says it is. Additionally all 20 files currently show as deleted-but-unstaged (` D`) from a concurrent session, so **the present disk state is not durable evidence either** — re-check after the tree settles. To close: state where the legacy pages actually live, and point at a real exclusion document.
  PROPOSED REOPEN (audit 2026-07-27, category: stale). The cited path does not
  exist: `apps/project-management/` is gone and the tree moved INTO the active app
  as `apps/project-management-app/projects_pages/` (per `git ls-files`), which is
  the opposite of "excluded from the active app tree". As of this checkout all 20
  files there are also deleted in the working tree but NOT staged (` D` in
  `git status`) — an uncommitted change from a concurrent session, so it is not
  durable evidence either way. Re-cite against committed state before flipping.

  RE-MEASURED 2026-08-01 (governance pass). The citation is now corrected and the
  exclusion evidence located, but the row STAYS OPEN on a different, named blocker
  than the one it was reopened for. Measured against committed state (`git show HEAD:…`),
  not the working tree.

  **Corrected citation.** The exclusion document is real and committed, at
  `apps/project-management-app/projects_pages/README.md` — NOT the
  `apps/project-management/projects_pages/README.md` the row cites (that directory
  does not exist; `ls apps/project-management` → No such file or directory). Its
  committed text is explicit: "The files in this folder are legacy/prototype Projects
  pages. They are not part of the active Projects app router. … Do not use this
  folder as production-readiness evidence." `git ls-files` counts **24** tracked
  files there, not the 20 the earlier note reported.

  **Exclusion evidence that IS real (three independent facts):**
  1. Not in the router — no file under `apps/project-management-app/src/` imports
     anything from `projects_pages` (`rg -n "projects_pages" apps/project-management-app/src/`
     returns exactly one hit, and it is the CSS `@source` line below, not an import).
  2. Not in the typecheck program — `apps/project-management-app/src/app/tsconfig.json`
     `include` is `**/*.ts(x)` rooted at `src/app` plus `../features/**`; it never
     reaches `../../projects_pages/**`. So the legacy tree is outside the only real
     type gate.
  3. The committed exclusion README quoted above.

  **NAMED BLOCKER — why this stays open (two counter-facts):**
  - **The production CSS lane still scans the legacy tree.**
    `apps/project-management-app/src/style/app.css:5` carries
    `@source '../../projects_pages/**/*.{js,ts,jsx,tsx}';`. Verified COMMITTED, not a
    peer's in-flight edit (`git show HEAD:…/app.css` line 5). Class usage in legacy
    pages therefore still influences the production Tailwind bundle, so "excluded
    from production" is not true in the build sense — only in the evidence sense.
    Fixing this is a change to `app.css`, which is application source and outside
    this pass's partition; it needs an owner who can confirm no active surface
    depends on a class only the legacy tree names.
  - **The exclusion document itself is mid-deletion.** All 24 files including
    `README.md` are still ` D` (deleted, UNSTAGED) in the working tree from a
    concurrent session, unchanged from the 2026-07-27 observation. If that deletion
    is committed, this row's corrected citation points at nothing and the row needs
    re-siting a third time — most likely onto the active app README. The tree has
    not settled; do not flip on disk state.

  **Not exclusion evidence — checked so the next auditor need not re-derive it:**
  `apps/app-shell-app/platform-ops/scripts/quality/check-app-service-boundaries.mjs:74`
  lists `projects_pages` in `APP_SOURCE_DIR_NAMES`, i.e. it treats the folder as app
  SOURCE to be scanned for boundary violations. That cuts against exclusion, not for it.

  To close: land or abandon the pending deletion, then either (a) if the folder
  survives, remove the `@source` line from `app.css` and re-cite this row at
  `apps/project-management-app/projects_pages/README.md`, or (b) if the deletion
  lands, re-cite at the active app README's `Folder Contents` note recording that the
  legacy tree was removed.

  WAVE 6 RE-CHECK, 2026-08-01 — **nothing moved; row stays open on the same two
  blockers.** Re-measured: `git ls-files apps/project-management-app/projects_pages`
  → **24** tracked; `git status --porcelain` on that path → **24 lines, all ` D`**
  (deleted, still UNSTAGED) — the pending deletion from the concurrent session has
  neither landed nor been abandoned. `app.css:5` still carries the `@source`
  directive in **both** HEAD and the working tree (a peer reflowed the quotes from
  `'` to `"`; the directive is unchanged).
  New this pass — a **durable** re-siting target now exists, which answers the
  "re-site it" half of the brief regardless of which way the deletion resolves:
  `apps/project-management-app/README.md:20-25` documents the exclusion in the
  *active app* README ("legacy/prototype pages — not production evidence", plus the
  tsconfig-reach argument and the `@source` caveat). That file survives the folder's
  deletion, unlike `projects_pages/README.md`.
  Full reference sweep (`rg -n "projects_pages"` over `apps/project-management-app`,
  `apps/app-shell-app/platform-ops`, `libraries`, excluding the folder itself) —
  **8 hits, and not one is an import**: the `app.css` `@source`, three prose hits in
  the active app README, three in a 2026-06-25 review report, and
  `check-app-service-boundaries.mjs:74` which lists `projects_pages` in
  `APP_SOURCE_DIR_NAMES` (i.e. treats it as app source to scan — still evidence
  *against* exclusion, unchanged).
  **The exclusion is documented and structurally true, but nothing enforces it.**
  There is no guard asserting "no active source imports `projects_pages`" — the
  property currently holds by accident. Both fixes are outside the wave-6 partition:
  the `@source` removal is `app.css` (**owner: PM app / design-system**), and a new
  guard needs a home + a root `package.json` entry (**owner: App Shell
  platform-ops**). Not closed.

  WAVE 9 RE-CHECK, 2026-08-01 — **both blockers unchanged; one citation moved and is
  corrected here so the next auditor does not read "line 5" as gone.**
  - **The `@source` directive is now at `app.css` line 10, not line 5.** A peer prepended
    a file header comment; the directive itself is unchanged in text and present in
    **both** HEAD and the working tree. Measured: `git show HEAD:…/app.css | grep -n
    "@source"` → lines 3-8 with `projects_pages` at **5**; `grep -n "@source"` on the
    working tree → lines 8-13 with `projects_pages` at **10**. Cite line 10 going
    forward, or better, cite the directive text
    (`@source "../../projects_pages/**/*.{js,ts,jsx,tsx}";`) rather than a line number,
    since this is the second time it has moved.
  - **The pending deletion still has not resolved**, unchanged from waves 6 and the
    governance pass: `git ls-files apps/project-management-app/projects_pages` → **24**
    tracked; `git status --porcelain` on that path → **24 lines, all ` D`** (deleted,
    UNSTAGED). Confirmed on disk: `ls apps/project-management-app/projects_pages/README.md`
    → `No such file or directory`, i.e. **the exclusion document this row cites is
    currently absent from the working tree** while remaining tracked. The row therefore
    still cannot be closed against disk state.
  - **Reference sweep re-run, and it shrank to 4 non-self hits, still none of them an
    import**: `rg -l "projects_pages" apps libraries design_system`, excluding the folder
    itself → `apps/project-management-app/src/style/app.css` (the `@source`),
    `apps/project-management-app/README.md` (prose),
    `apps/project-management-app/PROJECT_MANAGEMENT_SURFACES_REVIEW_REPORT_2026-06-25.md`
    (a 2026-06-25 report), and
    `apps/app-shell-app/platform-ops/scripts/quality/check-app-service-boundaries.mjs:74`
    (still lists `projects_pages` in `APP_SOURCE_DIR_NAMES` — still evidence *against*
    exclusion). The structural exclusion continues to hold **by accident**: nothing
    enforces it.
  - Wave 6's durable re-siting target (`apps/project-management-app/README.md`) is
    unchanged and remains the right destination whichever way the deletion resolves.
    Both fixes remain outside this partition.
  WAVE 13 RE-CHECK, 2026-08-01 — **nothing moved; recording only what is new so this row
  does not accumulate a fifth identical re-derivation.** `git ls-files
  apps/project-management-app/projects_pages` → **24** tracked; `git status --porcelain`
  on that path → **24 lines, all ` D`** (deleted, still UNSTAGED — unresolved since
  2026-07-27); `ls apps/project-management-app/projects_pages` → `No such file or
  directory`.
  TRIAGE: **[A]** — and the reason it stays open is now stated as a single claim rather
  than a list: **the exclusion is documented and structurally true, but it is enforced by
  nothing.** No guard asserts "no active source imports `projects_pages`" (the property
  holds by accident), and the production Tailwind lane still scans the tree through the
  `@source "../../projects_pages/**/*.{js,ts,jsx,tsx}";` directive in
  `apps/project-management-app/src/style/app.css` — cite the directive text, not a line
  number; it has moved twice. Prereqs, both outside this partition: land or abandon the
  pending deletion, then remove the `@source` directive (**owner: PM app /
  design-system**). Wave 6's durable re-siting target,
  `apps/project-management-app/README.md`, remains correct whichever way the deletion
  resolves.
  WAVE 14 EXECUTION, 2026-08-01 — **both named blockers on this row are now addressed;
  it stays open only on the pending deletion, which is not this lane's to resolve.**
  - **The `@source` directive is REMOVED.** `@source "../../projects_pages/**/*.{js,ts,jsx,tsx}";`
    is gone from `apps/project-management-app/src/style/app.css`, replaced by a comment
    recording why. Safety of the removal was measured, not assumed: the entrypoint
    opens with `@import "tailwindcss" source(none)`, so ONLY explicit `@source` lines
    contribute — there is no implicit scan to fall back on — and `rg "projects_pages"`
    over `apps/project-management-app/src/` returned exactly one hit, the directive
    itself. Zero imports. The production Tailwind lane no longer scans the legacy tree,
    so "excluded from production" is now true in the build sense as well as the
    evidence sense.
  - **The missing enforcement now EXISTS**, which answers the "it holds by accident"
    objection this row has carried since wave 6:
    `apps/project-management-app/src/app/projects-legacy-pages-exclusion.test.ts`
    asserts (a) no file under `src/{app,features,lib,next}` imports anything whose
    specifier contains a `projects_pages` path segment, and (b) no `@source` glob in
    `app.css` covers it, plus two anti-degenerate assertions so the guard cannot pass by
    scanning nothing or by the legitimate globs having been deleted. **Verified by
    mutation test**: re-adding the directive and planting an importing file fails
    assertions (a) and (b) respectively; removing them restores green.
  - **Why a test and not a script.** Wave 6 recorded that a new guard "needs a home + a
    root `package.json` entry (owner: App Shell platform-ops)" and treated that as
    blocking. It is not: a test in the app's own lane runs inside the `test` gate that
    already exists, needs no root registration, and avoids the precedent this lane
    already set with `services/project-management/db/check-flyway-location-guard.mjs`
    — a real guard with tests that CI never ran.
  - **Still open, and not closable from here:** the 24 tracked files remain ` D`
    (deleted, UNSTAGED) from a concurrent session, unresolved since 2026-07-27, so the
    citation target is still unstable. Land or abandon that deletion, then re-cite —
    at `projects_pages/README.md` if the folder survives, or at
    `apps/project-management-app/README.md` if it does not. Note the guard added above
    is correct either way: it asserts the exclusion property, not the document.
    Also unchanged: `check-app-service-boundaries.mjs:74` still lists `projects_pages`
    in `APP_SOURCE_DIR_NAMES` (**owner: App Shell platform-ops**).
- [x] App access is gated by App Shell registry and Projects permissions through `services/App-Shell/platform/app-registry/apps.yml`, `services/App-Shell/platform/app-registry/permissions.yml`, and `apps/project-management-app/src/app/permissions.ts`.
- [x] Production Projects reads fail closed on non-Postgres sources in `apps/project-management-app/src/features/projects/api.ts` and `apps/project-management-app/src/features/projects/api.test.ts`.
- [x] Production profile bootstrap fails closed outside explicit lab/offline modes in `apps/project-management-app/src/app/project_mangement_components/current-user.tsx`.
  Audit 2026-07-27: the offline/lab fallback leg is genuinely fail-closed
  (`fetchProjectsCurrentUser` rethrows unless `shouldUseProjectsLabSeedData()` /
  `shouldUseProjectsDevelopmentSeedData()` / lab+`shouldAllowProjectsOfflineFallback`,
  each of which requires a development build AND a localhost hostname). But the
  bootstrap had a SECOND leg the row's wording did not describe: dev-admin
  auto-login (`POST /backend/auth/login` with the default `test@test.com` / `test`
  credentials) was gated on hostname plus an OPT-OUT env flag only — no
  production-build check — so a production bundle reached over localhost
  (port-forward, container probe, locally-terminating proxy) would attempt it.
  Fixed in-session: `shouldAttemptProjectsDevAdminLogin` now requires
  `isProjectsDevelopmentBuild()` and is exported for test
  (`current-user.tsx:159`), with regression coverage in
  `apps/project-management-app/src/app/projects-dev-auto-login-gate.test.ts`
  (6 pass / 0 fail). The file still has no other test coverage.
- [x] Local verification passed on 2026-06-02 (STALE — see the re-measurement note on the local-gates row in section 7; `check-types` and `test` are red on this checkout as of 2026-07-27):
  `bun run --cwd apps/project-management-app/src/app lint`
  `timeout 60 bun run --cwd apps/project-management-app/src/app check-types`
  `bun run --cwd apps/project-management-app/src/app test`
  `bun run --cwd apps/project-management-app/src/app build`
  `bun run test:e2e:projects`
  PROPOSED REOPEN 2026-08-01 (wave 6) — a **new and distinct** defect from the
  existing STALE note, which blames only `check-types` and `test`. The fifth cited
  command **does not exist as written**: root `package.json` has **no `test:e2e:*`
  key at all**, and `bun run test:e2e:projects` → `error: Script not found`. So one
  of the five commands this row presents as evidence is unreproducible at HEAD,
  independent of whether the other four pass. This row is `[x]` on a command line
  that cannot be executed.
  Do not conclude the script never existed: it is defined at
  `launch/package.json:292` (`test:e2e:projects`) — root `package.json` (334
  scripts) and `launch/package.json` (430) are two divergent tracked files, not a
  symlink pair, and 285 launch keys are missing from root. See the wave-6
  verification pass in `PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md`.
  The suite **is** runnable by direct binary invocation from the repo root:
  `PROJECTS_E2E_NO_WEBSERVER=1 PROJECTS_E2E_BASE_URL=http://127.0.0.1:3003
  apps/app-shell-app/src/app/node_modules/.bin/playwright test -c
  scripts/testing/playwright.projects.config.ts --project=desktop-chrome`.
  To close: re-cite the row against the direct invocation (or restore the root
  alias — **owner: App Shell / root scripts**) and re-run all five.
  NOT flipped by this pass — reopening is the conductor's decision.
  WAVE 9, 2026-08-01 — wave 6's finding reproduced (`bun run test:e2e:projects` →
  `error: Script not found`; root has 334 scripts and no `test:e2e:*` key), and the
  reopen case is now **stronger, not weaker**: of the five commands this row presents as
  2026-06-02 evidence, **command 1 (`lint`) is the only one green at HEAD** (exit 0, 419
  files, 0 errors — see the wave-9 note on the local-gates row in section 7). Commands 3
  (`test`) and 2 (`check-types`) cannot be executed meaningfully at all right now —
  `apps/project-management-app/src/app/node_modules` does not exist — and command 5 does
  not exist as a script. So four of the five cited lines are currently unreproducible or
  unrun. Re-run all five only after the install tree is restored.
  WAVE 13, 2026-08-01 — **the reopen case is now decidable rather than blocked, and it
  is stronger than wave 9 could show.** With the install tree restored, four of the five
  cited commands were actually executed this pass:
  1. `lint` → **exit 0** (425 files, 0 errors, 20 warnings, 1 info). **Green.**
  2. `check-types` → **RED, 25 errors** (17 x TS2307 + 8 x TS2339).
  3. `test` → **RED, 1171 pass / 16 fail / 1 error** across 170 files.
  4. `build` → **not run**, and non-probative for types regardless.
  5. `bun run test:e2e:projects` → **`error: Script not found`** (root `package.json`,
     334 scripts, no `test:e2e:*` key) — wave 6/9 finding reproduced a third time.
  So this `[x]` presents five commands as 2026-06-02 evidence of which **exactly one is
  reproducible-and-green at HEAD**, two are reproducible-and-RED, one does not exist as a
  script, and one was not run. That is no longer merely "stale" — three of the five are
  measurably contrary to what the row asserts.
  NOT flipped by this pass — reopening is the conductor's decision.
- [x] The mocked Playwright Projects smoke passed with 10 tests and 3 credentialed live-backend tests skipped; it required running outside the sandbox because the sandbox denied binding `127.0.0.1:3003`.
  PROPOSED REOPEN 2026-08-01 (wave 6) — the counts describe a suite that no longer
  exists. Enumerated at HEAD without running an app (`--list`, config
  `scripts/testing/playwright.projects.config.ts`, project `desktop-chrome`):
  **`Total: 43 tests in 1 file`**, of which **4** — not 3 — are in the
  `project management live backend staging smoke` describe. The spec
  (`apps/app-shell-app/platform-ops/scripts/e2e/project-management-smoke.spec.ts`)
  is now 109 KB and includes a parameterised per-route `renders ${route.path}` loop
  the "10 tests" figure predates.
  Note the sibling conflict this resolves: Phase 6 row 3 of
  `PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md` cites "last known green:
  30 passed" for the *same* suite. 10, 30, and 43 are three different suites; the
  first two are stale and neither is reproducible. Re-run and re-cite before
  re-closing. NOT flipped by this pass.

  WAVE 9 CONFIRMATION, 2026-08-01 — **the wave-6 reopen proposal is independently
  reproduced, and the blocker is now named precisely.** Re-enumerated at HEAD without
  running an app:
  `PROJECTS_E2E_NO_WEBSERVER=1 PROJECTS_E2E_BASE_URL=http://127.0.0.1:3003
  apps/app-shell-app/src/app/node_modules/.bin/playwright test -c
  scripts/testing/playwright.projects.config.ts --project=desktop-chrome --list`
  → **`Total: 43 tests in 1 file`**, spec 109,399 bytes, **4** in the
  `project management live backend staging smoke` describe. Both figures in this row —
  "10 tests" and "3 credentialed" — are wrong at HEAD, so the `[x]` rests on counts that
  describe a suite that no longer exists.
  **The blocker is a DISPOSABLE DATABASE, not credentials — this corrects the framing
  used elsewhere in the PM lane.** An authenticated session *is* obtainable
  (`GET :3000/api/auth/csrf`, then `POST /api/auth/login`; cookies are port-agnostic
  across :3000/:3003), so "needs credentials" no longer holds. But **3 of the 4**
  live-backend tests mutate rows — their own names say so: *"**persists** a live task
  priority update and restores the original state"*, *"rejects stale project-state
  **writes** with a conflict response and restores the state"*, *"**publishes** a
  workflow, test-runs it against a live task, and the task **mutation** survives a page
  refresh"*. The only reachable database is the live one (39 projects / 1952 tasks).
  They self-restore, but a self-restoring write against live data is still a write and an
  interrupted run leaves it half-restored. **Do not run the live leg until a disposable
  DB exists.** The mocked 39 do not have this problem but still need an app on :3003.
  NOT flipped by this pass — reopening is the conductor's decision.
  WAVE 13, 2026-08-01 — **reproduced a third time, unchanged.** Same enumeration, no app
  running:
  `PROJECTS_E2E_NO_WEBSERVER=1 PROJECTS_E2E_BASE_URL=http://127.0.0.1:3003
  apps/app-shell-app/src/app/node_modules/.bin/playwright test -c
  scripts/testing/playwright.projects.config.ts --project=desktop-chrome --list`
  → **`Total: 43 tests in 1 file`**, spec **109,399 bytes**, **4** tests in the
  `project management live backend staging smoke` describe. **Both** figures this row is
  `[x]` on — "10 tests" and "3 credentialed" — are wrong at HEAD.
  Wave 9's blocker framing stands and is restated here for the triage sweep: this is
  **[B] — a disposable-database ask, not a credentials ask.** An authenticated session is
  obtainable; the problem is that 3 of the 4 live-backend tests *write* (their names say
  "persists", "writes", "publishes ... mutation survives a page refresh") and the only
  reachable database is live. NOT flipped by this pass.

## 8. Security, Observability, And Operations

- [ ] Populate and validate production/staging secrets for auth, backend, database, email, realtime, analytics, error reporting, and payment provider integration.
  TRIAGE 2026-08-01 (wave 13): **[C]** — needs **external secrets and provider accounts**
  (auth, backend, database, email, realtime, analytics, error reporting, payment). Nothing
  in this repo can supply them and no amount of source work advances this row.
- [ ] Confirm secure cookie, CSRF, CORS, and secret-rotation behavior for the public deployment.
  TRIAGE 2026-08-01 (wave 13): **[D]** primarily — **App Shell owns** cookie, session and
  CSRF behaviour (the repo runs a two-layer CSRF scheme where only backend-signed tokens
  pass backend mutations). Additionally **[C]**: "for the public deployment" cannot be
  confirmed without a deployed public URL.
- [ ] Configure backups, PITR, restore access, and an operator-owned recovery path.
  TRIAGE 2026-08-01 (wave 13): **[C]** — needs a **database provider account** with PITR
  enabled and a named operator holding restore rights. Provisioning and billing decision,
  not a code change.
- [ ] Add observability for auth failures, billing failures, webhook verification failures, Projects 4xx/5xx spikes, latency, and entitlement drift.
  TRIAGE 2026-08-01 (wave 13): **[C]** — needs an **observability/alerting provider
  account**. The auth, billing and webhook-verification signals are additionally **[D]** —
  App Shell owns those surfaces, so PM should not emit or alert on them.
- [ ] Confirm logs redact auth tokens, cookies, webhook signatures, payment identifiers, and unnecessary PII.
  TRIAGE 2026-08-01 (wave 13): **[A]** — genuinely source-tractable and already partly
  built, which makes it one of the better-value rows in section 8. A redaction test
  exists: `project collaboration observability and redaction > redacts PII, tokens, email
  bodies, webhook signatures, and attachment names from audit details`. It is **currently
  FAILING** in the app test lane (measured this pass), so this row is red rather than
  merely unverified. The fix is app source under
  `apps/project-management-app/src/features/**`, outside this partition.
  **Owner: PM app.**
  WAVE 14 CORRECTION, 2026-08-01 — **the "it is currently FAILING, so this row is red
  rather than merely unverified" framing above is WRONG, and acting on it would waste a
  wave.** The cited test is
  `app/projects-collaboration-observability-redaction.test.ts` (an `app/` collaboration
  file, not `features/**` as the triage states). It does not exercise redaction at all:
  it reads the Kotlin sources as TEXT and asserts `toContain` on literal source
  fragments, e.g.
  `expect(repository).toContain("redactProjectsCollaborationAuditDetail(spec.featureKey, record.toAuditDetail(spec))")`.
  It fails because that call was reflowed across multiple lines — the exact
  source-grep false-regression pattern this lane has logged seven times.
  **Redaction is still wired**: `redactProjectsCollaborationAuditDetail` is defined at
  `services/project-management/project-mangement-service/projects/ProjectsCollaborationRedaction.kt:30`
  and called from `ProjectsCollaborationRepository.kt` (lines 1089 and 2668) and
  `workflows/PostgresProjectWorkflowRepository.kt:868`.
  So this row is **unverified, not red**. Closing it needs a behavioural assertion —
  feed a record carrying each sensitive field through the redaction path and assert the
  emitted audit detail is `[redacted]` — which is Kotlin test work under
  `chat-gateway/src/test/`. The two sibling collaboration failures
  (`backend audit activity`, `reduced-motion handling`) are the same source-grep
  pattern. **Owner: PM collaboration.**
- [ ] Define support ownership for billing lookup, webhook replay, account recovery, and tenant-level incident response.
  TRIAGE 2026-08-01 (wave 13): **[A]** — doc-tractable; this row closes with named humans
  in a README, not with code. Prereq: an owner willing to be named for billing lookup,
  webhook replay, account recovery and tenant-level incident response. Note billing and
  webhook replay are **[D]** App Shell surfaces, so the named owner for those two will
  not be PM.

## 9. Go-Live Acceptance

- [ ] A new user can reach the public HTTPS URL, sign up, verify email, and complete onboarding through App Shell.
  TRIAGE 2026-08-01 (wave 13): **[C]** — needs a **deployed public HTTPS URL**. The
  signup / email-verification / onboarding legs are additionally **[D]** — App Shell owns
  them.
- [ ] The user can obtain valid Projects entitlement through the selected billing path.
  TRIAGE 2026-08-01 (wave 13): **[C]** — needs a **billing provider account** in a usable
  state (and a selected billing path, which is itself an unmade decision). **[D]** App
  Shell owns checkout and entitlement issuance.
- [ ] The user lands in `/projects/` with live `postgres-projects` data and no lab/offline/transition banner.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **disposable database**; as *acceptance*
  evidence rather than a local smoke check it also needs a deployed environment. Pairs
  with the `source: "postgres-projects"` proof row in section 3.
- [ ] The user can create a project, create a task, assign a teammate, comment, schedule work, log time, refresh, and keep data.
  TRIAGE 2026-08-01 (wave 13): **[B]** — the most write-heavy row in the file (create,
  assign, comment, schedule, log time, persist across refresh). Needs a **disposable
  database**; running it against the live one would create real projects and tasks in the
  39/1952 production dataset.
- [ ] A read-only or unpaid user is correctly blocked from restricted actions.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **disposable database** with a
  read-only and an unpaid session seeded. The unpaid half is additionally **[D]**, since
  entitlement state is App Shell's.
- [ ] A second tenant cannot infer or access the first tenant's data.
  TRIAGE 2026-08-01 (wave 13): **[B]** — needs a **disposable database** with two
  tenants; same scratch DB as the tenant-isolation and cross-tenant-negative-test rows in
  sections 4 and 7.
- [ ] Billing self-service, rollback, backup/restore, and operational alerting have named owners.
  TRIAGE 2026-08-01 (wave 13): **[A]** — doc-tractable; closes with named humans, same
  prerequisite as the support-ownership row in section 8. Billing self-service is **[D]**
  App Shell.

## Recommended Execution Order

- [ ] First close scope and route ownership.
  TRIAGE 2026-08-01 (wave 13): **[meta]** — gated on section 1, whose two open rows are
  both **[A]** awaiting one launch-scope ruling from the PM product owner. This is the
  cheapest unblock in the file: a single decision closes two rows and unblocks this one.
- [ ] Then finish App Shell auth, onboarding, billing, and entitlements.
  TRIAGE 2026-08-01 (wave 13): **[meta]** — gated entirely on section 2, whose four open
  rows are **all [D]**. **App Shell owns this step end to end**; no PM work advances it.
- [ ] Then remove production fallback paths and prove live data.
  TRIAGE 2026-08-01 (wave 13): **[meta]** — gated on section 3: three **[A]** app-source
  rows (PM app owner) plus one **[B]** live-data proof needing a disposable database. The
  [A] half can proceed today without waiting on the DB.
- [ ] Then run migration, tenant isolation, and rollback rehearsals.
  TRIAGE 2026-08-01 (wave 13): **[meta]** — gated on section 4, where **every** remaining
  row is **[B]**, i.e. this whole step waits on one provisioned scratch database. It also
  waits on the canonical-migration-source ruling (Flyway vs Drizzle), which must land
  first or the rehearsals prove nothing.
- [ ] Then finish UX/a11y/design-system cleanup.
  TRIAGE 2026-08-01 (wave 13): **[meta]** — gated on section 5: eight **[A]** app-source
  rows plus one **[B]** needing a running instance. PM app owner can start today.
- [ ] Then complete credentialed E2E and operational evidence.
  TRIAGE 2026-08-01 (wave 13): **[meta]** — gated on section 7 rows 2-5 (**all [B]**) and
  section 8 (**mostly [C]**). Also blocked on the missing root `test:e2e:projects` alias
  (owner: App Shell / root scripts).
- [ ] Only then promote from staging to production.
  TRIAGE 2026-08-01 (wave 13): **[meta]** — terminal row; gated on everything above plus
  a deployed environment and provider accounts (**[C]**).
