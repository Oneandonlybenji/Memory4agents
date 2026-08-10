# Chat App Completion Checklist

Goal: finish the Chat app from the current working state to a production-ready, verified release.

Current checkout refresh 2026-06-11: Chat remains a transitional app with registry visibility enabled and 50 open / 57 done rows in this checklist. Prior green frontend/backend evidence is preserved, but current cross-app proof is blocked by root stack drift: `bun run build -- --dry-run` fails on the `game` and `sandbox` workspace filters while `dev` and `start` dry-runs still plan. Next Chat work is to refresh non-empty backend snapshot proof, choose first-launch provider/channel scope, and rerun production smoke through the current App Shell/public-front-end routing after the root build plan is fixed.

## Current Evidence

- [x] Frontend app tests pass from `apps/chat-app/src/app`: `bun run test` ran 205 passing tests.
- [x] Frontend app type check passes from `apps/chat-app/src/app`: `bun run check-types`.
- [x] Chat contracts tests pass from `libraries/contracts/chat`: `bun test src`.
- [x] Chat contracts type check passes from `libraries/contracts/chat`: `bun run check-types`.
- [x] Chat content type check passes from `libraries/content/chat`: `bun run check-types`.
- [x] Chat content tests pass from `libraries/content/chat`: `bun test src`.
- [x] Chat gateway script helper tests pass from `services/chat/chat-gateway`: `bun test scripts`.
- [x] Chat gateway type check passes from `services/chat/chat-gateway`: `WA_AAS_GRADLE_PROFILE=restricted bun run check-types` reached `BUILD SUCCESSFUL`.
- [x] Chat gateway CI build passes from `services/chat/chat-gateway`: latest `WA_AAS_GRADLE_PROFILE=restricted bun run build:ci` reached `BUILD SUCCESSFUL` in 11m 50s with 14 actionable tasks after local dev-admin sync permission and session-elevation coverage.
- [x] Live backend chat snapshot proof is recorded with authenticated session/data evidence: Docker backend was `running healthy 0`; `/backend/session/check`, `/backend/chat-app`, and `/backend/chat-app/sync` returned 200 using the localhost dev-admin session.
- [x] 2026-06-06 local-port closeout: chat frontend is served on the canonical direct port `3001` with base path `/chat`; `http://127.0.0.1:3001/chat` returned frontend HTML/200 during the local run, and `http://127.0.0.1:3001/chat?lab=1` loaded the local lab inbox snapshot (`Snapshot lab-chat-v1`).
- [x] 2026-06-06 backend availability check: Docker backend was recovered after a local dev Flyway V122 checksum repair and reported `running healthy 0`; unauthenticated `/backend/session/check` and `/chat/api/backend/session/check` returned expected `401 Unauthorized`, proving the backend/facade were reachable and the direct-port "backend unavailable" screen was an auth/session state, not a dead backend.
- [x] 2026-06-06 static-server shell fix: `libraries/platform/static-server/src/workspace-current-user.tsx` no longer requires a React Query provider at runtime; `bun run --cwd apps/chat-app/src/app check-types` and `bun run --cwd libraries/platform/static-server check-types` passed after the change.

## 1. Normalize App and Package Layout

- [x] Decide whether `apps/chat-app/src/app` remains the executable Next workspace and document that as the canonical frontend package.
- [x] Update checklist/readme commands that point at top-level `apps/chat-app` when the actual runnable package is `apps/chat-app/src/app`.
- [x] Verify `apps/chat-app/package.json` deletion or relocation is intentional and reflected in root workspace/package inventory.
- [x] Confirm moved component mirrors under `apps/chat-app/chat_components`, `apps/chat-app/chat_pages`, and `apps/chat-app/src/app/chat_components` are the intended layout.
- [x] Remove or archive stale references to the old `apps/chat-app/src/app/components/*` paths.
- [x] Ensure `.next` build output and stale lock files are excluded from source-controlled completion evidence.

## 2. Fix Chat Content Source Anchors

