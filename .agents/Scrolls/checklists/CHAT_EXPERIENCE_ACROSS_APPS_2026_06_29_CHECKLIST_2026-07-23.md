---
status: active
source-report: .agents/reports/app-chat/CHAT_EXPERIENCE_ACROSS_APPS_2026-06-29.md
source-basename: CHAT_EXPERIENCE_ACROSS_APPS_2026-06-29.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10
queued-from: .agents/Scrolls/checklists-queue/CHAT_EXPERIENCE_ACROSS_APPS_2026_06_29_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# CHAT_EXPERIENCE_ACROSS_APPS_2026_06_29 — execution checklist

Source report: `CHAT_EXPERIENCE_ACROSS_APPS_2026-06-29.md` (`.agents/reports/app-chat/CHAT_EXPERIENCE_ACROSS_APPS_2026-06-29.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Chat Experience Across All Apps — How It Works — sections: TL;DR — "Chat" is two things wearing one name; 1. The chat experience (frontend); 2. The shared-runtime model (why every app "is" chat on the backend); 3. How chat ingests, and how the apps connect to it; 4. The AI assistant — two distinct surfaces (don't conflate); 5. Real-time transport — Ably, with polling + offline fallback; 6. Gaps & things that look connected but aren't; Key file index.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md` — 11/54 done (20%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/CHAT_EXPERIENCE_ACROSS_APPS_2026-06-29.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — TL;DR — "Chat" is two things wearing one name

- [ ] Assess & close: **A frontend omni-inbox** (`apps/chat-app`, served at `/chat`): a single ~5,850-line client SPA that unifies messaging across 12 external channels (SMS, WhatsApp, email, Slack, …) **and** embeds other apps' panels (CRM, Projects, Calendar, Phone, Billing) directly inside the inbox. The user experiences "chat" as a workspace, not just a messenger.
- [ ] Assess & close: **The shared backend runtime for the whole product** (`services/chat/chat-gateway`): a single Micronaut/Kotlin JVM that compiles *every* app's domain into one fat JAR — App Shell, CRM, Creative, Projects, Legal, Product, Tech, Game, Customer-Success, Email. So **"chat connects to all the apps" is mostly a classpath fact, not a network fact.** Cross-domain calls are in-process Kotlin method calls inside one server.

### Phase 3 — 1. The chat experience (frontend)

- [ ] Assess & close: **Inbox + thread**: `Sidebar.tsx` (inbox, channel switcher, team/department directory, chat rooms) · `ChatArea.tsx` + `MessageBubble.tsx` + composer · `chat_pages/InboxPage`, `InboxDesktop/MobileShell`, `ConversationsPage`, `ConversationLogPage`, `CommentLogPage`, channel managers `EmailManagerPage` / `SMSManagerPage`.
- [ ] Assess & close: **Side/info panels**: `ContactInfoPanel`, `ChannelInfoPanel`, `EntityInfoPanel`, `CoachingPanel`, `ScheduleMeetingPanel`, `PhoneDialerPanel`, `VoiceMessagePanel`, `QuickRepliesPanel`, `FileAttachmentModal`.
- [ ] Assess & close: **AI assistant**: `AssistantPanel.tsx`, `AgentHomeView.tsx` (see §4).
- [ ] Assess & close: **Conversation-control / coaching**: `ConversationMatrixPage.tsx`, `CommunicationMatrixEditorPage.tsx`.
- [ ] Assess & close: Data calls use `fetchBackendData` / `backendQueryOptions` from `@wa-aas/static-server/backend-query`.
- [ ] Assess & close: Logical paths are `/backend/...` (route constants in `apps/app-shell-app/platform/contracts/chat-events.ts`: `CHAT_APP_ROUTES`, `CHAT_RUNTIME_ROUTES`, `CHAT_CHAT_ROUTES`, `CHAT_OUTBOUND_MESSAGE_ROUTES`, `CHAT_SETTINGS_ROUTES`).
- [ ] Assess & close: At runtime `resolveBackendApiPath` prefixes them with `window.__WA_AAS_BACKEND_API_BASE_PATH__ = "/chat/api"` (set in `src/app/runtime-env.ts`), so the browser actually calls **`/chat/api/backend/...`**.
- [ ] Assess & close: That hits the Next route handler `src/app/api/backend/[...backendPath]/route.next.ts` → `proxy.ts` (`proxyChatBackendFacadeRequest`) — a **BFF/facade** that enforces the route allowlist (`route-policy.ts`), handles CSRF + session cookies (`credentials: "include"`), and forwards to `INTERNAL_API_BASE_URL` (default `http://127.0.0.1:8080`).

### Phase 4 — 2. The shared-runtime model (why every app "is" chat on the backend)

- [ ] Assess & close: `services/chat/chat-gateway/settings.gradle.kts` `include`s `:app-shell` plus five sibling per-app modules:
- [ ] Assess & close: `build.gradle.kts` declares each as `implementation(project(":<domain>-service"))`. Each is an `io.micronaut.library` compiling `chat.gateway.<domain>` controllers/beans onto the runtime classpath, so Micronaut/KSP bean scanning mounts their controllers on the one server. **No HTTP hop** between domains.
- [ ] Assess & close: CRM, Creative, Projects, and Product-Orders are pulled in at the **source level** (`kotlin.srcDirs(...)`) rather than as modules — even tighter coupling.
- [ ] Assess & close: chat-gateway root `db/migration/` split by owner: `chat`, `crm`, `creative`, `finance`, `game`, `legal`, `platform`, `project-management`, `shared`, `telephony`. **Legal** (`V112`, `V190`, `V195–V198`, `V203`, `V205`) and **Game** migrations live here.
- [ ] Assess & close: app-shell root `db/app-shell/migration/`: `platform`, `crm`, `customer-success`, `finance`, `product`, `tech`, `shared`. So **Customer-Success, Product, and Tech schema stays platform-owned in app-shell** even though their Kotlin lives in the per-app modules.

### Phase 5 — 3. How chat ingests, and how the apps connect to it

- [ ] Assess & close: **CRM** — `src/features/crm/shared/liveCrmData.ts` fetches `/backend/crm` (4s timeout) using `CRM_API_ENDPOINTS` from `@wa-aas/crm-contracts`, maps it into a `ChatDataSnapshot`, and renders CRM panels (contacts, companies, properties, locations, units, offers, research) *inside* `ChatApp`. Chat attachments can be promoted to CRM document drafts (`createCrmDocumentDraftFromChatAttachment` → `POST /backend/crm/documents`).
- [ ] Assess & close: **Projects** — pulled the same way (`/backend/projects`, `/backend/projects/tasks`); `ProjectInboxChatDock.tsx` lives inside chat-app.
- [ ] Assess & close: **Calendar / Phone** — `/backend/google-calendar/*`; telephony via `/backend/twilio/calls`, `/twilio/voice/token`, `/backend/bland-ai/calls`.
- [ ] Assess & close: **Chat-app snapshot** — startup model (contacts, rooms, CRM directory) via `GET /backend/chat-app` + `POST /backend/chat-app/sync`.

### Phase 6 — 4. The AI assistant — two distinct surfaces (don't conflate)

- [ ] Assess & close: `communication-matrix` → `/backend/chat/tools/communication-matrix/analyze` — transcript/conversation intelligence (diarization, speaker roles, field extraction), produces `communication-matrix.json`.
- [ ] Assess & close: `external-mcp-handler` → `/backend/chat/tools/external-integrations/{operation}` — external API/MCP integration planning (catalog/plan/create/test/improve).
- [ ] Assess & close: `chatgpt-sync-pipeline` — **standalone operator CLI, not in the request path** (no gateway references); watches a local inbox and exports ChatGPT conversations via CDP.

### Phase 7 — 5. Real-time transport — Ably, with polling + offline fallback

- [ ] Assess & close: **Ably** is the only live push channel to the browser. Backend `platform/realtime/AblyChatPublisher.kt` publishes `message` / `message-status` to per-room channels (no-ops when `ably.key` unset). Frontend authenticates via `GET /backend/ably/token` (`AblyTokenController.kt`).
- [ ] Assess & close: Frontend: `src/features/chat-runtime/realtime.ts` (`createAblyRealtimeClient` from `@wa-aas/realtime`) + `src/app/contexts/AblyChatContext.tsx` (`AblyChatProvider`, `subscribeToChannel`/`publishToChannel`/`getChannelHistory`). Channels keyed by `ChatTarget.ablyChannelName`; events `CHAT_REALTIME_EVENTS` (`message`, `message-status`).
- [ ] Assess & close: **Polling layered on top** (React-Query `refetchInterval`): chat targets every 15s; bootstrap/rooms/users every 60s. Everything non-chat (CRM, Projects) is **poll-only** — no realtime.
- [ ] Assess & close: **Offline continuity**: `src/app/offline-*.ts` (conversation queue, live-message queue, offline data), `createOfflineQueryOptions`, and queued-message replay hooks. `public/offline-sw.js` is scoped to `/chat/` and bypasses both `/backend/*` and `/chat/api/backend/*`.
- [ ] Assess & close: **Voice**: `VoiceMessagePanel` records via `MediaRecorder` → `POST /chat/api/transcribe` → Cloudflare Workers AI (Whisper). Needs `CLOUDFLARE_ACCOUNT_ID` + `CLOUDFLARE_API_TOKEN`; without them returns 503 and falls back to on-device Web Speech.

### Phase 8 — 6. Gaps & things that look connected but aren't

- [ ] Assess & close: **Cross-app coupling is in-process, not a service boundary.** "Chat talks to CRM/Projects/Creative/Legal/…" = Java method calls inside one JAR. The split is enforced only at the package level (`quality:backend-boundaries`), not over HTTP. A real service split is explicitly deferred.
- [ ] Assess & close: **The async event bus has no consumers.** `RedpandaPlatformEventPublisher` fans `platform_event_log` out to Redpanda/Kafka only when `platform-events.enabled=true` + bootstrap set — **publish-only, config-gated, zero `@KafkaListener` beans** in this repo. Temporal SDK is wired but not a live workflow path here.
- [ ] Assess & close: **Only the *Airtable ingestion* is retired (HTTP 410), not the snapshot itself.** Correction (verified by source trace 2026-06-29): `/backend/chat-app` reads **live from Postgres** (`PostgresChatAppFrontendRepository.loadChatAppModel()`) enriched with live CRM custom fields (`ChatAppFrontendReadService.getChatAppModel`); `POST /backend/chat-app/sync` writes the directory snapshot via `ChatAppDirectorySyncService` (gated on `chatapp.datasource.enabled`). The 410 `AirtableSyncController` is an intentional tombstone — Airtable was replaced by the Postgres-native path. The `integrations/airtable/frontend` package is now Postgres-backed (legacy name). The only genuinely-dead code is the Airtable tombstone + unused legacy ingestion classes.
- [ ] Assess & close: **Live LLM is opt-in, not default.** Production posture keeps the deterministic inbox assistant as the safe path; live providers require a configured key, live (non-dry-run) mode, and staging validation (`NEXT_PUBLIC_CHAT_ASSISTANT_LIVE_PROVIDER`).
- [ ] Assess & close: **No finance ↔ chat path.** No `/backend/finance` route in chat, no finance event subscription, no CRM→finance bridge in the surface.
- [ ] Assess & close: **Customer-Success runs on the gateway but isn't surfaced in the inbox** — it serves `/backend/customer-success`, but the chat UI doesn't render it the way it renders CRM/Projects.
- [ ] Assess & close: **Standalone LLM gateways are effectively unused by the chat UI** (`openai/chat-plugin/tools` route — no in-app caller); they exist to expose chat to external LLMs.
- [ ] Assess & close: **Conversation-control execution isn't on the frontend allowlist** — `POST /conversation-control/actions/{id}/execute` exists in `ChatController` but is absent from `route-policy.ts`; triggerable only backend/admin-side.

### Phase 9 — Related prior reports (same lane)

- [ ] Assess & close: `CHAT_APP_CROSS_APP_CONNECTIVITY_MAP_2026-06-26.md` — ingestion/connectivity detail (provider webhook table, contracts layer).
- [ ] Assess & close: `CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md` — orchestration strategy.
- [ ] Assess & close: `CHAT_APP_PRODUCTION_READINESS_REPORT.md`, `CHAT_APP_SURFACE_REVIEW_2026-06-25.md`, `PROVIDER_FALLBACK_RUNBOOK.md`.

### Phase 10 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/CHAT_EXPERIENCE_ACROSS_APPS_2026-06-29.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
