# Chat Experience Across All Apps — How It Works

**Date:** 2026-06-29
**Scope:** End-to-end trace of the "chat experience" — the user-facing chat/inbox surface, the shared backend runtime it shares with every other app, real-time transport, the AI assistant, and the inbound/outbound provider bridges.
**Method:** Read-only source trace of `apps/chat-app/`, `apps/app-shell-app/`, `services/chat/chat-gateway/`, `services/chat/chat-service/`, shared contracts, and gradle/migration wiring. Builds on (does not duplicate) `CHAT_APP_CROSS_APP_CONNECTIVITY_MAP_2026-06-26.md`; this report centers the **experience and the app-to-app relationship**, not just connectivity.

---

## TL;DR — "Chat" is two things wearing one name

1. **A frontend omni-inbox** (`apps/chat-app`, served at `/chat`): a single ~5,850-line client SPA that unifies messaging across 12 external channels (SMS, WhatsApp, email, Slack, …) **and** embeds other apps' panels (CRM, Projects, Calendar, Phone, Billing) directly inside the inbox. The user experiences "chat" as a workspace, not just a messenger.

2. **The shared backend runtime for the whole product** (`services/chat/chat-gateway`): a single Micronaut/Kotlin JVM that compiles *every* app's domain into one fat JAR — App Shell, CRM, Creative, Projects, Legal, Product, Tech, Game, Customer-Success, Email. So **"chat connects to all the apps" is mostly a classpath fact, not a network fact.** Cross-domain calls are in-process Kotlin method calls inside one server.

The two are joined by one rule: **all chat browser traffic funnels through a single same-origin facade** (`/chat/api/backend/*`) that allowlists routes and forwards to the Kotlin backend at `127.0.0.1:8080`. Real-time *into* the browser is **Ably only**; everything else is polled.

```
Browser (/chat SPA)
   │  fetch /chat/api/backend/...
   ▼
Next BFF facade  ── route allowlist + CSRF + session cookie
   │  forward → INTERNAL_API_BASE_URL (127.0.0.1:8080)
   ▼
chat-gateway (one Micronaut JVM)
   ├─ /backend/chat*          chat rooms, messages, attachments, notifications, tools
   ├─ /backend/crm /projects /creative /email   (domains compiled in-process)
   ├─ /backend/legal /product /tech /game /customer-success   (per-app library modules)
   ├─ /backend/<35 providers> webhooks  ← external SMS/email/social push in
   ├─ /backend/ably/token     → Ably realtime push out to browser
   └─ /backend/chat/tools/*   → spawns Node tools (llm-plugin, comm-matrix, ext-mcp)
```

---

## 1. The chat experience (frontend)

**Shape.** `apps/chat-app` is a standalone Next.js subapp with `basePath: "/chat"` on port 3001. It is *not* file-system routed — the only Next route is a catch-all (`src/app/[[...path]]/page.next.tsx`) that hands off to a client SPA:

`page.next.tsx → ChatClientRoot.tsx → chat_components/App.tsx → chat_components/ChatApp.tsx` (the ~5,850-line monolith that does all in-client view-switching, layout, and lazy-loading).

**What the user sees** (surfaces lazy-loaded from `ChatApp.tsx`):
- **Inbox + thread**: `Sidebar.tsx` (inbox, channel switcher, team/department directory, chat rooms) · `ChatArea.tsx` + `MessageBubble.tsx` + composer · `chat_pages/InboxPage`, `InboxDesktop/MobileShell`, `ConversationsPage`, `ConversationLogPage`, `CommentLogPage`, channel managers `EmailManagerPage` / `SMSManagerPage`.
- **Side/info panels**: `ContactInfoPanel`, `ChannelInfoPanel`, `EntityInfoPanel`, `CoachingPanel`, `ScheduleMeetingPanel`, `PhoneDialerPanel`, `VoiceMessagePanel`, `QuickRepliesPanel`, `FileAttachmentModal`.
- **AI assistant**: `AssistantPanel.tsx`, `AgentHomeView.tsx` (see §4).
- **Conversation-control / coaching**: `ConversationMatrixPage.tsx`, `CommunicationMatrixEditorPage.tsx`.

**Rooms vs. direct chats** are modeled in `src/features/chat-runtime/api.ts` (`ChatTarget.chatType: "room" | "direct"`). Each target carries an `ablyChannelName` for realtime.

