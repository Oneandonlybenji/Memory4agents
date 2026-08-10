---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/09-dedup.md
source-basename: 09-dedup.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/09_DEDUP_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# 09_DEDUP — execution checklist

Source report: `09-dedup.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/09-dedup.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — dedup.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/09-dedup.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Document exactly what key **Notification dedupe-key lookup** dedupes on and test two distinct-but-similar items are NOT merged
- [ ] Test the recency/precedence rule (which duplicate wins) is deterministic
- [ ] Add a test for the exact-duplicate and near-duplicate collision cases
- [ ] Locate or create the test that covers **Notification dedupe-key lookup**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Document exactly what key **Projects notification dedupe key** dedupes on and test two distinct-but-similar items are NOT merged
- [ ] Test the recency/precedence rule (which duplicate wins) is deterministic
- [ ] Add a test for the exact-duplicate and near-duplicate collision cases
- [ ] Locate or create the test that covers **Projects notification dedupe key**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Document exactly what key **Collaboration presence dedup** dedupes on and test two distinct-but-similar items are NOT merged
- [ ] Test the recency/precedence rule (which duplicate wins) is deterministic
- [ ] Add a test for the exact-duplicate and near-duplicate collision cases
- [ ] Locate or create the test that covers **Collaboration presence dedup**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Document exactly what key **Dedupe / bounded-score helpers** dedupes on and test two distinct-but-similar items are NOT merged
- [ ] Test the recency/precedence rule (which duplicate wins) is deterministic
- [ ] Add a test for the exact-duplicate and near-duplicate collision cases
- [ ] Locate or create the test that covers **Dedupe / bounded-score helpers**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Document exactly what key **Flyway duplicate-version detection** dedupes on and test two distinct-but-similar items are NOT merged
- [ ] Test the recency/precedence rule (which duplicate wins) is deterministic
- [ ] Add a test for the exact-duplicate and near-duplicate collision cases
- [ ] Locate or create the test that covers **Flyway duplicate-version detection**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/09-dedup.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
