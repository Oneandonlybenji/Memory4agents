# Creative Remaining Production Proof Checklist

Status date: 2026-06-18

Purpose: turn the remaining Creative launch gaps into one execution checklist for staging, production, browser, and walkthrough proof.

Parent artifacts:

- `.agents/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md`
- `.agents/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md`
- `.agents/apps/Creativescrolls/runbooks/cloudflare-for-saas-staging-proof-runbook.md`

Status legend:

- `[ ]` Open.
- `[~]` Source or local proof exists, but the required staging, production, browser, or walkthrough proof is still missing.
- `[x]` Closed with exact evidence attached.

## Current Open Summary

- [ ] Staging DNS and custom-hostname proof.
- [ ] Production URL, API URL, launch audience, checkout provider, and billing-model decisions.
- [~] Production auth, cookie, SameSite, Cloudflare, Caddy, and CSRF proof. Source tests and contracts exist; production URL/browser proof is still missing.
- [~] Page-by-page GA desktop/mobile UX and keyboard passes. GA route set, local desktop/mobile browser rendering, no document-level horizontal overflow, and route screenshots are proven; keyboard walkthroughs and production/staging authenticated passes are still missing.
- [~] Real browser create, edit, save, reload, asset attach, publish, live open, unpublish, and fallback flows. Source and mocked browser coverage exists; real staging custom-hostname proof is still missing.
- [~] Production database, schema, seed, environment, DNS, TLS, secrets, and backend health setup. Source schema/env artifacts exist; production provisioning and probes are still missing.
- [ ] Final admin, paid user, unpaid user, tenant-isolation, public-hostname, and support/admin walkthroughs.

## Current Proof Refresh

- [x] 2026-06-18: Repaired stale Creative builder storage imports so local source tests can execute the real `projectStorage` module instead of failing on the old deep `@wa-aas/ui-kit/...` path.
- [x] 2026-06-18: `bun test apps/creative-app/src/app/creative-ga-route-smoke.test.ts apps/creative-app/src/app/creative-ga-happy-path-workflows.test.ts apps/creative-app/src/app/creative-accessibility-labels.smoke.test.ts apps/creative-app/src/app/builder-accessibility.smoke.test.ts apps/creative-app/src/app/creative-global-accessibility-css.test.ts apps/creative-app/src/app/publish-dropdown.smoke.test.ts apps/creative-app/src/app/landing-page-asset-references.smoke.test.ts apps/creative-app/src/app/creative-checkout-scope.smoke.test.ts apps/creative-app/src/app/creative-support-identifiers.smoke.test.ts apps/creative-app/src/app/asset-library-states.smoke.test.ts apps/creative-app/src/app/creative-api-contract.test.ts` passed: 70 tests, 0 failures, 1261 expectations.
- [x] 2026-06-18: Added and ran local Playwright GA route UX browser proof: `node_modules/.bin/playwright test --config apps/app-shell-app/platform-ops/scripts/testing/playwright.creative-ga-ux.config.ts` passed: 30 tests, 0 failures across `desktop-chrome` and `mobile-chrome` for all 15 GA routes. Artifacts: 30 route screenshots in `.agents/apps/Creativescrolls/artifacts/creative-ga-route-ux-2026-06-18/`. Fixes landed during this proof: `PixelSetupPage.tsx` now tolerates empty/partial pixel performance `topUtms`, and the Playwright mock returns a valid `/backend/tracking/pixel/performance` payload.
- [~] 2026-06-22: Focused backend proof was retried from both wrappers and remains blocked by sandbox networking. Failed command attempts ended with:
  - `Could not determine a usable wildcard IP for this machine` (`Socket creation failed`) from:
    - `services/chat/chat-gateway` with `./gradlew :app-shell:test ...`
    - `services/App-Shell/model-management` with `./gradlew :app-shell:test ...`
    - `services/chat/chat-gateway` with `WA_AAS_RESTRICTED_SHELL=1` variations
- [~] `OrganizationBillingServiceTest` is not present in this checkout (`OrganizationBillingService.kt` exists; no `OrganizationBillingServiceTest` source found), so the documented focused test target list needs environment-local adjustment before a valid rerun.
- [~] 2026-06-18: Focused backend proof command was attempted from `services/chat/chat-gateway`: `./gradlew :app-shell:test --tests chat.gateway.http.csrf.CsrfProtectionFilterTest --tests chat.gateway.auth.session.SessionCookieServiceTest --tests chat.gateway.creative.CreativeAccessPolicyTest --tests chat.gateway.frontend.FrontEndPreviewRepositoryTest --tests chat.gateway.billing.OrganizationBillingServiceTest`. First run failed because KSP could not delete stale generated output under `services/App-Shell/app-shell/build/generated/ksp/main/classes`; after removing `services/App-Shell/app-shell/build`, the rerun reached `:app-shell:compileKotlin` but was stopped before tests completed. Do not count these Kotlin tests as current proof until rerun finishes.

