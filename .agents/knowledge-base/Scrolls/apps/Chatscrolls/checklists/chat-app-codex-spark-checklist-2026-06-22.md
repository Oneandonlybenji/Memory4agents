# Chat App Codex Spark Checklist

Created: 2026-06-22
Scope: bounded chat-app tasks suitable for Codex Spark execution. This checklist routes live/runtime/prod validation back to app-owned canonical checklists for evidence-heavy closure.

Target surfaces:
- `apps/chat-app/CODEX_SPARK_CHECKLIST.md`
- `.agents/apps/Chatscrolls/checklists/CHAT_APP_COMPLETION_CHECKLIST.md`
- `.agents/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md`

## 1) Quick Scope Gate

- [x] Define scope as source-level + bounded verification (tests, lint/type commands, file-level hardening).
- [x] Exclude DNS, certificate, payment account setup, channel/provider proof, or full security/governance decisions from Spark.
- [x] Exclude any production readiness row unless required proof exists in production/staging environments.

## 2) Chat App Baseline Evidence

- [x] Verify frontend types are green: `bun run --cwd apps/chat-app/src/app check-types`.
- [x] Verify frontend tests are green: `bun run --cwd apps/chat-app/src/app test` (249 pass, 0 fail currently observed).
- [x] Verify plugin and proxy tests pass: `bun run --cwd apps/chat-app/src/app test api/backend/proxy api/openai/chat-plugin/tools/route` (249 pass, 0 fail previously observed).
- [x] Verify shared query-client behavior: `bun test apps/app-shell-app/platform/static-server/src/query-client.test.ts` (1 pass).
- [x] Resolve lint debt: `bun run --cwd apps/chat-app/src/app lint` (Checked 168 files. No fixes applied).

## 3) Assistant Plugin Route Hardening

- [x] Confirm map-pruning fix exists and is covered (`pruneRateLimitBuckets` + tests).
- [x] Confirm provider timeout signal exists and is covered by tests.
- [x] Confirm provider model normalization exists and invalid-path tests cover unsafe model IDs.
- [x] Confirm dry-run output no longer leaks provider URLs or env var names.
- [x] Re-run tests after helper or route changes:
  - `bun run --cwd apps/chat-app/src/app test api/openai/chat-plugin`
  - `bun run --cwd apps/chat-app/src/app check-types`

## 4) Production-Adjacent Smoke / Runtime Checks

- [ ] Run chat production-health checks against a live origin and record `/chat/`, `/chat/api/backend/session/check`, `/chat/api/backend/chat-app`, `/chat/api/backend/ably/token`.
- [ ] Run app-shell chat Playwright smoke config:
  - `node_modules/.bin/playwright test -c apps/app-shell-app/platform-ops/scripts/testing/playwright.chat.config.ts`
- [ ] Verify unauthenticated redirect/session-required behavior at `/chat/`.
- [ ] Verify sign-in flow against the production URL shape.
- [ ] Verify authenticated handoff loads backend inbox data.
- [ ] Verify sandbox conversation message-send path in chat.
- [ ] Verify Ably token issuance endpoint behavior.
- [ ] Verify service-worker cache policy does not cache protected backend facade responses.
- [ ] Update `CHAT_APP_COMPLETION_CHECKLIST.md` only after matching evidence from this step.

## 5) Production Readiness (External Evidence Lane)

- [ ] Verify `/backend/chat-app` returns a non-empty Postgres snapshot in Docker/staging with `CHATAPP_EMPTY_MODEL_ENABLED=false`.
- [ ] Record App Shell DNS + HTTPS cert evidence.
- [ ] Record Whop product/price creation evidence.
- [ ] Verify webhook flow: checkout, subscription created/updated/canceled, invoice paid/failed, refund.
- [ ] Validate the first exposed channel set, then for each:
  - credentials configuration
  - webhook verification
  - outbound send + inbound receive
  - delivery/retry/dead-letter behavior
- [ ] Verify workspace deactivation behavior (send blocked, scheduled jobs disabled, webhook revocation where possible, read-only history retained).
- [ ] Verify abuse controls for spam/mass messaging/suspicious accounts/failed payment misuse.
- [ ] Update `PRODUCTION_READINESS_CHECKLIST.md` with matching evidence only.

## 6) Closeout / Hygiene

- [x] Reconfirm backend facade timeout and header handling in `apps/chat-app/src/app/api/backend/proxy.ts` (+ tests).
- [x] Reconfirm CSRF localhost bypass remains disabled in production in `apps/chat-app/src/app/api/backend/proxy.test.ts`.
- [x] Reconfirm shared query client `refetchOnReconnect: true`.
- [x] Reconfirm assistant timeout fallback in `apps/chat-app/src/app/api/openai/chat-plugin/tools/route.test.ts`.
- [ ] Refresh stale severity notes with current code references and command proof when available.

## Completion Rule

Checklist is complete only when each open row is either:
- checked with matching evidence command/output,
- moved to the canonical completion/readiness checklist with matching evidence there, or
- explicitly blocked by missing external access.
