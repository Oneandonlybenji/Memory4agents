# WA-AAS Security Hardening Plan

Date: 2026-04-28

This plan is ordered by attacker value and expected blast radius.

## P0: Fix Stored XSS and Browser Execution Risk

Goal: Make attacker-controlled content render inert.

Actions:

- Replace `dangerouslySetInnerHTML` usage for blog/CMS content with a sanitized renderer or Markdown pipeline.
- Change pixel tracking from arbitrary script injection to provider-specific loaders that accept only validated pixel/container IDs.
- Add tests that render harmless XSS marker strings and assert they appear as text or are removed.
- Move production CSP away from `'unsafe-inline'` by using nonces/hashes for known inline scripts.

Acceptance criteria:

- No user/CMS/config-controlled string can become executable HTML or JavaScript.
- CSP report volume is monitored before enforcing stricter policy.
- Security test fixtures cover HTML tags, event handlers, `javascript:` URLs, SVG payloads, and malformed markup.

## P0: Harden Public and Token-Auth Endpoints

Goal: Make public flows resistant to guessing, replay, and abuse.

Actions:

- Add per-endpoint rate limits for:
  - `/backend/auth/login`
  - `/backend/auth/signup`
  - `/backend/auth/forgot-password`
  - `/backend/auth/reset-password`
  - `/backend/auth/verify-login-code`
  - `/backend/team/invitations/resolve`
  - `/backend/crm/documents/signing/session/**`
  - `/backend/chat/attachments/*/public-download`
  - `/backend/finance/snapshot` when using `X-Finance-Ingest-Token`
  - `/backend/tracking/pixel/events`
- Key limits by IP plus stable token hash where a token is present.
- Compare static ingestion/public tokens in constant time.
- Add request body size caps and content type checks on tracking and ingestion endpoints.
- Ensure invalid token attempts emit redacted audit events.

Acceptance criteria:

- Repeated invalid tokens produce `429` before material backend work.
- Token values never appear in app logs, platform events, or client-visible errors.
- Public signing, public download, and finance ingestion have focused abuse tests.

## P1: Complete Authorization Matrix

Goal: Make every backend route's required session and permission explicit.

Actions:

- Generate or maintain a table of every `@Controller` route under `/backend/**`.
- For each route, document:
  - auth mode: anonymous, public token, provider webhook, authenticated session, service token
  - required organization/workspace context
  - required permission
  - tenant-scoping field
  - audit event
- Add negative tests for viewer/member users against write/admin routes.
- Add cross-tenant object ID tests for CRM, documents, team, billing, finance, integrations, and creative.

Acceptance criteria:

- No route ships without a documented auth mode.
- Permission widening requires a test update.
- Cross-tenant object reads/writes return `403` or `404`.

## P1: Inbound and Outbound Webhook Controls

Goal: Prevent spoofed inbound webhooks and outbound webhook abuse.

Actions:

- Fail closed when webhook secrets are blank in production.
- Enforce timestamp replay windows for providers that supply timestamps.
- Add exact raw-body signature tests for each provider.
- For CRM outbound webhooks, validate destination URLs:
  - `https` only
  - deny localhost, loopback, link-local, private ranges, metadata IPs, and bare IPs unless explicitly allowlisted
  - resolve DNS at send time and re-check resolved IPs
  - cap request and response sizes
  - short connect/read timeouts
- Redact secrets and authorization headers from webhook delivery logs.

Acceptance criteria:

- Spoofed, replayed, malformed, and oversized webhook requests are rejected.
- Outbound webhook tests cover private IP, redirect-to-private, DNS rebinding simulation, and slow response.

Next pass status:

- CRM outbound webhook dispatch now explicitly disables automatic redirects.
- CRM outbound webhook responses are read through a configurable byte cap instead of being materialized unbounded before persistence.
- Existing endpoint validation continues to enforce HTTPS, block localhost/private/link-local/metadata/documentation destinations, and re-resolve DNS at dispatch time.

## P1: Upload and Download Safety

Goal: Prevent file upload abuse and browser execution from attachments.

Actions:

