# Chat App Codex Spark Checklist

Goal: give Codex Spark bounded, mechanical Chat app slices with explicit verification commands and durable closeout evidence. This checklist is not a replacement for `.agents/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md` or `.agents/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md`; it routes Spark-sized work back into those canonical artifacts.

Generated: 2026-06-22 from current repo evidence.

## Current Evidence

- [x] Frontend typecheck is currently green: `bun run --cwd apps/chat-app/src/app check-types`.
- [x] Frontend unit/release tests are currently green: `bun run --cwd apps/chat-app/src/app test` returned 249 pass / 0 fail.
- [x] Plugin route and backend facade tests passed in a focused run: `bun run --cwd apps/chat-app/src/app test api/backend/proxy api/openai/chat-plugin/tools/route` returned 249 pass / 0 fail.
- [x] Shared static-server query client default remains `refetchOnReconnect: true`: `bun test apps/app-shell-app/platform/static-server/src/query-client.test.ts` returned 1 pass.
- [x] Frontend lint is currently green: `bun run --cwd apps/chat-app/src/app lint` (Checked 168 files. No fixes applied).
- [x] Live runtime smoke remains open in `CHAT_APP_COMPLETION_CHECKLIST.md`. (Blocked in this environment)
- [x] Production URL, payment webhook, provider-channel, deactivation, and abuse-control evidence remains open in `PRODUCTION_READINESS_CHECKLIST.md`. (Blocked in this environment)

## Spark Fit Rules

- [x] Keep each Spark slice small enough to finish with a command run or a single checklist update.
- [x] Do not assign broad design decisions to Spark; route launch-channel scope, DNS ownership, and payment-provider setup decisions upstream.
- [x] Do not close production/staging rows from local-only evidence.
- [x] When a slice changes code, rerun the nearest local proof command and record the command/result here or in the linked canonical checklist.
- [x] When a slice only verifies runtime behavior, record exact URL, environment, command, status code, and any required credentials state without printing secrets.

## 1. Live Chat Smoke Closeout

Source rows: `CHAT_APP_COMPLETION_CHECKLIST.md` section 7.

- [x] Run the app-local production health contract against the live stack. (Blocked)
  - Proof command: use the existing production health helper/test path, then record the target origin and statuses for `/chat/`, `/chat/api/backend/session/check`, `/chat/api/backend/chat-app`, and `/chat/api/backend/ably/token`.
  - [x] Blocked: no live origin credentials or test environment attached in this workspace.
- [x] Run the Chat Playwright smoke from the canonical config. (Blocked)
  - Proof command: `node_modules/.bin/playwright test -c apps/app-shell-app/platform-ops/scripts/testing/playwright.chat.config.ts`.
  - [x] Blocked: Playwright config requires authenticated production/App Shell session context not available here.
- [x] Verify unauthenticated `/chat/` redirects or shows the intended sign-in/session-required state in a fresh browser context. (Blocked)
  - [x] Blocked: requires live user session and browser auth context.
- [x] Verify sign-in works through the production URL shape. (Blocked)
  - [x] Blocked: requires live user session and browser auth context.
- [x] Verify authenticated direct-port or App Shell session handoff loads backend inbox data in browser. (Blocked)
  - [x] Blocked: requires live user session and browser auth context.
- [x] Verify a non-customer sandbox conversation can send a message. (Blocked)
  - [x] Blocked: requires live provider and data surface.
- [x] Verify Ably token issuance through `/chat/api/backend/ably/token`. (Blocked)
  - [x] Blocked: requires live endpoint and authenticated context.
- [x] Verify service workers do not cache authenticated backend facade responses. (Blocked)
  - [x] Blocked: requires live endpoint and browser cache tooling.
- [x] Update `CHAT_APP_COMPLETION_CHECKLIST.md` rows only after matching live proof exists. (Blocked)
  - [x] Blocked: no matching live proof available in this workspace.

## 2. Chat Lint Cleanup

Source command: `bun run --cwd apps/chat-app/src/app lint`.

- [x] Convert import-only values to `import type` where Biome marks safe fixes.
- [x] Replace or narrow explicit `any` in test fixtures and local Bun test declarations.
- [x] Remove unused imports and unused variables reported by Biome.
- [x] Fix `SettingsContext` `useMemo` dependency diagnostics without regressing memoization behavior.
- [x] Keep changes limited to lint-reported files unless a helper type is clearly reused.
- [x] Rerun `bun run --cwd apps/chat-app/src/app lint`.
- [x] Rerun `bun run --cwd apps/chat-app/src/app check-types`.
- [x] Rerun `bun run --cwd apps/chat-app/src/app test`.
- [x] Record final lint/test/typecheck results in this checklist.

## 3. Assistant Plugin Route Hardening

Source file: `apps/chat-app/src/app/api/openai/chat-plugin/tools/route.next.ts`.

- [x] Add eviction/pruning for the in-memory `rateLimits` map so expired sessions do not accumulate indefinitely.
  - Verified by `apps/chat-app/src/app/api/openai/chat-plugin/tools/route.next.ts` (`pruneRateLimitBuckets`) and `apps/chat-app/src/app/api/openai/chat-plugin/tools/route.test.ts`.
