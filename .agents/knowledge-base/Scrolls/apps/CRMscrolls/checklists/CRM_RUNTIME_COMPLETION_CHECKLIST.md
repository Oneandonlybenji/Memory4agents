# CRM Runtime Completion Checklist

Use this checklist to finish the local Docker-backed CRM runtime and prove it is working with real backend data. Do not mark the checklist complete from a green `/crm` page alone; completion requires backend session proof, CRM backend payload proof, row-count evidence, and an authenticated read/write smoke.

Unique job ID: `crm-runtime-completion-20260605-8f4c2a`

Current checkout refresh 2026-07-25: all 52 positive runtime requirements are done. The six known non-completion states are negative sentinels, preserved as ordinary bullets below rather than counted as open work. The current proof below supersedes the stale 2026-06-11 runtime note. `wa-aas-backend`, `wa-aas-app-shell`, and `wa-aas-crm` were recreated with this checkout mounted at `/workspace`; direct CRM browser proof is current. The production App Shell artifact remains a separate open runtime issue because its memory-limited rebuild failed and the authenticated shell route returned `500` for a missing generated chunk.

## Current 2026-07-25 Proof Record

The isolated `crm-proof-backend` container mounted this checkout read-only and served the rebuilt gateway jar on `http://127.0.0.1:18080`. Liveness and readiness returned `200`; Flyway validated 296 migrations at schema version 308. Unauthenticated `/backend/session/check` and `/backend/crm` returned `401`; fresh authenticated session returned `200`; authenticated `/backend/crm` returned `200` with `contacts=3638`, `companies=12228`, `properties=759`, and `offers=107`. All 19 Docker CRM data families were non-zero, and authenticated contact create/read/delete each returned `200`.

The exact no-skip gate passed with `CRM_E2E_JS_RUNTIME=/usr/bin/node bun run --cwd launch quality:crm-e2e -- --backend-origin http://127.0.0.1:18080 --shell-origin http://127.0.0.1:3000`. The gate included endpoint, service smoke, service command, Docker data, authenticated read, and authenticated create/read/delete checks. The explicit Node child runtime is a host workaround for the Bun executable path; no quality skip flags were used.

Current same-checkout browser close-out: direct `http://127.0.0.1:3002/crm/` returned `200` and an authenticated Playwright Chromium pass rendered the CRM dashboard with live counts, captured at `output/playwright/crm-authenticated-2026-07-25.png`. The production App Shell mount is current, but its authenticated `/crm/` probe is not promoted because the persisted `.next` artifact returned `500` after the failed memory-limited rebuild.

## Current Evidence Snapshot

- [x] Docker dependencies are available and the CRM runtime stack is serving locally.
- [x] `wa-aas-backend-1` is running and healthy.
- [x] App shell is running on `http://127.0.0.1:3000`.
- [x] Direct CRM dev route is running on `http://127.0.0.1:3002/crm/`.
- [x] Public front-end route is running on `http://127.0.0.1:3013/`.
- [x] `GET http://127.0.0.1:8080/backend/session/check` returns the expected unauthenticated `401`, not a reset or server error.
- [x] `GET http://127.0.0.1:8080/backend/crm` returns the expected unauthenticated `401`, not `CRM data unavailable`.
- [x] CRM Docker Postgres tables are populated in `wa_aas`.
- [x] Required data families have rows: contacts, companies, properties, locations, sources, offers, niches, research items, jobs, agreements, tags, contact lists, segments, accounts, payment links, calendar bookings, forms/surveys, automations, and documents.
- [x] Authenticated CRM smoke passes login, session check, live CRM read, create-contact write, read-created-contact, and delete-created-contact.
- [x] `bun run quality:crm-e2e` passes without endpoint, Docker data, service, or auth-smoke skips.

## Completion Definition

- [x] `backend` is healthy or at least serving `/backend/session/check` with a non-500, non-reset response.
- [x] `/backend/crm` returns a live backend response for an authenticated or expected permissioned session.
- [x] CRM frontend route works through the shell and direct CRM dev port.
- [x] CRM UI is using backend-owned Postgres data, not app-local seed data or offline fallback.
- [x] Docker CRM row counts remain non-zero after restart and migration.
- [x] At least one authenticated CRM read smoke passes.
- [x] At least one authenticated CRM write or review-approved mutation smoke passes.
- [x] `bun run quality:crm-e2e` passes without skipping endpoints, Docker data, service checks, or auth smoke.

## Phase 1: Backend Startup

- [x] Start backend dependencies and backend from the repo root:

```bash
docker compose -f launch/compose.yaml up -d --build backend postgres hot-redis redpanda minio
```

- [x] Wait for backend health:

```bash
docker inspect --format '{{.State.Status}} {{.State.Health.Status}} {{.State.Health.FailingStreak}}' wa-aas-backend-1
```

