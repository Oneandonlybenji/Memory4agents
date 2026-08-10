# Legal App Completion Checklist

Source readiness doc: [../readiness/PRODUCTION_READINESS.md](../readiness/PRODUCTION_READINESS.md).

Current checkout refresh 2026-06-22: Legal remains transitional and registry-disabled. `/legal` is now a backend-backed Legal Operations dashboard rather than a redirect-only shell entry. Completion still requires `/backend/legal` read/action proof, CRM signing/document handoff proof, deployed route smoke for the Legal routes, fallback policy verification, telemetry/dashboard mapping, and runbook alignment.

## P0 - Promotion Gates

- [ ] Keep Legal reads and action acknowledgements on `/backend/legal`.
- [ ] Keep CRM as the document artifact and signing execution owner for this promotion pass.
- [ ] Verify `/legal` renders the backend-backed Legal Operations dashboard.
- [ ] Run deployed staging smoke for `/legal/contracts`.
- [ ] Run deployed staging smoke for `/legal/contracts/new`.
- [ ] Run deployed staging smoke for `/legal/contracts/preview`.
- [ ] Run deployed staging smoke for `/legal/compliance`.
- [ ] Run deployed staging smoke for `/legal/intellectual-property`.
- [ ] Run deployed staging smoke for `/legal/litigation`.
- [ ] Verify contract-builder actions post to `/backend/legal/contracts/actions`.
- [ ] Verify preview/send actions post to `/backend/legal/contracts/actions`.

## P1 - Handoff And Observability Gates

- [ ] Verify `/legal/documents/*` compatibility redirects to `/crm/documents/*`.
- [ ] Verify Legal-owned records may reference CRM document IDs without becoming signing artifact source of truth.
- [ ] Keep fallback disabled in production unless a route-specific policy is explicitly changed.
- [ ] Map `legal.route.*` telemetry to backend availability and error dashboards.
- [ ] Keep `legal.backend.miss`, `legal.data.stale`, and `legal.mutation.failed` runtime hooks wired in Legal read/write paths.
- [ ] Confirm [../runbooks/DOCUMENT_SIGNING_RUNBOOK.md](../runbooks/DOCUMENT_SIGNING_RUNBOOK.md) matches the current CRM handoff behavior.

## Evidence

- [ ] Record command, route, backend probe, and handoff evidence in this checklist before module promotion.

### 2026-07-31 Frontend/Backend Sync Pass

- [x] Adopt existing Legal P0 checklist lane and confirm owning modules: `apps/legal-app` plus `services/legal/legal-service` through chat-gateway `/backend/legal`.
- [x] Reproduce the current Legal load failure in this checkout with focused frontend/source checks and live route/backend probes.
  - Evidence: `bun run --cwd apps/legal-app/src/app check-types` passed.
  - Evidence: initial Playwright direct route probe for `http://127.0.0.1:3008/legal` returned page HTML but most `/legal/_next/static/...` assets returned `500`, leaving body text at only `Light`.
  - Evidence: `docker inspect --format '{{json .Mounts}}' wa-aas-legal` showed stale `/workspace` bind source `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send`.
  - Evidence: `docker inspect --format '{{json .Mounts}}' wa-aas-backend` showed stale `/workspace` bind source `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/030b4058661a168e5de36cd4b36e76dd3b5cca0144f482a9239d6350b8137e1f`.
- [x] Patch the narrowest frontend/backend sync blocker while preserving Legal/CRM ownership boundaries.
  - Runtime fix: `docker compose -f launch/compose.apps.yaml up -d --force-recreate --no-deps legal` recreated `wa-aas-legal` from this checkout.
  - Runtime fix: `docker compose -f launch/compose.yaml up -d --force-recreate --no-deps backend` recreated `wa-aas-backend` from this checkout without touching Postgres/Redis/Redpanda.
  - Evidence: post-recreate Legal mount source is this checkout root; backend mount source is this checkout root.
- [x] Run focused Legal verification after the patch.
  - Evidence: `bun run --cwd apps/legal-app/src/app build` passed; Next compiled successfully in 2.9 min.
  - Evidence: `bun run --cwd apps/legal-app/src/app check-types` passed after runtime recreate.
  - Evidence: backend health after recreate was `running healthy 0`; logs show `chat-gateway: booting chat-gateway-0.1-all.jar`, Flyway validated 301 migrations, and server running on `0.0.0.0:8080`.
- [x] Record exact local route/backend/browser proof or the remaining blocked proof lane.
  - Evidence: `curl http://127.0.0.1:3008/legal/_next/static/chunks/webpack-9abb67c505abe164.js` returned `200 OK` after recreate; before recreate it returned `500 Internal Server Error`.
  - Evidence: final Playwright probe for `http://127.0.0.1:3008/legal` saw all Legal JS/CSS assets return `200`, no request failures, and hydrated Legal shell text including `Legal Operations`, nav items, and `Unable to load Legal data / Unauthorized`.
  - Evidence: `curl http://127.0.0.1:3008/backend/legal/status` and `curl http://127.0.0.1:8080/backend/legal/status` both reached chat-gateway and returned expected unauthenticated `401 Unauthorized`.
  - Evidence: `curl http://127.0.0.1:3000/legal` returned `307` to `/login?returnTo=%2Flegal&proxyAlert=no_session`, confirming the App Shell auth gate still owns unauthenticated access.
  - Remaining blocked lane: authenticated `GET /backend/legal[/status]` and authenticated browser data proof require a valid local session or the existing `LEGAL_PRODUCTION_SMOKE_*` credential env vars.