- [x] Fix `repoRoot` resolution in `libraries/content/chat/src/index.test.ts` if it points one directory above the repo.
- [x] Update `libraries/content/chat/src/data/manifest.json` source paths from old `apps/chat-app/src/features/chat-runtime` and `apps/chat-app/src/features/chat-data` anchors to paths that exist in this checkout.
- [x] Update runtime sample `sourcePath` entries in `libraries/content/chat/src/index.test.ts` that still point at removed or moved files.
- [x] Keep the gateway anchor pointed at `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatModels.kt` unless the backend model source moves.
- [x] Re-run `bun test src` from `libraries/content/chat`.
- [x] Re-run `bun run check-types` from `libraries/content/chat`.

## 3. Refresh Stale Completion Checklists

- [x] Update `apps/chat-app/README.md` with the current package path and verification commands.
- [x] Update `.agents/knowledge-base/Scrolls/checklists/by-source/services/chat/chat-gateway/chat_docs/chat-app-package-service-completion-checklist.md`.
- [x] Mark `ChatServiceTest` as present if the current test remains valid.
- [x] Mark Slack bridge tests as present if `SlackChatBridgeServiceTest` remains valid.
- [x] Mark Twilio bridge tests as present if `TwilioChatBridgeServiceTest` remains valid.
- [x] Keep remaining backend coverage gaps open instead of marking the whole service complete.
- [x] Update chat-gateway Node tool docs and command paths from stale `services/chat-app/*` references to live `services/chat/*` paths.
- [x] Update App Shell service-run command paths and script inventory references for chat-owned Node tool services from `services/chat-app/*` to `services/chat/*`.

## 4. Verify Chat Gateway Build Health

- [x] Run `WA_AAS_GRADLE_PROFILE=restricted bun run check-types` from `services/chat/chat-gateway`; current proof reached `BUILD SUCCESSFUL` after stale KSP recovery retries.
- [x] Run `WA_AAS_GRADLE_PROFILE=restricted bun run build:ci` from `services/chat/chat-gateway` on the latest tree; current proof reached `BUILD SUCCESSFUL` in 11m 50s with 14 actionable tasks after full CI stale-state cleanup and auth/access regression coverage.
- [x] If Gradle still downloads every run, fix local Gradle distribution/cache configuration instead of treating it as app logic.
- [x] If KSP or packaging fails after Gradle starts, capture the first real compiler or test failure and fix that slice.
- [x] Record the final command output summary in this checklist or a linked readiness note.

## 5. Add Backend Contract Coverage

- [x] Add route-contract parity coverage between chat-gateway controller annotations, the Next facade allowlist, and shared chat route constants.
- [x] Add negative authorization coverage for viewer/member sessions against restricted chat write routes; `ChatAccessPolicyTest` covers viewer write denials and member manager-only state denial, and passed in the 10m 36s `build:ci` run.
- [x] Add negative authorization coverage for viewer/member sessions against restricted chat admin/settings routes; `ChatAccessPolicyTest` covers integration, API-key, manual-sync, and manager-override route capabilities, and passed in the 10m 36s `build:ci` run.
- [x] Add cross-tenant tests for chat targets; `ChatRepositoryTest` asserts workspace-scoped room targets and user-scoped direct targets, and passed in the 10m 36s `build:ci` run.
- [x] Add cross-tenant tests for messages; `ChatRepositoryTest` denies cross-workspace message reads, writes, and state changes, and passed in the 10m 36s `build:ci` run.
- [x] Add cross-tenant tests for attachments; `ChatAttachmentStorageServiceTest` includes uploader-only public-link revocation denial, and passed in the latest 10m `build:ci` run.
- [x] Add cross-tenant tests for notifications; `ChatNotificationRepositoryTest` denies marking another recipient's notification read, and passed in the 10m 36s `build:ci` run.
- [x] Add cross-tenant tests for manager overrides; `ChatManagerOverrideRepositoryTest` scopes reviewable overrides to the active organization/workspace, and passed in the 10m 36s `build:ci` run.
- [x] Add cross-tenant tests for tool runs; `ChatToolRunServiceTest` rejects mismatched workspace and organization tool-run scopes, and passed in the 10m 36s `build:ci` run.

