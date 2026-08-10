---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/16-codegen-aggregation-index-generation.md
source-basename: 16-codegen-aggregation-index-generation.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/16_CODEGEN_AGGREGATION_INDEX_GENERATION_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# 16_CODEGEN_AGGREGATION_INDEX_GENERATION — execution checklist

Source report: `16-codegen-aggregation-index-generation.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/16-codegen-aggregation-index-generation.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — codegen / aggregation (index generation).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/16-codegen-aggregation-index-generation.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Confirm **MEMORY.md generator** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
- [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
- [ ] Test that hand-authored/manual blocks survive regeneration
- [ ] Add a round-trip test on a small fixture tree
- [ ] Locate or create the test that covers **MEMORY.md generator**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **repo-script-index / tools-index classification** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
- [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
- [ ] Test that hand-authored/manual blocks survive regeneration
- [ ] Add a round-trip test on a small fixture tree
- [ ] Locate or create the test that covers **repo-script-index / tools-index classification**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **agent-skill-refresh parity index** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
- [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
- [ ] Test that hand-authored/manual blocks survive regeneration
- [ ] Add a round-trip test on a small fixture tree
- [ ] Locate or create the test that covers **agent-skill-refresh parity index**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **refresh-indexes dependency-ordered runner** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
- [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
- [ ] Test that hand-authored/manual blocks survive regeneration
- [ ] Add a round-trip test on a small fixture tree
- [ ] Locate or create the test that covers **refresh-indexes dependency-ordered runner**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **sync-claude-skills frontmatter reflow** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
- [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/16-codegen-aggregation-index-generation.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
