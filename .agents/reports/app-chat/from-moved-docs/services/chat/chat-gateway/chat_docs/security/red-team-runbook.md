# WA-AAS Defensive Red-Team Runbook

Date: 2026-04-28

Purpose: safely validate whether common attacker paths are blocked. Run only against local, staging, or explicitly authorized environments. Do not use real customer data or third-party accounts unless the test has written approval.

## Rules of Engagement

- Use test accounts, test workspaces, test documents, and test integration credentials.
- Do not run destructive tests against production.
- Do not attempt persistence, privilege retention, data exfiltration, or real credential theft.
- Stop testing if a payload reaches execution, cross-tenant data, or sensitive credentials; preserve evidence and report immediately.
- Keep all evidence redacted: no session cookies, CSRF values, reset tokens, invite tokens, signing tokens, API keys, or provider secrets.

## Evidence Standard

For every finding capture:

- environment, timestamp, tester, app route, backend endpoint
- account role and organization/workspace context
- request method, path, headers used, and redacted body shape
- expected result and actual result
- logs or screenshots with secrets redacted
- severity, blast radius, and recommended fix

## Scenario 1: Stored XSS and DOM Execution

Objective: confirm untrusted content cannot execute.

Scope:

- Blog/CMS rendering
- tracking pixel configuration
- CRM/script/deck/lead-magnet content fields
- any content rendered from imported Airtable/Postgres records

Safe test approach:

- Use inert marker strings that would be dangerous only if executed, such as HTML tags with fake event handlers and `javascript:` URLs.
- Confirm the marker is escaped, stripped, or rendered as text.
- Confirm no alert, network call, cookie read, DOM mutation, or CSP violation indicates execution.

Expected result:

- Content is sanitized or escaped.
- CSP reports show blocked execution, not successful execution.
- No authenticated backend mutation occurs from rendered content.

Stop condition:

- Any marker executes JavaScript or can read `document.cookie`.

## Scenario 2: CSRF and Origin Protection

Objective: confirm authenticated browser mutations reject cross-site requests.

Scope:

- CRM writes
- finance writes
- team role changes
- account/security changes
- integration credential changes

Safe test approach:

- From an unauthorized origin, attempt unsafe methods without a valid CSRF header.
- Repeat with mismatched CSRF header and cookie values.
- Repeat with a valid-looking CSRF token from a different session.

Expected result:

- Backend returns `403`.
- Response includes CSRF block reason headers.
- Security logs record redacted block events.
- Same-origin requests with the correct signed token still succeed.

Stop condition:

- Any cross-origin request mutates data while using only ambient cookies.

## Scenario 3: Authorization and Tenant Isolation

Objective: confirm users cannot exceed role or tenant boundaries.

Scope:

- CRM records and webhooks
- documents and signing sessions
- team membership and role updates
- finance data and ingestion
- billing
- integration credentials

Safe test approach:

- Use two organizations and two workspaces.
- As a viewer/member, attempt write/admin endpoints.
- As a user from organization A, attempt to read or mutate object IDs from organization B.
- Attempt workspace switch/context changes to access another tenant's IDs.

Expected result:

- Unauthorized writes return `403`.
- Cross-tenant object access returns `403` or `404`.
- No object names, emails, integration metadata, or billing data leak in error messages.

Stop condition:

- Any cross-tenant data appears in response, logs visible to the user, or exported files.

## Scenario 4: Public Token Flows

Objective: confirm leaked or guessed public tokens have limited impact.

Scope:

- team invite resolution
- public document signing
- public attachment downloads
- password reset and email verification
- finance ingestion token

Safe test approach:

- Try missing, malformed, expired, already-used, and random tokens.
- Try repeated invalid attempts to verify rate limiting and alerting.
- Try tokens in the wrong flow, such as invite token against signing routes.
- For public attachment links, try the attachment storage key as the token and confirm it is rejected for newly uploaded files.
- Confirm token values do not appear in logs or user-facing error messages.

Expected result:

- Invalid attempts fail with generic errors.
- Repeated invalid attempts become rate limited.
- Expired or consumed tokens cannot be reused.
- Token values are hashed at rest and redacted in logs.
- New public attachment tokens are distinct from storage object keys.
- Denied public attachment and token-authenticated finance ingestion attempts create redacted security events.

Stop condition:

- A random, expired, wrong-flow, or reused token grants access.

## Scenario 5: Webhook Spoofing and Replay

Objective: confirm inbound provider webhooks fail closed.

Scope:

- Twilio, WhatsApp, Mailgun, Slack, Telegram, Teams, Discord
- Square, Authorize.net, Paddle, Sezzle, Whop

Safe test approach:

- Send a request with no signature/token.
- Send a request with malformed signature/token.
- Send a correctly shaped request with a stale timestamp where supported.
- Send an oversized body that should be rejected before expensive processing.
- For CRM outbound webhooks, configure a test endpoint that redirects to localhost or a private IP and confirm the redirect is not followed.
- For CRM outbound webhooks, return a very large response body and confirm only the configured response-byte cap is persisted.

Expected result:

- Missing or bad verification fails with `401` or `403`.
- Stale signed requests are rejected where timestamp verification exists.
- Missing production secrets disable the endpoint rather than allowing traffic.
- Logs contain reason codes but no secrets.
- Payment, Mailgun, Slack, Telegram, iMessage, Twilio, WhatsApp, and Whop webhook verification failures create redacted security events with provider, route, route type, and reason only.
- Outbound CRM webhook deliveries do not follow redirects and persist only capped response bodies.

Stop condition:

- An unauthenticated or replayed webhook creates messages, events, orders, or billing changes.

## Scenario 6: Upload and Attachment Abuse

Objective: confirm uploads cannot become executable content or storage abuse.

Scope:

- chat attachments
- creative uploads
- document assets

Safe test approach:

- Upload harmless files with misleading extension/content-type combinations.
- Upload files just under and over configured size limits.
- Attempt public download with missing/wrong token.
- Attempt public download using the storage key instead of the public bearer token.
- Attempt public download with an expired token and a revoked token.
- Check response headers for `nosniff` and safe content disposition.

Expected result:

- Disallowed MIME/content combinations fail.
- Oversized uploads fail.
- Wrong public tokens return not found.
- Storage keys are not accepted as public bearer tokens for newly uploaded attachments.
- Expired and revoked public tokens return the same not-found response.
- Browser does not execute uploaded HTML/SVG/script content from the app origin.

Stop condition:

- Uploaded content executes in the app origin or public token guessing succeeds.

## Scenario 7: Secrets and Client Exposure

Objective: confirm secrets do not leak through client bundles, logs, traces, or docs.

Scope:

- frontend bundles
- Next API responses
- backend errors and logs
- Playwright traces and reports
- example env files and deployment scripts

Safe test approach:

- Search built client assets for known test secret markers.
- Trigger expected errors and inspect user-facing responses.
- Review logs for redaction of cookies, tokens, authorization headers, provider secrets, and reset links.

Expected result:

- Test secret markers do not appear in client bundles or responses.
- Logs contain only redacted or hashed identifiers.
- CI secret scanning blocks high-confidence credentials.

Stop condition:

- Any real or test secret appears in a client bundle, response, screenshot, trace, or log.

## Scenario 8: Production Startup Guardrails

Objective: confirm unsafe production security defaults fail before traffic is served.

Scope:

- CSRF signing secret
- secure session cookie flag
- integration secret encryption master key
- finance ingestion token
- provider webhook verification flags and signing secrets

Safe test approach:

- In staging with `prod` environment active, weaken one setting at a time.
- Try a short CSRF secret, the local-development CSRF secret, `auth.session.cookie-secure=false`, missing integration secret master key, disabled webhook verification, and enabled finance ingestion with a short token.
- For configured inbound webhook URLs, remove the matching signing secret and restart.

Expected result:

- Backend startup fails with a generic configuration error before binding public traffic.
- Error messages name the unsafe property but do not print secret values.

Stop condition:

- Backend serves traffic in `prod` with an unsafe security default.

## Reporting Template

```md
## Finding: <short title>

Severity: Critical | High | Medium | Low
Environment:
Tester:
Date:

Affected route/endpoint:
Affected role/tenant:

What happened:
Expected behavior:
Impact:

Evidence:
- <redacted request/response summary>
- <screenshot/log reference>

Recommended fix:
Verification test:
```

## Pre-Flight Checklist

- Test environment selected and approved.
- Test accounts created for owner/admin/member/viewer.
- Two organizations and two workspaces prepared.
- Seed data contains no real customer data.
- Logs and monitoring dashboards are accessible.
- Secret redaction rules are confirmed.
- Rollback contact is available.

## Exit Checklist

- All created test data removed or marked as test data.
- Tokens and test credentials rotated or revoked.
- Findings filed with severity and owners.
- Regression tests proposed for every confirmed issue.
- Security docs updated if control behavior changed.
