---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/03-matching-ranking-scoring.md
source-basename: 03-matching-ranking-scoring.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/03_MATCHING_RANKING_SCORING_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# 03_MATCHING_RANKING_SCORING — execution checklist

Source report: `03-matching-ranking-scoring.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/03-matching-ranking-scoring.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — matching / ranking / scoring.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/03-matching-ranking-scoring.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Verify **CRM review queue ranking** has a deterministic final tiebreak so equal scores sort identically every run
- [ ] Extract scoring weights/thresholds to named constants and document what each weight means
- [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
- [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
- [ ] Locate or create the test that covers **CRM review queue ranking**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Verify **Sales leaderboard ranking + most-improved** has a deterministic final tiebreak so equal scores sort identically every run
- [ ] Extract scoring weights/thresholds to named constants and document what each weight means
- [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
- [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
- [ ] Locate or create the test that covers **Sales leaderboard ranking + most-improved**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Verify **Pipeline stage defaults / forecast categorization** has a deterministic final tiebreak so equal scores sort identically every run
- [ ] Extract scoring weights/thresholds to named constants and document what each weight means
- [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
- [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
- [ ] Locate or create the test that covers **Pipeline stage defaults / forecast categorization**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Verify **Message suggestion scoring** has a deterministic final tiebreak so equal scores sort identically every run
- [ ] Extract scoring weights/thresholds to named constants and document what each weight means
- [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
- [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
- [ ] Locate or create the test that covers **Message suggestion scoring**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Verify **Conversation-control rule decisioning** has a deterministic final tiebreak so equal scores sort identically every run
- [ ] Extract scoring weights/thresholds to named constants and document what each weight means

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/03-matching-ranking-scoring.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
