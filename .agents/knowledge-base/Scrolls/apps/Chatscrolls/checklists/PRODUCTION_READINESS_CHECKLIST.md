# Chat App Production URL, Billing, Onboarding, and Offboarding Checklist

Goal: ship the chat app at a real production URL where a customer can sign up, pay, onboard, use chat, manage billing, and offboard cleanly.

Current checkout refresh 2026-06-11: registry enables Chat, but production readiness is not complete. This checklist has 17 open / 111 done rows; remaining work centers on real provider/channel credentials, billing/webhook replay, production URL/DNS smoke, and authenticated backend snapshot proof. Treat public checkout/front-end route evidence as stale until the missing `projects/wa-aas` versus `apps/customer-success/Active/wa-aas` front-end path decision is reconciled.

## Easiest-First Progress

- [x] Lock the target route ownership split in code: App Shell remains the protected workspace root, Chat runs at `/chat`, and Front End owns the public landing/auth/checkout/publishing routes.
- [x] Keep Chat settings pointed at App Shell-owned account, team, billing, privacy, and organization settings instead of duplicating those pages in Chat.
- [x] Add the first shared tooltip implementation in Chat settings links so the guidance pattern is established before adding a full onboarding tour.
- [x] Add a read-only Chat settings handoff for billing, onboarding, and offboarding while those workflows remain App Shell-owned.
- [x] Add a read-only Billing status card in Chat that consumes backend profile/session plan and access state when available and falls back to App Shell billing links.
- [x] Wire the Chat settings surface into visible Chat navigation so the billing, onboarding, and offboarding handoffs are reachable in production.
- [x] Add onboarding state read/display in Chat without blocking sends yet.
- [x] Keep the dedicated organization billing summary out of the Chat facade until Chat owns a real Billing page that needs invoice, payment method, or usage summaries.
- [x] Add entitlement checks around paid-channel sends after billing state exists.
- [x] Lock the production runtime contract in code: App Shell origin owns the customer URL, Chat runs at `/chat`, backend calls use `/chat/api/backend`, and authenticated probes use same-origin no-store fetches.
- [x] Keep root App Shell and Chat service workers from caching authenticated backend facade responses.
- [x] Default production channel visibility to bridge-backed Chat providers; WhatsApp and Messenger are allowed, while planned Meta channels such as Instagram/Facebook remain hidden until their backend facade routes are allowed.
- [x] Standardize Chat on a shared tooltip wrapper with one trigger/content API and shared styling defaults.
- [x] Add Chat workspace billing gates for unpaid, trial, past-due, canceled, suspended, offline, and usage-limit states with App Shell billing actions.
- [x] Define the Chat plan catalogue and metered limits using App Shell-aligned plan IDs and prices.
- [x] Lock Chat browser public env to a non-secret allowlist and test that secret-like values are not exposed through `NEXT_PUBLIC_*`.
- [x] Enforce the shared production auth-cookie contract through App Shell auth responses and the Chat backend facade: host cookies stay `Secure`, `HttpOnly` where appropriate, `SameSite=Lax`, `Path=/`, and domainless.
- [x] Add the Chat production health-check contract for `/chat/`, `/chat/api/backend/session/check`, `/chat/api/backend/chat-app`, and `/chat/api/backend/ably/token` using `no-store` same-origin requests.
- [x] Define the first-run Chat onboarding step contract in code with owners, handoff links, production-send requirements, and backend completion signals.
- [x] Define separate Chat offboarding flow contracts for subscription cancellation, user removal, workspace deactivation, data export, and data deletion.
- [x] Store dismissed Chat guidance tips per user and workspace, and migrate the assistant model nudge off a global browser flag.
- [x] Make the shared Chat tooltip wrapper keyboard-trigger friendly and screen-reader safe with `asChild`, an explicit `role="tooltip"`, and optional `ariaLabel` for rich content.
- [x] Lock App Shell subscription checkout to the selected production processor, Whop, so `/cart` and `/checkout` do not route WA-AAS plan purchases through competing providers.
- [x] Add an opt-in production Chat Playwright smoke that verifies `/chat/` unauthenticated redirect, sign-in, inbox load, and sandbox conversation send with configured live credentials.
- [x] Add shared Chat tooltip overflow coverage by constraining tooltip content to the smaller of the desktop cap or viewport width, enabling long-word wrapping, and testing the wrapper contract.
- [x] Define the normalized Chat tenant model for paid customers from backend session/profile data, including user, organization, workspace, team membership, canonical role, billing role, and active scope.
- [x] Confirm core Chat read, send, and resolve helpers deny missing capabilities and keep read-only, sender, and resolver access distinct.
- [x] Add tested Chat tenant role gates for owner, admin, manager, agent, billing admin, and read-only access decisions.
- [x] Tighten the Chat subscription cancellation contract to owner-only and add required effective-date, retention, and acknowledgement language.
- [x] Add production startup validation for Whop checkout and webhook secrets; test-mode payment fixtures remain open.
- [x] Add a resumable, workspace-scoped Chat onboarding progress contract for completed steps, skipped steps, current step, completed timestamp, and production-send readiness.
- [x] Wire App Shell onboarding to consume Chat resume step URLs like `/onboarding?step=connect-first-channel` without bypassing unmet essentials.
- [x] Add a Chat settings Billing page model and UI that shows plan, cycle, renewal, status, seats, usage limits, invoice estimate, App Shell billing actions, billing-admin gates, destructive confirmations, and empty/error/loading states.
- [x] Replace the dead `/backend/chat-app/sync` service path with a Postgres snapshot status/resync response so authorized managers no longer hit the disabled Airtable-sync exception.
- [x] Make missing Chat App Postgres snapshots fail clearly by default instead of returning a production-looking empty `not-yet-implemented` payload; local development must opt into `CHATAPP_EMPTY_MODEL_ENABLED=true`.
- [x] Defer Mailgun and LinkedIn outreach-specific launch checklists unless those providers are explicitly selected for the first-user Chat channel set. Current App Shell v0.1 scope remains Chat plus Projects, and Chat provider/channel proof remains a separate production gate below instead of a broad outreach launch dependency.

