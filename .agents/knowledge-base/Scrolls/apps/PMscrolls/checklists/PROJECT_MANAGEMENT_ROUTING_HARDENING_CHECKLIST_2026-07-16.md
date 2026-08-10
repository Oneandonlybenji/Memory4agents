# Project Management Routing Hardening Checklist — 2026-07-16

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **30/37 (81%), 7 open.** State: **active**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Status: active
Owner lane: operations-team + app-shell platform
Source report: [Project Management Routing Review](../../../../../reports/app-project-management/PROJECT_MANAGEMENT_ROUTING_REVIEW_2026-07-16.md)
Companion strategy: [Project Management Routing Hardening Strategy](../strategies/PROJECT_MANAGEMENT_ROUTING_HARDENING_STRATEGY_2026-07-16.md)
Internal-route gating design: [Internal-Route Gating Design](../strategies/PROJECT_MANAGEMENT_INTERNAL_ROUTE_GATING_DESIGN_2026-07-17.md)

## Goal

Make the Project Management route contract, App Shell handoff, in-app router,
navigation exposure, readiness metadata, and runtime behavior describe the same
surface.

## Artifact setup

- [x] Preserve the source review as a dated Project Management report.
  Evidence: `PROJECT_MANAGEMENT_ROUTING_REVIEW_2026-07-16.md`.
- [x] Create a phased routing-hardening strategy linked to this checklist.
  Evidence: `PROJECT_MANAGEMENT_ROUTING_HARDENING_STRATEGY_2026-07-16.md`.
- [x] Record source, focused-test, shell-guard, and live local-runtime evidence
  separately. Evidence: report `Verification evidence` and `Proof boundaries`;
  strategy `Runtime and browser proof`.

## P0 — Restore declared legacy redirects

- [x] Decide whether the five top-level legacy aliases remain supported:
  `/workload/meetings`, `/workload/agents`, `/task-log`, `/library`, and
  `/object-library`. Decision: **retained** — the contract already declares them
  in `PROJECTS_TOP_LEVEL_ROUTE_REDIRECTS` and the strategy leans retain.
- [x] If supported, source the aliases from
  `PROJECTS_TOP_LEVEL_ROUTE_REDIRECTS` in
  `libraries/contracts/projects/src/routes.ts` and apply them in App Shell
  before `getShellAppByRoute()` returns no match. Evidence: `proxy.ts` imports
  the contract as `PROJECTS_TOP_LEVEL_COMPAT_REDIRECTS` and resolves it
  (query-preserving `NextResponse.redirect`) just before the
  `getShellAppByRoute()` call, no literals duplicated in the shell.
- [x] ~~If retired, remove the aliases...~~ N/A — aliases retained.
- [x] Add App Shell regression tests proving every retained top-level alias
  redirects to its canonical `/projects/*` route while preserving query
  parameters. Evidence: `proxy.test.ts` — per-alias redirect + query-preservation
  cases (data-driven over the contract), a contract-parity test, and a
  no-session case proving the destination (not the alias) does the gating.
- [x] Live-prove retained aliases through `http://127.0.0.1:3000`, not only the
  direct Projects port. **Proven 2026-07-17** against `wa-aas-app-shell` once its
  own rebuild → `next start` cycle completed (the container runs `next start`,
  no hot-reload; the stale build served `500`s until the new build came up).
  All five aliases return `307` to their canonical `/projects/*` target with the
  query string preserved:
  - `/task-log?tab=open&sort=recent` → `/projects/manager/task-log?tab=open&sort=recent`
  - `/library?q=1` → `/projects/manager/library?q=1`
  - `/object-library?probe=live` → `/projects/manager/object-library?probe=live`
  - `/workload/meetings?x=y` → `/projects/workload/meetings?x=y`
  - `/workload/agents?a=b` → `/projects/workload/agents?a=b`
  Destination gating proven: following `/task-log?tab=open` chains
  `307 → /projects/manager/task-log?tab=open → 307 → /login?returnTo=…&proxyAlert=no_session`,
  i.e. the alias only rewrites the path and the canonical target runs the normal
  session/entitlement gate. Legal control redirect still `307`s.
  - **Resolved side finding:** the earlier `/_not-found` `InvariantError` (every
    unknown path returning `500`) was a **stale-build artifact** — the fresh
    build fixed it; `/zzz-unknown-xyz` now correctly returns `404`.

