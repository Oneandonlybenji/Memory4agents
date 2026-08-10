# Chat App Surface Review

Generated: 2026-06-25  
Scope: source review of chat-owned frontend, backend, route, integration, schema, service-tool, sandbox, and report surfaces in this checkout. This report does not claim live `/chat` runtime proof.
Execution checklist: `.agents/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md`

## Executive Summary

Chat is no longer just a single Next app surface. The current source spans:

- `apps/chat-app`: standalone Next app served at `/chat`, with the app UI re-exported from `chat_components`.
- `apps/chat-app/src/app/api`: same-origin facades for backend routes, assistant tools, and transcription.
- `services/chat/chat-gateway`: Micronaut backend for core chat, attachments, notifications, realtime tokening, integrations, and tool-run execution.
- `services/chat/chat-service`: local tool packages for LLM plugin, communication matrix, external MCP/API handling, integration health, and ChatGPT sync.
- `services/chat/db/chat`, `apps/chat-app/db/*`, and `libraries/artifacts/schema-packs/chat/postgres`: production and app-local database/schema-pack surfaces.
- `apps/app-shell-app/src/app/api/*/chat-plugin`: App Shell AI plugin proxies for OpenAI, Gemini, and Claude.
- `launch/cloudflared/leadcaravan-legacy.yml`: public route ownership for `leadcaravan.com/chat`.

The good news: several older high-severity facade findings are fixed in current source. The backend facade has an explicit timeout, strips spoofable client IP headers, derives mutation origin from `nextUrl`, hard-gates localhost CSRF bypass outside production, and has focused passing tests.

The blocker: type/build proof is still not green. `bun run --cwd apps/chat-app/src/app check-types` now checks real source, but fails on dependency resolution and real `ChatApp.tsx` type errors. `next.config.ts` still has `typescript.ignoreBuildErrors: true`, so a Next build can hide these errors.

## Verification Run

| Command | Result | Notes |
| --- | --- | --- |
| `bun test apps/chat-app/src/app/api/backend/proxy.test.ts apps/chat-app/src/app/api/backend/route-policy.test.ts apps/chat-app/src/app/runtime-env.test.ts apps/chat-app/src/app/route-contract.test.ts` | PASS | 23 tests, 130 assertions, 35.59s. Covers route contract, runtime env, facade allowlist, CSRF/origin behavior, cookie forwarding, and unavailable backend response. |
| `bun run --cwd apps/chat-app/src/app check-types` | FAIL | `tsc --noEmit` failed after real source inclusion. Repeated `TS2307` dependency resolution errors for `lucide-react`, `@tanstack/react-query`, `ably`, `motion/react`, `gsap`, and checkout core aliases, plus real `ChatApp.tsx` type errors (`TS2740`, `TS2322`, `TS2339`). |
| `./gradlew --no-daemon test --tests chat.gateway.chat.ChatIntegrationProviderCatalogTest --console=plain` from `services/chat/chat-gateway` | NO GREEN RESULT | The filtered run scheduled sibling service tasks; `:game-service:test`, `:legal-service:test`, `:customer-success-service:test`, and `:tech-service:test` failed before a chat-specific result was captured. Interrupted after the run stalled beyond six minutes. |

## Surface Inventory

