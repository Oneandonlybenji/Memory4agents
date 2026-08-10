---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/17-deploy-sre-compute.md
source-basename: 17-deploy-sre-compute.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/17_DEPLOY_SRE_COMPUTE_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# 17_DEPLOY_SRE_COMPUTE — execution checklist

Source report: `17-deploy-sre-compute.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/17-deploy-sre-compute.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — deploy / SRE compute.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/17-deploy-sre-compute.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Confirm **Error-budget burn math** fails safe (freeze/rollback) on missing or ambiguous signals
- [ ] Extract the budget/threshold math into a pure, unit-testable function with fixture inputs
- [ ] Test the exact gate boundary (just-under vs just-over threshold) flips as intended
- [ ] Locate or create the test that covers **Error-budget burn math**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **Canary weighted rollout** fails safe (freeze/rollback) on missing or ambiguous signals
- [ ] Extract the budget/threshold math into a pure, unit-testable function with fixture inputs
- [ ] Test the exact gate boundary (just-under vs just-over threshold) flips as intended
- [ ] Locate or create the test that covers **Canary weighted rollout**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **SLO check (PromQL/CF thresholds)** fails safe (freeze/rollback) on missing or ambiguous signals
- [ ] Extract the budget/threshold math into a pure, unit-testable function with fixture inputs
- [ ] Test the exact gate boundary (just-under vs just-over threshold) flips as intended
- [ ] Locate or create the test that covers **SLO check (PromQL/CF thresholds)**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/17-deploy-sre-compute.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