### 2026-07-31 Legal Sidebar Styling Pass

- [x] Scope Legal sidebar styling to the Legal app shell instead of changing global workspace defaults.
  - Implementation: `LegalLayout` passes `asideClassName="legal-workspace-sidebar"` and preserves the shared `WorkspaceAppFrame` sidebar/collapse behavior.
  - Implementation: Legal app CSS now owns the sidebar row layout, section rules, active item treatment, focus ring, workspace selector panel, mobile drawer width/transform, and `sr-only` skip-link fallback needed by the shared frame.
- [x] Verify the styled sidebar through the Legal production/runtime path.
  - Evidence: `bun run --cwd apps/legal-app/src/app check-types` passed.
  - Evidence: `bun run --cwd apps/legal-app/src/app build` passed after the sidebar CSS updates.
  - Evidence: `bun --no-install scripts/dev/seed-next-volumes.mjs legal` seeded `apps_legal_next` with `BUILD_ID=yuqRRW9GGGdNmibS-WRe-`, patched 3 host manifests to `http://backend:8080`, restarted `wa-aas-legal`, and verified `401 LIVE`.
  - Evidence: Playwright direct route proof for `http://127.0.0.1:3008/legal` found `aside.legal-workspace-sidebar`, active `Dashboard`, Legal nav groups `Overview`, `Contracts`, and `Risk & Compliance`, 28 Legal sidebar CSS rules, no static asset failures, and expected unauthenticated `401` backend responses.
  - Evidence: screenshots captured at `/tmp/legal-sidebar-desktop.png` and `/tmp/legal-sidebar-mobile.png`; mobile drawer proof reported `left=0`, `width=320`, and `translate-x-0`.

### 2026-07-31 All Legal Pages Real Data Pass

- [x] Confirm active Legal route/page list, backend endpoint contract, and current frontend data adapters.
  - Evidence: `apps/legal-app/src/app/routes.tsx` maps `/legal`, `/legal/contracts`, `/legal/contracts/new`, `/legal/contracts/preview`, `/legal/compliance`, `/legal/intellectual-property`, and `/legal/litigation`.
  - Evidence: every canonical route reads through `useLegalWorkspaceModel()` and the single `GET /backend/legal` overview contract.
- [x] Verify local database readback for every Legal page dataset: operations, contracts, requests, matters, compliance, IP, litigation, and litigation child records.
  - Evidence: scoped Postgres readback for `Lead Caravan` / `Benjilee94 Workspace` returned non-zero counts for contracts, parties, versions, clauses, recipients, approvals, reviews, clause library, obligations, requests, matters, operations, compliance, IP, litigation, hearings, documents, docket entries, settlements, and deadline events.
- [x] Patch backend/frontend route data gaps so each canonical Legal page renders from `/backend/legal` payload collections.
  - Implementation: `3008_legal_030_legal_bootstrap_seed.sql` now uses a shared `legal_bootstrap_seed_context` that prefers the local dev admin membership (`test@test.com`) and updates deterministic seed-row ownership on conflict.
  - Implementation: the seed now inserts Legal operations records for outside counsel, governance, and legal hold dashboard data.
  - Runtime data repair: applied the patched seed to local `wa_aas` Postgres with `psql -v ON_ERROR_STOP=1 -f /tmp/legal-bootstrap-seed.sql`.
- [x] Add focused test coverage for any route/page data adapter or backend payload changes.
  - Evidence: `bun test apps/legal-app/src/app/legal-schema-pack-contract.test.ts apps/legal-app/src/app/hooks/useLegalWorkspaceModel.test.ts apps/legal-app/src/app/contract.test.ts` passed: 8 tests, 110 assertions.
- [x] Run focused build/API/browser proof across `/legal`, `/legal/contracts`, `/legal/contracts/new`, `/legal/contracts/preview`, `/legal/compliance`, `/legal/intellectual-property`, and `/legal/litigation`.
  - Evidence: `bun run --cwd apps/legal-app/src/app check-types` passed.
  - Evidence: `bun run --cwd apps/legal-app/src/app build` passed; Next compiled successfully and produced the catch-all Legal route.
  - Evidence: authenticated `GET /backend/legal` returned `200`, `dataMode: postgres-backed`, context `Lead Caravan` / `Benjilee94 Workspace`, and counts including contracts 1, contract parties 2, versions 1, clauses 3, recipients 2, approvals 2, legal requests 1, legal matters 1, legal operations 3, compliance 1, IP 1, litigation 1, litigation child records 1 each, and deadline events 11.
  - Evidence: Playwright route sweep against `http://127.0.0.1:3008` passed all seven routes with page status `200`, `/backend/legal` status `200`, no missing collections, no missing route text, and no static asset failures; proof JSON: `/tmp/legal-live-routes.json`.
  - Runtime note: the direct Legal app still emits non-blocking `403` responses for telemetry/onboarding POSTs such as `/backend/platform-events`; they did not block Legal page load or Legal data hydration.
