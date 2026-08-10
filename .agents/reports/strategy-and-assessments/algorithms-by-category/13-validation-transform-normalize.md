# Algorithm Hardening — validation / transform / normalize

**Generated:** 2026-07-10 · **Category 13/19** · **16 algorithms · 113 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category validation-transform-normalize`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Normalizers/validators are the trust boundary over untrusted data. They must be total (defined output for every input), idempotent where expected, and never silently coerce a bad value into a plausible-wrong one.

---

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
