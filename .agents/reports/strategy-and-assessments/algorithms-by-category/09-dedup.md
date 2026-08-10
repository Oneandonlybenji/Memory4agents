# Algorithm Hardening — dedup

**Generated:** 2026-07-10 · **Category 9/19** · **6 algorithms · 36 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category dedup`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Dedup correctness hinges on the key: too broad drops distinct items, too narrow lets dupes through. Pin the key definition and test collision + recency-wins behavior.

---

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
