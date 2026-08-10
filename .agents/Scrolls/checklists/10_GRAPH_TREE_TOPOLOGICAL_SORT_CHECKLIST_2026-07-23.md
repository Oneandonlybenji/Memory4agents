---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/10-graph-tree-topological-sort.md
source-basename: 10-graph-tree-topological-sort.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/10_GRAPH_TREE_TOPOLOGICAL_SORT_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# 10_GRAPH_TREE_TOPOLOGICAL_SORT — execution checklist

Source report: `10-graph-tree-topological-sort.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/10-graph-tree-topological-sort.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — graph / tree / topological sort.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/10-graph-tree-topological-sort.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Confirm **2D physics spatial-hash broadphase** handles cycles explicitly (detect + defined fallback, or documented precondition)
- [ ] Test empty graph, single node, disconnected components, and a deep/large graph
- [ ] If recursive, add a depth guard or prove the input depth is bounded
- [ ] Document the traversal order guarantee and complexity
- [ ] Locate or create the test that covers **2D physics spatial-hash broadphase**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **Rollback netcode replay** handles cycles explicitly (detect + defined fallback, or documented precondition)
- [ ] Test empty graph, single node, disconnected components, and a deep/large graph
- [ ] If recursive, add a depth guard or prove the input depth is bounded
- [ ] Document the traversal order guarantee and complexity
- [ ] Test the reconciliation window boundary: a late input exactly at / just past `RECONCILIATION_WINDOW_TICKS` behaves as specified
- [ ] Locate or create the test that covers **Rollback netcode replay**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **Sidebar nav grouping + active-section** handles cycles explicitly (detect + defined fallback, or documented precondition)
- [ ] Test empty graph, single node, disconnected components, and a deep/large graph
- [ ] If recursive, add a depth guard or prove the input depth is bounded
- [ ] Document the traversal order guarantee and complexity
- [ ] Locate or create the test that covers **Sidebar nav grouping + active-section**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **Creative-builder Kahn topological sort** handles cycles explicitly (detect + defined fallback, or documented precondition)
- [ ] Test empty graph, single node, disconnected components, and a deep/large graph
- [ ] If recursive, add a depth guard or prove the input depth is bounded
- [ ] Document the traversal order guarantee and complexity
- [ ] Locate or create the test that covers **Creative-builder Kahn topological sort**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **Creative-builder graph validation/upstream traversal** handles cycles explicitly (detect + defined fallback, or documented precondition)

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/10-graph-tree-topological-sort.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
