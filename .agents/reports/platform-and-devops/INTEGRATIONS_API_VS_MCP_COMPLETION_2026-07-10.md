# Integrations: API vs MCP — Completion Assessment

_Generated 2026-07-10. Companion to `INTEGRATIONS_INDEX_2026-07-10.md`. Answers: for every integration, how complete is the **API** wiring, and is there any **MCP** integration._

> **2026-07-26 update:** this report is preserved as historical report-lane evidence. The current durable Scrolls index is [INTEGRATION_API_MCP_STATUS_INDEX_2026-07-26.md](../../knowledge-base/Scrolls/indexes/INTEGRATION_API_MCP_STATUS_INDEX_2026-07-26.md), with work tracked in [INTEGRATIONS_API_VS_MCP_COMPLETION_2026_07_10_CHECKLIST_2026-07-23.md](../../Scrolls/checklists/INTEGRATIONS_API_VS_MCP_COMPLETION_2026_07_10_CHECKLIST_2026-07-23.md). Current corrections: the chat catalog now has 155 provider IDs / 153 credential-enabled providers; R2/S3 asset storage now has an S3-compatible adapter; a local DaVinci Resolve Codex MCP bridge exists as a repo tool; product-provider MCP remains planned/scaffolded rather than live; external-mcp-handler runtime invocation paths still have stale old-path references.

## TL;DR

- **API integrations: broad and genuinely deep.** ~30 live integrations, all **hand-rolled REST/HTTP clients** (no official vendor SDKs anywhere). Messaging/comms are the most mature (full two-way bridges); payments are the thinnest (single-charge clients).
- **MCP integrations: none in product code.** Nothing implements or consumes Model Context Protocol. The `@modelcontextprotocol/sdk` in the lockfile is transitive-only (via `openclaw` dev tool + `@google/genai` optional peer). The name `external-mcp-handler` is **aspirational** — it's a planner CLI that *generates MCP-shaped design artifacts* but runs no server. The chat-gateway `ChatToolRunService` is a bespoke function-calling runner, explicitly **not** MCP.

Completion legend: 🟢 FULL (complete for scope) · 🟡 PARTIAL (core path works, notable gaps) · 🟠 ONE-DIRECTION (webhook-only / read-only) · 🔴 STUB / disabled / policy-only · ⚪ credential-only scaffold (no runtime).

---

## MCP — detail

**Verdict: no repo-product MCP** (no server, no client, no third-party-wrapped-as-MCP).

| Thing | Path | What it actually is | State |
|---|---|---|---|
| `external-mcp-handler` | `services/chat/chat-service/external-mcp-handler/` | Node CLI that plans/scaffolds "external API and MCP integrations" — emits MCP-*shaped* artifacts (tool defs w/ `inputSchema`, resource `uriTemplate`s, manifest). **No MCP SDK dep.** Its own catalog says "providers should be marked mcp only after an MCP server exists." | `status: transitional` (module-catalog). Works as a planner; the MCP server it plans doesn't exist. |
| `ChatToolRun*` | `services/chat/chat-gateway/.../tools/ChatToolRunService.kt` (+ Controller/PackageRunner/Audit) | Bespoke tool-runner: runs bounded "service packages" (`llm-plugin`, `communication-matrix`, `external-mcp-handler`) as CLI subprocesses over `/backend/chat/tools/*`. Dry-run by default, live-gated, audited. **Not MCP** — homegrown function-calling gateway. | Live |
| Session MCP servers | harness only (`mcp__claude_ai_*`: Cloudflare, Figma, Gmail, PostHog) | Claude Code tooling, **not committed to the repo**. No `.mcp.json`; no `mcpServers` key in `.claude/settings*.json`. | N/A to product |
| `mcp-builder` skill | `.agents/models/claude/skills/mcp-builder/` | Skill for *building* MCP servers — a capability, not an integration. | N/A |

**If MCP is a goal:** the `external-mcp-handler` planner + the tool-runner are the natural foundation, but a real MCP server (transport + handshake) would be net-new. Nothing today speaks the protocol.

---

## API — completion matrix