## 1. Staging DNS And Custom Hostname Proof

- [ ] 2026-06-18 blocker: no external staging hostname, DNS provider access, Cloudflare token/zone values, or staging app/backend URL was present in this checkout, so this section still requires live infrastructure proof.
- [ ] Confirm chat-gateway and App Shell use the same staging Postgres before domain testing.
- [ ] Configure Cloudflare for SaaS staging env values: API token, zone ID/name, CNAME target, fallback origin, validation method, and certificate authority.
- [ ] Add a real external test subdomain that is not inside the platform-owned zone.
- [ ] Add required CNAME, ownership TXT, and SSL DCV records at the DNS provider.
- [ ] Verify Cloudflare custom hostname status reaches `active`.
- [ ] Verify Cloudflare SSL status reaches `active`.
- [ ] Publish a saved Creative landing-page project to the test hostname.
- [ ] Open the HTTPS custom hostname in a browser and capture the rendered page.
- [ ] Unpublish and confirm the public hostname returns the expected fallback.
- [ ] Re-publish and confirm the public hostname recovers.

Close evidence required:

- [ ] Test hostname URL.
- [ ] Screenshot or browser proof of the published page.
- [ ] Screenshot or browser proof of fallback after unpublish.
- [ ] Backend/public lookup evidence showing published, active hostname, and active SSL gates.

## 2. Production URL, API, Billing, And Launch Decisions

- [x] Current source decision: Creative remains registry-disabled and checkout/billing remains outside the App Shell v0.1 first-user launch set until production URL/API/provider/billing decisions are made. Evidence: `.agents/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md` and `services/App-Shell/platform/app-registry/apps.yml`.
- [ ] Choose the production Creative app URL.
- [ ] Choose the production API URL.
- [ ] Choose launch audience: internal beta, paid beta, or public.
- [ ] Choose exactly one production checkout provider.
- [ ] Decide whether launch billing is one-time access, recurring subscription, or manually invoiced subscription.
- [ ] Confirm final pricing for every launch plan and billing cycle.
- [ ] Define Creative plan entitlements and usage limits.
- [ ] Decide downgrade, cancellation, failed-renewal, refund, and support-correction behavior.
- [~] Disable or hide all non-launch checkout providers in production UI. Source guard passed on 2026-06-18: `creative-checkout-scope.smoke.test.ts` keeps production-ready Creative navigation free of unverified checkout providers and routes Creative billing to profile billing until a provider is chosen; production checkout UI evidence still requires the selected provider.
- [x] Publish a day-one launch scope and known-limitations note. Evidence: `.agents/apps/Creativescrolls/readiness/CREATIVE_APP_DAY_ONE_LAUNCH_SCOPE.md` and `.agents/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md`.

Close evidence required:

- [ ] Decision record with app URL, API URL, audience, provider, billing model, pricing, and entitlement table.
- [ ] Production UI evidence that only the chosen checkout path is exposed.
- [ ] Backend/config evidence for selected provider secrets and product IDs.

## 3. Production Auth, Cookies, Cloudflare, Caddy, And CSRF

- [~] Source proof exists for session-gated Creative routes, paid entitlement checks, tenant scoping, cookie attributes, and CSRF pass/fail behavior. Current 2026-06-18 Bun source proof passed through `creative-api-contract.test.ts`; the focused Kotlin command for `CsrfProtectionFilterTest`, `SessionCookieServiceTest`, `CreativeAccessPolicyTest`, `FrontEndPreviewRepositoryTest`, and `OrganizationBillingServiceTest` did not complete and must be rerun.
- [ ] Verify signup works from the production URL.
- [ ] Verify login works from the production URL.
- [ ] Verify logout clears the session and blocks Creative access.
- [ ] Verify email verification works from production.
- [ ] Verify password reset works from production.
- [ ] Verify secure cookies are enabled.
- [ ] Verify SameSite and cookie-domain behavior behind Cloudflare and Caddy.
- [~] Verify valid browser mutations pass CSRF protection. Source test target identified in `services/App-Shell/app-shell/src/test/kotlin/chat/gateway/http/csrf/CsrfProtectionFilterTest.kt`; current Gradle proof is incomplete.
- [~] Verify invalid origins or tokens fail CSRF protection. Source test target identified in `services/App-Shell/app-shell/src/test/kotlin/chat/gateway/http/csrf/CsrfProtectionFilterTest.kt`; current Gradle proof is incomplete.
- [ ] Verify unauthenticated users cannot access `/creative`.
- [~] Verify unpaid authenticated users cannot access paid Creative features. Source guard passed through `creative-api-contract.test.ts`; production/staging role proof is still missing.
- [~] Verify tenant A cannot read or mutate tenant B Creative records in production or staging. Source guard passed through `creative-api-contract.test.ts`; two-organization staging or production proof is still missing.

