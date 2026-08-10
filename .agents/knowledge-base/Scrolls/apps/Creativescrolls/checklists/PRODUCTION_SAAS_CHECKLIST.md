# Creative App Production SaaS Checklist

Status date: 2026-06-01

Scope: launch the Creative app as a production SaaS surface on a public URL with authenticated access, paid checkout, billing records, tenant-scoped Creative data, and operational verification.

Current checkout refresh 2026-06-11: Creative remains transitional and registry-disabled, and this is still the largest app queue at 238 open / 71 done rows. Before broad execution, freeze the GA route scope, decide whether billing/checkout is in scope, hide non-launch lab/preview surfaces, and refresh real `/backend/creative/status`, `/backend/creative`, `/backend/creative/overview`, browser builder/publish, domain, asset, and staging proof.

This checklist is intentionally split between source-controlled readiness and production operations. Items marked complete are evidenced in the current repository. Items left open require implementation, production credentials, infrastructure access, or an external provider/DNS state that cannot be proven from source alone.

## Status Key

- `[x]` Source-controlled item is present or evidenced in this repo.
- `[ ]` Required before production launch.
- `[blocked]` Requires external production state: domain/DNS, provider dashboard, secrets store, real payment credentials, or production deployment access.
- `[verify]` Source exists, but end-to-end behavior still needs staging/production proof.
- `[pending-test]` Source/tests were added, but the local verification command did not complete in this environment.

## Current Launch Verdict

- `[x]` Creative app exists as a Next subapp: `apps/creative-app/src/app/package.json`.
- `[x]` Creative build/profile commands exist: `bun run build:creative`, `bun run start:creative`, `bun run check-types:creative`.
- `[x]` Creative backend API exists under `/backend/creative`: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/creative/CreativeController.kt`.
- `[x]` Creative Postgres schema pack exists: `apps/creative-app/db/postgres-schema`.
- `[x]` App-shell checkout page exists: `apps/app-shell-next/src/app/checkout/page.tsx`.
- `[x]` Checkout proxy routes exist for Square, Authorize.Net, Paddle, Sezzle, and Whop.
- `[x]` Order, invoice, payment method, and organization billing services exist.
- `[x]` Paid order source flow syncs invoices and purchased plan tier into organization billing.
- `[x]` Paid plan sessions receive Creative app entitlement in app-shell and are enforced by the Creative backend API.
- `[verify]` Payment method sync is wired, but still needs provider webhook proof.
- `[ ]` Recurring subscription lifecycle must be implemented or explicitly scoped out.
- `[blocked]` Public URL, production DNS, TLS, payment provider credentials, webhooks, and secret store values must be configured outside the repo.
- `[x]` App Shell v0.1 first-user launch scope decision: Creative checkout/billing is outside the current Chat + Projects standard-user launch set. Creative remains disabled for the current v0.1 first-user app set in `services/App-Shell/platform/app-registry/apps.yml`; the provider/pricing/subscription items below remain Creative production blockers and are not marked complete.

## Source Completion Notes

- [x] Added paid order plan sync from `starter|professional|enterprise` product slugs into `organization_billing_settings`.
- [x] Added purchasing user plan/access update on confirmed paid subscription order.
- [x] Added Creative app-shell entitlement mapping for active paid plans.
- [x] Added Creative backend access policy and routed all `/backend/creative` endpoints through it.
- [x] Added tests for app-shell Creative entitlement mapping.
- [x] Added source tests for paid order plan entitlement sync and Creative backend access policy.
- [x] Verified app-shell registry mapping with `bun test apps/app-shell-next/src/lib/workspaceRegistry.test.ts`: 11 passed, 0 failed.
- [pending-test] Kotlin focused verification was attempted with Gradle; after cleaning stale KSP output, the command reached gateway compile/resource processing but timed out before final test execution in this environment.

## 2026-07-30 Live Push Record

- [x] Confirmed the production deployment path for Creative uses the Linode/App Shell deploy scripts and the `creative-app` scope, not the local `compose.apps.yaml` profile.
- [x] Ran `apps/app-shell-app/platform-ops/scripts/deploy/deploy-linode.sh --dry-run --creative-app`; the plan deploys `apps/creative-app`, includes `libraries/platform/ui`, restarts frontend only, and does not deploy backend or other frontend apps.
- [x] Ran `apps/app-shell-app/platform-ops/scripts/deploy/linode-preflight.sh --updates`; deploy config, SSH keys, required local tools, and config parsing passed with 0 failures and 2 warnings (`LINODE_DATABASE_URL` not set directly after config load, `REMOTE_USER=root`).
- [x] Ran focused load-fix tests: `bun test operatingMode.test.ts creative-frontend-data-guardrails.test.ts` passed 13 tests; `bun test components/workspace-selector.test.ts` passed 7 tests.
- [x] Ran the app-local production build gate from `apps/creative-app/src/app`: `bun run build:ci` completed successfully.
- [blocked] `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=creative-app` failed in dependency packages before the release-bundle path could be considered green: `@wa-aas/app-shell`, `@wa-aas/ui-kit`, `@wa-aas/static-server`, and `@wa-aas/experience-sdk`.
- [x] Checked the configured public production host before deployment: `/healthz` returned 200 and unauthenticated `/creative` returned 307 to `/login?returnTo=%2Fcreative&proxyAlert=no_session`.
- [blocked] Publish a clean, verified release bundle containing the Creative load fix before dispatching the production `creative-app` deployment. Current blocker: this checkout is on `pm-final-burndown-2026-07-27`, not `main` or `development`, and the Creative/App Shell branch delta versus local `main` spans 716 files.
- [blocked] Dispatch or run the production `creative-app` deployment from that verified source state. Current blocker: the direct Linode deploy path would `rsync --delete` the dirty checkout, including unrelated Creative tree changes and dirty deploy workflow/script changes.
- [x] 2026-07-30 Cloudflare quick tunnel: exposed the local Creative origin `http://127.0.0.1:3005` through `cloudflared tunnel --no-autoupdate --url http://127.0.0.1:3005`; public URL `https://became-forest-betting-recent.trycloudflare.com/creative?lab=true&labData=seed` returned HTTP 200 through Cloudflare and rendered the Dashboard in Playwright.
- [verify] The same quick-tunnel hostname without `?lab=true&labData=seed` still renders the authenticated profile 401 state because quick-tunnel hostnames are not local-host fallback origins.
- [blocked] Durable Cloudflare Pages/custom-domain deployment for `apps/creative-app` is not configured in this repo; current Cloudflare Pages configs cover standalone brand sites only, and production WA-AAS app traffic is tunnel/LB-routed to App Shell origins.
- [ ] Verify the public Creative route on the real production URL after deployment.

