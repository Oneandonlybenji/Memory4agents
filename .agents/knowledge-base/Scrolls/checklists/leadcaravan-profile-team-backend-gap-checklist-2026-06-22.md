# Lead Caravan Profile And Team Backend Gap Checklist

Status: Open - Launchpad routing/style proof captured; backend write, billing, and agency-permitted proof still open
Created: 2026-06-22
Last updated: 2026-06-22
Owner surfaces: `leadcaravan.com/profile`, `leadcaravan.com/team`, App Shell Profile and Team pages, backend profile/team/agency/billing/settings routes

## Goal

Close the remaining backend-wiring gaps found during the Lead Caravan Profile and Team page audit.

Rows only close when the exact named page, API route, persistence behavior, and live `leadcaravan.com` surface have current proof. Keep source proof, local runtime proof, and live authenticated proof separate.

## Status Key

| Status | Meaning |
| --- | --- |
| `[ ]` | Not implemented or not proven in this checkout. |
| `[~]` | Partially implemented; keep open until frontend, backend, persistence, permissions, and live proof are attached. |
| `[!]` | Blocked by an upstream runtime, product decision, permission model, or deployment issue. |
| `[x]` | Implemented and verified with source plus runtime evidence. |

## Source Basis

- Profile page: `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`
- Team page: `apps/app-shell-app/src/app/components/backend/TeamPage.tsx`
- Team backend controller: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/team/TeamController.kt`
- Profile backend controller: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileController.kt`
- Agency frontend client: `apps/app-shell-app/src/app-shell/settings/features/agency/api.ts`
- Agency panel: `apps/app-shell-app/src/app/components/backend/AgencyConsolePanel.tsx`
- Agency backend controller: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/agency/AgencyController.kt`
- Billing frontend client: `apps/app-shell-app/src/app-shell/settings/features/billing/api.ts`
- Billing backend service: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing/OrganizationBillingService.kt`
- Backend CSRF filter/config: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionFilter.kt`, `services/chat/chat-gateway/src/main/resources/application.yml`
- Lead Caravan tunnel config: `launch/cloudflared/leadcaravan-legacy.yml`

## Current Findings Snapshot

- [x] `/profile` and `/team` are routed from the Lead Caravan launchpad tunnel to the App Shell origin.
  - Source evidence: `launch/cloudflared/leadcaravan-legacy.yml` includes direct App Shell routes for `/profile`, `/profile/*`, `/team`, and `/team/*`.
  - Test evidence: `launch/cloudflared/leadcaravan-fallback-server.test.mjs` asserts those routes stay direct-to-App-Shell.
- [x] Profile and Team render in the Launchpad/App Shell visual shell.
  - Source evidence: `ProfilePage.tsx` and `TeamPage.tsx` use the Launchpad-styled backend shell/background.
  - Live evidence captured before the final backend restart: authenticated `GET https://leadcaravan.com/profile` and `GET https://leadcaravan.com/team` both returned 200; saved HTML contained `ProfilePage=true`, `TeamPage=true`, `gradient-body-overlay=true`, and `device-surface=true`.
- [x] Team members, roles, removals, and invites have backend route coverage.
  - Source evidence: `TeamPage.tsx` calls `fetchTeamOverview`, `updateWorkspaceMemberRole`, `updateOrganizationMemberRole`, `removeTeamMember`, and `createTeamInvite`; `TeamController.kt` exposes `GET /backend/team/overview`, role update routes, member removal, and `POST /backend/team/invitations`.
  - Local runtime evidence captured before final backend restart: authenticated `GET /backend/team/overview` returned 200.
- [x] Profile security, password, MFA, sessions, preferences, profile save, org admin, company settings, integrations, Google Calendar, and workspace export have backend route coverage.
  - Source evidence: `ProfilePage.tsx` imports and calls account, preferences, billing, company, team, integration, and calendar clients; profile save calls `/backend/profile`; `ProfileController.kt` exposes `/backend/profile/data-export`.
  - Local runtime evidence captured before final backend restart: authenticated `POST /backend/profile/data-export` returned 200 after adding serde annotations to the export response models.
- [~] Agency page wiring is source-reconciled and local route probes passed, but agency-permitted live proof is still open.
  - Source evidence: `agency/api.ts`, `AgencyConsolePanel.tsx`, and `AccountSwitcherContainer.tsx` no longer describe `/backend/agency/*` as awaiting backend.
  - Test evidence: focused Bun tests assert the current backend-owned agency API contract.
  - Local runtime evidence captured before final backend restart: authenticated `GET /backend/agency/overview` returned `{"canManageAgency":false,"canCreateChildren":false}` and `GET /backend/agency/children` returned `[]`.
  - Open risk: no agency-enabled live account/session has proven the Agency tab and write paths.
- [!] Backend runtime proof is currently blocked after the config/migration cleanup.
  - Current blocker: after recreating `wa-aas-backend`, `/health/readiness` did not return 200 within a 10-minute poll. The container stayed up, but logs showed repeated Gradle checksum-cache IO errors writing `.gradle/9.1.0/checksums/sha1-checksums.bin` and then exposed additional Flyway version collisions.
  - Current source state: combined source migration versions are now unique. Local Flyway history already has App Shell finance `V199`/`V200`, App Shell source owns `V201`/`V202`, and the un-applied root migrations were moved to `V203`-`V205`.
  - Still open: backend runtime has not been re-proven after the final `V203`-`V205` source renumber.

## P0 - Must Fix Before Calling Profile/Team Backend Complete

- [~] Fix and prove live `/backend/*` write CSRF origin handling through `leadcaravan.com`.
  - Gap: authenticated live `POST https://leadcaravan.com/backend/profile/data-export` reached the backend but returned 403 with `X-WA-AAS-CSRF-Backend-Reason: invalid-origin`.
  - Likely cause: App Shell middleware rewrites `/backend/*` to the internal backend origin while the browser sends `Origin: https://leadcaravan.com`; backend CSRF allowed origins still needed the current Lead Caravan origin.
  - Current source fix: `application.yml` now defaults `auth.csrf.allowed-origins` to include `https://leadcaravan.com`, `https://www.leadcaravan.com`, and legacy `https://wa-aas.com`.
  - Still open: post-restart backend readiness is blocked, so live POST proof after the config fix is not available.
  - Proof required: authenticated live `POST /backend/profile/data-export` returns 200 from `leadcaravan.com` with a valid CSRF token, and a regression test covers the Lead Caravan allowed-origin/default config.

- [~] Replace or re-scope the client-only profile download.
  - Gap: the Profile page previously presented a browser-side JSON export as if it were account data export.
  - Current source fix: the UI now labels the action `Download Local Profile Snapshot`; exported JSON includes `scope: "local-profile-snapshot"` and copy says it is current page state, not the backend workspace export.
  - Current test proof: `ProfilePage.layout.test.ts` asserts the local snapshot label/copy and distinguishes it from backend workspace export.
  - Backend route proof: local authenticated `POST /backend/profile/data-export` returned 200 before the final backend restart.
  - Still open: live export POST proof is blocked by the live `/backend/*` CSRF/restart row above.

- [x] Wire the Profile `Storage Used` row to a real usage source or remove the row.
  - Gap: `ProfilePage.tsx` rendered `Storage Used` as `Usage metrics unavailable`.
  - Current source fix: the unavailable `Storage Used` placeholder row was removed from Profile account status.
  - Test proof: `ProfilePage.layout.test.ts` asserts the stale `Storage Used` and `Usage metrics unavailable` strings are absent.
  - Live proof captured before final backend restart: saved authenticated Profile HTML had `Storage Used=false`, `Usage metrics unavailable=false`, and `Download Your Data=false`.

- [~] Reconcile the Agency console frontend contract with the existing backend.
  - Gap: the frontend still had stale comments describing `/backend/agency/*` as awaiting backend even though `AgencyController.kt` exists.
  - Current source fix: stale awaiting-backend comments were removed and the agency API client documents the current `/backend/agency/*` contract.
  - Current test proof: `agency/api.test.ts` rejects `AWAITING BACKEND` / `routes DO NOT exist` markers.
  - Route proof captured before final backend restart: authenticated local `GET /backend/agency/overview` and `GET /backend/agency/children` returned 200.
  - Still open: live Team tab proof for an agency-enabled account.

- [~] Prove the Team Agency tab permission path end to end.
  - Gap: `TeamPage.tsx` hides the Agency tab unless backend session data includes `agency:read`; a permitted live user/session has not been proven.
  - Current source fix: backend session models include `agencyPermissions`; `AccessControlService` hydrates permissions from agency memberships; frontend session parsing and `TeamPage` accept session-level `agencyPermissions`.
  - Current test proof: `TeamPage.layout.test.ts` covers session-level `agency:read`; `AccessControlServiceTest.kt` includes backend access-context agency permission coverage.
  - Non-permitted live proof captured before final backend restart: saved authenticated Team HTML had `initialAgencyPermissions=true` with an empty array and `team-tab-agency=false`.
  - Still open: permitted live session proof with `agency:read`, visible Agency tab, and direct `/backend/agency/overview` authorization.

## P1 - Product Decision And Integration Depth

- [!] Decide whether billing is local admin metadata or provider-backed billing, and fix the current billing endpoint timeout.
  - Gap: `/backend/organization-billing` is wired, but current service behavior can fall back to session/default values and persisted local settings. That is not proof of provider invoices, payment method state, usage, or subscription status.
  - Current source decision: Profile billing copy now frames billing as provider-synced billing records plus admin-maintained organization billing metadata.
  - Runtime blocker: authenticated local `GET /backend/organization-billing` timed out after 20 seconds with no bytes returned.
  - Still open: endpoint timeout root cause, provider webhook/fixture proof if stronger billing is required, or explicit product decision that this surface is local metadata only.

- [x] Decide whether managed site domains are config-owned or backend-editable.
  - Gap: `CompanySettingsPanel.tsx` told users managed site domains were `Defined in tenants.ts`, which was a dead-end action for the UI.
  - Current source decision: static managed domains are described as config-owned managed domains from `tenants.ts`; dynamic domains remain editable through the panel/backend flow.
  - Current test proof: `TeamPage.layout.test.ts` asserts the config-owned static managed-domain copy and rejects the stale copy.
  - Live proof captured before final backend restart: saved authenticated Team HTML had `Defined in tenants.ts=false`.

## P2 - Closeout And Regression Proof

- [x] Add focused tests for the profile export and storage usage behavior.
  - Evidence: `ProfilePage.layout.test.ts` covers the local snapshot copy and removal of storage placeholder strings.

- [~] Add focused tests for the agency frontend/backend contract.
  - Evidence: `agency/api.test.ts` covers current frontend route contract; `TeamPage.layout.test.ts` covers session-level agency permission gating; `AccessControlServiceTest.kt` includes backend access-context agency permission coverage.
  - Still open: backend JUnit execution from this checkout; host has no root `gradlew` and no host `gradle`.

- [x] Run App Shell typecheck after the wiring changes.
  - Command: `bun run --cwd apps/app-shell-app/src/app check-types`
  - Evidence: command exited 0 after fixing related TypeScript catalog/icon type errors.

- [x] Run focused Profile/Team page tests after the wiring changes.
  - Command: `bun test apps/app-shell-app/src/app/components/backend/ProfilePage.layout.test.ts apps/app-shell-app/src/app/components/backend/TeamPage.layout.test.ts apps/app-shell-app/src/app/components/LaunchpadPage.styles.test.ts apps/app-shell-app/src/app-shell/settings/features/agency/api.test.ts`
  - Evidence: command passed with 64 tests and 0 failures.

- [~] Prove the live Lead Caravan authenticated pages after backend wiring changes.
  - Routes: `https://leadcaravan.com/profile` and `https://leadcaravan.com/team`
  - Page proof captured before final backend restart: both routes returned 200 and saved HTML showed App Shell/Launchpad markers (`ProfilePage`, `TeamPage`, `gradient-body-overlay`, `device-surface`).
  - Still open: repeat live page proof after backend readiness recovers, because the final backend recreate did not reach readiness during this run.

- [!] Restore backend runtime readiness after the migration/config cleanup.
  - Current source state: no duplicate migration versions remain across App Shell and root backend source migrations.
  - Local DB state: Flyway history already has App Shell finance `V199`/`V200`; App Shell source owns `V201`/`V202`; un-applied root migrations now occupy `V203`-`V205`.
  - Current blocker: recreated backend container stayed up but `/health/readiness` did not return 200 within 10 minutes before the final source renumber; logs repeatedly reported Gradle checksum-cache IO errors under `.gradle/9.1.0/checksums/sha1-checksums.bin` and surfaced additional Flyway collisions that are now fixed in source.
  - Proof required: backend readiness 200, Flyway validation/migration startup success, authenticated local route probes rerun after readiness, and live profile export POST rerun.

## Completion Gate

- [~] Profile export is clearly scoped as a local state snapshot and backend export route works locally, but live export POST proof remains open.
- [x] Profile storage/usage placeholder row is removed and proven absent in source, tests, and captured live HTML.
- [~] Agency console no longer carries stale "awaiting backend" contract markers and local routes responded, but agency-enabled live tab proof is open.
- [ ] Agency tab visibility and `/backend/agency/*` authorization are proven for permitted and non-permitted users.
- [!] Billing semantics are partially reflected in UI copy, but `/backend/organization-billing` currently times out.
- [x] Managed-domain ownership is reflected in source/UI copy and tests; stale dead-end copy was absent from captured live Team HTML.
- [!] Backend readiness must be restored after migration/config cleanup before this checklist can be marked complete.
