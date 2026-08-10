# Chat App Surface Review Checklist

Created: 2026-06-25
Source report: `.agents/reports/app-chat/CHAT_APP_SURFACE_REVIEW_2026-06-25.md`

Goal: turn the 2026-06-25 Chat app surface review into executable closure work with explicit source, local runtime, backend, and live/public proof gates.

## Current Evidence From Source Report

- [x] Source review inventory was created for Chat frontend, backend, route, integration, schema, service-tool, sandbox, and App Shell plugin surfaces.
- [x] Focused frontend facade/route tests passed: `bun test apps/chat-app/src/app/api/backend/proxy.test.ts apps/chat-app/src/app/api/backend/route-policy.test.ts apps/chat-app/src/app/runtime-env.test.ts apps/chat-app/src/app/route-contract.test.ts` -> 23 tests, 130 assertions.
- [x] Current backend facade source has timeout enforcement through `AbortSignal.timeout(CHAT_FACADE_TIMEOUT_MS)`.
- [x] Current backend facade source no longer forwards client-controlled `x-forwarded-for` or `x-real-ip`.
- [x] Current backend facade source derives mutation origin from `request.nextUrl.origin`, not client-supplied forwarded host/proto.
- [x] Current backend facade source hard-gates localhost CSRF bypass to non-production.
- [x] `check-types` now includes real Chat source instead of validating zero app files.
- [x] `bun run --cwd apps/chat-app/src/app check-types` is green on the current checkout.
- [ ] Backend focused proof is green on a chat-only task path.
- [ ] Live local `/chat/` runtime proof is complete.
- [x] Public `leadcaravan.com/chat` routing proof is complete.

## P0: Make Type And Build Proof Green

- [x] Capture the current full `bun run --cwd apps/chat-app/src/app check-types` output into this checklist or a linked evidence note.
- [x] Fix app-local dependency/type resolution for `lucide-react`.
- [x] Fix app-local dependency/type resolution for `@tanstack/react-query`.
- [x] Fix app-local dependency/type resolution for `ably`.
- [x] Fix app-local dependency/type resolution for `motion/react`.
- [x] Fix app-local dependency/type resolution for `gsap` and `gsap/ScrollTrigger` through the mirrored UI kit path.
- [x] Fix app-local dependency/type resolution for checkout core aliases referenced by mirrored shell components.
- [x] Fix `apps/chat-app/chat_components/ChatApp.tsx` missing required `ChatContactCard` fields without weakening the shared contract.
- [x] Fix `apps/chat-app/chat_components/ChatApp.tsx` `Map<unknown, unknown>` mismatches by typing map construction at the source.
- [x] Fix `apps/chat-app/chat_components/ChatApp.tsx` property access on `unknown` by narrowing or typing the source collection.
- [x] Re-run `bun run --cwd apps/chat-app/src/app check-types` and record the green result.
  - Evidence 2026-07-25: `bun run --cwd apps/chat-app/src/app check-types` completed with exit 0 after adding app-local `tsconfig.json` paths for `lucide-react`, `@tanstack/react-query`, `ably`, `motion/react`, `gsap`, and `@wa-aas/checkout-core`; output was `tsc --noEmit` with no TypeScript errors.
- [x] Run the app-local Chat test suite after type fixes and record pass/fail.
  - Evidence 2026-07-25: `bun run --cwd apps/chat-app/src/app test` completed with 392 pass, 0 fail, 1,743 assertions after adding shell-route backend proof entries and updating the moved CRM documents controller proof path in `chat-production-contract.test.ts`.
- [x] Run the focused facade/route test command from the source report again and record pass/fail.
  - Evidence 2026-07-25: `bun test apps/chat-app/src/app/api/backend/proxy.test.ts apps/chat-app/src/app/api/backend/route-policy.test.ts apps/chat-app/src/app/runtime-env.test.ts apps/chat-app/src/app/route-contract.test.ts` completed with 24 pass, 0 fail, 135 assertions.