Close evidence required:

- [ ] Exact production URLs tested.
- [ ] Browser-shaped request proof for CSRF pass/fail cases.
- [ ] Session/cookie evidence with sensitive values redacted.
- [ ] Tenant-isolation proof using two organizations.

## 4. Page-By-Page GA UX And Keyboard Passes

- [x] List the current GA Creative route set from `creativeReadyRoutes`: `/creative`, `/creative/audiences`, `/creative/creatives`, `/creative/reporting`, `/creative/data`, `/creative/pixel-setup`, `/creative/conversions`, `/creative/assets`, `/creative/media`, `/creative/objects`, `/creative/templates`, `/creative/landing-pages/builder`, `/creative/creatives/studio`, `/creative/team`, `/creative/audit-log`. Evidence: `creative-ga-route-smoke.test.ts` passed on 2026-06-18.
- [x] Run desktop UX pass for every GA route. Evidence: `node_modules/.bin/playwright test --config apps/app-shell-app/platform-ops/scripts/testing/playwright.creative-ga-ux.config.ts` passed on 2026-06-18 and captured desktop screenshots for all 15 GA routes in `.agents/apps/Creativescrolls/artifacts/creative-ga-route-ux-2026-06-18/`.
- [x] Run mobile UX pass for every GA route. Evidence: `node_modules/.bin/playwright test --config apps/app-shell-app/platform-ops/scripts/testing/playwright.creative-ga-ux.config.ts` passed on 2026-06-18 and captured mobile screenshots for all 15 GA routes in `.agents/apps/Creativescrolls/artifacts/creative-ga-route-ux-2026-06-18/`.
- [~] Verify text, controls, tables, cards, builders, previews, and side panels do not overflow or overlap. The 2026-06-18 browser proof asserts no document-level horizontal overflow on all GA routes; manual overlap/interaction review is still required for complex controls, tables, dialogs, builders, previews, and side panels.
- [~] Verify dialogs are keyboard-usable. Source guard passed in `builder-accessibility.smoke.test.ts`; browser page-by-page proof is still missing.
- [~] Verify menus and command palette are keyboard-usable. Source guard passed in `builder-accessibility.smoke.test.ts`; browser page-by-page proof is still missing.
- [~] Verify tabs, drawers, sheets, and builder panels are keyboard-usable. Source guard passed in `builder-accessibility.smoke.test.ts` and `creative-accessibility-labels.smoke.test.ts`; browser page-by-page proof is still missing.
- [~] Verify primary actions, filters, search, close buttons, and destructive actions remain screen-reader labeled. Source guard passed in `creative-accessibility-labels.smoke.test.ts`; browser page-by-page proof is still missing.
- [x] Capture route-by-route screenshots or browser artifacts for desktop and mobile. Evidence: 30 PNG screenshots in `.agents/apps/Creativescrolls/artifacts/creative-ga-route-ux-2026-06-18/`.

Close evidence required:

- [x] Route list tested. Evidence: 15 GA routes from `creativeReadyRoutes` covered in desktop and mobile projects.
- [x] Desktop and mobile proof artifacts. Evidence: `.agents/apps/Creativescrolls/artifacts/creative-ga-route-ux-2026-06-18/`.
- [x] Any defects filed or fixed with path references. Fixed during browser proof: `apps/creative-app/src/app/pages/PixelSetupPage.tsx` no longer crashes when `topUtms` is absent, and `apps/app-shell-app/platform-ops/scripts/e2e/creative-ga-route-ux.spec.ts` now supplies valid pixel-performance mock data and asserts the current builder marker.

## 5. Real Browser Builder And Publish Flows