## 6. Prove Postgres-Backed Chat Snapshot

- [x] Start the Docker/staging stack with `CHATAPP_EMPTY_MODEL_ENABLED=false`; `docker inspect` reported backend `running healthy 0`.
- [x] Confirm `/backend/session/check` returns an authenticated session; localhost dev admin returned `authenticated: true`, `workspaceEntitlements.canUseChat: true`, and `chat:sync_directory` in workspace permissions.
- [x] Confirm `/backend/chat-app` returns `source` from the Postgres-backed snapshot path, not `not-yet-implemented`; response returned `source: "postgres-local-seed"` and `snapshotVersion: "local-chat-directory-v1"`.
- [x] Confirm `/backend/chat-app` returns non-zero counts for the required launch collections; response returned contacts, companies, properties, locations, offers, research, units, and channels all non-zero.
- [x] Confirm `/backend/chat-app/sync` returns snapshot status/resync metadata and no disabled Airtable runtime-sync exception; response returned 200 with `changed: false`, `source: "postgres-local-seed"`, and snapshot counts.
- [x] Record row counts from the relevant chat snapshot tables: snapshots 2, contacts 4, companies 4, properties 3, locations 3, offers 3, research 2, units 1, channels 1.
- [x] Keep local empty bootstrap allowed only for explicit local/lab development; Docker and dev now default `CHATAPP_EMPTY_MODEL_ENABLED=false`, and local/lab empty bootstrap requires an explicit `CHATAPP_EMPTY_MODEL_ENABLED=true` opt-in.
  - Evidence 2026-07-31: `application.yml` and `application-dev.yml` both resolve `chatapp.empty-model-enabled` from `${CHATAPP_EMPTY_MODEL_ENABLED:false}`, while `apps/chat-app/README.md` documents explicit local opt-in with `CHATAPP_EMPTY_MODEL_ENABLED=true`. Focused backend proof was attempted with `bun run --cwd services/chat/chat-gateway test --tests chat.gateway.integrations.airtable.frontend.ChatAppFrontendReadServiceTest` but the wrapper routed the filter to `:app-shell:test`; direct `./gradlew :test --tests chat.gateway.integrations.airtable.frontend.ChatAppFrontendReadServiceTest` from `services/chat/chat-gateway` reached `:kspKotlin` and failed with `Java heap space`.

## 7. Run Live Chat Smoke

- [ ] 2026-08-01: reproduce the authenticated App Shell `/chat` data-loading failure and identify the exact failed request.
- [ ] 2026-08-01: fix the smallest owning Chat frontend or gateway path and add focused regression coverage.
- [ ] 2026-08-01: verify the current-checkout source checks plus authenticated browser inbox data load.
- [x] Start backend dependencies required for local chat smoke; `docker compose -f launch/compose.yaml up -d --build backend postgres hot-redis redpanda minio` recovered the backend after the local dev Flyway V122 checksum repair, and Docker health reported `running healthy 0`.
- [x] Start the direct chat frontend on the canonical local port; `bun run --cwd apps/chat-app/src/app dev:raw` served the app on port `3001` with base path `/chat`.
- [ ] Run the app-local production health contract against the live stack.
- [x] Run `node_modules/.bin/playwright test -c scripts/testing/playwright.chat.config.ts`.
  - Evidence 2026-07-31: against a current-checkout direct Chat dev server on `127.0.0.1:4301`, `env WA_AAS_E2E_BASE_URL=http://127.0.0.1:4301 WA_AAS_E2E_NO_WEBSERVER=1 node_modules/.bin/playwright test -c apps/app-shell-app/platform-ops/scripts/testing/playwright.chat.config.ts --project=desktop-chrome` passed 4 lab smoke tests and skipped the credentialed production smoke.
