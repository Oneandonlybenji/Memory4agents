# ADR: Chat Node Tools Behind Chat Gateway

Date: 2026-05-23

## Status

Accepted

## Context

`services/chat` contains Node tools for assistant provider calls, communication-matrix analysis, and external API/MCP integration planning. These tools started as local CLIs that wrote artifacts under example outboxes. The chat frontend needs a backend-only way to run them without making the browser aware of provider credentials, raw provider headers, or tool filesystem details.

## Decision

Keep `chat-gateway` as the runtime boundary. The Next chat app calls only the same-origin backend facade under `/chat/api/backend/chat/tools/...`, and the facade forwards allowlisted requests to `chat-gateway`.

`chat-gateway` exposes:

- `GET /backend/chat/tools/status`
- `POST /backend/chat/tools/llm/ask`
- `POST /backend/chat/tools/communication-matrix/analyze`
- `POST /backend/chat/tools/external-integrations/{operation}`

Each request requires an authenticated organization or workspace scoped session. The gateway creates a service-run record, stores the input request and generated outputs in the existing artifact store, emits a platform audit event, and returns a common envelope with `runId`, `status`, `mode`, `result`, `artifactRefs`, `warnings`, and `auditEventId`.

The Node packages now expose importable `src/service.js` APIs while preserving their existing CLI commands and smoke tests.

## Consequences

- There is no new deployment boundary and no new root-level folder.
- Production tool runs no longer depend on writing ad hoc files under `examples/outbox`.
- Live network behavior remains opt-in. The default is dry-run, and live calls require explicit request safety flags plus configured provider credentials.
- Secrets and raw provider auth headers stay server-side; responses only expose configured/not-configured credential signals and redacted provider plans.
- Future generated contracts should extend `@wa-aas/chat-contracts` instead of duplicating tool-run response shapes in frontend code.
