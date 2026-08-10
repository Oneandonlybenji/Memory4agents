---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/05-sort.md
source-basename: 05-sort.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/05_SORT_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# 05_SORT — execution checklist

Source report: `05-sort.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/05-sort.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — sort.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/05-sort.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Prove the **Sprint-lane grouping + sort** comparator is a total order (no a<b && b<a; transitive) via tests
- [ ] Document the key precedence and confirm a stable final tiebreak (e.g. id/title)
- [ ] Test null/undefined/missing sort keys don't throw and sort to a defined position
- [ ] Locate or create the test that covers **Sprint-lane grouping + sort**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Prove the **Multi-key list comparator** comparator is a total order (no a<b && b<a; transitive) via tests
- [ ] Document the key precedence and confirm a stable final tiebreak (e.g. id/title)
- [ ] Test null/undefined/missing sort keys don't throw and sort to a defined position
- [ ] Locate or create the test that covers **Multi-key list comparator**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/05-sort.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
