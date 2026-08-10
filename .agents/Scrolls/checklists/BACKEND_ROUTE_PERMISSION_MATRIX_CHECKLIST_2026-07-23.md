---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/backend-route-permission-matrix.md
source-basename: backend-route-permission-matrix.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/BACKEND_ROUTE_PERMISSION_MATRIX_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# BACKEND_ROUTE_PERMISSION_MATRIX — execution checklist

Source report: `backend-route-permission-matrix.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/backend-route-permission-matrix.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Backend Route Permission Matrix — sections: Auth Modes; Matrix; Required Follow-Up Tests; Known Gaps To Close.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/backend-route-permission-matrix.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Auth Modes

- [ ] Assess & close: `anonymous`: no session required; must have strict rate limits and generic errors.
- [ ] Assess & close: `public-token`: no session required; requires a high-entropy token, expiry where applicable, redacted logs, and sensitive-flow rate limits.
- [ ] Assess & close: `provider-webhook`: no user session; requires provider signature or shared webhook secret validation.
- [ ] Assess & close: `session`: requires `__Host-session` through `@SessionTokenValue` and `AuthenticatedSessionResolver`.
- [ ] Assess & close: `session+permission`: requires session plus an explicit organization/workspace permission check.
- [ ] Assess & close: `service-token`: no browser session; requires a configured service token header.

### Phase 3 — Required Follow-Up Tests

- [ ] Assess & close: Viewer/member users cannot call CRM, webhook, team, billing, finance, company-settings, or integration admin write routes.
- [ ] Assess & close: Cross-tenant object IDs return `403` or `404`.
- [ ] Assess & close: Public-token routes are rate limited by client address before expensive token lookup work.
- [ ] Assess & close: Provider-webhook routes fail closed when signatures or configured secrets are missing.
- [ ] Assess & close: Disabled Airtable sync routes stay disabled in production.

### Phase 4 — Known Gaps To Close

- [ ] Assess & close: Tracking pixel event ingestion still needs explicit body-size and schema validation tests.
- [ ] Assess & close: The matrix is maintained as documentation; a future quality script should generate route inventory drift from controller annotations.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/backend-route-permission-matrix.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
