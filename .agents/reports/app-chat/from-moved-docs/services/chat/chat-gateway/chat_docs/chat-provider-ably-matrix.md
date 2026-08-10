# Chat Provider Ably Matrix

Last reviewed: 2026-04-29

This matrix tracks how each chat provider persists messages and publishes realtime updates through Ably. The intended contract is:

- Persist durable chat messages in `chat_messages` first.
- Publish Ably `message` events with stable `clientMessageId` and `externalMessageId`.
- Publish Ably `message-status` events when provider delivery state changes.
- Treat Ably as realtime fanout, not the source of truth.

## Realtime Event Contract

| Event | Producer | Required payload fields | Purpose |
| --- | --- | --- | --- |
| `message` | Browser or gateway provider bridge | `content`, `senderId`, `senderName`, `senderInitials`, `sentAt`, `clientMessageId`, `externalMessageId`, `deliveryStatus`, `providerStatus`, `deliveryError` | Live message fanout and optimistic-message reconciliation. |
| `message-status` | Gateway webhook/status handlers | `clientMessageId`, `externalMessageId`, `deliveryStatus`, `providerStatus`, `deliveryError` | Delivery-state reconciliation without duplicating message rows. |

## Provider Matrix

| Provider | Outbound path | Inbound/sync path | Status path | Ably coverage | Remaining gaps |
| --- | --- | --- | --- | --- | --- |
| Internal chat | `POST /backend/chat/chats/{chatId}/messages` plus browser publish | N/A | Persisted refresh fallback | Gateway now publishes `message` after persistence for trusted backend-created internal messages; browser publish remains compatible. | None for message lifecycle. |
| Mailgun | `MailgunChatBridgeService.sendMessage` | `MailgunChatBridgeService.ingestInboundEmail` | `MailgunEventIngestionService.ingest` | Outbound/inbound publish `message`; inbound attachment metadata is stored as chat attachments and included in Ably; events publish `message-status`; failure logs are present. | Inbound attachment media is referenced by Mailgun URL only; no gateway media download/proxy yet. |
| Twilio SMS | `TwilioChatBridgeService.sendMessage` | `TwilioChatBridgeService.ingestInboundSms` | `TwilioChatBridgeService.updateOutboundMessageStatus` | Outbound/inbound publish `message`; inbound MMS media URLs are stored as chat attachments and included in Ably; status callback publishes `message-status`; failure logs are present. | Inbound MMS media is referenced by provider URL only; no gateway media download/proxy yet. |
| Twilio Voice | Browser/outbound call services create call logs | `TwilioChatBridgeService.ingestInboundCall` | `TwilioCallLogService` for call/recording status | Inbound call chat item publishes `message` with call context. | Call status updates update call logs, not chat message status. |
| WhatsApp via Twilio | `TwilioWhatsAppChatBridgeService.sendMessage` | `TwilioWhatsAppChatBridgeService.ingestInboundWhatsApp` | `TwilioWhatsAppChatBridgeService.updateOutboundTwilioMessageStatus` | Outbound/inbound publish `message`; inbound media URLs are stored as chat attachments and included in Ably; status callback publishes `message-status`; failure logs are present. | Inbound media is referenced by provider URL only; no gateway media download/proxy yet. |
| WhatsApp Cloud / Meta | `TwilioWhatsAppChatBridgeService.sendMessage` when Meta selected | `TwilioWhatsAppChatBridgeService.ingestInboundMetaWhatsApp` | `TwilioWhatsAppChatBridgeService.updateOutboundMetaMessageStatus` | Outbound/inbound publish `message`; inbound media ids are stored as chat attachments and included in Ably; status callback publishes `message-status`; failure logs are present. | Meta inbound media stores provider media ids only; no gateway media download/proxy yet. |
| iMessage | `IMessageChatBridgeService.sendMessage` | `IMessageChatBridgeService.ingestInboundMessage` | `IMessageChatBridgeService.updateOutboundMessageStatus` | Outbound/inbound publish `message`; inbound and outbound confirmations include attachment payloads; status publishes `message-status`. | None for current Ably lifecycle. |
| Slack | `SlackChatBridgeService.sendMessage` | `SlackChatBridgeService.ingestInboundEvent` | None available | Outbound/inbound publish `message` with stable ids and delivery metadata; inbound file URLs are stored as chat attachments and included in Ably. | Slack private media URLs may require authenticated proxy/download; no provider delivery-status webhook. |
| Telegram | `TelegramChatBridgeService.sendMessage` | `TelegramChatBridgeService.ingestInboundUpdate` | None available | Outbound/inbound publish `message` with stable ids and delivery metadata; inbound file ids are stored as chat attachments and included in Ably. | Telegram media stores provider file ids only; no gateway file lookup/download yet. No provider delivery-status webhook. |
| Discord | `DiscordChatBridgeService.sendMessage` | `DiscordChatBridgeService.ingestInboundEvent` | None available | Outbound/inbound publish `message`; inbound persists `ablyMessageId`; inbound attachment URLs are stored and included in Ably. | No provider delivery-status webhook. |
| Teams | `TeamsChatBridgeService.sendMessage` | `TeamsChatBridgeService.ingestInboundEvent` | None available | Outbound/inbound publish `message`; inbound persists `ablyMessageId`; inbound attachment URLs are stored and included in Ably. | Teams media URLs may require authenticated proxy/download; no provider delivery-status webhook. |
| LinkedIn | `LinkedInChatBridgeService.sendMessage` | `LinkedInInboundSyncService.syncPostThreads` | Sync only | Outbound send publishes `message`; inbound synced comments publish `message` with stable ids and delivery metadata. | No realtime webhook; relies on sync. Attachments unsupported. |
| X | `XChatBridgeService.sendMessage` | `XInboundSyncService.syncInboundMessages` | Sync only | Outbound send publishes `message`; inbound synced DMs publish `message` with stable ids and delivery metadata; inbound media/card ids are stored as chat attachments and included in Ably. | No realtime webhook; relies on sync. X media stores provider ids only; no media expansion/download yet. |

## Current Open Risks

| Area | Risk | Recommended follow-up |
| --- | --- | --- |
| Inbound media | Provider attachment references are now persisted for Mailgun, Twilio MMS, Twilio WhatsApp, Meta WhatsApp, Slack, Telegram, Discord, Teams, and X. Some providers still expose private URLs or ids rather than directly renderable public media URLs. LinkedIn comment sync still has no media surface in the current model. | Add provider-specific media download/proxy for private URLs and provider ids, especially Mailgun, Meta WhatsApp, Slack, Telegram, Teams, and X. |
| Delivery statuses | Slack, Telegram, Discord, Teams, LinkedIn, and X do not emit `message-status` because no status webhook/sync is implemented. | Add provider status ingestion only where the upstream provider exposes useful delivery/read state. |
| Test suite | Full gateway tests currently fail at test compilation because unrelated Airtable frontend tests need `localSnapshotFallbackEnabled`. | Fix those constructors so provider-focused test runs can execute end to end. |

## Files Of Interest

| Area | Files |
| --- | --- |
| Ably auth/publish | `integrations/ably/AblyAuthService.kt`, `integrations/ably/AblyChatPublisher.kt` |
| Durable chat storage | `chat/ChatRepository.kt`, `chat/ChatService.kt` |
| Browser realtime client | `apps/chat-app/src/app/contexts/AblyChatContext.tsx`, `apps/chat-app/src/features/chat-runtime/hooks/useAblyChannel.ts` |
| Provider bridges | `integrations/*/*ChatBridgeService.kt`, `integrations/*/*InboundSyncService.kt` |
