# CRM Production Launch Checklist

Tracks the remaining work to get the CRM app production-ready on a public URL with paid checkout and user onboarding. Mark an item complete only when the implementation and verification evidence are both present.

Current checkout refresh 2026-06-11: CRM is still the promoted routed app and registry-enabled workspace, but launch completion is not proven by promotion alone. This checklist has 29 open / 25 done rows. Current P0 work is Docker/backend/session/live-Postgres proof, payment-link provider decision/evidence, live-write smoke, observability/runbook proof, and route smoke after root `build --dry-run` is repaired.

## Current Launch Scope Decision

- [ ] Move CRM payment-link/provider launch selection out of the current App Shell v0.1 first-user launch scope.
  Decision recorded 2026-06-06: the current App Shell v0.1 standard-user launch scope is Chat plus Projects. CRM remains disabled in `services/App-Shell/platform/app-registry/apps.yml` until CRM payment/provider, production environment, live-write, accessibility, observability, and production smoke evidence is complete. The payment-link/provider items below remain CRM production launch blockers and are not marked complete by this scope decision.
  - **UN-CHECKED 2026-08-03 — the decision was recorded but its stated safeguard was never applied.**
    The row asserts CRM "remains disabled in `services/App-Shell/platform/app-registry/apps.yml`".
    That file reads `- id: crm … enabled: true` — **in the working tree AND at `HEAD`** (verified with
    `rg -A6 '^\s*- id: crm$'` against both). Every gating condition this row names is still an open
    `- [ ]` row in this same file: payment provider (:41), production env (:67-70), live writes (:62),
    accessibility (:103-106), observability (:111-112), production smoke (:84).
    This is the row most likely to mislead a "can we sell this" judgement, which is why it is now open.
  - **It stays open until ONE of two things happens — this is a product decision, not a doc fix:**
    1. `apps.yml` is set to `enabled: false` for `crm`, restoring the safeguard the row describes; or
    2. the row is rewritten to state the truth — that CRM is registry-enabled while its launch gates
       are open — and whoever owns launch scope accepts that exposure deliberately.
    Do not re-tick this by editing the prose alone. The claim is about the state of `apps.yml`.

## Browser Payment Flow

- [x] Restore `/cart` route wrapper so pricing can send plan selections into checkout.
- [x] Restore `/checkout` route wrapper so static pricing links do not land on a missing page.
- [x] Restore `/checkout/success` route wrapper so payment redirects can resolve order status and continue onboarding.
- [x] Keep checkout pages connected to the existing provider proxy routes instead of introducing a second payment stack.
- [ ] Add browser E2E coverage for pricing -> cart/checkout -> provider handoff -> success -> onboarding.
- [ ] Verify production auth redirects preserve `returnTo` through cart/payment steps.

## CRM Payment Links

- [x] Remove hard-coded `pay.example.com` from CRM payment-link writes and copy actions.
- [x] Persist `linkUrl` from the backend/provider as a first-class payment-link field.
- [x] Show payment-link URL as pending when a provider/backend URL is unavailable instead of copying a fake URL.
- [ ] Connect CRM payment-link creation to a provider-backed checkout URL generator for arbitrary CRM offers.
- [ ] Verify paid/failed provider callbacks update CRM payment-link status, order state, and billing records.

Evidence 2026-06-06 partial, not launch-complete:

