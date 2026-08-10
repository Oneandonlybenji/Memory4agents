---
status: active
source-report: .agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/app-style-contracts/app-style-contracts/all-apps-latest.md
source-basename: all-apps-latest.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/ALL_APPS_LATEST_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# ALL_APPS_LATEST — execution checklist

Source report: `all-apps-latest.md` (`.agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/app-style-contracts/app-style-contracts/all-apps-latest.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** App Style Contract Report — sections: Summary; chat; crm; projects; finance; creative; sandbox.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/app-style-contracts/app-style-contracts/all-apps-latest.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — chat

- [ ] Assess & close: `device-surface-app-header`
- [ ] Assess & close: `device-surface-grid-scope`
- [ ] Assess & close: `device-surface-header`
- [ ] Assess & close: `device-surface-screen`
- [ ] Assess & close: `device-surface-shell-main`
- [ ] Assess & close: `device-surface-shell-panel`
- [ ] Assess & close: `workspace-call-status-desktop-tray`
- [ ] Assess & close: `workspace-call-status-header-action`

### Phase 3 — crm

- [ ] Assess & close: `device-surface-app-header`
- [ ] Assess & close: `device-surface-content`
- [ ] Assess & close: `device-surface-grid`
- [ ] Assess & close: `device-surface-grid-scope`
- [ ] Assess & close: `device-surface-grid-span-12`
- [ ] Assess & close: `device-surface-grid-span-4`
- [ ] Assess & close: `device-surface-grid-span-6`
- [ ] Assess & close: `device-surface-grid-span-8`

### Phase 4 — projects

- [ ] Assess & close: `device-surface-app-header`
- [ ] Assess & close: `device-surface-grid-scope`
- [ ] Assess & close: `device-surface-header`
- [ ] Assess & close: `device-surface-main`
- [ ] Assess & close: `device-surface-screen`
- [ ] Assess & close: `device-surface-shell-main`
- [ ] Assess & close: `device-surface-shell-panel`
- [ ] Assess & close: `workspace-card`

### Phase 5 — finance

- [ ] Assess & close: `device-surface-app-header`
- [ ] Assess & close: `device-surface-grid-scope`
- [ ] Assess & close: `device-surface-header`
- [ ] Assess & close: `device-surface-main`
- [ ] Assess & close: `device-surface-screen`
- [ ] Assess & close: `device-surface-shell-main`
- [ ] Assess & close: `device-surface-shell-panel`
- [ ] Assess & close: `workspace-empty-state`

### Phase 6 — creative

- [ ] Assess & close: `device-surface-app-header`
- [ ] Assess & close: `device-surface-content`
- [ ] Assess & close: `device-surface-grid-scope`
- [ ] Assess & close: `device-surface-grid-span-6`
- [ ] Assess & close: `device-surface-header`
- [ ] Assess & close: `device-surface-main`
- [ ] Assess & close: `device-surface-panel`
- [ ] Assess & close: `device-surface-screen`

### Phase 7 — sandbox

- [ ] Assess & close: `device-surface-app-header`
- [ ] Assess & close: `device-surface-content`
- [ ] Assess & close: `device-surface-grid-scope`
- [ ] Assess & close: `device-surface-header`
- [ ] Assess & close: `device-surface-main`
- [ ] Assess & close: `device-surface-readable`
- [ ] Assess & close: `device-surface-screen`
- [ ] Assess & close: `device-surface-shell-main`

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/app-style-contracts/app-style-contracts/all-apps-latest.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
