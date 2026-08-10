# Customer Success Completion Checklist

Source readiness doc: [../readiness/PRODUCTION_READINESS.md](../readiness/PRODUCTION_READINESS.md).

Current checkout refresh 2026-06-22: the full manual lifecycle write surface is now usable from the UI — account CRUD + activity (prior), plus onboarding-milestone update, renewal update, and stakeholder edit/remove (this checkout), each wired UI→tenant-scoped backend with empty states and a data-freshness affordance on every VP-facing route. Frontend proof green (`check-types`, `bun test .` 23/0, `bun run build`). Still open before registry promotion: cross-app ingestion/backfill so `success_*` populates automatically, DB-level RLS, focused backend (gradle) test proof, telemetry verification, and deployed/authenticated route smoke. (Prior 2026-06-11 note: transitional, registry-disabled, 23 open / 8 done.)

## P0 - Data population (the blocker that makes the workspace usable)

The lifecycle surfaces were architecturally production-ready (auth, tenant
scoping, contract validation, handoffs) but **functionally empty** — nothing
could write to the `success_*` tables, so a real org saw a correctly-wired but
empty workspace. Write path now started:

- [x] Account write API (create/update) — `POST /backend/customer-success/accounts`,
      `PATCH /backend/customer-success/accounts/{accountId}`. Session-scoped;
      out-of-scope ids 404. (`customer-success-service`)
- [x] Activity logging — `POST /backend/customer-success/accounts/{accountId}/activity`.
- [x] Contract + frontend data layer — write endpoints/types in
      `@wa-aas/customer-success-contracts`; `api.ts` write fns + `useSuccessAccountMutations`.
- [x] Backend unit tests for create/update/activity (scoping, validation, not-found).
- [x] **UI wiring (log-activity)** — `LogActivityDialog` on the account detail
      page calls `appendActivity` and refreshes via query invalidation.
- [x] **UI wiring (add-account)** — `CreateAccountDialog` on the portfolio page
      calls `createAccount` and routes to the new account on success.
- [x] **UI wiring (edit-account)** — `EditAccountDialog` on the account detail
      page calls `updateAccount` (name/segment/owner/health/stage/next-step/issues).
- [x] Account CRUD is fully usable from the UI (create, view, edit, log activity).
- [ ] Onboarding-milestone writes. (partial — **update wired UI→backend** 2026-06-22: `PATCH /backend/customer-success/onboarding-milestones/{id}` ← `EditMilestoneDialog` for status/due-date/next-step; create/complete-as-distinct-actions still open.)
- [ ] Renewal writes. (partial — **update wired UI→backend** 2026-06-22: `PATCH /backend/customer-success/renewals/{id}` ← `EditRenewalDialog` for status/document-status; schedule/create still open.)
- [x] Stakeholder edit/remove (2026-06-22): `PATCH`/`DELETE /backend/customer-success/stakeholders/{id}` ← `EditStakeholderDialog` + AlertDialog remove on the account-detail page. Required surfacing the stakeholder `id` in the read projection (Kotlin model + SQL + TS contract + mirror + seeds). Create still seeds initial stakeholders only.
- [ ] Cross-app ingestion/backfill so `success_*` populates from CRM/projects/chat/finance
      automatically (vs. only manual CRUD), and a one-time backfill for existing tenants.
- [ ] DB-level RLS (currently app-layer `organization_id` scoping only) — see
      `.agents/reports/data-security-compliance/RLS_TENANT_ISOLATION_DESIGN.md`.
      **LAUNCH BLOCKER (2026-06-22):** registry promotion must not proceed until DB-level RLS
      is enabled for `success_*` OR that design doc explicitly signs off on app-layer-only
      scoping. App-layer tenant scoping is code-verified (service derives org/workspace from
      session on every read/write; write UPDATE/DELETE are `WHERE id=? AND organization_id=? AND <workspaceScope>`).

## P0 - Promotion Gates

- [x] Keep lifecycle reads on `@wa-aas/customer-success-contracts` and `/backend/customer-success`. (2026-06-22 — `api.ts` reads via `CUSTOMER_SUCCESS_API_ENDPOINTS.overview` from the contract package against the `/backend/customer-success` mount; no hand-rolled paths.)
- [x] Prove backend reads are tenant-scoped by session organization/workspace. (2026-06-22 code proof — `CustomerSuccessService.overview/status` and every write derive org/workspace from `session` (`requireOrganization()`/`session.workspaceId`), never the body; read/write SQL is org+workspace scoped.)
- [x] Verify seeded lifecycle data is local/dev bootstrap only and cannot become a production backend fallback. (2026-06-22 — `shouldUseSuccessDevelopmentSeedData()` → false in production; hook falls back to `emptySuccessOverviewResponse`, never seed. Locked by `runtime-env.test.ts`.)
- [x] Keep `success.backend.miss` telemetry wired before moving preview routes to ready. (2026-06-22 — `reportSuccessBackendMiss` fires from `useSuccessWorkspaceModel` on query error; covered by `platform-events.test.ts`.)
- [x] Keep `success.lifecycle.stale` telemetry wired before moving preview routes to ready. (2026-06-22 — `reportSuccessLifecycleStale` fires from `useSuccessWorkspaceModel` on stale data; covered by tests.)
- [ ] Run deployed route smoke for `/success`.
- [ ] Run deployed route smoke for `/success/overview`.
- [ ] Run deployed route smoke for `/success/accounts`.
- [ ] Run deployed route smoke for `/success/onboarding`.
- [ ] Run deployed route smoke for `/success/renewals`.
- [ ] Run deployed route smoke for `/success/portal`.

