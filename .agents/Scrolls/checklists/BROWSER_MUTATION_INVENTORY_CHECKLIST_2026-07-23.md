---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/browser-mutation-inventory.md
source-basename: browser-mutation-inventory.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/BROWSER_MUTATION_INVENTORY_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# BROWSER_MUTATION_INVENTORY — execution checklist

Source report: `browser-mutation-inventory.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/browser-mutation-inventory.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Browser Mutation Inventory — sections: Shared Browser Mutation Clients; Shell API Mutation Routes In Enforce Scope; Explicit Exceptions; Canonical Origin Source; Current Backend Enforcement; Operational Notes.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/browser-mutation-inventory.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Shared Browser Mutation Clients

- [ ] Assess & close: `apps/app-shell-app/src/lib/api/micronaut.ts`
- [ ] Assess & close: shell browser requests to same-origin `/backend/...`
- [ ] Assess & close: `packages/libraries/platform/static-server/src/lib/api.ts`
- [ ] Assess & close: subapp browser requests to same-origin `/backend/...`
- [ ] Assess & close: `packages/libraries/platform/app-shell/src/platform-events/runtime.ts`
- [ ] Assess & close: browser event writes to `/backend/platform-events`

### Phase 3 — Shell API Mutation Routes In Enforce Scope

- [ ] Assess & close: `apps/app-shell-app/src/app/api/auth/login/control_plane_route.ts`
- [ ] Assess & close: `apps/app-shell-app/src/app/api/square/checkout/control_plane_route.ts`
- [ ] Assess & close: `apps/app-shell-app/src/app/api/paddle/checkout/control_plane_route.ts`
- [ ] Assess & close: `apps/app-shell-app/src/app/api/whop/checkout/control_plane_route.ts`
- [ ] Assess & close: `apps/app-shell-app/src/app/api/sezzle/checkout/control_plane_route.ts`
- [ ] Assess & close: `apps/app-shell-app/src/app/api/authorizenet/checkout/control_plane_route.ts`
- [ ] Assess & close: `apps/app-shell-app/src/app/api/openai/chat-plugin/tools/control_plane_route.ts`
- [ ] Assess & close: `apps/app-shell-app/src/app/api/gemini/chat-plugin/tools/control_plane_route.ts`

### Phase 4 — Explicit Exceptions

- [ ] Assess & close: `apps/app-shell-app/src/app/api/csp-report/control_plane_route.ts`
- [ ] Assess & close: intentionally excluded because it is a reporting sink, not a user-driven authenticated mutation

### Phase 5 — Canonical Origin Source

- [ ] Assess & close: `scripts/config/ports.mjs`
- [ ] Assess & close: `PUBLIC_APP_ORIGIN`
- [ ] Assess & close: `getShellOrigin(...)`
- [ ] Assess & close: `getSubAppOrigin(...)`
- [ ] Assess & close: `getAllowedBrowserOrigins()`

### Phase 6 — Current Backend Enforcement

- [ ] Assess & close: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionFilter.kt`
- [ ] Assess & close: enforces origin and CSRF validation on authenticated unsafe `/backend/**` requests
- [ ] Assess & close: now emits structured rejection headers and logs blocked request reasons

### Phase 7 — Operational Notes

- [ ] Assess & close: Browser-authenticated mutations now assume only:
- [ ] Assess & close: `__Host-session`
- [ ] Assess & close: `__Host-wa_aas_csrf`
- [ ] Assess & close: Session refresh and auth responses actively clear stale legacy cookies:
- [ ] Assess & close: `session`
- [ ] Assess & close: `wa_aas_csrf`
- [ ] Assess & close: Reverse proxies must forward correct:
- [ ] Assess & close: `X-Forwarded-Host`

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/browser-mutation-inventory.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
