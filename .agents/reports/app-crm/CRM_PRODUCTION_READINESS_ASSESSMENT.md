# CRM Production Readiness Assessment

_Date: 2026-06-09 · Branch: `cleanup/app-shell-structure` · Scope: CRM app (`apps/crm-tool`) + CRM backend_

## TL;DR

The CRM is **far more production-ready than "needs building."** The backend is a real,
DB-backed, multi-tenant, RLS-protected Kotlin/Micronaut service; the frontend is real UI
wired to it through a generated contract, with error/loading handling and ~70 tests. The
local runtime is proven end-to-end (`CRM_RUNTIME_COMPLETION_CHECKLIST` is fully checked).

**The remaining gap to "works for users in production" is overwhelmingly operational**
(deploy env, secrets, payment provider, DNS/TLS, prod smoke) — not missing code. Those
items cannot be completed from the dev sandbox; they need a real production environment
and an owner decision on the payment provider.

## What is real and working

### Backend (NOT `services/crm/*` — those are thin Node operator scripts)
The DB-backed CRM backend is Kotlin/Micronaut, compiled from:
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/` — `crm/writes/`, `documents/`,
  `integrations/airtable/frontend/`, `integrations/enrichment/`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/` — `crm/review/`, `forms/`

- **Persistence:** 112 Flyway migrations (`V33` creates the ~40-table core CRM schema). Real JDBC repos.
- **Auth:** every controller requires a session (`requireSession`).
- **Multi-tenancy:** every query scoped by `organization_id` / `workspace_id`.
- **RLS:** `V121__add_rls_policy_baseline.sql` enforces row-level security as defense-in-depth.
- **Endpoints:** real CRUD for contacts/companies/properties/deals, documents + e-signing,
  forms, automations, review-queue. No TODO/stub markers in the Kotlin.

### Frontend (`apps/crm-tool`)
- react-router SPA under a Next catch-all; `@tanstack/react-query`.
- Consumes the **generated contract** `@wa-aas/crm-contracts` (`libraries/contracts/crm`).
- Error boundaries, 401/403/503 mapping, loading states.
- ~70 test files incl. backend-parity, production-readiness, data-ownership.

## In-repo work completed in this pass

1. **LAUNCH-09 production safety gate — now locked with a regression test.**
   The offline/seed/dev-auto-login escape hatches (and the `OFFLINE_CURRENT_USER` mock
   session in `current-user.tsx`) were *gated* correctly but the **production hard-stop
   was untested** — `config.ts` captured `NODE_ENV` as a module-load const, so the
   production branch was unreachable from tests.
   - `config.ts`: `isCrmDevelopmentRuntime()` now reads `NODE_ENV` dynamically (more
     correct; no stale capture).
   - New `apps/crm-tool/src/features/crm-core/config.test.ts` asserts that in production
     runtime, with **every** opt-in flag set, `isCrmOfflineFallbackEnabled`,
     `isCrmLabSeedDataEnabled`, `isCrmDevAutoLoginEnabled`, and
     `shouldAllowCrmOfflineFallback(true)` all return `false`. Users can never be served
     mock data or a fabricated session in production.
   - Verified: `config.test.ts` + `operatingMode.test.ts` + `dev-auth.test.ts` (14 pass);
     full `crm-core` suite (37 pass); production/readiness suites (14 pass).

2. **Removed the orphaned `apps/crm-tool/crm_pages/` tree (63 files).**
   Verified definitively orphaned: zero static/dynamic imports, no re-export shims, no
   route-manifest targets (all resolve to `src/features/**/pages` or `crm_components/`), no
   tsconfig aliases, no build-config references. The only two references were *scanners*,
   both updated to drop the path:
   - `apps/crm-tool/scripts/check-crm-classes.mjs` — removed `crm_pages` scan root.
   - `apps/crm-tool/src/app/crm-token-usage.test.ts` — removed `crm_pages` scan root.
   - Left untouched (correctly): `apps/app-shell-app/platform-ops/scripts/quality/check-app-service-boundaries.mjs`
     lists `crm_pages` in a generic cross-app convention registry guarded by `existsSync`,
     so the absent dir is simply skipped — editing it would be an out-of-scope touch.
   - Verified post-removal: token-usage test (1 pass), `check-crm-classes` lint (clean,
     exit 0), full `test:readiness` suite (62 pass / 0 fail), zero surviving `crm_pages`
     references in crm-tool.

## Corrected drift findings (exploration claims that were WRONG — do NOT action)

- **`crm_components/` is LIVE, not dead.** `ClientRoot.tsx`, `crm-route-manifest.ts`, and
  `routes.ts` import it; `src/app/crm_components/*` are re-export shims forwarding to it.
- **Drizzle is fine.** `src/lib/db/schema.ts` is *intentionally* empty (documented
  "schema-pack-only; CRM stays backend-owned"); `drizzle.config.ts` is valid.
- **The "duplicate" contract is wired in.** `apps/app-shell-app/contracts/crm` is resolved
  by app-shell-app's own tsconfig paths — not free to delete.

## Blocked on operations / owner decision (cannot be done from the sandbox)

From `PRODUCTION_LAUNCH_CHECKLIST.md`, the open items are operational:
- **Deploy env:** set prod `PUBLIC_APP_ORIGIN`, `NEXT_PUBLIC_API_BASE_URL`,
  `NEXT_PUBLIC_BACKEND_ORIGIN`, `INTERNAL_API_BASE_URL`; `SESSION_COOKIE_SECURE=true`,
  cookie domain/SameSite, CSRF + CORS origins; DNS/TLS/reverse-proxy/health checks.
- **Payment provider (owner decision):** pick + document launch provider, product IDs,
  webhook secrets, callback URLs; confirm prod (not sandbox); webhook idempotency/replay;
  paid/failed callbacks update billing.
- **Data:** apply CRM migrations to prod Postgres; `bun run db:crm:smoke` against
  prod-like DB; verify `/backend/crm` serves live data with fallback disabled in prod.
- **Onboarding (verify in prod):** signup creates default org/workspace; buyers land in
  CRM workspace; transactional email / verification / reset / MFA paths.
- **A11y + observability:** desktop/mobile review, reduced-motion, forced-colors, keyboard
  access; alerts on checkout/webhook/onboarding/CRM-mutation failures; analytics events;
  support runbooks.
- **Gates to re-run in a clean env:** `bun run quality:crm-e2e`, browser E2E for
  pricing→cart/checkout→provider→success→onboarding.

## Recommended next actions

1. Stand up the production environment + secrets, then work the operational checklist
   above against it. That is the real path to "works for users in production."
2. Owner picks the launch payment provider — it unblocks a whole cluster of checklist items.
