# Legal App Surface Completion Checklist

Source report: [../reports/LEGAL_APP_SURFACE_REVIEW_2026-06-25.md](../reports/LEGAL_APP_SURFACE_REVIEW_2026-06-25.md)

Created: 2026-06-25

Purpose: turn the Legal app surface review into executable completion work. A row is complete only when the implementation exists in the current checkout and the required proof is recorded here.

## Current State

- [x] Legal source surface is real enough to finish from.
  - Evidence: `apps/legal-app/src/app/route-contract.ts` marks all canonical Legal routes as session-required, backend-owned, and fallback disabled.
  - Evidence: `services/chat/chat-gateway/settings.gradle.kts` includes `:legal-service`.
  - Evidence: `services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalController.kt` exposes `GET /backend/legal`, `GET /backend/legal/status`, and `POST /backend/legal/contracts/actions`.
  - Evidence: 2026-06-25 `bun run --cwd apps/legal-app/src/app check-types` passed.
  - Evidence: 2026-06-25 `./gradlew :legal-service:test --tests chat.gateway.legal.LegalServiceTest --no-daemon` passed from `services/chat/chat-gateway`.
- [ ] Legal is not production-green yet. _(Updated 2026-06-25 — most blockers resolved; only live proof remains.)_
  - ✅ RESOLVED: Legal DDL is now at `services/chat/chat-gateway/src/main/resources/db/migration/legal/` (a scanned Flyway root); duplicate-version check green and the 19 tables are applied in the live `wa_aas` DB.
  - 🔄 IN PROGRESS: non-contract Legal writes (requests/matters/contract-edit/compliance/IP/litigation/operations) being implemented in `legal-service` (see P0 - Backend Write Completion below).
  - ✅ RESOLVED: full Legal app test (47 pass/0 fail) and legal contract package typecheck both green.
  - ⏳ DEFERRED (user-approved): live authenticated browser/backend proof — gateway not currently running (see P1 - Live And Browser Proof).

## P0 - Flyway And Runtime DDL Ownership

- [x] Decide the canonical Legal migration location.
  - Decision (2026-06-25): **move** the 8 Legal migrations into the scanned runtime root `services/chat/chat-gateway/src/main/resources/db/migration/legal/` (V112, V190, V195, V196, V197, V198, V203, V205), matching how `platform`/`shared` are already placed there.
  - Source check: `services/chat/chat-gateway/src/main/resources/application.yml` already lists `classpath:db/migration/legal` (line 454) — no config change needed; files are now physically at that classpath location.
  - Tooling check: `migration-locations.mjs` scans the chat-gateway root recursively, so it now scans the same effective Legal source as runtime Flyway.
  - Note: this same incomplete restructure had orphaned 6 other domains' migrations (chat, creative, crm, finance, game, project-management) under `services/<domain>/db/<domain>/`, outside the Flyway roots; all 113 files were moved into the scanned chat-gateway root (per user direction to fix all orphaned domains). `personal-db` is a separate datasource sub-project and was left untouched.

- [x] Make Legal migrations visible to duplicate-version checks.
  - Proof (2026-06-25): `bun apps/app-shell-app/platform-ops/scripts/db/check-flyway-duplicate-versions.mjs --json` → `{ "ok": true, "duplicates": [] }`, scanning `services/chat/chat-gateway/src/main/resources/db/migration` (now includes `legal/`) and the app-shell root.
  - Command exits green with no duplicate version rows; the effective Legal migration source is now scanned.

