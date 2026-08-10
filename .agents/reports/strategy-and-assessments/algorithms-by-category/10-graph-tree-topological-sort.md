# Algorithm Hardening — graph / tree / topological sort

**Generated:** 2026-07-10 · **Category 10/19** · **8 algorithms · 58 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category graph-tree-topological-sort`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Graph algorithms must handle cycles explicitly (detect or document as out-of-scope), empty graphs, and disconnected components. Recursion needs a depth guard or an iterative form for large inputs.

---

### 2D physics spatial-hash broadphase

- **Location:** `services/game/.../game/GameEngineGenerator.kt:475` · **Layer:** svc
- **Strategy:** Bring **2D physics spatial-hash broadphase** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **2D physics spatial-hash broadphase** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Locate or create the test that covers **2D physics spatial-hash broadphase**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Rollback netcode replay

- **Location:** `services/game/.../game/GameSessionService.kt:520` · **Layer:** svc
- **Strategy:** Bring **Rollback netcode replay** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Rollback netcode replay** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Test the reconciliation window boundary: a late input exactly at / just past `RECONCILIATION_WINDOW_TICKS` behaves as specified
  - [ ] Locate or create the test that covers **Rollback netcode replay**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Sidebar nav grouping + active-section

- **Location:** `apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx:145` · **Layer:** app
- **Strategy:** Bring **Sidebar nav grouping + active-section** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Sidebar nav grouping + active-section** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Locate or create the test that covers **Sidebar nav grouping + active-section**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Creative-builder Kahn topological sort

- **Location:** `apps/creative-app/.../creative-builder/graph-model.ts:953` · **Layer:** app
- **Strategy:** Bring **Creative-builder Kahn topological sort** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Creative-builder Kahn topological sort** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Locate or create the test that covers **Creative-builder Kahn topological sort**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Creative-builder graph validation/upstream traversal

- **Location:** `apps/creative-app/.../creative-builder/graph-model.ts:913` · **Layer:** app
- **Strategy:** Bring **Creative-builder graph validation/upstream traversal** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Creative-builder graph validation/upstream traversal** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Locate or create the test that covers **Creative-builder graph validation/upstream traversal**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Forward-kinematics skeleton resolve (memoized recursion)

- **Location:** `libraries/game/client-engine/src/animation/skeleton.ts:64` · **Layer:** lib
- **Strategy:** Bring **Forward-kinematics skeleton resolve (memoized recursion)** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Forward-kinematics skeleton resolve (memoized recursion)** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Locate or create the test that covers **Forward-kinematics skeleton resolve (memoized recursion)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Import-dependency graph builder (no cycle detection)

- **Location:** `scripts/generate-import-graph.ts:986` · **Layer:** tool
- **Strategy:** Bring **Import-dependency graph builder (no cycle detection)** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Import-dependency graph builder (no cycle detection)** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] RISK: builds the graph but never detects cycles — add cycle/SCC detection OR explicitly document that cycle analysis is out of scope
  - [ ] Locate or create the test that covers **Import-dependency graph builder (no cycle detection)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Site crawler BFS (visited-set)

- **Location:** `scripts/tools/site-breakdown.mjs` · **Layer:** tool
- **Strategy:** Bring **Site crawler BFS (visited-set)** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Site crawler BFS (visited-set)** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Locate or create the test that covers **Site crawler BFS (visited-set)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change
