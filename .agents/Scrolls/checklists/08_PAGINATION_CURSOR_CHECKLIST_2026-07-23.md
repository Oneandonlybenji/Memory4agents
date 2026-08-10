---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/08-pagination-cursor.md
source-basename: 08-pagination-cursor.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/08_PAGINATION_CURSOR_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# 08_PAGINATION_CURSOR — execution checklist

Source report: `08-pagination-cursor.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/08-pagination-cursor.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — pagination / cursor.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/08-pagination-cursor.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Add an encode→decode round-trip test for **Messages keyset cursor** (including the last-page / empty-page cursor)
- [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
- [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
- [ ] Locate or create the test that covers **Messages keyset cursor**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add an encode→decode round-trip test for **Notification cursor decode** (including the last-page / empty-page cursor)
- [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
- [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
- [ ] Locate or create the test that covers **Notification cursor decode**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add an encode→decode round-trip test for **Projects notification cursor** (including the last-page / empty-page cursor)
- [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
- [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
- [ ] Locate or create the test that covers **Projects notification cursor**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add an encode→decode round-trip test for **Message virtualization row-size estimator** (including the last-page / empty-page cursor)
- [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
- [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
- [ ] Locate or create the test that covers **Message virtualization row-size estimator**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add an encode→decode round-trip test for **List pagination (page clamp)** (including the last-page / empty-page cursor)
- [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
- [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
- [ ] Locate or create the test that covers **List pagination (page clamp)**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/08-pagination-cursor.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