- Added provider-checkout intent to CRM payment-link write payloads in `apps/crm-tool/src/features/crm-core/workspace-writes-api.ts`; when `NEXT_PUBLIC_CRM_PAYMENT_PROVIDER` and a checkout origin are configured, payment-link writes now send `providerCheckout` metadata instead of deriving a static URL.
- Added backend request support for arbitrary checkout products in `services/chat/chat-gateway/src/main/kotlin/chat/gateway/orders/CheckoutModels.kt` and `CheckoutService.kt`, so CRM offers can carry custom product name, amount, currency, and metadata beyond the fixed checkout catalog.
- Added backend CRM write handling in `services/chat/chat-gateway/src/main/kotlin/chat/gateway/crm/writes/CrmWorkspaceWriteService.kt` to call the existing backend checkout provider service during payment-link creation and persist the returned checkout URL as `linkUrl`.
- Verification passed: `bun test apps/crm-tool/src/features/crm-core/workspace-writes-api.test.ts` (5 tests, 36 assertions) proves the CRM write payload does not use placeholder URLs and emits provider-checkout intent for arbitrary CRM offer payment links when configured.
- Backend verification not proven: targeted Gradle runs in `services/chat/chat-gateway` did not reach `chat.gateway.orders.CheckoutServiceIdempotencyTest` because the local Gradle/KSP generated-output state failed before the test (`app-shell` resource deletion contention, missing `build/kspCaches/main/symbols`, and clean deletion contention while KSP was writing). Re-run from a clean, idle backend build workspace before marking this item complete.
- Goal work intentionally stopped here per user request on 2026-06-06; the P0 sellable-production blockers remain open.

## Payment Providers And Webhooks

- [x] Normalize payment webhook example URLs to the backend's actual singular `/webhook` routes.
- [ ] Pick and document the production launch provider, product IDs, webhook secrets, and dashboard callback URLs.
- [ ] Verify provider environments are production, not sandbox, for the launch deployment.
- [ ] Add webhook idempotency/replay evidence for the selected launch provider.
- [ ] Verify order paid/failed webhooks update organization billing state and invoices.

## Onboarding And Entitlements

- [x] Checkout success route can send paid WA-AAS plan products to onboarding.
- [x] Persist paid plan entitlement from backend order state before onboarding unlocks workspace access.
- [x] Add targeted coverage for paid checkout order handoff, pending orders, and plan mismatch handling.
- [x] Preserve CRM workspace context from cart checkout into paid onboarding handoff.
- [x] Confirm signup code path creates default organization/workspace access via `AccessControlService.ensureDefaultAccess`.
- [ ] Verify signup creates a default organization and workspace in the production backend.
- [ ] Verify onboarding completion lands CRM buyers in the CRM workspace.
- [ ] Verify transactional email, email verification, password reset, and MFA paths in production.

## CRM Data And SQL

- [ ] Apply CRM core/document/enrichment/payment-link migrations to the production Postgres database.
- [ ] Run `bun run db:crm:smoke` against the production-like database.
- [ ] Verify `/backend/crm` serves live Postgres data with seed/offline fallback disabled in production.
- [ ] Verify live writes for contacts, companies, properties, accounts, lists, segments, tags, suppression, payment links, calendars, forms, and documents.
- [ ] Configure and test CRM outbound webhooks and dead-letter handling.

## Deployment URL And Environment

- [ ] Set production `PUBLIC_APP_ORIGIN`, `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_BACKEND_ORIGIN`, and `INTERNAL_API_BASE_URL`.
- [ ] Set `SESSION_COOKIE_SECURE=true`, cookie domain, SameSite policy, CSRF origins, and allowed CORS origins for the production URL.
- [ ] Configure DNS, TLS, reverse proxy, and health checks for the public CRM/app-shell URL.
- [ ] Remove example domains and sandbox provider values from production secret material.
- [x] Document CRM rollout and kill-switch envs for launch operations.

## Package, Scripts, And Quality Gates

- [x] Restore `apps/crm-tool/package.json` so root CRM readiness scripts can run from the CRM app directory.
- [x] Run `bun run check-types` in `apps/crm-tool` against the production CRM source scope.
- [x] Run `bun run test:readiness` in `apps/crm-tool`.
- [x] Run launch readiness without the app-shell build step: `bun scripts/quality/check-crm-launch-readiness.mjs --skip-build --json`.
- [x] Run `bun run quality:crm-launch` with the app-shell build step.
- [x] Run `bun run quality:crm-e2e`. Evidence (2026-08-01 reconciliation): the exact current-checkout no-skip PASS from 2026-07-25 is recorded in `CRM_RUNTIME_COMPLETION_CHECKLIST.md`; this row was stale ledger drift, not a missing run.
- [x] Run `bun run build:crm`.
- [x] Run targeted app-shell checkout/onboarding unit and import checks.
- [x] Run full app-shell checkout/onboarding type checks.
- [ ] Run app-shell checkout/onboarding browser smoke tests.

