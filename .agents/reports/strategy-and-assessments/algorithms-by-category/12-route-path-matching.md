# Algorithm Hardening — route / path matching

**Generated:** 2026-07-10 · **Category 12/19** · **5 algorithms · 35 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category route-path-matching`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Rankers must be deterministic and stable: equal scores need a defined tiebreak, and weights need to be documented and tunable in one place. Guard against ties producing nondeterministic order across runs.

---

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