### Payments & billing — thinnest layer (all hand-rolled, no SDKs)

| Provider | Implemented | Missing | Level |
|---|---|---|---|
| Square | `createPayment` (authCapture) + webhook verify | refund, void, capture, customer/card, subscription, invoice, payout, dispute | 🟡 PARTIAL |
| Authorize.Net | `createTransaction` (authCapture) | refund, void, capture, CIM/card-on-file, ARB, **webhook verifier** | 🟡 PARTIAL |
| NMI | `sale` | refund, void, capture, vault, recurring, **webhook verifier** | 🟡 PARTIAL |
| Stripe Connect | onboarding (create account + account_link + retrieve) + webhook verify + partial reconciliation ingest | **payout.\* ingestion + dispute-close ingestion are TODO** (service logic written but not wired to controller); fee amount hard-coded 0; country hard-coded US | 🟡 PARTIAL |
| Sezzle | webhook (`order.captured` → markPaid) + one order read | create session, capture API, refund | 🟠 WEBHOOK-ONLY |
| Paddle | webhook only (txn/subscription events) | **no outbound client at all** — no refund/txn creation | 🟠 WEBHOOK-ONLY |
| Plaid | read-only Balance + Transactions sync → finance snapshot | Link token / public-token exchange (onboarding), Auth/Identity, webhooks | 🟡 PARTIAL (read-only) |

> Note: Square/Authnet/NMI are all **single-charge** clients — no refund/void/capture. Authnet & NMI have **no in-package webhook verifier**. Stripe's payout/dispute state machines are fully coded but the webhook controller has explicit TODOs at `FinanceMerchantStripeWebhookController.kt:122-138`, so those events currently no-op.

### Messaging / comms — most mature (full two-way bridges) 🟢

| Provider | Level | Notes |
|---|---|---|
| Twilio | 🟢 FULL | Deepest integration (~3,500 LoC): SMS + Voice/TwiML + browser softphone JWT + billing + call logs + webhook sig verify |
| Google Calendar | 🟢 FULL | Full OAuth2 (auth-code + refresh) + event CRUD + change/CRM emit |
| Ably | 🟢 FULL | Server publish + scoped client-token auth (subscribe delegated to clients, correct) |
| Mailgun | 🟢 FULL | Send + inbound email + delivery/open/click event tracking + domain mgmt |
| Discord / Slack / Telegram / Teams / Messenger | 🟢 FULL | send + inbound webhook + signature verify (Teams incl. OAuth token exchange) |
| WhatsApp (Meta Cloud + Twilio) | 🟢 FULL | Text + media; two implementations |
| Infobip | 🟢 FULL | SMS/Email/WhatsApp/Voice + webhooks. Documented gap: WebRTC softphone/supervision out-of-scope |
| iMessage | 🟢 FULL | send + inbound via self-hosted relay (needs external relay) |
| Bland.ai | 🟢 FULL | Outbound AI-call initiation + result webhook (dialer model, no inbound) |
| LinkedIn | 🟢 FULL (poll) | post/comment/DM + inbound **poll-sync** (LinkedIn has no message webhook) |
| X / Twitter | 🟢 FULL (poll) | DM send + inbound **poll-sync** of dm_events |
| Gmail / MS Mailbox | 🟢 FULL inbound | Cursor-based read-only sync into chat. No send (send goes via Mailgun), no push/watch |

### AI / LLM 🟢

| Provider | Level | Notes |
|---|---|---|
| OpenAI / Gemini / Anthropic Claude (llm-plugin) | 🟢 FULL | Correct current endpoints; live + dry-run plan builder. No streaming, no tool-calling |
| OpenAI audio transcription | 🟢 FULL | Multipart upload + diarization (`gpt-4o-transcribe-diarize`) |

### CRM sync — all one-way pull → local Postgres snapshot (BETA tier) 🟡

No CRM writes back to the remote; all are on-demand manual-sync (no scheduling, no webhooks).

