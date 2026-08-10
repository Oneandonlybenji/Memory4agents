# Business Logic Review — chat-app

Repo: WA-AAS monorepo · Surface: `apps/chat-app` · Branch: `cleanup/app-shell-structure` · Date: 2026-06-26

## Scope & Coverage

`apps/chat-app` is a Next.js app surface (~393 ts/tsx). It is **not** a thin shell — it carries
substantial **client-side** business logic (real-time sync, optimistic messaging, offline queues,
conversation-state mutations, AI/LLM tool proxy, speech-to-text). All persistence/authz/tenancy
lives in the **Kotlin chat-gateway** backend; the app talks to it through a **same-origin proxy
facade** and never imports `services/**` (boundary respected).

**Read in depth (logic-bearing):**
- API/proxy layer: `src/app/api/backend/proxy.ts`, `route-policy.ts`, `src/features/offline-query.ts`,
  `src/features/chat-data/api.ts`, `src/features/chat-runtime/api.ts` (head).
- Real-time/sync hooks (the "syncing" core): `useAblyChannel.ts`, `useChatChannelSubscription.ts`,
  `useChatMessagePublish.ts`, `useChatQueuedMessageReplay.ts`, `useChatConversationStateMutations.ts`,
  `useAblyChannel.helpers.ts`, `src/app/contexts/AblyChatContext.tsx`.
- AI surfaces: `src/app/api/transcribe/route.next.ts` (Whisper STT),
  `src/app/api/openai/chat-plugin/tools/route.next.ts` (multi-provider LLM `assistant_ask`).
- UI orchestration / loading+error path: `chat_components/ChatApp.tsx` (loading gate + error screen),
  `ChatAppLoadingState.tsx`.

**Sampled, not exhaustively read:** `ChatApp.tsx` is **5854 lines** with ~20+ `useEffect`s — I read
the data-load, bootstrap, seed, and render sections, not every effect. The 87 `chat_components/`
panels and the `src/features/{crm,phone,calendar,projects,settings}` sub-trees are mostly UI +
their own mutation hooks; sampled, not all read. Findings below are scoped to what I verified.

## Business Logic Map

**API routes (subapp `*.next.ts` handlers; generated into the shell):**
- `POST/GET/... /api/backend/[...backendPath]` → `proxyChatBackendFacadeRequest` (proxy.ts). Method +
  route-allowlist + CSRF/origin gate, then forwards the session cookie to `INTERNAL_API_BASE_URL`
  (`http://127.0.0.1:8080` default). 45s backstop timeout; 504 on timeout, 502 on connect failure.
- `GET/POST /api/openai/chat-plugin/tools` → multi-provider LLM proxy (`openai|gemini|claude`),
  validates args, dry-run vs live, 15s provider timeout, in-memory rate limit.
- `POST /api/transcribe` → Cloudflare Workers AI Whisper STT; session-checked, rate-limited,
  size/type-validated.

**Backend route allowlist** (`route-policy.ts`, ~60 rules): chat bootstrap/sync, chats, messages
(list/create), comments, conversation state, notifications, attachments, overrides, settings/
integrations, outbound provider sends (`imessage|mailgun|slack|discord|teams|telegram|twilio|
whatsapp|messenger|linkedin|x`), twilio/bland-ai voice, google-calendar, projects/crm read models.
Segments are individually `encodeURIComponent`'d before the allowlist regex runs → no path traversal.

**Conversation/message operations:**
- **Bootstrap/data:** `useChatAppData` → `getChatAppQueryOptions` → `createOfflineQueryOptions`
  (react-query, `retry:false`, `allowFallbackData:false`, 4s client timeout). Fallback to lab-seed /
  saved-workspace / offline data only when the corresponding operating-mode flag is on.
- **Send:** `useChatMessagePublish.sendOptimisticMessage` — optimistic insert → persist via backend
  (`persistAblyChatMessage` internal, or `externalMessageSenders[provider]` for external) → publish
  realtime confirmation to Ably → reconcile delivery status. On failure: queue to
  offline-live-message-queue, mark `failed`, allow retry.
