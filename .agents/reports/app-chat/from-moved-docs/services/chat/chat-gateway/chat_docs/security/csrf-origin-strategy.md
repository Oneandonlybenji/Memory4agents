# CSRF And Origin Strategy

## Goal

Use one consistent browser request security model across the shell, subapps, and backend:

1. Keep browser mutations same-origin.
2. Use double-submit CSRF for unsafe methods.
3. Enforce exact `Origin` validation on the server.
4. Derive allowed origins from one shared config source.

## Why This Fits The Current Repo

The frontend already has the core pieces:

- `apps/app-shell-app/src/lib/api/micronaut.ts`
  - reads `__Host-wa_aas_csrf`
  - attaches `X-CSRF-Token` for unsafe methods
  - forces browser API requests to same-origin paths
- `packages/libraries/platform/static-server/src/lib/api.ts`
  - does the same for static-subapp browser requests
- `packages/libraries/platform/app-shell/src/platform-events/runtime.ts`
  - already attaches the same CSRF header for platform event writes
- `scripts/config/ports.mjs`
  - already defines the canonical local/prod origins for shell and subapps

That contract is now implemented end to end in-repo. The remaining work is operational verification and environment discipline, not core application logic.

## Standard Contract

### Session Cookie

Use a host-scoped session cookie:

- Name: `__Host-session`
- `HttpOnly`
- `Secure`
- `SameSite=Lax`
- `Path=/`

### CSRF Cookie

Use a separate readable CSRF cookie:

- Name: `__Host-wa_aas_csrf`
- `Secure`
- `SameSite=Lax`
- `Path=/`
- not `HttpOnly`

The frontend must be able to read this cookie and mirror it into the request header.

### Header

Use one header everywhere:

- `X-CSRF-Token`

### Protected Methods

Require CSRF and origin validation for:

- `POST`
- `PUT`
- `PATCH`
- `DELETE`

Safe reads like `GET`, `HEAD`, and `OPTIONS` should not require CSRF validation.

## Origin Policy

### Rule

For every unsafe browser request:

- require an `Origin` header
- require the `Origin` to exactly match an allowlist entry

Do exact-match origin validation only. Avoid wildcard or suffix matching unless there is a hard operational need.

### Source Of Truth

Do not maintain origin allowlists separately per app.

Build them from:

- `PUBLIC_APP_ORIGIN`
- `getShellOrigin(...)`
- `getSubAppOrigin(...)`

from:

- `scripts/config/ports.mjs`

### Expected Environments

Production:

- `https://wa-aas.com`

Development:

- shell origin
- each subapp origin
- localhost and loopback variants that the repo intentionally runs

## Request Validation Flow

For every unsafe method:

1. Read `Origin`
2. Reject if missing
3. Reject if not in allowed origins
4. Read `X-CSRF-Token`
5. Read CSRF cookie
6. Reject if either is missing
7. Reject if header token and cookie token differ
8. Continue

Baseline pseudocode:

```ts
function validateBrowserMutation(request: Request, cookies: Map<string, string>) {
  if (!isUnsafeMethod(request.method)) {
    return { ok: true };
  }

  const origin = request.headers.get("origin");
  if (!origin || !allowedOrigins.has(origin)) {
    return { ok: false, status: 403, reason: "origin" };
  }

  const csrfHeader = request.headers.get("x-csrf-token");
  const csrfCookie = cookies.get("__Host-wa_aas_csrf");

  if (!csrfHeader || !csrfCookie) {
    return { ok: false, status: 403, reason: "csrf-missing" };
  }

  if (!timingSafeEqual(csrfHeader, csrfCookie)) {
    return { ok: false, status: 403, reason: "csrf-mismatch" };
  }

  return { ok: true };
}
```

## Stronger Version

Double-submit cookie matching is acceptable as a baseline, but the stronger version is:

- issue a CSRF token that is signed by the backend
- bind it to the session id or user id
- optionally include rotation or expiry

