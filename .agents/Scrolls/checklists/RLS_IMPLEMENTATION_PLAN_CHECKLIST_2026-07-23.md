---
status: active
source-report: .agents/reports/data-security-compliance/RLS_IMPLEMENTATION_PLAN.md
source-basename: RLS_IMPLEMENTATION_PLAN.md
category: data-security-compliance
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11,12
queued-from: .agents/Scrolls/checklists-queue/RLS_IMPLEMENTATION_PLAN_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# RLS_IMPLEMENTATION_PLAN — execution checklist

Source report: `RLS_IMPLEMENTATION_PLAN.md` (`.agents/reports/data-security-compliance/RLS_IMPLEMENTATION_PLAN.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** RLS Tenant Isolation — Phased Implementation Plan — sections: Current state (done); Sequencing; Phase 0 — Land the groundwork; Phase 1 — Build the enforcement test harness  ← the critical gate; Phase 2 — Restricted role provisioning; Phase 3 — Reconcile V121 staleness (full coverage); Phase 4 — Performance validation; Phase 5 — Staging cutover.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/data-security-compliance/RLS_IMPLEMENTATION_PLAN.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Current state (done)

- [ ] Assess & close: **Layer 1** — `V121` RLS policies applied, dormant (owner bypasses RLS).
- [ ] Assess & close: **Layer 2 code** — `chat.gateway.security.{TenantContext, TenantContextHolder,
- [ ] Assess & close: **`V130__exempt_identity_tables_from_rls.sql`** — forward exemption for the 14 proven
- [ ] Assess & close: **Generator** — `bootstrapExemptTables` exclusion + frozen-V121 warning.
- [ ] Assess & close: **Audit + runbook** — in the design doc's RESOLUTION section.

### Phase 3 — Phase 0 — Land the groundwork

- [ ] Assess & close: Review the 6-file change set (3 new `security/*.kt`, resolver edit, `V130` migration,
- [ ] Assess & close: Merge to `main`. On the next deploy, Flyway applies `V130` (disables RLS on the 14
- [ ] Assess & close: Confirm CI runs the backend test suite against a real Postgres (the 3 env-dependent

### Phase 4 — Phase 1 — Build the enforcement test harness  ← the critical gate

- [ ] Assess & close: Add the Testcontainers dependency (`org.testcontainers:postgresql` + JUnit5 integration)
- [ ] Assess & close: Write `RlsTenantIsolationTest.kt`:
- [ ] Assess & close: Spin Postgres; run Flyway as owner (applies V121 + V130).
- [ ] Assess & close: Create the restricted role; open a connection as it (set the 4 `wa_aas.*` GUCs via
- [ ] Assess & close: Seed orgs A and B. With GUCs = org A: assert only A's rows visible across a sample of
- [ ] Assess & close: **No-GUC bootstrap assertion** (encodes the exemption set): with no GUC set, tenant
- [ ] Assess & close: Assert `platform_admin=true` GUC bypasses policies.
- [ ] Assess & close: **Over-exemption guard:** assert the *kept-under-RLS* tables (e.g.

### Phase 5 — Phase 2 — Restricted role provisioning

- [ ] Assess & close: Write `V131__create_rls_restricted_role.sql` (owner-run, idempotent, privilege-tolerant —
- [ ] Assess & close: `CREATE ROLE wa_aas_app NOLOGIN` (inert until ops adds password + LOGIN at cutover).
- [ ] Assess & close: `GRANT USAGE ON SCHEMA public`, `GRANT SELECT,INSERT,UPDATE,DELETE ON ALL TABLES`,
- [ ] Assess & close: Re-check the next free Flyway version at author time (the tree churns — V129/V130 were
- [ ] Assess & close: Ops runbook entry: set `wa_aas_app` password + `LOGIN` via secret management at cutover

### Phase 6 — Phase 3 — Reconcile V121 staleness (full coverage)

- [ ] Assess & close: Diff `generate-rls-policy-baseline.mjs` output (which now correctly excludes the 14
- [ ] Assess & close: Write a forward migration `V13x__extend_rls_policy_baseline.sql` enabling RLS + policies
- [ ] Assess & close: Add these to Phase 1's isolation assertions.

### Phase 7 — Phase 4 — Performance validation

- [ ] Assess & close: Enable `wa-aas.security.tenant-context.enabled=true` in staging (still on owner role —
- [ ] Assess & close: Measure under realistic load: the per-checkout `set_config` round-trip and the
- [ ] Assess & close: If material: batch into one statement (already done — 4 GUCs in one `SELECT`), or add a

### Phase 8 — Phase 5 — Staging cutover

- [ ] Assess & close: Ensure Phase 1 test is green, Phase 2 role exists, flag enabled (Phase 4).
- [ ] Assess & close: Ops: set `wa_aas_app` password + LOGIN; flip `DB_USER` → `wa_aas_app` in staging.
- [ ] Assess & close: Full smoke across every pre-tenant path AND tenant surface: signup, login, MFA, password
- [ ] Assess & close: Watch for two failure signatures: `permission denied` (missing GRANT) and silent

### Phase 9 — Phase 6 — Production cutover

- [ ] Assess & close: Schedule off-peak. Confirm the restricted role + grants exist in prod (Phase 2 migration
- [ ] Assess & close: Flip `DB_USER` → `wa_aas_app` in prod.
- [ ] Assess & close: Monitor: error rate, query latency, auth success rate, audit-log write rate (the

### Phase 10 — Phase 7 — Hardening & drift prevention

- [ ] Assess & close: **`FORCE ROW LEVEL SECURITY`** on tenant tables so even a future owner-connected path is
- [ ] Assess & close: **Generator hardening:** change `generate-rls-policy-baseline.mjs` to emit the *next free*
- [ ] Assess & close: **CI drift guard:** fail the build if a new `CREATE TABLE` with a tenant column lands
- [ ] Assess & close: Revisit the two judgment-call exemptions (`platform_event_log`, `organization_invites`):

### Phase 11 — Ownership & verifiability notes

- [ ] Assess & close: Phases 0–3 are **locally buildable** (app-shell compiles via chat-gateway, ~16 min) and
- [ ] Assess & close: Phases 4–6 require **staging/prod** with real load + Postgres roles — not a dev-box task.
- [ ] Assess & close: Keep `V130`, the generator's `bootstrapExemptTables`, and Phase 1's no-GUC assertions in

### Phase 12 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/data-security-compliance/RLS_IMPLEMENTATION_PLAN.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
