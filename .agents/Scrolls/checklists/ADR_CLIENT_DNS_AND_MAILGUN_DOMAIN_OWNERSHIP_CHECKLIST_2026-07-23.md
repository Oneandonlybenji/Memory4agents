---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-client-dns-and-mailgun-domain-ownership.md
source-basename: adr-client-dns-and-mailgun-domain-ownership.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/ADR_CLIENT_DNS_AND_MAILGUN_DOMAIN_OWNERSHIP_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# ADR_CLIENT_DNS_AND_MAILGUN_DOMAIN_OWNERSHIP — execution checklist

Source report: `adr-client-dns-and-mailgun-domain-ownership.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-client-dns-and-mailgun-domain-ownership.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** ADR: Client DNS And Mailgun Domain Ownership — sections: Decision; Consequences.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/CLOUDFLARE_FOR_SAAS_CLIENT_DNS_ONBOARDING_CHECKLIST.md` — 0/40 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-client-dns-and-mailgun-domain-ownership.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Consequences

- [ ] Assess & close: `company_custom_domains` stores DNS scope, landing-page purpose, generated DNS instructions, verification timestamps, and the published preview binding.
- [ ] Assess & close: Public custom hostnames resolve through verified active custom-domain rows and serve the existing published preview renderer.
- [ ] Assess & close: `client_email_domains` tracks Mailgun subdomain setup for SPF, DKIM, MX, tracking, and inbound route status.
- [ ] Assess & close: Inbound Mailgun replies resolve owner/workspace from verified `client_email_domains`; static `MAILGUN_INBOUND_OWNER_USER_ID` remains fallback only.
- [ ] Assess & close: Subdomains are v1 default. Apex is gated by preflight. Full DNS delegation remains a managed-service runbook.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-client-dns-and-mailgun-domain-ownership.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
