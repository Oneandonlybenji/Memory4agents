# Chat App, Packages, and Services Completion Checklist

Date: 2026-05-25

## Scope

This checklist covers the chat-owned production path across:

- `apps/chat-app`
- `packages/libraries/contracts/chat`
- `packages/libraries/content/chat`
- `services/chat-app/chat-gateway`
- `services/chat-app/llm-plugin`
- `services/chat-app/communication-matrix`
- `services/chat-app/external-mcp-handler`

Keep work inside the existing app, package, and service boundaries. Do not move code across module boundaries without an ADR or service-local architecture note.

## App Checklist

- [x] Route the Assistant provider flow through `chat-gateway` tool routes instead of the app-local `/api/openai/chat-plugin/tools` path.
- [x] Keep deterministic assistant fallback as the documented production default until live provider credentials and staging validation are complete.
- [x] Add frontend coverage for the gateway tool-run envelope used by assistant replies and agentic draft suggestions.
- [x] Add an app-level route smoke that covers `/chat/`, `/chat/api/backend/chat/bootstrap`, `/chat/api/backend/chat/tools/status`, and blocked backend facade routes.
- [x] Confirm production mode never falls back to seeded/offline data without explicit lab seed flags.
- [x] Add browser/runtime smoke coverage for notifications, attachments, manager overrides, provider degradation banners, and queued send retry controls.
- [x] Keep backend facade allowlist tests updated whenever a chat frontend route is added.

## Package Checklist

- [x] Add runnable `test` scripts to `@wa-aas/chat-contracts` and `@wa-aas/content-chat`.
- [x] Decide and document chat route/event ownership: either move chat route/event constants into `@wa-aas/chat-contracts` or document why they remain platform-owned.
- [x] Add fixture-based contract tests that compare representative `chat-gateway` response payloads with `@wa-aas/chat-contracts` data models.
- [x] Add schema drift tests for `@wa-aas/content-chat` using real chat app/gateway payload samples.
- [x] Add package-level README notes for how app and service owners should update contracts and schemas together.
- [x] Include chat contract/content tests in the standard chat verification path.

## Gateway Service Checklist

- [x] Make `bun run --cwd services/chat-app/chat-gateway check-types` reliable in the current Gradle/KSP environment.
- [ ] Split `ChatService` into focused conversation, message, integration, and override collaborators.
- [ ] Split `ChatRepository` by aggregate/read model after service orchestration no longer depends on the monolith.
- [ ] Split `PostgresCrmFrontendRepository` by CRM read-model sections.
- [ ] Re-enable or replace the block-commented `ChatServiceTest`.
- [ ] Re-enable or replace the block-commented Slack and Twilio bridge tests.
- [ ] Add negative authorization tests for viewer/member users against restricted chat write/admin routes.
- [ ] Add cross-tenant tests for chat targets, messages, attachments, notifications, overrides, and tool runs.
- [ ] Add route-contract parity tests between controller annotations, facade allowlist, and shared chat route contracts.

## Node Tool Service Checklist

- [x] Add each Node tool service to the standard chat verification command or document why they remain non-workspace service packages.
- [x] Add schema/fixture tests for `llm-plugin`, `communication-matrix`, and `external-mcp-handler` outputs consumed by `chat-gateway`.
- [x] Add dry-run and live-gated failure tests for every gateway-invoked tool operation.
- [x] Confirm tool output artifacts never write production runtime data under `examples/outbox`.
- [x] Confirm live network calls require both explicit live flags and configured provider credentials.

## Verification Checklist

- [x] `bun run --cwd apps/chat-app test`
- [x] `bun run --cwd apps/chat-app check-types`
- [x] `bun test packages/libraries/contracts/chat/src packages/libraries/content/chat/src`
- [x] Node tool library tests for `llm-plugin`, `communication-matrix`, and `external-mcp-handler`
- [x] `bun run --cwd packages/libraries/contracts/chat test`
- [x] `bun run --cwd packages/libraries/contracts/chat check-types`
- [x] `bun run --cwd packages/libraries/content/chat test`
- [x] `bun run --cwd packages/libraries/content/chat check-types`
- [x] `bun run test:chat-packages`
- [x] `bun run test:chat-tools`
- [x] `bun run --cwd services/chat-app/chat-gateway check-types`
- [ ] `bun run --cwd services/chat-app/chat-gateway build:ci`
- [ ] Chat Playwright smoke for `/chat`

## Next Needed Checklist

- [ ] Run `bun run --cwd services/chat-app/chat-gateway build:ci` after the now-passing `check-types` path and fix any packaging/test failures it exposes.
- [ ] Run the Chat Playwright smoke for `/chat`; start the required app/backend services first and record the exact command/result here.
- [ ] Add route-contract parity coverage between `chat-gateway` controller annotations, the Next facade allowlist, and shared chat route constants.
- [ ] Add negative authorization coverage for viewer/member sessions against restricted chat write/admin routes.
- [ ] Add cross-tenant coverage for chat targets, messages, attachments, notifications, overrides, and tool runs.
- [ ] Replace the block-commented `ChatServiceTest` with focused tests around the extracted collaborators.
- [ ] Re-enable or replace the block-commented Slack and Twilio bridge tests.
- [ ] Split `ChatService` first, then split `ChatRepository` and `PostgresCrmFrontendRepository` once orchestration no longer depends on their monolith shape.

## Current Blockers

- No active `chat-gateway check-types` blocker after Gradle/KSP wrapper hardening; the last run completed successfully.
- `build:ci` and the `/chat` Playwright smoke remain unverified.