**Feature folders** (`src/features/`): `chat-data`, `chat-runtime`, `assistant`, `crm`, `projects`, `billing`, `calendar`, `phone`, `integrations`, `tenancy`, `onboarding`, `offboarding`, `guidance`, `settings`. The presence of `crm/`, `projects/`, `calendar/`, `phone/`, `billing/` here is the heart of "chat with all the apps" — those app domains are surfaced **as panels inside the inbox**, not visited as separate apps.

**How the frontend reaches the backend:**
- Data calls use `fetchBackendData` / `backendQueryOptions` from `@wa-aas/static-server/backend-query`.
- Logical paths are `/backend/...` (route constants in `apps/app-shell-app/platform/contracts/chat-events.ts`: `CHAT_APP_ROUTES`, `CHAT_RUNTIME_ROUTES`, `CHAT_CHAT_ROUTES`, `CHAT_OUTBOUND_MESSAGE_ROUTES`, `CHAT_SETTINGS_ROUTES`).
- At runtime `resolveBackendApiPath` prefixes them with `window.__WA_AAS_BACKEND_API_BASE_PATH__ = "/chat/api"` (set in `src/app/runtime-env.ts`), so the browser actually calls **`/chat/api/backend/...`**.
- That hits the Next route handler `src/app/api/backend/[...backendPath]/route.next.ts` → `proxy.ts` (`proxyChatBackendFacadeRequest`) — a **BFF/facade** that enforces the route allowlist (`route-policy.ts`), handles CSRF + session cookies (`credentials: "include"`), and forwards to `INTERNAL_API_BASE_URL` (default `http://127.0.0.1:8080`).

---

## 2. The shared-runtime model (why every app "is" chat on the backend)

`chat-gateway` is **the single deployed Micronaut HTTP service**. Per its README it is "the executable backend for the current combined runtime"; App Shell and the per-app domains are *bundled library modules*, not separately deployed services — "until a later service split is approved."

**Wiring mechanism (the key fact): Gradle composition, not chat semantics.**
- `services/chat/chat-gateway/settings.gradle.kts` `include`s `:app-shell` plus five sibling per-app modules:
  `:customer-success-service`, `:legal-service`, `:product-service`, `:tech-service`, `:game-service`.
- `build.gradle.kts` declares each as `implementation(project(":<domain>-service"))`. Each is an `io.micronaut.library` compiling `chat.gateway.<domain>` controllers/beans onto the runtime classpath, so Micronaut/KSP bean scanning mounts their controllers on the one server. **No HTTP hop** between domains.
- CRM, Creative, Projects, and Product-Orders are pulled in at the **source level** (`kotlin.srcDirs(...)`) rather than as modules — even tighter coupling.

**Route roots contributed by each app** (all on the one server):
| App surface | Backend route root | Module |
|---|---|---|
| Chat | `/backend/chat`, `/backend/chat/attachments`, `/backend/chat/notifications`, `/backend/chat/tools`, `/backend/ably` | chat-gateway |
| CRM | `/backend/crm`, `/backend/crm/docker-inventory` | crm-service (src-level) |
| Creative | `/backend/creative` | creative-service (src-level) |
| Projects | `/backend/projects` | project-management-service (src-level) |
| Email | `/backend/email` | chat-gateway |
| Legal | `/backend/legal` (`LegalController` + `LegalWriteController`) | `:legal-service` |
| Product | `/backend/product` | `:product-service` |
| Tech | `/backend/tech`, `/backend/tech/servers`, `/backend/tech/agent-workflows` | `:tech-service` |
| Game | `/backend/game` (+ asset/economy controllers) | `:game-service` |
| Customer Success | `/backend/customer-success` | `:customer-success-service` |
| App Shell platform | `/backend/auth`, `/session`, `/service-runs`, `/artifacts`, `/assets`, `/platform-events`, … | `:app-shell` |

**Boundary discipline.** Even though everything is one JAR, ownership is guarded: `bun run quality:backend-boundaries` scans route roots, duplicate `CREATE TABLE` targets, shared `chat.gateway.<area>` package overlaps, and dependency direction. Transitional exceptions live in `scripts/quality/backend-boundary-allowlist.json` (each with owner + expiry + reason). The two allowed package overlaps are `chat.gateway.crm` and `chat.gateway.integrations` — they must shrink, not grow. **Package prefix `chat.gateway.*` ≠ ownership; the module path + ownership table is authoritative.**