| Surface | Source | Current State | Review Notes |
| --- | --- | --- | --- |
| Canonical route | `apps/chat-app/src/app/route-contract.ts` | Ready metadata exists for `/chat/` | Single canonical route, session-required, backend-backed, fallback disabled. |
| Next entrypoint | `apps/chat-app/src/app/[[...path]]/page.next.tsx`, `layout.next.tsx` | Client-only catch-all | Page dynamically imports `ChatClientRoot` with `ssr: false`; layout sets `/chat/api` runtime facade globals and theme bootstrap. |
| Next config | `apps/chat-app/src/app/next.config.ts` | Functional but type-unsafe | `basePath: "/chat"` and package aliases are explicit. `typescript.ignoreBuildErrors: true` remains a release risk. |
| Main UI | `apps/chat-app/chat_components/ChatApp.tsx` | Very broad surface | 5,854 LOC; owns inbox, panels, assistant/coaching, CRM side panels, call/voice flows, project inbox, settings, watch views, queued/offline behavior. |
| Settings/runtime state | `apps/chat-app/src/app/contexts/SettingsContext.tsx` | Broad provider | 1,009 LOC and still high blast-radius for settings, integrations, preferences, and billing gates. |
| Backend facade | `apps/chat-app/src/app/api/backend/proxy.ts`, `route-policy.ts` | Improved and tested | 61 method-scoped allowlist rules. Current tests pass for CSRF, route blocking, response handling, no trusted forwarded-host/proto, no prod localhost bypass. |
| Assistant facade | `apps/chat-app/src/app/api/openai/chat-plugin/tools/route.next.ts`, `src/features/assistant/llm-plugin.ts` | Present, partially protected | App assistant posts through `/chat/api/backend/chat/tools/llm/ask`; current check-types cannot prove it because dependency/type proof is red. |
| Transcription | `apps/chat-app/src/app/api/transcribe/route.next.ts`, `VoiceMessagePanel.tsx` | Present | README documents Cloudflare Workers AI env requirements and 503 fallback behavior. Not runtime-verified in this pass. |
| Chat data model | `apps/chat-app/src/features/chat-data/api.ts` | Backend-first with offline/lab fallbacks | Uses `CHAT_APP_ROUTES.CHAT_APP` through offline query wrapper; production fallback disabled. |
| Chat runtime API | `apps/chat-app/src/features/chat-runtime/api.ts` | Broad API client | Covers bootstrap, chats, search, users, messages, comments, state, overrides, notifications, attachments, CRM document draft, and outbound provider sends. |
| Phone/call API | `apps/chat-app/src/features/phone/api.ts` | Backend-backed | Twilio numbers/logs/calls/voice token/supervision and Bland AI call start. |
| Calendar/projects/settings | `src/features/calendar`, `src/features/projects`, `src/features/settings` | Delegated/shared packages | Calendar delegates to static-server Google Calendar helpers; projects uses projects contract; settings re-export App Shell integration APIs. |
| Realtime | `services/chat/chat-gateway/src/main/kotlin/chat/gateway/platform/realtime`, `src/features/chat-runtime/realtime.ts` | Present | Ably token controller requires session; Ably channel hooks have tests. Runtime channel behavior was not live-tested. |
| Core backend | `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat` | Mature but broad | `ChatController` gates routes with `@SessionTokenValue`, session resolver/provider, and chat capability checks. `ChatService.kt` is 1,884 LOC. |
| Notifications | `services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications` | Present | Session + `ChatCapability.READ` gates list/read/dismiss/push subscription routes. Backend tests exist in the notifications package. |
| Attachments | `ChatAttachmentController`, storage/asset services, migrations | Present | Upload/download/public-link lifecycle exists. Prior memory says this is also a reusable primitive for CRM document attachments. Not runtime-verified here. |
| Integrations | `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations` | Very broad | 22 configuration classes, 27 controllers, 9 webhook controllers, 13 bridge services. Provider catalog lists many providers; not all have equal runtime depth. |
| App Shell AI plugins | `apps/app-shell-app/src/app/api/{openai,gemini,claude}/chat-plugin` | Present | Proxies expose bootstrap, chats, search, messages, state, send, integration management, credentials, manual sync, manifests/openapi. |
| Public routing | `launch/cloudflared/leadcaravan-legacy.yml` | Present | `leadcaravan.com/chat` and `/chat/*` route directly to App Shell at port 3000, not auth fallback. Live host not verified. |
| DB/schema | `services/chat/db/chat`, `apps/chat-app/db/*`, `libraries/artifacts/schema-packs/chat/postgres` | Split/mirrored | 26 production chat SQL files under `services/chat/db/chat`; 18 app-local source SQL files; 17 generated SQL files in both app-local and artifact schema-pack mirrors. |
| Local tool services | `services/chat/chat-service/*` | Present in moved path | Tool packages exist under `services/chat/chat-service`, but module/catalog references still point at old `services/chat/*` paths in some places. |
| Sandbox assets | `apps/chat-app/sandbox-apps/mobile-device` | Present | 9 mobile-device community app bundles; ownership matches prior move into chat app. |
| Test coverage | `apps/chat-app`, `services/chat/chat-gateway/src/test/kotlin` | Broad but not currently build-green | 84 frontend test/spec files under chat app app/features/components/pages; 137 backend test files under paths containing `chat`. Focused frontend route/facade tests pass. |

## Findings

### P0. Type and Build Proof Is Red

`bun run --cwd apps/chat-app/src/app check-types` fails. This is an improvement over the older false-green state because `tsconfig.json` now includes real source, but the surface is still not production-verifiable:

- Dependency/module resolution fails for UI/runtime packages and shared aliases (`lucide-react`, `@tanstack/react-query`, `ably`, `motion/react`, `gsap`, checkout core aliases).
- Real app type errors appear in `apps/chat-app/chat_components/ChatApp.tsx`, including missing required `ChatContactCard` fields, `Map<unknown, unknown>` where typed maps are expected, and property access on `unknown`.
- `apps/chat-app/src/app/next.config.ts` keeps `typescript.ignoreBuildErrors: true`, so build can bypass TypeScript failures.

Required closure:

1. Fix package/type resolution for the app-local `tsc` context.
2. Fix the real `ChatApp.tsx` type errors without weakening contracts.
3. Turn off `ignoreBuildErrors` only after the app-local and root chat build surfaces are green.

### P1. Runtime Proof Was Not Established

This report is source-grounded, not live-runtime proof. No browser check, authenticated `/chat/` load, backend session, Ably token, attachment upload/download, provider send, or public `leadcaravan.com/chat` probe was completed.

Required closure:

- Run local `/chat/` with App Shell + chat app + chat-gateway + Postgres.
- Verify `/chat/api/backend/chat-app`, `/chat/api/backend/chat/bootstrap`, `/chat/api/backend/ably/token`, message list/send, attachment upload/download, and one notification path with a real session.
- Separately verify public `leadcaravan.com/chat` routing when the target environment is up.

### P1. Catalog and Path Drift Around Chat Tool Services

`launch/module-catalog.yml` still lists chat tool services at:

- `services/chat/llm-plugin`
- `services/chat/communication-matrix`
- `services/chat/external-mcp-handler`

Current source has those packages under:

- `services/chat/chat-service/llm-plugin`
- `services/chat/chat-service/communication-matrix`
- `services/chat/chat-service/external-mcp-handler`

The old paths are absent in this worktree. This matters because future agents and scripts may follow the catalog and conclude the services are deleted instead of moved. The chat tool runtime itself is now represented in `ChatToolRunController` and `ChatToolRunService` under `chat-gateway`.

Required closure:

- Update module catalog, script metadata, observability docs, and any root-command aliases that still point at the old service paths.
- Add a path-existence guard so moved service tools cannot silently rot in catalog files.

### P1. Backend Gradle Proof Is Not Isolated Enough

The attempted focused command:

```bash
./gradlew --no-daemon test --tests chat.gateway.chat.ChatIntegrationProviderCatalogTest --console=plain
```

from `services/chat/chat-gateway` scheduled sibling service test tasks. Sibling tasks failed (`game-service`, `legal-service`, `customer-success-service`, `tech-service`) before a chat-specific green result was captured, and the command had to be interrupted after stalling.

Required closure:

- Provide a reliable chat-only backend proof command or Gradle task that does not schedule unrelated sibling service tests.
- Until that exists, report backend proof as blocked by task-graph isolation, not by the specific chat source under review.

### P1. Integration Surface Is Broader Than Runtime Depth

`ChatIntegrationProviderCatalog` lists a large catalog and sets `credentialEnabledProviderIds = supportedProviderIds`, while runtime defaults are implemented for a narrower subset in `ChatIntegrationRuntimeCredentialsService` and provider-specific controllers/services.

Observed runtime-heavy providers include Ably, Twilio, Infobip, Bland AI, WhatsApp, Telegram, Mailgun, Gmail/Microsoft mail placeholders, Messenger, iMessage, LinkedIn, Slack, Square, Discord, Teams, Authorize.Net, Paddle, Sezzle, X, and Plaid. The catalog also includes many CRM, ads, finance, insurance, auto, developer-tool, and enrichment providers.

Risk:

- The UI/API may appear to accept credentials for providers that have catalog metadata but no meaningful runtime bridge.
- Support status can be ambiguous unless the frontend distinguishes "credential stored", "syncable directory", "outbound bridge", "webhook receiver", and "fully operational".

Required closure:

- Split provider state into explicit capability flags rather than treating catalog membership as operational support.
- Keep `CHAT_PRODUCTION_BRIDGE_PROVIDER_IDS`, `channelDirectoryProviderIds`, backend controllers, and UI provider gating in sync.

### P2. Planned Provider Routes Are Partially Exposed