- [x] Review `apps/chat-app/src/app/next.config.ts` `typescript.ignoreBuildErrors: true` after typecheck is green.
- [x] Remove or strictly gate `typescript.ignoreBuildErrors: true` so Chat builds cannot hide TypeScript failures.
  - Evidence 2026-07-25: removed the Chat `next.config.ts` `typescript.ignoreBuildErrors` override after app-local typecheck passed.
- [x] Run the Chat app build command and record the result after the typecheck/build-error policy is fixed.
  - Attempt 2026-07-25: `bun run --cwd apps/chat-app/src/app build` compiled successfully on each retry but the Next build worker exited with code 1 during/after the TypeScript phase; the wrapper retried 3 times and exited 1 without TypeScript diagnostics.
  - Follow-up 2026-07-25: `WA_AAS_PRESERVE_PACKAGE_NODE_MODULES=true bun run --cwd apps/chat-app/src/app build` also compiled successfully on each retry and then failed the same way, so the blocker is not caused by the wrapper's hidden-node-modules mirror.
  - Evidence 2026-07-25: `bun run --cwd apps/chat-app/src/app build` completed with exit 0 after keeping TypeScript failure enforcement enabled and switching the Next build typecheck worker to `experimental.workerThreads`; output included `Compiled successfully`, `Running TypeScript`, `Finished TypeScript in 54s`, route collection for `/_not-found`, `/[[...path]]`, `/api/backend/[...backendPath]`, `/api/openai/chat-plugin/tools`, `/api/speak`, `/api/tech-cli/run`, `/api/tech-cli/scripts`, and `/api/transcribe`, then `Collecting build traces`.

## P1: Establish Local Runtime Proof

- [ ] Start the required local stack: App Shell, Chat app, chat-gateway/backend, Postgres, and required backing services.
  Attempt 2026-07-26: `docker compose -f launch/compose.yaml ps` showed `wa-aas-app-shell` on `127.0.0.1:3000`, `wa-aas-backend` on `127.0.0.1:8080` with `Up ... (healthy)`, plus Postgres, Redis, Redpanda, MinIO, and Lead Caravan fallback services. The running service list did not show a separate Chat app container, so this required stack row remains open.
- [ ] Verify a valid local authenticated session is available for Chat runtime probes.
  Attempt 2026-07-26: `curl --max-time 8 --include --silent --show-error http://127.0.0.1:3000/backend/session/check` rewrote to `http://backend:8080/backend/session/check` and returned HTTP 401 `{"code":"UNAUTHORIZED","message":"Unauthorized",...}`; direct `http://127.0.0.1:8080/backend/session/check` also returned HTTP 401. No authenticated local session was available.
- [ ] Verify `/chat/` loads in a browser with the expected session-required or authenticated state.
  Attempt 2026-07-26: `curl --max-time 8 --include --silent --show-error http://127.0.0.1:3000/chat/` returned HTTP 307 to `/login?returnTo=%2Fchat%2F&proxyAlert=no_session`; App Shell logs recorded `shell.direct_url.denied` with `reason: missing_session` for route `/chat/`. Browser rendering proof remains open.
- [ ] Verify `/chat/api/backend/session/check` returns the expected authenticated or unauthenticated status without connection failure.
  Attempt 2026-07-26: `curl --max-time 8 --include --silent --show-error http://127.0.0.1:3000/chat/api/backend/session/check` returned HTTP 307 to `/login?returnTo=%2Fchat%2Fapi%2Fbackend%2Fsession%2Fcheck&proxyAlert=no_session`; direct App Shell/backend session endpoints returned HTTP 401 without connection failure, but the `/chat/api/...` route remains guarded by missing-session routing.