**Database.** The process runs **two Flyway roots** (versions global across both):
- chat-gateway root `db/migration/` split by owner: `chat`, `crm`, `creative`, `finance`, `game`, `legal`, `platform`, `project-management`, `shared`, `telephony`. **Legal** (`V112`, `V190`, `V195–V198`, `V203`, `V205`) and **Game** migrations live here.
- app-shell root `db/app-shell/migration/`: `platform`, `crm`, `customer-success`, `finance`, `product`, `tech`, `shared`. So **Customer-Success, Product, and Tech schema stays platform-owned in app-shell** even though their Kotlin lives in the per-app modules.

---

## 3. How chat ingests, and how the apps connect to it

**Inbound from the outside world (push):** ~35 provider bridges under `chat-gateway/src/main/kotlin/chat/gateway/integrations/` register webhooks at `/backend/<provider>/webhooks/...`. Provider servers hit these directly (they are *not* on the frontend allowlist). Channels: Twilio SMS/Voice, WhatsApp, Mailgun email, Slack, Discord, Teams, Telegram, iMessage, Messenger, the LeadCaravan web widget, plus payment providers (Whop/Paddle/Square/AuthorizeNet/Sezzle). Each writes to shared Postgres synchronously.

**Cross-app data into the inbox (pull, in-process):**
- **CRM** — `src/features/crm/shared/liveCrmData.ts` fetches `/backend/crm` (4s timeout) using `CRM_API_ENDPOINTS` from `@wa-aas/crm-contracts`, maps it into a `ChatDataSnapshot`, and renders CRM panels (contacts, companies, properties, locations, units, offers, research) *inside* `ChatApp`. Chat attachments can be promoted to CRM document drafts (`createCrmDocumentDraftFromChatAttachment` → `POST /backend/crm/documents`).
- **Projects** — pulled the same way (`/backend/projects`, `/backend/projects/tasks`); `ProjectInboxChatDock.tsx` lives inside chat-app.
- **Calendar / Phone** — `/backend/google-calendar/*`; telephony via `/backend/twilio/calls`, `/twilio/voice/token`, `/backend/bland-ai/calls`.
- **Chat-app snapshot** — startup model (contacts, rooms, CRM directory) via `GET /backend/chat-app` + `POST /backend/chat-app/sync`.

**Direction of coupling:** the chat app pulls *other apps in*; other apps do **not** embed a chat widget. There is **no chat dock/launcher inside the shell or sibling apps**. The shell only **proxies** `/chat/*` to the subapp (`apps/app-shell-app/src/app/proxy.ts` → `buildAppRewrite` / `getSubAppOrigin("chat", …)`). The shell's `content/chat/` is a schema-only content package and `contracts/chat/` is contract re-exports (`@wa-aas/chat-contracts`) — neither is UI.

**Outbound to the world (12 channels):** `chat-runtime/api.ts` exposes per-channel send functions posting to `CHAT_OUTBOUND_MESSAGE_ROUTES.*` (e.g. `/backend/twilio/chat/{chatId}/messages`): Twilio, Mailgun, WhatsApp, Instagram, Messenger, iMessage, X, LinkedIn, Telegram, Slack, Teams, Discord — all `credentialRequired: true`.

---

## 4. The AI assistant — two distinct surfaces (don't conflate)

**(a) In-app assistant — the live path the UI uses.**
`AssistantPanel.tsx` / `AgentHomeView.tsx` → `useChatMessageActions.ts` → `requestLlmAssistantReply` / `requestLlmAgenticMessageDrafts` in `src/features/assistant/llm-plugin.ts`. It POSTs to `/chat/api/backend/chat/tools/llm/ask`, i.e. through the facade to the Kotlin backend. **The provider call happens backend-side, not in the browser.** Backend path: `ChatToolRunController` (`/backend/chat/tools`) → `ChatToolRunService` records an input artifact + a **service-run**, then `ServicePackageExecutor` literally spawns `node` on `services/chat/chat-service/llm-plugin` (`ProcessBuilder("node", …)`). `llm-plugin/src/providers.js` supports `openai` (Responses API), `gemini`, `claude` (Anthropic `v1/messages`), keyed by `OPENAI_API_KEY` / `GEMINI_API_KEY` / `ANTHROPIC_API_KEY`. **Dry-run is the default**; `--live` only on `live=true`. The UI treats outputs as *pending agentic suggestions/drafts* and falls back to deterministic inbox suggestions when no live output is available (30s client timeout). Assistant runs emit platform audit events (submission, dry-run, failure, response, fallback) **without storing prompt text**.