`apps/chat-app/src/features/chat-runtime/api.ts` includes outbound send helpers for providers such as Instagram and Messenger through `CHAT_OUTBOUND_MESSAGE_ROUTES`. The backend facade policy allows Messenger but intentionally blocks Instagram, and the route-policy tests assert planned Meta providers remain blocked until backend bridges exist.

Risk:

- A future UI wire-up can call a helper that is guaranteed to receive facade `403`.

Required closure:

- Keep planned provider helpers behind the same provider feature gate used by the facade.
- Add a compile-time or contract test that every production-enabled provider has both a frontend helper and an allowed backend facade route.

### P2. Maintainability Blast Radius Remains High

Large chat modules remain hard to reason about:

- `apps/chat-app/chat_components/ChatApp.tsx`: 5,854 LOC.
- `apps/chat-app/src/app/contexts/SettingsContext.tsx`: 1,009 LOC.
- `apps/chat-app/src/app/logic/chatChannelExperience.ts`: 944 LOC.
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatService.kt`: 1,884 LOC.

The test count is much better than older reports suggested, but the biggest files still carry a high review/change blast radius.

Required closure:

- Extract stable layout regions, provider-specific action modules, and settings sub-contexts only where it reduces real coupling.
- Keep extraction paired with behavior tests, not file movement alone.

### P2. Schema Ownership Is Split and Needs Guardrails

Current schema ownership spans:

- Production chat SQL: `services/chat/db/chat`.
- App-local source SQL: `apps/chat-app/db/chat-messaging`.
- App-local generated pack: `apps/chat-app/db/postgres-schema`.
- Artifact mirror: `libraries/artifacts/schema-packs/chat/postgres`.

The split is reasonable, but drift risk is real because production roots and app-local packs are both visible and the repo is already in heavy migration-path churn.

Required closure:

- Keep the schema-pack generator and drift checks in the chat app proof lane.
- Add a simple report row whenever production migrations move so app-local pack docs do not point at stale paths.

## Fixed Since Earlier Chat Reports

These older issues should not be re-opened without re-checking current source:

- Backend facade timeout exists via `AbortSignal.timeout(CHAT_FACADE_TIMEOUT_MS)`.
- Client-controlled `x-forwarded-for` and `x-real-ip` are no longer forwarded through the chat facade.
- Origin validation uses `request.nextUrl.origin`, not client-supplied forwarded host/proto.
- Localhost CSRF bypass is gated to non-production.
- Focused tests cover those proxy and route-policy behaviors and passed in this review.
- `check-types` no longer validates zero app files; it now fails on real source/dependency issues.

## Recommended Next Work Order

1. Make `bun run --cwd apps/chat-app/src/app check-types` green.
2. Remove or gate `typescript.ignoreBuildErrors` after typecheck is green.
3. Repair chat tool service path drift in module catalog/script metadata/observability docs.
4. Create a backend proof command that isolates chat-gateway tests from unrelated sibling service test failures.
5. Run live local `/chat/` proof with session, backend bootstrap, Ably token, message list/send, attachment upload/download, and notifications.
6. Run public-host proof for `leadcaravan.com/chat` separately if this report is used for deploy readiness.
7. Convert provider catalog support into explicit capability flags and align frontend gates with facade allowlist.

## Evidence Pointers

- Route contract: `apps/chat-app/src/app/route-contract.ts`
- Next entry: `apps/chat-app/src/app/[[...path]]/page.next.tsx`
- Runtime bootstrap: `apps/chat-app/src/app/layout.next.tsx`
- Next config: `apps/chat-app/src/app/next.config.ts`
- Main UI: `apps/chat-app/chat_components/ChatApp.tsx`
- Backend facade: `apps/chat-app/src/app/api/backend/proxy.ts`
- Facade allowlist: `apps/chat-app/src/app/api/backend/route-policy.ts`
- Chat API client: `apps/chat-app/src/features/chat-runtime/api.ts`
- Chat app data client: `apps/chat-app/src/features/chat-data/api.ts`
- Provider catalog: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationProviderCatalog.kt`
- Runtime credentials: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationRuntimeCredentialsService.kt`
- Core backend controller: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatController.kt`
- Tool-run backend controller: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/tools/ChatToolRunController.kt`
- Realtime token controller: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/platform/realtime/AblyTokenController.kt`
- Notification controller: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/ChatNotificationController.kt`
- Public route config: `launch/cloudflared/leadcaravan-legacy.yml`
- Module catalog: `launch/module-catalog.yml`
- Chat schema docs: `apps/chat-app/db/postgres-schema/README.md`
