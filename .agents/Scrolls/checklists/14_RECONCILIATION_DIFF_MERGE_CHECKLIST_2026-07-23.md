---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/14-reconciliation-diff-merge.md
source-basename: 14-reconciliation-diff-merge.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/14_RECONCILIATION_DIFF_MERGE_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# 14_RECONCILIATION_DIFF_MERGE — execution checklist

Source report: `14-reconciliation-diff-merge.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/14-reconciliation-diff-merge.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — reconciliation / diff / merge.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/14-reconciliation-diff-merge.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Test **Document compare/diff** across added / removed / unchanged / conflicting cases with known fixtures
- [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
- [ ] Add a test proving no data is silently dropped on merge
- [ ] Locate or create the test that covers **Document compare/diff**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Test **GitHub state merge** across added / removed / unchanged / conflicting cases with known fixtures
- [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
- [ ] Add a test proving no data is silently dropped on merge
- [ ] Locate or create the test that covers **GitHub state merge**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Test **Seed project merge** across added / removed / unchanged / conflicting cases with known fixtures
- [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
- [ ] Add a test proving no data is silently dropped on merge
- [ ] Locate or create the test that covers **Seed project merge**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Test **Moderation / failure-lineage merge** across added / removed / unchanged / conflicting cases with known fixtures
- [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
- [ ] Add a test proving no data is silently dropped on merge
- [ ] Locate or create the test that covers **Moderation / failure-lineage merge**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Test **World state reconciliation** across added / removed / unchanged / conflicting cases with known fixtures
- [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
- [ ] Add a test proving no data is silently dropped on merge
- [ ] Locate or create the test that covers **World state reconciliation**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/14-reconciliation-diff-merge.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