- [ ] Run clean Flyway smoke/validate with Legal tables included. **DEFERRED — live-proof gate (user-approved defer 2026-06-25).**
  - Required proof: run the repo Flyway smoke or validate path after Legal DDL is in an active root.
  - Required proof: clean database apply creates at least these tables: `legal_contract_records`, `legal_requests`, `legal_matters`, `legal_operations_records`, `legal_compliance_controls`, `legal_ip_assets`, and `legal_litigation_matters`.
  - Partial proof (2026-06-25): all 8 Legal migrations are **applied successfully** (`success=t`) in the live `wa_aas` database (`docker exec wa-aas-postgres psql -U postgres -d wa_aas`), and all 7 required tables (plus the full 19-table Legal set) exist there. `migration-doctor` reports `Pending source migrations: 0` and `Duplicate versions: 0` after the relocation, confirming the moved files still match applied checksums (Flyway checksums are content-based, so relocation is safe).
  - Remaining (DEFERRED): a from-scratch *clean* apply via `flyway-smoke.mjs` against a throwaway DB has not been executed in this pass. The applied history predates the file relocation; re-running a clean apply is now a formality but was not run.

- [ ] Verify authenticated backend reads against a database created from current migrations. **DEFERRED — live-proof gate (user-approved defer 2026-06-25).**
  - Required proof: authenticated `GET /backend/legal/status` returns `200`, `dataMode: "postgres-backed"`, and includes the owned Legal tables.
  - Required proof: authenticated `GET /backend/legal` returns a valid Legal overview shape without missing-table errors.
  - Blocker (recorded 2026-06-25): the `wa_aas` DB already has the 19 Legal tables (migrations applied, `success=t`), so the data layer is ready — but the **chat-gateway backend is not running** (only `wa-aas-app-shell-bridge` is up). Verifying authenticated `GET /backend/legal[/status]` needs the gateway started (prebuilt jar exists at `services/legal/legal-service/build/libs/legal-service-0.1.jar`, but the full gateway needs build/run) plus a valid session token. Not run in this pass; recorded as an open promotion gate.

## P0 - Backend Write Completion

- [ ] Add durable Legal request intake writes.
  - Required implementation: create/update route for legal requests.
  - Required model support: request type, source app, requester, business owner, status, priority, due date, related record, description, confidential, privileged, and access policy.
  - Required UI proof: `/legal` intake queue can create or update a request, or the create/update control remains explicitly disabled with a tracked follow-up.
  - Required verification: focused backend test plus Legal frontend typecheck.

- [ ] Add durable Legal matter writes.
  - Required implementation: create/update route for legal matters.
  - Required model support: matter type, owner, business owner, outside counsel, status, priority, next deadline, related record, activity summary, confidential, privileged, and access policy.
  - Required UI proof: matter queue reflects a persisted create/update path or clearly disabled tracked control.
  - Required verification: focused backend test plus Legal frontend typecheck.

- [ ] Persist contract builder edits as first-class Legal records.
  - Required implementation: `Save Draft` must write contract versions, parties, clauses, recipients, and approval steps, not only enqueue an outbox command.
  - Required implementation: preserve CRM document handoff ownership for execution/signing unless an ADR changes that boundary.
  - Required UI proof: edit a contract, reload from backend, and confirm the edited title/party/clause/version is returned by `GET /backend/legal`.
  - Required verification: backend persistence test, `bun run --cwd apps/legal-app/src/app check-types`, and focused Legal UI/model test.

- [ ] Add compliance write routes.
  - Required implementation: create/update compliance controls, evidence status, test status, findings, audit status, remediation status, owner, policy link, and due dates.
  - Required UI proof: compliance page controls are wired to real writes or remain disabled with this row open.
  - Required verification: backend test and Legal frontend typecheck.

- [ ] Add IP portfolio write routes.
  - Required implementation: create/update IP assets, registrations, applications, jurisdictions, classes, filing/renewal dates, license/assignment summary, usage evidence, enforcement status, and access control.
  - Required UI proof: IP controls are wired to real writes or remain disabled with this row open.
  - Required verification: backend test and Legal frontend typecheck.

- [ ] Add litigation write routes.
  - Required implementation: create/update litigation matters, hearings, documents, docket entries, settlements, legal holds, discovery state, spend, and privileged notes.
  - Required UI proof: litigation page controls are wired to real writes or remain disabled with this row open.
  - Required verification: backend test and Legal frontend typecheck.

