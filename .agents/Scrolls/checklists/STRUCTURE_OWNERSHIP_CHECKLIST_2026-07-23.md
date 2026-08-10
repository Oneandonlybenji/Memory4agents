---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/STRUCTURE_OWNERSHIP.md
source-basename: STRUCTURE_OWNERSHIP.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/STRUCTURE_OWNERSHIP_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# STRUCTURE_OWNERSHIP — execution checklist

Source report: `STRUCTURE_OWNERSHIP.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/STRUCTURE_OWNERSHIP.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** App Shell App Structure Ownership — sections: Move Rules.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/STRUCTURE_OWNERSHIP.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Move Rules

- [ ] Assess & close: Treat a directory move as an ownership change, not a cleanup-only rename.
- [ ] Assess & close: Update `module-catalog.yml`, app aliases, compose/launch scripts, and README
- [ ] Assess & close: Re-run `bun run check:repo-structure` after every move.
- [ ] Assess & close: Re-run `bun run --cwd apps/app-shell-app/src/app check-types` for App Shell
- [ ] Assess & close: Re-run mirror drift/type checks when a move touches `shell_components/`,

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/STRUCTURE_OWNERSHIP.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
