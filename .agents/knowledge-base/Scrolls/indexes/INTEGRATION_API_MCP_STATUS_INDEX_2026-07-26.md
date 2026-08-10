# Integration API/MCP Status Index - 2026-07-26

## Answer

The repo already had report-lane integration inventories from 2026-07-10, but they were not a current durable Scrolls index and several findings have drifted. This file is the current source-backed index for integration API status and MCP status.

- Prior API/MCP report: [INTEGRATIONS_API_VS_MCP_COMPLETION_2026-07-10.md](../../../reports/platform-and-devops/INTEGRATIONS_API_VS_MCP_COMPLETION_2026-07-10.md)
- Prior broad index: [INTEGRATIONS_INDEX_2026-07-10.md](../../../reports/platform-and-devops/INTEGRATIONS_INDEX_2026-07-10.md)
- Prior integration report: [INTEGRATIONS_REPORT_2026-07-10.md](../../../reports/platform-and-devops/INTEGRATIONS_REPORT_2026-07-10.md)
- Active work record: [INTEGRATIONS_API_VS_MCP_COMPLETION_2026_07_10_CHECKLIST_2026-07-23.md](../../../Scrolls/checklists/INTEGRATIONS_API_VS_MCP_COMPLETION_2026_07_10_CHECKLIST_2026-07-23.md)

## Proof Boundary

This is source-backed proof only. It does not prove live vendor API reachability, current credentials, provider-side webhook delivery, authenticated `/backend/integrations/health` output, browser UI behavior, public deployment, or control-plane state. Do not mark a provider "working in production" from this index alone.

## Current Source Counts

| Surface | Current status |
| --- | --- |
| App-Shell integration health registry | 13 production providers, 8 beta providers, 1 stub catch-all in [IntegrationHealthController.kt](../../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/health/IntegrationHealthController.kt). |
| Chat provider catalog | 155 provider IDs in [ChatIntegrationProviderCatalog.kt](../../../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationProviderCatalog.kt). |
| Credential storage | 153 credential-enabled providers; `instagram` and `facebook` remain unsupported planned providers. |
| Runtime defaults | 19 providers have environment-backed runtime default branches. |
| Chat/realtime production-visible providers | 13: `twilio`, `whatsapp`, `infobip`, `mailgun`, `imessage`, `telegram`, `slack`, `teams`, `discord`, `messenger`, `linkedin`, `x`, `ably`. |
| Outbound chat bridges | 12 providers have backend outbound bridge support. |
| Inbound chat webhooks | 10 providers have chat-channel inbound webhook ingestion. |
| Delivery status callbacks | 5 providers have async outbound delivery-status pipelines. |
| Manual sync | 12 providers in [ChatIntegrationManualSyncRegistry.kt](../../../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationManualSyncRegistry.kt): `zendesk`, `intercom`, `salesforce`, `hubspot`, `pipedrive`, `gohighlevel`, `shopify`, `plaid`, `x`, `linkedin`, `gmail`, `microsoft-mail`. |

Health registry production list: `ably`, `twilio`, `bland-ai`, `mailgun`, `slack`, `telegram`, `discord`, `teams`, `google-calendar`, `square`, `sezzle`, `paddle`, `authorize-net`.

Health registry beta list: `hubspot`, `salesforce`, `pipedrive`, `plaid`, `shopify`, `zendesk`, `intercom`, `gohighlevel`.

Cross-registry caveat: health uses `authorize-net`, while chat credential/runtime defaults use `authorizenet`. Health production status also does not include several chat production-visible providers: `whatsapp`, `infobip`, `imessage`, `linkedin`, `x`, and `messenger`.

## Status Vocabulary

| Status | Meaning |
| --- | --- |
| API runtime | Source has a provider-specific controller/client/webhook/sync path. |
| API planner | Tooling generates plans or artifacts for API work; it is not itself a live provider integration. |
| MCP planner | Tooling generates MCP-shaped plans/manifests/resources, but does not speak MCP. |
| MCP repo tool | Repo-owned MCP bridge for local Codex/operator tooling. |
| MCP planned contract | UI or content contracts can describe MCP, but no live protocol endpoint is proven. |
| Credential-only catalog | Credentials can be stored, but no provider-specific runtime was found for the user workflow being assessed. |

## API Status By Family