## P1 - Surface And Handoff Gates

- [ ] Verify `/success/accounts/:accountId` remains direct-link only unless promoted.
- [ ] Verify Chat execution is invoked only through explicit Chat-owned handoff surfaces.
- [ ] Verify task and schedule execution remains owned by Project Management.
- [ ] Verify CRM-owned company, contract, and renewal workflows remain delegated through CRM routes/contracts.
- [ ] Verify billing and collection context remains delegated to Finance.
- [ ] Confirm loading, empty, stale, and backend-error states are visible on every production-candidate route.

## Evidence

- [ ] Record command, route, backend probe, and row-count evidence in this checklist before module promotion.

## 2026-07-30 Frontend/Backend Loading Sync Pass

- [x] Reproduce the Customer Success app load failure in the exact checkout and identify whether it is source, route, backend contract, or live runtime state.
  Evidence: `http://127.0.0.1:3007/success` initially returned `200` but stayed in the loading shell because the running `wa-aas-customer-success` container was bind-mounted to an older checkout and served stale `_next` chunks.
- [x] Reconcile frontend Customer Success data loading with the `/backend/customer-success` contract without reintroducing production seed/mock success paths.
  Evidence: recreated `wa-aas-customer-success` from this checkout, seeded `apps_success_next` with `bun scripts/dev/seed-next-volumes.mjs customer-success`, patched baked Next backend rewrites to `http://backend:8080`, and verified `/backend/customer-success` now returns backend JSON `401 Unauthorized` through the app proxy instead of proxy `500`.
- [x] Keep App Shell route/manifest behavior aligned with the transitional `success` app status.
  Evidence: left the manifest/basePath contract unchanged (`success` route -> Customer Success app, `/backend/customer-success` backend mount); runtime changes were limited to Customer Success container state and `apps/customer-success-app/public/offline-sw.js`.
- [x] Run focused frontend and backend checks for the touched Customer Success surfaces.
  Evidence: `bun run --cwd apps/customer-success-app/src/app check-types`, `bun run --cwd apps/customer-success-app/src/app build`, `node --check apps/customer-success-app/public/offline-sw.js`, direct backend probe, app-proxy backend probe, and Playwright browser hydration probe passed within the recorded boundaries.
- [x] Probe the direct app route and backend endpoint, recording any remaining environment/auth blockers separately from source/test proof.
  Evidence: direct backend and proxied backend return backend-owned `401 Unauthorized` without an authenticated session; Playwright shows the app hydrates with `loaderCount: 0`, Overview navigation visible, all loaded `/success/_next/static/*` assets `200`, and the expected unauthenticated Customer Success data error state.

## 2026-07-31 Frontend/Backend Load Repair

- [x] Confirm current checkout, dirty path-scoped baseline, and Customer Success runtime container/backend provenance before changing source.
  Evidence: path-scoped `git status --short -- apps/customer-success-app services/customer-success libraries/contracts/customer-success apps/app-shell-app/contracts/customer-success launch scripts/dev ...` showed pre-existing Customer Success/App Shell/launch dirt; `wa-aas-customer-success` and `wa-aas-backend` both mount `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send` at `/workspace`; host/container `sha256sum` matched for `apps/customer-success-app/src/app/package.json` and this checklist after the July 31 section was appended.
- [x] Reproduce the current `/success` load failure and identify the exact frontend/backend mismatch.
  Evidence: unauthenticated browser probe hydrates `/success -> /success/overview` with `loaderCount: 0` and backend-owned `401 Unauthorized`; authenticated probe using the repo smoke-login pattern returns login/session `200` and `/backend/customer-success` `200`, but the response only includes `appId`, `appName`, `backendMount`, `frontendBasePath`, `dataMode`, and `context`, causing the frontend runtime validator to render `Customer Success backend payload is missing accounts`.
- [x] Patch only the owning Customer Success/frontend-backend contract or runtime wiring needed for the app to load.
  Evidence: backend source now forces `CustomerSuccessOverviewResponse` contract collections to serialize as empty arrays under non-empty JSON inclusion; frontend `fetchCustomerSuccessOverview` now normalizes omitted known overview collection fields to `[]` before strict validation, preserving failures for malformed present fields.
