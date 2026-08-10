# ADR: Chat Capability RBAC and Manager Overrides

Date: 2026-05-25

## Status

Accepted

## Context

The chat app is moving to production enforcement for messaging, comments, conversation state, integrations, directory sync, coaching views, and admin operations. The app-shell membership model already owns organization/workspace roles and `permissions_json`, so chat should not create a separate global team settings surface or duplicate membership state.

Some frontline users need a controlled way to complete a restricted action without permanently changing their role. Immediate manager bypass would weaken auditability and make it hard to prove who approved a sensitive send, credential change, or moderation action.

## Decision

Use capability-based chat permissions derived from App-Shell session memberships and explicit membership permissions:

- `chat:read`
- `chat:send`
- `chat:resolve`
- `chat:comment`
- `chat:manage_comments`
- `chat:manage_integrations`
- `chat:sync_directory`
- `chat:view_coaching`
- `chat:manager_override`
- `chat:admin`

Enforcement lives in `ChatAccessPolicy` inside `services/chat/chat-gateway`. Frontend capability checks hide or disable restricted controls, but the backend remains authoritative for every protected route.

Manager overrides are request-and-approve. A denied user creates an override request for one action and one target. A manager/admin with `chat:manager_override` in the same org/workspace may approve or reject. Users cannot approve their own requests. An approved override expires after 15 minutes and is consumed by one exact action execution.

## Consequences

- App-Shell role administration remains the source of truth; chat consumes session capabilities and does not own global team settings.
- Existing memberships are backfilled through a chat-gateway Flyway migration so production users get consistent defaults.
- Auditors can follow permission denied, override requested, approved/rejected, and used events through platform events plus `chat_manager_override_requests`.
- Provider sends and internal sends use the same scoped override action (`chat:send`, target type `chat`, target id chat id).
- Future object-level room permissions can extend `ChatAccessPolicy` without changing the frontend contract shape.
