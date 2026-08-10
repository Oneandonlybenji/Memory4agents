# App Shell Data Fully Working Gap Closure Checklist

Last reviewed: 2026-06-04

Tacks onto: [APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md)

Goal: close the App Shell data gaps so a real production user can authenticate through the shell, complete onboarding, see only entitled v0.1 apps, open each visible app with real backend-backed data, and get explicit unavailable/degraded states instead of silent mock, seed, lab, fixture, bridge, offline, or local-storage success paths.

Current status: not complete. The 2026-06-04 live pass restored `wa-aas-backend-1` to `running healthy 0`, proved authenticated shell-path session/profile/app-domain routes, added `V112__create_legal_runtime_tables.sql`, narrowed the first-user v0.1 standard app set to Chat plus Projects, added explicit profile-fallback degraded state through the shell profile data flow, converted launchpad setup checklist completion to backend/profile/activity state, gated visible-app lab/seed query entrypoints to local development runtimes only, and added direct app proxy denial coverage that redirects disabled or inactive app URLs into the shell workspace denial state. CRM, Success, Finance, Creative, Product, and Legal are disabled in the shell registry until their real-data checks pass; Tech and Sandbox remain admin-gated only. Remaining blockers include Projects seeded-surface cleanup, first-action state reconciliation beyond launchpad activation, full entitlement/direct URL matrix coverage, e2e coverage, and the automated launch gate.

## Evidence Captured 2026-06-04