That prevents an attacker from fabricating an arbitrary readable token value if they gain some unrelated write capability.

Recommended shape:

- token payload includes:
  - session id or session fingerprint
  - issued-at
  - expiry
  - nonce
- token is HMAC-signed server-side
- backend verifies signature and session binding before accepting the request

## Browser Rules

### Keep Browser API Calls Same-Origin

Do not make credentialed browser mutation requests directly to arbitrary backend origins.

Keep the current pattern:

- browser calls same-origin `/backend/...`
- local dev uses proxying
- shell and subapps keep `credentials: "include"`

This is already aligned with:

- `apps/app-shell-app/src/lib/api/micronaut.ts`
- `packages/libraries/platform/static-server/src/lib/api.ts`

### CORS

Do not use permissive CORS as a substitute for CSRF protection.

If cross-origin browser access is not required:

- disable credentialed cross-origin access
- do not allow wildcard origins for authenticated endpoints

## Current State

- The shell API routes enforce browser mutation validation.
- The backend `/backend/**` filter enforces authenticated CSRF and origin validation.
- Only host-scoped cookies are active:
  - `__Host-session`
  - `__Host-wa_aas_csrf`
- Legacy cookies are no longer emitted or read.
- Auth/session responses actively clear stale legacy cookies so older browsers converge on the new contract.

## Reverse Proxy Requirements

The deployed proxy layer must preserve accurate request-origin context for backend validation:

- `Host`
- `X-Forwarded-Host`
- `X-Forwarded-Proto`

Backend origin enforcement currently derives request origin from those headers in:

- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionFilter.kt`

If those headers are rewritten incorrectly by a CDN, ingress, or local reverse proxy, valid same-origin browser mutations will be rejected.

## Observability

Rejections are now visible in both enforcement layers:

- shell route wrappers log structured rejection details and return debug headers:
  - `X-WA-AAS-CSRF-Audit-Mode`
  - `X-WA-AAS-CSRF-Audit-Result`
  - `X-WA-AAS-CSRF-Audit-Findings`
  - `X-WA-AAS-CSRF-Request-Origin`
- backend filter logs blocked request reason and returns:
  - `X-WA-AAS-CSRF-Backend-Result`
  - `X-WA-AAS-CSRF-Backend-Reason`

## Remaining Work

1. Real browser verification on local, staging, and production.
2. Proxy/header verification in each deployed environment.
3. Optional reduction of the public mutation exemption list if any path no longer needs to be exempt.

### Pass 1: Inventory

Goal:

- identify every browser mutation path and every place the backend accepts authenticated unsafe methods

Work:

- inventory `/backend/...` mutation endpoints
- inventory browser callers in:
  - `apps/app-shell-app`
  - subapps using `packages/libraries/platform/static-server`
- mark any direct `fetch(...)` calls that bypass shared helpers

Exit criteria:

- one inventory of all unsafe browser request paths
- one list of callers that need standardization

### Pass 2: Shared Frontend Request Baseline

Goal:

- make the shared request helpers the single browser mutation path

Work:

- continue using:
  - `apps/app-shell-app/src/lib/api/micronaut.ts`
  - `packages/libraries/platform/static-server/src/lib/api.ts`
- keep automatic `X-CSRF-Token` attachment in the shared helpers
- move any remaining browser mutation callsites behind those helpers

Exit criteria:

- browser mutations route through shared fetch helpers
- no new app invents its own CSRF header behavior

### Pass 3: Shared Origin Source

Goal:

- remove scattered origin configuration

Work:

- derive browser-allowed origins from:
  - `PUBLIC_APP_ORIGIN`
  - `getShellOrigin(...)`
  - `getSubAppOrigin(...)`
- use `scripts/config/ports.mjs` as the source of truth
- define exact-match origins only

Exit criteria:

- one canonical origin allowlist source
- no app-specific handwritten origin lists

### Pass 4: Backend Validator Utility

Goal:

- create one reusable backend validator for unsafe browser requests

Work:

- build a validator that:
  - detects unsafe methods
  - reads `Origin`
  - reads `X-CSRF-Token`
  - reads the CSRF cookie
  - returns structured rejection reasons
- support legacy cookie names temporarily:
  - `session`
  - `wa_aas_csrf`

Exit criteria:

- one validator exists
- validator can run in report-only mode

### Pass 5: Observability And Audit Mode

Goal:

- measure breakage before enforcing

Work:

- log:
  - invalid origin
  - missing csrf header
  - missing csrf cookie
  - csrf mismatch
- tag logs by endpoint and app origin
- add dashboards or counters for rejection reasons

Exit criteria:

- observability exists for all expected failure cases
- high-risk and noisy endpoints are identified

### Pass 6: Origin Enforcement

Goal:

- block unsafe browser requests from untrusted origins

Work:

- require `Origin` for unsafe methods
- reject missing `Origin`
- reject any origin not in the exact allowlist

Exit criteria:

- all unsafe browser mutations fail closed on origin mismatch
- credentialed cross-origin browser mutation traffic is rejected

### Pass 7: CSRF Enforcement

Goal:

- turn the current double-submit behavior into mandatory validation

Work:

- require `X-CSRF-Token`
- require CSRF cookie
- require header token equals cookie token
- keep safe reads exempt

Required server tests:

- unsafe method with missing origin -> `403`
- unsafe method with wrong origin -> `403`
- unsafe method with missing CSRF header -> `403`
- unsafe method with missing CSRF cookie -> `403`
- unsafe method with mismatched CSRF values -> `403`
- unsafe method with valid origin and valid CSRF -> success
- safe `GET` request with no CSRF -> success

Exit criteria:

- no unsafe browser mutation succeeds without passing both origin and CSRF checks

### Pass 8: Cookie Migration

Goal:

- standardize on host-scoped cookie names

Work:

- move toward:
  - `__Host-session`
  - `__Host-wa_aas_csrf`
- keep temporary reads of legacy names during migration
- ensure cookies are:
  - `Secure`
  - `SameSite=Lax`
  - `Path=/`

Exit criteria:

- new cookies are issued under the final naming convention
- legacy reads still prevent forced logout during rollout

### Pass 9: Token Hardening

Goal:

- move from plain double-submit to session-bound CSRF tokens

Work:

- sign CSRF tokens server-side
- bind token payload to session id or session fingerprint
- add issuance time, expiry, and nonce
- validate signature and session binding on unsafe methods

Exit criteria:

- signed, session-bound CSRF tokens are accepted
- plain fabricated tokens are rejected

### Pass 10: Cleanup And Final Verification

Goal:

- remove transitional behavior and lock the final model

Work:

- remove legacy fallback cookie names
- remove any bypasses around shared fetch helpers
- run end-to-end verification across shell and subapps
- verify production and dev origins separately

Exit criteria:

- one session cookie name
- one CSRF cookie name
- one CSRF header name
- one backend validator
- one shared config source for allowed origins
- session-bound token verification on all unsafe browser mutations

## What To Avoid

- relying on `SameSite=Lax` alone
- allowing wildcard authenticated browser origins
- duplicating origin allowlists across apps
- adding a second CSRF scheme for one app only
- trusting `Referer` as the primary control when `Origin` is available

## Repo References

- `apps/app-shell-app/src/lib/api/micronaut.ts`
- `packages/libraries/platform/static-server/src/lib/api.ts`
- `packages/libraries/platform/app-shell/src/platform-events/runtime.ts`
- `scripts/config/ports.mjs`
- `apps/app-shell-app/src/lib/api/micronaut.test.ts`
- `packages/libraries/platform/static-server/src/lib/api.test.ts`

## Recommended End State

The final model should be:

- same-origin browser mutations only
- exact origin allowlist enforcement
- one CSRF cookie name
- one CSRF header name
- one backend validator
- one shared config source for allowed origins

That is the most maintainable strategy for this monorepo because it matches how the shell, subapps, proxies, and backend are already structured.
