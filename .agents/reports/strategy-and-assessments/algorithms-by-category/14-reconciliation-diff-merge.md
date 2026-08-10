# Algorithm Hardening — reconciliation / diff / merge

**Generated:** 2026-07-10 · **Category 14/19** · **12 algorithms · 72 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category reconciliation-diff-merge`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Diff/merge must be correct on the three-way cases (added/removed/changed) and deterministic on conflicts. Define the conflict-resolution rule and test it; guard against losing data on merge.

---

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