- [ ] Create a new landing-page project in a real browser.
- [~] Edit page content and save. Source workflow proof passed in `creative-ga-happy-path-workflows.test.ts`; real browser proof is still missing.
- [~] Reload and confirm saved content reopens. Source project storage and persistence guards exist; real browser reload proof is still missing.
- [~] Attach an asset and confirm it appears in draft/preview. Source asset reference proof passed in `landing-page-asset-references.smoke.test.ts`; real browser proof is still missing.
- [x] Verify referenced asset delete constraints. Source guard passed in `asset-library-states.smoke.test.ts`: referenced builder assets cannot be deleted and referenced runtime assets are skipped by archive workflows.
- [~] Add a custom domain. Source and mocked-browser coverage exists in parent checklist evidence; real staging custom-hostname proof is still missing.
- [~] Verify domain status. Source and mocked-browser coverage exists in parent checklist evidence; real Cloudflare status proof is still missing.
- [~] Publish. Source workflow proof passed in `creative-ga-happy-path-workflows.test.ts`; real browser custom-hostname publish proof is still missing.
- [ ] Open the live custom hostname.
- [~] Republish after a content change. Source publish/dropdown guards passed in `publish-dropdown.smoke.test.ts`; real browser custom-hostname proof is still missing.
- [ ] Unpublish.
- [ ] Confirm fallback after unpublish.
- [~] Confirm no private `/backend/assets/{id}/download` URLs leak into public HTML. Local public-renderer proof exists in the parent completion checklist and source asset manifest proof passed on 2026-06-18; live hostname HTML proof is still missing.

Close evidence required:

- [ ] Passing Playwright or equivalent browser run.
- [ ] Live custom-hostname URL tested.
- [ ] Browser proof for create, edit, save, reload, publish, live open, unpublish, and fallback.

## 6. Production Database, Environment, And Backend Health

- [~] Source artifacts exist for Creative schema, production env templates, environment registry, and backend endpoint contracts. No production database, secrets, or authenticated production backend probes were available in this checkout.
- [ ] Provision production Postgres.
- [ ] Apply platform base schema migrations.
- [~] Apply Creative schema pack. Schema source exists at `apps/creative-app/db/postgres-schema`; production migration output is still missing.
- [ ] Apply order and billing schema migrations.
- [ ] Seed only approved production starter data.
- [~] Configure production environment variables. Production templates exist in `env/production`; real values and secret-store proof are still missing.
- [~] Validate environment contract and startup guardrails. Source guardrails are documented in `.agents/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md`; production validation output is still missing.
- [ ] Configure production DNS, TLS, Cloudflare, Caddy, payment secrets, webhook secrets, CSRF secret, and session secrets.
- [ ] Verify `/backend/creative/status` returns healthy for a paid user.
- [ ] Verify `/backend/creative` returns real organization-scoped data.
- [ ] Verify `/backend/creative/overview` returns real organization-scoped summary.
- [ ] Verify production checkout unlocks Creative access only after paid status is confirmed.
- [ ] Verify production billing overview shows the purchased plan and invoices.

Close evidence required:

- [ ] Migration/schema command output.
- [ ] Redacted production env validation output.
- [ ] Authenticated backend probes for paid-user Creative status, data, overview, checkout unlock, and billing overview.

## 7. Final Walkthroughs

- [ ] Complete authenticated admin walkthrough of all GA routes.
- [ ] Complete paid non-admin walkthrough of all GA routes.
- [ ] Complete unpaid-user walkthrough and confirm expected blocks.
- [ ] Complete tenant-isolation walkthrough with at least two organizations.
- [ ] Complete public published-page walkthrough from a custom hostname.
- [ ] Complete support/admin walkthrough for common failure states.
- [~] Verify support can identify and repair billing state issues. Source repair path exists in `OrganizationBillingServiceTest.kt`, but focused Gradle proof did not complete and production support walkthrough is still missing.
- [~] Verify support can identify and repair Creative record state issues. Source contract proof passed in `creative-api-contract.test.ts`; production support walkthrough is still missing.

Close evidence required:

- [ ] Walkthrough notes with account role, organization, route, and result.
- [ ] Public-hostname proof.
- [ ] Support repair proof with non-sensitive identifiers.

## Done Means

- [ ] Creative has a selected production URL, API URL, launch audience, checkout provider, and billing model.
- [ ] Production database, environment, DNS, TLS, secrets, auth, billing, and Creative backend health are proven.
- [ ] A real browser proves create, edit, save, reopen, asset attach, publish, live open, republish, unpublish, and fallback.
- [ ] A custom hostname serves the published Creative builder payload over HTTPS.
- [ ] Published assets load publicly without leaking private tenant data.
- [ ] GA routes pass desktop, mobile, and keyboard walkthroughs.
- [ ] Admin, paid, unpaid, tenant-isolation, public-hostname, and support/admin walkthroughs are complete.