- Enforce server-side MIME sniffing and file extension allowlists.
- Serve untrusted files with `Content-Disposition: attachment`.
- Add `X-Content-Type-Options: nosniff` to attachment responses.
- Prefer short-lived signed URLs over permanent public download tokens.
- Add upload quotas by user, workspace, and time window.
- Add malware scanning for production storage.

Acceptance criteria:

- HTML/SVG/script uploads cannot execute when opened from the app origin.
- Oversized and disallowed uploads fail before persistence.
- Public links expire and can be revoked.

Pass 3 status:

- Chat attachment public links now carry explicit expiry and revocation state.
- Public download rejects missing, wrong, expired, or revoked tokens with the same not-found response.
- Attachment owners can revoke public links through an authenticated backend route.
- New public attachment links use a separate random bearer token instead of the storage key, and only a SHA-256 token hash is stored.
- Existing public attachment links are migrated by hashing their current storage-key token, preserving compatibility until expiry or revocation.
- App-shell CSP is stricter in production: localhost connect targets are development-only, inline script attributes are blocked, framing is denied, and insecure subresources are upgraded.

## P2: Secret Hygiene and Supply Chain

Goal: Reduce the probability and impact of leaked credentials or compromised dependencies.

Actions:

- Add CI secret scanning for committed files and generated artifacts.
- Add dependency vulnerability scanning for Bun/npm and Gradle dependencies.
- Keep local `.env`, traces, reports, build outputs, and tool caches ignored at repo root.
- Rotate any secret that appears in shell commands, logs, chat transcripts, Playwright traces, or checked-in examples.
- Add a production startup check that refuses weak defaults such as development CSRF signing secrets or blank webhook secrets when related features are enabled.

Acceptance criteria:

- CI blocks high-confidence secrets.
- Production deploy fails fast on unsafe security defaults.
- Dependency scan results are triaged on a regular cadence.

Pass 4 status:

- Production startup now fails closed for short/default CSRF secrets, insecure session cookies, missing integration-secret encryption, disabled webhook verification flags, and enabled token-auth ingestion without a strong token.
- Inbound webhook URL or inbound-owner configuration now requires the matching signing/verification secret before the backend serves traffic in `prod`.
- Added focused startup-validator tests and documented the deploy-time guardrails.

## P2: Monitoring and Incident Readiness

Goal: Make attacks visible quickly.

Actions:

- Alert on CSRF blocks by reason, rate-limit spikes, invalid public tokens, repeated webhook verification failures, and cross-tenant authorization failures.
- Add dashboards for auth failures, password reset volume, signup volume, upload volume, finance ingestion writes, and webhook delivery failures.
- Document credential rotation steps for each integration.
- Maintain a breach checklist with owners, evidence preservation, revocation steps, and customer notification thresholds.

Acceptance criteria:

- Security events can be traced by request ID without exposing secrets.
- On-call has a runbook for token leak, account takeover, webhook abuse, and XSS.

Next phase status:

- Added redacted platform events for public attachment token denials and provider webhook verification failures.
- Organization security insights can now classify public/token-auth failures, finance ingestion denials, and webhook verification failures when those events are organization-scoped.
- Payment and Mailgun webhook controllers now emit verification-failure events without recording signatures, tokens, or request bodies.
- Slack, Telegram, iMessage, Twilio, WhatsApp, and Whop webhook/token verification failures now emit the same redacted security events.
- Added a security monitoring and incident runbook covering dashboards, page thresholds, token leak, account takeover, webhook abuse, and active-content upload response.
- Added endpoint-specific assistant tool rate limiting and upload rejection metrics candidates for monitoring.
- Added replay-window regression coverage for future-dated Mailgun and Paddle webhook signatures, plus expanded CRM outbound webhook endpoint SSRF guard coverage.

## Implementation Order

1. Add tests around current XSS sinks and public/token endpoints.
2. Patch XSS sinks and upload serving behavior.
3. Add route-permission matrix and negative authorization test suite.
4. Add webhook destination validation and provider replay tests.
5. Add CI secret/dependency scanning and production startup checks.
6. Add security dashboards and incident runbooks.
