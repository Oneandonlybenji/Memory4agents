# Chat App Release Notes

## Phase 0

Phase 0 is the production cut for the chat app frontend. The release path is intentionally limited to:

- Inbox and conversation navigation
- Direct and room chat
- Message send, retry, and realtime updates
- Attachment upload with retry
- Read, unread, archive, pin, and important state
- Contact and channel side panels backed by chat data

The Phase 0 frontend does not expose unfinished demo-only surfaces such as fake AI home views, placeholder admin forms, or nonfunctional call and camera flows.

## Runtime Requirements

- Serve the frontend from `/chat/`
- Expose backend APIs on the same origin under `/backend/`
- Keep auth cookies available to both `/chat/` and `/backend/`
- Use HTTPS outside localhost so auth and realtime integrations behave correctly

The production source-of-truth contract for these requirements is in [PRODUCTION_ENV_CONTRACT.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/chat-app-production-env-contract.md).

## Error Reporting Sink

The frontend reporter can forward chat-app errors to an HTTP endpoint.

- Set `VITE_CHAT_ERROR_REPORT_URL` to a relative path such as `/backend/chat/errors` or to a full HTTPS URL.
- You can also inject `window.__CHAT_APP_ERROR_REPORT_URL__` at runtime before the app boots if the deploy environment provides config that way.
- The reporter uses `navigator.sendBeacon()` when available and falls back to `fetch(..., { keepalive: true, credentials: 'include' })`.
- If no sink URL is configured, errors stay local to `console.error` plus the `chat-app:error` browser event.

## Integration Feature Flags

Use these flags to expose only the integrations you want during testing.

- `VITE_CHAT_INTEGRATIONS_ENABLED=true|false`
  Turns the integrations settings surface on or off.
- `VITE_CHAT_SHOW_PLANNED_INTEGRATIONS=true|false`
  Controls whether planning-only integrations without backend provider ids stay visible.
- `VITE_CHAT_ENABLED_INTEGRATION_PROVIDERS=twilio,mailgun,google-calendar`
  Restricts the visible provider set to a comma-separated allowlist.

Runtime overrides are also supported before the app boots:

- `window.__CHAT_APP_INTEGRATIONS_ENABLED__`
- `window.__CHAT_APP_SHOW_PLANNED_INTEGRATIONS__`
- `window.__CHAT_APP_ENABLED_INTEGRATION_PROVIDERS__`

These flags affect:

- the `Integrations` settings section
- provider cards in integration settings
- provider permissions and activity rows
- inbox channel filters
- backend chat targets visible in the app

## Example Env Files

Use the checked-in examples as the starting point for test or staging setup:

- Production contract: [PRODUCTION_ENV_CONTRACT.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/chat-app-production-env-contract.md)
- Frontend flags: [`.env.integrations.example`](/home/benjamin/workspace/WA-AAS/apps/chat-app/.env.integrations.example)
- Backend defaults and scope notes: [`.env.integrations.example`](/home/benjamin/workspace/WA-AAS/services/chat-gateway/.env.integrations.example)
- Capability summary: [CAPABILITIES.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/chat-app-capabilities.md)
- Provider implementation matrix: [INTEGRATION_IMPLEMENTATION_MATRIX.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/chat-app-integration-implementation-matrix.md)
- Test setup flow: [TEST_SETUP_CHECKLIST.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/chat-app-test-setup-checklist.md)

## Release Gate

These are the required local checks before shipping chat-app changes:

```bash
bun run check-types:chat
bun test apps/chat-app/src/app/chat-config.test.ts apps/chat-app/src/app/logic/chatApp.test.ts apps/chat-app/src/app/logic/chatAppConversations.test.ts apps/chat-app/src/app/logic/chatAppViews.test.ts apps/chat-app/src/app/logic/chatAttachments.test.ts apps/chat-app/src/app/utils/errorReporting.test.ts apps/chat-app/src/hooks/useAblyChannel.test.ts apps/chat-app/src/app/releaseSmoke.test.ts
bun run build:chat
```

The current test gate covers:

- core chat mapping and inbox logic
- conversation selection and state updates
- inbox/search view composition
- attachment validation
- error reporting and external sink delivery
- realtime message merge, retry, and delivery updates
- release-smoke behavior for inbox, failed send, and retry replacement

## Staging Validation

Use this checklist for `CHAT-002` in a real staging deployment:

- Open the app under `/chat/` and verify the browser URL stays under that base path.
- Confirm the app can load `/backend/chat-app` on the same origin.
- Confirm authenticated requests succeed with shared cookies for both `/chat/` and `/backend/`.
- Confirm the app is served over HTTPS outside localhost.
- If the app fails to load, use the runtime diagnostics and backend runtime probe on the error screen before debugging manually.

Expected manual smoke path in staging:

- Load inbox
- Open a direct conversation
- Send a message
- Retry a failed message
- Upload an attachment
- Search conversations
- Archive, pin, mark important, and mark read/unread
- Reload the page and confirm the session still resolves correctly

## Phase 1

Phase 1 starts the maintainability work:

- Break down `ChatApp.tsx` responsibilities into smaller modules
- Move selection/detail-panel composition out of the app shell
- Continue reducing release-path coupling to large UI files
- Keep expanding focused test coverage around core chat behavior

Phase 1 is now also responsible for bundle discipline:

- Keep Ably and other heavy realtime code out of the inbox-first load path
- Recheck production chunk sizes after each lazy-load or vendor-chunk change
- Keep the initial app shell smaller than the conversation workspace

## Phase 2

Phase 2 starts the UI-level production hardening work:

- Add component-level tests around inbox rendering, empty states, and action availability
- Add component-level tests around conversation error banners, retry affordances, and attachment failure copy
- Build a release-ready QA checklist for desktop, tablet, and watch layouts
- Track post-release UX polish items separately from Phase 0/1 release blockers

Phase 2 kickoff checklist:

- Verify inbox empty, unread, important, and archived states on desktop and mobile widths
- Verify live conversation loading, reconnect, retry, and attachment error messaging
- Verify slideout panels only expose honest actions and load cleanly on demand
- Verify runtime warnings and load-failure diagnostics remain readable in staging