- Backend health: `docker inspect --format '{{.State.Status}} {{.State.Health.Status}} {{.State.Health.FailingStreak}} {{.State.ExitCode}}' wa-aas-backend-1` returned `running healthy 0 0`.
- Flyway: backend logs validated `112` migrations and applied `V111__add_asset_storage_records.sql` plus `V112__create_legal_runtime_tables.sql`, ending at schema version `v112`.
- Backend-origin auth: `/backend/session/check` returned `200` with the dev admin session for `test@test.com`, organization `Local Test Organization`, workspace `Local Test Workspace`, `onboardingStatus:"activated"`, and active workspace entitlements.
- Shell-path auth/profile/domain proof: `http://127.0.0.1:3000/backend/session/check`, `/backend/profile`, and `/backend/app-domains` all returned `200` with the authenticated cookie.
- App endpoint probe after `V112`: `/backend/projects`, `/backend/finance/overview`, `/backend/finance/status`, `/backend/product`, `/backend/legal`, `/backend/customer-success`, `/backend/tech`, and `/backend/sandbox` returned `200`; `/backend/crm` returned `503 {"error":"CRM data unavailable"}`; `/backend/creative` returned `503 {"error":"Creative data unavailable"}`.
- Database counts: `legal_contract_records=0`, `legal_obligations=0`, `finance_reporting_snapshots=0`.
- Registry change: `services/App-Shell/platform/app-registry/apps.yml` now enables standard-user v0.1 apps `chat` and `projects`; `crm`, `success`, `finance`, `creative`, `product`, and `legal` are disabled; `tech` and `sandbox` remain `platform.admin` gated.
- Registry runtime proof with the authenticated local admin session: `/api/registry` returned `200` with `granted=["admin","chat","projects","tech","sandbox"]` and app list `admin,chat,projects,tech,sandbox`.
- Approved visible app endpoint proof: `/backend/chat/bootstrap` returned `200`, `/backend/chat/chats` returned `200`, and `/backend/projects` returned `200`.
- Approved visible app database counts: `chat_rooms=1`, `chat_messages=0`, `project_management_projects=9`, and `project_management_tasks=39`.
- Disabled workspace direct-route smoke: after restarting `app-shell`, `/workspace/crm` returned `200` with explicit unavailable copy: "Workspace unavailable" and "not enabled for the current release or account context."
- Profile fallback degraded-state code path: `getAuthedSessionWithProfile()` returns `profileDataStatus` with `source:"backend"` or `source:"session-fallback"`; Launchpad, Profile, and Team receive that status and render explicit unavailable/degraded copy when profile data is fallback-derived.
- Launchpad fallback routing proof: after restarting `app-shell`, authenticated `/launchpad` returned `200` with `Connect one inbox`, `Connect communications`, `/chat?dataSource=backend`, and `/projects?dataSource=backend`; exact match checks found no `Open CRM`, `Open finance`, `Open creative`, `NEXT_REDIRECT`, or `login?returnTo` strings in the saved launchpad payload.
- Authenticated profile/team route proof after restart: `/profile` and `/team` returned `200` with `test@test.com`, `Local Admin`, `Account Settings`, `Local Test Organization`, and `Local Test Workspace`, with no redirect markers.
- Shared asset config typecheck fix: `services/App-Shell/platform/assets/asset-delivery-config.ts` no longer imports `NextConfig` from `next`; asset remote pattern tests still pass.
- Launchpad checklist backend-state closure: `apps/app-shell-next/src/app/launchpad/checklist-state.ts` reads team completion from `/backend/team/overview`, integration completion from `/backend/chat/settings/integrations`, and first-task completion from backend profile onboarding progress plus `/backend/profile/onboarding/activity`; unavailable backend sources leave those checklist items incomplete instead of falling back to `profile.inviteEmails` or hard-coded success.
- First-task activation write path: `OnboardingMilestoneLink` records `first_action.completed` links through the existing `/backend/profile/onboarding/activate` activation helper, and the Launchpad first-task checklist link uses that milestone instead of `entered`.
- Local lab-entrypoint gate: `apps/chat-app/src/app/operatingMode.ts` and `apps/project-management/src/app/operatingMode.ts` require a development build plus localhost/loopback hostname before lab mode or seeded lab data can activate from query params, cookies, or explicit test-only flags. Hosted/integrated URLs stay on backend data even with `?lab=true`, `?seed=true`, or `labData=seed`.
- Direct-route proxy denial consistency: `apps/app-shell-next/src/app/proxy.test.ts` proves active paid sessions can proxy only enabled v0.1 Chat and Projects direct app routes, disabled CRM direct URLs redirect to `/workspace/crm?deniedPath=...`, and inactive paid Projects sessions redirect to `/workspace/projects?deniedPath=...` instead of reaching the Projects subapp.
- Focused verification: `bun test apps/app-shell-next/src/lib/workspaceRegistry.test.ts` passed, `bun test services/App-Shell/platform/assets/asset-storage-policy.test.ts` passed, `bun test apps/app-shell-next/src/app/launchpad/checklist-state.test.ts` passed, `bun test apps/app-shell-next/src/app/components/LaunchpadPage.onboarding.test.ts` passed, `bun test apps/app-shell-next/src/app/proxy.test.ts` passed, `bun test apps/chat-app/src/app/operatingMode.test.ts` passed, `bun test apps/project-management/src/app/operatingMode.test.ts` passed, `bun test apps/project-management/src/features/projects-state/api.test.ts` passed, `bun run --cwd apps/chat-app/src/app check-types` passed, `bun run --cwd apps/project-management/src/app check-types` passed, `bun run shell:check-types` passed, and `git diff --check` passed for the touched files listed during each pass.

## Source Paths

- `apps/app-shell-next/src/lib/auth/micronautSession.ts`
- `apps/app-shell-next/src/lib/api/micronaut.ts`
- `apps/app-shell-next/src/lib/workspaceRegistry.ts`
- `apps/app-shell-next/src/app/proxy.ts`
- `apps/app-shell-next/src/app/launchpad/page.tsx`
- `apps/app-shell-next/src/app/launchpad/checklist-state.ts`
- `apps/app-shell-next/src/app/workspace/[appId]/page.tsx`
- `apps/chat-app/src/app/operatingMode.ts`
- `apps/project-management/src/app/operatingMode.ts`
- `services/App-Shell/platform/app-registry/apps.yml`
- `libraries/platform/app-shell/src/manifest/subapps.json`
- `apps/app-shell-next/platform-ops/scripts/testing/playwright.app-shell.config.ts`
- `launch/compose.yaml`

## Definition Of Done