- [x] Run focused source checks for the touched Customer Success surfaces.
  Evidence: `./gradlew :customer-success-service:test` passed from `services/chat/chat-gateway`; `bun test customer-success-overview-contract.test.ts`, `bun run check-types`, and `bun run build` passed from `apps/customer-success-app/src/app`. `bun test customer-success-api-contract.test.ts customer-success-overview-contract.test.ts` still fails before the older API contract suite because `@wa-aas/customer-success-contracts` does not export `CUSTOMER_SUCCESS_WRITE_ROUTE_CONTRACTS` in the pre-existing dirty contract package; the new overview adapter test passes in that run. Live chat-gateway jar rebuild attempts hit unrelated Gradle/runtime build blockers (`Java heap space`, stale build-cache lock, and daemon stop), so the backend source fix is tested but not reflected in the currently running backend jar.
- [x] Prove `/success` frontend rendering and `/backend/customer-success` backend behavior against the current checkout, with auth/environment limits called out separately.
  Evidence: `bun run apps:seed customer-success` patched 3 baked Next manifests to `http://backend:8080`, seeded `apps_success_next`, restarted `wa-aas-customer-success`, and verified `customer-success 401 LIVE`; authenticated Playwright smoke returned login/session/backend `200`, live backend keys still metadata-only, page settled at `http://127.0.0.1:3007/success/overview` with `loaderCount: 0`, `failureText: false`, no failed `/success/_next/*` assets, and visible empty-state copy `No Customer Success records for this route`.

## 2026-07-31 Customer Success Sidebar Redesign

- [x] Confirm the live sidebar owner, dirty path-scoped baseline, and shared frame capabilities before changing UI.
  Evidence: `apps/customer-success-app/README.md` confirms the live app is `apps/customer-success-app/src/app/` and live components are `src/app/customer_succes_components/`; path-scoped `git status` showed pre-existing Customer Success dirt, including `Layout.tsx` and `src/style/app.css`; shared `WorkspaceAppFrame`/`WorkspaceSidebar` already expose `navSections`, `workspaceInitial`, `workspaceSelectorStatusLabel`, `asideClassName`, and `data-sidebar-role` hooks.
- [x] Redesign the Customer Success sidebar information architecture and visual hierarchy in the app-owned layout.
  Evidence: `Layout.tsx` now exports `successSidebarNavItems` and `successSidebarNavSections`, keeps the same `/success/*` routes, adds Command Center, Portfolio Health, Risk Response, and Client Workspace lanes, sets `workspaceInitial="CS"`, and applies the app-scoped `success-workspace-sidebar` aside class; `app.css` scopes the new sidebar treatment to `.success-workspace-sidebar[data-sidebar-slot="workspace"]`.
- [x] Add focused static coverage for the sidebar model so future route/nav drift is caught.
  Evidence: `bun test customer-success-sidebar.test.ts` passed with 2 tests and 20 assertions, covering canonical route alignment, section ids, section targets, and lane badge counts.
- [x] Run focused Customer Success frontend checks for the changed sidebar surface.
  Evidence: `bun run check-types` and `bun run build` both passed from `apps/customer-success-app/src/app`.
- [x] Prove the live `/success` sidebar renders after rebuild/seed without reintroducing loader or backend-sync failures.
  Evidence: `bun run apps:seed customer-success` seeded `apps_success_next` with `BUILD_ID=jgpqbFEjhz_GZl7w7vaZa`, restarted `wa-aas-customer-success`, and returned `customer-success 401 LIVE`; authenticated Playwright smoke returned login/session/backend `200`, final URL `http://127.0.0.1:3007/success/accounts`, no missing sidebar lane labels, Portfolio Health open/active with Accounts/Onboarding/Renewals visible, `loaderCount: 0`, `failureText: false`, and no failed `/success/_next/*` assets.

## 2026-07-31 Customer Success Shell Placement Guard

- [x] Confirm the Next bridge and React Router routes keep Customer Success pages under the shared shell layout.
  Evidence: `[[...path]]/page.next.tsx` mounts `ClientRoot`, `ClientRoot` mounts `customer_succes_components/App`, `App` creates the React Router from `routes.tsx`, and `successRouteObjects` keeps `/success` as the parent route with `Layout` as the element.
- [x] Add focused source coverage that guards sidebar, header, and nested page outlet placement.
  Evidence: `customer-success-sidebar.test.ts` now checks that all Customer Success child pages remain under the `/success` shell route and that `Layout.tsx` keeps `WorkspaceAppFrame` wrapping the `Outlet` with `headerActions` and `asideClassName="success-workspace-sidebar"`.
- [ ] Run app-local tests/types/build for the shell placement guard.
- [ ] Prove the live app geometry: sidebar on the side, header on top, and route pages loading inside the shell.
