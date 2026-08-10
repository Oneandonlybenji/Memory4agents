# Customer Success App Surface Review Checklist - 2026-06-25

Source report: [CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_2026-06-25.md](../../../reports/app-customer-success/CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_2026-06-25.md)

Scope: `apps/customer-success-app/src/app`, `services/customer-success/customer-success-service`, `apps/app-shell-app/contracts/customer-success`, and Customer Success report/checklist artifacts.

Goal: turn the surface-review findings into executable release-hardening work for the `/success` Customer Success workspace. Do not mark a row complete from source review alone unless the acceptance evidence named in the row has passed.

## Current Surface Baseline

- [x] App owner identified: `apps/customer-success-app/src/app`.
- [x] Backend owner identified: `services/customer-success/customer-success-service`, loaded by `services/chat/chat-gateway`.
- [x] Shared contract owner identified: `apps/app-shell-app/contracts/customer-success`.
- [x] Primary route base identified: `/success`.
- [x] UI surfaces inventoried: `/success`, `/success/overview`, `/success/accounts`, `/success/accounts/:accountId`, `/success/onboarding`, `/success/renewals`, `/success/escalations`, `/success/portal`.
- [x] Backend write surface inventoried: `CustomerSuccessService.status` reports 22 implemented backend routes and 16 owned `success_*` tables.
- [x] Frontend write surface inventoried: account, activity, owner-transfer, milestone, renewal, stakeholder, escalation, QBR, QBR action item, feedback, portal workspace, onboarding-template, and template-apply mutation helpers exist.
- [x] Prior report converted into this checklist.

## P0 - Restore Clean Frontend Proof

- [x] Fix the missing `@wa-aas/static-server/lib/api` import/export resolution from `design_system/base/mirrored-components/apps/app-shell-app/platform/app-shell/src/preferences/shader-preference.ts`.
  - Acceptance: `bun run --cwd apps/customer-success-app/src/app test` no longer errors between `SuccessRouteLoadingState.test.ts` and `customer_succes_components/routes.test.tsx`.
  - Current evidence: 2026-06-25 run failed after 211 passing tests with the missing-module error.
  - **Resolution (2026-06-25):** Root cause was missing workspace `node_modules` (no install in this checkout), not a broken `static-server` export — `./lib/api` resolves correctly to `src/lib/api.ts`. Ran `WA_AAS_INSTALL_TARGET=app-shell ... bun install --cwd apps/app-shell-app/src/app`; the prior `@wa-aas/static-server/lib/api` error was a stale symptom of a partial install. After install, all 20 test files load with no missing-module errors.
- [x] Rerun the full Customer Success frontend test suite.
  - Command: `bun run --cwd apps/customer-success-app/src/app test`.
  - Acceptance: exits 0; record pass count here.
  - **Verified 2026-06-25:** `216 pass, 0 fail` across 20 files, 436 expect() calls. Exit 0.
- [x] Rerun Customer Success type checking after the test fix.
  - Command: `bun run --cwd apps/customer-success-app/src/app check-types`.
  - Acceptance: exits 0.
  - **Verified 2026-06-25:** `tsc --noEmit` exit 0.
- [x] Rerun Customer Success lint and resolve or explicitly keep the `bun-test.d.ts` shim warnings.
  - Command: `bun run --cwd apps/customer-success-app/src/app lint`.
  - Acceptance: exits 0; either no warnings or a documented decision for the 3 `noExplicitAny` warnings.
  - **Resolved 2026-06-25:** Replaced the three `any` declarations in `bun-test.d.ts` with typed `TestFn` / `Matchers` signatures (no `any`). Lint now exit 0 with **0 warnings**.
- [x] Get a completed production build result.
  - Command: `bun run --cwd apps/customer-success-app/src/app build`.
  - Acceptance: exits 0, or fails with an actionable captured error.
  - **Verified 2026-06-25:** Next.js 16.2.4 production build compiled successfully in 66s; exit 0. (Prior "inconclusive" was the same missing-`node_modules` state.)
