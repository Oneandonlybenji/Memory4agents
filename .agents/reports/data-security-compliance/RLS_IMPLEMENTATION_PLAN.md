# RLS Tenant Isolation — Phased Implementation Plan

Companion to `RLS_TENANT_ISOLATION_DESIGN.md`. Goal: take tenant isolation from
**dormant groundwork** (today) to **enforcing at the database layer in production**, with
each phase gated by a verification that fails loudly before the next phase can start.

The governing safety property throughout: **nothing enforces until `DB_USER` is pointed at
the non-owner restricted role.** Every phase before that flip is reversible and behavior-
neutral, so the work can land incrementally on `main` without risk.

## Current state (done)
- **Layer 1** — `V121` RLS policies applied, dormant (owner bypasses RLS).
- **Layer 2 code** — `chat.gateway.security.{TenantContext, TenantContextHolder,
  TenantAwareDataSource}` + resolver wiring. Compiles clean. **Off by default**
  (`wa-aas.security.tenant-context.enabled=false`).
- **`V130__exempt_identity_tables_from_rls.sql`** — forward exemption for the 14 proven
  pre-tenant tables. In tree, not yet applied to a live DB.
- **Generator** — `bootstrapExemptTables` exclusion + frozen-V121 warning.
- **Audit + runbook** — in the design doc's RESOLUTION section.

## Sequencing
```
Phase 0 (land groundwork)
        │
Phase 1 (Testcontainers harness) ──────────────┐  <- the empirical gate; blocks cutover
        │                                       │
        ├── Phase 2 (restricted role DDL)       │
        ├── Phase 3 (V121 staleness reconcile)  │  (2,3,4 can run in parallel after 1)
        └── Phase 4 (perf validation)           │
                          │                      │
Phase 5 (staging cutover) ◄─────────────────────┘
        │
Phase 6 (production cutover)
        │
Phase 7 (hardening / drift prevention)
```

---

## Phase 0 — Land the groundwork
**Objective:** get the already-written, dormant code + exemption migration onto `main` and
applied to environments, with no behavior change.

Tasks:
- Review the 6-file change set (3 new `security/*.kt`, resolver edit, `V130` migration,
  generator edit). Confirm `wa-aas.security.tenant-context.enabled` defaults to `false`.
- Merge to `main`. On the next deploy, Flyway applies `V130` (disables RLS on the 14
  identity tables) — harmless while the app connects as owner.
