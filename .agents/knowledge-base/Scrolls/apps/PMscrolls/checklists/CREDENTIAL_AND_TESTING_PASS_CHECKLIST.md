# Projects Credential And Testing Pass Checklist

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **0/59 (0%), 59 open.** State: **active**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Last reviewed: 2026-06-01

Use this checklist for the work that cannot be completed from the repository alone. It requires real staging or production credentials, a deployed URL, a live backend, a database, provider webhooks, and test accounts.

Implementation source of truth: complete `apps/project-management/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md` first. This credential/testing pass validates that App Shell owns auth, checkout, billing, onboarding, app access, and permission claims for Projects in a live environment.

## Credential Inventory

- [ ] Deployment target: `REMOTE_HOST`, `REMOTE_USER`, `REMOTE_ROOT`, `REMOTE_BUN_BIN`, and either `DEPLOY_PRIVATE_KEY_PATH` or `SSH_AUTH_SOCK`.
- [ ] Public URL: `PUBLIC_APP_HOST`, `PUBLIC_APP_ORIGIN`, `CADDY_EMAIL`, DNS records, HTTPS certificate path, and any Cloudflare SaaS/tunnel credentials in use.
- [ ] Frontend runtime: `APP_SHELL_BIND_HOST`, `APP_SHELL_PORT`, `INTERNAL_API_BASE_URL`, `LINODE_BACKEND_ORIGIN`, `NEXT_PUBLIC_API_BASE_URL`, `DEFAULT_CHECKOUT_PROVIDER`, and `NEXT_PUBLIC_DEFAULT_CHECKOUT_PROVIDER`.
- [ ] Projects production flags: leave `NEXT_PUBLIC_PROJECTS_USE_LAB_SEED_DATA` unset or false, leave `NEXT_PUBLIC_PROJECTS_ALLOW_OFFLINE_FALLBACK` unset or false, and set `NODE_ENV=production` through the production build/runtime path.
- [ ] Backend runtime: `MICRONAUT_ENVIRONMENTS=prod`, `BACKEND_BIND_HOST`, `BACKEND_PORT`, `PUBLIC_APP_ORIGIN`, `EMAIL_URL`, `SESSION_COOKIE_SECURE=true`, `AUTH_CSRF_SIGNING_SECRET`, `AUTH_LOGIN_CHALLENGE_SIGNING_SECRET`, `CHAT_INTEGRATION_SECRETS_MASTER_KEY`, and `CHAT_INTEGRATION_SECRETS_KEY_VERSION`.
- [ ] Database: production/staging Postgres host, port, database, user, password, SSL mode/params, backup credentials, restore access, and migration operator access.
- [ ] Redis/hot-data runtime: `REDIS_HOST`, `REDIS_PORT`, `REDIS_URL`, and `HOT_DATA_URL`.
- [ ] Email/invites: Mailgun or selected provider API key, domain, from address, webhook signing key, inbound owner user, inbound webhook URL, and deliverability/DNS records.
- [ ] Realtime: `ABLY_API_KEY` or selected realtime provider credentials, plus backend token endpoint access.
- [ ] App Shell payment provider: selected provider, sandbox credentials, live credentials, product/price IDs, webhook secret/signature key, checkout success URL, checkout cancel URL, and customer portal URL.
- [ ] Analytics and conversion tracking: `NEXT_PUBLIC_TRACKING_ENABLED`, GA/Ads/Meta/LinkedIn/TikTok/Reddit/X/Snap/Pinterest/Microsoft IDs as applicable.
- [ ] Error monitoring and logging: provider DSN/API key, log sink credentials, alert routing, and on-call destination.
- [ ] Admin/test accounts: owner, admin, editor, viewer, unpaid, expired trial, payment failed, invited user, and cross-tenant negative-test accounts.

## Staging Setup Pass

- [ ] Populate private deploy config from `apps/app-shell-next/platform-ops/scripts/deploy/deploy.local.example.sh`.
- [ ] Confirm `apps/app-shell-next/platform-ops/scripts/deploy/systemd/wa-aas-frontend.env.example` and `wa-aas-backend.env.example` map to deployed `/etc/wa-aas/*.env` values.
- [ ] Run deploy preflight against the target host and resolve every missing credential or invalid URL.
- [ ] Apply Projects migrations from the canonical Drizzle source and record migration output.
- [ ] Verify `project_management` schema objects exist in staging and the stale `public` enum path is not used.
- [ ] Seed or create two organizations and two workspaces with distinct users and Projects data.
- [ ] Create payment products/prices in provider sandbox and map them to the App Shell backend plan/entitlement model.
- [ ] Register sandbox webhook endpoint over HTTPS and confirm signature verification succeeds.
- [ ] Configure email DNS and send a test invite email to a monitored inbox.
- [ ] Configure realtime credentials and verify the Projects token/auth endpoint returns scoped access.

