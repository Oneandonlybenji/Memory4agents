# Algorithm Deep Report — Hardening Strategy & Per-Row Checklists

**Generated:** 2026-07-10
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) — regenerate this report with `bun scripts/tools/algorithm-report.mjs` after editing the index.
**Companion:** [`ALGORITHM_INVENTORY_2026-07-10.md`](./ALGORITHM_INVENTORY_2026-07-10.md) — the grouped-by-layer narrative.

This report expands every algorithm in the index into a production-hardening work item: a **strategy** (what "done" means for that class of algorithm) and a **checklist** of concrete 
`- [ ]` steps to get there. Categories are ordered as in the index. Definition of "complete" = trustworthy, tested, and documented (not refactored — consolidation notes appear only as flagged RISK items).

## How to use

- Each `### row` is one algorithm. Work top-to-bottom within a category, or cherry-pick the highest-risk rows (crypto, finance, SQL) first.
- Check off `- [x]` as you complete each step. Items prefixed **RISK:** are row-specific defects/duplication surfaced during the sweep — treat them as the priority.
- This lives in the report lane (not the RYG checklist lanes), so it won't be auto-scored — it's a working document.

## Summary

- **174** algorithm rows across **19** categories · **1232** total checklist items

| Category | Rows | Checklist items |
|---|---:|---:|
| finance / pricing | 15 | 120 |
| scheduling / time | 6 | 44 |
| matching / ranking / scoring | 17 | 119 |
| search / filter | 11 | 77 |
| sort | 2 | 12 |
| crypto / hashing / signature verification | 15 | 121 |
| retry / rate-limit | 5 | 35 |
| pagination / cursor | 5 | 30 |
| dedup | 6 | 36 |
| graph / tree / topological sort | 8 | 58 |
| parsing / tokenizing / state machine | 14 | 99 |
| route / path matching | 5 | 35 |
| validation / transform / normalize | 16 | 113 |
| reconciliation / diff / merge | 12 | 72 |
| boundary / glob / link-integrity enforcement | 8 | 60 |
| codegen / aggregation (index generation) | 6 | 42 |
| deploy / SRE compute | 3 | 18 |
| color / physics / simulation / other | 16 | 113 |
| SQL | 4 | 28 |

---

## finance / pricing

> **Hardening strategy.** Money math must be exact, deterministic, and reconciled with the backing ledger. All amounts stay in integer minor units (cents); rounding mode is explicit; no floating-point currency. These rows are the highest-blast-radius: a wrong rounding mode or sign is a real financial defect.

### Merchant fee/margin engine

- **Location:** `services/App-Shell/.../finance/FinanceMerchantFeeService.kt:38` · **Layer:** svc
- **Strategy:** Bring **Merchant fee/margin engine** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Merchant fee/margin engine** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Merchant fee/margin engine**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Payout reserve holdback + scheduler

- **Location:** `services/App-Shell/.../finance/FinanceMerchantPayoutService.kt:38` · **Layer:** svc
- **Strategy:** Bring **Payout reserve holdback + scheduler** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Payout reserve holdback + scheduler** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Payout reserve holdback + scheduler**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Merchant balance from ledger

- **Location:** `services/App-Shell/.../finance/FinanceMerchantLedgerRepository.kt:81` · **Layer:** svc
- **Strategy:** Bring **Merchant balance from ledger** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Merchant balance from ledger** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Merchant balance from ledger**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Trial balance + account roll-forward (double-entry)

- **Location:** `services/App-Shell/.../finance/FinanceAccountingSupport.kt:23` · **Layer:** svc
- **Strategy:** Bring **Trial balance + account roll-forward (double-entry)** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Trial balance + account roll-forward (double-entry)** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Trial balance + account roll-forward (double-entry)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Weighted score / capped percentages

- **Location:** `services/chat/.../airtable/frontend/CrmFrontendReadService.kt:835` · **Layer:** svc
- **Strategy:** Bring **Weighted score / capped percentages** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Weighted score / capped percentages** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Weighted score / capped percentages**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Weighted deal (expected) value

- **Location:** `services/chat/.../airtable/frontend/PostgresCrmFrontendRepository.kt:2274` · **Layer:** svc
- **Strategy:** Bring **Weighted deal (expected) value** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Weighted deal (expected) value** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Weighted deal (expected) value**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Invoice tax/currency/line normalization

- **Location:** `services/crm/.../crm/invoices/CrmInvoiceService.kt:421` · **Layer:** svc
- **Strategy:** Bring **Invoice tax/currency/line normalization** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Invoice tax/currency/line normalization** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Invoice tax/currency/line normalization**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### PO status state machine + total recompute

- **Location:** `services/product/.../product/ProductProcurementRepository.kt:717` · **Layer:** svc
- **Strategy:** Bring **PO status state machine + total recompute** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **PO status state machine + total recompute** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **PO status state machine + total recompute**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Checkout amount/charge computation

- **Location:** `apps/app-shell-app/platform/checkout-core/src/checkout-core.ts:77` · **Layer:** app/lib
- **Strategy:** Bring **Checkout amount/charge computation** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Checkout amount/charge computation** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Checkout amount/charge computation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### SaaS scenario NPV/LTV DCF model

- **Location:** `apps/product-app/.../offer-creation/utils/scenario-utils.ts:21` · **Layer:** app
- **Strategy:** Bring **SaaS scenario NPV/LTV DCF model** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **SaaS scenario NPV/LTV DCF model** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **SaaS scenario NPV/LTV DCF model**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Forecast assumptions modeling

- **Location:** `apps/finance-app/src/features/finance/api.ts:2013` · **Layer:** app
- **Strategy:** Bring **Forecast assumptions modeling** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Forecast assumptions modeling** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Forecast assumptions modeling**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Token-cost calculation

- **Location:** `apps/tech-app/src/lib/tokenTracking.ts:88` · **Layer:** app
- **Strategy:** Bring **Token-cost calculation** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Token-cost calculation** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Token-cost calculation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Estimate evaluator

- **Location:** `libraries/forms-schema/src/scoring.ts:105` · **Layer:** lib
- **Strategy:** Bring **Estimate evaluator** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Estimate evaluator** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Estimate evaluator**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Lead-value estimation heuristic

- **Location:** `sites/leadcarvan/public/form-engine.js:136` · **Layer:** site
- **Strategy:** Bring **Lead-value estimation heuristic** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Lead-value estimation heuristic** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Lead-value estimation heuristic**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Property/cabinet-price estimators (template)