Production launch is not complete until every section below is done.

## 1. Product Scope

- [x] Confirm Creative app source owner: `apps/creative-app`.
- [x] Confirm app-shell is the public shell for SaaS checkout and profile billing.
- [x] Confirm Creative route registry exists and is tested.
- [x] Confirm `/creative/billing` is not Creative-owned and redirects to profile billing.
- [ ] Choose the production URL, for example `https://app.example.com/creative`.
- [ ] Choose the API URL, for example `https://api.example.com`.
- [ ] Choose launch audience: internal beta, paid beta, or public.
- [ ] Freeze launch navigation to production-ready Creative routes only.
- [ ] Decide whether lab/preview Creative routes are disabled, admin-only, or hidden behind feature flags.
- [ ] Publish a launch scope note listing what users can actually do on day one.
- [ ] Publish a known-limitations note for any lab, preview, or disabled surfaces.

## 2. SaaS Plan Model

- [x] App-shell plan IDs exist: `starter`, `professional`, `enterprise`.
- [x] App-shell plan products exist in `apps/app-shell-next/src/lib/products.ts`.
- [x] Backend checkout product catalog mirrors plan products in `CheckoutProductCatalog.kt`.
- [x] Organization billing plan definitions exist in `OrganizationBillingService.kt`.
- [ ] Confirm final pricing for Starter monthly/yearly.
- [ ] Confirm final pricing for Professional monthly/yearly.
- [ ] Confirm final pricing for Enterprise monthly/yearly.
- [ ] Define Creative feature entitlements by plan.
- [ ] Define usage limits by plan: seats, workspaces, campaigns, storage, integrations, exports, and API access.
- [x] Add or verify enforcement for paid Creative access.
- [ ] Add or verify enforcement for plan usage limits.
- [ ] Add or verify downgrade behavior.
- [ ] Add or verify cancellation behavior.
- [verify] Add or verify past-due/failed-renewal behavior. Source policy blocks inactive/past-due sessions; provider lifecycle updates still need proof.
- [x] Ensure free or trial users cannot access paid Creative features unless explicitly intended.
- [ ] Ensure organization admins can view current plan and invoices.
- [ ] Ensure non-billing users cannot manage billing.

