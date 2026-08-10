---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/production-startup-guardrails.md
source-basename: production-startup-guardrails.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/PRODUCTION_STARTUP_GUARDRAILS_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# PRODUCTION_STARTUP_GUARDRAILS — execution checklist

Source report: `production-startup-guardrails.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/production-startup-guardrails.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Production Startup Guardrails — sections: Enforced Checks; Red-Team Validation.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/production-startup-guardrails.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Enforced Checks

- [ ] Assess & close: `AUTH_CSRF_SIGNING_SECRET` must be non-development and at least 32 characters.
- [ ] Assess & close: `auth.session.cookie-secure` must be true.
- [ ] Assess & close: `CHAT_INTEGRATION_SECRETS_MASTER_KEY` must be configured so saved integration credentials are encrypted.
- [ ] Assess & close: `finance.ingestion.token` must be at least 32 characters when finance ingestion is enabled.
- [ ] Assess & close: Provider webhook verification cannot be disabled in production for Mailgun, Twilio, WhatsApp, iMessage, Slack, or Telegram.
- [ ] Assess & close: Configured inbound webhook URLs must have matching strong signing secrets for Mailgun, Twilio, Square, Authorize.net, Paddle, Sezzle, and Telegram.
- [ ] Assess & close: Configured inbound owners for iMessage or Slack must have matching strong verification/signing secrets.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/production-startup-guardrails.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