- [ ] Verify `/chat/api/backend/chat-app` returns a backend model and does not silently fall back to lab/empty data in production-like mode.
- [ ] Verify `/chat/api/backend/chat/bootstrap` returns bootstrap data with rooms/chats/session.
- [ ] Verify `/chat/api/backend/ably/token` issues a realtime token for an authenticated session.
- [ ] Verify message list fetch through `/chat/api/backend/chat/chats/{chatId}/messages`.
- [ ] Verify a non-customer sandbox message send through the backend facade.
- [ ] Verify message state/update path through `/chat/api/backend/chat/chats/{chatId}/state`.
- [ ] Verify attachment upload through `/chat/api/backend/chat/attachments/upload`.
- [ ] Verify attachment authenticated download through `/chat/api/backend/chat/attachments/{attachmentId}/download`.
- [ ] Verify notification list through `/chat/api/backend/chat/notifications`.
- [ ] Verify notification read/dismiss mutation path.
- [ ] Verify service worker/offline behavior does not cache authenticated backend facade responses.
- [ ] Record browser screenshots or Playwright output for the authenticated Chat runtime proof.

## P1: Establish Public Route Proof

- [x] Confirm the intended target environment for `leadcaravan.com/chat` before probing public routes.
  Evidence 2026-07-26: `launch/cloudflared/leadcaravan-legacy.yml` identifies the dedicated Lead Caravan tunnel as the canonical production tunnel for `leadcaravan.com` hostnames before the public probes.
- [x] Verify `launch/cloudflared/leadcaravan-legacy.yml` still routes `/chat` and `/chat/*` directly to App Shell on port 3000.
  Evidence 2026-07-26: `launch/cloudflared/leadcaravan-legacy.yml` routes hostname `leadcaravan.com` path `/chat` and path `/chat/*` to `service: http://app-shell:3000`.
- [x] Probe `https://leadcaravan.com/chat` and record HTTP status, route-state headers if present, and final URL.
  Evidence 2026-07-26: `curl --max-time 20 --silent --show-error --include https://leadcaravan.com/chat` returned HTTP/2 307 from Cloudflare/App Shell with `location: /login?returnTo=%2Fchat&proxyAlert=no_session`, `set-cookie: wa_aas_app_route_state=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT`, and no origin/Cloudflare 5xx.
- [x] Probe `https://leadcaravan.com/chat/` and record HTTP status, route-state headers if present, and final URL.
  Evidence 2026-07-26: `curl --max-time 20 --silent --show-error --include https://leadcaravan.com/chat/` returned HTTP/2 307 from Cloudflare/App Shell with `location: /login?returnTo=%2Fchat%2F&proxyAlert=no_session`, `set-cookie: wa_aas_app_route_state=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT`, and no origin/Cloudflare 5xx.
- [x] Verify unauthenticated public behavior is a sign-in/session-required state, not a Cloudflare/origin failure.
  Evidence 2026-07-26: `curl --max-time 20 --silent --show-error --include 'https://leadcaravan.com/login?returnTo=%2Fchat&proxyAlert=no_session'` returned HTTP/2 200 text/html and rendered the Lead Caravan sign-in page with alert text indicating the session was missing.
- [ ] Verify authenticated public Chat load if production-safe credentials are available.
  BLOCKED 2026-07-26: no production-safe credentials were available in this run, so this remains unproven.
- [ ] Keep public proof open if only source routing is verified.

## P1: Repair Chat Tool Service Path Drift

- [x] Update `launch/module-catalog.yml` chat tool service paths from old `services/chat/*` roots to current `services/chat/chat-service/*` roots.
  Evidence: root `launch/module-catalog.yml:34/40/46` already at `services/chat/chat-service/{llm-plugin,communication-matrix,external-mcp-handler}` (fixed by prior commit; confirmed 2026-07-11).
- [x] Update script metadata references that still point at `services/chat/llm-plugin`.
  Evidence: `apps/app-shell-app/platform-ops/scripts/quality/check-service-require-paths.mjs:18-21` serviceRoots repointed to `chat-service/*`; `rg` finds no remaining live-authoritative old refs (archived/generated/prose left as-is).