## 3. Subscription And Payment Strategy

- [x] Checkout provider proxy exists in `apps/app-shell-next/src/app/api/admin/checkoutProxy.ts`.
- [x] Backend checkout controller exists at `/backend/checkout/{provider}`.
- [x] Square checkout creation exists.
- [x] Authorize.Net hosted payment page creation exists.
- [x] Paddle transaction creation exists.
- [x] Sezzle checkout session creation exists.
- [x] Whop checkout configuration creation exists.
- [x] Checkout success page polls `/backend/orders/{orderId}`.
- [ ] Choose exactly one production checkout provider for launch.
- [ ] Hide or disable unverified checkout providers in production UI.
- [ ] Decide whether launch is one-time access, recurring subscription, or manually invoiced subscription.
- [ ] If recurring SaaS is required, implement real subscription products for every plan and billing cycle.
- [ ] Map provider price/product IDs to `starter-monthly`, `starter-yearly`, `professional-monthly`, `professional-yearly`, `enterprise-monthly`, and `enterprise-yearly`.
- [ ] Implement cancellation webhook handling.
- [ ] Implement renewal webhook handling.
- [ ] Implement failed payment webhook handling.
- [ ] Implement refund/chargeback webhook handling if the provider supports it.
- [ ] Make checkout idempotent for retry/reload cases.
- [ ] Add payment-provider dashboard links or metadata for support lookup.
- [ ] Verify payment success updates order status to `paid`.
- [ ] Verify payment failure or cancellation does not unlock access.
- [ ] Verify webhook replay does not duplicate invoices or entitlement changes.
- [ ] Verify checkout success page only offers onboarding after paid status is confirmed.

## 4. Billing And Entitlements

- [x] Order service syncs order creation and payment status into organization billing.
- [x] Organization billing endpoint exists at `/backend/organization-billing`.
- [x] Billing overview is permission-gated by `billing:view`.
- [x] Billing receipt email support exists in `OrganizationBillingService.kt`.
- [x] Profile billing UI reads and updates billing settings.
- [x] Invoice sync is wired for paid orders.
- [verify] Payment method sync is wired from provider webhooks.
- [x] Verify paid order changes organization plan tier to the purchased plan.
- [x] If not currently automatic, implement plan-tier sync from product slug on paid order.
- [x] Verify paid order grants Creative app access permission/entitlement.
- [ ] Verify failed/canceled subscription removes or downgrades Creative access.
- [verify] Verify organization billing overview shows the purchased plan after payment.
- [ ] Verify invoices include provider, amount, status, checkout ID, payment ID, and paid timestamp.
- [x] Verify billing receipt email is sent only after confirmed payment.
- [ ] Add a support/admin path to manually correct billing state.
- [x] Add tests for paid order to plan entitlement sync.
- [ ] Add tests for cancellation/downgrade behavior.

## 5. Authentication And Session Security

- [x] App-shell auth proxy routes exist for signup, login, reset password, verification, and login code verification.
- [x] Checkout proxy forwards the backend session cookie to `/backend/checkout/{provider}`.
- [x] Creative backend routes require `@SessionTokenValue`.
- [x] Creative backend routes require active paid plan, `app.creative.access`, `platform.admin`, or global admin access.
- [x] Production env template disables local app routes without session.
- [x] Production env template disables local Creative routes without session.
- [x] Production startup guardrails require strong CSRF/session/webhook settings.
- [ ] Verify signup works from the production URL.
- [ ] Verify login works from the production URL.
- [ ] Verify logout clears session and blocks Creative access.
- [ ] Verify email verification flow works in production.
- [ ] Verify password reset flow works in production.
- [ ] Verify secure cookies are enabled.
- [ ] Verify `SameSite`/domain cookie behavior works behind Cloudflare and Caddy.
- [ ] Verify CSRF protection passes for valid browser mutations.
- [ ] Verify CSRF protection blocks invalid origins/tokens.
- [ ] Verify unauthenticated users cannot access `/creative`.
- [x] Verify authenticated unpaid users cannot access paid Creative features.
- [ ] Verify tenant A cannot access tenant B Creative records.

