---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/mcp-integration-candidates.md
source-basename: mcp-integration-candidates.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/MCP_INTEGRATION_CANDIDATES_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# MCP_INTEGRATION_CANDIDATES — execution checklist

Source report: `mcp-integration-candidates.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/mcp-integration-candidates.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** MCP Integration Candidates — sections: Recommendation; Priority 1: Build First; Priority 2: Good Candidates With Guardrails; Priority 3: Later Or Domain-Specific; Suggested Build Order; Standard MCP Shape; Catalog Changes Needed.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/mcp-integration-candidates.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Suggested Build Order

- [ ] Assess & close: `notion`, `aws-s3`, `snowflake`
- [ ] Assess & close: `jira`, `asana`, `clickup`, `monday`
- [ ] Assess & close: `salesforce`, `hubspot`, `pipedrive`, `gohighlevel`
- [ ] Assess & close: `zendesk`, `intercom`
- [ ] Assess & close: `slack`, `teams`, `discord`
- [ ] Assess & close: `google-analytics`, `mixpanel`, `amplitude`
- [ ] Assess & close: `shopify`, then accounting and payments with approval-gated writes
- [ ] Assess & close: Messaging, social, and advertising with draft-first tools

### Phase 3 — Standard MCP Shape

- [ ] Assess & close: Resources: read-only objects such as records, tickets, tasks, docs, conversations, files, reports, and schemas.
- [ ] Assess & close: Tools: bounded actions with typed inputs, small response payloads, idempotency keys, and clear error codes.
- [ ] Assess & close: Auth: reuse Profile/Team integration credentials by owner scope: `user`, `org`, and `team`.
- [ ] Assess & close: Safety: read-only by default; require explicit approval for send, spend, publish, delete, payment, lending, insurance, and external-user-impacting actions.
- [ ] Assess & close: Observability: emit provider, owner scope, tool name, object id, request id, result status, and audit metadata.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/mcp-integration-candidates.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
