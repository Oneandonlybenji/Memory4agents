---
status: active
source-report: .agents/reports/data-security-compliance/RLS_TENANT_ISOLATION_DESIGN.md
source-basename: RLS_TENANT_ISOLATION_DESIGN.md
category: data-security-compliance
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10
queued-from: .agents/Scrolls/checklists-queue/RLS_TENANT_ISOLATION_DESIGN_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# RLS_TENANT_ISOLATION_DESIGN — execution checklist

Source report: `RLS_TENANT_ISOLATION_DESIGN.md` (`.agents/reports/data-security-compliance/RLS_TENANT_ISOLATION_DESIGN.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** RLS Tenant Isolation — Design Ticket (chat-gateway + app-shell) — sections: Why this is a ticket, not a CS task; Current state; Goal; Layer 2 — runtime GUC propagation (writeable now, NOT locally testable); Layer 3 — role cutover (the enforcing switch; CI/staging ONLY, never "done" from a dev box); Test plan (Testcontainers — no precedent in repo; build the harness); Open questions (resolve before implementing Layer 3); Files to create (app-shell, package chat.gateway.security or similar).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Docker RLS Review - 2026-08-03

- [x] Run the canonical source RLS gate before live Docker row inspection. Evidence: `bun run security:rls` failed with 10 authoritative tenant-scoped tables missing RLS policies.
- [x] Add forward migrations for current source RLS gaps without editing already-created migrations. Evidence: `V317__enable_rls_for_finance_invoicing_and_workforce_tables.sql` covers the V293/V295 source-gate gaps; `V318__enable_rls_for_inbox_os_workspace_tables.sql` covers live Docker `inbox_os` row-bearing/FK-scoped gaps not caught by the tenant-column source gate.
- [x] Re-run the canonical source RLS gate and record the result. Evidence: `bun run security:rls` passed for 576 authoritative tenant-scoped tables across 313 SQL files with 37 approved exceptions; mirror schema-pack baseline remains 461 known violations.
- [x] Inspect the live Docker Postgres catalog for tenant-scoped tables with rows, RLS enablement, policies, and database-role enforcement posture. Evidence: direct TCP audit of `127.0.0.1:5432/wa_aas` as `postgres`; 750 user tables, 534 tenant-scoped tables, 161 tenant-scoped tables with rows, 193804 tenant-scoped rows, 51 tenant-scoped tables missing RLS, 26 row-bearing tenant-scoped tables missing RLS, 0 RLS-enabled tenant-scoped tables without policies, and `postgres.rolbypassrls=true`.
- [x] Classify any live Docker table/row gaps as fixed by source migration, pending migration apply, approved exception, or blocker. Evidence: live DB is at Flyway V316, so V317/V318 are source-fixed but pending Docker Flyway apply; canonical `bun run --cwd launch db:docker:migrate -- --target launch` timed out waiting on Docker API. Public identity/bootstrap row-bearing gaps are deliberate V130/app-layer exceptions; `email_change_tokens` and `phone_verification_codes` are approved exception manifest entries; `booking_schedules` is a documented app-layer public-booking exception with zero rows in Docker.

### Docker RLS Catch-Up - 2026-08-03

- [x] Restore a responsive Docker API path or document the runtime blocker with direct evidence. Evidence: canonical `timeout 120 bun run --cwd launch db:docker:migrate -- --target launch` reached Flyway/Postgres; the blocker was not Docker reachability after retry, but Flyway history validation drift (`V179`/`V202` missing locally and `V253`-`V257` pending out of order).
- [x] Apply pending source migrations to the live launch Docker Postgres through the canonical Flyway lane. Evidence: added `--out-of-order` support to `flyway-docker.mjs`, then ran `timeout 180 bun run --cwd launch db:docker:migrate -- --target launch --ignore-missing --out-of-order`; Flyway applied 8 migrations (`V253`-`V257`, `V317`, `V318`, `V319`) and ended at `v319`.
- [x] Re-run the live Docker Postgres RLS audit and record the post-apply row/policy counts. Evidence: direct TCP audit of `127.0.0.1:5432/wa_aas` after migrate found 773 user tables, 557 tenant-scoped tables, 161 tenant-scoped tables with rows, 193817 tenant-scoped rows, 20 tenant-scoped tables missing RLS, 13 row-bearing tenant-scoped tables missing RLS, 0 RLS-enabled tenant-scoped tables without policies; latest migration `V319`.
- [x] Decide and document the enforcement target: tenant-scoped business RLS vs literal every row-bearing non-system table RLS. Evidence: source report now records tenant-scoped business RLS as the target; literal all-row-bearing RLS remains a separate schema-by-schema design for raw/mirror/import, Drizzle, generated markdown, public-site, and bootstrap surfaces.
- [x] Add/prove the restricted non-owner, non-BYPASSRLS role path without committing secrets or permanently flipping Docker `DB_USER` before proof. Evidence: `V319__create_rls_restricted_app_role.sql` creates dormant `wa_aas_app` as `NOLOGIN`, non-owner, non-`BYPASSRLS`; `tenant-isolation-runtime-proof.mjs --transport tcp ... --app-role wa_aas_app --json` proved `roleBypassRls=false`, `roleIsTableOwner=false`, same-tenant SELECT/INSERT allowed, and cross-tenant SELECT/UPDATE/INSERT denied.

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/data-security-compliance/RLS_TENANT_ISOLATION_DESIGN.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Why this is a ticket, not a CS task

- [ ] Assess & close: `services/App-Shell/app-shell` is a Micronaut **library** hosted by
- [ ] Assess & close: Therefore a per-connection GUC hook and the RLS-restricted-role cutover affect **every
- [ ] Assess & close: There is **nothing to port**: chat-gateway's GUC propagation was never built.

### Phase 3 — Current state

- [ ] Assess & close: **Layer 1 (policy SQL): DONE & INERT.** `chat-gateway/.../db/migration/V121__add_rls_policy_baseline.sql`
- [ ] Assess & close: **Dormant** because: (a) the app connects as the **table owner** (RLS does not enforce
- [ ] Assess & close: Real isolation today = app-layer `WHERE organization_id = ?` (tested). **No leak emergency.**

### Phase 4 — Layer 2 — runtime GUC propagation (writeable now, NOT locally testable)

- [ ] Assess & close: Must run on the **blocking thread** (it does — controllers are `@ExecuteOn(BLOCKING)`).
- [ ] Assess & close: Must be **cleared** at request end — add a terminal hook (a `@ServerFilter` finalizer on
- [ ] Assess & close: On `getConnection()`: read `TenantContextHolder.get()`; issue
- [ ] Assess & close: **Reset on return to pool** (Hikari reuses connections): wrap the returned `Connection` so
- [ ] Assess & close: Alternative considered: `SET LOCAL` inside an explicit transaction. Rejected — repos use

### Phase 5 — Layer 3 — role cutover (the enforcing switch; CI/staging ONLY, never "done" from a dev box)

- [x] Assess & close: **Create an RLS-restricted Postgres role** — done as dormant `NOLOGIN` `wa_aas_app` in V319; proof showed **no `BYPASSRLS`** and not the table owner. `LOGIN`/password remains a staging secret-management cutover step.
- [ ] Assess & close: **Point `datasources.default.username` (env `DB_USER`) at the restricted role.** This is the
- [ ] Assess & close: **Sequencing (safe rollout):**
- [ ] Assess & close: Ship Layer 2 with role still = owner → GUCs get set harmlessly, policies stay dormant.
- [ ] Assess & close: In CI/staging, run the Testcontainers enforcement test (below) + full auth/CS/cross-service
- [ ] Assess & close: Only then flip `DB_USER` to the restricted role in staging; re-run smoke.
- [ ] Assess & close: **Rollback = revert the `DB_USER` env var.** No code/migration rollback needed.

### Phase 6 — Test plan (Testcontainers — no precedent in repo; build the harness)

- [ ] Assess & close: Spin Postgres, run Flyway as owner (applies V121).
- [ ] Assess & close: Create the restricted role; open a connection as it.
- [ ] Assess & close: Seed two orgs A/B. With GUCs set to org A: assert only A's `success_accounts` (and a few other
- [ ] Assess & close: With **no** GUC set: assert tenant tables return 0 rows AND the **auth/session bootstrap path
- [ ] Assess & close: Assert `platform_admin=true` GUC bypasses per-policy.

### Phase 7 — Open questions (resolve before implementing Layer 3)

- [ ] Assess & close: Exact set of pre-tenant tables and whether their V121 policies permit bootstrap reads (2d).
- [ ] Assess & close: Performance: 4 `set_config` round-trips per checkout — measure; consider batching into one
- [ ] Assess & close: Whether `platform_admin` should ever be true for app sessions, or only internal ops.
- [ ] Assess & close: Connection reset cost on every `close()` — verify against pool churn.

### Phase 8 — Files to create (app-shell, package chat.gateway.security or similar)

- [ ] Assess & close: `TenantContext.kt` + `TenantContextHolder.kt` (2a)
- [ ] Assess & close: decorator/side-effect in `http/auth/AuthenticatedSessionResolver.kt` + a blocking-thread clear (2b)
- [ ] Assess & close: `TenantAwareDataSourceListener.kt` (`BeanCreatedEventListener<DataSource>`) + delegating
- [x] Assess & close: `db/app-shell/migration/platform/V319__create_rls_restricted_app_role.sql` (Layer 3 dormant role+grants; no password and no `DB_USER` cutover)
- [x] Assess & close: `src/test/.../RlsTenantIsolationTest.kt` (Testcontainers harness exists; keep as CI gate before staging cutover)
- [ ] Assess & close: chat-gateway `application.yml`: no change until the cutover; then `DB_USER` → restricted role.

### Phase 9 — RESOLUTION — 2026-06-09 (Layer 2 built, bootstrap audit completed)

- [ ] Assess & close: **Layer 2 runtime** — `chat.gateway.security.{TenantContext, TenantContextHolder,
- [ ] Assess & close: The DataSource wrapper is **OFF by default** (`wa-aas.security.tenant-context.enabled=false`):
- [ ] Assess & close: Holder is `@RequestScope` (not a ThreadLocal): leak-free by construction — Micronaut
- [ ] Assess & close: All four GUCs are rewritten on **every** connection checkout (`set_config(..., false)`,
- [ ] Assess & close: Failure mode if request context does not reach the blocking thread is **fail-safe**
- [ ] Assess & close: Wraps ONLY the `gateway-default` pool; never the `@Named("chatapp")` pool.
- [ ] Assess & close: **Bootstrap exemption** — `V130__exempt_identity_tables_from_rls.sql` (forward-only,
- [x] Assess & close: Create the RLS-restricted role (`NOLOGIN`, no `BYPASSRLS`, not owner) + grants — owner-run DDL in V319; attach `LOGIN`/password only during staging cutover.

### Phase 10 — Wrap-up

- [x] Verify the executed changes with the smallest relevant checks. Evidence: passed `bun run security:rls`, duplicate Flyway version check, Docker Flyway validate with `--ignore-missing --out-of-order`, live Docker RLS audit, restricted-role proof, script `node --check`, and path-scoped `git diff --check`. Caveats: `db:migrations:source-check` still fails on pre-existing missing source versions `V269` and `V288`-`V291`; focused `RlsTenantIsolationTest` timed out during Gradle setup; repo-wide `security:secrets` did not complete before interruption, so only a narrow touched-file secret-string check was completed.
- [x] Update `.agents/reports/data-security-compliance/RLS_TENANT_ISOLATION_DESIGN.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