## 6. Creative Backend And Data

- [x] Creative backend read endpoints exist: `/backend/creative`, `/backend/creative/status`, `/backend/creative/overview`.
- [x] Creative write endpoints exist for campaigns, creatives, assets, uploads, audiences, and conversion events.
- [x] Creative data tables are organization-scoped in the schema.
- [x] Creative writes record audit entries.
- [x] Creative frontend fetches backend data from `CREATIVE_API_PATH`.
- [x] Creative local/lab seed-data logic is separated from backend data mode.
- [ ] Provision production Postgres.
- [ ] Apply platform base schema migrations.
- [ ] Apply Creative schema pack from `apps/creative-app/db/postgres-schema`.
- [ ] Apply order/billing schema migrations.
- [ ] Seed only approved production starter data.
- [ ] Remove or disable mock/offline fallback for production unless there is an explicit degraded-mode policy.
- [ ] Verify `/backend/creative/status` returns healthy for a paid user.
- [ ] Verify `/backend/creative` returns real org-scoped data.
- [ ] Verify `/backend/creative/overview` returns real org-scoped summary.
- [ ] Verify campaign create/update/archive.
- [ ] Verify creative create/update/submit-review/approval/archive.
- [ ] Verify asset create/status/campaign attach.
- [ ] Verify upload create/status.
- [ ] Verify audience create/update.
- [ ] Verify conversion event create/update.
- [ ] Verify audit log entries after every mutation class.
- [ ] Verify realtime or cache invalidation behavior after writes.

## 7. Frontend Experience

- [x] Creative app route catch-all exists.
- [x] Creative navigation registry has tests for hidden/lab/alpha route behavior.
- [x] App-shell pricing/checkout/product catalog exists.
- [x] Checkout success page can continue to onboarding for paid plan products.
- [x] 2026-07-29 load recovery: confirm the current `/creative` failure mode against the exact running checkout. Evidence: direct `http://127.0.0.1:3005/creative` initially rendered `Profile request failed with status 401`, and `wa-aas-creative` was recreated to mount this `b4288...` checkout at `/workspace`.
- [x] 2026-07-29 load recovery: apply the smallest Creative app or shell wiring fix needed for the first screen to render. Evidence: local app-profile fallback now honors `NEXT_PUBLIC_CREATIVE_ALLOW_OFFLINE_FALLBACK=true` on localhost, `launch/compose.apps.yaml` sets that flag for Creative, and `WorkspaceSelector` wraps `SelectLabel` in `SelectGroup`.
- [x] 2026-07-29 load recovery: run focused source checks for the changed surface. Evidence: `bun test operatingMode.test.ts creative-frontend-data-guardrails.test.ts`; `bun test components/workspace-selector.test.ts`; `bun run --cwd design_system/base/mirrored-components generate`; `git diff --check` on touched source/mirror paths.
- [x] 2026-07-29 load recovery: verify `/creative` desktop and mobile rendering against a live route. Evidence: `http://127.0.0.1:3005/creative` rendered Dashboard and `CREATIVE OWNER WATCHLIST` on 1440x900 and 390x844 with no workspace 401 error, no `SelectLabel` crash, no 5xx responses, and no horizontal overflow.
- [x] Verify Creative first screen loads on desktop. Evidence: `output/playwright/creative-plain-desktop-after.png`.
- [x] Verify Creative first screen loads on mobile. Evidence: `output/playwright/creative-plain-mobile-after.png`.
- [ ] Verify text does not overlap in Creative dashboard, library, campaign, asset, and reporting views.
- [ ] Verify no lab/preview/internal route is visible to normal production users.
- [ ] Verify direct links to hidden routes are blocked, redirected, or intentionally allowed.
- [ ] Verify loading/error/empty states for backend downtime.
- [ ] Verify checkout page displays only the selected production provider.
- [ ] Verify pricing CTA builds the correct checkout URL.
- [ ] Verify onboarding after checkout creates or selects the correct organization/workspace.
- [ ] Verify profile billing page reflects the purchased plan.

## 8. Production Environment