- [x] Update script metadata references that still point at `services/chat/communication-matrix`.
  Evidence: same edit as above; also fixed divergent duplicate `server-launcher/launch/module-catalog.yml:34/40/46`.
- [x] Update script metadata references that still point at `services/chat/external-mcp-handler`.
  Evidence: same edits as above.
- [x] Update observability docs/config that still point at old Chat tool service paths.
  Evidence: `rg` over live `*.{yml,yaml,json,toml,mjs,js,ts}` (excl reports/sbom) found NO live observability config referencing old chat tool paths — nothing to change.
- [x] Update root-command aliases or service-run docs that still point at old Chat tool service paths.
  Evidence: no root `package.json`/`launch` aliases reference old paths. (Backend service-run Kotlin CODE does — see the RUNTIME DRIFT note below; that is a code bug, not a doc/alias.)
- [ ] Add or update a path-existence guard so catalog/script metadata cannot point at missing Chat tool directories.
  BLOCKED (needs decision): no existing catalog-path guard. `check-service-require-paths.mjs` silently skips missing roots (line ~64) and 12 non-chat serviceRoots are ALSO stale post-`*-service/` move, so hardening it to assert existence needs a broader all-services refresh, out of this chat section's scope.
- [x] Run the guard or focused tests for the catalog/path metadata and record the result.
  Evidence: `node .../check-service-require-paths.mjs` → exit 0 "service require path check passed" (re-run 2026-07-11 after the fix); `check:repo-structure` → exit 0.
- [ ] Verify `services/chat/chat-service/llm-plugin` package command surface still works or record its blocker.
  BLOCKED (env, not path drift): `bun run --cwd services/chat/chat-service/llm-plugin test:unit` → `Cannot find module '@wa-aas/pipeline-runtime'` under `--no-install` (workspace dep unlinked in this checkout). Package scripts/entrypoint are intact.
- [ ] Verify `services/chat/chat-service/communication-matrix` package command surface still works or record its blocker.
  BLOCKED (env): same `@wa-aas/pipeline-runtime` missing-dep blocker.
- [ ] Verify `services/chat/chat-service/external-mcp-handler` package command surface still works or record its blocker.
  BLOCKED (env): same `@wa-aas/pipeline-runtime` missing-dep blocker.

> **⚠ NEW RUNTIME DRIFT (surfaced 2026-07-11, high priority — not fixed here):** the real load-bearing path drift is in backend Kotlin, not config. `services/chat/chat-gateway/.../tools/ChatToolRunService.kt:460/474/499` and `services/App-Shell/app-shell/.../serviceruns/ServiceRunHandlers.kt:22/94/332/341/350/359/368` still invoke `scriptPath = "services/chat/{tool}/src/index.js"` — the pre-move path. Those tools now live under `services/chat/chat-service/{tool}/`, so **chat service-run tool invocation is broken at runtime**. Fix = repoint those string literals to `chat-service/` and update paired assertions (`ChatToolRunServiceTest.kt:51/136/153/160`, `apps/crm-app/src/app/crm-production-real-data.test.ts:122`). Deferred: needs a chat-gateway KSP build (~16 min, `-Xmx16g`) to verify — hand to backend-builder.

## P1: Create A Reliable Chat Backend Proof Path

- [x] Identify why `./gradlew --no-daemon test --tests chat.gateway.chat.ChatIntegrationProviderCatalogTest --console=plain` schedules unrelated sibling service test tasks.
  Evidence 2026-07-25: from `services/chat/chat-gateway`, `./gradlew --no-daemon --dry-run test --tests chat.gateway.chat.ChatIntegrationProviderCatalogTest --console=plain` selected every matching `test` task in the multi-project Gradle build, including `:app-shell:test`, `:customer-success-service:test`, `:game-service:test`, `:legal-service:test`, `:product-service:test`, and `:tech-service:test`; the task name is unqualified.
