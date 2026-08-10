---
status: active
source-report: .agents/reports/platform-and-devops/BUN_RUN_SCRIPTS_INDEX_2026-07-16.md
source-basename: BUN_RUN_SCRIPTS_INDEX_2026-07-16.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2
queued-from: .agents/Scrolls/checklists-queue/BUN_RUN_SCRIPTS_INDEX_2026_07_16_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# BUN_RUN_SCRIPTS_INDEX_2026_07_16 — execution checklist

Source report: `BUN_RUN_SCRIPTS_INDEX_2026-07-16.md` (`.agents/reports/platform-and-devops/BUN_RUN_SCRIPTS_INDEX_2026-07-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** `bun run` Script Index (root `package.json`) — sections: Build (13); Dev — orchestration (26); Dev — focus surfaces (13); Dev — tunnels & ports (7); Start / serve (8); Rebuild-restart / seed (6); Desktop app (6); Server-launcher & Browser (11).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/bun-run-dev-improvement-checklist-2026-06-30.md` — 69/113 done (61%), name-overlap score 2
  - `.agents/Scrolls/checklists/bun-run-start-sites-checklist-2026-07-03.md` — 6/8 done (75%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/BUN_RUN_SCRIPTS_INDEX_2026-07-16.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/BUN_RUN_SCRIPTS_INDEX_2026-07-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