**(b) Standalone LLM-tool gateways — present but not called by the chat UI.**
`apps/chat-app/src/app/api/openai/chat-plugin/tools/route.next.ts` validates the WA-AAS session, rate-limits, and calls provider APIs **directly** (`api.openai.com/v1/responses`, `api.anthropic.com/v1/messages`, Gemini) with default models `gpt-5.2` / `claude-sonnet-4-5` / `gemini-2.5-flash`. **Confirmed: no in-app UI calls this route** — it's an LLM-tool gateway that exposes chat *to* external LLMs. The shell mirrors it more fully under `apps/app-shell-app/src/app/api/{openai,claude,gemini}/chat-plugin/{manifest,tools}/`.

**Other chat-owned Node tools** (also via `/backend/chat/tools/*` service-runs):
- `communication-matrix` → `/backend/chat/tools/communication-matrix/analyze` — transcript/conversation intelligence (diarization, speaker roles, field extraction), produces `communication-matrix.json`.
- `external-mcp-handler` → `/backend/chat/tools/external-integrations/{operation}` — external API/MCP integration planning (catalog/plan/create/test/improve).
- `chatgpt-sync-pipeline` — **standalone operator CLI, not in the request path** (no gateway references); watches a local inbox and exports ChatGPT conversations via CDP.

---

## 5. Real-time transport — Ably, with polling + offline fallback

- **Ably** is the only live push channel to the browser. Backend `platform/realtime/AblyChatPublisher.kt` publishes `message` / `message-status` to per-room channels (no-ops when `ably.key` unset). Frontend authenticates via `GET /backend/ably/token` (`AblyTokenController.kt`).
- Frontend: `src/features/chat-runtime/realtime.ts` (`createAblyRealtimeClient` from `@wa-aas/realtime`) + `src/app/contexts/AblyChatContext.tsx` (`AblyChatProvider`, `subscribeToChannel`/`publishToChannel`/`getChannelHistory`). Channels keyed by `ChatTarget.ablyChannelName`; events `CHAT_REALTIME_EVENTS` (`message`, `message-status`).
- **Polling layered on top** (React-Query `refetchInterval`): chat targets every 15s; bootstrap/rooms/users every 60s. Everything non-chat (CRM, Projects) is **poll-only** — no realtime.
- **Offline continuity**: `src/app/offline-*.ts` (conversation queue, live-message queue, offline data), `createOfflineQueryOptions`, and queued-message replay hooks. `public/offline-sw.js` is scoped to `/chat/` and bypasses both `/backend/*` and `/chat/api/backend/*`.
- **Voice**: `VoiceMessagePanel` records via `MediaRecorder` → `POST /chat/api/transcribe` → Cloudflare Workers AI (Whisper). Needs `CLOUDFLARE_ACCOUNT_ID` + `CLOUDFLARE_API_TOKEN`; without them returns 503 and falls back to on-device Web Speech.

---

## 6. Gaps & things that look connected but aren't