- [ ] The backend is healthy and answers shell-critical data routes through the integrated shell surface.
- [ ] The v0.1 app set is explicitly approved, and all non-v0.1 apps are hidden, denied, or marked unavailable.
- [ ] Every visible launchpad app opens with the expected auth/session context and backend data source.
- [ ] No visible production-user flow silently succeeds with mock, seed, lab, fixture, bridge, offline, or localStorage-only data.
- [ ] Backend/profile/entitlement/app-proxy failures produce explicit degraded or unavailable states.
- [ ] Direct URLs for unpaid, suspended, cross-tenant, unentitled, hidden, or non-v0.1 routes fail safely.
- [ ] `bun run test:e2e:app-shell` passes against the integrated route map, not a standalone shell-only listener.
- [ ] A single automated launch gate proves auth, onboarding, registry, entitlement, app entry, real data, direct-url denial, and degraded backend behavior.

## P0. Backend Runtime And Data Proof

- [x] Make `wa-aas-backend-1` reach `healthy` in `launch/compose.yaml`.
- [x] Confirm `/backend/session/check` answers from the backend origin.
- [x] Confirm `/backend/profile` answers with an authenticated session from the shell path.
- [x] Confirm `/backend/app-domains` answers and lists backend mounts, readiness, and data modes for the visible v0.1 apps.
- [x] Confirm app data endpoints answer for every visible v0.1 app.
  Evidence captured: the approved standard-user v0.1 app set is Chat plus Projects; `/backend/chat/bootstrap`, `/backend/chat/chats`, and `/backend/projects` return `200` with an authenticated session.
- [x] Record direct database row/count evidence for the app data backing the selected v0.1 workflows.
  Evidence captured: `chat_rooms=1`, `chat_messages=0`, `project_management_projects=9`, and `project_management_tasks=39` for the approved standard-user v0.1 app set. Non-v0.1 app counts remain tracked in P1.

## P0. v0.1 App Set, Registry, And Launch Hrefs

- [x] Approve the first-user v0.1 app set.
  Decision: standard first-user v0.1 exposes Chat and Projects only. CRM, Success, Finance, Creative, Product, and Legal are disabled until their data checks pass. Tech and Sandbox are internal admin-only workspaces.
- [x] Hide or disable non-v0.1 apps in `services/App-Shell/platform/app-registry/apps.yml`.
  Evidence captured: `apps.yml` and `feature-flags.yml` disable CRM, Success, Finance, Creative, Product, and Legal by default; runtime `/api/registry` for local admin lists only `admin`, `chat`, `projects`, `tech`, and `sandbox`.
- [x] Make launch hrefs backend-backed for every visible production app.
  Evidence captured: visible production v0.1 apps `chat` and `projects` use `/chat?dataSource=backend` and `/projects?dataSource=backend`; disabled/non-v0.1 standard-user apps are not present in the resolved registry.
- [x] Keep internal apps admin-gated.
  Evidence captured: `tech` and `sandbox` still require `platform.admin` plus app-specific permissions, and `bun test apps/app-shell-next/src/lib/workspaceRegistry.test.ts` proves non-admin ops permissions do not grant them.
- [x] Verify `loadWorkspaceRegistryForSession()` denies app records when feature flags, permissions, entitlements, or plan state do not allow access.
  Evidence captured: `bun test apps/app-shell-next/src/lib/workspaceRegistry.test.ts` passes and covers disabled Creative, inactive Projects entitlement, non-admin operations permissions, missing identity permissions, and the Chat plus Projects standard-user v0.1 app set. Runtime smoke proves `/workspace/crm` shows an explicit unavailable state.

## P0. Mock, Seed, Lab, Fixture, Bridge, Offline, And Local-Only Paths

- [ ] Audit `libraries/platform/app-shell/src/manifest/subapps.json` maturity for every visible app.
  Current gap: `projects` is still visible and marked `seeded`; this cannot be marked complete until either the remaining seeded Project surfaces are hidden/explicitly degraded or the visible Projects route map is promoted with stronger route-level proof.
  Evidence required: visible first-user apps are either promoted to a real-data maturity state with proof or hidden from the v0.1 route map.
