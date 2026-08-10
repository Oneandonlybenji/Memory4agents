---
status: active
source-report: .agents/reports/platform-and-devops/COMMANDS_INDEX_2026-07-16.md
source-basename: COMMANDS_INDEX_2026-07-16.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/COMMANDS_INDEX_2026_07_16_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# COMMANDS_INDEX_2026_07_16 — execution checklist

Source report: `COMMANDS_INDEX_2026-07-16.md` (`.agents/reports/platform-and-devops/COMMANDS_INDEX_2026-07-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Claude Slash-Command Index — sections: 1. Repo engineering / scaffolding (10); 2. Checklist / RYG automation (4); 3. Client-agency workflow — new- (20).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/COMMANDS_INDEX_2026-07-16.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 3. Client-agency workflow — new- (20)

- [ ] Assess & close: **`create-*` vs `new-*`** are two different worlds that happen to share a verb: `create-*` scaffolds **repo code** inside the monorepo's architecture; `new-*` runs **agency client operations** (folders on `A:\`, Figma, briefs). Don't conflate them.
- [ ] Assess & close: Dangling `→ bun` edges (`checklist:claude*`, `airtable:intake`) reference scripts that do **not** resolve from repo root today — see the overlap report §"Dangling edges".

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/COMMANDS_INDEX_2026-07-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