- Confirm CI runs the backend test suite against a real Postgres (the 3 env-dependent
  failures seen locally — Airtable ×2, ChatIntegration catalog — must be green in CI or
  already quarantined; if not, that's a pre-existing CI gap to flag separately).

**Gate / exit:** `main` green in CI; `V130` applied to staging; auth/signup unaffected
(owner role, flag off). No measurable latency change.

---

## Phase 1 — Build the enforcement test harness  ← the critical gate
**Objective:** an automated test that proves isolation works AND that the exemption set is
correct, under the restricted role. This is the empirical check the static audit could not
provide; **no cutover proceeds without it.**

Tasks:
- Add the Testcontainers dependency (`org.testcontainers:postgresql` + JUnit5 integration)
  to `services/App-Shell/app-shell/build.gradle.kts` (or chat-gateway test scope). No repo
  precedent — establish the pattern.
- Write `RlsTenantIsolationTest.kt`:
  1. Spin Postgres; run Flyway as owner (applies V121 + V130).
  2. Create the restricted role; open a connection as it (set the 4 `wa_aas.*` GUCs via
     `set_config(..., false)` exactly as `TenantAwareDataSource` does).
  3. Seed orgs A and B. With GUCs = org A: assert only A's rows visible across a sample of
     tenant tables (`success_accounts`, a CRM table, a finance table); B invisible;
     INSERT/UPDATE/DELETE into B rejected.
  4. **No-GUC bootstrap assertion** (encodes the exemption set): with no GUC set, tenant
     business tables return 0 rows, BUT the full auth+signup path still works end-to-end —
     read a session, create a user+org+workspace+membership, issue a verification token,
     write a `platform_event_log` row. This is the test that catches under-exemption.
  5. Assert `platform_admin=true` GUC bypasses policies.
  6. **Over-exemption guard:** assert the *kept-under-RLS* tables (e.g.
     `organization_billing_invoices`) ARE still tenant-isolated under the restricted role.

**Gate / exit:** test green in CI under the restricted role. If step 4 fails, the exemption
set in `V130` + the generator is wrong — fix forward and re-run before proceeding.

---

## Phase 2 — Restricted role provisioning
**Objective:** the non-owner role that actually turns RLS on, created safely and dormantly.

Tasks:
- Write `V131__create_rls_restricted_role.sql` (owner-run, idempotent, privilege-tolerant —
  wrap `CREATE ROLE` in a `DO` block that catches `insufficient_privilege` and no-ops, so it
  can't break boot in environments where the Flyway user lacks `CREATEROLE`):
  - `CREATE ROLE wa_aas_app NOLOGIN` (inert until ops adds password + LOGIN at cutover).
  - `GRANT USAGE ON SCHEMA public`, `GRANT SELECT,INSERT,UPDATE,DELETE ON ALL TABLES`,
    `GRANT USAGE,SELECT ON ALL SEQUENCES`, plus matching `ALTER DEFAULT PRIVILEGES` so
    future tables/sequences are covered automatically.
  - Re-check the next free Flyway version at author time (the tree churns — V129/V130 were
    contested; `AppShellMigrationClasspathTest` fails the build on a duplicate).
- Ops runbook entry: set `wa_aas_app` password + `LOGIN` via secret management at cutover
  (never hardcode the password in the migration).

**Gate / exit:** migration applies cleanly in staging; role exists with grants; Flyway still
runs as owner (DDL/`ENABLE RLS` unaffected); app still connects as owner (no cutover yet).

---

## Phase 3 — Reconcile V121 staleness (full coverage)
**Objective:** close the gap where the schema grew past V121.

Context: regenerating the baseline now yields ~16 more tenant tables than V121 enables —
the schema added tenant tables since V121 was generated. After cutover those tables would
have DML granted to the restricted role but **no RLS policy** → no DB-level backstop.

Tasks:
- Diff `generate-rls-policy-baseline.mjs` output (which now correctly excludes the 14
  bootstrap tables) against the applied V121 to get the exact missing-table set.
- Write a forward migration `V13x__extend_rls_policy_baseline.sql` enabling RLS + policies
  on just those new tables (reuse the generator's policy SQL; do NOT rewrite V121).
- Add these to Phase 1's isolation assertions.

**Gate / exit:** every tenant-column table is either RLS-policied or on the documented
exemption list — no silent gaps. Verified by a coverage assertion in the test harness.

---

## Phase 4 — Performance validation
**Objective:** answer the design's open perf questions before enforcing.

Tasks:
- Enable `wa-aas.security.tenant-context.enabled=true` in staging (still on owner role —
  functionally a no-op, so this isolates pure overhead).
- Measure under realistic load: the per-checkout `set_config` round-trip and the
  reset-on-close round-trip, against pool churn (repos use short `connection.use{}`
  checkouts, so this can ~double round-trips for single-statement queries).
- If material: batch into one statement (already done — 4 GUCs in one `SELECT`), or add a
  fast-path that skips re-issuing when the context is unchanged for a reused connection.

**Gate / exit:** measured p50/p95 query-latency delta is within an agreed budget, or an
optimization is landed and re-measured.

---

## Phase 5 — Staging cutover
**Objective:** flip enforcement on in staging and validate the whole product.

Tasks:
- Ensure Phase 1 test is green, Phase 2 role exists, flag enabled (Phase 4).
- Ops: set `wa_aas_app` password + LOGIN; flip `DB_USER` → `wa_aas_app` in staging.
- Full smoke across every pre-tenant path AND tenant surface: signup, login, MFA, password
  reset, email verify, session refresh, plus CRM / creative / finance / customer-success
  reads+writes, and background jobs (which run with no request scope → empty GUCs → must
  still function on exempt/non-tenant tables).
- Watch for two failure signatures: `permission denied` (missing GRANT) and silent
  `0 rows` / empty lists (GUC not set where it should be).

**Gate / exit:** staging runs clean for an agreed soak period under the restricted role.
**Rollback = revert `DB_USER`** (and the enable flag) — no code/migration rollback.

---

## Phase 6 — Production cutover
**Objective:** enforce in prod with a fast rollback.

Tasks:
- Schedule off-peak. Confirm the restricted role + grants exist in prod (Phase 2 migration
  applied) and the flag is enabled.
- Flip `DB_USER` → `wa_aas_app` in prod.
- Monitor: error rate, query latency, auth success rate, audit-log write rate (the
  `platform_event_log` exemption matters here), for a defined window.

**Gate / exit:** steady-state metrics within tolerance. **Rollback = revert `DB_USER`.**

---

## Phase 7 — Hardening & drift prevention
**Objective:** make the isolation durable and the tooling foolproof.

Tasks:
- **`FORCE ROW LEVEL SECURITY`** on tenant tables so even a future owner-connected path is
  subject to RLS (defense for any code that still uses the owner role).
- **Generator hardening:** change `generate-rls-policy-baseline.mjs` to emit the *next free*
  forward migration version instead of overwriting frozen V121 — permanently closes the
  re-run-clobbers-V121 footgun (currently only a comment guards it).
- **CI drift guard:** fail the build if a new `CREATE TABLE` with a tenant column lands
  without either an RLS policy or an entry on `bootstrapExemptTables`.
- Revisit the two judgment-call exemptions (`platform_event_log`, `organization_invites`):
  confirm app-layer scoping is sufficient, or replace full `DISABLE` with a permissive
  bootstrap policy if DB-level isolation on them is wanted.

**Gate / exit:** drift guard live; generator can't clobber an applied migration; exemptions
reviewed.

---

## Ownership & verifiability notes
- Phases 0–3 are **locally buildable** (app-shell compiles via chat-gateway, ~16 min) and
  CI-testable. Phase 1's harness is the one that makes the rest trustworthy.
- Phases 4–6 require **staging/prod** with real load + Postgres roles — not a dev-box task.
- Keep `V130`, the generator's `bootstrapExemptTables`, and Phase 1's no-GUC assertions in
  lockstep: they are three encodings of the same exemption set.