## P0 — Align readiness with navigation and direct access

- [x] Define enforceable semantics for `ready`, `preview`, `internal`, and
  `hidden` Project Management routes. Evidence: `projectsRouteExposure` +
  `resolveProjectsRouteDiscovery` / `resolveProjectsRouteDirectAccess` in the
  contract derive sidebar/palette/direct-access from readiness state
  (ready/preview→visible/allowed, internal→audience-gated, hidden→hidden/denied);
  documented in the contract header table.
- [x] Replace hand-built sidebar groups with selectors derived from canonical
  route metadata plus intentional presentation grouping. Evidence:
  `SIDEBAR_WORKSPACE_NAV_ITEMS` and the command palette now filter through
  `isProjectsRouteDiscoverable(...)` (contract exposure policy); presentation
  grouping stays app-owned. (Sidebar still lists items by hand — the exposure
  filter is applied on top; a fuller data-driven rebuild is optional follow-up.)
- [x] Remove `hidden` routes from normal sidebar and command-palette discovery.
  Evidence: the four `/projects/operations/*` hidden routes previously leaked
  into the command palette; `isProjectsRouteDiscoverable` now excludes them.
  Test: `projects-route-exposure.test.ts`.
- [~] Gate `internal` routes by an explicit audience rule; do not rely only on
  `sidebarVisible: false`. **Mechanism decided = permission (owner re-vote
  2026-07-17). Client gating done + verified; backend RBAC written but
  BUILD-UNVERIFIED — this is the branch's actual deliverable and the blocking
  gate.** See [Internal-Route Gating Design](../strategies/PROJECT_MANAGEMENT_INTERNAL_ROUTE_GATING_DESIGN_2026-07-17.md).
  - **Backend (authoritative RBAC) — written, NOT compiled:**
    `ProjectsAccessPolicy.canAccessInternal = isPlatformAdmin() || canManage` +
    `requireInternalAccess` (→ `ApiForbiddenException`), applied to ALL
    `ProjectsGitHubController` endpoints (6) and every `ProjectWorkflowController`
    endpoint (via `withSession`), plus new `ProjectsAccessPolicyTest` /
    `ProjectWorkflowAccessTest`. **A clean Gradle build was NOT achievable in this
    environment** (concurrent multi-agent builds sharing the Gradle home + Kotlin
    daemon; in-flight uncommitted edits on sibling hard-dep modules
    `legal-service`/`customer-success-service`/`game-service`). Correctness is
    inspection-level only. **Env cleanup needed before verifying:** a leftover
    idle Kotlin daemon was left on the shared Gradle home, and this repo's
    regenerable `services/App-Shell/app-shell/build/classes/kotlin/main` was
    cleared (cold app-shell compile next run). **Blocking verify step:** from
    `services/chat/chat-gateway`, once no other Gradle build is active,
    `./gradlew test --tests "chat.gateway.projects.ProjectsAccessPolicyTest" --tests "chat.gateway.projects.workflows.ProjectWorkflowAccessTest"`
    (NOT the `chat.gateway.projects.*` wildcard — it needs Docker/testcontainers).
  - **Behavior change to communicate:** real non-manage users who currently have
    Projects read access will get `403` on the GitHub dashboard + workflow
    builder once this lands. Intended RBAC tightening.
  - **Client (UX / defense-in-depth) — done + verified:** `permissions.ts`
    `canAccessInternal` mirrors the backend predicate; `isProjectsRouteDiscoverable`
    gates discovery; `Layout` `isProjectsDirectAccessDenied` renders
    `ProjectsNotFound`. Tests green, typecheck clean.
  - (Superseded 2026-07-17) Earlier flag-deferral note:
  - Discovery: gated behind an `internalAudienceEnabled` context that
    **defaults closed** (owner decision 2026-07-17: default-deny). Internal
    routes (`automation`, `github`) and `hidden` routes are therefore excluded
    from sidebar + command-palette discovery. Interim consequence, accepted by
    the owner: because `automation`/`github` have `sidebarVisible: false`, the
    palette was their only nav path, so they are currently discoverable via no
    nav surface until the flag lands (direct URL still resolves — see below).
  - Mechanism: **research on 2026-07-17 inverted the flag-vs-permission cost
    picture — pending owner re-decision.**
    - Threat model: backend endpoints for internal/hidden routes
      (`ProjectsGitHubController`, workflows/automation, operations) are
      **authenticated + tenant-scoped** (no cross-tenant leak) and several go
      through `ProjectsAccessPolicy` (`app.projects.access` / workspace
      read/manage perms). What is **not** enforced anywhere is an *internal
      audience* restriction — any user with Projects read access can reach
      automation/github/operations. That intra-tenant gap is the actual RBAC
      item (github read only calls `requireSession`, no access-policy gate).
    - Feature-flag path (earlier choice) is **more** expensive than stated:
      per-tenant flags live only in org-scoped `company_settings` and are
      consumed at the shell edge to gate whole apps; they are **never forwarded
      into the Projects subapp**. Gating routes by flag = net-new transport, and
      a flag is a rollout on/off, not a per-user audience gate.
    - Permission path is **cheaper and precedent-aligned**: `ProjectsAccessPolicy`
      already gates by permission/role with an `isPlatformAdmin()` short-circuit,
      and the client already receives `permissions`/`roles`/`organizationRole`
      from `/backend/session/check` via `current-user.tsx`. Add a
      `requireInternalAccess`/`canAccessInternal` (e.g. `platform.admin` OR org
      owner/admin OR a new `app.projects.internal` permission), apply it to the
      internal-route controllers, and expose the boolean to
      `isProjectsRouteDiscoverable` + the router direct-access guard.
    - Scope: default **org-scoped** (the only backend store; matches how
      `tech`/`sandbox` internal apps are gated). Workspace granularity = future
      refinement, not a blocker.
