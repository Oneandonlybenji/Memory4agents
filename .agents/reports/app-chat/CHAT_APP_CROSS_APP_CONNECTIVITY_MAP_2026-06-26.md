# Chat App — Cross-App Connectivity & Ingestion Map

**Date:** 2026-06-26
**Scope:** How the chat app communicates with other app surfaces and ingests their information.
**Method:** Read-only source trace of `apps/chat-app/`, `services/chat/chat-gateway/`, shared contracts, and `launch/boundaries.yml`. Paths and route tables verified against the current tree.

---

## TL;DR — the mental model

Chat is **not** a peer that messages other apps over a network. It is a **monolithic gateway** (`chat-gateway`, a single Micronaut/Kotlin JVM) that has CRM, Creative, and Projects domains **compiled inside it**, reads them as live in-process data, ingests the outside world via **provider webhooks**, and pushes to the browser via **Ably**. An aspirational Redpanda/Temporal event bus is wired but not yet consumed.

Three takeaways:
1. "Chat talks to CRM/Projects/Creative" = an **in-process Kotlin method call**, not REST or events. Those domains are part of the same fat JAR.
2. Real-time *into* the browser is **Ably only**. Everything else (CRM, Projects) is **polled**.
3. The async event bus (Redpanda) is **publish-only and config-gated** — no consumers exist in this codebase.

---

## 1. Where chat lives

**Frontend** — `apps/chat-app/` (Next.js). Owner: `messaging-team`, status: `transitional`.
- Entry: `apps/chat-app/src/app/App.tsx`, `src/app/layout.next.tsx`
- Features: `apps/chat-app/src/features/` (`chat-data`, `chat-runtime`, `crm`, `projects`, `billing`, `calendar`, `phone`, `assistant`, `integrations`, `tenancy`, …)
- **All** backend traffic funnels through one proxy: `apps/chat-app/src/app/api/backend/[...backendPath]/proxy.ts` — enforces CSRF + method + allowlist, then forwards to `INTERNAL_API_BASE_URL` (default `http://127.0.0.1:8080`).
- Allowlist of permitted backend routes: `apps/chat-app/src/app/api/backend/route-policy.ts`

**Backend (single JVM)** — `services/chat/chat-gateway/`. Entry: `src/main/kotlin/chat/gateway/Application.kt`.
- Node tool plugins (invoked via service-run routes): `services/chat/chat-service/{llm-plugin, communication-matrix, external-mcp-handler, chatgpt-sync-pipeline}`

---

## 2. The gateway aggregation model

`chat-gateway` compiles many domains into **one fat JAR**:

| Aggregated module | Path | How included |
|---|---|---|
| App Shell (auth, session, profile, prefs, company settings, platform events, assets, billing) | `services/App-Shell/app-shell` | Gradle `:app-shell` project dep |
| Customer Success | `services/customer-success/customer-success-service` | Gradle module |
| Legal | `services/legal/legal-service` | Gradle module |
| Product | `services/product/product-service` | Gradle module |
| Tech | `services/tech/tech-service` | Gradle module |
| Game | `services/game/game-service` | Gradle module |
| **CRM** (controllers + writes) | `services/crm/crm-service` | `kotlin.srcDirs` (source-level) |
| **Creative** | `services/creative/creative-service` | `kotlin.srcDirs` |
| **Projects** | `services/project-management/project-mangement-service` | `kotlin.srcDirs` |
| **Product Orders** | `services/product/product-service/orders` | `kotlin.srcDirs` |

Key files:
- `services/chat/chat-gateway/settings.gradle.kts` — module includes
- `services/chat/chat-gateway/build.gradle.kts` — `kotlin.sourceSets.main.kotlin.srcDirs(...)` for the source-level domain trees

> CRM, Creative, and Projects are flagged in the gateway README as living here **transitionally**, pending approved backend splits.

**Registered `/backend/*` prefixes** (from `@Controller` annotations): `ably`, `airtable`, `authorizenet`, `bland-ai`, `chat`, `chat-app`, `chat/attachments`, `chat/notifications`, `chat/tools`, `crm`, `crm/docker-inventory`, `discord`, `front-end/public/lead-caravan/chat`, `google-calendar`, `imessage`, `infobip`, `linkedin`, `mailgun`, `messenger`, `paddle`, `projects`, `sezzle`, `slack`, `square`, `teams`, `telegram`, `twilio`, `whatsapp`, `whop`, `x` — plus all App-Shell routes (`auth`, `session`, `platform-events`, `assets`, `service-runs`, …).