| Provider | Level | Notes |
|---|---|---|
| Salesforce | 🟡 one-way (strongest) | OAuth refresh-token + SOQL Account/Contact/Opportunity + full pagination |
| HubSpot | 🟡 one-way (strong) | Contacts/companies/deals + associations + cursor pagination (static token) |
| Intercom | 🟡 one-way (strong) | Contacts/companies/conversations + dual pagination. Gap: contact→company links never populated |
| Zendesk | 🟡 one-way | Orgs/users/tickets (basic auth) |
| Shopify | 🟡 one-way (rich, single-page) | Customers/orders/locations, order↔customer matching. No pagination (single page) |
| Pipedrive | 🟡 one-way (shallow) | Orgs/persons/deals, **no pagination** |
| GoHighLevel | 🟡 one-way (shallow) | Contacts + opportunities only — **no companies**, no pagination |

### Enrichment / conversions / infra

| Integration | Level | Notes |
|---|---|---|
| Contact/company/property enrichment (~15 providers) | 🟢 FULL | Real HTTP lookup + normalize + persist per provider (ZeroBounce, Hunter, Twilio Lookup, PDL, Proxycurl, Checkr, Persona, Certn, …) + SSRF guard |
| Conversions (Meta CAPI / GA4 / TikTok) | 🟢 FULL | Async emit, event_id dedup, PII hashing, config-gated |
| Conversion forwarding (Meta/Google Ads/LinkedIn/TikTok/Reddit/X/Snap/Pinterest/MS Ads) | 🟢 FULL | 9-platform async forwarder, click-id passthrough, per-provider `isReady()` |
| Cloudflare for SaaS (custom domains) | 🟢 FULL CRUD | create/get/delete custom hostname. Default-disabled by config |
| Airtable (runtime) | 🔴 DISABLED | All endpoints return **HTTP 410 GONE** — intentionally decommissioned in favor of Postgres snapshots. Live Airtable use is build-time tooling only |
| R2 / S3 asset storage | 🔴 POLICY-ONLY | Storage-class/lifecycle policies + validators exist; **no actual object-store client** (no upload/download/signed-URL) |

### Credential-only scaffolds — ⚪ config, no runtime (~130 providers)

From `ChatIntegrationProviderCatalog.kt` (STUB tier / "generic" catalog): stored credentials but **no runtime code**. Includes all workflow/iPaaS (Jira, Asana, Monday, ClickUp, Zapier, Make, Workato, n8n, Notion, Snowflake…), accounting/ERP (QuickBooks, Xero, NetSuite, Sage…), insurance, auto-lending, ad platforms, IDEs, and enrichment providers not yet consumed. **Zero-runtime + no credential storage:** Instagram, Facebook (routing "still pending").

---

## Readiness tiers (canonical — `IntegrationHealthController.kt`)

- **PRODUCTION (13):** ably, twilio, bland-ai, mailgun, slack, telegram, discord, teams, google-calendar, square, sezzle, paddle, authorize-net
- **BETA (8):** hubspot, salesforce, pipedrive, plaid, shopify, zendesk, intercom, gohighlevel
- **STUB (1 catch-all):** `generic-provider-catalog` — every provider without dedicated runtime

> Cross-registry caveat: the health controller's PRODUCTION set differs from `ChatIntegrationProviderCatalog.productionVisibleProviderIds` (12 chat bridges + ably). E.g. whatsapp/infobip/imessage/linkedin/x/messenger are production-visible chat bridges but not in the health controller's PRODUCTION list.

---

## Bottom line

- **API depth ranking:** comms/messaging (full two-way) > enrichment/conversions/calendar/Cloudflare (full) > CRM (one-way pull) > payments (single-charge/webhook-only) > Airtable-runtime/R2 (disabled/policy).
- **Biggest API gaps to close:** payment refund/void/capture (Square/Authnet/NMI), Authnet+NMI webhook verifiers, Stripe payout/dispute-close ingestion (logic already written), Plaid Link onboarding, CRM pagination (Pipedrive/GHL/Shopify) and two-way write-back, R2/S3 object-store client.
- **MCP:** nonexistent as a wired integration; only a planner CLI and a non-MCP tool-runner exist today.