- [x] Add or document a chat-gateway-only test command that does not run unrelated sibling service tests.
  Evidence 2026-07-25: from `services/chat/chat-gateway`, `./gradlew --no-daemon --dry-run :test --tests chat.gateway.chat.ChatIntegrationProviderCatalogTest --console=plain` selected dependency compile/jar tasks plus only the root chat-gateway `:test` task; no sibling service `:...:test` tasks were scheduled. Use `./gradlew --no-daemon :test --tests <filter> --console=plain` for chat-gateway-only test execution.
- [ ] Add proof for `ChatIntegrationProviderCatalogTest` through the isolated path.
  Attempt 2026-07-25: `./gradlew --no-daemon :test --tests chat.gateway.chat.ChatIntegrationProviderCatalogTest --console=plain` initially avoided sibling tests but hit an in-tree App Shell KSP cleanup race. Retrying with relocated build output, `GRADLE_BUILD_ROOT_DIR=/tmp/wa-aas-chat-gateway-proof.0TJScL ./gradlew --no-daemon :test --tests chat.gateway.chat.ChatIntegrationProviderCatalogTest --console=plain`, got past that race but failed before tests in root `:compileKotlin` with unresolved backend references including `chat.gateway.access`, `chat.gateway.auth.session.AuthenticatedSession`, `chat.gateway.assets.*`, and project workflow `userId`. The App Shell dependency jar contained the missing `chat.gateway.access`, `auth.session`, `http.api`, and `assets` classes, so this remains a backend compile/classpath-source blocker, not a green Chat catalog proof.
- [ ] Add proof for core `chat.gateway.chat` tests through the isolated path.
- [ ] Add proof for chat notification tests through the isolated path.
- [ ] Add proof for chat attachment tests through the isolated path.
- [ ] Add proof for chat integration bridge/verifier tests through the isolated path.
- [ ] Record any remaining Gradle/KSP/cache blocker separately from Chat source failures.

## P1: Clarify Provider Capability States

- [x] Inventory provider IDs in `ChatIntegrationProviderCatalog`.
  Evidence: 155 IDs in `providerIds` (`ChatIntegrationProviderCatalog.kt:45-201`); full matrix in `.agents/reports/app-chat/CHAT_PROVIDER_CAPABILITY_INVENTORY_2026-07-11.md`.
- [x] Inventory provider defaults in `ChatIntegrationRuntimeCredentialsService`.
  Evidence: `defaultsFor` branches `RuntimeCredentialsService.kt:100-281` (inventory report §matrix); found gmail/microsoft-mail inconsistency (branch exists but omitted from `runtimeDefaultsProviderIds`).
- [x] Inventory providers with dedicated backend controllers.
  Evidence: per-provider `*Controller.kt` citations in inventory report matrix.
- [x] Inventory providers with webhook controllers.
  Evidence: inbound chat webhooks vs intentionally-excluded payment webhooks (`Catalog.kt:242-247,248-259`) documented in inventory report.
- [x] Inventory providers with outbound bridge services.
  Evidence: `outboundBridgeProviderIds` (`Catalog.kt:228-239`) + `*ChatBridgeService.kt` per provider, inventory report matrix.
- [x] Inventory providers with channel-directory sync support.
  Evidence: `channelDirectoryProviderIds` (`Catalog.kt:206-220`); note directory-sync false friends (Zendesk/Intercom/Shopify sync CRM records via `ChatIntegrationManualSyncCatalog.kt`, not chat channels).
- [ ] Define explicit capability flags: `credentialStorage`, `runtimeDefaults`, `directorySync`, `outboundSend`, `inboundWebhook`, `deliveryStatus`, `manualSync`, and `productionVisible`.
- [ ] Replace any UI assumption that catalog membership equals operational support.
- [ ] Align `CHAT_PRODUCTION_BRIDGE_PROVIDER_IDS` with backend facade allowlist and backend bridge reality.
  NOTE (2026-07-11): inventory found a concrete misalignment — `infobip` is backend-complete + in backend `productionVisibleProviderIds` but absent from BOTH `chat-config.ts` and `route-policy.ts`, so it is frontend-unreachable in production. Fix is a scoped frontend follow-up (add `infobip` to both allowlists, or document why hidden). See inventory report Key Finding.