1. **Cross-app coupling is in-process, not a service boundary.** "Chat talks to CRM/Projects/Creative/Legal/…" = Java method calls inside one JAR. The split is enforced only at the package level (`quality:backend-boundaries`), not over HTTP. A real service split is explicitly deferred.
2. **The async event bus has no consumers.** `RedpandaPlatformEventPublisher` fans `platform_event_log` out to Redpanda/Kafka only when `platform-events.enabled=true` + bootstrap set — **publish-only, config-gated, zero `@KafkaListener` beans** in this repo. Temporal SDK is wired but not a live workflow path here.
3. **Only the *Airtable ingestion* is retired (HTTP 410), not the snapshot itself.** Correction (verified by source trace 2026-06-29): `/backend/chat-app` reads **live from Postgres** (`PostgresChatAppFrontendRepository.loadChatAppModel()`) enriched with live CRM custom fields (`ChatAppFrontendReadService.getChatAppModel`); `POST /backend/chat-app/sync` writes the directory snapshot via `ChatAppDirectorySyncService` (gated on `chatapp.datasource.enabled`). The 410 `AirtableSyncController` is an intentional tombstone — Airtable was replaced by the Postgres-native path. The `integrations/airtable/frontend` package is now Postgres-backed (legacy name). The only genuinely-dead code is the Airtable tombstone + unused legacy ingestion classes.
4. **Live LLM is opt-in, not default.** Production posture keeps the deterministic inbox assistant as the safe path; live providers require a configured key, live (non-dry-run) mode, and staging validation (`NEXT_PUBLIC_CHAT_ASSISTANT_LIVE_PROVIDER`).
5. **No finance ↔ chat path.** No `/backend/finance` route in chat, no finance event subscription, no CRM→finance bridge in the surface.
6. **Customer-Success runs on the gateway but isn't surfaced in the inbox** — it serves `/backend/customer-success`, but the chat UI doesn't render it the way it renders CRM/Projects.
7. **Standalone LLM gateways are effectively unused by the chat UI** (`openai/chat-plugin/tools` route — no in-app caller); they exist to expose chat to external LLMs.
8. **Conversation-control execution isn't on the frontend allowlist** — `POST /conversation-control/actions/{id}/execute` exists in `ChatController` but is absent from `route-policy.ts`; triggerable only backend/admin-side.

---

## Key file index

| Concern | Path |
|---|---|
| Frontend entry | `apps/chat-app/src/app/[[...path]]/page.next.tsx` → `chat_components/{ChatClientRoot,App,ChatApp}.tsx` |
| Backend facade (BFF) | `apps/chat-app/src/app/api/backend/[...backendPath]/route.next.ts` + `proxy.ts` + `route-policy.ts` |
| Base-path wiring | `apps/chat-app/src/app/runtime-env.ts` (`/chat/api`), `platform/static-server/src/lib/api.ts` |
| Data / runtime APIs | `apps/chat-app/src/features/chat-data/api.ts`, `src/features/chat-runtime/api.ts` |
| In-app AI assistant | `apps/chat-app/src/features/assistant/llm-plugin.ts`, `src/app/hooks/useChatMessageActions.ts` |
| Standalone LLM gateway | `apps/chat-app/src/app/api/openai/chat-plugin/tools/route.next.ts`; shell `apps/app-shell-app/src/app/api/{openai,claude,gemini}/chat-plugin/**` |
| Realtime | `apps/chat-app/src/features/chat-runtime/realtime.ts`, `src/app/contexts/AblyChatContext.tsx`; backend `chat-gateway/.../platform/realtime/AblyChatPublisher.kt` |
| Live CRM ingest | `apps/chat-app/src/features/crm/shared/liveCrmData.ts` |
| Gateway entry | `services/chat/chat-gateway/src/main/kotlin/chat/gateway/Application.kt` |
| Module aggregation | `services/chat/chat-gateway/settings.gradle.kts`, `build.gradle.kts` |
| Per-app modules | `services/{legal/legal-service, product/product-service, tech/tech-service, game/game-service, customer-success/customer-success-service}` |
| Node tool bridge | `services/chat/chat-gateway/.../tools/ChatToolRunController.kt`, `ChatToolRunService.kt`; executor `services/App-Shell/app-shell/.../serviceruns/ServicePackageExecutor.kt` |
| Chat-owned Node tools | `services/chat/chat-service/{llm-plugin,communication-matrix,external-mcp-handler,chatgpt-sync-pipeline}` |
| Frontend route contracts | `apps/app-shell-app/platform/contracts/chat-events.ts`; re-exports `apps/app-shell-app/contracts/chat/` |
| Boundary guard | `bun run quality:backend-boundaries`, `scripts/quality/backend-boundary-allowlist.json` |
| Shell mount (proxy only) | `apps/app-shell-app/src/app/proxy.ts` (`buildAppRewrite`/`getSubAppOrigin`) |

---

## Related prior reports (same lane)

- `CHAT_APP_CROSS_APP_CONNECTIVITY_MAP_2026-06-26.md` — ingestion/connectivity detail (provider webhook table, contracts layer).
- `CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md` — orchestration strategy.
- `CHAT_APP_PRODUCTION_READINESS_REPORT.md`, `CHAT_APP_SURFACE_REVIEW_2026-06-25.md`, `PROVIDER_FALLBACK_RUNBOOK.md`.