## 1. Production URL and Runtime

- [x] Choose the canonical production URL pattern for the chat app: App Shell origin plus `/chat`, for example `https://app.example.com/chat`.
- [ ] Add DNS records and confirm HTTPS certificate issuance.
- [x] Configure reverse proxy or platform routing so the chat app frontend and `/backend/*` API paths resolve correctly.
- [x] Set production environment variables for public app URL, backend base URL, websocket/realtime URL, and allowed origins.
- [x] Enforce secure cookies in production: `Secure`, `HttpOnly`, correct `SameSite`, correct cookie domain.
- [x] Confirm service worker/offline behavior does not cache authenticated backend responses.
- [x] Add production health checks for frontend page load, backend `/session/check`, chat data load, and realtime token issuance.
- [x] Add a production smoke test that opens the URL, verifies unauthenticated redirect, logs in, loads the inbox, and sends a test message in a non-customer sandbox workspace.
- [ ] Verify `/backend/chat-app` returns a non-empty Postgres-backed snapshot in Docker/staging with `CHATAPP_EMPTY_MODEL_ENABLED=false`.
  - [x] Audit the Chat catch-all route, current-user bootstrap, and shared query wrappers for seed/offline/non-live data paths.
  - [x] Make lab seed data explicit so plain `?lab=1` still uses backend data.
  - [x] Require an opted-in offline runtime before reauth-required routes can use saved-workspace fallback data.
  - [x] Reject non-live `offline-mock`, `lab-seed`, or `not-yet-implemented` snapshot sources when backend data is expected.
  - [x] Run focused Chat tests/checks and record any runtime proof gaps.
    - Evidence 2026-07-31: `bun test apps/chat-app/src/app/operatingMode.test.ts apps/chat-app/src/app/offline-continuity.test.ts apps/chat-app/src/features/offline-query.test.ts apps/chat-app/src/features/crm/shared/liveCrmData.test.ts apps/chat-app/chat_components/NexusTerminal.test.ts` passed 24 tests / 69 assertions; `bun run check-types` passed from `apps/chat-app/src/app`; `bun run lint` passed with four pre-existing optional-chain warnings in untouched voice/WebRTC files; `git diff --check` passed for the touched tracked files. `bun run check:repo-structure` was interrupted after hanging with no output, root `quality:boundaries` does not exist, and the direct full tracked boundary scan still fails on unrelated `sites/wa-aas/src/app/next.config.ts`.

