---
status: active
source-report: .agents/reports/checklists/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026-06-27.md
source-basename: STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026-06-27.md
category: checklists
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026_06_27_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026_06_27 — execution checklist

Source report: `STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026-06-27.md` (`.agents/reports/checklists/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026-06-27.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Starter Template Templates Stabilization Checklist — sections: P0 — Contract Correctness; P1 — Catalog Policy; P1 — Static Guardrails; P2 — Representative Build Proof; P3 — Full Catalog Proof; P3 — Export/Standalone Readiness; Proof Log; Current Static Baseline.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/starter-template-backport-checklist-2026-07-21.md` — 33/57 done (58%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/checklists/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026-06-27.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Current Static Baseline

- [ ] Assess & close: 22 template packages exist under slug folders.
- [ ] Assess & close: All three registry JSON files parse.
- [ ] Assess & close: Every registry path resolves.
- [ ] Assess & close: 76 relative `shared` / `design_system` references resolve.
- [ ] Assess & close: No Integrated Factoring references remain in the starter-template tree.
- [ ] Assess & close: No old `sites/leadcarvan/templates` or `sites/wa-aas/templates` references remain in the starter-template tree.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/checklists/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026-06-27.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