- [x] Decide whether hidden direct URLs return a Projects not-found response or
  require an explicit local/internal route-state gate. Decision: **not-found
  (404)** (owner call 2026-07-16). **Client gate landed 2026-07-17:** `Layout`
  applies `isProjectsDirectAccessDenied(pathname, { internalAudienceEnabled })`
  and renders `ProjectsNotFound` — hidden always, internal unless permitted —
  instead of rendering the route. The authoritative **backend** RBAC gate
  (`ProjectsAccessPolicy.requireInternalAccess` on the internal-route
  controllers) is being added in the same slice; until it lands, hidden/internal
  **data endpoints** stay read-gated only (no cross-tenant leak; intra-tenant).
- [x] Add tests covering sidebar, collapsed sidebar, command palette, and
  direct-route policy for all internal and hidden paths.
  `projects-route-exposure.test.ts` covers sidebar + command-palette exposure
  **and** `isProjectsDirectAccessDenied` for every hidden/internal path (both
  gate states). Collapsed-sidebar shares the same static `SIDEBAR_WORKSPACE_NAV_ITEMS`
  source, so it is covered by the sidebar assertions.

## P1 — Make unknown routes observable

- [x] Replace the wildcard dashboard redirect in
  `apps/project-management-app/src/app/routes.ts` with a Projects-specific
  not-found surface. The `path: "*"` element now renders
  `ProjectsNotFound` (`reason: "unknown-route"`) inside the workspace chrome
  instead of `redirectToProjects("/projects/")`.
  - **Soft-404 caveat:** Projects is served by the Next optional catch-all
    (`src/app/[[...path]]`), so unknown `/projects/*` URLs still return **HTTP
    200** with the SPA shell and react-router renders the not-found surface
    client-side. This satisfies the "observable, not a silent dashboard" intent
    but is **not a true HTTP 404**. A real 404 status would require the catch-all
    page/middleware to detect unknown/hidden paths server-side (it would need the
    route table + session permissions server-side) — deferred as a separate
    decision, not built here.
- [x] Preserve legacy redirects as explicit routes before the wildcard. The
  `PROJECT_ROUTE_REDIRECTS.map(...)` block is mounted before `path: "*"`;
  asserted by `projects-not-found-routing.test.ts`.
- [x] Emit route-load/not-found telemetry with the originally requested path.
  `ProjectsNotFound` fires `reportProjectsRouteNotFound({ pathname, reason })`
  on mount (`projects.route.not_found`), recording the **path only** (query/hash
  stripped — no sensitive params). `reason` distinguishes `unknown-route` (wildcard)
  from `access-denied` (Layout exposure guard).
