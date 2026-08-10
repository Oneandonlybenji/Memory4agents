# Chat App Provider-Capability Inventory (source-verified)

Date: 2026-07-11
Method: read-only source enumeration (no gateway compile). Every ✓ carries a `file:line` citation.
Satisfies inventory rows in `CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md` ("Provider support states as explicit capabilities" section).

## Authoritative source files
- Catalog: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationProviderCatalog.kt` (155 provider IDs in `providerIds`, lines 45–201)
- Runtime defaults: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationRuntimeCredentialsService.kt` (`defaultsFor`, lines 100–281)
- Backend production-visible source of truth: `ChatIntegrationProviderCatalog.kt:307` (`productionVisibleProviderIds = outboundBridgeProviderIds + "ably"`)
- Frontend production allowlist: `apps/chat-app/src/app/chat-config.ts:53-66` (`CHAT_PRODUCTION_BRIDGE_PROVIDER_IDS`)
- Frontend facade route allowlist: `apps/chat-app/src/app/api/backend/route-policy.ts:58` (`chat-outbound-message`)
- Owning module: `chat-gateway-service` (`module-catalog.yml:197-202`, owner `messaging-team`)

## Fully-wired chat channels (catalog + runtime default + controller + bridge + directory sync + frontend allow)
`twilio`, `whatsapp`, `mailgun`, `imessage`, `telegram`, `slack`, `teams`, `discord`, `messenger` — all ✓ across the row, present in both `CHAT_PRODUCTION_BRIDGE_PROVIDER_IDS` and `route-policy.ts`. `ably` is the realtime transport (token controller only, no chat bridge — expected). `linkedin`/`x` have outbound bridges but intentionally NO inbound webhook (`Catalog.kt:248-259` omits them).

## KEY FINDING — infobip is backend-complete but frontend-unreachable
`infobip` has the full backend stack: catalog (`Catalog.kt:133`), runtime default (`RuntimeCredentialsService.kt:120-132`), outbound controller + inbound webhook (`integrations/infobip/InfobipWebhookController.kt`), bridge, directory sync (`Catalog.kt:209,230`), and it IS in the backend's `productionVisibleProviderIds`. A doc comment at `Catalog.kt:305` states the frontend `CHAT_PRODUCTION_BRIDGE_PROVIDER_IDS` "must align to" this backend set.

But the frontend omits it on both allowlists (verified 2026-07-11):
- `apps/chat-app/src/app/chat-config.ts` — 0 matches for `infobip`.
- `apps/chat-app/src/app/api/backend/route-policy.ts` — 0 matches for `infobip`.

Net: the backend can send/receive Infobip chat messages, but the chat-app facade rejects `POST /backend/infobip/chat/{chatId}/messages` and never shows Infobip as production-visible. **Actionable frontend fix** (a follow-up, not part of this easy-wins pass): add `infobip` to `CHAT_PRODUCTION_BRIDGE_PROVIDER_IDS` and the `route-policy.ts` provider alternation to match the backend source of truth — or deliberately document why it stays hidden.

## Secondary findings
1. **gmail / microsoft-mail internal inconsistency:** `defaultsFor` has real branches for both (`RuntimeCredentialsService.kt:166-175`), but the catalog's own `runtimeDefaultsProviderIds` set (what `capabilitiesFor()` reads) omits them — the capability flag disagrees with the function it describes. Both are manual-sync-only providers (`ChatIntegrationManualSyncCatalog.kt:29-30`), no chat bridge.
2. **whop (by design, not a bug):** has `WhopWebhookController.kt` but is NOT a catalog provider ID — it appears only in the comment at `Catalog.kt:245` listing payment/commerce webhooks (square, paddle, sezzle, authorizenet, whop) that are *intentionally excluded* from `inboundWebhookProviderIds` because they are not chat-channel ingestion. So `supportsProvider("whop")=false` is correct.
3. **Payment/voice piggybackers:** `bland-ai` (voice), `square`/`authorizenet`/`paddle`/`sezzle`/`stripe` (payments), `plaid` (finance) sit in the catalog with real runtime defaults/controllers but are not chat channels. Confirms the catalog is a general integration registry, not chat-only.
4. **`instagram`/`facebook`** are explicitly in `unsupportedPlannedProviderIds` (`Catalog.kt:316-319`) — planned, credential storage excluded.

## Tail (~133 other catalog IDs)
`shopify`, `zendesk`, `intercom`, `salesforce`, `hubspot`, `sendgrid`, `amazon-ses`, `openai`/`claude`/`gemini`, enrichment/verification providers, etc. — all ✓ in catalog, ✗ runtime default (`defaultsFor` else → `emptyMap()`), ✗ chat controller/bridge/channel-directory, ✗ frontend allow. Directory-sync false friends: `ZendeskDirectorySyncService.kt` etc. sync CRM records via `ChatIntegrationManualSyncCatalog.kt`, NOT chat channels — do not count them in the chat channel-directory set (`Catalog.kt:206-220`).