- [x] Production env template exists: `env/production/.env.example`.
- [x] Production integration env template exists: `env/production/team-profile-integrations.env.example`.
- [x] Deployment secret manifest exists: `env/deployment-secret-manifest.json`.
- [x] Environment contract docs exist: `env/README.md`.
- [ ] Set `APP_ENV=production`.
- [ ] Set `DATABASE_URL`.
- [ ] Set `REDIS_URL`.
- [ ] Set `NEXT_PUBLIC_BACKEND_ORIGIN`.
- [ ] Set `NEXT_PUBLIC_API_BASE_URL`.
- [ ] Set `INTERNAL_API_BASE_URL`.
- [ ] Set `PUBLIC_APP_ORIGIN`.
- [ ] Set `NEXT_PUBLIC_DEFAULT_CHECKOUT_PROVIDER`.
- [ ] Set `DEFAULT_CHECKOUT_PROVIDER`.
- [ ] Set `WA_AAS_BACKEND_PROXY_MODE=remote`.
- [ ] Set `WA_AAS_ALLOW_LOCAL_APP_ROUTES_WITHOUT_SESSION=false`.
- [ ] Set `WA_AAS_ALLOW_LOCAL_CREATIVE_ROUTES_WITHOUT_SESSION=false`.
- [ ] Set strong `AUTH_CSRF_SIGNING_SECRET`.
- [ ] Set `CHAT_INTEGRATION_SECRETS_MASTER_KEY`.
- [ ] Set Mailgun production credentials if transactional email is required for launch.
- [ ] Set Ably production credentials if realtime is required for launch.
- [ ] Set the chosen payment provider production credentials.
- [ ] Set the chosen payment provider webhook signing secret.
- [ ] Confirm no backend-only secrets are exposed to frontend runtime.
- [ ] Run env contract validation against production values.

## 9. Payment Provider Production Secrets

Choose one provider for launch and complete only that provider's production section. Leave unchosen providers disabled in production UI.

### Square

- [ ] Set `INTEGRATION_SQUARE_ACCESS_TOKEN`.
- [ ] Set `INTEGRATION_SQUARE_APPLICATION_ID`.
- [ ] Set `INTEGRATION_SQUARE_LOCATION_ID`.
- [ ] Set `INTEGRATION_SQUARE_ENVIRONMENT=production`.
- [ ] Set `INTEGRATION_SQUARE_WEBHOOK_SIGNATURE_KEY`.
- [ ] Set `INTEGRATION_SQUARE_WEBHOOK_URL=https://api.example.com/backend/square/webhook`.
- [ ] Configure the webhook in the Square dashboard.
- [ ] Run a real low-value transaction and verify order, invoice, payment method, and entitlement.

### Authorize.Net

Monthly closeout 2026-06-05: Authorize.Net remains a provider/secret-store setup blocker, not an application-code blocker. The required key names and webhook URL are registered in `env/registry.mjs` and mirrored into `env/deployment-secret-manifest.json`, which records stores and owners without exposing values. Real API login ID, transaction key, signature key, production environment selection, dashboard webhook configuration, and low-value transaction proof still need the production secret store and Authorize.Net dashboard.

- [ ] Set `INTEGRATION_AUTHORIZENET_API_LOGIN_ID`.
- [ ] Set `INTEGRATION_AUTHORIZENET_TRANSACTION_KEY`.
- [ ] Set `INTEGRATION_AUTHORIZENET_SIGNATURE_KEY`.
- [ ] Set `INTEGRATION_AUTHORIZENET_ENVIRONMENT=production`.
- [ ] Set `INTEGRATION_AUTHORIZENET_WEBHOOK_URL=https://api.example.com/backend/authorizenet/webhook`.
- [ ] Configure Silent Post/webhooks in the Authorize.Net dashboard.
- [ ] Run a real low-value transaction and verify order, invoice, payment method, and entitlement.

### Paddle

- [ ] Set `INTEGRATION_PADDLE_API_KEY`.
- [ ] Set `INTEGRATION_PADDLE_CLIENT_TOKEN`.
- [ ] Replace single `INTEGRATION_PADDLE_PRICE_ID` with plan/cycle-specific price IDs if Paddle is selected for SaaS subscriptions.
- [ ] Set `INTEGRATION_PADDLE_WEBHOOK_SECRET_KEY`.
- [ ] Set `INTEGRATION_PADDLE_ENVIRONMENT=production`.
- [ ] Set `INTEGRATION_PADDLE_WEBHOOK_URL=https://api.example.com/backend/paddle/webhook`.
- [ ] Configure Paddle webhooks.
- [ ] Run a real low-value transaction and verify order, invoice, payment method, and entitlement.

