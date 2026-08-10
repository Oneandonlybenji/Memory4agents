# Algorithm Hardening — sort

**Generated:** 2026-07-10 · **Category 5/19** · **2 algorithms · 12 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category sort`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Custom comparators must be total orders (consistent, transitive, antisymmetric) or the sort is undefined behavior. The comparator's key precedence must be documented and its stability guaranteed.

---

### Sprint-lane grouping + sort

- **Location:** `apps/project-management-app/src/app/logic/sprintViewPresentation.ts:35` · **Layer:** app
- **Strategy:** Bring **Sprint-lane grouping + sort** to the sort hardening bar below.
- **Checklist:**
  - [ ] Prove the **Sprint-lane grouping + sort** comparator is a total order (no a<b && b<a; transitive) via tests
  - [ ] Document the key precedence and confirm a stable final tiebreak (e.g. id/title)
  - [ ] Test null/undefined/missing sort keys don't throw and sort to a defined position
  - [ ] Locate or create the test that covers **Sprint-lane grouping + sort**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Multi-key list comparator

- **Location:** `apps/product-app/src/app/product-list-state.ts (compareListItems)` · **Layer:** app
- **Strategy:** Bring **Multi-key list comparator** to the sort hardening bar below.
- **Checklist:**
  - [ ] Prove the **Multi-key list comparator** comparator is a total order (no a<b && b<a; transitive) via tests
  - [ ] Document the key precedence and confirm a stable final tiebreak (e.g. id/title)
  - [ ] Test null/undefined/missing sort keys don't throw and sort to a defined position
  - [ ] Locate or create the test that covers **Multi-key list comparator**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change