- [ ] Remove silent mock/seed success from visible app surfaces.
  Current gap: Projects still has `offline-data`, sandbox bridge seed, and lab seed paths that require route-by-route cleanup or explicit user-facing degraded labels.
  Evidence required: searches for `mock`, `seed`, `fixture`, `offline`, `labData`, `allowLocalLabData`, and `localStorage` in each visible app show no production-user path that can masquerade as real data.
- [x] Gate local lab entrypoints to local/dev-only conditions.
  Evidence captured: Chat and Projects lab runtime config now requires both development runtime and localhost/loopback hostname before lab mode or lab seed data can activate. `apps/chat-app/src/app/operatingMode.test.ts` proves hosted/production Chat stays on backend data despite `?lab=true&seed=true`; `apps/project-management/src/app/operatingMode.test.ts` proves hosted/production Projects stays on backend data even with lab/seed query params and explicit seed flags.
  Evidence required: hosted/integrated shell URLs cannot enable lab data with query params, cookies, or feature overrides unless explicitly approved for an internal tester.
- [ ] Replace localStorage-only persistence in production-user workflows with backend persistence or explicit draft/offline labels.
  Evidence required: user-facing state that matters for onboarding, activation, first action, profile, team, billing, or app work survives refresh/signout/signin through backend state.
- [ ] Confirm offline continuity never appears as completed live data.
  Evidence required: offline route notices and route-state headers distinguish `live`, `backend_unavailable`, and `re_auth_required`.

## P0. Profile, Onboarding, Activation, And Launchpad Truth

- [x] Stop backend profile failure from looking like real completed profile data.
  Evidence captured: `getAuthedSessionWithProfile()` marks backend profile data as `source:"backend"` and fallback-derived data as `source:"session-fallback"` with `degraded:true`; Launchpad, Profile, and Team render explicit profile-unavailable/degraded notices when that fallback status is present. Authenticated `/launchpad`, `/profile`, and `/team` returned `200` after App Shell restart with no login redirects.
- [x] Back launchpad checklist items with real backend state.
  Evidence captured: `apps/app-shell-next/src/app/launchpad/checklist-state.ts` resolves first task, teammate setup, and integrations from backend profile progress, `/backend/profile/onboarding/activity`, `/backend/team/overview`, and `/backend/chat/settings/integrations`. `apps/app-shell-next/src/app/launchpad/page.tsx` uses those booleans instead of `profile.inviteEmails` or hard-coded `false`, and `OnboardingMilestoneLink` writes first-task clicks through backend activation when the milestone is `first_action.completed`.
- [ ] Reconcile first-action events into one activation source.
  Evidence required: onboarding, launchpad, support/admin views, and analytics agree on whether the first useful app workflow was completed.
- [ ] Prove onboarding creates or joins the required organization and workspace before protected app routes open.
  Evidence required: session payload includes organization/workspace IDs and permissions after onboarding, and direct app routes use that session context.
- [ ] Fix or hide frontend/backend workspace ID mismatches.
  Evidence required: onboarding-selected workspace IDs match app registry IDs and backend-normalized workspace IDs.

## P0. Entitlements, Direct URLs, And Backend Authorization

- [ ] Decide the v0.1 entitlement path.
  Evidence required: checkout-enabled or admin-granted-entitlement path is documented, with hidden checkout entry points if checkout is out of scope.
- [ ] Confirm visible app registry access is enforced by backend-derived claims, not only frontend hiding.
  Current gap: proxy tests now cover active v0.1, disabled non-v0.1, and inactive Projects cases, but the full matrix still needs unpaid, suspended, cross-tenant, unentitled, hidden, and provider-state runtime evidence.
  Evidence required: direct URL smoke proves unpaid, suspended, cross-tenant, unentitled, hidden, and non-v0.1 routes deny, redirect, or show a clear unavailable state.
- [x] Verify app proxy denial and workspace access denial remain consistent.
  Evidence captured: direct disabled CRM and inactive Projects app URLs redirect through the proxy to the corresponding `/workspace/[appId]?deniedPath=...` denial state, while active paid Chat and Projects direct URLs proxy to their backend-data launch targets. Runtime smoke also proved `/workspace/crm` renders explicit unavailable copy.
  Evidence required: `/workspace/[appId]` denial state and direct `/{app}` proxy behavior agree for the same session.