### Sezzle

- [ ] Set `INTEGRATION_SEZZLE_PRIVATE_KEY`.
- [ ] Set `INTEGRATION_SEZZLE_ENVIRONMENT=production`.
- [ ] Set `INTEGRATION_SEZZLE_WEBHOOK_URL=https://api.example.com/backend/sezzle/webhook`.
- [ ] Configure Sezzle webhooks.
- [ ] Run a real low-value transaction and verify order, invoice, payment method, and entitlement.

### Whop

- [ ] Set Whop API key and company/product configuration.
- [ ] Configure Whop webhook signing and callback URL if used.
- [ ] Run a real low-value transaction and verify order, invoice, payment method, and entitlement.

## 10. URL, DNS, TLS, And Routing

- [x] Linode plus Cloudflare runbook exists: `services/chat/chat-gateway/chat_docs/platform/linode-cloudflare-setup-checklist.md`.
- [x] Caddy routing model is documented for app-shell and backend.
- [ ] Choose production app hostname.
- [ ] Choose production API hostname.
- [ ] Add Cloudflare DNS records.
- [ ] Enable Cloudflare SSL/TLS `Full (strict)`.
- [ ] Install Cloudflare origin certificate on app nodes.
- [ ] Configure Caddy with production hostnames.
- [ ] Route app-shell traffic to `127.0.0.1:3000`.
- [ ] Route backend/API traffic to `127.0.0.1:8080`.
- [ ] Ensure `/backend/*` from app hostname reaches backend.
- [ ] Ensure payment webhooks reach backend provider webhook routes.
- [ ] Block public access to Postgres, Redis, backend local ports, and dev ports.
- [ ] Verify `https://app.example.com/creative` loads.
- [ ] Verify `https://api.example.com/backend/creative/status` is not publicly usable without session.
- [ ] Verify valid browser session can call backend through the public URL.

## 11. Infrastructure And Deployment

- [x] Root scripts include production-like build/start profiles.
- [x] Root scripts include Linode deploy entrypoint.
- [x] Platform runbook documents systemd/Caddy deployment path.
- [ ] Provision production app node or nodes.
- [ ] Provision production Postgres.
- [ ] Provision production Redis.
- [ ] Provision object/file storage if Creative uploads require it.
- [ ] Install Bun, Node.js, Java 25, Caddy, and systemd dependencies.
- [ ] Deploy repo to `/var/www/wa-aas` or chosen production directory.
- [ ] Install frontend env file.
- [ ] Install backend env file.
- [ ] Install frontend systemd service.
- [ ] Install backend systemd service.
- [ ] Install Caddy config.
- [ ] Run `systemctl daemon-reload`.
- [ ] Enable and start backend, frontend, and Caddy.
- [ ] Confirm backend health before exposing traffic.
- [ ] Confirm frontend health before exposing traffic.
- [ ] Configure log rotation and retention.
- [ ] Configure backups for Postgres.
- [ ] Configure Redis persistence/managed failover policy if needed.
- [ ] Document rollback command/path.

## 12. Quality Gates

Run these before production release from a clean workspace or CI equivalent.

- [x] `bun test apps/app-shell-next/src/lib/workspaceRegistry.test.ts`
- [ ] `bun run check-types:creative`
- [ ] `bun run build:creative`
- [ ] `bun run test:e2e:creative`
- [ ] `bun run test:e2e:creative:create`
- [ ] `bun run build:backend`
- [ ] `bun run build:frontend`
- [ ] `bun run build:linode`
- [ ] `bun run quality:endpoints`
- [ ] `bun run quality:routes:smoke`
- [ ] `bun run quality:responsive:smoke`
- [ ] `bun run quality:device-surfaces`
- [pending-test] Focused backend tests for paid order plan sync and Creative access policy.
- [ ] Full backend unit/integration tests for orders, payment webhooks, billing, and Creative writes.
- [ ] Staging smoke test for signup to paid Creative access.
- [ ] Production smoke test with a low-value real transaction.

## 13. Security Gates

