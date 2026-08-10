# Chat Gateway Cleanup Checklist

Date: 2026-05-25

## Context

`chat-gateway` is the active Micronaut runtime for chat-app-owned rooms, messages, attachments, provider bridges, notifications, Ably publishing, and transitional app wiring. The service has grown beyond chat into CRM, projects, creative, finance, orders, provider webhooks, and tool-run coordination. Keep cleanup inside the existing `services/chat-app/chat-gateway` boundary unless a future ADR approves a service split.

## Checklist

- [x] Capture the cleanup plan in a service-local doc.
- [x] Extract provider membership and credential-scope metadata out of `ChatService`.
- [x] Extract static chat integration status response definitions out of `ChatService`.
- [x] Replace hard-coded manual sync branching with a provider sync registry.
- [ ] Split `ChatService` into focused chat conversation, message, and integration services.
- [ ] Split `ChatRepository` by aggregate/read model once service methods stop depending on the monolith.
- [ ] Split `PostgresCrmFrontendRepository` by CRM read model sections.
- [ ] Re-enable or replace the block-commented `ChatServiceTest`.
- [ ] Re-enable or replace the block-commented Slack and Twilio bridge tests.
- [ ] Add a lightweight architecture note before moving any code across service/module boundaries.

## Working Order

1. Start with extraction-only refactors that preserve route behavior and database shape.
2. Add focused tests for each extracted collaborator before changing orchestration logic.
3. Keep all code under `services/chat-app/chat-gateway` until there is an accepted ADR for a broader boundary change.
4. Run `bun run --cwd services/chat-app/chat-gateway check-types` after each meaningful slice.