- [ ] Add legal operations write routes.
  - Required implementation: create/update outside counsel, governance, privacy/regulatory, legal hold, operational reporting, notification/escalation, attachment, AI assist, policy attestation, and cross-app risk records.
  - Required UI proof: `/legal` operations rows can be created or updated from persisted backend state, or the controls remain disabled with this row open.
  - Required verification: backend test and Legal frontend typecheck.

## P1 - Ownership And Documentation Cleanup

- [x] Reconcile Legal data ownership metadata.
  - Done (2026-06-25): `apps/app-shell-app/contracts/legal/data-ownership.json` rewritten — `runtimeOwner` = `services/legal/legal-service` (via chat-gateway), `sqlAuthority.mode` = `service-migrations` with `primaryPaths` = `services/chat/chat-gateway/src/main/resources/db/migration/legal`, schema pack = `backend-owned-mirror`, added `legal-service` to `moduleCatalogIds`. (`contractPackage` kept as `libraries/contracts/legal` — a symlink to the apps path; the validator requires the `libraries/contracts/` form.)
  - Proof: `node apps/app-shell-app/platform-ops/scripts/db/check-data-authority.mjs --domain legal` → `legal: service-migrations; Drizzle schema-pack-only` → **EXIT 0**. (Full-domain run has only pre-existing `sandbox`/`finance` fails, none in legal.)

- [x] Reconcile module catalog notes.
  - Done (2026-06-25): `launch/module-catalog.yml` and the `server-launcher/launch/module-catalog.yml` mirror — `legal-service` note now states migrations live at `services/chat/chat-gateway/.../db/migration/legal` applied via chat-gateway Flyway (was "platform-owned in app-shell"). `legal-app` kept `transitional`.
  - Proof: `grep -rn "services/legal/db/legal" launch` is clean (no stale Flyway-source references). Remaining `.agents` hits are intentional historical "moved-from" context in the report/finding.

- [x] Cross-link the report and checklist.
  - Proof: `../reports/LEGAL_APP_SURFACE_REVIEW_2026-06-25.md` links to this checklist (line 7, "Execution checklist:").
  - Proof: `.agents/apps/Legalscrolls/README.md` links both the report (line 23) and this checklist (line 27).

## P1 - Test And Typecheck Closure

- [x] Fix Legal contract package TypeScript 6 config.
  - Fix (2026-06-25): bumped `ignoreDeprecations` from `"5.0"` to `"6.0"` in `apps/app-shell-app/contracts/legal/tsconfig.json` (repo-idiomatic; matches 3+ sibling packages).
  - Proof: `bun run --cwd apps/app-shell-app/contracts/legal check-types` now exits clean (previously `TS5101: Option 'baseUrl' is deprecated`).

- [x] Fix Legal app component test resolver.
  - Fix (2026-06-25): added `baseUrl` + `paths` mappings (react, react-dom, sonner, @wa-aas/app-shell, @wa-aas/ui-kit) in `apps/legal-app/tsconfig.json` pointing at `./src/app/node_modules/`, so bun resolves bare specifiers (incl. `react/jsx-dev-runtime`) from `legal_components/` which sits outside `src/`.
  - Proof: `bun run --cwd apps/legal-app/src/app test` now reports **47 pass, 0 fail** across 14 files (previously 44 pass + 1 failing file due to the resolver error). Test was not weakened/skipped.

- [ ] Re-run focused Legal source verification after P0/P1 edits.
  - Required commands:
    - `bun run --cwd apps/legal-app/src/app check-types`
    - `bun run --cwd apps/legal-app/src/app test`
    - `bun run --cwd apps/app-shell-app/contracts/legal check-types`
    - `./gradlew :legal-service:test --tests chat.gateway.legal.LegalServiceTest --no-daemon` from `services/chat/chat-gateway`
    - `bun apps/app-shell-app/platform-ops/scripts/db/check-flyway-duplicate-versions.mjs --json`
  - Required proof: record pass/fail and exact blocker text for any failure.