- **Receive:** Ably channel subscription (`handleMessage` / `handleMessageStatus`) merges incoming
  messages by id with delivery-status priority resolution (`useAblyChannel.helpers.ts`).
- **Conversation state** (read/archive/pin/etc.): `useChatConversationStateMutations` — optimistic
  cache update with `onError` rollback + offline queue + retry flush.

**Sync model / transport:** Real-time = **Ably** (managed WebSocket; token from `/backend/ably/token`).
On channel attach: fetch Ably history + persisted page (limit 50) + replay queued local messages,
then subscribe. A **15s `setInterval`** re-fetches the persisted page as a backstop (mainly for
external-provider inbound). No app-owned WebSocket/SSE endpoint; the proxy is request/response only.

**State mgmt:** react-query (server cache, invalidation by `ABLY_CHAT_TARGETS_QUERY_KEY` etc.) +
local React state in `ChatApp.tsx` (message cache, onboarding, panels) + `localStorage`-backed
offline queues (`offline-live-message-queue`, `offline-conversation-queue`).

**Validation:** Backend owns message/payload validation (facade streams body through). App-layer
validation is real only in the two AI routes (provider/model/messages/temperature/token bounds) and
transcribe (size/type/session).

**Auth/tenancy:** Facade enforces **method + allowlist + CSRF/origin only**, then forwards the session
cookie. Authn/authz/tenant scoping are **deliberately delegated to the backend** on every allowlisted
route (documented at proxy.ts:205-211). There is intentionally **no app-layer tenant check** — correct
per boundaries, but worth stating: the app trusts the backend for all isolation.

**AI-voice flow:** MediaRecorder blob → `POST /api/transcribe` → Workers AI Whisper → transcript into
composer. Twilio/Bland-AI voice calls go through the allowlisted backend routes (phone feature hooks).

**Integrations:** outbound messaging providers, twilio/bland voice, google-calendar, crm/projects read
models — all via the backend allowlist; no third-party SDK calls in-app except the LLM/STT proxies.

## Findings (severity-tagged, file:line)

### MEDIUM — Full channel re-attach on every Ably connection-state transition (re-sync amplifier)
`src/features/chat-runtime/hooks/useChatChannelSubscription.ts:287-305` (dep array) with the effect at
:74-286. `connectionState` is in the main subscription effect's dependency array, but inside the effect
it is only read for **error-report metadata** (e.g. :164, :273). Because it is a dep, every Ably
connection-state transition (`connecting → connected`, and the `disconnected/suspended/connecting/
connected` churn during network blips) **tears down and re-runs `attachChannel`**: re-subscribe,
re-fetch Ably history, re-fetch the persisted page (`listAblyChatMessages`, limit 50), reset the 15s
poll timer, and reset hydration state. Impact: redundant history/persisted fetches and brief duplicate
subscription windows on reconnect; UI shows `isHydrated`/`isReady` flip to false then true (flicker /
"re-syncing" feel) on every blip. This is the most plausible residual contributor to the historical
"syncing" symptom. *Verified* (connectionState is not otherwise consumed for control flow; only metadata).
Suggested: pass `connectionState` via a ref for the metadata and drop it from the dep array, or split
the metadata read out of the attach effect.

### LOW — In-memory rate limiters are per-instance, not distributed
`src/app/api/transcribe/route.next.ts:22` and `src/app/api/openai/chat-plugin/tools/route.next.ts:45`
both use a module-level `Map` for rate limiting. Under multiple Next runtime instances the effective
limit is N× the configured `CHAT_*_RATE_LIMIT_MAX`, and state resets on cold start. Acceptable as a
coarse guard but not a real ceiling for abuse/cost control on the LLM/STT spend paths. *Verified.*

### LOW — Transcribe allows blobs with empty/absent Content-Type past the type allowlist
`src/app/api/transcribe/route.next.ts:229-232`: `if (contentType && !ALLOWED_AUDIO_TYPES.has(...))`.
When the browser omits the blob type (`audio.type === ""`), `contentType` is falsy and the allowlist
check is skipped entirely, so an arbitrary-format file (within the size limit) is forwarded to Workers
AI. Low impact (downstream model just fails), but it defeats the stated allowlist intent. *Verified.*

