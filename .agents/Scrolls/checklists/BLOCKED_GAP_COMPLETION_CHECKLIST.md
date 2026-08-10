<!-- burn-phase: 4 (Deep book) — set 2026-07-23 by checklist:phases --apply -->
# Blocked Gap Completion Checklist

This checklist moves the remaining blocked items from `services/App-Shell/platform-ops/GAP_COVERAGE_CHECKLIST.md` into the App-Shell service workspace so they can be completed as owner-driven service and promotion work.

Use this file for execution. Keep the platform-ops checklist as the roll-up.

## Completion Rules

- [ ] Confirm the owner or decision-maker before changing an app, route ownership boundary, generated contract flow, or package behavior.
- [ ] Update `ROUTE_AUDIT.md`, README docs, or ADRs when a backend ownership or architecture decision changes.
- [ ] Add or update tests with each implementation change.
- [ ] Run the targeted verification listed on each item before marking it complete.
- [ ] Update `services/App-Shell/platform-ops/GAP_COVERAGE_CHECKLIST.md` when an item leaves `[!]`.

## 1. Worktree Ownership Cleanup

Blocked source: dirty worktree requires owner review before cleanup.

- [ ] Group current changed files into intentional workstreams: App-Shell service, App-Shell package, app promotions, platform-ops, generated docs, and unrelated user changes.
- [ ] Identify files that should be committed together and files that should stay out of this pass.
- [ ] Get owner confirmation before deleting, reverting, or moving any pre-existing changed or untracked files.
- [ ] Record final cleanup decision in the work log or relevant ADR.

Exit criteria:

- [ ] No unrelated files are mixed into the App-Shell service completion change.
- [ ] Remaining dirty files are intentionally owned, committed, or documented as deferred.

Verification:

- [ ] `git status --short`
- [ ] `bun run quality:git:clean` when the owner is ready for a clean-worktree gate.

## 2. Transitional App Backend Parity And Hardening

Blocked source: chat, creative, customer-success, finance, legal, product, projects, sandbox, and tech need app-owner promotion decisions.

- [ ] For each transitional app, name the backend owner, promotion owner, and required production route families.
- [ ] For each app, decide whether backend behavior stays in App-Shell temporarily, moves to an app-owned service, or becomes a generated contract facade.
- [ ] Remove seeded, mock, or bridge-first data from customer-visible primary routes before promotion.
- [ ] Confirm auth, organization/workspace scoping, rate limits, audit posture, and rollback path for each promoted route family.
- [ ] Add app-specific route contract tests and backend/controller tests for each promoted route family.

Exit criteria:

- [ ] Each transitional app has a promotion record or ADR with owner, route families, data source, test gate, and rollback path.
- [ ] `module-catalog.yml` status and notes match the promotion state.

Verification:

- [ ] `bun run check-types:<app>`
- [ ] `bun run build:<app>`
- [ ] Relevant `bun run test:e2e:<app>` or smoke equivalent.

## 3. Cross-App App-Shell Package Extraction

Blocked source: remaining shared shell behavior needs app-owner migration decisions.

- [ ] Inventory duplicated shell behavior in CRM, finance, projects, creative, legal, customer-success, product, chat, sandbox, and tech.
- [ ] Classify each duplicate as shared shell behavior, app-specific behavior, or migration debt.
- [ ] Move only cross-app behavior into `packages/libraries/platform/app-shell`.
- [ ] Keep app-specific behavior inside the owning app.
- [ ] Add adoption tests that prove apps use shared shell contracts without importing each other.

Exit criteria:

- [ ] Shared behavior has package exports, package tests, and app adoption tests.
- [ ] No app imports another app to reuse UI, state, route, or shell behavior.

Verification:

- [ ] `bun run quality:shell`
- [ ] `bun run quality:packages`
- [ ] `bun run --cwd packages/libraries/platform/app-shell check-types`

## 4. App-Shell Transitional Backend Route Ownership

Blocked source: customer-success, finance, legal, product, sandbox, tech, memory, service-runs, and CRM review queue route families need backend ownership decisions.

- [ ] For every transitional route family in `ROUTE_AUDIT.md`, choose one final owner: App-Shell core, app-owned service, platform service, or local/internal-only support.
- [ ] Convert ownership choices into route audit updates and ADR notes when needed.
- [ ] Move implementation only after tests exist at the source and destination boundary.
- [ ] Keep public and sensitive route exceptions explicit.
- [ ] Preserve migration classpath coverage for DB-backed routes.

Exit criteria:

- [ ] No transitional backend route is unclassified.
- [ ] Promoted route families have owner, caller, data source, tests, and audit posture documented.

Verification:

- [ ] `bun scripts/quality/check-backend-sitemap.mjs --fail-on-drift`
- [ ] Focused Gradle tests for changed controller/service/repository packages.
- [ ] `bun test services/App-Shell/platform-ops/scripts/quality/full-ga-backend-controller-list.test.ts`

## 5. Package Test Expansion

Blocked source: check-types-only content and contract packages need package-owner test cases when real behavior exists.

- [ ] List package workspaces with `check-types` but no `test` script.
- [ ] Mark data-only or facade-only packages as documented exceptions.
- [ ] Add focused tests when a package contains parsing, normalization, schema, route, client, or policy logic.
- [ ] Add package scripts consistently after tests are added.

Exit criteria:

- [ ] Packages with real logic have focused tests.
- [ ] Packages without tests are documented as data-only, facade-only, or pending owner implementation.

Verification:

- [ ] `bun run quality:packages`
- [ ] `bun run quality:package-build-policy`
- [ ] Package-local `bun run --cwd <package> test`

## 6. Generated Contracts And Clients

Blocked source: replacing duplicate hand-written models requires generator/client ownership.

- [ ] Choose canonical contract sources for app route contracts, backend controller inventories, and app/service client types.
- [ ] Decide which current hand-written models should become generated types or generated clients.
- [ ] Add generation scripts or extend existing generators in the owning package/tool boundary.
- [ ] Replace duplicated models incrementally behind focused tests.
- [ ] Keep domains as pure contracts and avoid app-to-service imports.

Exit criteria:

- [ ] Duplicated model classes have either generated replacements or documented exceptions.
- [ ] Generated outputs have source contracts, tests, and freshness checks.

Verification:

- [ ] `bun test services/App-Shell/platform-ops/scripts/quality/full-ga-contract-test-matrix.test.ts`
- [ ] Relevant package/client generator tests.
- [ ] `bun run quality:packages`

## 7. Promotion-Time App Checks

Blocked source: targeted app checks run only when an app is being promoted.

- [ ] For each app promotion PR, run typecheck, build, and e2e/smoke checks for that app.
- [ ] Capture failures and exceptions in the app promotion checklist or ADR.
- [ ] Do not mark an app promoted in `module-catalog.yml` until these checks pass or exceptions are accepted by the owner.

Exit criteria:

- [ ] The promoted app has check-types, build, and e2e/smoke evidence.
- [ ] The evidence is linked from the app's readiness doc or promotion PR.

Verification:

- [ ] `bun run check-types:<app>`
- [ ] `bun run build:<app>`
- [ ] `bun run test:e2e:<app>` or documented smoke equivalent.
