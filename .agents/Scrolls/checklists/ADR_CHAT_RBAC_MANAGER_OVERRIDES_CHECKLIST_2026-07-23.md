---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-chat-rbac-manager-overrides.md
source-basename: adr-chat-rbac-manager-overrides.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/ADR_CHAT_RBAC_MANAGER_OVERRIDES_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# ADR_CHAT_RBAC_MANAGER_OVERRIDES — execution checklist

Source report: `adr-chat-rbac-manager-overrides.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-chat-rbac-manager-overrides.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** ADR: Chat Capability RBAC and Manager Overrides — sections: Status; Context; Decision; Consequences.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-chat-rbac-manager-overrides.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Decision

- [ ] Assess & close: `chat:read`
- [ ] Assess & close: `chat:send`
- [ ] Assess & close: `chat:resolve`
- [ ] Assess & close: `chat:comment`
- [ ] Assess & close: `chat:manage_comments`
- [ ] Assess & close: `chat:manage_integrations`
- [ ] Assess & close: `chat:sync_directory`
- [ ] Assess & close: `chat:view_coaching`

### Phase 3 — Consequences

- [ ] Assess & close: App-Shell role administration remains the source of truth; chat consumes session capabilities and does not own global team settings.
- [ ] Assess & close: Existing memberships are backfilled through a chat-gateway Flyway migration so production users get consistent defaults.
- [ ] Assess & close: Auditors can follow permission denied, override requested, approved/rejected, and used events through platform events plus `chat_manager_override_requests`.
- [ ] Assess & close: Provider sends and internal sends use the same scoped override action (`chat:send`, target type `chat`, target id chat id).
- [ ] Assess & close: Future object-level room permissions can extend `ChatAccessPolicy` without changing the frontend contract shape.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-chat-rbac-manager-overrides.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