---

## 3. How chat INGESTS information

### A. External provider webhooks (push, from outside the product)
Each channel registers an inbound webhook at `/backend/<provider>/webhooks/...`; the gateway handles it synchronously and writes to shared Postgres. These routes are **not** on the frontend allowlist — provider servers hit them directly.

| Provider | Route prefix | Controller |
|---|---|---|
| Twilio SMS/Voice | `/backend/twilio/webhooks/sms`, `/voice`, `/call-status` | `integrations/twilio/TwilioWebhookController.kt` |
| WhatsApp | `/backend/whatsapp/webhooks/messages`, `/meta` | `integrations/twilio/TwilioWhatsAppWebhookController.kt` |
| Mailgun (email) | `/backend/mailgun/webhooks/inbound`, `/events` | `integrations/mailgun/MailgunWebhookController.kt` |
| Slack | `/backend/slack/webhooks/inbound/{scope}/{key}` | `integrations/slack/SlackController.kt` |
| Discord / Teams / Telegram | `/backend/<p>/webhooks/inbound/{scope}/{key}` | respective controllers |
| iMessage | `/backend/imessage/webhooks/inbound`, `/status` | `integrations/imessage/IMessageController.kt` |
| Messenger | `/backend/messenger/webhooks/inbound/{scope}/{key}` | `integrations/messenger/MessengerController.kt` |
| LeadCaravan web widget | `/backend/front-end/public/lead-caravan/chat/messages` | `integrations/webchat/LeadCaravanChatController.kt` |
| Payments (Whop/Paddle/Square/AuthorizeNet/Sezzle) | `/backend/whop`, `/paddle`, … | per-provider controllers |

### B. Chat-app snapshot (pull, from Postgres)
Frontend polls `GET /backend/chat-app` and `POST /backend/chat-app/sync` for its startup model (contacts, rooms, CRM directory reference). Served by `integrations/airtable/frontend/AirtableChatAppFrontendController.kt` → `ChatAppFrontendReader.getChatAppModel()`, reading Postgres snapshot tables.

### C. Live CRM data (pull, cross-domain)
`apps/chat-app/src/features/crm/shared/liveCrmData.ts` (lines ~13-14) imports `CRM_API_ENDPOINTS` from `@wa-aas/crm-contracts/api-contract` and fetches `/backend/crm` with a 4s timeout. Mapped into a `ChatDataSnapshot` via `toChatDataSnapshotFromCrm()` (contacts, companies, offers, properties, research, locations, units, channels), then merged with the snapshot via `selectChatCrmPanelData()`. Projects pulled the same way (`/backend/projects`, `/backend/projects/tasks`).

---

## 4. How chat SENDS / queries out

- **Outbound messages** → `POST /backend/<provider>/chat/{chatId}/messages`. Allowlist permits `imessage|mailgun|slack|discord|teams|telegram|twilio|whatsapp|messenger|linkedin|x`. Contracts: `apps/app-shell-app/platform/contracts/chat-events.ts` (`CHAT_OUTBOUND_MESSAGE_ROUTES`, `CHAT_OUTBOUND_PROVIDER_ROUTE_CONTRACTS`) — all 12 providers `credentialRequired: true`.
- **CRM document drafting** → `POST /backend/crm/documents`.
- **Projects** → `GET /backend/projects`, `/backend/projects/tasks` (read-only, same JVM).
- **Calendar** → `/backend/google-calendar/{connections,oauth/url,events,freebusy}` (`integrations/googlecalendar/GoogleCalendarController.kt`).
- **Telephony** → `POST /backend/twilio/calls`, `/twilio/voice/token`, `GET /twilio/call-logs`, `POST /backend/bland-ai/calls`.
- **AI tools** → `POST /backend/chat/tools/llm/ask`, `/communication-matrix/analyze`, `/external-integrations/{operation}` (Node plugins via `ChatToolRunService`).

---

## 5. Shared contracts & eventing layer

