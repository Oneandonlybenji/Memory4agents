---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-components/projects-components.md
source-basename: projects-components.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/PROJECTS_COMPONENTS_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# PROJECTS_COMPONENTS — execution checklist

Source report: `projects-components.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-components/projects-components.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Project Management Component Checklist — sections: Summary; Coverage Tasks; Source Roots; Component Inventory.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/DS-checklists/app-components/projects-components.md` — 65/69 done (94%), name-overlap score 2
  - `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/projects-components.md` — 47/50 done (94%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/projects-components.md` — 45/49 done (92%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-components/projects-components.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Confirm each checked source file still belongs in this app-owned component surface.
- [ ] Mark components that should migrate to `@wa-aas/ui` or another shared package.
- [ ] Add or link Storybook/API/a11y coverage for reusable components.
- [ ] Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive UI.

### Phase 3 — Summary

- [ ] Assess & close: App: Project Management
- [ ] Assess & close: Component files: 58
- [ ] Assess & close: UI primitive files: 0
- [ ] Assess & close: Source roots: 1

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-components/projects-components.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
