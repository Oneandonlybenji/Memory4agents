# Algorithm Hardening — SQL

**Generated:** 2026-07-10 · **Category 19/19** · **4 algorithms · 28 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category sql`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Data-mutating SQL must be idempotent (safe to re-run — ON CONFLICT / anti-join guards) and tested against a real Postgres, not just parsed. RLS predicates must be proven to deny cross-tenant reads.

---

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
