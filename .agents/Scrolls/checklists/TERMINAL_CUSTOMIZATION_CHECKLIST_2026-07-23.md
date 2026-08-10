---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/terminal-customization.md
source-basename: terminal-customization.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/TERMINAL_CUSTOMIZATION_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# TERMINAL_CUSTOMIZATION — execution checklist

Source report: `terminal-customization.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/terminal-customization.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Terminal Customization Options — sections: Current Repo Hooks; Best Customizations; Pragmatic Build Path.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/terminal-customization.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Best Customizations

- [ ] Assess & close: `deploy frontend`
- [ ] Assess & close: `restart chat-gateway`
- [ ] Assess & close: `tail logs`
- [ ] Assess & close: `run qa`
- [ ] Assess & close: `open tmux`
- [ ] Assess & close: `check health`
- [ ] Assess & close: `preview`
- [ ] Assess & close: `requires approval`

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/terminal-customization.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
