---
status: active
source-report: .agents/reports/strategy-and-assessments/TYPESCRIPT_FILE_INVENTORY_2026-06-25.md
source-basename: TYPESCRIPT_FILE_INVENTORY_2026-06-25.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/TYPESCRIPT_FILE_INVENTORY_2026_06_25_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# TYPESCRIPT_FILE_INVENTORY_2026_06_25 — execution checklist

Source report: `TYPESCRIPT_FILE_INVENTORY_2026-06-25.md` (`.agents/reports/strategy-and-assessments/TYPESCRIPT_FILE_INVENTORY_2026-06-25.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** TypeScript File Inventory — 2026-06-25 — sections: Totals; Per-module metrics; Observations; Branch caveat; Reproduce.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/TYPESCRIPT_FILE_INVENTORY_2026-06-25.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Observations

- [ ] Assess & close: **`app-shell-app` dominates.** 610k lines = ~40% of all TS in the repo, ~4.5× the next module, with the most tests (271). It is the center of gravity for the monorepo.
- [ ] Assess & close: **`customer-success-app` is wide but shallow.** 1,870 files at ~58 lines each, overwhelmingly `.tsx` (1,647) — a large surface of small leaf components. The standalone marketing sites (`wa-aas` 60, `leadcarvan` 42) share this shape.
- [ ] Assess & close: **Densest logic** lives in `project-management-app` (338 lines/file) and `app-shell-app` (319) — substantive modules, not component leaves.
- [ ] Assess & close: **Test gaps.** `game-app`, `front-end`, and **every `sites/*`** carry zero test files. Strongest test presence (by file count): `app-shell-app` (271), `project-management-app` (112), `creative-app` (104), `crm-app` (88), `chat-app` (85).
- [ ] Assess & close: **Thin service layer in TS.** Backend services hold little TypeScript (`services/App-Shell` 29, `services/chat` 6) — most backend runtime lives outside the TS layers.

### Phase 3 — Branch caveat

- [ ] Assess & close: `apps/customer-success-app`: −1,290 (3,160 → 1,870)
- [ ] Assess & close: `apps/creative-app`: −505 (1,022 → 517)
- [ ] Assess & close: `apps/game-app`: −317 (332 → 15)
- [ ] Assess & close: `services/finance`: −7, `services/project-management`: −1

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/TYPESCRIPT_FILE_INVENTORY_2026-06-25.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