- [ ] Confirm provider/backend entitlement state updates if checkout is enabled.
  Evidence required: active, trialing, past-due, inactive, failed, duplicate, out-of-order, canceled, restored, unpaid, and suspended cases have provider/backend evidence.

## P0. Integrated Runtime And E2E

- [ ] Stand up the integrated App Shell target required by `playwright.app-shell.config.ts`.
- [ ] Fix or remove public route screenshot expectations that are outside the v0.1 route map.
- [ ] Make `bun run test:e2e:app-shell` pass against the integrated v0.1 route map.
- [ ] Add route-state/degraded-state coverage to the integrated suite.
- [ ] Confirm browser back/forward, refresh, deep links, sign out, and sign back in preserve required backend-backed state.

## P0. Automated Launch Gate

- [ ] Create one launch-gate command for data readiness.
- [ ] Gate backend readiness.
- [ ] Gate app set and launch hrefs.
- [ ] Gate auth/session and onboarding.
- [ ] Gate entitlement and direct URL denial.
- [ ] Gate mock/seed/lab/offline leakage.

## P1. Per-App Data Completion

- [ ] Chat: prove messaging, chat integrations, and platform events use backend data through the shell.
- [ ] CRM: replace or hide mock-backed CRM surfaces; prove core boot, contacts, companies, documents, enrichment, automation, and signing paths with real backend data or explicit unavailable states.
- [ ] Projects: replace or hide seeded project models; prove project state, summary, artifacts, GitHub, Scrolls approvals, and delivery workflows with backend data.
- [ ] Finance: separate seeded fallback from live finance reporting; prove overview, accounts, cash flow, vendors, employees, expenses, approvals, reports, exports, and snapshot ingestion with backend data.
  Current gap: `/backend/finance/overview` and `/backend/finance/status` return `200`, but `finance_reporting_snapshots=0` and backend logs warn that the service is falling back to seeded data.
- [ ] Creative: decide whether Creative is in v0.1; if visible, prove campaigns/assets/audiences/overview use `/backend/creative` instead of mock sales fixtures or local builder storage.
- [ ] Customer Success: decide whether Success is in v0.1; if visible, prove lifecycle/account-health surfaces use `/backend/customer-success` or are explicitly unavailable.
- [ ] Product: decide whether Product is in v0.1; if visible, replace sandbox/product fixtures with `/backend/product` or hide the app.
- [ ] Legal: decide whether Legal is in v0.1; if visible, prove `/backend/legal`, contract actions, and CRM-owned document/signing links with real backend state.
  Current gap: `V112__create_legal_runtime_tables.sql` fixes the missing-table failure and `/backend/legal` returns `200`, but local legal tables have zero rows and contract actions/CRM-owned document links are not proven.
- [ ] Tech and Sandbox: keep internal-only, or prove their backend/status routes and platform-admin gating if included.

## P1. Observability, Support, And Rollback Evidence

- [ ] Emit structured events for session check failures, profile fallback, app proxy failure, backend unavailable, entitlement denial, direct URL denial, and first-action completion.
- [ ] Redact cookies, auth headers, tokens, provider secrets, payment data, and private customer payloads from all logs and analytics.
- [ ] Add alerts for session proxy failures, auth spikes, webhook failures, entitlement drift, backend 5xx, app proxy failures, and first-user activation failures.
- [ ] Give support a non-database-spelunking path to user, org, workspace, entitlement, onboarding, and activation state.
- [ ] Rehearse rollback for shell deploy, backend deploy, routing/proxy config, and bad entitlement state.

## Recommended Execution Order

1. Remove or clearly label fallback data paths in the selected visible app set.
2. Reconcile first-action activation state across launchpad, analytics, support, and admin.
3. Decide and prove the v0.1 entitlement path.
4. Stand up the integrated shell target and make `bun run test:e2e:app-shell` pass.
5. Add the automated launch gate and run it after every backend/shell/app deploy candidate.
6. Complete manual first-user smoke with screenshots, request IDs, logs, and backend state evidence.