- [x] Add a browser smoke proving an invalid `/projects/*` URL does not silently
  render the dashboard. Source-level wiring is asserted by
  `projects-not-found-routing.test.ts`. Live browser smoke executed 2026-07-27
  with Playwright/chromium against `http://127.0.0.1:3003` (container serving,
  build freshness confirmed — served chunks contain `unknown-route`,
  `access-denied`, `projects.route.not_found`). Asserted two-sided so a blank
  screen or hydration failure cannot pass: control `/projects/` renders the
  dashboard and does NOT show not-found copy; `/projects/zzz-nope`,
  `/projects/team/zzz-nope`, and `/projects/manager/nope-nope` each render the
  not-found surface, echo the requested path, and expose a back-to-dashboard
  link. Component: `ProjectsNotFound.tsx:41`. Timing gotcha for re-runs:
  unauthenticated bootstrap takes 30–90s (three `/backend/*` `401`s → queued
  offline mode); wait on the not-found text, never `networkidle`.

## P1 — Reconcile route-status truth

- [x] Reconcile `module-catalog.yml` transitional status with the App Shell
  manifest's `maturity.status: "live"` claim. Resolved 2026-07-27: they describe
  different axes and were never in conflict. `launch/module-catalog.yml:104-109`
  `status: transitional` tracks default build/start profile inclusion;
  `libraries/platform/app-shell/src/manifest/subapps.json:178-183`
  `maturity.status: "live"` tracks runtime maturity. Confirmed by the identical
  pattern on `chat-app` (catalog `transitional`, manifest `live`) and by
  `crm-tool` (`status: promoted`, note "Included in optimized default
  build/start"). Fixed by clarifying the catalog `notes:` at
  `launch/module-catalog.yml:109`; no status value changed, since the app
  genuinely is excluded from the default build profile.
- [x] Reconcile the README ownership table with route readiness, especially
  `/projects/admin/design-system`. Fixed 2026-07-27 at
  `apps/project-management-app/README.md:89` — Route Ownership row changed
  `Native production` → `Native transition`. The contract lists that path in
  `PROJECTS_INTERNAL_ONLY_ROUTE_PATHS` (`routes.ts:19`, state `internal`), nav
  places it in the audience-gated `admin` section (`navigation.ts:240-246`), and
  the README's own prose at line 131 already said `internal` — the table cell
  was the sole contradiction.
- [ ] Decide whether only the dashboard and project detail should remain
  `ready`, or promote other production-proven routes intentionally.
- [x] Keep `libraries/contracts/projects/src/routes.ts` and the linked
  `apps/app-shell-app/contracts/projects` view synchronized through their
  existing shared-file/symlink arrangement. Verified 2026-07-27: `readlink -f
  libraries/contracts` → `apps/app-shell-app/contracts` (directory-level
  symlink). `stat -c %i` returns the identical inode `6192449488035529` for both
  `routes.ts` paths, and all 7 files in the package match inodes
  (`api-contract.ts`, `collaboration.ts`, `index.test.ts`, `index.ts`,
  `routes.ts`, `swarm-activity.ts`, `task-workflows.ts`). They are the same file
  on disk, not copies — sync is structurally guaranteed and cannot drift while
  the symlink is intact. Satisfied by the existing mechanism; no change needed.
- [x] Add a guard that fails when README ownership labels, navigation exposure,
  and contract readiness contradict each other. New
  `apps/project-management-app/scripts/quality/check-route-ownership-parity.mjs`,
  root script `quality:projects-route-ownership`. **Conductor re-ran it:**
  `Projects route ownership parity guard passed. Checked 17 README ownership
  row(s) against 45 canonical routes, contract readiness, and 34 navigation
  destinations.` Teeth proven by `projects-route-ownership-parity.test.ts`
  (13 pass, 0 fail) with six synthetic contradiction fixtures — production label
  on an audience-gated route, team-owned label on a hidden route, transition
  label on a GA route, README documenting a route the contract doesn't declare,
  a label outside the vocabulary, and navigation exposing a contract-gated route.
  **It reads live state rather than a snapshot** — proven mid-session: the guard
  was authored while README:89 still said `Native production` (contradicting
  readiness `internal`), and went green only after the sibling agent corrected
  that cell.
  Guardrail status: **MANUAL** as a root script, plus live in the PM app test
  lane via `changed:test` on PM-path PRs. Deliberately NOT chained into
  `quality:shell-routes`, because it imports `navigation.ts` (runtime
  `lucide-react`) and a dependency skew would redden the shell gate repo-wide.
  Suggested follow-up (not applied): add `bun run quality:projects-route-ownership`
  to the "Boundary policy gates" block of `.github/workflows/ci.yml`.

## P1 — Strengthen guard coverage

- [x] Extend the Projects route-contract parity test so it validates exposure
  policy, not only router-path membership. `route-contract.test.ts` gains
  `resolves exposure metadata for every router-served route` and `classifies
  every router-served route as a known discovery/direct-access pair`, plus a new
  `projects route exposure metadata parity` suite (exposure derived from
  readiness; internal-only paths must compute `internal`, not `hidden`;
  discoverable implies not-denied). `bun test route-contract.test.ts` →
  **14 pass, 0 fail, 477 expect() calls**. Non-vacuous by construction: a
  router-served floor of `>= 30` paths is asserted at `:53`, and the internal-only
  assertion binds `PROJECTS_INTERNAL_ONLY_ROUTE_PATHS` → `state === "internal"` →
  `directAccess === "audience-gated"`. Two pre-existing type errors fixed in
  passing (`import.meta.dir`, `Set<string>`).
- [x] Extend `quality:shell-routes` or add a focused guard for top-level
  cross-app compatibility redirects. New
  `services/App-Shell/app-shell-guards/check-top-level-route-redirects.mjs`,
  chained into `quality:shell-routes` in `package.json`, `launch/package.json`,
  and `scripts/root-command-aliases.json` (the alias CI actually invokes).
  `bun run repo:run quality:shell-routes` → `Top-level compatibility redirect
  guard passed. Checked 5 contract-sourced alias(es) against proxy resolution
  order, canonical targets, middleware matcher coverage (26 pattern(s)), subapp
  basePaths, and earlier proxy resolvers.` Teeth: 14 pass / 0 fail across 8
  mutations — hard-coded alias literals, resolution moved after
  `getShellAppByRoute()`, resolution removed, non-canonical target, hidden
  target, narrowed matcher, `/crm` basePath collision, and
  `LEGAL_COMPAT_REDIRECTS` / public-front-end shadowing.
  Guardrail status: **🟢 LIVE-IN-CI** — reached by `ci.yml` "Boundary policy
  gates" → `bun run repo:run quality:shell`. Imports only type-level
  `libraries/contracts/**` and `libraries/platform/public-ui/**`, so it adds no
  app-dependency risk to the shell gate.
  Caveat: the matcher-coverage assertion is currently satisfied by the `"/:path*"`
  catch-all, so it only bites if someone narrows `config.matcher` — the mechanism
  itself is proven by `matcherToRegExp` unit cases plus the narrowed-matcher mutation.
- [x] Add a test ensuring hidden/internal route metadata is consumed by the
  actual sidebar and command-palette builders. New
  `apps/project-management-app/src/app/projects-nav-exposure-consumption.test.ts`
  → **11 pass, 0 fail**. Asserts that `project-command-palette.tsx` filters
  *every* nav list it spreads through `isProjectsRouteDiscoverable(..., "commandPalette", discoveryContext)`,
  that `Sidebar.tsx` routes *every* imported `SIDEBAR_*` collection through
  `filterProjectsSidebarNavItems(..., discoveryContext)` (including the
  `.map(group => filter(group.items))` shape), and that hard-coded palette literals
  are never hidden/internal — then re-checks behaviour against the real exported
  inventories. **Mutation-probed:** removing the `OPERATIONS_NAV_ITEMS` filter
  wrapper, and separately adding an unfiltered 4th `SIDEBAR_QUICK_NAV_ITEMS`,
  each produced `DETECTS REGRESSION: true`.
  Caveat: consumption is asserted on source text (palette/Sidebar cannot be
  imported under `bun test` — CSS + ui-kit). A consumer that renamed the filter
  or built nav inline without importing from `../navigation` would evade it;
  both mutation probes cover the realistic regressions.
- [x] Remove obsolete allowlists such as
  `ROUTER_INTERNAL_ONLY_ALLOWLIST` when canonical metadata covers the route.
  Removed; the parity filter now asserts contract membership **unconditionally**.
  Its sole entry `/projects/github` is canonical at
  `libraries/contracts/projects/src/routes.ts:53` with readiness `internal`.
  **Conductor-verified:** the identifier survives only inside an explanatory
  comment recording the removal (`route-contract.test.ts:58-61`) — the `Set` and
  every exception path are gone — and `it("lists every router-served route in the
  contract")` passes with no exemptions (14 pass, 0 fail). Scoping note:
  `route-visibility.ts` is a pure re-export shim of the contract, not an allowlist,
  and `PROJECTS_INTERNAL_ONLY_ROUTE_PATHS` / `projectsProductionPaths` are
  canonical metadata — all correctly left alone.

## Verification

- [x] `bun test apps/project-management-app/src/app/route-contract.test.ts apps/project-management-app/src/app/route-redirects.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/backend-proxy-config.test.ts`
  Evidence: 19 passed, 0 failed on 2026-07-16.
- [ ] `bun test apps/app-shell-app/src/app/proxy.test.ts apps/app-shell-app/src/lib/workspaceRegistry.test.ts`
  Current evidence: 66 passed, 8 failed on broader feature-flag and launchpad
  visibility expectations. Keep open until the focused suite is green or its
  baseline is explicitly reconciled.
  **RE-MEASURED 2026-08-01 (burn-down wave 10, owner `pm-burndown-wave10-routes-and-parity`).
  STAYS OPEN — still red, still App-Shell-owned, and the recorded baseline no longer
  reproduces.** Ran the row's exact command: **77 pass / 15 fail** across 92 tests,
  reproduced identically on two consecutive runs. (The **first**, *cold-cache* invocation
  of the same command reported 64 pass / 28 fail; that number did **not** reproduce on
  either subsequent run and should be discarded — treat 77/15 as the figure. Per-file in isolation: `proxy.test.ts` 64/7,
  `workspaceRegistry.test.ts` 13/8, which sums exactly to 77/15, so there is **no**
  cross-file state pollution in this pair.)
  The 15 failures split cleanly and **none touch `apps/project-management-app`**:
  7 under `proxy lab routing` (enabled-app / sandbox / operations-admin gating) and
  8 under `workspace registry identity mapping`. All 8 registry failures share one root
  cause — `loadResolvedWorkspaceRegistry` (`apps/app-shell-app/src/lib/workspaceRegistry.ts:74`)
  now **throws** `App registry validation failed: Registry app crm is onboardingRequired
  but not enabled`, so the tests fail on an exception rather than an expectation. That is
  consistent with the onboarding wiring at HEAD (`77f943ddc fix(app-shell): ... wire
  onboarding progress`) and is an App-Shell registry-config invariant, not a routing defect.
  **Owner: App Shell** (it owns onboarding + entitlements + the workspace registry).
  The row's "66 passed, 8 failed" line is superseded: the suite has grown to 92 tests,
  so that baseline cannot be compared to the current run. Do not close this row from PM.
- [ ] `bun run quality:shell-routes` **REOPENED 2026-08-01 (burn-down wave 1, conductor-applied after independent verification).** REGRESSED, cause OUTSIDE PM: the command now exits 1 — 'apps/tech-app must import @wa-aas/app-shell/style/tech/index.css'. Doubly stale: the guard prints a baseline of THREE known violations, not the seven this row records. Owner: apps/tech-app.
  Evidence: passed with the repository's known baseline of seven violations.
  **CONFIRMED STILL RED 2026-08-01 (tail sweep, owner `pm-burndown-wave6-tail-sweep`).**
  Re-ran the row's exact command; verbatim output:
  `App shell route generation guard failed.` /
  `Baseline: services/App-Shell/app-shell-guards/route-generation-baseline.json (3 known violation(s))` /
  `Unapproved violations: 1` /
  `- apps/tech-app must import @wa-aas/app-shell/style/tech/index.css from its source tree.`
  → exit 1. The single unapproved violation names `apps/tech-app`; nothing under
  `apps/project-management-app` appears in the output. Both the reopen note above
  and the original "seven violations" evidence are accurate as written: the guard's
  live baseline is **three**, not seven, so the original evidence line is stale.
  **NOT fixable from PM** — the fix is a stylesheet import inside `apps/tech-app`,
  which is outside this lane's partition. Owner: apps/tech-app. Row left OPEN with
  that named external blocker; do not close it on a PM-scoped argument.
  **RE-CONFIRMED 2026-08-01 (burn-down wave 10, owner `pm-burndown-wave10-routes-and-parity`).**
  Third independent re-run of the row's exact command reproduces the wave-6 output
  **byte-for-byte** — `3 known violation(s)` baseline, `Unapproved violations: 1`,
  `- apps/tech-app must import @wa-aas/app-shell/style/tech/index.css from its source
  tree.`, exit 1. Nothing changed and nothing under `apps/project-management-app` is
  implicated. Blocker unchanged and still external: **apps/tech-app**.
- [x] `bun run quality:shell-manifest`
  Evidence: passed on 2026-07-16.
- [ ] `bun run quality:shell`
  **FIRST MEASUREMENT 2026-08-01 (burn-down wave 10, owner `pm-burndown-wave10-routes-and-parity`).
  STAYS OPEN — two independent blockers, both outside PM.** This row had no evidence at all
  until now. `quality:shell` is a six-stage chain (`package.json:158`):
  `quality:shell-boundaries && quality:shell-cross-app && quality:shell-manifest &&
  quality:shell-css && quality:shell-routes && quality:shell-registry`.
  **Blocker 1 (host, hard stop at stage 2):** the chain never reaches the routes guard.
  `quality:shell-cross-app` dies with a Node V8 `FATAL ERROR: Reached heap limit
  Allocation failed - JavaScript heap out of memory`, terminated by `SIGABRT`; the chain
  exits **134**. This is an out-of-memory abort on this host, not a rule violation — no
  cross-app finding was ever printed. Retrying will not change it without either raising
  `--max-old-space-size` for that guard or reducing what it loads. **Owner: App Shell**
  (`services/App-Shell/app-shell-guards`).
  **Blocker 2 (latent, stage 5):** even if stage 2 were fixed, `quality:shell-routes` is
  independently red on the `apps/tech-app` stylesheet violation — see the row above. So
  this row cannot go green before **both** the OOM and the tech-app import are fixed, and
  neither is in this lane's partition.
  Do not close this row on a PM-scoped argument, and do not record a green for it from a
  partial/stage-scoped run.
- [ ] Direct Projects runtime smoke on port `3003` for canonical, internal,
  hidden, legacy, and invalid paths. **Smoke EXECUTED 2026-07-27 — row stays
  OPEN because it found a defect rather than proving the internal class.**
  Matrix enumerated from the contract (not sampled) by executing
  `projectsRouteReadiness`, `PROJECTS_TOP_LEVEL_ROUTE_REDIRECTS`, and
  `PROJECTS_LEGACY_ROUTE_REDIRECTS`, then curling all 63 paths: ready(2) 200,
  preview(30) 200, internal(9) 200, hidden(4) 200, nested-legacy(9) 200,
  top-level-legacy(5) 404 (correct — App-Shell-owned), invalid(4) 200.
  **DEFECT:** browser-rendered discrimination shows 3 of 4 sampled
  `internal` routes are not gated — `/projects/github`, `/projects/automation`,
  and `/projects/manager/task-log` render full route content, while only
  `/projects/admin/design-system` correctly renders access-denied. Suspected
  cause: `isProjectsDirectAccessDenied()` in
  `apps/project-management-app/src/app/navigation.ts` returns `false` whenever
  `getProjectsRouteExposure(path)` yields no entry — a divergence between the
  contract readiness map and the navigation exposure lookup, which makes the
  contract's `internal` marking decorative for those paths. Close this row only
  after a fresh re-smoke. **UPDATE 2026-07-27 — the asymmetry is NOT reproducible from
  current source, and this correction matters.** Conductor re-checked by executing the
  contract directly: all four sampled paths now resolve **identically** to
  `internal/audience-gated` — `/projects/github`, `/projects/automation`,
  `/projects/manager/task-log`, and `/projects/admin/design-system`. The gate
  (`isProjectsDirectAccessDenied`) is evaluated once, unconditionally, for every route
  under the shared `Layout` (`Layout.tsx:273-275,703-710`) — there is no per-route branch,
  so no third outcome is possible: `canAccessInternal=false` denies all four, `true`
  denies none.
  The source does record a plausible historical cause: `routes.ts:135-138` and
  `route-contract.test.ts:171-181` document that `/projects/admin/design-system` once fell
  out of `projectsProductionPaths` and computed `"hidden"` (permanently denied,
  permission-independent) rather than `"internal"` (permission-gated) — which would
  produce exactly a 1-permanently-blocked / 3-open split if the audience context
  defaulted open at smoke time. That is a credible explanation, not a confirmed one.
  **Two real gaps were found and fixed regardless**, both independently justified:
  (a) `getProjectsRouteExposure` was **not exhaustive over dynamic routes** — a concrete
  pathname like `/projects/project/proj_123` never literal-matched the canonical
  `/projects/project/:projectId`, so the lookup returned `undefined` for every real
  project URL, indistinguishable at the call site from a genuinely unknown path. It now
  resolves (conductor-verified: `ready/allowed`). (b) A **fail-fast contract invariant**
  (`routes.ts:198-217`) now throws at module load if any `PROJECTS_INTERNAL_ONLY_ROUTE_PATHS`
  entry fails to resolve to state `"internal"` — converting "silently ships an ungated
  internal route" into "crashes on boot", which is the strongest fail-closed guarantee
  available without breaking the deliberate unknown-route passthrough. Regression tests
  assert over the **real exported contract**, including two synthetic fixtures that
  reproduce the documented historical bug shape. 17 pass / 0 fail (was 13).
  Both routing guards re-run green.
- [ ] App Shell smoke on port `3000` for authentication, entitlement,
  compatibility redirects, query preservation, internal/hidden policy, and
  invalid paths. **BLOCKED — needs an authenticated session.** Composite row;
  3 of 6 clauses proven unauthenticated on 2026-07-27, 3 cannot be. Proven:
  compatibility redirects + query preservation (all five aliases `307`, e.g.
  `/task-log?tab=open&sort=recent` → `/projects/manager/task-log?tab=open&sort=recent`);
  authentication (each `/projects/*` probe `307` → `/login?returnTo=<encoded>&proxyAlert=no_session`);
  alias+gate composition (`/task-log?tab=open` → 2 redirects → login with the
  canonical `returnTo` preserved). Unprovable without a session: entitlement,
  and internal/hidden policy under an open audience gate.
- [ ] Authenticated browser proof for representative ready, preview, internal,
  hidden, legacy, and invalid routes. **BLOCKED — no non-interactive session
  issuance for `127.0.0.1:3000`.** A bounded sweep of `apps/app-shell-app`,
  `services/App-Shell`, `env/`, and `launch/` found no auth-bypass env var,
  seeded test user, or stored Playwright `storageState`. Sessions are
  Micronaut-backed (`apps/app-shell-app/src/lib/auth/sessionCookies.ts`); the
  browser gets `401` on `/backend/session/check`, `/backend/user-preferences`,
  and `/backend/platform-events`. An auth bypass was deliberately not built —
  manufacturing this lane would invalidate the proof.

## Closure

- [x] Append a clearly dated closure addendum to the source report, or link a
  separate proof artifact, without rewriting the original findings. Added
  `## Closure addendum — 2026-07-27` to
  `.agents/reports/app-project-management/PROJECT_MANAGEMENT_ROUTING_REVIEW_2026-07-16.md`.
  Strictly append-only — `git diff --numstat` reports `143  0` (143 insertions,
  0 deletions), so the original findings and the `Proof boundaries` table are
  untouched, satisfying "without rewriting". Records runtime availability,
  build-freshness proof, the invalid-route browser proof, the contract-derived
  63-path `:3003` matrix, the internal-route exposure defect, the `:3000`
  unauthenticated results, and an explicit blocked-lane table.
- [x] Update the companion strategy status and record any intentionally retained
  compatibility behavior. Updated
  `.agents/knowledge-base/Scrolls/apps/PMscrolls/strategies/PROJECT_MANAGEMENT_ROUTING_HARDENING_STRATEGY_2026-07-16.md`
  (`git diff --stat`: 91 lines changed). Status line `Proposed execution
  strategy` → `In execution — Phases 0–3 delivered; Phase 6 partially proven;
  Phases 4–5 open`, plus a `## Status review — 2026-07-27` section with per-phase
  and per-lane status. Three intentionally retained behaviors recorded: (1) the
  five top-level legacy aliases kept per the P0 decision, (2) the soft-404
  (HTTP 200 + client-side not-found; a true 404 is deferred), and (3) nested
  legacy redirects resolving client-side.
- [x] Leave runtime, authenticated-browser, backend-data, and deployed/public
  proof rows open unless each exact lane has been exercised. Policy row —
  condition holds as of 2026-07-27. The `:3003` smoke row stays open (defect
  found, not a proof); the `:3000` App Shell smoke and the authenticated browser
  proof are recorded BLOCKED with their exact missing prerequisite; only the
  invalid-route lane, which was genuinely exercised live against a
  freshness-verified build, was closed. The report's `Proof boundaries` table is
  unmodified and the addendum adds an explicit blocked-lane table naming each
  blocker.