| Family | Source-backed status |
| --- | --- |
| Messaging and comms | Strongest layer. Chat catalog shows 12 outbound bridges, 10 inbound chat webhooks, 5 delivery-status callback pipelines, plus Ably realtime. Providers include Twilio, WhatsApp, Infobip, Mailgun, iMessage, Telegram, Slack, Teams, Discord, Messenger, LinkedIn, X, and Ably. |
| Calendar | Google Calendar remains production in the health registry with OAuth/events/freebusy support. |
| CRM, support, commerce sync | Beta one-way/manual-sync layer. Manual sync covers HubSpot, Salesforce, Pipedrive, GoHighLevel, Shopify, Zendesk, Intercom, Plaid, X, LinkedIn, Gmail, and Microsoft Mail. No source proof here of two-way CRM write-back. |
| Payments and billing | Partial. Health marks Square, Sezzle, Paddle, and Authorize.Net production, but the older payment-depth gaps still need focused runtime/test closure: refund/void/capture breadth, Stripe payout/dispute-close ingestion, Plaid Link onboarding, and webhook-verifier parity. |
| AI and LLM | Prior source report found hand-rolled OpenAI/Gemini/Claude and OpenAI transcription API clients. This pass did not re-run live model calls. |
| Enrichment and conversions | Prior source report found real HTTP lookup/forwarding paths for enrichment and conversion providers. This pass did not re-run provider calls. |
| Airtable runtime | Prior report says live Airtable runtime endpoints are intentionally gone in favor of Postgres snapshots; this pass found Airtable workflow validation and tool/planner surfaces, not proof of restored live Airtable runtime. |
| R2/S3 asset storage | The July 10 "policy-only" finding is stale. Current source has [AssetObjectStorageAdapter](../../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/assets/AssetObjectStorage.kt), local-dev storage, and S3-compatible `r2`/`s3` upload/metadata/open/presigned URL behavior. This index does not prove a live bucket is configured. |
| API planning tools | [external-api-handler](../../../../services/crm/crm-service/external-api-handler/src/catalog.js) is a dry-run-first direct API/webhook planner; it does not write tenant backend state by itself. |

## MCP Status Map

| Surface | Status |
| --- | --- |
| Product/provider MCP server or client | No live product-provider MCP server/client was found in the inspected source. |
| `external-mcp-handler` | MCP planner/scaffolder only. [planner.js](../../../../services/chat/chat-service/external-mcp-handler/src/planner.js) emits MCP-shaped tools/resources/manifests for integrations with `connectionMethods` including `mcp`, but the package has no live MCP transport/server proof. |
| Chat tool runner | [ChatToolRunService.kt](../../../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/tools/ChatToolRunService.kt) is a bespoke subprocess runner for service packages, not MCP. |
| CRM ops integration planner UI | [integrations-page-logic.ts](../../../../apps/crm-app/src/features/ops/pages/integrations-page-logic.ts) can route `mcp` providers to `external-mcp-handler` and build dry-run MCP manifests. This is planner UI support, not protocol proof. |
| App Shell integration contracts | [shellIntegrationContract.ts](../../../../apps/app-shell-app/platform/app-shell/src/integrations/shellIntegrationContract.ts) marks MCP as planned catalog metadata for future tool/resource exposure. |
| CRM automation `mcp_server` step | [CrmAutomationRuntime.kt](../../../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationRuntime.kt) validates allowlisted `mcp_server` workflow steps, but that is not proof of a configured MCP server. |
| Signal connector Gmail | [registry.js](../../../../services/crm/crm-service/signal-connectors/src/registry.js) has a `transport: "mcp"` Gmail stub with notes that MCP is unreliable for headless/cron. |
| DaVinci Resolve MCP | A repo-owned local Codex MCP stdio bridge exists at [davinci-resolve-mcp.mjs](../../../../services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs). It is a local operator/media tool, not a product-provider integration. Live use requires Resolve open and scripting enabled. |
| Lockfile MCP SDK | `@modelcontextprotocol/sdk` appears via dependency graph, but this index did not find committed product-provider MCP usage from that alone. |

## Drift And Gaps

| Gap | Evidence / action |
| --- | --- |
| Stale external MCP handler paths | `ChatToolRunService.kt`, `ServiceRunHandlers.kt`, and `ChatToolRunServiceTest.kt` still reference `services/chat/external-mcp-handler/src/index.js`, while `module-catalog.yml` points to `services/chat/chat-service/external-mcp-handler`. Fixing this is code work outside this status-index pass. |
| Product-provider MCP remains unproven | Keep product MCP status as planned/scaffolded until a real server/client, handshake, transport, and live tool/resource smoke exist. |
| `authorize-net` / `authorizenet` ID drift | Normalize health and credential/runtime catalog IDs or document the intentional aliasing. |
| Payment depth remains mixed | Payments need focused refund/void/capture, webhook-verifier, Stripe payout/dispute, and Plaid onboarding proof before being marked full. |
| CRM sync is mostly one-way | Manual sync exists for 12 providers, but write-back/scheduling/provider-webhook proof remains separate. |
| Runtime proof missing | Run authenticated health/API/browser/provider checks before making production-working claims. |

## Next Verification Lanes

| Lane | Suggested proof |
| --- | --- |
| Source index | `bun run index:check:write`; `git diff --check` on changed files. |
| Handler package | `bun run --cwd services/chat/chat-service/external-mcp-handler test:unit`; `bun run --cwd services/chat/chat-service/external-mcp-handler smoke`. |
| API health | Authenticated `/backend/integrations/health` plus provider-specific credential/webhook checks. |
| MCP local tool | `bun --no-install services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs --check`; MCP stdio initialize/tools-list smoke. |
| Product-provider MCP | Net-new server/client proof: handshake, list tools/resources, invoke tool, auth isolation, audit trail. |