## 2. Authentication, Tenancy, and Access Control

- [x] Confirm signup, login, email verification, logout, password reset, and session refresh all work on the production URL.
- [x] Define the tenant model for paid customers: user, organization, workspace, team, and role.
- [x] Ensure every chat, contact, integration credential, billing record, and webhook event is scoped to a workspace or organization.
- [x] Add role gates for owner, admin, manager, agent, billing admin, and read-only users.
- [x] Confirm chat send/resolve/read operations require the correct capabilities.
- [x] Add invite flow for adding users to a paid workspace.
- [x] Add seat removal and role downgrade flow.
- [x] Add audit events for signup, login, invite accepted, role changed, integration connected, payment changed, cancellation, and account deletion.

## 3. Plans, Pricing, and Entitlements

- [x] Define paid plans: plan name, monthly price, yearly price, included seats, usage limits, and support level.
- [x] Define metered limits: messages, AI actions, channels, storage, voice minutes, SMS segments, and seats.
- [x] Create a backend entitlement model that answers: can this workspace use chat, send messages, connect channels, invite seats, use AI, and use voice.
- [x] Add frontend gating for unpaid, trial, past-due, canceled, and suspended workspaces.
- [x] Show clear upgrade, payment required, and usage limit states inside the chat app.
- [x] Add tests that unpaid or past-due workspaces cannot send paid-channel messages.

## 4. Payments and Checkout

- [x] Pick the production payment processor for chat subscriptions. Do not leave multiple competing processors active unless there is a routing reason.
- [ ] Create production products/prices in the processor dashboard.
- [x] Build `POST /backend/billing/checkout-session` or equivalent for starting checkout from the chat app.
- [x] Redirect checkout success and cancel URLs back to the production chat URL.
- [x] Persist checkout sessions, customer IDs, subscription IDs, payment status, and plan IDs.
- [x] Add idempotency keys to checkout creation and webhook processing.
- [ ] Verify payment webhooks: checkout completed, subscription created, subscription updated, subscription canceled, invoice paid, invoice failed, payment refunded.
- [x] Add test-mode payment fixtures and production-mode secret validation.
- [x] Add payment failure retry and past-due state handling.
- [x] Add receipts/invoices links, tax settings, customer billing address, and payment method update support.

## 5. Billing UI

- [x] Add a Billing page in chat settings that links to the app shell and keeps all billing writes in App Shell so other apps can link to the same billing surface.
- [x] Show current plan, billing cycle, renewal date, status, seats used, usage limits, and next invoice estimate.
- [x] Add buttons for upgrade, downgrade, cancel, resume, update payment method, download invoices, and open billing portal.
- [x] Add billing admin permissions so agents cannot change payment settings.
- [x] Add confirmation states for destructive billing changes.
- [x] Add empty/error/loading states for billing data.
- [x] Add frontend tests for paid, trial, past-due, canceled, billing-admin, agent-restricted, empty, error, and loading billing page states.
- [x] Add App Shell backend billing tests for paid, trial, past-due, canceled, and billing-admin-only states.

## 6. Onboarding Flow

- [x] Define first-run onboarding steps: create workspace, choose plan/trial, connect first channel, import/sync contacts, invite team, set business hours, configure routing, send first test message.
- [x] Add onboarding state to the backend: status, completed steps, skipped steps, current step, completed timestamp.
- [x] Resume onboarding when a user returns later.
- [x] Keep onboarding workspace-scoped, not only user-scoped.
- [x] Add guided integration setup for Twilio/SMS, Mailgun/email, WhatsApp, iMessage, Telegram, Slack/Teams/Discord, LinkedIn/X where supported.
- [x] Add a production-safe sandbox/test channel so a new customer can send a test message without contacting real customers.
- [x] Add success criteria per step and block production send until required compliance/channel setup is complete.
- [x] Track onboarding analytics: started, step advanced, completed, deferred, failed.

## 7. Tooltips and In-App Guidance

