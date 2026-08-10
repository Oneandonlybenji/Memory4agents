---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/13-validation-transform-normalize.md
source-basename: 13-validation-transform-normalize.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/13_VALIDATION_TRANSFORM_NORMALIZE_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# 13_VALIDATION_TRANSFORM_NORMALIZE — execution checklist

Source report: `13-validation-transform-normalize.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/13-validation-transform-normalize.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — validation / transform / normalize.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/13-validation-transform-normalize.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Test **Movement sign validation / SKU aggregation** against null/undefined/empty/wrong-type inputs — defined output, no throw
- [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
- [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
- [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
- [ ] Locate or create the test that covers **Movement sign validation / SKU aggregation**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Test **Sending-domain DNS verification** against null/undefined/empty/wrong-type inputs — defined output, no throw
- [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
- [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
- [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
- [ ] Locate or create the test that covers **Sending-domain DNS verification**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Test **Slug normalization + path-traversal guard** against null/undefined/empty/wrong-type inputs — defined output, no throw
- [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
- [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
- [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
- [ ] Locate or create the test that covers **Slug normalization + path-traversal guard**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Test **Analytics grouping/conversion-rate** against null/undefined/empty/wrong-type inputs — defined output, no throw
- [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
- [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
- [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
- [ ] Locate or create the test that covers **Analytics grouping/conversion-rate**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Test **Phone-number normalization (×3 files)** against null/undefined/empty/wrong-type inputs — defined output, no throw
- [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/13-validation-transform-normalize.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