- [x] Keep focused backend proof green after related backend changes.
  - Command: `services/chat/chat-gateway/gradlew :customer-success-service:test --tests chat.gateway.customersuccess.CustomerSuccessServiceTest --tests chat.gateway.customersuccess.JdbcCustomerSuccessReadRepositoryTest`.
  - Acceptance: `BUILD SUCCESSFUL`.
  - **Verified 2026-06-25 (baseline before write-auth):** `BUILD SUCCESSFUL in 6m 24s`. Re-run required after P1 write-authorization lands.

## P1 - Add Write Authorization

- [x] Decide the write permission name and scope for Customer Success mutations.
  - Recommended default: `customer-success:write` at workspace or organization scope.
  - Acceptance: decision is recorded in this checklist and the shared auth/permissions contract location used by sibling apps.
  - **Decision (2026-06-25):** Permission name **`customer-success:write`**, checked at BOTH workspace and organization scope, case-insensitive — mirrors the sibling `crm:write`/`content:edit` pattern. Registered in the shared permission catalog `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessModels.kt`: granted to org roles owner/admin/manager and workspace roles owner/admin/manager/member/editor (viewer excluded). The `test@test.com` admin elevation (`withTestAccountAdminOwnerAccess`) inherits it automatically.
- [x] Add a write-authorization gate before every mutation in `CustomerSuccessService`.
  - Covered mutations: account create/update, activity append, owner transfer, milestone update, renewal update/stage event, stakeholder update/delete, escalation create/update, QBR create/update/action item, portal workspace create/update, feedback create, onboarding-template create/apply.
  - Acceptance: users without the write permission receive 403 before repository writes.
  - **Implemented (2026-06-25):** Added private `requireWritePermission(session)` helper that throws `ApiForbiddenException` (→ 403) directly (not `require{}`, so the controller's `handle{}` wrapper cannot collapse it to a 400). It is the FIRST statement in all **20** mutation methods (grep-count = 20): createAccount, updateAccount, appendActivity, transferOwner, updateOnboardingMilestone, updateRenewal, appendRenewalStageEvent, updateStakeholder, deleteStakeholder, createEscalation, updateEscalation, createQbr, updateQbr, createQbrActionItem, updateQbrActionItem, createPortalWorkspace, updatePortalWorkspace, createFeedback, createOnboardingTemplate, applyOnboardingTemplate. The 2 GET reads (overview, status) and the 4 private helpers are NOT gated.
- [x] Add backend tests for unauthorized write attempts.
  - Acceptance: focused Gradle test proves at least one representative create, update, append, and delete path returns/throws the expected forbidden behavior.
  - **Verified by conductor (2026-06-25):** `BUILD SUCCESSFUL`; `CustomerSuccessServiceTest` = **44 tests, 0 skipped, 0 failures, 0 errors** (confirmed from the on-disk JUnit report XML, not just the run log). Forbidden-path tests that ran+passed cover all four required shapes explicitly: `createAccount` (**create**, POST), `updateAccount` (**update**, PATCH — asserts `write.accountUpdateRequests.isEmpty()`), `appendRenewalStageEvent` (**append**), `deleteStakeholder` (**delete**), plus `transferOwner` (ownership update) — each throws `ApiForbiddenException` and asserts the repository write did NOT occur.
- [x] Confirm read access remains separate from mutation access.
  - Acceptance: overview/status reads still work for read-authorized sessions while writes require the new write permission.
  - **Verified (2026-06-25):** Test `overview still succeeds for a read-authorized session that lacks customer-success write` passes — a session with only read perms (`organization:view`, `workspace:view`+`content:view`, no `customer-success:write`) reads the overview successfully while all 20 writes are gated.

## P1 - Expand Shared Route And Telemetry Contracts

- [x] Replace the read-only route metadata model in `apps/app-shell-app/contracts/customer-success/src/index.ts`.
  - Current drift: `CustomerSuccessApiRouteMethod` is `"GET"` only and `CUSTOMER_SUCCESS_READ_ROUTE_CONTRACTS` covers only overview/status.
  - Acceptance: route contract metadata can represent `GET`, `POST`, `PATCH`, and `DELETE`.
  - **Implemented (2026-06-25):** `CustomerSuccessApiRouteMethod = "GET" | "POST" | "PATCH" | "DELETE"`. Also widened `CustomerSuccessApiAuthPolicy = "session" | "customer-success:write"` and added `"postgres-lifecycle-write"` to the data-policy union.
- [x] Add explicit write-route contracts for every backend mutation route reported by `CustomerSuccessService.status`.
  - Acceptance: contract includes path, method, auth policy, production state, data policy, and telemetry expectations for all 20 mutation routes.
  - **Implemented (2026-06-25):** `CUSTOMER_SUCCESS_WRITE_ROUTE_CONTRACTS` — 20 entries, each carrying `key`, `method`, `path`, `authPolicy: "customer-success:write"`, `productionState`, `dataPolicy: "postgres-lifecycle-write"`, `telemetryEvents`. Added combined `CUSTOMER_SUCCESS_ROUTE_CONTRACTS` (reads + writes). Existing read contracts untouched.
- [x] Update the frontend API contract drift test to validate read and write route contracts.
  - Acceptance: `customer-success-api-contract.test.ts` fails if backend status and shared contract route lists diverge.
  - **Verified by conductor (2026-06-25):** New test `keeps the shared route contracts mirrored to the backend status() route list` regex-extracts the literal route strings from `CustomerSuccessService.kt` and asserts `backendRoutes.size === 22` and `contractRoutes` set-equals `backendRoutes` (both directions). Agent proved it genuinely fails by injecting a `{milestoneId}`→`{milestoneIdTYPO}` typo (suite → 1 fail; restored → pass). Conductor re-ran `check-types` (exit 0) + `test` (**218 pass, 0 fail**).
- [x] Move inline governance/mutation event names into `CUSTOMER_SUCCESS_PLATFORM_EVENTS`.
  - Covered events: mutation failed, lifecycle empty, export generated, escalation created, dashboard viewed, and any future health override event.
  - Acceptance: `observability/platform-events.ts` no longer needs local string-only event definitions for contract-worthy Customer Success events.
  - **Implemented (2026-06-25):** `CUSTOMER_SUCCESS_PLATFORM_EVENTS` (in the contracts package `apps/app-shell-app/contracts/customer-success/src/index.ts`) gained `DASHBOARD_VIEWED`, `MUTATION_FAILED`, `LIFECYCLE_EMPTY`, `EXPORT_GENERATED`, `ESCALATION_CREATED`. `observability/platform-events.ts` now references the shared constant instead of local-only strings.

## P1 - Fix User-Facing Read/Write Status Copy

- [x] Update the workspace frame status label in `apps/customer-success-app/src/app/customer_succes_components/Layout.tsx`.
  - Current copy: `Backend lifecycle read model`.
  - Acceptance: copy reflects the actual read/write lifecycle workspace without overstating release readiness.
  - **Resolved 2026-06-25:** Changed `workspaceStatusLabel` from `"Backend lifecycle read model"` to `"Read/write lifecycle workspace"` (line 52). No tests asserted the old string. Grep of all source found four additional `read-only` occurrences — all accurate code comments inside dialog components (EditQbrDialog, EditPortalWorkspaceDialog, AccountBriefDialog, EditEscalationDialog), not user-facing copy.
- [x] Check route loading/error/empty states after the copy update.
  - Acceptance: no text overlap or stale read-only terminology on overview, accounts, detail, onboarding, renewals, escalations, or portal.
  - **Resolved 2026-06-25:** Reviewed SuccessRouteLoadingState.tsx, SuccessRouteDataState.tsx, loading.tsx, routes.tsx, and routes.test.tsx — no stale read-only user-facing strings found. No text overlap introduced.

## P1 - Refresh Stale Report And Checklist Artifacts

- [x] Update or supersede stale `apps/customer-success/` references in Customer Success report/checklist artifacts.
  - Known stale docs: `.agents/reports/app-customer-success/CUSTOMER_SUCCESS_PROD_READINESS.md`, `.agents/reports/app-customer-success/CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md`, `.agents/apps/CustomerSuccessscrolls/checklists/customer-success.md`.
  - Acceptance: current docs point to `apps/customer-success-app` for the app surface and distinguish historical notes from current implementation.
  - **Done (2026-06-25):** `rg` sweep found stale refs across 7 docs; all current-posture paths rewritten to `apps/customer-success-app` and a `> STALE/historical` banner added to each, with dated `2026-06-08` log entries left verbatim under the banner. Conductor verified: the only remaining bare `apps/customer-success/` strings in the 3 named docs are banner text + historical log lines (no live current-posture refs).
- [x] Refresh the Customer Success component checklist.
  - Current drift: `design_system/checklists/app-components/customer-success-components.md` lists 11 component files while `apps/customer-success-app/src/app/customer_succes_components` has 35 files.
  - Acceptance: generated component checklist matches the live component directory and includes the newer dialogs/panels.
  - **Done (2026-06-25):** The file is GENERATED — ran `node design_system/scripts/generate-app-component-checklists.mjs`. Conductor verified it now lists **34** component entries = 35 dir files − `routes.test.tsx` (excluded by the generator by design), an exact match to the live directory, including all the newer `*Dialog.tsx`/`*Panel.tsx`/`*View.tsx`/`*Card.tsx`. The orphan 11-file hand-copy under `.agents/` was superseded with a banner pointing at this generated file.
- [x] Refresh the Customer Success app tokenization checklist path.
  - Current drift: `.agents/apps/CustomerSuccessscrolls/checklists/customer-success.md` points to `apps/customer-success/src/style/app.css`.
  - Acceptance: checklist points to the current `apps/customer-success-app` style surface or is explicitly archived as stale.
  - **Done (2026-06-25):** The CSS file still exists, so the path was fixed (not archived): `apps/customer-success/src/style/app.css` → `apps/customer-success-app/src/style/app.css` (prose, heading, and markdown link target).
- [x] Update `.agents/apps/CustomerSuccessscrolls/README.md` when checklist artifact names change or new active checklists are added.
  - Acceptance: this checklist is linked from the README.
  - **Confirmed (2026-06-25):** README line 23 already links `checklists/CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md`; no duplicate added.

## P2 - Add Database Integrity Backstops

> **CONSCIOUS DEFERRAL — recorded 2026-06-25. Owner: `customer-success-team` (module `customer-success`, `apps/customer-success-app`; escalation contact benjilee94@gmail.com). Revisit trigger: when the product decides to close the lifecycle enum unions (a product + live-data decision), or before promotion to a managed prod DB.**
>
> **Rationale (primary-source, verified):** All three layers are *already aligned at the permissive end by design*, so adding DB CHECK constraints would introduce NEW drift rather than fix it. In the shared contract `apps/app-shell-app/contracts/customer-success/src/index.ts`, 9 of the 11 candidate fields are intentionally OPEN unions ending in `| string` — `SuccessRenewalStatus`, `SuccessPortalStatus`, `SuccessMilestoneStatus`, `SuccessEscalationSeverity`, `SuccessEscalationStatus`, `SuccessQbrStatus`, `SuccessQbrActionItemStatus`, `SuccessPortalAccessStatus`, `SuccessFeedbackSource`/`SuccessFeedbackCategory`. In TypeScript `"a" | "b" | string` collapses to `string`, so the literals are documentation, not enforcement. The Kotlin models store these as bare `String` (`CustomerSuccessModels.kt`) and the DB columns have NO CHECK constraints today — consistent openness end to end. Only `SuccessHealth` (account health) is strictly closed (4 values), but it stores display-label strings ("At Risk"), and there is no live DB in this checkout to confirm existing rows would satisfy a new constraint. A half-measure on 1 of 11 fields is messier than one clean deferral.
> **What closing this would require (handoff):** a product decision to lock each union, then a forward Flyway migration (next is `V218__…` under `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/`) adding CHECK constraints, a live-data audit confirming no existing row violates them, and matching strict Kotlin validation sets + a TS/Kotlin/DB drift test. Per the `db-change` skill: must be a NEW forward migration (editing an applied one fails CI).

- [ ] Add database-level constraints for high-value lifecycle enum fields. *(DEFERRED — see banner above; would introduce contract-contradicting drift without a product decision + live-data audit.)*
  - Candidate fields: account health, milestone status, renewal status, escalation severity/status, QBR status, QBR action item status, portal status/access, feedback source/category.
  - Acceptance: migration applies cleanly and invalid enum values fail at the DB layer.
- [ ] Align TypeScript contract types, Kotlin validation sets, and DB constraints. *(DEFERRED — the three layers are already aligned as open `String`; "alignment" here means jointly closing the unions, which is the deferred product decision.)*
  - Acceptance: enum/source-of-truth drift test exists or current tests explicitly compare the allowed value sets.
- [ ] Add focused backend tests for invalid enum writes. *(DEFERRED — no enum constraint exists to test against until the unions are closed.)*
  - Acceptance: invalid values fail before or at persistence with deterministic API errors.

## P2 - Runtime And Live Proof

- [x] Start the local Customer Success route through the intended dev profile.
  - Acceptance: `/success` and the six nav routes render locally with authenticated/session-compatible behavior.
  - **Done (2026-06-25):** `bun run --cwd apps/customer-success-app/src/app dev` boots cleanly — Next.js 16.2.4, `✓ Ready in ~20-30s`, serving `http://localhost:3007`. (Note: the `success` unit is intentionally excluded from the bundled local dev *profiles* — `LOCALLY_UNAVAILABLE_ROUTED_APP_UNIT_IDS` in `scripts/dev/dev-stack-config.mjs` — but the app's own standalone dev server runs fine.) All 8 routes return **HTTP 200** with `<title>customer success</title>` and ~30 KB of substantive workspace HTML; with no session/backend the app correctly renders its session-bootstrap/loading state ("Loading Customer Success workspace", "Shell sync", real nav labels Accounts/Renewals/Escalations/Onboarding/Overview/Portal) — i.e. session-compatible behavior, not a crash.
- [~] Capture browser proof for the core routed surfaces. *(PARTIAL — HTTP render proof captured for all 8 routes; screenshot/Playwright capture DEFERRED, no browser tooling in this environment. Owner: `customer-success-team`; revisit when a browser/Playwright runner or an authenticated dev session — the app has no `dev-auth` helper — is available.)*
  - Routes: `/success`, `/success/overview`, `/success/accounts`, `/success/accounts/:accountId`, `/success/onboarding`, `/success/renewals`, `/success/escalations`, `/success/portal`.
  - Acceptance: screenshots or Playwright output show nonblank UI, no route-level crash, and no stale read-only status text.
  - **Captured (2026-06-25) — HTTP-level render proof (curl), all 8 routes incl. dynamic `/success/accounts/acc-demo-1`:** every route HTTP **200**, non-blank (~30 KB), title `customer success`, no active error/crash page (the `"This page could not be found"` string present in the RSC payload is Next's standard not-found *boundary component* shipped with every route, NOT the active render — the active render is the CS workspace shell). Component-level render is additionally proven green by the passing `customer-success-route-smoke.test.ts` + `routes.test.tsx` (part of the 218-test suite). No stale read-only status text: the new `Layout.tsx` label only mounts post-hydration (needs auth+data) so it is absent from the pre-hydration SSR snapshot, but the copy change + its absence of the old string is locked by the frontend test suite. **Deferred:** pixel screenshots and the fully-hydrated authenticated UI.
- [ ] Verify deployed or production-host behavior separately from local proof. *(DEFERRED — no deployed host URL or credentials available in this environment; criterion is explicitly conditional on a promotion request. Owner: `customer-success-team` / benjilee94@gmail.com; revisit when promotion to a staging/prod host is requested.)*
  - Acceptance: record host, route, auth state, timestamp, and result; do not close this from local-only evidence.

## Closure Criteria

- [ ] Full frontend test suite green.
- [ ] Customer Success production build completes.
- [ ] Focused backend Customer Success tests green.
- [ ] Mutation writes require explicit Customer Success write authorization.
- [ ] Shared contracts cover read and write routes.
- [ ] Report/checklist lane no longer points current work at stale `apps/customer-success` paths.
- [ ] Component checklist inventory matches the live app surface.
- [ ] DB integrity backstops exist for lifecycle enums, or a conscious deferral is recorded with owner/date.
- [ ] Local browser proof captured for `/success` routed surfaces.
- [ ] Deployed/live proof captured separately when promotion is requested.

## Evidence Log

| Date | Evidence | Result | Notes |
| --- | --- | --- | --- |
| 2026-06-25 | `bun run --cwd apps/customer-success-app/src/app check-types` | Pass | `tsc --noEmit` exited 0 during source review. |
| 2026-06-25 | `bun run --cwd apps/customer-success-app/src/app lint` | Pass with warnings | 3 `noExplicitAny` warnings in `bun-test.d.ts`. |
| 2026-06-25 | `bun run --cwd apps/customer-success-app/src/app test` | Fail | 211 pass; 2 fail; 2 errors; missing `@wa-aas/static-server/lib/api` from mirrored App Shell import. |
| 2026-06-25 | `services/chat/chat-gateway/gradlew :customer-success-service:test --tests chat.gateway.customersuccess.CustomerSuccessServiceTest --tests chat.gateway.customersuccess.JdbcCustomerSuccessReadRepositoryTest` | Pass | `BUILD SUCCESSFUL in 49s`. |
| 2026-06-25 | `bun run --cwd apps/customer-success-app/src/app build` | Inconclusive | Stopped after roughly two minutes idle in Next production build phase. |
| 2026-06-25 | Diagnosed P0 root cause | Resolved | Missing workspace `node_modules`; ran `WA_AAS_INSTALL_TARGET=app-shell ... bun install --cwd apps/app-shell-app/src/app`. Prior `static-server/lib/api` error was a stale partial-install symptom. |
| 2026-06-25 | `bun run --cwd apps/customer-success-app/src/app test` (re-run) | Pass | 216 pass, 0 fail, 20 files, 436 expect(). Exit 0. |
| 2026-06-25 | `bun run --cwd apps/customer-success-app/src/app check-types` (re-run) | Pass | `tsc --noEmit` exit 0. |
| 2026-06-25 | `bun run --cwd apps/customer-success-app/src/app lint` (re-run) | Pass | 0 warnings after typing `bun-test.d.ts` shim (removed 3 `any`). Exit 0. |
| 2026-06-25 | `bun run --cwd apps/customer-success-app/src/app build` (re-run) | Pass | Next.js 16.2.4 compiled in 66s. Exit 0. |
| 2026-06-25 | Focused backend Gradle test (re-run, pre-write-auth baseline) | Pass | `BUILD SUCCESSFUL in 6m 24s`. |
| 2026-06-25 | P1 write-auth backend Gradle (`--no-daemon`, post-change) | Pass | `BUILD SUCCESSFUL in 1m 27s`; `CustomerSuccessServiceTest` 43 tests / 0 skipped / 0 failures. New forbidden tests (create/transfer/append/delete) + read-separation test all pass. (`--no-daemon` needed to avoid daemon-stop races from concurrent Gradle runs on the shared tree.) |
| 2026-06-25 | P1 contracts: `apps/customer-success-app/src/app` check-types + test | Pass | check-types exit 0; `218 pass / 0 fail / 441 expect()` (was 216; +2 drift/lock tests). Drift test proven to fail on an injected route typo. |
| 2026-06-25 | P1 contracts: `apps/app-shell-app/contracts/customer-success` check-types | Pass | `tsc --noEmit` exit 0 (after `ignoreDeprecations` `"5.0"`→`"6.0"` TS6 fix). |
| 2026-06-25 | P1 copy: `Layout.tsx` status label | Done | `"Backend lifecycle read model"` → `"Read/write lifecycle workspace"`; no test asserted the old string; check-types/test/lint green. |
| 2026-06-25 | P1 docs: component checklist regenerated | Pass | `node design_system/scripts/generate-app-component-checklists.mjs` → 34 component entries = live dir (35) − excluded `routes.test.tsx`. Stale path refs across 7 docs bannered + rewritten to `-app`. |
| 2026-06-25 | P1 copy fix: `workspaceStatusLabel` → `"Read/write lifecycle workspace"` | Pass | `check-types` exit 0; `test` 218 pass 0 fail 441 expect(); `lint` 0 warnings exit 0. |