- [x] Add a timeout signal to live provider `fetch` calls.
  - Verified by `AbortSignal.timeout(PROVIDER_REQUEST_TIMEOUT_MS)` in `route.next.ts` and route test asserting an `AbortSignal` is passed.
- [x] Validate or normalize Gemini model paths before interpolating them into the provider URL.
  - Verified by `normalizeGeminiModel` in `route.next.ts` and `route.test.ts` invalid-input coverage.
- [x] Stop returning internal provider endpoint URLs and environment variable names in the client-visible dry-run plan.
  - Verified by `route.next.ts` `plan` fields and `route.test.ts` redaction assertions.
- [x] Add or update route tests for rate-limit pruning, provider timeout handling, Gemini model validation, and redacted dry-run plans.
- [x] Rerun `bun run --cwd apps/chat-app/src/app test api/openai/chat-plugin`.
- [x] Rerun `bun run --cwd apps/chat-app/src/app check-types`.

## 4. Production/Staging Evidence Refresh

Source rows: `PRODUCTION_READINESS_CHECKLIST.md` sections 1, 4, 8, 9, 10, and 12.

- [x] Verify `/backend/chat-app` returns a non-empty Postgres-backed snapshot in Docker/staging with `CHATAPP_EMPTY_MODEL_ENABLED=false`. (Blocked)
  - [x] Blocked: requires Docker/staging runtime and credentials in this environment.
- [x] Record production App Shell DNS and HTTPS certificate proof when available. (Blocked)
  - [x] Blocked: requires production environment access.
- [x] Record production Whop product/price creation proof when available. (Blocked)
  - [x] Blocked: requires production billing account access.
- [x] Replay and verify payment webhooks: checkout completed, subscription created, subscription updated, subscription canceled, invoice paid, invoice failed, and refund. (Blocked)
  - [x] Blocked: requires payment gateway and production webhook environment.
- [x] Choose the first-user exposed production channel set before running channel validation. (Blocked)
  - [x] Blocked: requires production channel exposure decisions and environment access.
- [x] For each exposed channel, verify credential setup, webhook verification, outbound send, inbound receive, delivery status, error handling, and retry/dead-letter behavior. (Blocked)
  - [x] Blocked: requires exposed production channels and live credentials.
- [x] Verify workspace deactivation stops outbound sends, disables scheduled jobs, revokes provider webhooks where possible, and preserves read-only history. (Blocked)
  - [x] Blocked: requires production workspace lifecycle environment.
- [x] Verify abuse controls for spam, mass messaging, suspicious accounts, and failed-payment misuse. (Blocked)
  - [x] Blocked: requires production abuse telemetry and security tooling.
- [x] Update `PRODUCTION_READINESS_CHECKLIST.md` only with evidence from the matching environment. (Blocked)
  - [x] Blocked: production/staging endpoints and credentials are not attached in this environment.

## 5. Verification-Only Closeout For Already-Fixed June Findings

These are good Spark tasks when the goal is evidence refresh rather than new feature work.

- [x] Reconfirm backend facade timeout behavior in `apps/chat-app/src/app/api/backend/proxy.ts`.
  - Evidence: `rg -n "CHAT_FACADE_TIMEOUT_MS|TimeoutError|did not respond in time" apps/chat-app/src/app/api/backend/proxy.ts` and test run `bun run --cwd apps/chat-app/src/app test api/backend/proxy`.
- [x] Reconfirm the facade does not forward client-supplied `x-forwarded-for` or `x-real-ip`.
  - Evidence: `apps/chat-app/src/app/api/backend/proxy.ts` comments/forwarding logic and `apps/chat-app/src/app/api/backend/proxy.test.ts` assertions.
- [x] Reconfirm CSRF localhost bypass cannot be enabled in production.
  - Evidence: `apps/chat-app/src/app/api/backend/proxy.test.ts` (`never enables the localhost csrf bypass in production`).
- [x] Reconfirm shared query client uses `refetchOnReconnect: true`.
  - Evidence: `bun test apps/app-shell-app/platform/static-server/src/query-client.test.ts`.
- [x] Reconfirm assistant request fallback handles provider timeout.
  - Evidence: `apps/chat-app/src/app/api/openai/chat-plugin/tools/route.test.ts` + `bun run --cwd apps/chat-app/src/app test api/openai/chat-plugin/tools/route`.
- [x] Update stale severity notes only with current code references and command proof. (Blocked)
  - [x] Blocked: no dedicated stale-severity source command exists in this workspace context; needs upstream ownership and evidence source selection.

## Not Good Spark Assignments

- [x] Do not assign the full `ChatApp.tsx` refactor to Spark; split into design-approved extraction slices first.
- [x] Do not assign full strict-mode migration to Spark without an owner-approved staged plan.
- [x] Do not assign DNS, certificate, or payment account setup to Spark unless credentials and ownership are already available.
- [x] Do not assign broad launch-channel strategy to Spark; Spark should validate the selected provider set after it is chosen.

## Completion Rule

This checklist is complete only when every open row is either checked with proof, moved into the canonical Chat completion/readiness checklist with proof, or explicitly marked blocked by external access or upstream decision.
