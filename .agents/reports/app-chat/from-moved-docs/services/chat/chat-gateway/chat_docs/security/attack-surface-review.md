# WA-AAS Attack Surface Review

Date: 2026-04-28

This is a defensive review of the local repository, not a production penetration test. It prioritizes areas that would be attractive to an attacker based on code paths present in the repo.

## System Map

Primary public surface:

- `apps/app-shell-app`: Next.js app shell, login proxy, checkout routes, CSP headers, chat-plugin API routes.
- Next.js subapps under `apps/*`: CRM, chat, finance, creative, project management, sandbox, tech, legal, product, and customer success.
- `services/chat/chat-gateway`: Micronaut/Kotlin backend under `/backend/**`.
- External integrations: Twilio, WhatsApp, Mailgun, Slack, Telegram, Teams, Discord, Square, Authorize.net, Paddle, Sezzle, Google Calendar, Cloudflare for SaaS, conversion APIs.
- Data stores: Postgres, Redis/hot store, local attachment storage, generated schema packs and imported snapshots.

## Controls Already Present

- Backend unsafe methods under `/backend/**` have CSRF and origin validation when a session cookie is present. See `services/chat/chat-gateway/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionFilter.kt`.
- Session cookies are host-scoped with `__Host-session`; CSRF cookies are `__Host-wa_aas_csrf`. See `SessionCookieService.kt`.
- CSRF tokens are signed and bound to the session token, with a versioned timestamp.
- API rate limiting is applied to `/backend/**`.
- Password storage uses Argon2id.
- Many webhook controllers validate provider signatures or shared webhook tokens.
- Next app shell sets CSP, HSTS in production, `nosniff`, referrer policy, and permissions policy.
- Public attachment download uses a separate bearer token that is hashed at rest; private authenticated downloads are scoped to uploader.
- Public attachment links have server-side expiry and revocation state; public download errors stay generic.

## Highest-Risk Attack Paths

### 1. Stored XSS Through Runtime Content

Evidence:

- `apps/sandbox/src/pages/core/BlogPostPage.tsx` renders `post.content` with `dangerouslySetInnerHTML`.
- `apps/sandbox/src/lib/pixelTracking.ts` injects runtime script content via `script.innerHTML`.
- The app shell CSP currently allows `'unsafe-inline'` in production.

Risk:

If attacker-controlled CMS/blog/tracking configuration reaches these paths, a stored XSS can steal readable CSRF tokens, act as the user, access same-origin APIs, alter CRM data, or exfiltrate integration metadata visible in the UI.

Hardening direction:

- Replace unsafe HTML rendering with sanitized Markdown or a narrow HTML allowlist.
- Restrict tracking script injection to provider templates built from validated IDs, not arbitrary script strings.
- Move CSP toward nonces or hashes and remove production `'unsafe-inline'`.
- Add regression tests with harmless marker payloads that must render inert.

### 2. Public and Token-Authenticated Endpoints

Evidence:

- Public auth mutations and tracking events are CSRF-exempt in `CsrfProtectionFilter.kt`.
- Public signing sessions live under `/backend/crm/documents/signing/session/{token}`.
- Public attachment links use `/backend/chat/attachments/{attachmentId}/public-download?token=...`.
- Finance ingestion supports `X-Finance-Ingest-Token` on `PUT /backend/finance/snapshot`.
- Team invite resolution accepts `GET /backend/team/invitations/resolve?token=...`.

Risk:

These endpoints are intended to work without a normal browser session. They need stronger abuse controls than normal authenticated endpoints because leaked tokens, brute force, replay, or missing expiry checks can become account, document, finance, or data-exposure issues.

Hardening direction:

- Add endpoint-specific rate limits keyed by token hash plus IP.
- Ensure public tokens are long, random, hashed at rest, expiring, one-time where appropriate, and never logged.
- Use constant-time token comparisons for token-auth endpoints.
- Add audit events for invalid token attempts and threshold alerts.
- Require explicit maximum body sizes on token-auth ingestion and tracking endpoints.