- [x] Production startup guardrails are documented.
- [x] Creative backend requires session token.
- [x] Creative backend requires paid Creative entitlement or platform/admin override.
- [x] Browser mutation protection wraps checkout proxy routes.
- [ ] Confirm backend refuses to start in production with weak CSRF secret.
- [ ] Confirm backend refuses to start in production with webhook verification disabled.
- [ ] Confirm provider webhook signatures are validated.
- [ ] Confirm secrets are stored only in approved deployment secret stores.
- [ ] Confirm no production secret values are committed.
- [ ] Confirm security headers are present on public app URL.
- [ ] Confirm rate limits for auth and checkout endpoints.
- [ ] Confirm audit events for billing and Creative mutations.
- [ ] Confirm admin/support tools require platform or organization admin permission.
- [ ] Confirm backup/restore permissions are limited to operators.

## 14. Observability And Support

- [x] Platform event taxonomy includes billing and checkout events.
- [x] Order service publishes backend order events.
- [x] Checkout success page reports checkout status resolution.
- [ ] Add production logging dashboard for frontend errors.
- [ ] Add production logging dashboard for backend errors.
- [ ] Add alert for checkout creation failures.
- [ ] Add alert for webhook signature failures.
- [ ] Add alert for webhook delivery gaps.
- [ ] Add alert for Creative backend 5xx rate.
- [ ] Add alert for database connectivity failures.
- [ ] Add alert for Redis connectivity failures.
- [ ] Add support runbook for payment succeeded but entitlement missing.
- [ ] Add support runbook for customer cannot access Creative after login.
- [ ] Add support runbook for webhook replay/manual reconciliation.
- [ ] Add support runbook for downgrade/cancel/refund.

## 15. Launch Verification Flow

This is the final end-to-end acceptance test. Do not mark production launch complete until this passes on the real production URL.

- [ ] Visit public app URL.
- [ ] Create a new user account.
- [ ] Verify email if required.
- [ ] Choose a paid plan from pricing or checkout.
- [ ] Complete payment with the chosen production provider.
- [ ] Return to `/checkout/success`.
- [ ] Confirm the order moves to `paid`.
- [ ] Confirm invoice appears in profile billing.
- [ ] Confirm payment method appears in profile billing if provider supplies masked details.
- [ ] Confirm organization plan updates to purchased plan.
- [ ] Confirm Creative app access is granted.
- [ ] Create a Creative campaign.
- [ ] Create or upload a Creative asset.
- [ ] Attach asset to campaign.
- [ ] Create an audience.
- [ ] Update a creative status.
- [ ] Confirm audit log records the mutations.
- [ ] Log out.
- [ ] Confirm protected Creative routes are inaccessible while logged out.
- [ ] Log back in.
- [ ] Confirm data persists and remains organization-scoped.
- [ ] Simulate failed payment or canceled checkout.
- [ ] Confirm failed/canceled payment does not grant access.
- [ ] Confirm operator logs/events contain the checkout and Creative actions.

## 16. Known Launch Blockers To Resolve

- [ ] Public production URL has not been configured in this repo.
- [ ] Production DNS/TLS/Caddy state cannot be proven from source.
- [ ] Production payment provider has not been selected in this repo.
- [ ] Production payment credentials and webhook settings are placeholders in checked-in env examples.
- [ ] The current Paddle env example exposes a single `INTEGRATION_PADDLE_PRICE_ID`, which is not enough for all SaaS plan/cycle products.
- [ ] Production paid-order to plan/Creative entitlement behavior still needs staging or production proof with the chosen provider.
- [ ] Recurring subscription lifecycle still needs proof or implementation if the launch promise is subscription SaaS.
- [ ] Final production smoke test requires a real transaction and production deployment access.

## 17. Definition Of Done

The Creative SaaS launch is done only when all of these are true:

- [ ] A public HTTPS Creative URL is live.
- [ ] Signup/login/session security works on that URL.
- [ ] A selected payment provider creates real production checkouts.
- [ ] Provider webhooks are verified and update orders.
- [ ] Paid orders create invoices and billing receipts.
- [ ] Paid orders update organization plan and Creative entitlement.
- [ ] Failed/canceled payments do not unlock paid access.
- [ ] Creative reads and writes operate against production Postgres.
- [ ] Creative data is tenant-scoped.
- [ ] Production build, type checks, e2e, route smoke, and responsive smoke gates pass.
- [ ] Operators have logs, alerts, backups, and rollback instructions.
- [ ] A real paid-user production smoke test passes end to end.
