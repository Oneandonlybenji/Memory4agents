---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/csrf-origin-strategy.md
source-basename: csrf-origin-strategy.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16
queued-from: .agents/Scrolls/checklists-queue/CSRF_ORIGIN_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# CSRF_ORIGIN_STRATEGY — execution checklist

Source report: `csrf-origin-strategy.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/csrf-origin-strategy.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CSRF And Origin Strategy — sections: Goal; Why This Fits The Current Repo; Standard Contract; Origin Policy; Request Validation Flow; Stronger Version; Browser Rules; Current State.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/csrf-origin-strategy.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Goal

- [ ] Assess & close: Keep browser mutations same-origin.
- [ ] Assess & close: Use double-submit CSRF for unsafe methods.
- [ ] Assess & close: Enforce exact `Origin` validation on the server.
- [ ] Assess & close: Derive allowed origins from one shared config source.

### Phase 3 — Why This Fits The Current Repo

- [ ] Assess & close: `apps/app-shell-app/src/lib/api/micronaut.ts`
- [ ] Assess & close: reads `__Host-wa_aas_csrf`
- [ ] Assess & close: attaches `X-CSRF-Token` for unsafe methods
- [ ] Assess & close: forces browser API requests to same-origin paths
- [ ] Assess & close: `packages/libraries/platform/static-server/src/lib/api.ts`
- [ ] Assess & close: does the same for static-subapp browser requests
- [ ] Assess & close: `packages/libraries/platform/app-shell/src/platform-events/runtime.ts`
- [ ] Assess & close: already attaches the same CSRF header for platform event writes

### Phase 4 — Standard Contract

- [ ] Assess & close: Name: `__Host-session`
- [ ] Assess & close: `HttpOnly`
- [ ] Assess & close: `Secure`
- [ ] Assess & close: `SameSite=Lax`
- [ ] Assess & close: `Path=/`
- [ ] Assess & close: Name: `__Host-wa_aas_csrf`
- [ ] Assess & close: `Secure`
- [ ] Assess & close: `SameSite=Lax`

### Phase 5 — Origin Policy

- [ ] Assess & close: require an `Origin` header
- [ ] Assess & close: require the `Origin` to exactly match an allowlist entry
- [ ] Assess & close: `PUBLIC_APP_ORIGIN`
- [ ] Assess & close: `getShellOrigin(...)`
- [ ] Assess & close: `getSubAppOrigin(...)`
- [ ] Assess & close: `scripts/config/ports.mjs`
- [ ] Assess & close: `https://wa-aas.com`
- [ ] Assess & close: shell origin

### Phase 6 — Request Validation Flow

- [ ] Assess & close: Read `Origin`
- [ ] Assess & close: Reject if missing
- [ ] Assess & close: Reject if not in allowed origins
- [ ] Assess & close: Read `X-CSRF-Token`
- [ ] Assess & close: Read CSRF cookie
- [ ] Assess & close: Reject if either is missing
- [ ] Assess & close: Reject if header token and cookie token differ
- [ ] Assess & close: Continue

### Phase 7 — Stronger Version

- [ ] Assess & close: issue a CSRF token that is signed by the backend
- [ ] Assess & close: bind it to the session id or user id
- [ ] Assess & close: optionally include rotation or expiry
- [ ] Assess & close: token payload includes:
- [ ] Assess & close: session id or session fingerprint
- [ ] Assess & close: issued-at
- [ ] Assess & close: token is HMAC-signed server-side
- [ ] Assess & close: backend verifies signature and session binding before accepting the request

### Phase 8 — Browser Rules

- [ ] Assess & close: browser calls same-origin `/backend/...`
- [ ] Assess & close: local dev uses proxying
- [ ] Assess & close: shell and subapps keep `credentials: "include"`
- [ ] Assess & close: `apps/app-shell-app/src/lib/api/micronaut.ts`
- [ ] Assess & close: `packages/libraries/platform/static-server/src/lib/api.ts`
- [ ] Assess & close: disable credentialed cross-origin access
- [ ] Assess & close: do not allow wildcard origins for authenticated endpoints

### Phase 9 — Current State

- [ ] Assess & close: The shell API routes enforce browser mutation validation.
- [ ] Assess & close: The backend `/backend/**` filter enforces authenticated CSRF and origin validation.
- [ ] Assess & close: Only host-scoped cookies are active:
- [ ] Assess & close: `__Host-session`
- [ ] Assess & close: `__Host-wa_aas_csrf`
- [ ] Assess & close: Legacy cookies are no longer emitted or read.
- [ ] Assess & close: Auth/session responses actively clear stale legacy cookies so older browsers converge on the new contract.

### Phase 10 — Reverse Proxy Requirements

- [ ] Assess & close: `X-Forwarded-Host`
- [ ] Assess & close: `X-Forwarded-Proto`
- [ ] Assess & close: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionFilter.kt`

### Phase 11 — Observability

- [ ] Assess & close: shell route wrappers log structured rejection details and return debug headers:
- [ ] Assess & close: `X-WA-AAS-CSRF-Audit-Mode`
- [ ] Assess & close: `X-WA-AAS-CSRF-Audit-Result`
- [ ] Assess & close: `X-WA-AAS-CSRF-Audit-Findings`
- [ ] Assess & close: `X-WA-AAS-CSRF-Request-Origin`
- [ ] Assess & close: backend filter logs blocked request reason and returns:
- [ ] Assess & close: `X-WA-AAS-CSRF-Backend-Result`
- [ ] Assess & close: `X-WA-AAS-CSRF-Backend-Reason`

### Phase 12 — Remaining Work

- [ ] Assess & close: Real browser verification on local, staging, and production.
- [ ] Assess & close: Proxy/header verification in each deployed environment.
- [ ] Assess & close: Optional reduction of the public mutation exemption list if any path no longer needs to be exempt.
- [ ] Assess & close: identify every browser mutation path and every place the backend accepts authenticated unsafe methods
- [ ] Assess & close: inventory `/backend/...` mutation endpoints
- [ ] Assess & close: inventory browser callers in:
- [ ] Assess & close: `apps/app-shell-app`
- [ ] Assess & close: subapps using `packages/libraries/platform/static-server`

### Phase 13 — What To Avoid

- [ ] Assess & close: relying on `SameSite=Lax` alone
- [ ] Assess & close: allowing wildcard authenticated browser origins
- [ ] Assess & close: duplicating origin allowlists across apps
- [ ] Assess & close: adding a second CSRF scheme for one app only
- [ ] Assess & close: trusting `Referer` as the primary control when `Origin` is available

### Phase 14 — Repo References

- [ ] Assess & close: `apps/app-shell-app/src/lib/api/micronaut.ts`
- [ ] Assess & close: `packages/libraries/platform/static-server/src/lib/api.ts`
- [ ] Assess & close: `packages/libraries/platform/app-shell/src/platform-events/runtime.ts`
- [ ] Assess & close: `scripts/config/ports.mjs`
- [ ] Assess & close: `apps/app-shell-app/src/lib/api/micronaut.test.ts`
- [ ] Assess & close: `packages/libraries/platform/static-server/src/lib/api.test.ts`

### Phase 15 — Recommended End State

- [ ] Assess & close: same-origin browser mutations only
- [ ] Assess & close: exact origin allowlist enforcement
- [ ] Assess & close: one CSRF cookie name
- [ ] Assess & close: one CSRF header name
- [ ] Assess & close: one backend validator
- [ ] Assess & close: one shared config source for allowed origins

### Phase 16 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/csrf-origin-strategy.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
