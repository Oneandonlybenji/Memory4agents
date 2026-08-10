# Algorithm Hardening — deploy / SRE compute

**Generated:** 2026-07-10 · **Category 17/19** · **3 algorithms · 18 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category deploy-sre-compute`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Release-gate math decides whether traffic flows, so it must fail SAFE (freeze/rollback on ambiguity) and be unit-testable away from live infra. Extract the arithmetic from the orchestration.

---

### Error-budget burn math

- **Location:** `scripts/deploy/error-budget.sh:72` · **Layer:** tool
- **Strategy:** Bring **Error-budget burn math** to the deploy / SRE compute hardening bar below.
- **Checklist:**
  - [ ] Confirm **Error-budget burn math** fails safe (freeze/rollback) on missing or ambiguous signals
  - [ ] Extract the budget/threshold math into a pure, unit-testable function with fixture inputs
  - [ ] Test the exact gate boundary (just-under vs just-over threshold) flips as intended
  - [ ] Locate or create the test that covers **Error-budget burn math**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Canary weighted rollout

- **Location:** `scripts/deploy/canary-rollout.sh` · **Layer:** tool
- **Strategy:** Bring **Canary weighted rollout** to the deploy / SRE compute hardening bar below.
- **Checklist:**
  - [ ] Confirm **Canary weighted rollout** fails safe (freeze/rollback) on missing or ambiguous signals
  - [ ] Extract the budget/threshold math into a pure, unit-testable function with fixture inputs
  - [ ] Test the exact gate boundary (just-under vs just-over threshold) flips as intended
  - [ ] Locate or create the test that covers **Canary weighted rollout**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### SLO check (PromQL/CF thresholds)

- **Location:** `scripts/deploy/slo-check.sh` · **Layer:** tool
- **Strategy:** Bring **SLO check (PromQL/CF thresholds)** to the deploy / SRE compute hardening bar below.
- **Checklist:**
  - [ ] Confirm **SLO check (PromQL/CF thresholds)** fails safe (freeze/rollback) on missing or ambiguous signals
  - [ ] Extract the budget/threshold math into a pure, unit-testable function with fixture inputs
  - [ ] Test the exact gate boundary (just-under vs just-over threshold) flips as intended
  - [ ] Locate or create the test that covers **SLO check (PromQL/CF thresholds)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change