- [ ] Add a contract test that every production-visible provider has the required backend route/facade coverage.
- [ ] Add a contract test that planned providers remain hidden or blocked until backend bridges exist.

## P2: Keep Planned Provider Routes Safe

- [ ] Verify all outbound helpers in `apps/chat-app/src/features/chat-runtime/api.ts`.
- [ ] Verify all outbound route builders in `CHAT_OUTBOUND_MESSAGE_ROUTES`.
- [ ] Verify all outbound provider routes allowed by `apps/chat-app/src/app/api/backend/route-policy.ts`.
- [ ] Confirm Instagram remains blocked until backend support exists.
- [ ] Confirm Messenger is allowed only if backend send support is ready for the intended launch scope.
- [ ] Add frontend gating so planned provider helpers cannot be invoked from production UI.
- [ ] Add a regression test that frontend enabled providers match facade allowed routes.

## P2: Reduce Maintainability Blast Radius

- [ ] Identify the highest-risk responsibilities inside `apps/chat-app/chat_components/ChatApp.tsx`.
- [ ] Extract stable layout regions only where behavior and ownership are clear.
- [ ] Extract provider-specific send/action policy only where it reduces coupling.
- [ ] Add or update behavior tests around any extracted Chat app surface.
- [ ] Identify high-churn responsibilities inside `apps/chat-app/src/app/contexts/SettingsContext.tsx`.
- [ ] Split settings context only where subscriber/render blast radius is reduced.
- [ ] Add or update behavior tests around any extracted settings context.
- [ ] Review `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatService.kt` for natural service boundaries.
- [ ] Avoid file-move-only refactors that do not reduce proof burden or coupling.

## P2: Guard Schema Ownership And Drift

- [ ] Confirm production chat SQL root is `services/chat/db/chat`.
- [ ] Confirm app-local source SQL root is `apps/chat-app/db/chat-messaging`.
- [ ] Confirm generated app-local pack root is `apps/chat-app/db/postgres-schema`.
- [ ] Confirm generated artifact mirror root is `libraries/artifacts/schema-packs/chat/postgres`.
- [ ] Update `apps/chat-app/db/postgres-schema/README.md` if any production migration roots are stale.
- [ ] Run `bun run --cwd apps/chat-app schema:postgres` after schema source changes.
- [ ] Run any available schema-pack drift/check command and record the result.
- [ ] Add a checklist/report row whenever production migration roots move.

## Documentation And Cross-Linking

- [x] Link this checklist from the source report.
- [ ] Link the source report from any active Chat completion/readiness checklist that supersedes or depends on it.
- [ ] Keep the older `CHAT_APP_PRODUCTION_READINESS_REPORT.md` and `CHAT_APP_SEVERITY_CONFIRMATION_2026-06-15.md` as historical context only when current source disagrees.
- [ ] Update `apps/chat-app/README.md` verification commands if the proof lanes change.
- [ ] Record all final proof commands and outputs in this checklist before marking it complete.

## Completion Rule

Do not mark this checklist complete until:

- [x] Chat app typecheck is green on current source.
- [x] Chat app build is green without hiding TypeScript failures.
- [x] Focused frontend route/facade tests pass on current source.
- [ ] Chat backend proof is green through an isolated chat-gateway proof path.
- [ ] Local authenticated `/chat/` runtime proof is complete.
- [ ] Attachment, notification, Ably token, message list, and message send paths have runtime evidence.
- [ ] Public `leadcaravan.com/chat` proof is complete or explicitly marked out of scope for the release.
- [ ] Chat tool service path drift is repaired and guarded.
- [ ] Provider support states are represented as explicit capabilities, not inferred from catalog membership.