## Live Backend Smoke

- [ ] Visit the public staging URL over HTTPS and confirm `/projects/` redirects/authenticates correctly.
- [ ] `GET /backend/session/check` returns a real user, organization, and workspace for an authenticated browser session.
- [ ] `GET /backend/profile` returns a live profile and does not fall back to offline Projects profile data.
- [ ] `GET /backend/projects` returns HTTP 200 with `source: "postgres-projects"`.
- [ ] `GET /backend/projects/tasks` returns HTTP 200 with `source: "postgres-projects"`.
- [ ] `GET /backend/projects/state` returns a non-fallback source, current state version, and a non-null state payload.
- [ ] `GET /backend/team/overview` returns the current workspace team members and permission flags.
- [ ] Unauthenticated backend requests return 401 or redirect only through the expected shell auth path.
- [ ] Cross-workspace and cross-organization reads/writes return 403 or 404 and do not leak object existence.

## Payment And Entitlement Smoke

- [ ] Start checkout from the selected Projects-capable plan through App Shell and confirm the provider creates a sandbox checkout/session.
- [ ] Complete payment with a successful sandbox card/payment method.
- [ ] Confirm App Shell webhook receipt updates organization or workspace subscription state without manual DB edits.
- [ ] Confirm App Shell session/profile claims or backend entitlement checks allow Projects access after payment.
- [ ] Confirm invoice/payment references are persisted and visible through App Shell billing settings or the customer portal.
- [ ] Retry a duplicate webhook event and confirm idempotency.
- [ ] Deliver webhook events out of order where the provider supports replay and confirm final subscription state is correct.
- [ ] Simulate failed payment and confirm the app enters the intended grace, suspended, or read-only state.
- [ ] Simulate cancellation and confirm Projects access changes according to plan policy.
- [ ] Rotate sandbox webhook secret and confirm old signatures fail and new signatures pass.

## Onboarding Smoke

- [ ] New user signs up from the production/staging URL.
- [ ] Email verification link works and returns the user to the app.
- [ ] User creates or joins an organization and workspace.
- [ ] Projects permission `app.projects.access` is assigned only after the correct product/trial path.
- [ ] First visit to `/projects/` shows live workspace data and no lab/offline banner.
- [ ] User creates a project, creates a task, assigns a teammate, comments, schedules work, and logs time.
- [ ] User invites a teammate; teammate accepts invite and lands in the same workspace.
- [ ] Viewer/read-only user can read but cannot mutate projects, tasks, comments, schedule items, or time entries.
- [ ] Removed teammate loses access on next request/session refresh.
- [ ] Onboarding activation endpoint `/backend/profile/onboarding/activate` records first Projects actions.

## Command Gates

Run local/no-provider checks before staging deploy:

```bash
bun run --cwd apps/project-management-app/src/app lint
bun run --cwd apps/project-management-app/src/app check-types
bun run --cwd apps/project-management-app/src/app test
bun run --cwd apps/project-management-app/src/app build
bun run test:e2e:projects
```

Run live staging checks after credentials and deployment are ready:

```bash
PROJECTS_E2E_USE_MOCKS=0 bun run test:e2e:projects
bun run check:projects-launch-readiness -- \
  --base-url https://staging.example.com \
  --smoke-running \
  --e2e
```

Run provider-specific checks after the payment integration exists:

```bash
bun run test:e2e:projects:billing
bun run test:e2e:projects:onboarding
bun run check:billing-webhooks -- --base-url https://staging.example.com
```

## Production Promotion Gate

- [ ] Repeat the staging smoke against the production URL with live payment credentials.
- [ ] Confirm live provider products/prices are not sandbox objects.
- [ ] Confirm live webhook endpoint is registered separately from sandbox and uses the live secret.
- [ ] Confirm production logs redact secrets, card data, provider signatures, auth tokens, and PII where not needed.
- [ ] Confirm backup, restore, rollback, and webhook replay owners are assigned.
- [ ] Confirm Terms, Privacy, cancellation/refund policy, and support contact are linked from the paid signup flow.
- [ ] Capture final evidence: deploy SHA, migration SHA/output, launch readiness output, provider webhook test result, first paid checkout result, and rollback rehearsal result.