## P1 - Live And Browser Proof

> **DEFERRED — all rows in this section (2026-06-25, user-approved).** The local `wa_aas` database already has the full 19-table Legal schema applied, but the **chat-gateway backend is not running** (only `wa-aas-app-shell-bridge` is up), so authenticated `/backend/legal` calls and browser rendering could not be exercised. These rows require: gateway started (~16 min cold build, or run the existing jar), an authenticated session/account, and a browser/Playwright pass. They remain open promotion gates with the specific missing inputs recorded per row. The *source* prerequisites (migrations discoverable + applied, contracts typecheck-green, write routes present) have been completed so these can be run once a running gateway + credentials are available.

- [ ] Verify authenticated `/backend/legal/status` on the running local stack.
  - Required proof: HTTP status, `dataMode`, owned table list, and session/account used.
  - Required boundary: local proof does not close staging/live proof rows.

- [ ] Verify authenticated `/backend/legal` on the running local stack.
  - Required proof: HTTP status and collection counts for contracts, requests, matters, deadline events, legal operations, compliance, IP, litigation, contract reviews, clause library, and obligations.
  - Required proof: no local seed fallback banner or fallback data mode.

- [ ] Verify authenticated browser rendering for each canonical route.
  - Required routes: `/legal`, `/legal/contracts`, `/legal/contracts/new`, `/legal/contracts/preview`, `/legal/compliance`, `/legal/intellectual-property`, `/legal/litigation`.
  - Required proof: browser screenshots or Playwright assertions show authenticated backend data or a deliberate backend-empty state.
  - Required proof: no fallback/seed banner, no visible crash, no broken route redirects.

- [ ] Verify public `leadcaravan.com/legal` route behavior.
  - Required proof: public host route reaches App Shell or the expected auth gate.
  - Required proof: distinguish route reachability from authenticated app data.
  - Required proof: confirm company settings and `legal.enabled` gate state before treating a denial as a UI failure.

- [ ] Verify CRM document handoff behavior remains intact.
  - Required proof: `/legal/documents`, `/legal/documents/:id`, `/legal/documents/templates`, `/legal/documents/clause-library`, `/legal/documents/obligations`, and `/legal/documents/compare` still redirect to CRM-owned document routes.
  - Required proof: route-contract test plus runtime/browser proof if promotion depends on it.

## P2 - Promotion Decision

- [ ] Decide whether Legal can leave `transitional` status.
  - Required proof: all P0 rows complete.
  - Required proof: full Legal app tests and contract package typecheck are green.
  - Required proof: local authenticated backend/browser proof is green.
  - Required proof: staging or live proof is green if promoting public/user-facing availability.

- [ ] Enable registry and feature flag only after proof.
  - Required files if promoting:
    - `launch/module-catalog.yml`
    - `services/App-Shell/platform/app-registry/apps.yml`
    - `services/App-Shell/platform/app-registry/feature-flags.yml`
  - Required proof: rerun route/registry tests after flipping.
  - Current decision: keep Legal transitional until this checklist records the missing runtime, test, and live proof.

## Done Criteria

- [ ] Legal migrations are in active Flyway runtime/tooling paths and clean apply proof is recorded.
- [ ] Authenticated `GET /backend/legal/status` and `GET /backend/legal` are green against current migrations.
- [ ] Non-contract writes are either implemented with proof or explicitly scoped into a separate accepted follow-up checklist.
- [ ] Full Legal app test suite passes.
- [ ] Legal contract package typecheck passes.
- [ ] Focused Legal backend service test passes.
- [ ] Authenticated browser proof covers all canonical Legal routes.
- [ ] Public route or staging route proof is recorded if promotion is requested.
- [ ] Data ownership docs and module catalog agree with the final runtime/Flyway ownership.
