---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-chat-node-tools-behind-gateway.md
source-basename: adr-chat-node-tools-behind-gateway.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/ADR_CHAT_NODE_TOOLS_BEHIND_GATEWAY_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# ADR_CHAT_NODE_TOOLS_BEHIND_GATEWAY — execution checklist

Source report: `adr-chat-node-tools-behind-gateway.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-chat-node-tools-behind-gateway.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** ADR: Chat Node Tools Behind Chat Gateway — sections: Status; Context; Decision; Consequences.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/archive/checklists/app-shell-chat-gateway-separation-checklist.md` — 63/63 done (100%), name-overlap score 2
  - `.agents/Scrolls/checklists/by-source/services/chat/chat-gateway/chat_docs/chat-gateway-cleanup-checklist.md` — 10/15 done (67%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/legacy/chat-gateway/chat-gateway-cleanup-checklist.md` — 4/10 done (40%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-chat-node-tools-behind-gateway.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Decision

- [ ] Assess & close: `GET /backend/chat/tools/status`
- [ ] Assess & close: `POST /backend/chat/tools/llm/ask`
- [ ] Assess & close: `POST /backend/chat/tools/communication-matrix/analyze`
- [ ] Assess & close: `POST /backend/chat/tools/external-integrations/{operation}`

### Phase 3 — Consequences

- [ ] Assess & close: There is no new deployment boundary and no new root-level folder.
- [ ] Assess & close: Production tool runs no longer depend on writing ad hoc files under `examples/outbox`.
- [ ] Assess & close: Live network behavior remains opt-in. The default is dry-run, and live calls require explicit request safety flags plus configured provider credentials.
- [ ] Assess & close: Secrets and raw provider auth headers stay server-side; responses only expose configured/not-configured credential signals and redacted provider plans.
- [ ] Assess & close: Future generated contracts should extend `@wa-aas/chat-contracts` instead of duplicating tool-run response shapes in frontend code.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-chat-node-tools-behind-gateway.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