### 3. Authorization and Tenant Isolation Drift

Evidence:

- Many controllers correctly call `authenticatedSessionResolver.requireSession`.
- Some write services only require an active organization/workspace, while others check granular permissions.
- CRM access service grants write and webhook admin access through several broad organization/workspace permissions.

Risk:

The main multi-tenant risk is not missing login checks; it is role confusion, object ID tampering, and broad permission equivalence. Attackers with any low-privilege account will try cross-organization IDs, workspace switching, webhook management, billing visibility, finance actions, and integration credential operations.

Hardening direction:

- Build a route-permission matrix for every `/backend/**` route.
- Add negative tests for viewer/member roles across CRM writes, webhook admin, team role changes, finance ingestion, billing, and integration credentials.
- Enforce repository queries with organization/workspace scope on every object read/write.
- Keep admin-equivalence rules centralized and avoid ad hoc permission widening.

### 4. Integration Webhooks and Outbound Webhooks

Evidence:

- Many provider webhook controllers exist, with mixed verification styles: HMAC signatures, shared secret headers, verification tokens, and provider-specific URL matching.
- CRM outbound webhooks can be created and tested from authenticated CRM integration management paths.

Risk:

Webhook endpoints are common entry points for spoofing, replay, request-body parsing mismatches, oversized payloads, and SSRF-style abuse through outbound webhook destinations.

Hardening direction:

- Ensure all inbound webhook validators reject missing secrets in production.
- Require replay windows where providers include timestamps.
- Verify signatures against the exact raw request body and canonical URL.
- Apply strict outbound webhook destination validation: `https` only, no localhost/link-local/private IPs, DNS rebinding protection, short timeouts, and response-size caps.
- Redact payloads and secrets in delivery logs.

### 5. Secret and Environment Hygiene

Evidence:

- `services/chat/chat-gateway/.env` exists locally, though it is not tracked.
- Service-specific `.gitignore` excludes `.gradle`, `.kotlin`, and `build`, but root git status shows several security-related local changes already present.
- Example env files include many integration secret names.

Risk:

Local secrets, build artifacts, logs, and generated outputs are easy to accidentally commit or leak during deploy/debug workflows. Secret exposure would turn many controls into incident response work.

Hardening direction:

- Add a repo-level secret scan in CI and pre-push.
- Keep `.env`, generated build/cache directories, Playwright traces, and logs out of source control.
- Rotate any credential that appears in shell history, command output, logs, or committed examples.
- Store production secrets in a proper secret manager and inject them at runtime.

### 6. Uploads and Downloadable Files

Evidence:

- Chat attachments allow up to 25 MB and classify attachment type from client-provided content type.
- Files are served inline with the stored content type and original filename.
- Public attachment URLs include a separate random bearer token rather than the storage key.
- Public attachment URLs now expire and can be revoked, but the token is still bearer material while active.

Risk:

Attackers will try HTML/SVG/script content disguised as safe files, large upload pressure, token leakage through referers, and malware hosting.

Hardening direction:

- Sniff and allowlist MIME types server-side.
- Serve untrusted attachments with `Content-Disposition: attachment` unless they are safe preview types.
- Add `X-Content-Type-Options: nosniff` on attachment responses.
- Consider AV scanning for production uploads.
- Prefer signed, expiring URLs over long-lived public bearer URLs.
- Keep public-link expiry short, expose revocation in UI where users share attachments, and keep public token hashes out of logs and user-visible errors.

## Near-Term Priority

1. Remove or constrain frontend script/HTML injection paths.
2. Add public/token endpoint abuse controls and tests.
3. Build the `/backend/**` route-permission matrix and negative authorization tests.
4. Tighten upload serving and MIME validation.
5. Add secret scanning and deployment configuration checks.
