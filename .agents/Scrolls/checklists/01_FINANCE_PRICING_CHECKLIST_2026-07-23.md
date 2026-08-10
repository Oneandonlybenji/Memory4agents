---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/01-finance-pricing.md
source-basename: 01-finance-pricing.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/01_FINANCE_PRICING_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# 01_FINANCE_PRICING — execution checklist

Source report: `01-finance-pricing.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/01-finance-pricing.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — finance / pricing.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/01-finance-pricing.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Assert all amounts in **Merchant fee/margin engine** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
- [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
- [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
- [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
- [ ] Reconcile the computed result against the authoritative backend/ledger source
- [ ] Locate or create the test that covers **Merchant fee/margin engine**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Assert all amounts in **Payout reserve holdback + scheduler** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
- [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
- [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
- [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
- [ ] Reconcile the computed result against the authoritative backend/ledger source
- [ ] Locate or create the test that covers **Payout reserve holdback + scheduler**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Assert all amounts in **Merchant balance from ledger** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
- [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
- [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
- [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
- [ ] Reconcile the computed result against the authoritative backend/ledger source
- [ ] Locate or create the test that covers **Merchant balance from ledger**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Assert all amounts in **Trial balance + account roll-forward (double-entry)** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
- [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
- [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
- [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
- [ ] Reconcile the computed result against the authoritative backend/ledger source
- [ ] Locate or create the test that covers **Trial balance + account roll-forward (double-entry)**; confirm it runs in the owning package's test suite

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/01-finance-pricing.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