### LOW / INFO — `ChatApp.tsx` monolith + flagged mock/oversized components
`chat_components/ChatApp.tsx` is **5854 lines** with 20+ effects and large interdependent local state,
making effect-interaction bugs (like the MEDIUM above) hard to reason about and easy to regress.
Adjacent flags: `chat_components/AgentHomeView.tsx:29` `//TODO: CONTAINS MODELS AND MOCK DATA` and
`chat_components/VideoImagePanel.tsx:7` `//TODO: BREAK UP LARGE FILE`. AgentHomeView mixing mock data
into a shipped surface is worth confirming it is gated/demo-only. *Verified (file sizes/markers);
behavioral impact suspected, not traced.*

### INFO — Duplicate reconnect-replay triggers (guarded, not a bug)
`src/features/chat-runtime/hooks/useChatQueuedMessageReplay.ts:121-139`: two effects both call
`retryPendingMessagesOnReconnect` when `isReady` becomes true / queued messages are hydrated. They are
correctly serialized by the `isRetryingQueuedMessagesRef` guard (:56, :79), so no double-send — noted
only because it is a place future edits could break the guard. *Verified.*

## Gaps & Risks

- **Tenancy is 100% backend-trusted** in this surface (proxy.ts:205). Correct per `boundaries.yml`, but
  the app has zero defense-in-depth: a backend route that forgets its tenant guard is fully exposed via
  the allowlist. Not an app bug; flagged for the cross-app synthesis.
- **15s persisted-poll backstop** (`useChatChannelSubscription.ts:240`) runs for every open channel for
  the channel's lifetime, on top of Ably realtime. Combined with the MEDIUM finding, reconnects reset it.
  Steady (if modest) load; intentional but worth confirming it is still needed now that realtime is in.
- **500 / "syncing forever" appear resolved** (positive): `retry:false` + `allowFallbackData:false`
  surfaces backend 5xx as a dedicated "Unable to load chat data" screen with a runtime probe and Retry
  (`ChatApp.tsx:5001-5066`), and `dataLoadingGate` exposes `isSlow`/`isStalled` so the skeleton cannot
  silently spin (`ChatApp.tsx:1006`, render :5080-5098). Conversation-state and message sends both have
  optimistic-update + rollback/queue + retry. The remaining risk is the *redundant* re-sync churn in the
  MEDIUM finding, not an unbounded hang.
- No app-layer schema validation on message/comment create bodies (delegated to backend) — acceptable
  for a facade, but means malformed-payload behavior is entirely backend-defined.

## Summary

`apps/chat-app` is a logic-rich Next.js surface that correctly stays behind the `apps→services`
boundary: it owns real-time sync (Ably), optimistic messaging, offline queues, and two AI proxies
(LLM `assistant_ask` and Whisper STT), while delegating all persistence/authz/tenancy to the Kotlin
chat-gateway via a tight method+allowlist+CSRF proxy facade. The previously-reported 500 and
"syncing forever" failure modes look genuinely fixed — backend errors now route to a dedicated error
screen with retry, and the loading gate has stall/slow states so it can't hang silently. The notable
remaining issue is a real-time **re-sync amplifier**: the channel subscription effect re-attaches and
re-fetches history+persisted on every Ably connection-state transition because `connectionState` is in
its dependency array despite only being used for log metadata. Code quality is generally high in the
hooks; the main structural risk is the 5854-line `ChatApp.tsx` monolith.

**Top 3 findings:**
1. **MEDIUM** — `useChatChannelSubscription.ts:287-305`: `connectionState` dep forces full channel
   re-attach (re-subscribe + re-fetch Ably history + persisted page + reset 15s poll) on every
   connection-state blip; redundant fetches + hydration flicker, likely residual "re-syncing" feel.
2. **LOW** — In-memory per-instance rate limiters on the LLM and STT routes
   (`openai/.../route.next.ts:45`, `transcribe/route.next.ts:22`) don't bound spend across instances.
3. **LOW** — `transcribe/route.next.ts:229`: empty Content-Type bypasses the audio-type allowlist; plus
   INFO: `ChatApp.tsx` 5854-line monolith and `AgentHomeView.tsx` shipping flagged mock data.
