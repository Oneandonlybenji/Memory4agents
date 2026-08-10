# Algorithm Hardening — search / filter

**Generated:** 2026-07-10 · **Category 4/19** · **11 algorithms · 77 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category search-filter`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Search/filter must behave correctly on empty input and scale to real data sizes. Watch normalization (case/diacritics/whitespace) and ensure filters compose predictably.

---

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

- **Location:** `apps/creative-app/src/app/routes-catalog-model.ts:41` · **Layer:** app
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