- [x] Verify unauthenticated backend reachability from the direct chat port; `/chat/api/backend/session/check` returned `401 Unauthorized` instead of connection failure.
- [x] Verify local no-auth lab mode loads on the direct chat port; `/chat?lab=1` rendered the inbox snapshot and `Snapshot lab-chat-v1`.
- [ ] Verify unauthenticated `/chat/` redirects or presents the sign-in/session-required state correctly in a fresh browser.
- [ ] Verify sign-in works through the production URL shape.
- [ ] Verify authenticated direct-port or App Shell session handoff loads backend inbox data in browser.
- [x] Verify a non-customer sandbox conversation can send a message.
  - Evidence 2026-07-31: the current-checkout Playwright chat smoke opened `Sandbox Test`, waited for the non-customer validation room and composer, sent `E2E check: sandbox message was composed from the browser.`, and asserted the message appeared in the conversation log.
- [ ] Verify Ably token issuance through `/chat/api/backend/ably/token`.
  - Evidence gap 2026-07-31: the current-checkout lab Playwright smoke still logs unhandled mocked `GET /backend/ably/token` / Ably auth failures; the running Docker App Shell/backend containers were mounted from a different checkout, so they cannot prove current-checkout token issuance.
- [ ] Verify service workers do not cache authenticated backend facade responses.
  - Evidence gap 2026-07-31: `playwright.chat.config.ts` sets `serviceWorkers: "block"`, so the current smoke cannot prove browser service-worker cache behavior. Run a dedicated service-worker-enabled browser lane or authenticated App Shell smoke before closing this row.

## 8. Finish Production External Setup

- [ ] Add DNS records for the production App Shell origin.
- [ ] Confirm HTTPS certificate issuance.
- [ ] Create production Whop products/prices for Chat plans.
- [ ] Verify checkout completed webhook replay.
- [ ] Verify subscription created webhook replay.
- [ ] Verify subscription updated webhook replay.
- [ ] Verify subscription canceled webhook replay.
- [ ] Verify invoice paid webhook replay.
- [ ] Verify invoice failed webhook replay.
- [ ] Verify refund webhook replay.
- [ ] Record production webhook idempotency proof.

## 9. Validate Channel Production Gates

- [ ] For each exposed production channel, verify credential setup.
- [ ] For each exposed production channel, verify webhook verification.
- [ ] For each exposed production channel, verify outbound send.
- [ ] For each exposed production channel, verify inbound receive.
- [ ] For each exposed production channel, verify delivery status updates.
- [ ] For each exposed production channel, verify provider error handling.
- [ ] For each exposed production channel, verify retry or dead-letter behavior.
- [ ] Keep planned Meta/provider channels hidden until all bridge checks pass.

## 10. Complete Offboarding and Abuse Controls

- [ ] Add workspace deactivation behavior that stops outbound sends.
- [ ] Disable scheduled jobs during workspace deactivation.
- [ ] Revoke provider webhooks during workspace deactivation where provider APIs support it.
- [ ] Preserve read-only history after workspace deactivation.
- [ ] Add abuse controls for spam and mass messaging.
- [ ] Add abuse controls for suspicious signup/account behavior.
- [ ] Add abuse controls for failed-payment misuse.
- [ ] Verify abuse controls do not block the production sandbox test channel.

## 11. Final Acceptance

- [ ] New user can visit the production URL, sign up, verify email, and create a workspace.
- [ ] User can choose a plan, pay, and return to Chat with active entitlements.
- [ ] User can complete onboarding and connect at least one supported production channel.
- [ ] User can send and receive a real chat message on a paid-enabled channel.
- [ ] Billing page shows subscription state and supports payment method/invoice access.
- [ ] Tooltips and first-run guidance work on desktop and mobile.
- [ ] Owner can invite and remove a user.
- [ ] Owner can cancel subscription and the app moves to read-only or scheduled-cancel state.
- [ ] Production smoke tests pass.
- [ ] Webhook replay tests pass.
- [ ] Security review confirms tenancy isolation.
- [ ] Security review confirms billing authorization.
- [ ] Security review confirms webhook signatures.
- [ ] Security review confirms secret handling.

## Completion Rule

Do not mark this checklist complete until frontend checks, package checks, chat-gateway checks, live runtime proof, production payment/webhook proof, and security review all have current evidence.
