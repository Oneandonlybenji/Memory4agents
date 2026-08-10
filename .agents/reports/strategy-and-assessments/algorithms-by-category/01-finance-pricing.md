# Algorithm Hardening — finance / pricing

**Generated:** 2026-07-10 · **Category 1/19** · **15 algorithms · 120 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category finance-pricing`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Money math must be exact, deterministic, and reconciled with the backing ledger. All amounts stay in integer minor units (cents); rounding mode is explicit; no floating-point currency. These rows are the highest-blast-radius: a wrong rounding mode or sign is a real financial defect.

---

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