- **`@wa-aas/contracts`** (`apps/app-shell-app/platform/contracts/`) — `chat-events.ts` defines `CHAT_PLATFORM_EVENTS`, `CHAT_WEBHOOK_ROUTES`, `CHAT_OUTBOUND_MESSAGE_ROUTES`, `CHAT_API_CONTRACT_CONTROLLERS`. Also `crm-events.ts`, `creative-events.ts`.
- **`@wa-aas/chat-contracts`** (`apps/app-shell-app/contracts/chat/`) — re-exports the above + `data-models.ts`, `conversation-control.ts`, `tool-runs.ts`. This is what `apps/chat-app` imports.
- **`@wa-aas/crm-contracts`** — imported by chat's `liveCrmData.ts` for `CrmFrontendModel` + `CRM_API_ENDPOINTS`.
- **Kotlin event enum** — `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatPlatformEvents.kt` (`ChatPlatformEvent`, ~27 events) mirrors the frontend `CHAT_PLATFORM_EVENTS`.
- **Platform Events Bus** — `POST /backend/platform-events` (`services/App-Shell/app-shell/.../events/PlatformEventController.kt`) writes to a `platform_event_log` table. `RedpandaPlatformEventPublisher.kt` optionally fans out to Redpanda/Kafka when `platform-events.enabled=true` + bootstrap servers set — **publish-only, config-gated**. Temporal SDK (`io.temporal:temporal-sdk:1.28.1`) wired for some event routing (`PlatformEventDynamicWorkflow`, `PlatformEventTemporalWorkflowRouter`).
- **Realtime push (Ably)** — `services/chat/chat-gateway/src/main/kotlin/chat/gateway/platform/realtime/AblyChatPublisher.kt` publishes `message`/`message-status` to per-room channels. Frontend subscribes after `GET /backend/ably/token`. **Only live push channel to the browser.**

---

## 6. Gaps & TODOs

1. **Airtable sync is dead (HTTP 410).** `AirtableSyncController.kt` returns GONE for all `/backend/airtable/*`. `/backend/chat-app/sync` still reads Postgres snapshots, but no active pipeline is refilling those `chat_app_snapshot` tables.
2. **Redpanda has no consumers** in this repo — no `@KafkaListener` beans in chat-gateway or app-shell. Events flow out; nothing internal reacts. Any downstream consumer is external and unverifiable here.
3. **CRM / Creative / Projects coupling is in-process**, not a real service boundary. Cross-domain calls are Java method calls inside one JAR; the split is enforced only at the package level (`bun run quality:backend-boundaries`), not over HTTP.
4. **No finance ↔ chat path.** No `/backend/finance` route, no finance event subscription, no CRM→finance bridge in the chat surface. Customer-Success is a compiled module but serves its own `/backend/customersuccess` — not surfaced in chat.
5. **Conversation-control execution not on the frontend allowlist.** `POST /conversation-control/actions/{actionId}/execute` exists in `ChatController.kt` (~line 395) but is absent from `CHAT_BACKEND_ROUTE_RULES` in `route-policy.ts` — triggerable only from backend/admin, not the chat UI.

---

## Key file index

| Concern | Path |
|---|---|
| Frontend proxy facade | `apps/chat-app/src/app/api/backend/[...backendPath]/proxy.ts` |
| Backend route allowlist | `apps/chat-app/src/app/api/backend/route-policy.ts` |
| Live CRM ingest | `apps/chat-app/src/features/crm/shared/liveCrmData.ts` |
| Gateway entry | `services/chat/chat-gateway/src/main/kotlin/chat/gateway/Application.kt` |
| Module aggregation | `services/chat/chat-gateway/settings.gradle.kts`, `build.gradle.kts` |
| Chat-app snapshot reader | `services/chat/chat-gateway/.../integrations/airtable/frontend/AirtableChatAppFrontendController.kt` |
| Realtime push | `services/chat/chat-gateway/.../platform/realtime/AblyChatPublisher.kt` |
| Backend event enum | `services/chat/chat-gateway/.../chat/ChatPlatformEvents.kt` |
| Platform-event publisher | `services/App-Shell/app-shell/.../events/RedpandaPlatformEventPublisher.kt` |
| Frontend contracts | `apps/app-shell-app/platform/contracts/chat-events.ts`, `apps/app-shell-app/contracts/chat/` |
