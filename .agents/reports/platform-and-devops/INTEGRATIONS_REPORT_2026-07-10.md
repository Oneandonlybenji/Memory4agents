# WA-AAS Integrations Report

_2026-07-10 · Consolidated from the integration index and the API-vs-MCP completion assessment. Companion files: `INTEGRATIONS_INDEX_2026-07-10.md`, `INTEGRATIONS_API_VS_MCP_COMPLETION_2026-07-10.md`. Env template: `../../env-templates/integrations.env.example` (see §7)._

## 1. Executive summary

- **~30 live integrations**, every one a **hand-rolled REST/HTTP client** — no official vendor SDKs anywhere in the tree.
- **Depth by category:** messaging/comms are the most mature (full two-way bridges); enrichment, conversions, calendar and Cloudflare-for-SaaS are full; CRM syncs are one-way pulls; payments are the thinnest (single-charge clients).
- **~130 further providers are credential-only scaffolds** — config storage, no runtime.
- **MCP: none.** No product code implements or consumes Model Context Protocol. The `external-mcp-handler` is a planner CLI; `ChatToolRunService` is a bespoke (non-MCP) tool-runner.
- **Two backend homes:** buyer-facing card checkout + shell services live in `services/App-Shell/app-shell`; the messaging/CRM/LLM hub lives in `services/chat/chat-gateway` (+ `services/chat/chat-service` JS tools).

## 2. Where integrations live (shell vs app)

- **Shell / platform-shared** (`services/App-Shell/**` backend, `apps/app-shell-app/platform/**` UI): payments (Square/Authnet/NMI selector, Stripe Connect payfac), Mailgun transactional email, server-side conversions, Cloudflare-for-SaaS, R2/S3 asset policy; shared UI packages apps mount themselves — `@wa-aas/department-chat`, `@wa-aas/hotkeys`, `@wa-aas/realtime`, notifications drawer, global search.
- **Chat service hub** (`services/chat/chat-gateway`): Ably + ~12 messaging channels, email/mailbox, Google Calendar, enrichment, 7 CRM syncs, Plaid, LLM tool packages.
- **App-level:** chat→Ably · crm→Twilio + CRM syncs + enrichment · finance→Airtable data + Stripe merchant UI + provider-switch admin · creative→Discord assets + swipe files + Airtable sync endpoint.

## 3. API completion matrix

Legend: 🟢 FULL · 🟡 PARTIAL · 🟠 one-direction · 🔴 disabled/policy-only · ⚪ credential-only scaffold.

### Payments (all hand-rolled, no SDKs)
| Provider | Implemented | Missing | Level |
|---|---|---|---|
| Square | charge (authCapture) + webhook verify | refund, void, capture, customer/card, subscription, payout, dispute | 🟡 |
| Authorize.Net | charge (authCapture) | refund, void, capture, CIM, ARB, **webhook verifier** | 🟡 |
| NMI | sale | refund, void, capture, vault, recurring, **webhook verifier** | 🟡 |
| Stripe Connect | onboarding (account + link + retrieve) + webhook verify + partial reconcile | **payout.\* + dispute-close ingestion (TODO)**; fee hard-coded 0; country hard-coded US | 🟡 |
| Sezzle | webhook (order.captured) + one order read | session create, capture, refund | 🟠 |
| Paddle | webhook only | **no outbound client at all** | 🟠 |
| Plaid | read-only Balance + Transactions | Link onboarding, token exchange, webhooks | 🟡 |

### Messaging / comms — 🟢 FULL two-way bridges
Twilio (deepest — SMS/voice/softphone/billing/call-logs), Ably, Mailgun (send+inbound+events), Discord, Slack, Telegram, Teams (OAuth), Messenger, WhatsApp (Meta+Twilio, media), Infobip (WebRTC softphone out-of-scope), iMessage (relay), Bland.ai (outbound dialer), LinkedIn & X (full via polling — no message webhook), Gmail/MS Mailbox (read-only inbound sync), Google Calendar (full OAuth + CRUD).

### AI / LLM — 🟢 FULL
OpenAI / Gemini / Anthropic Claude chat completions (live + dry-run; no streaming/tools). OpenAI audio transcription with diarization.

### CRM sync — 🟡 one-way pull → Postgres snapshot (BETA)
Salesforce (strongest, OAuth refresh + pagination) · HubSpot (strong) · Intercom (strong, contact→company link gap) · Zendesk · Shopify (rich mapping, single-page) · Pipedrive (shallow, no pagination) · GoHighLevel (shallow, no companies). None write back; none use webhooks.

### Enrichment / conversions / infra
🟢 Enrichment (~15 providers, persisted, SSRF-guarded) · 🟢 Conversions (Meta/GA4/TikTok emitter + 9-platform forwarder) · 🟢 Cloudflare-for-SaaS (custom-hostname CRUD) · 🔴 Airtable runtime (all endpoints 410 GONE by design) · 🔴 R2/S3 (policy/validation only, no object-store client).

### Credential-only scaffolds — ⚪ (~130)
Jira, Asana, Monday, ClickUp, Zapier, Make, Workato, n8n, Notion, Snowflake; accounting/ERP (QuickBooks, Xero, NetSuite, Sage…); insurance; auto-lending; ad platforms; IDEs; plus enrichment providers not yet consumed. Zero-runtime + no credential storage: Instagram, Facebook.

## 4. Readiness tiers (canonical — `IntegrationHealthController.kt`)
- **PRODUCTION (13):** ably, twilio, bland-ai, mailgun, slack, telegram, discord, teams, google-calendar, square, sezzle, paddle, authorize-net
- **BETA (8):** hubspot, salesforce, pipedrive, plaid, shopify, zendesk, intercom, gohighlevel
- **STUB:** `generic-provider-catalog` catch-all (every provider without dedicated runtime)

## 5. MCP status
No repo-product MCP (server, client, or third-party-wrapped-as-MCP). `@modelcontextprotocol/sdk` in the lockfile is transitive-only. `services/chat/chat-service/external-mcp-handler/` **plans** MCP-shaped artifacts but runs no server (`status: transitional`). `ChatToolRunService.kt` is a homegrown function-calling runner, not MCP. Session MCP servers (Figma/Gmail/PostHog/Cloudflare) are Claude Code harness tooling — no `.mcp.json` in the repo.

## 6. Recommended next work (by impact)
1. **Payments hardening:** add refund/void/capture to Square/Authnet/NMI; add webhook verifiers for Authnet & NMI; wire Stripe's already-written payout/dispute-close service logic to `FinanceMerchantStripeWebhookController` (TODOs at lines 122-138).
2. **Plaid Link onboarding** (token create + public-token exchange) so items can be self-provisioned.
3. **CRM depth:** pagination for Pipedrive/GoHighLevel/Shopify; fix Intercom contact→company links; GoHighLevel companies; consider two-way write-back.
4. **Assets:** implement the real R2/S3 object-store client behind the existing policy layer.
5. **MCP (if desired):** stand up a real MCP server on top of the `external-mcp-handler` plans + tool-runner.

## 7. Env vars
See the integration env template at `.agents/reports/env-templates/integrations.env.example` — every variable grouped by integration and annotated with completion status, so you can see exactly what to fill in for each completed integration and what is scaffold-only. (Generated in the same pass as this report.)
