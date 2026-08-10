# Algorithm Hardening — boundary / glob / link-integrity enforcement

**Generated:** 2026-07-10 · **Category 15/19** · **8 algorithms · 60 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category boundary-glob-link-integrity-enforcement`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** These guards gate CI, so a false negative silently lets violations through. The glob→regex compiler is the risk center: anchor it and test the `*` vs `**` semantics. Multiple impls must agree.

---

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