- [x] Standardize on one tooltip component across the chat app.
- [x] Add tooltips for icon-only buttons, channel status, send restrictions, billing limits, AI actions, routing rules, and integration health.
- [x] Add first-run guided tips for inbox, composer, channel switcher, contact context, billing page, and settings.
- [x] Store dismissed tips per user/workspace.
- [x] Make tooltips keyboard-accessible and screen-reader safe.
- [x] Avoid tooltips as the only way to understand billing or destructive actions; use visible labels and confirmations for those.
- [x] Add visual regression or component tests for tooltip overflow on mobile and desktop.

## 8. Offboarding and Cancellation

- [x] Define offboarding flows separately: cancel subscription, remove user, deactivate workspace, export data, delete data.
- [x] Add owner-only cancellation flow with clear effective date and data retention language.
- [x] Add user removal flow: reassign owned conversations, revoke sessions, revoke realtime tokens, and remove channel permissions.
- [ ] Add workspace deactivation: stop outbound sends, disable scheduled jobs, revoke webhooks where possible, and preserve read-only history.
- [x] Add data export for conversations, contacts, attachments metadata, billing history, and audit logs.
- [x] Add account deletion request flow with retention/legal-hold handling.
- [x] Add webhook cleanup for connected providers where APIs support it.
- [x] Add offboarding audit trail and admin notification.

## 9. Channel and Integration Production Gates

- [x] Only expose channels with real read/write backend bridges in production.
- [x] Keep planned channels hidden or marked unavailable until send, receive, webhook, status, and credential flows are complete.
- [ ] Validate each channel has credential setup, webhook verification, send path, inbound path, delivery status, error handling, and retry/dead-letter behavior.
- [x] Add per-channel production smoke tests.
- [x] Add integration health UI for connected, missing credentials, degraded, rate-limited, and webhook failing.
- [x] Add a billing entitlement check before paid channel send.

### Channel Validation Evidence, 2026-06-05

- Source inventory: `services/chat/chat-gateway/INTEGRATIONS.md`.
- Current inventory reports 150 supported provider IDs, 150 credential-enabled provider IDs, 24 channel-directory provider IDs, and 14 dedicated integration controller families.
- Generic credential/runtime/manual-sync/settings coverage exists through `ChatController`, but live channel delivery is not proven by that generic surface.
- Dedicated controller families cover Ably, Airtable, Authorize.Net, Discord, Google Calendar, iMessage, LinkedIn, Mailgun, Paddle, Sezzle, Slack, Square, Teams, Telegram, Twilio, WhatsApp, Whop, and X.
- Production readiness classification for this pass: provider inventory and credential setup documentation are ready; webhook verification, outbound send, inbound receive, delivery status, error handling, and retry/dead-letter behavior remain blocked until staging/production credentials and webhook URLs are available. No secrets were inspected or printed.
- 2026-06-06 first-user scope decision: Mailgun/email and LinkedIn/social outreach are deferred from first-user launch unless selected as the Chat launch provider subset. This does not complete channel validation; it prevents provider-specific outreach checklists from blocking the current Chat + Projects v0.1 scope by default.

### Outbound Account-State Enforcement Evidence, 2026-06-09