Evidence 2026-06-04 local:

- Patched `scripts/quality/check-crm-launch-readiness.mjs` to skip generated/dependency folders and symlinks during source-contract scans; the previous collector could traverse stale `node_modules` mirrors under `apps/crm-tool/src`.
- `timeout 120 bun scripts/quality/check-crm-launch-readiness.mjs --skip-build --skip-types` passed source contracts and 74 CRM readiness tests.
- `timeout 360 bun run quality:crm-launch` passed source contracts, 74 CRM readiness tests, CRM typecheck, App Shell typecheck, and App Shell production build.

Evidence 2026-06-06 local:

- `bun run --cwd apps/crm-tool test:readiness` passed 59 tests with 0 failures.
- `bun run quality:crm-e2e` passed backend endpoint checks, CRM service smoke checks, CRM service command checks, Docker CRM row-count checks, and authenticated CRM read/write smoke after the backend finished starting.
- `bun run quality:crm-e2e` remains open because frontend runtime checks failed: shell root and `/crm` on `127.0.0.1:3000` timed out, and direct CRM `127.0.0.1:3002/crm/` was not listening. Port `3000` was already owned by a shell proxy process from a different checkout during this run.
- `bun run quality:crm-e2e-stack` remains open because the wrapper timed out before frontend readiness; the backend container became healthy after the wrapper's readiness window expired.
- Follow-up loading investigation was abandoned per user request on 2026-06-06 at 12:28:35-04:00. Latest focused-profile evidence before stopping: `bun run dev:crm -- --skip-build` started the App Shell proxy on `3000`, App Shell Next on `4000`, and direct CRM Next on `3002`; requests to `/`, `/crm`, and direct `/crm/` timed out after 8 seconds; the CRM dev log showed `Compiling /[[...path]] ...`; backend `8080` was not listening yet. Focused-profile processes were stopped, and ports `3000`, `3002`, `4000`, and `8080` were clear afterward.

## Design And Accessibility

- [x] Token replacement checklist shows zero raw CSS color/unit/effect/typography counts for CRM tokenization targets.
- [ ] Review representative desktop and mobile CRM screens after token migration.
- [ ] Verify reduced-motion behavior on animated CRM surfaces.
- [ ] Verify forced-colors contrast and focus states.
- [ ] Verify keyboard access for interactive CRM pages and checkout/onboarding flows.
- [x] Add or link Storybook/API/a11y coverage for reusable CRM components. Evidence (2026-08-01): a TypeScript-AST graph over all 64 registered route owners exact-matches 11 reusable CRM modules; substantive SSR/happy-dom API, role, IDREF, keyboard, selection, and focus contracts passed 26/26 with 136 assertions, CRM readiness passed 128/128 with 4,358 assertions, CRM typecheck passed, and independent QA accepted the lane.

## Observability And Operations

- [ ] Alert on checkout creation failures, webhook verification failures, order paid/failed anomalies, onboarding failures, and CRM mutation failures.
- [ ] Verify analytics events for cart started, checkout started, checkout status resolved, onboarding opened, onboarding completed/deferred, and CRM write failures.
- [x] Document support runbooks for failed payment, missing entitlement, failed onboarding, unavailable CRM live data, and webhook dead-letter recovery.

Evidence 2026-08-01 local documentation contract:

- `bun test apps/crm-app/src/app/crm-production-readiness.test.ts apps/crm-app/src/app/crm-operational-observability.test.ts` exited `0`: 12 tests passed, 0 failed, with 354 expect calls.
- `apps/crm-app/OPERATIONAL_RUNBOOK.md` now records the complete CRM rollout/kill-switch env inventory and tenant-safe recovery steps for all five support incidents.
- This closes only the two launch-documentation rows. Provider selection/replay, staging, authenticated browser, production database/live-write, and deployed webhook dead-letter proof remain open.