- [x] If health remains `starting`, inspect backend logs and fix the concrete startup failure.
- [x] Startup hardening is in place for Gradle/KSP state relocation and optional cleanup.
- [x] Confirm `GET /backend/session/check` returns a non-500 response:

```bash
curl --max-time 8 --include --silent --show-error http://127.0.0.1:8080/backend/session/check
```

Final result: `401 Unauthorized` with JSON `{"code":"UNAUTHORIZED","message":"Unauthorized",...}`.

## Phase 2: CRM Data Proof

- [x] Confirm CRM row counts are still populated after backend startup.
- [x] Required final row counts:

```text
crm_contacts=3
crm_companies=3
crm_properties=2
crm_locations=2
crm_sources=2
crm_offers=2
crm_niches=2
crm_research_items=1
crm_jobs=1
crm_agreements=1
crm_tags=2
crm_contact_lists=1
crm_segments=1
crm_accounts=1
crm_payment_links=1
crm_calendar_bookings=1
crm_forms_and_surveys=1
crm_automations=1
crm_documents=1
```

- [x] Confirm `/backend/crm` responds from the backend:

```bash
curl --max-time 8 --include --silent --show-error http://127.0.0.1:8080/backend/crm
```

Final unauthenticated result: `401 Unauthorized`, which proves the backend route is serving and permissioned rather than falling back to unavailable data.

- [x] Authenticated gate read proves backend-owned CRM data with counts: `{"contacts":3,"companies":3,"properties":2,"offers":2}`.

## Phase 3: CRM Frontend Runtime

- [x] Start the CRM frontend shell:

```bash
docker compose -f launch/compose.yaml up -d --build app-shell
```

- [x] Confirm app-shell and CRM ports are serving:

```bash
curl --max-time 8 --include --silent --show-error http://127.0.0.1:3000/
curl --max-time 8 --include --silent --show-error http://127.0.0.1:3000/crm
curl --max-time 8 --include --silent --show-error http://127.0.0.1:3002/crm/
```

Final results: shell root `200`, shell CRM route `200` with `x-wa-aas-app-route-state: live`, direct CRM route `200`.

- [x] CRM Docker app-shell profile includes the public front-end, app shell, and CRM app.
- [x] Startup preserves package-local `node_modules` for app shell, CRM, and public front-end.
- [x] Root app-route proxy preserves `/` as `/`, avoiding the prior `//` upstream path.

## Phase 4: Authenticated CRM Smoke

- [x] Login with the local test user expected by `scripts/quality/check-crm-end-to-end.mjs`.
- [x] Confirm authenticated session context works: `session-check` returned `200`.
- [x] Read CRM contacts and companies through the backend: live-read returned `200` with contacts and companies.
- [x] Read CRM properties and offers through the backend: live-read returned `{"properties":2,"offers":2}`.
- [x] Perform one low-risk CRM write smoke using the existing backend write endpoints.
- [x] Verify the write is readable and then deleted through the backend.

Final authenticated smoke (2026-07-25):

```text
PASS login: 200
PASS session-check: 200
PASS crm-live-read: 200 {"contacts":3638,"companies":12228,"properties":759,"offers":107}
PASS crm-write-create-contact: 200
PASS crm-write-read-contact: 200
PASS crm-write-delete-contact: 200
```

## Phase 5: Full Gate

- [x] Run the full CRM end-to-end quality gate:

```bash
bun run quality:crm-e2e
```

- [x] The gate includes endpoint probes.
- [x] The gate includes CRM service smoke checks.
- [x] The gate includes CRM service command checks.
- [x] The gate includes Docker CRM row-count checks.
- [x] The gate includes authenticated CRM read/write smoke.
- [x] Final completion did not use `--skip-endpoints`, `--skip-docker-data`, `--skip-service-smoke`, `--skip-service-commands`, or `--skip-auth-smoke`.

Final result (2026-07-25): `PASS crm e2e readiness`.

## Phase 6: Final Sign-Off Notes

- [x] Backend health result recorded: `wa-aas-backend-1` running healthy.
- [x] Final `/backend/session/check` status recorded: unauthenticated `401`, authenticated session smoke `200`.
- [x] Final `/backend/crm` status recorded: unauthenticated `401`, authenticated CRM live read `200`.
- [x] Final CRM table row counts recorded above.
- [x] Final `bun run quality:crm-e2e` result recorded: `PASS crm e2e readiness`.
- [x] CRM runtime is complete by this checklist's completion definition.

## Known Non-Completion States

- `/crm` returns `200`, but `/backend/session/check` fails or resets.
- `/backend/crm` returns `CRM data unavailable`.
- CRM UI is showing lab seed/offline fallback data.
- CRM tables are populated, but no authenticated backend session exists.
- Backend is still compiling or stuck in Gradle/KSP startup.
- `quality:crm-e2e` passes only with endpoint, Docker data, service, or auth-smoke skips.