- Gap found: the backend outbound send path enforced the `chat:send` capability + consent/suppression + approval, but not account/billing state. A canceled/suspended/disabled account whose user retained `chat:send` could still POST outbound provider sends directly (the frontend gate was the only barrier). Verified by tracing all 11 `*ChatBridgeService` send methods → the shared `OutreachOutboundGuardService.requireAllowed` choke point, which had no account-status check.
- Fix: added a central account-state gate in `OutreachOutboundGuardService.requireAllowed` (chat-gateway). When the sender's session `accessStatus` ∈ `{canceled, cancelled, suspended, disabled, blocked}`, the guard throws `ApiForbiddenException` (HTTP 403, code `FORBIDDEN`) before queueing — covering all 11 provider bridges in one place. `senderAccessStatus = session.accessStatus` is now passed from every bridge.
- Source-of-truth: extracted `BLOCKED_ACCESS_STATUSES` into `chat.gateway.access.AccessModels` (app-shell), now shared by `WorkspaceEntitlementService` and the outbound guard so the read-gate and send-gate cannot drift.
- Verification: `OutreachOutboundGuardServiceTest` (blocked statuses incl. case-insensitive denied before queue; active/trial/comped/grace/blank/null allowed) passed — `WA_AAS_GRADLE_PROFILE=restricted ./gradlew :test` BUILD SUCCESSFUL (5m19s). `WorkspaceEntitlementServiceTest` passed after the shared-constant refactor — `:app-shell:test` BUILD SUCCESSFUL (6m07s).
- Gate fires in production (not dead code): the billing support-repair path (`OrganizationBillingService.updatePlanTierAndAccessStatus`, `supportRepairAccessStatuses` includes `canceled`) writes a blocked `access_status`, and the bridge-send controllers call `sendMessage` directly (no `respondBadRequest` wrapper), so the guard's `ApiForbiddenException` surfaces as a clean 403. The full taxonomy (`suspended/disabled/blocked`) is the same set `WorkspaceEntitlementService` and `OrganizationAdminRepository` already trust for the read-gate.
- Scope note: this closes the security-critical "canceled/suspended/disabled account still sends outbound" hole (§10) at the backend choke point. It does NOT add paid-plan/`past_due`/`refunded` gating (the §3 `canSendMessages` dimension — `past_due`/`refunded` are intentionally not in the blocked set) and does NOT implement full workspace-wide deactivation cascade — those remain open and owned by messaging-team.

### Permission-Denial Status-Code Fix, 2026-06-09

- Gap found: `ApiRuntimeExceptionHandler` (app-shell, bundled into the gateway → affects chat and CRM) mapped raw `SecurityException` permission denials to HTTP 500 `INTERNAL_ERROR`, logged at ERROR as "Unhandled API error". 11 denial throw-sites across chat + app-shell were affected; permission denials polluted ERROR alerting and returned a server-error shape to clients.
- Fix: added a `SecurityException → 403 FORBIDDEN` branch (logged at WARN). Verified by new `ApiRuntimeExceptionHandlerTest` (4 cases) — `:app-shell:test` BUILD SUCCESSFUL.
- Incidental: unblocked the `app-shell` test source set, which did not compile on this working tree (stale tests lagging a `SessionAuthCache` constructor change + a `WorkflowCommandOutboxStore.markRelayed` addition); this had been blocking `build:ci` and any test-verified app-shell change.

## 10. Compliance and Safety

- [x] Add terms of service, privacy policy, acceptable use, refund/cancellation policy, and data processing terms.
- [x] Add SMS/WhatsApp consent and opt-out handling.
- [x] Add email unsubscribe and suppression handling.
- [x] Add retention policy for messages, attachments, webhook payloads, and audit logs.
- [x] Add rate limits for signup, login, checkout creation, message send, invite creation, and webhooks.
- [ ] Add abuse controls for spam, mass messaging, suspicious accounts, and failed payments.
- [x] Verify secrets are only server-side and never exposed in Next public variables.

## 11. Observability and Support

- [x] Add production logs for checkout, billing webhooks, onboarding, offboarding, message send, inbound webhook, and entitlement denial.
- [x] Add metrics for signup conversion, checkout conversion, active subscriptions, churn, failed payments, message sends, channel failures, and onboarding completion.
- [x] Add alerts for payment webhook failures, send failures, auth failures, realtime token failures, and database connection issues.
- [x] Add admin support tooling to find a customer by email, workspace, subscription ID, or payment customer ID.
- [x] Add customer-facing error IDs for support.

## 12. Release Acceptance Criteria

- [ ] A new user can visit the production URL, sign up, verify email, and create a workspace.
- [ ] The user can choose a plan, pay, and return to the chat app with entitlements active.
- [ ] The user can complete onboarding and connect at least one supported channel.
- [ ] The user can send and receive a real chat message on a paid-enabled channel.
- [ ] The billing page shows subscription state and supports payment method/invoice access.
- [ ] Tooltips and first-run guidance work on desktop and mobile.
- [ ] The owner can invite and remove a user.
- [ ] The owner can cancel subscription and the app correctly moves to read-only or scheduled-cancel state.
- [ ] Production smoke tests and webhook replay tests pass.
- [ ] Security review confirms tenancy isolation, billing authorization, webhook signatures, and secret handling.
