---
status: active
source-report: .agents/reports/platform-and-devops/INTEGRATIONS_REPORT_2026-07-10.md
source-basename: INTEGRATIONS_REPORT_2026-07-10.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/INTEGRATIONS_REPORT_2026_07_10_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# INTEGRATIONS_REPORT_2026_07_10 — execution checklist

Source report: `INTEGRATIONS_REPORT_2026-07-10.md` (`.agents/reports/platform-and-devops/INTEGRATIONS_REPORT_2026-07-10.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS Integrations Report — sections: 1. Executive summary; 2. Where integrations live (shell vs app); 3. API completion matrix; 4. Readiness tiers (canonical — IntegrationHealthController.kt); 5. MCP status; 6. Recommended next work (by impact); 7. Env vars.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/INTEGRATIONS_REPORT_2026-07-10.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. Executive summary

- [ ] Assess & close: **~30 live integrations**, every one a **hand-rolled REST/HTTP client** — no official vendor SDKs anywhere in the tree.
- [ ] Assess & close: **Depth by category:** messaging/comms are the most mature (full two-way bridges); enrichment, conversions, calendar and Cloudflare-for-SaaS are full; CRM syncs are one-way pulls; payments are the thinnest (single-charge clients).
- [ ] Assess & close: **~130 further providers are credential-only scaffolds** — config storage, no runtime.
- [ ] Assess & close: **MCP: none.** No product code implements or consumes Model Context Protocol. The `external-mcp-handler` is a planner CLI; `ChatToolRunService` is a bespoke (non-MCP) tool-runner.
- [ ] Assess & close: **Two backend homes:** buyer-facing card checkout + shell services live in `services/App-Shell/app-shell`; the messaging/CRM/LLM hub lives in `services/chat/chat-gateway` (+ `services/chat/chat-service` JS tools).

### Phase 3 — 2. Where integrations live (shell vs app)

- [ ] Assess & close: **Shell / platform-shared** (`services/App-Shell/**` backend, `apps/app-shell-app/platform/**` UI): payments (Square/Authnet/NMI selector, Stripe Connect payfac), Mailgun transactional email, server-side conversions, Cloudflare-for-SaaS, R2/S3 asset policy; shared UI packages apps mount themselves — `@wa-aas/department-chat`, `@wa-aas/hotkeys`, `@wa-aas/realtime`, notifications drawer, global search.
- [ ] Assess & close: **Chat service hub** (`services/chat/chat-gateway`): Ably + ~12 messaging channels, email/mailbox, Google Calendar, enrichment, 7 CRM syncs, Plaid, LLM tool packages.
- [ ] Assess & close: **App-level:** chat→Ably · crm→Twilio + CRM syncs + enrichment · finance→Airtable data + Stripe merchant UI + provider-switch admin · creative→Discord assets + swipe files + Airtable sync endpoint.

### Phase 4 — 4. Readiness tiers (canonical — IntegrationHealthController.kt)

- [ ] Assess & close: **PRODUCTION (13):** ably, twilio, bland-ai, mailgun, slack, telegram, discord, teams, google-calendar, square, sezzle, paddle, authorize-net
- [ ] Assess & close: **BETA (8):** hubspot, salesforce, pipedrive, plaid, shopify, zendesk, intercom, gohighlevel
- [ ] Assess & close: **STUB:** `generic-provider-catalog` catch-all (every provider without dedicated runtime)

### Phase 5 — 6. Recommended next work (by impact)

- [ ] Assess & close: **Payments hardening:** add refund/void/capture to Square/Authnet/NMI; add webhook verifiers for Authnet & NMI; wire Stripe's already-written payout/dispute-close service logic to `FinanceMerchantStripeWebhookController` (TODOs at lines 122-138).
- [ ] Assess & close: **Plaid Link onboarding** (token create + public-token exchange) so items can be self-provisioned.
- [ ] Assess & close: **CRM depth:** pagination for Pipedrive/GoHighLevel/Shopify; fix Intercom contact→company links; GoHighLevel companies; consider two-way write-back.
- [ ] Assess & close: **Assets:** implement the real R2/S3 object-store client behind the existing policy layer.
- [ ] Assess & close: **MCP (if desired):** stand up a real MCP server on top of the `external-mcp-handler` plans + tool-runner.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/INTEGRATIONS_REPORT_2026-07-10.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