- **Location:** `sites/_starter-template/.../OfferTool.tsx:78` · **Layer:** site
- **Strategy:** Bring **Property/cabinet-price estimators (template)** to the finance / pricing hardening bar below.
- **Checklist:**
  - [ ] Assert all amounts in **Property/cabinet-price estimators (template)** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
  - [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
  - [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
  - [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
  - [ ] Reconcile the computed result against the authoritative backend/ledger source
  - [ ] Locate or create the test that covers **Property/cabinet-price estimators (template)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## scheduling / time

> **Hardening strategy.** Time is the classic bug farm: timezones, DST transitions, month lengths, and leap years. Every scheduler must be tested against a fixed clock (never wall-clock in the algorithm) and exercised across boundary dates.

### Recurring task scheduler (RRULE-like)

- **Location:** `services/project-management/.../ProjectRecurringTaskScheduler.kt:198` · **Layer:** svc
- **Strategy:** Bring **Recurring task scheduler (RRULE-like)** to the scheduling / time hardening bar below.
- **Checklist:**
  - [ ] Confirm **Recurring task scheduler (RRULE-like)** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
  - [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
  - [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
  - [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
  - [ ] Locate or create the test that covers **Recurring task scheduler (RRULE-like)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Cron evaluator + occurrence enumeration

- **Location:** `apps/project-management-app/src/app/lib/recurringSchedule.ts:31` · **Layer:** app
- **Strategy:** Bring **Cron evaluator + occurrence enumeration** to the scheduling / time hardening bar below.
- **Checklist:**
  - [ ] Confirm **Cron evaluator + occurrence enumeration** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
  - [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
  - [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
  - [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
  - [ ] RISK: a second simplified-cron impl exists (tech-app ↔ project-management-app) — consolidate to one canonical parser or document why two exist, and share the test suite
  - [ ] Locate or create the test that covers **Cron evaluator + occurrence enumeration**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Cron scheduler (dup)

- **Location:** `apps/tech-app/src/lib/cronScheduler.ts:36` · **Layer:** app
- **Strategy:** Bring **Cron scheduler (dup)** to the scheduling / time hardening bar below.
- **Checklist:**
  - [ ] Confirm **Cron scheduler (dup)** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
  - [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
  - [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
  - [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
  - [ ] RISK: a second simplified-cron impl exists (tech-app ↔ project-management-app) — consolidate to one canonical parser or document why two exist, and share the test suite
  - [ ] Locate or create the test that covers **Cron scheduler (dup)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Planning-pressure signal computation

- **Location:** `apps/project-management-app/src/app/logic/planningPressure.ts:71` · **Layer:** app
- **Strategy:** Bring **Planning-pressure signal computation** to the scheduling / time hardening bar below.
- **Checklist:**
  - [ ] Confirm **Planning-pressure signal computation** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
  - [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
  - [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
  - [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
  - [ ] Locate or create the test that covers **Planning-pressure signal computation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Google all-day date parsing

- **Location:** `apps/creative-app/.../useCreativeGoogleCalendar.ts:22` · **Layer:** app
- **Strategy:** Bring **Google all-day date parsing** to the scheduling / time hardening bar below.
- **Checklist:**
  - [ ] Confirm **Google all-day date parsing** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
  - [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
  - [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
  - [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
  - [ ] Locate or create the test that covers **Google all-day date parsing**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Fixed-timestep render loop

- **Location:** `libraries/game/client-engine/src/core/render-loop.ts:60` · **Layer:** lib
- **Strategy:** Bring **Fixed-timestep render loop** to the scheduling / time hardening bar below.
- **Checklist:**
  - [ ] Confirm **Fixed-timestep render loop** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
  - [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
  - [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
  - [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
  - [ ] Locate or create the test that covers **Fixed-timestep render loop**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## matching / ranking / scoring

> **Hardening strategy.** Rankers must be deterministic and stable: equal scores need a defined tiebreak, and weights need to be documented and tunable in one place. Guard against ties producing nondeterministic order across runs.

### CRM review queue ranking

- **Location:** `services/App-Shell/.../crm/review/CrmReviewQueueController.kt:523` · **Layer:** svc
- **Strategy:** Bring **CRM review queue ranking** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **CRM review queue ranking** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **CRM review queue ranking**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Sales leaderboard ranking + most-improved

- **Location:** `services/chat/.../airtable/frontend/CrmFrontendReadService.kt:1144` · **Layer:** svc
- **Strategy:** Bring **Sales leaderboard ranking + most-improved** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Sales leaderboard ranking + most-improved** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Sales leaderboard ranking + most-improved**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Pipeline stage defaults / forecast categorization

- **Location:** `services/chat/.../airtable/frontend/CrmPipelineDefaults.kt:79` · **Layer:** svc
- **Strategy:** Bring **Pipeline stage defaults / forecast categorization** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Pipeline stage defaults / forecast categorization** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Pipeline stage defaults / forecast categorization**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Message suggestion scoring

- **Location:** `services/chat/.../airtable/frontend/PostgresChatAppFrontendRepository.kt:379` · **Layer:** svc
- **Strategy:** Bring **Message suggestion scoring** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Message suggestion scoring** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Message suggestion scoring**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Conversation-control rule decisioning

- **Location:** `services/chat/.../chat/control/ChatConversationControlDecisionService.kt:208` · **Layer:** svc
- **Strategy:** Bring **Conversation-control rule decisioning** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Conversation-control rule decisioning** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Conversation-control rule decisioning**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Contact enrichment score normalization

- **Location:** `services/chat/.../integrations/enrichment/CrmContactEnrichmentService.kt:877` · **Layer:** svc
- **Strategy:** Bring **Contact enrichment score normalization** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Contact enrichment score normalization** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Contact enrichment score normalization**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Workflow dry-run condition matcher

- **Location:** `services/project-management/.../workflows/ProjectWorkflowDryRunMatcher.kt:20` · **Layer:** svc
- **Strategy:** Bring **Workflow dry-run condition matcher** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Workflow dry-run condition matcher** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Workflow dry-run condition matcher**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Game leaderboard submit/top

- **Location:** `services/game/.../game/GameSessionService.kt:334` · **Layer:** svc
- **Strategy:** Bring **Game leaderboard submit/top** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Game leaderboard submit/top** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Game leaderboard submit/top**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Review-role rank / merges

- **Location:** `services/creative/.../creative/CreativeWriteService.kt:941` · **Layer:** svc
- **Strategy:** Bring **Review-role rank / merges** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Review-role rank / merges** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Review-role rank / merges**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Multi-armed bandit provider selection (UCB)

- **Location:** `apps/chat-app/chat_components/AssistantPanel.tsx:304` · **Layer:** app
- **Strategy:** Bring **Multi-armed bandit provider selection (UCB)** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Multi-armed bandit provider selection (UCB)** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Multi-armed bandit provider selection (UCB)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Fuzzy command ranking

- **Location:** `apps/app-shell-app/platform/app-shell/src/commands/shellCommandContract.ts:132` · **Layer:** app
- **Strategy:** Bring **Fuzzy command ranking** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Fuzzy command ranking** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Fuzzy command ranking**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Registry-upgrade issue scoring

- **Location:** `apps/crm-app/src/app/crm-entity-registry-upgrades.ts:223` · **Layer:** app
- **Strategy:** Bring **Registry-upgrade issue scoring** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Registry-upgrade issue scoring** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Registry-upgrade issue scoring**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Risk-driver derivation (rules engine)

- **Location:** `apps/customer-success-app/src/app/models/health-drivers.ts:71` · **Layer:** app
- **Strategy:** Bring **Risk-driver derivation (rules engine)** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Risk-driver derivation (rules engine)** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Risk-driver derivation (rules engine)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Owner portfolio-load + overload detection

- **Location:** `apps/customer-success-app/src/app/models/portfolio-capacity.ts:137` · **Layer:** app
- **Strategy:** Bring **Owner portfolio-load + overload detection** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Owner portfolio-load + overload detection** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Owner portfolio-load + overload detection**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Intake auto-routing rules engine

- **Location:** `apps/project-management-app/src/app/logic/intakeRouting.ts:66` · **Layer:** app
- **Strategy:** Bring **Intake auto-routing rules engine** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Intake auto-routing rules engine** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Intake auto-routing rules engine**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Cross-provider ranked merge

- **Location:** `libraries/search-contract/src/index.ts:129` · **Layer:** lib
- **Strategy:** Bring **Cross-provider ranked merge** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Cross-provider ranked merge** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Cross-provider ranked merge**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Title-match scoring

- **Location:** `libraries/pipeline-runtime/src/index.js:143` · **Layer:** lib
- **Strategy:** Bring **Title-match scoring** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Title-match scoring** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Title-match scoring**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## search / filter

> **Hardening strategy.** Search/filter must behave correctly on empty input and scale to real data sizes. Watch normalization (case/diacritics/whitespace) and ensure filters compose predictably.

### Landing-page analytics windowing

- **Location:** `services/creative/.../creative/CreativeLandingPageProjectRepository.kt:172` · **Layer:** svc
- **Strategy:** Bring **Landing-page analytics windowing** to the search / filter hardening bar below.
- **Checklist:**
  - [ ] Test **Landing-page analytics windowing** with empty query (returns all or none per spec), whitespace-only, and no-match
  - [ ] Confirm query normalization (case-fold, trim, diacritics) is consistent between index and query sides
  - [ ] Benchmark on a realistic dataset; document whether it's O(n) scan vs indexed
  - [ ] Test filter composition (multiple active filters AND/OR) matches the documented semantics
  - [ ] Locate or create the test that covers **Landing-page analytics windowing**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Conversation date-range filter

- **Location:** `apps/chat-app/chat_components/ChatApp.tsx:291` · **Layer:** app
- **Strategy:** Bring **Conversation date-range filter** to the search / filter hardening bar below.
- **Checklist:**
  - [ ] Test **Conversation date-range filter** with empty query (returns all or none per spec), whitespace-only, and no-match
  - [ ] Confirm query normalization (case-fold, trim, diacritics) is consistent between index and query sides
  - [ ] Benchmark on a realistic dataset; document whether it's O(n) scan vs indexed
  - [ ] Test filter composition (multiple active filters AND/OR) matches the documented semantics
  - [ ] Locate or create the test that covers **Conversation date-range filter**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Integration-provider filtering suite

- **Location:** `apps/chat-app/src/app/chat-config.ts:157` · **Layer:** app
- **Strategy:** Bring **Integration-provider filtering suite** to the search / filter hardening bar below.
- **Checklist:**
  - [ ] Test **Integration-provider filtering suite** with empty query (returns all or none per spec), whitespace-only, and no-match
  - [ ] Confirm query normalization (case-fold, trim, diacritics) is consistent between index and query sides
  - [ ] Benchmark on a realistic dataset; document whether it's O(n) scan vs indexed
  - [ ] Test filter composition (multiple active filters AND/OR) matches the documented semantics
  - [ ] Locate or create the test that covers **Integration-provider filtering suite**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Catalog route search filter

- **Location:** `apps/creative-app/src/app/route-registry.ts:955` · **Layer:** app
- **Strategy:** Bring **Catalog route search filter** to the search / filter hardening bar below.
- **Checklist:**
  - [ ] Test **Catalog route search filter** with empty query (returns all or none per spec), whitespace-only, and no-match
  - [ ] Confirm query normalization (case-fold, trim, diacritics) is consistent between index and query sides
  - [ ] Benchmark on a realistic dataset; document whether it's O(n) scan vs indexed
  - [ ] Test filter composition (multiple active filters AND/OR) matches the documented semantics
  - [ ] Locate or create the test that covers **Catalog route search filter**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Permission/member + custom-field filters

- **Location:** `apps/crm-app/.../PermissionsPage.tsx:103` · **Layer:** app
- **Strategy:** Bring **Permission/member + custom-field filters** to the search / filter hardening bar below.
- **Checklist:**
  - [ ] Test **Permission/member + custom-field filters** with empty query (returns all or none per spec), whitespace-only, and no-match
  - [ ] Confirm query normalization (case-fold, trim, diacritics) is consistent between index and query sides
  - [ ] Benchmark on a realistic dataset; document whether it's O(n) scan vs indexed
  - [ ] Test filter composition (multiple active filters AND/OR) matches the documented semantics
  - [ ] Locate or create the test that covers **Permission/member + custom-field filters**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Product list filter + sort + pagination

- **Location:** `apps/product-app/src/app/product-list-state.ts:133` · **Layer:** app
- **Strategy:** Bring **Product list filter + sort + pagination** to the search / filter hardening bar below.
- **Checklist:**
  - [ ] Test **Product list filter + sort + pagination** with empty query (returns all or none per spec), whitespace-only, and no-match
  - [ ] Confirm query normalization (case-fold, trim, diacritics) is consistent between index and query sides
  - [ ] Benchmark on a realistic dataset; document whether it's O(n) scan vs indexed
  - [ ] Test filter composition (multiple active filters AND/OR) matches the documented semantics
  - [ ] Locate or create the test that covers **Product list filter + sort + pagination**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Project-hierarchy filters

- **Location:** `apps/project-management-app/src/app/logic/projectHierarchy.ts:151` · **Layer:** app
- **Strategy:** Bring **Project-hierarchy filters** to the search / filter hardening bar below.
- **Checklist:**
  - [ ] Test **Project-hierarchy filters** with empty query (returns all or none per spec), whitespace-only, and no-match
  - [ ] Confirm query normalization (case-fold, trim, diacritics) is consistent between index and query sides
  - [ ] Benchmark on a realistic dataset; document whether it's O(n) scan vs indexed
  - [ ] Test filter composition (multiple active filters AND/OR) matches the documented semantics
  - [ ] Locate or create the test that covers **Project-hierarchy filters**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Automation palette + list filtering

- **Location:** `apps/tech-app/.../workflow-node-catalog.ts:697` · **Layer:** app
- **Strategy:** Bring **Automation palette + list filtering** to the search / filter hardening bar below.
- **Checklist:**
  - [ ] Test **Automation palette + list filtering** with empty query (returns all or none per spec), whitespace-only, and no-match
  - [ ] Confirm query normalization (case-fold, trim, diacritics) is consistent between index and query sides
  - [ ] Benchmark on a realistic dataset; document whether it's O(n) scan vs indexed
  - [ ] Test filter composition (multiple active filters AND/OR) matches the documented semantics
  - [ ] Locate or create the test that covers **Automation palette + list filtering**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Local codebase-assistant search ranking (TF/BM25-lite)

- **Location:** `apps/tech-app/local-codebase-assistant/src/cli.ts:419` · **Layer:** app
- **Strategy:** Bring **Local codebase-assistant search ranking (TF/BM25-lite)** to the search / filter hardening bar below.
- **Checklist:**
  - [ ] Test **Local codebase-assistant search ranking (TF/BM25-lite)** with empty query (returns all or none per spec), whitespace-only, and no-match
  - [ ] Confirm query normalization (case-fold, trim, diacritics) is consistent between index and query sides
  - [ ] Benchmark on a realistic dataset; document whether it's O(n) scan vs indexed
  - [ ] Test filter composition (multiple active filters AND/OR) matches the documented semantics
  - [ ] Locate or create the test that covers **Local codebase-assistant search ranking (TF/BM25-lite)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Provider fan-out (allSettled)

- **Location:** `libraries/search-contract/src/index.ts:162` · **Layer:** lib
- **Strategy:** Bring **Provider fan-out (allSettled)** to the search / filter hardening bar below.
- **Checklist:**
  - [ ] Test **Provider fan-out (allSettled)** with empty query (returns all or none per spec), whitespace-only, and no-match
  - [ ] Confirm query normalization (case-fold, trim, diacritics) is consistent between index and query sides
  - [ ] Benchmark on a realistic dataset; document whether it's O(n) scan vs indexed
  - [ ] Test filter composition (multiple active filters AND/OR) matches the documented semantics
  - [ ] Locate or create the test that covers **Provider fan-out (allSettled)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Query match

- **Location:** `libraries/search-contract/src/index.ts:106` · **Layer:** lib
- **Strategy:** Bring **Query match** to the search / filter hardening bar below.
- **Checklist:**
  - [ ] Test **Query match** with empty query (returns all or none per spec), whitespace-only, and no-match
  - [ ] Confirm query normalization (case-fold, trim, diacritics) is consistent between index and query sides
  - [ ] Benchmark on a realistic dataset; document whether it's O(n) scan vs indexed
  - [ ] Test filter composition (multiple active filters AND/OR) matches the documented semantics
  - [ ] Locate or create the test that covers **Query match**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## sort

> **Hardening strategy.** Custom comparators must be total orders (consistent, transitive, antisymmetric) or the sort is undefined behavior. The comparator's key precedence must be documented and its stability guaranteed.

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

---

## crypto / hashing / signature verification

> **Hardening strategy.** Security-critical. Signature checks MUST use constant-time comparison and reject on any parse failure (fail-closed). Webhook verifiers need a replay window; hashes need pinned test vectors. Never log secrets.

### Stripe webhook signature verify

- **Location:** `services/App-Shell/.../finance/FinanceStripeWebhookVerifier.kt:66` · **Layer:** svc
- **Strategy:** Bring **Stripe webhook signature verify** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Stripe webhook signature verify** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Stripe webhook signature verify**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Canonical idempotency hash

- **Location:** `services/App-Shell/.../finance/FinanceService.kt:4254` · **Layer:** svc
- **Strategy:** Bring **Canonical idempotency hash** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Canonical idempotency hash** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Canonical idempotency hash**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Square webhook verify

- **Location:** `services/App-Shell/.../integrations/square/SquareWebhookVerifier.kt:12` · **Layer:** svc
- **Strategy:** Bring **Square webhook verify** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Square webhook verify** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Square webhook verify**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Webhook verifier family (Stripe/Paddle/Whop/Sezzle/Square/Mailgun)

- **Location:** `services/chat/.../integrations/*/*WebhookVerifier.kt` · **Layer:** svc
- **Strategy:** Bring **Webhook verifier family (Stripe/Paddle/Whop/Sezzle/Square/Mailgun)** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Webhook verifier family (Stripe/Paddle/Whop/Sezzle/Square/Mailgun)** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Confirm EVERY provider (Stripe/Paddle/Whop/Sezzle/Square/Mailgun) does constant-time compare + replay window — add a per-provider signature test-vector matrix
  - [ ] Locate or create the test that covers **Webhook verifier family (Stripe/Paddle/Whop/Sezzle/Square/Mailgun)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Inbound webhook HMAC verify/sign

- **Location:** `services/crm/.../crm/inbound/CrmInboundWebhookVerifier.kt:16` · **Layer:** svc
- **Strategy:** Bring **Inbound webhook HMAC verify/sign** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Inbound webhook HMAC verify/sign** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Inbound webhook HMAC verify/sign**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Outbound webhook HMAC signing

- **Location:** `services/crm/.../crm/webhooks/CrmWebhookRuntime.kt:1380` · **Layer:** svc
- **Strategy:** Bring **Outbound webhook HMAC signing** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Outbound webhook HMAC signing** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Outbound webhook HMAC signing**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Telephony shared-secret constant-time compare

- **Location:** `services/crm/.../telephony/TelephonyService.kt:217` · **Layer:** svc
- **Strategy:** Bring **Telephony shared-secret constant-time compare** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Telephony shared-secret constant-time compare** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Telephony shared-secret constant-time compare**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Signing OTP/access-code hash compare

- **Location:** `services/legal/.../documents/CrmDocumentsService.kt:403` · **Layer:** svc
- **Strategy:** Bring **Signing OTP/access-code hash compare** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Signing OTP/access-code hash compare** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Signing OTP/access-code hash compare**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### GitHub App JWT signing (RSA)

- **Location:** `services/project-management/.../github/ProjectsGitHubIntegration.kt:242` · **Layer:** svc
- **Strategy:** Bring **GitHub App JWT signing (RSA)** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **GitHub App JWT signing (RSA)** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **GitHub App JWT signing (RSA)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Game asset ingest constant-time token

- **Location:** `services/game/.../game/GameAssetController.kt:188` · **Layer:** svc
- **Strategy:** Bring **Game asset ingest constant-time token** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Game asset ingest constant-time token** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Game asset ingest constant-time token**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Visitor fingerprint / directory content hash

- **Location:** `services/creative/.../CreativeVisitorFingerprintDemoRepository.kt:442` · **Layer:** svc
- **Strategy:** Bring **Visitor fingerprint / directory content hash** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Visitor fingerprint / directory content hash** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Visitor fingerprint / directory content hash**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### FNV-1a rollout hashing

- **Location:** `apps/app-shell-app/platform/app-shell-sdk/src/featureFlagHash.ts:16` · **Layer:** app
- **Strategy:** Bring **FNV-1a rollout hashing** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **FNV-1a rollout hashing** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **FNV-1a rollout hashing**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Stable content-hash IDs (SHA-256)

- **Location:** `libraries/pipeline-runtime/src/index.js:122` · **Layer:** lib
- **Strategy:** Bring **Stable content-hash IDs (SHA-256)** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Stable content-hash IDs (SHA-256)** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Stable content-hash IDs (SHA-256)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Migration body SHA-256 duplicate detection

- **Location:** `scripts/db/migration-doctor.mjs:137` · **Layer:** tool
- **Strategy:** Bring **Migration body SHA-256 duplicate detection** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **Migration body SHA-256 duplicate detection** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **Migration body SHA-256 duplicate detection**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### agents-context per-doc SHA-256 sync

- **Location:** `launch/cloudflare/workers/agents-context-api/scripts/sync-agents-context.mjs:281` · **Layer:** tool
- **Strategy:** Bring **agents-context per-doc SHA-256 sync** to the crypto / hashing / signature verification hardening bar below.
- **Checklist:**
  - [ ] Confirm **agents-context per-doc SHA-256 sync** compares digests in constant time (e.g. MessageDigest.isEqual / crypto.timingSafeEqual) — never `==`/string equals
  - [ ] Verify it fails CLOSED on malformed/missing signature, wrong length, or unknown scheme
  - [ ] For webhooks: assert a timestamp replay window rejects stale/future payloads
  - [ ] Add signed test vectors (valid + tampered body + expired) proving accept/reject
  - [ ] Confirm no secret/token/raw signature is logged or surfaced in errors
  - [ ] Locate or create the test that covers **agents-context per-doc SHA-256 sync**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## retry / rate-limit

> **Hardening strategy.** Limiters and backoff must define their behavior under store outage (fail-open vs fail-closed) and cap growth. Backoff needs a ceiling and (ideally) jitter; lockouts need a documented reset.

### Fixed-window API rate limiter

- **Location:** `services/App-Shell/.../http/ratelimit/ApiRateLimiter.kt:46` · **Layer:** svc
- **Strategy:** Bring **Fixed-window API rate limiter** to the retry / rate-limit hardening bar below.
- **Checklist:**
  - [ ] Document and test the fail-open vs fail-closed behavior of **Fixed-window API rate limiter** when the counter store is unavailable
  - [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
  - [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
  - [ ] Consider jitter to avoid thundering-herd on synchronized retries
  - [ ] Locate or create the test that covers **Fixed-window API rate limiter**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Webhook exponential backoff

- **Location:** `services/crm/.../crm/webhooks/CrmWebhookRuntime.kt:1374` · **Layer:** svc
- **Strategy:** Bring **Webhook exponential backoff** to the retry / rate-limit hardening bar below.
- **Checklist:**
  - [ ] Document and test the fail-open vs fail-closed behavior of **Webhook exponential backoff** when the counter store is unavailable
  - [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
  - [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
  - [ ] Consider jitter to avoid thundering-herd on synchronized retries
  - [ ] Locate or create the test that covers **Webhook exponential backoff**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### AI generation rate-limit + backpressure

- **Location:** `services/creative/.../CreativeAiGenerationRepository.kt:382` · **Layer:** svc
- **Strategy:** Bring **AI generation rate-limit + backpressure** to the retry / rate-limit hardening bar below.
- **Checklist:**
  - [ ] Document and test the fail-open vs fail-closed behavior of **AI generation rate-limit + backpressure** when the counter store is unavailable
  - [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
  - [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
  - [ ] Consider jitter to avoid thundering-herd on synchronized retries
  - [ ] Locate or create the test that covers **AI generation rate-limit + backpressure**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Signing failed-attempt lockout

- **Location:** `services/legal/.../documents/CrmDocumentsService.kt:416` · **Layer:** svc
- **Strategy:** Bring **Signing failed-attempt lockout** to the retry / rate-limit hardening bar below.
- **Checklist:**
  - [ ] Document and test the fail-open vs fail-closed behavior of **Signing failed-attempt lockout** when the counter store is unavailable
  - [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
  - [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
  - [ ] Consider jitter to avoid thundering-herd on synchronized retries
  - [ ] Locate or create the test that covers **Signing failed-attempt lockout**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Conversation-control cooldown windows

- **Location:** `services/chat/.../chat/control/ChatConversationControlDecisionService.kt` · **Layer:** svc
- **Strategy:** Bring **Conversation-control cooldown windows** to the retry / rate-limit hardening bar below.
- **Checklist:**
  - [ ] Document and test the fail-open vs fail-closed behavior of **Conversation-control cooldown windows** when the counter store is unavailable
  - [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
  - [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
  - [ ] Consider jitter to avoid thundering-herd on synchronized retries
  - [ ] Locate or create the test that covers **Conversation-control cooldown windows**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## pagination / cursor

> **Hardening strategy.** Cursors must round-trip losslessly and be stable across inserts/deletes (keyset, not offset). Treat the cursor as untrusted input: validate and reject tampered/malformed values.

### Messages keyset cursor

- **Location:** `services/chat/.../chat/ChatService.kt:1213` · **Layer:** svc
- **Strategy:** Bring **Messages keyset cursor** to the pagination / cursor hardening bar below.
- **Checklist:**
  - [ ] Add an encode→decode round-trip test for **Messages keyset cursor** (including the last-page / empty-page cursor)
  - [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
  - [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
  - [ ] Locate or create the test that covers **Messages keyset cursor**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Notification cursor decode

- **Location:** `services/chat/.../notifications/ChatNotificationService.kt:118` · **Layer:** svc
- **Strategy:** Bring **Notification cursor decode** to the pagination / cursor hardening bar below.
- **Checklist:**
  - [ ] Add an encode→decode round-trip test for **Notification cursor decode** (including the last-page / empty-page cursor)
  - [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
  - [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
  - [ ] Locate or create the test that covers **Notification cursor decode**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Projects notification cursor

- **Location:** `services/project-management/.../ProjectsNotificationService.kt:92` · **Layer:** svc
- **Strategy:** Bring **Projects notification cursor** to the pagination / cursor hardening bar below.
- **Checklist:**
  - [ ] Add an encode→decode round-trip test for **Projects notification cursor** (including the last-page / empty-page cursor)
  - [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
  - [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
  - [ ] Locate or create the test that covers **Projects notification cursor**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Message virtualization row-size estimator

- **Location:** `apps/chat-app/chat_components/ChatArea.tsx:181` · **Layer:** app
- **Strategy:** Bring **Message virtualization row-size estimator** to the pagination / cursor hardening bar below.
- **Checklist:**
  - [ ] Add an encode→decode round-trip test for **Message virtualization row-size estimator** (including the last-page / empty-page cursor)
  - [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
  - [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
  - [ ] Locate or create the test that covers **Message virtualization row-size estimator**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### List pagination (page clamp)

- **Location:** `apps/product-app/src/app/product-list-state.ts:143` · **Layer:** app
- **Strategy:** Bring **List pagination (page clamp)** to the pagination / cursor hardening bar below.
- **Checklist:**
  - [ ] Add an encode→decode round-trip test for **List pagination (page clamp)** (including the last-page / empty-page cursor)
  - [ ] Confirm the cursor is keyset-based (stable under concurrent inserts) and validate tampered/garbage cursors reject cleanly
  - [ ] Test page-size clamping and the final-page boundary (no duplicate or skipped rows)
  - [ ] Locate or create the test that covers **List pagination (page clamp)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## dedup

> **Hardening strategy.** Dedup correctness hinges on the key: too broad drops distinct items, too narrow lets dupes through. Pin the key definition and test collision + recency-wins behavior.

### Notification dedupe-key lookup

- **Location:** `services/chat/.../notifications/ChatNotificationRepository.kt:260` · **Layer:** svc
- **Strategy:** Bring **Notification dedupe-key lookup** to the dedup hardening bar below.
- **Checklist:**
  - [ ] Document exactly what key **Notification dedupe-key lookup** dedupes on and test two distinct-but-similar items are NOT merged
  - [ ] Test the recency/precedence rule (which duplicate wins) is deterministic
  - [ ] Add a test for the exact-duplicate and near-duplicate collision cases
  - [ ] Locate or create the test that covers **Notification dedupe-key lookup**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Projects notification dedupe key

- **Location:** `services/project-management/.../ProjectsNotificationRepository.kt:457` · **Layer:** svc
- **Strategy:** Bring **Projects notification dedupe key** to the dedup hardening bar below.
- **Checklist:**
  - [ ] Document exactly what key **Projects notification dedupe key** dedupes on and test two distinct-but-similar items are NOT merged
  - [ ] Test the recency/precedence rule (which duplicate wins) is deterministic
  - [ ] Add a test for the exact-duplicate and near-duplicate collision cases
  - [ ] Locate or create the test that covers **Projects notification dedupe key**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Collaboration presence dedup

- **Location:** `apps/creative-app/.../creative-builder/graph-model.ts:788` · **Layer:** app
- **Strategy:** Bring **Collaboration presence dedup** to the dedup hardening bar below.
- **Checklist:**
  - [ ] Document exactly what key **Collaboration presence dedup** dedupes on and test two distinct-but-similar items are NOT merged
  - [ ] Test the recency/precedence rule (which duplicate wins) is deterministic
  - [ ] Add a test for the exact-duplicate and near-duplicate collision cases
  - [ ] Locate or create the test that covers **Collaboration presence dedup**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Dedupe / bounded-score helpers

- **Location:** `libraries/pipeline-runtime/src/index.js:131` · **Layer:** lib
- **Strategy:** Bring **Dedupe / bounded-score helpers** to the dedup hardening bar below.
- **Checklist:**
  - [ ] Document exactly what key **Dedupe / bounded-score helpers** dedupes on and test two distinct-but-similar items are NOT merged
  - [ ] Test the recency/precedence rule (which duplicate wins) is deterministic
  - [ ] Add a test for the exact-duplicate and near-duplicate collision cases
  - [ ] Locate or create the test that covers **Dedupe / bounded-score helpers**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Flyway duplicate-version detection

- **Location:** `scripts/db/check-flyway-duplicate-versions.mjs:25` · **Layer:** tool
- **Strategy:** Bring **Flyway duplicate-version detection** to the dedup hardening bar below.
- **Checklist:**
  - [ ] Document exactly what key **Flyway duplicate-version detection** dedupes on and test two distinct-but-similar items are NOT merged
  - [ ] Test the recency/precedence rule (which duplicate wins) is deterministic
  - [ ] Add a test for the exact-duplicate and near-duplicate collision cases
  - [ ] Locate or create the test that covers **Flyway duplicate-version detection**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### SBOM name@version set-diff

- **Location:** `scripts/deploy/sbom-diff.sh:44` · **Layer:** tool
- **Strategy:** Bring **SBOM name@version set-diff** to the dedup hardening bar below.
- **Checklist:**
  - [ ] Document exactly what key **SBOM name@version set-diff** dedupes on and test two distinct-but-similar items are NOT merged
  - [ ] Test the recency/precedence rule (which duplicate wins) is deterministic
  - [ ] Add a test for the exact-duplicate and near-duplicate collision cases
  - [ ] Locate or create the test that covers **SBOM name@version set-diff**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## graph / tree / topological sort

> **Hardening strategy.** Graph algorithms must handle cycles explicitly (detect or document as out-of-scope), empty graphs, and disconnected components. Recursion needs a depth guard or an iterative form for large inputs.

### 2D physics spatial-hash broadphase

- **Location:** `services/game/.../game/GameEngineGenerator.kt:475` · **Layer:** svc
- **Strategy:** Bring **2D physics spatial-hash broadphase** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **2D physics spatial-hash broadphase** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Locate or create the test that covers **2D physics spatial-hash broadphase**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Rollback netcode replay

- **Location:** `services/game/.../game/GameSessionService.kt:520` · **Layer:** svc
- **Strategy:** Bring **Rollback netcode replay** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Rollback netcode replay** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Test the reconciliation window boundary: a late input exactly at / just past `RECONCILIATION_WINDOW_TICKS` behaves as specified
  - [ ] Locate or create the test that covers **Rollback netcode replay**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Sidebar nav grouping + active-section

- **Location:** `apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx:145` · **Layer:** app
- **Strategy:** Bring **Sidebar nav grouping + active-section** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Sidebar nav grouping + active-section** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Locate or create the test that covers **Sidebar nav grouping + active-section**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Creative-builder Kahn topological sort

- **Location:** `apps/creative-app/.../creative-builder/graph-model.ts:953` · **Layer:** app
- **Strategy:** Bring **Creative-builder Kahn topological sort** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Creative-builder Kahn topological sort** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Locate or create the test that covers **Creative-builder Kahn topological sort**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Creative-builder graph validation/upstream traversal

- **Location:** `apps/creative-app/.../creative-builder/graph-model.ts:913` · **Layer:** app
- **Strategy:** Bring **Creative-builder graph validation/upstream traversal** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Creative-builder graph validation/upstream traversal** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Locate or create the test that covers **Creative-builder graph validation/upstream traversal**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Forward-kinematics skeleton resolve (memoized recursion)

- **Location:** `libraries/game/client-engine/src/animation/skeleton.ts:64` · **Layer:** lib
- **Strategy:** Bring **Forward-kinematics skeleton resolve (memoized recursion)** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Forward-kinematics skeleton resolve (memoized recursion)** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Locate or create the test that covers **Forward-kinematics skeleton resolve (memoized recursion)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Import-dependency graph builder (no cycle detection)

- **Location:** `scripts/generate-import-graph.ts:986` · **Layer:** tool
- **Strategy:** Bring **Import-dependency graph builder (no cycle detection)** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Import-dependency graph builder (no cycle detection)** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] RISK: builds the graph but never detects cycles — add cycle/SCC detection OR explicitly document that cycle analysis is out of scope
  - [ ] Locate or create the test that covers **Import-dependency graph builder (no cycle detection)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Site crawler BFS (visited-set)

- **Location:** `scripts/tools/site-breakdown.mjs` · **Layer:** tool
- **Strategy:** Bring **Site crawler BFS (visited-set)** to the graph / tree / topological sort hardening bar below.
- **Checklist:**
  - [ ] Confirm **Site crawler BFS (visited-set)** handles cycles explicitly (detect + defined fallback, or documented precondition)
  - [ ] Test empty graph, single node, disconnected components, and a deep/large graph
  - [ ] If recursive, add a depth guard or prove the input depth is bounded
  - [ ] Document the traversal order guarantee and complexity
  - [ ] Locate or create the test that covers **Site crawler BFS (visited-set)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## parsing / tokenizing / state machine

> **Hardening strategy.** Parsers must reject malformed input safely (no crash, no injection) and cover the full grammar. State machines need every transition tested, including illegal transitions. Fuzz the untrusted-input ones.

### TS→Kotlin model generator / TS inventory parser

- **Location:** `services/App-Shell/.../model-management/.../KotlinModelPlanner.kt:342` · **Layer:** svc
- **Strategy:** Bring **TS→Kotlin model generator / TS inventory parser** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **TS→Kotlin model generator / TS inventory parser** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **TS→Kotlin model generator / TS inventory parser**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Webhook endpoint SSRF URL/IP parser

- **Location:** `services/crm/.../crm/webhooks/CrmWebhookEndpointGuard.kt:28` · **Layer:** svc
- **Strategy:** Bring **Webhook endpoint SSRF URL/IP parser** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Webhook endpoint SSRF URL/IP parser** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Webhook endpoint SSRF URL/IP parser**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Automation side-effect update parser

- **Location:** `services/crm/.../automation/CrmAutomationSideEffectExecutor.kt:298` · **Layer:** svc
- **Strategy:** Bring **Automation side-effect update parser** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Automation side-effect update parser** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Automation side-effect update parser**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Signing session lifecycle FSM

- **Location:** `services/legal/.../documents/CrmDocumentsWriteRepository.kt:932` · **Layer:** svc
- **Strategy:** Bring **Signing session lifecycle FSM** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Signing session lifecycle FSM** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Signing session lifecycle FSM**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Copy generation / AI data-URL field parsers

- **Location:** `services/creative/.../CreativeCopyGenerationService.kt:137` · **Layer:** svc
- **Strategy:** Bring **Copy generation / AI data-URL field parsers** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Copy generation / AI data-URL field parsers** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Copy generation / AI data-URL field parsers**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Host caps file size parser

- **Location:** `services/tech/.../servers/HostCapsFileEditor.kt:279` · **Layer:** svc
- **Strategy:** Bring **Host caps file size parser** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Host caps file size parser** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Host caps file size parser**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Checkout origin parsing

- **Location:** `services/product/.../orders/CheckoutService.kt:587` · **Layer:** svc
- **Strategy:** Bring **Checkout origin parsing** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Checkout origin parsing** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Checkout origin parsing**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Subscription payment-provider resolution

- **Location:** `apps/app-shell-app/src/lib/checkoutProvider.ts:25` · **Layer:** app
- **Strategy:** Bring **Subscription payment-provider resolution** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Subscription payment-provider resolution** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] RISK: name implies dynamic selection but it hard-pins to `whop` and suppresses legacy providers — rename or document the override-collapse intent; test the `ignoredProvider` telemetry path
  - [ ] Locate or create the test that covers **Subscription payment-provider resolution**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Feature-flag evaluation precedence engine

- **Location:** `apps/app-shell-app/platform/app-shell-sdk/src/featureFlagRules.ts:86` · **Layer:** app
- **Strategy:** Bring **Feature-flag evaluation precedence engine** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Feature-flag evaluation precedence engine** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Feature-flag evaluation precedence engine**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Recursive-descent arithmetic evaluator

- **Location:** `libraries/forms-schema/src/expr.ts:92` · **Layer:** lib
- **Strategy:** Bring **Recursive-descent arithmetic evaluator** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Recursive-descent arithmetic evaluator** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Recursive-descent arithmetic evaluator**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Hotkey combo parser + chord-dispatch FSM

- **Location:** `apps/app-shell-app/platform/hotkeys/src/registry.ts:110` · **Layer:** lib
- **Strategy:** Bring **Hotkey combo parser + chord-dispatch FSM** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Hotkey combo parser + chord-dispatch FSM** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Hotkey combo parser + chord-dispatch FSM**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Animation state machine

- **Location:** `libraries/game/client-engine/src/animation/animation-controller.ts:75` · **Layer:** lib
- **Strategy:** Bring **Animation state machine** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **Animation state machine** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **Animation state machine**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### server-launcher log/manifest/failure parsers

- **Location:** `server-launcher/src/app/src/main/launcher-core.ts:45` · **Layer:** tool
- **Strategy:** Bring **server-launcher log/manifest/failure parsers** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **server-launcher log/manifest/failure parsers** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **server-launcher log/manifest/failure parsers**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### CSS color-function tokenizer

- **Location:** `design_system/scripts/tokenize-app-css.mjs:40` · **Layer:** site
- **Strategy:** Bring **CSS color-function tokenizer** to the parsing / tokenizing / state machine hardening bar below.
- **Checklist:**
  - [ ] Add malformed/adversarial input tests for **CSS color-function tokenizer** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
  - [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
  - [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
  - [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
  - [ ] Locate or create the test that covers **CSS color-function tokenizer**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## route / path matching

> **Hardening strategy.** Rankers must be deterministic and stable: equal scores need a defined tiebreak, and weights need to be documented and tunable in one place. Guard against ties producing nondeterministic order across runs.

### Dynamic route matcher

- **Location:** `apps/app-shell-app/contracts/platform/src/route-contracts.ts:57` · **Layer:** app
- **Strategy:** Bring **Dynamic route matcher** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Dynamic route matcher** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Dynamic route matcher**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Checkout provider panel dispatch

- **Location:** `apps/app-shell-app/.../checkout/CheckoutProviderPanel.tsx:72` · **Layer:** app
- **Strategy:** Bring **Checkout provider panel dispatch** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Checkout provider panel dispatch** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Checkout provider panel dispatch**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Chat backend route-policy matcher

- **Location:** `apps/chat-app/src/app/api/backend/route-policy.ts:88` · **Layer:** app
- **Strategy:** Bring **Chat backend route-policy matcher** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **Chat backend route-policy matcher** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **Chat backend route-policy matcher**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### React-Router-style path matcher

- **Location:** `apps/crm-app/src/app/routing/react-router.ts:18` · **Layer:** app
- **Strategy:** Bring **React-Router-style path matcher** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **React-Router-style path matcher** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **React-Router-style path matcher**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### edge-router request classification

- **Location:** `launch/cloudflare/workers/edge-router/src/index.ts:38` · **Layer:** tool
- **Strategy:** Bring **edge-router request classification** to the matching / ranking / scoring hardening bar below.
- **Checklist:**
  - [ ] Verify **edge-router request classification** has a deterministic final tiebreak so equal scores sort identically every run
  - [ ] Extract scoring weights/thresholds to named constants and document what each weight means
  - [ ] Add tests: exact-match wins, tie → tiebreak order, empty candidate set, all-zero scores
  - [ ] Benchmark at a realistic N (e.g. 500–5000 candidates) and record the complexity (O(n log n) etc.)
  - [ ] Locate or create the test that covers **edge-router request classification**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## validation / transform / normalize

> **Hardening strategy.** Normalizers/validators are the trust boundary over untrusted data. They must be total (defined output for every input), idempotent where expected, and never silently coerce a bad value into a plausible-wrong one.

### Movement sign validation / SKU aggregation

- **Location:** `services/product/.../product/ProductRepository.kt:910` · **Layer:** svc
- **Strategy:** Bring **Movement sign validation / SKU aggregation** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Movement sign validation / SKU aggregation** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Movement sign validation / SKU aggregation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Sending-domain DNS verification

- **Location:** `services/crm/.../crm/sendingdomains/SendingDomainDnsVerifier.kt:35` · **Layer:** svc
- **Strategy:** Bring **Sending-domain DNS verification** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Sending-domain DNS verification** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Sending-domain DNS verification**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Slug normalization + path-traversal guard

- **Location:** `services/creative/.../CreativeProjectsDirectoryService.kt:150` · **Layer:** svc
- **Strategy:** Bring **Slug normalization + path-traversal guard** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Slug normalization + path-traversal guard** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Slug normalization + path-traversal guard**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Analytics grouping/conversion-rate

- **Location:** `apps/app-shell-app/contracts/data/analytics/src/index.ts:182` · **Layer:** app
- **Strategy:** Bring **Analytics grouping/conversion-rate** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Analytics grouping/conversion-rate** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Analytics grouping/conversion-rate**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Phone-number normalization (×3 files)

- **Location:** `apps/chat-app/chat_components/ChatApp.tsx:612` · **Layer:** app
- **Strategy:** Bring **Phone-number normalization (×3 files)** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Phone-number normalization (×3 files)** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] RISK: `normalizePhoneDigits` is copy-pasted across 3 chat-app files — extract one shared impl so a fix lands everywhere
  - [ ] Locate or create the test that covers **Phone-number normalization (×3 files)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Compact-metric number parsing ("1.2K")

- **Location:** `apps/creative-app/.../selectors.ts:64` · **Layer:** app
- **Strategy:** Bring **Compact-metric number parsing ("1.2K")** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Compact-metric number parsing ("1.2K")** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Compact-metric number parsing ("1.2K")**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Backend payload normalization

- **Location:** `apps/creative-app/.../creative-runtime/normalization.ts:69` · **Layer:** app
- **Strategy:** Bring **Backend payload normalization** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Backend payload normalization** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Backend payload normalization**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Custom-field value normalization/validation

- **Location:** `apps/crm-app/src/features/crm-core/custom-fields.ts:191` · **Layer:** app
- **Strategy:** Bring **Custom-field value normalization/validation** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Custom-field value normalization/validation** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Custom-field value normalization/validation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Data-quality issue scan

- **Location:** `apps/customer-success-app/.../DataQualityPanel.tsx:49` · **Layer:** app
- **Strategy:** Bring **Data-quality issue scan** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Data-quality issue scan** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Data-quality issue scan**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Portfolio rollup

- **Location:** `apps/customer-success-app/.../CsmPortfolioRollup.tsx:41` · **Layer:** app
- **Strategy:** Bring **Portfolio rollup** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Portfolio rollup** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Portfolio rollup**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Contract response parsers (runtime shape validation)

- **Location:** `apps/product-app/src/app/contract.ts:315` · **Layer:** app
- **Strategy:** Bring **Contract response parsers (runtime shape validation)** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Contract response parsers (runtime shape validation)** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Contract response parsers (runtime shape validation)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Diagnostics suite grouping

- **Location:** `apps/product-app/src/app/diagnostics/runner.ts:74` · **Layer:** app
- **Strategy:** Bring **Diagnostics suite grouping** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Diagnostics suite grouping** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Diagnostics suite grouping**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Submission validation

- **Location:** `libraries/forms-schema/src/validators.ts:50` · **Layer:** lib
- **Strategy:** Bring **Submission validation** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Submission validation** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Submission validation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Quiz scoring

- **Location:** `libraries/forms-schema/src/scoring.ts:40` · **Layer:** lib
- **Strategy:** Bring **Quiz scoring** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Quiz scoring** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Quiz scoring**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### CRM review-item normalization/validation

- **Location:** `libraries/pipeline-runtime/src/crm-contract.js:358` · **Layer:** lib
- **Strategy:** Bring **CRM review-item normalization/validation** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **CRM review-item normalization/validation** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **CRM review-item normalization/validation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Weighted quiz scoring + bucketing

- **Location:** `sites/leadcarvan/public/quiz-engine.js:67` · **Layer:** site
- **Strategy:** Bring **Weighted quiz scoring + bucketing** to the validation / transform / normalize hardening bar below.
- **Checklist:**
  - [ ] Test **Weighted quiz scoring + bucketing** against null/undefined/empty/wrong-type inputs — defined output, no throw
  - [ ] Confirm idempotency where expected: normalize(normalize(x)) === normalize(x)
  - [ ] Test that invalid values are rejected/flagged, not silently coerced to a wrong-but-valid value
  - [ ] Cover the locale/format edge cases (currency symbols, date formats, "1.2K" style shorthands)
  - [ ] Locate or create the test that covers **Weighted quiz scoring + bucketing**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## reconciliation / diff / merge

> **Hardening strategy.** Diff/merge must be correct on the three-way cases (added/removed/changed) and deterministic on conflicts. Define the conflict-resolution rule and test it; guard against losing data on merge.

### Document compare/diff

- **Location:** `services/legal/.../documents/CrmDocumentsService.kt:298` · **Layer:** svc
- **Strategy:** Bring **Document compare/diff** to the reconciliation / diff / merge hardening bar below.
- **Checklist:**
  - [ ] Test **Document compare/diff** across added / removed / unchanged / conflicting cases with known fixtures
  - [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
  - [ ] Add a test proving no data is silently dropped on merge
  - [ ] Locate or create the test that covers **Document compare/diff**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### GitHub state merge

- **Location:** `services/project-management/.../github/ProjectsGitHubIntegration.kt:692` · **Layer:** svc
- **Strategy:** Bring **GitHub state merge** to the reconciliation / diff / merge hardening bar below.
- **Checklist:**
  - [ ] Test **GitHub state merge** across added / removed / unchanged / conflicting cases with known fixtures
  - [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
  - [ ] Add a test proving no data is silently dropped on merge
  - [ ] Locate or create the test that covers **GitHub state merge**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Seed project merge

- **Location:** `services/project-management/.../ProjectsStateService.kt:97` · **Layer:** svc
- **Strategy:** Bring **Seed project merge** to the reconciliation / diff / merge hardening bar below.
- **Checklist:**
  - [ ] Test **Seed project merge** across added / removed / unchanged / conflicting cases with known fixtures
  - [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
  - [ ] Add a test proving no data is silently dropped on merge
  - [ ] Locate or create the test that covers **Seed project merge**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Moderation / failure-lineage merge

- **Location:** `services/creative/.../CreativeAiGenerationRepository.kt:585` · **Layer:** svc
- **Strategy:** Bring **Moderation / failure-lineage merge** to the reconciliation / diff / merge hardening bar below.
- **Checklist:**
  - [ ] Test **Moderation / failure-lineage merge** across added / removed / unchanged / conflicting cases with known fixtures
  - [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
  - [ ] Add a test proving no data is silently dropped on merge
  - [ ] Locate or create the test that covers **Moderation / failure-lineage merge**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### World state reconciliation

- **Location:** `libraries/game/client-engine/src/binding/world-renderer.ts:38` · **Layer:** lib
- **Strategy:** Bring **World state reconciliation** to the reconciliation / diff / merge hardening bar below.
- **Checklist:**
  - [ ] Test **World state reconciliation** across added / removed / unchanged / conflicting cases with known fixtures
  - [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
  - [ ] Add a test proving no data is silently dropped on merge
  - [ ] Locate or create the test that covers **World state reconciliation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Schema-model contract reconciliation

- **Location:** `scripts/db/check-schema-model-contracts.mjs:671` · **Layer:** tool
- **Strategy:** Bring **Schema-model contract reconciliation** to the reconciliation / diff / merge hardening bar below.
- **Checklist:**
  - [ ] Test **Schema-model contract reconciliation** across added / removed / unchanged / conflicting cases with known fixtures
  - [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
  - [ ] Add a test proving no data is silently dropped on merge
  - [ ] Locate or create the test that covers **Schema-model contract reconciliation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### SQL runtime-drift diff

- **Location:** `scripts/db/sql-runtime-drift-report.mjs:79` · **Layer:** tool
- **Strategy:** Bring **SQL runtime-drift diff** to the reconciliation / diff / merge hardening bar below.
- **Checklist:**
  - [ ] Test **SQL runtime-drift diff** across added / removed / unchanged / conflicting cases with known fixtures
  - [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
  - [ ] Add a test proving no data is silently dropped on merge
  - [ ] Locate or create the test that covers **SQL runtime-drift diff**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### SQL ownership-drift guard

- **Location:** `scripts/db/sql-ownership-drift-guard.mjs:113` · **Layer:** tool
- **Strategy:** Bring **SQL ownership-drift guard** to the reconciliation / diff / merge hardening bar below.
- **Checklist:**
  - [ ] Test **SQL ownership-drift guard** across added / removed / unchanged / conflicting cases with known fixtures
  - [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
  - [ ] Add a test proving no data is silently dropped on merge
  - [ ] Locate or create the test that covers **SQL ownership-drift guard**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Index-refresh coverage reconciliation

- **Location:** `scripts/quality/index-refresh-coverage.mjs:147` · **Layer:** tool
- **Strategy:** Bring **Index-refresh coverage reconciliation** to the reconciliation / diff / merge hardening bar below.
- **Checklist:**
  - [ ] Test **Index-refresh coverage reconciliation** across added / removed / unchanged / conflicting cases with known fixtures
  - [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
  - [ ] Add a test proving no data is silently dropped on merge
  - [ ] Locate or create the test that covers **Index-refresh coverage reconciliation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Role-bundle permission set-diff

- **Location:** `scripts/quality/check-role-bundle-permissions.mjs:184` · **Layer:** tool
- **Strategy:** Bring **Role-bundle permission set-diff** to the reconciliation / diff / merge hardening bar below.
- **Checklist:**
  - [ ] Test **Role-bundle permission set-diff** across added / removed / unchanged / conflicting cases with known fixtures
  - [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
  - [ ] Add a test proving no data is silently dropped on merge
  - [ ] Locate or create the test that covers **Role-bundle permission set-diff**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### module-catalog validation

- **Location:** `scripts/repo/cli.mjs:36` · **Layer:** tool
- **Strategy:** Bring **module-catalog validation** to the reconciliation / diff / merge hardening bar below.
- **Checklist:**
  - [ ] Test **module-catalog validation** across added / removed / unchanged / conflicting cases with known fixtures
  - [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
  - [ ] Add a test proving no data is silently dropped on merge
  - [ ] Locate or create the test that covers **module-catalog validation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Deploy reconcile / release-policy

- **Location:** `scripts/deploy/reconcile.sh` · **Layer:** tool
- **Strategy:** Bring **Deploy reconcile / release-policy** to the reconciliation / diff / merge hardening bar below.
- **Checklist:**
  - [ ] Test **Deploy reconcile / release-policy** across added / removed / unchanged / conflicting cases with known fixtures
  - [ ] Document and test the conflict-resolution rule (which side wins) — must be deterministic
  - [ ] Add a test proving no data is silently dropped on merge
  - [ ] Locate or create the test that covers **Deploy reconcile / release-policy**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## boundary / glob / link-integrity enforcement

> **Hardening strategy.** These guards gate CI, so a false negative silently lets violations through. The glob→regex compiler is the risk center: anchor it and test the `*` vs `**` semantics. Multiple impls must agree.

### check-boundaries (glob→regex)

- **Location:** `scripts/quality/check-boundaries.mjs:150` · **Layer:** tool
- **Strategy:** Bring **check-boundaries (glob→regex)** to the boundary / glob / link-integrity enforcement hardening bar below.
- **Checklist:**
  - [ ] Add positive AND negative fixtures for **check-boundaries (glob→regex)** (a known violation must fail; a known-good path must pass)
  - [ ] Pin the glob→regex semantics with tests: `*` (single segment) vs `**` (multi), anchoring, escaping
  - [ ] Confirm the allowlist/baseline can't silently swallow new violations (test a fresh violation is caught)
  - [ ] If a sibling impl exists, add a parity test so the two matchers agree
  - [ ] RISK: glob→regex is reimplemented ~3× with subtly different `*`/`**` handling — add a cross-impl parity test or consolidate behind one helper
  - [ ] Locate or create the test that covers **check-boundaries (glob→regex)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### check-boundaries-yml (dup impl)

- **Location:** `scripts/quality/check-boundaries-yml.mjs:35` · **Layer:** tool
- **Strategy:** Bring **check-boundaries-yml (dup impl)** to the boundary / glob / link-integrity enforcement hardening bar below.
- **Checklist:**
  - [ ] Add positive AND negative fixtures for **check-boundaries-yml (dup impl)** (a known violation must fail; a known-good path must pass)
  - [ ] Pin the glob→regex semantics with tests: `*` (single segment) vs `**` (multi), anchoring, escaping
  - [ ] Confirm the allowlist/baseline can't silently swallow new violations (test a fresh violation is caught)
  - [ ] If a sibling impl exists, add a parity test so the two matchers agree
  - [ ] RISK: glob→regex is reimplemented ~3× with subtly different `*`/`**` handling — add a cross-impl parity test or consolidate behind one helper
  - [ ] Locate or create the test that covers **check-boundaries-yml (dup impl)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### check-backend-boundaries

- **Location:** `scripts/quality/check-backend-boundaries.mjs:120` · **Layer:** tool
- **Strategy:** Bring **check-backend-boundaries** to the boundary / glob / link-integrity enforcement hardening bar below.
- **Checklist:**
  - [ ] Add positive AND negative fixtures for **check-backend-boundaries** (a known violation must fail; a known-good path must pass)
  - [ ] Pin the glob→regex semantics with tests: `*` (single segment) vs `**` (multi), anchoring, escaping
  - [ ] Confirm the allowlist/baseline can't silently swallow new violations (test a fresh violation is caught)
  - [ ] If a sibling impl exists, add a parity test so the two matchers agree
  - [ ] RISK: glob→regex is reimplemented ~3× with subtly different `*`/`**` handling — add a cross-impl parity test or consolidate behind one helper
  - [ ] Locate or create the test that covers **check-backend-boundaries**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### check-app-service-boundaries

- **Location:** `scripts/quality/check-app-service-boundaries.mjs:159` · **Layer:** tool
- **Strategy:** Bring **check-app-service-boundaries** to the boundary / glob / link-integrity enforcement hardening bar below.
- **Checklist:**
  - [ ] Add positive AND negative fixtures for **check-app-service-boundaries** (a known violation must fail; a known-good path must pass)
  - [ ] Pin the glob→regex semantics with tests: `*` (single segment) vs `**` (multi), anchoring, escaping
  - [ ] Confirm the allowlist/baseline can't silently swallow new violations (test a fresh violation is caught)
  - [ ] If a sibling impl exists, add a parity test so the two matchers agree
  - [ ] RISK: glob→regex is reimplemented ~3× with subtly different `*`/`**` handling — add a cross-impl parity test or consolidate behind one helper
  - [ ] Locate or create the test that covers **check-app-service-boundaries**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### check-index-accuracy (🟢/🟡/🔴 rater)

- **Location:** `scripts/quality/check-index-accuracy.mjs:158` · **Layer:** tool
- **Strategy:** Bring **check-index-accuracy (🟢/🟡/🔴 rater)** to the boundary / glob / link-integrity enforcement hardening bar below.
- **Checklist:**
  - [ ] Add positive AND negative fixtures for **check-index-accuracy (🟢/🟡/🔴 rater)** (a known violation must fail; a known-good path must pass)
  - [ ] Pin the glob→regex semantics with tests: `*` (single segment) vs `**` (multi), anchoring, escaping
  - [ ] Confirm the allowlist/baseline can't silently swallow new violations (test a fresh violation is caught)
  - [ ] If a sibling impl exists, add a parity test so the two matchers agree
  - [ ] Locate or create the test that covers **check-index-accuracy (🟢/🟡/🔴 rater)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### check-memory

- **Location:** `scripts/quality/check-memory.mjs:46` · **Layer:** tool
- **Strategy:** Bring **check-memory** to the boundary / glob / link-integrity enforcement hardening bar below.
- **Checklist:**
  - [ ] Add positive AND negative fixtures for **check-memory** (a known violation must fail; a known-good path must pass)
  - [ ] Pin the glob→regex semantics with tests: `*` (single segment) vs `**` (multi), anchoring, escaping
  - [ ] Confirm the allowlist/baseline can't silently swallow new violations (test a fresh violation is caught)
  - [ ] If a sibling impl exists, add a parity test so the two matchers agree
  - [ ] Locate or create the test that covers **check-memory**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### check-rls-policy-coverage

- **Location:** `scripts/quality/check-rls-policy-coverage.mjs:71` · **Layer:** tool
- **Strategy:** Bring **check-rls-policy-coverage** to the boundary / glob / link-integrity enforcement hardening bar below.
- **Checklist:**
  - [ ] Add positive AND negative fixtures for **check-rls-policy-coverage** (a known violation must fail; a known-good path must pass)
  - [ ] Pin the glob→regex semantics with tests: `*` (single segment) vs `**` (multi), anchoring, escaping
  - [ ] Confirm the allowlist/baseline can't silently swallow new violations (test a fresh violation is caught)
  - [ ] If a sibling impl exists, add a parity test so the two matchers agree
  - [ ] Locate or create the test that covers **check-rls-policy-coverage**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### check-naming-conventions

- **Location:** `scripts/quality/check-naming-conventions.mjs:343` · **Layer:** tool
- **Strategy:** Bring **check-naming-conventions** to the boundary / glob / link-integrity enforcement hardening bar below.
- **Checklist:**
  - [ ] Add positive AND negative fixtures for **check-naming-conventions** (a known violation must fail; a known-good path must pass)
  - [ ] Pin the glob→regex semantics with tests: `*` (single segment) vs `**` (multi), anchoring, escaping
  - [ ] Confirm the allowlist/baseline can't silently swallow new violations (test a fresh violation is caught)
  - [ ] If a sibling impl exists, add a parity test so the two matchers agree
  - [ ] Locate or create the test that covers **check-naming-conventions**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## codegen / aggregation (index generation)

> **Hardening strategy.** Generators must be deterministic (same input → byte-identical output) and idempotent, and should ship a `--check` mode so CI can detect drift. Preserve any manual/hand-authored blocks across regeneration.

### MEMORY.md generator

- **Location:** `services/project-management/.../memory-refresh/src/index.js:226` · **Layer:** tool
- **Strategy:** Bring **MEMORY.md generator** to the codegen / aggregation (index generation) hardening bar below.
- **Checklist:**
  - [ ] Confirm **MEMORY.md generator** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
  - [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
  - [ ] Test that hand-authored/manual blocks survive regeneration
  - [ ] Add a round-trip test on a small fixture tree
  - [ ] Locate or create the test that covers **MEMORY.md generator**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### repo-script-index / tools-index classification

- **Location:** `scripts/tools/repo-script-index.mjs:159` · **Layer:** tool
- **Strategy:** Bring **repo-script-index / tools-index classification** to the codegen / aggregation (index generation) hardening bar below.
- **Checklist:**
  - [ ] Confirm **repo-script-index / tools-index classification** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
  - [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
  - [ ] Test that hand-authored/manual blocks survive regeneration
  - [ ] Add a round-trip test on a small fixture tree
  - [ ] Locate or create the test that covers **repo-script-index / tools-index classification**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### agent-skill-refresh parity index

- **Location:** `scripts/tools/agent-skill-refresh.mjs:124` · **Layer:** tool
- **Strategy:** Bring **agent-skill-refresh parity index** to the codegen / aggregation (index generation) hardening bar below.
- **Checklist:**
  - [ ] Confirm **agent-skill-refresh parity index** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
  - [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
  - [ ] Test that hand-authored/manual blocks survive regeneration
  - [ ] Add a round-trip test on a small fixture tree
  - [ ] Locate or create the test that covers **agent-skill-refresh parity index**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### refresh-indexes dependency-ordered runner

- **Location:** `scripts/quality/refresh-indexes.mjs:8` · **Layer:** tool
- **Strategy:** Bring **refresh-indexes dependency-ordered runner** to the codegen / aggregation (index generation) hardening bar below.
- **Checklist:**
  - [ ] Confirm **refresh-indexes dependency-ordered runner** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
  - [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
  - [ ] Test that hand-authored/manual blocks survive regeneration
  - [ ] Add a round-trip test on a small fixture tree
  - [ ] Locate or create the test that covers **refresh-indexes dependency-ordered runner**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### sync-claude-skills frontmatter reflow

- **Location:** `.agents/models/codex/sync-claude-skills.mjs:75` · **Layer:** tool
- **Strategy:** Bring **sync-claude-skills frontmatter reflow** to the codegen / aggregation (index generation) hardening bar below.
- **Checklist:**
  - [ ] Confirm **sync-claude-skills frontmatter reflow** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
  - [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
  - [ ] Test that hand-authored/manual blocks survive regeneration
  - [ ] Add a round-trip test on a small fixture tree
  - [ ] Locate or create the test that covers **sync-claude-skills frontmatter reflow**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### DTCG token-tree flatten + validation

- **Location:** `design_system/scripts/generate-design-tokens.mjs:104` · **Layer:** site
- **Strategy:** Bring **DTCG token-tree flatten + validation** to the codegen / aggregation (index generation) hardening bar below.
- **Checklist:**
  - [ ] Confirm **DTCG token-tree flatten + validation** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
  - [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
  - [ ] Test that hand-authored/manual blocks survive regeneration
  - [ ] Add a round-trip test on a small fixture tree
  - [ ] Locate or create the test that covers **DTCG token-tree flatten + validation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## deploy / SRE compute

> **Hardening strategy.** Release-gate math decides whether traffic flows, so it must fail SAFE (freeze/rollback on ambiguity) and be unit-testable away from live infra. Extract the arithmetic from the orchestration.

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

---

## color / physics / simulation / other

> **Hardening strategy.** Numeric/simulation code needs determinism (seeded RNG, fixed timestep) and NaN/Inf guards. Color math needs pinned reference values; physics needs stability (no energy blow-up) tests.

### Replenishment / reorder-point planner (MRP)

- **Location:** `services/product/.../product/ProductPlanningRepository.kt:512` · **Layer:** svc
- **Strategy:** Bring **Replenishment / reorder-point planner (MRP)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Replenishment / reorder-point planner (MRP)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Replenishment / reorder-point planner (MRP)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Telephony CIDR + number matching

- **Location:** `services/crm/.../telephony/TelephonyPolicy.kt:248` · **Layer:** svc
- **Strategy:** Bring **Telephony CIDR + number matching** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Telephony CIDR + number matching** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Telephony CIDR + number matching**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Deterministic LCG RNG + weighted choice

- **Location:** `services/game/.../game/GameGameplayRuntime.kt:95` · **Layer:** svc
- **Strategy:** Bring **Deterministic LCG RNG + weighted choice** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Deterministic LCG RNG + weighted choice** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Pin determinism with a seeded golden-sequence test (same seed → same stream) so replays/netcode stay reproducible
  - [ ] Locate or create the test that covers **Deterministic LCG RNG + weighted choice**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Game command runtime (forces/clamps)

- **Location:** `services/game/.../game/GameGameplayRuntime.kt:151` · **Layer:** svc
- **Strategy:** Bring **Game command runtime (forces/clamps)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Game command runtime (forces/clamps)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Game command runtime (forces/clamps)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Voice waveform / speech capture

- **Location:** `apps/chat-app/chat_components/VoiceMessagePanel.tsx` · **Layer:** app
- **Strategy:** Bring **Voice waveform / speech capture** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Voice waveform / speech capture** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Voice waveform / speech capture**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### 1D/N-pose animation blend (circular mean)

- **Location:** `libraries/game/client-engine/src/animation/blend-tree.ts:59` · **Layer:** lib
- **Strategy:** Bring **1D/N-pose animation blend (circular mean)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **1D/N-pose animation blend (circular mean)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **1D/N-pose animation blend (circular mean)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Keyframe skeletal sampler (binary search)

- **Location:** `libraries/game/client-engine/src/animation/skeletal-animation.ts:77` · **Layer:** lib
- **Strategy:** Bring **Keyframe skeletal sampler (binary search)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Keyframe skeletal sampler (binary search)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Keyframe skeletal sampler (binary search)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Particle system (semi-implicit Euler)

- **Location:** `libraries/game/client-engine/src/particles/particle-system.ts:81` · **Layer:** lib
- **Strategy:** Bring **Particle system (semi-implicit Euler)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Particle system (semi-implicit Euler)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Particle system (semi-implicit Euler)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Tile frustum culling

- **Location:** `libraries/game/client-engine/src/tilemap/tilemap.ts:39` · **Layer:** lib
- **Strategy:** Bring **Tile frustum culling** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Tile frustum culling** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Tile frustum culling**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Camera world↔screen transform + inverse

- **Location:** `libraries/game/client-engine/src/camera/camera.ts:43` · **Layer:** lib
- **Strategy:** Bring **Camera world↔screen transform + inverse** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Camera world↔screen transform + inverse** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Camera world↔screen transform + inverse**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Networked body interpolation (shortest-arc)

- **Location:** `libraries/game/client-engine/src/binding/body-view.ts:56` · **Layer:** lib
- **Strategy:** Bring **Networked body interpolation (shortest-arc)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Networked body interpolation (shortest-arc)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Networked body interpolation (shortest-arc)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Spatial audio pan/attenuation

- **Location:** `libraries/game/client-engine/src/audio/audio-engine.ts:35` · **Layer:** lib
- **Strategy:** Bring **Spatial audio pan/attenuation** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Spatial audio pan/attenuation** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Spatial audio pan/attenuation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### A1 spreadsheet address algebra (bijective base-26)

- **Location:** `libraries/pipeline-runtime/src/index.js:302` · **Layer:** lib
- **Strategy:** Bring **A1 spreadsheet address algebra (bijective base-26)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **A1 spreadsheet address algebra (bijective base-26)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **A1 spreadsheet address algebra (bijective base-26)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### WCAG contrast + OKLCH→sRGB conversion

- **Location:** `design_system/scripts/check-token-contrast.mjs:97` · **Layer:** site
- **Strategy:** Bring **WCAG contrast + OKLCH→sRGB conversion** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **WCAG contrast + OKLCH→sRGB conversion** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **WCAG contrast + OKLCH→sRGB conversion**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### JSON-LD @graph structured-data builder

- **Location:** `sites/yourhvacinfo/src/lib/site.mjs:331` · **Layer:** site
- **Strategy:** Bring **JSON-LD @graph structured-data builder** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **JSON-LD @graph structured-data builder** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **JSON-LD @graph structured-data builder**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Booking slot-grid grouping

- **Location:** `sites/bookwithbenji/public/booking-engine.js:123` · **Layer:** site
- **Strategy:** Bring **Booking slot-grid grouping** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Booking slot-grid grouping** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Booking slot-grid grouping**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---

## SQL

> **Hardening strategy.** Data-mutating SQL must be idempotent (safe to re-run — ON CONFLICT / anti-join guards) and tested against a real Postgres, not just parsed. RLS predicates must be proven to deny cross-tenant reads.

### User access-membership backfill (chained CTEs)

- **Location:** `services/chat/chat-gateway/.../db/migration/platform/V90__backfill_user_access_memberships.sql:70` · **Layer:** sql
- **Strategy:** Bring **User access-membership backfill (chained CTEs)** to the SQL hardening bar below.
- **Checklist:**
  - [ ] Confirm **User access-membership backfill (chained CTEs)** is idempotent / re-runnable (ON CONFLICT, NOT EXISTS anti-joins) and test double-application
  - [ ] Run against an ephemeral Postgres with representative fixtures — assert row-level outcomes, not just "it parsed"
  - [ ] For RLS: add a test proving a foreign-tenant actor is denied (not just that the policy exists)
  - [ ] Document the derivation/backfill assumptions and the rollback story
  - [ ] Locate or create the test that covers **User access-membership backfill (chained CTEs)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### RBAC permission set-diff (JSONB WITH ORDINALITY)

- **Location:** `services/chat/.../db/migration/platform/V91__apply_approved_rbac_policy_changes.sql:29` · **Layer:** sql
- **Strategy:** Bring **RBAC permission set-diff (JSONB WITH ORDINALITY)** to the SQL hardening bar below.
- **Checklist:**
  - [ ] Confirm **RBAC permission set-diff (JSONB WITH ORDINALITY)** is idempotent / re-runnable (ON CONFLICT, NOT EXISTS anti-joins) and test double-application
  - [ ] Run against an ephemeral Postgres with representative fixtures — assert row-level outcomes, not just "it parsed"
  - [ ] For RLS: add a test proving a foreign-tenant actor is denied (not just that the policy exists)
  - [ ] Document the derivation/backfill assumptions and the rollback story
  - [ ] Locate or create the test that covers **RBAC permission set-diff (JSONB WITH ORDINALITY)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Generated FTS tsvector column

- **Location:** `libraries/artifacts/schema-packs/projects/postgres-transition/3003_...schema-pack.sql:2449` · **Layer:** sql
- **Strategy:** Bring **Generated FTS tsvector column** to the SQL hardening bar below.
- **Checklist:**
  - [ ] Confirm **Generated FTS tsvector column** is idempotent / re-runnable (ON CONFLICT, NOT EXISTS anti-joins) and test double-application
  - [ ] Run against an ephemeral Postgres with representative fixtures — assert row-level outcomes, not just "it parsed"
  - [ ] For RLS: add a test proving a foreign-tenant actor is denied (not just that the policy exists)
  - [ ] Document the derivation/backfill assumptions and the rollback story
  - [ ] Locate or create the test that covers **Generated FTS tsvector column**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### RLS multi-tenant scoping predicates

- **Location:** `services/chat/.../db/migration/shared/V121__add_rls_policy_baseline.sql` · **Layer:** sql
- **Strategy:** Bring **RLS multi-tenant scoping predicates** to the SQL hardening bar below.
- **Checklist:**
  - [ ] Confirm **RLS multi-tenant scoping predicates** is idempotent / re-runnable (ON CONFLICT, NOT EXISTS anti-joins) and test double-application
  - [ ] Run against an ephemeral Postgres with representative fixtures — assert row-level outcomes, not just "it parsed"
  - [ ] For RLS: add a test proving a foreign-tenant actor is denied (not just that the policy exists)
  - [ ] Document the derivation/backfill assumptions and the rollback story
  - [ ] Locate or create the test that covers **RLS multi-tenant scoping predicates**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

---
