# RLS Tenant Isolation — Design Ticket (chat-gateway + app-shell)

Status: **POLICY + ROLE MIGRATIONS IMPLEMENTED; DB_USER CUTOVER NOT DONE** — CI/staging-gated. Author: 2026-06-08.
Scope: **system-wide** backend security, NOT customer-success-specific.
Trigger: surfaced during the Customer Success prod-readiness audit (see
`CUSTOMER_SUCCESS_PROD_READINESS.md`), but the work belongs to the shared
chat-gateway/app-shell runtime.

## Why this is a ticket, not a CS task
- `services/App-Shell/app-shell` is a Micronaut **library** hosted by
  `services/chat/chat-gateway`. They share **one `default` Hikari DataSource**, the
  `chat.gateway.*` package, and a **single interleaved Flyway history** (next free `V129`).
- Therefore a per-connection GUC hook and the RLS-restricted-role cutover affect **every
  backend query in both services** — including auth/session/login/bootstrap queries that run
  **before any tenant exists**. This cannot be scoped to one app.
- There is **nothing to port**: chat-gateway's GUC propagation was never built.

## Current state
- **Layer 1 (policy SQL): DONE & INERT.** `chat-gateway/.../db/migration/V121__add_rls_policy_baseline.sql`
  already `ENABLE ROW LEVEL SECURITY` + SELECT/INSERT/UPDATE/DELETE policies for **278 tables**,
  including all 7 `success_*` tables. Policies read GUCs
  `wa_aas.current_user_id|current_organization_id|current_workspace_id|platform_admin`
  via `wa_aas_security.*` `current_setting()` helpers.
- **Dormant in runtime** because the app still connects as the **table owner** (RLS does not
  enforce against owner / BYPASSRLS), and the tenant-context DataSource wrapper remains
  disabled unless `wa-aas.security.tenant-context.enabled=true` is set.
- Real isolation today = app-layer `WHERE organization_id = ?` (tested). **No leak emergency.**
  RLS here is defense-in-depth: a DB backstop if a future query forgets the predicate.

### Docker row audit - 2026-08-03

Source policy coverage was refreshed after a live Docker catalog audit:

- `V317__enable_rls_for_finance_invoicing_and_workforce_tables.sql` adds forward-only RLS
  for `finance_customer_invoices`, `finance_vendor_bills`, and the 8 `workforce_*` tables
  that failed the canonical source gate.
- `V318__enable_rls_for_inbox_os_workspace_tables.sql` adds forward-only RLS for the
  older `inbox_os` tables not covered by V149, including row-bearing FK-scoped tables
  (`contact_identities`, `organizations`, `users`) and direct workspace tables
  (`workspaces`, `workspace_memberships`, `contacts`, `inboxes`, `chat_directory_*`).
- `V319__create_rls_restricted_app_role.sql` creates dormant `wa_aas_app` as a
  non-owner, non-`BYPASSRLS`, `NOLOGIN` role and grants application DML/sequence
  privileges without committing a password or changing Docker `DB_USER`.
- Verification: `bun run security:rls` passed for 576 authoritative tenant-scoped tables
  across 313 SQL files with 37 approved exceptions. Mirror schema-pack debt remains
  baselined, not fixed here: 461 known mirror violations.

Live Docker state is now caught up to source:

- Direct TCP audit target: `127.0.0.1:5432`, database `wa_aas`, user `postgres`.
- Role posture: `postgres.rolbypassrls=true`, so this dev database does not prove
  restricted-role enforcement even when table policies exist.
- Initial canonical Docker apply reached Flyway but failed validation because the live
  volume had pre-existing applied-but-missing migrations `V179`/`V202` and out-of-order
  pending migrations `V253`-`V257`.
- `flyway-docker.mjs` now exposes Flyway's `-outOfOrder=true` switch. Successful apply:
  `timeout 180 bun run --cwd launch db:docker:migrate -- --target launch --ignore-missing --out-of-order`.
  Flyway applied 8 migrations (`V253`-`V257`, `V317`, `V318`, `V319`) and ended at
  version `v319`.
- Follow-up validate: `timeout 120 bun run --cwd launch db:flyway:validate -- --target launch --ignore-missing --out-of-order`
  passed, validating 312 migrations.
- Post-apply Flyway state: latest applied migration is V319
  (`create rls restricted app role`, installed 2026-08-03 15:21:11.271611).
- Post-apply catalog totals: 773 user tables, 557 tenant-scoped tables, 161
  tenant-scoped tables with rows, 193817 tenant-scoped rows, 20 tenant-scoped
  tables missing RLS, 13 row-bearing tenant-scoped tables missing RLS, 0
  RLS-enabled tenant-scoped tables without policies.
- Literal row-bearing no-RLS count across all non-system schemas after catch-up: 142 tables. Most are
  raw/mirror/import, Drizzle journal, generated markdown, operational, public-site, or
  bootstrap identity tables and do not all have direct tenant columns.

This catch-up uses **tenant-scoped business RLS** as the enforcement target. It does
not mean every row-bearing non-system relation has RLS. A literal every-row table
policy would need a separate schema-by-schema design for raw Airtable/mirror/import
schemas, Drizzle history, generated markdown storage, public-site surfaces, and
pre-auth bootstrap tables.

Live Docker row-bearing tenant-scoped gaps after catch-up are classified as:

- **Deliberate V130 bootstrap/app-layer exceptions:** row-bearing public identity and
  tenant-structure tables such as `sessions`, `profile`, `organizations`,
  `workspaces`, `organization_memberships`, `workspace_memberships`,
  `email_verification_tokens`, `password_reset_tokens`, `user_preferences`,
  `user_mfa_settings`, and `platform_event_log`.
- **Approved exception manifest:** `email_change_tokens`, `phone_verification_codes`,
  and zero-row inherited-scope finance exceptions
  (`finance_accounting_adjustment_events`, `finance_bank_reconciliation_exceptions`,
  `finance_close_tasks`).
- **Documented app-layer exception:** `booking_schedules` is zero-row in Docker and
  V272 explicitly keeps public-booking reads tenant-scoped by application logic, not
  org/workspace RLS.

Restricted-role live proof, without changing `DB_USER`:

- Command: `timeout 60 bun apps/app-shell-app/platform-ops/scripts/db/tenant-isolation-runtime-proof.mjs --transport tcp --host 127.0.0.1 --port 5432 --db-name wa_aas --db-user postgres --db-password <local dev password> --app-role wa_aas_app --json`.
- Result: `role=wa_aas_app`, `roleBypassRls=false`, `roleIsTableOwner=false`,
  same-tenant SELECT/INSERT allowed, cross-tenant SELECT/UPDATE/INSERT denied, and
  fixture rows rolled back/removed.

Final verification notes for the catch-up pass:

- Passed: `bun run security:rls`; `bun apps/app-shell-app/platform-ops/scripts/db/check-flyway-duplicate-versions.mjs --json`;
  `timeout 120 bun run --cwd launch db:flyway:validate -- --target launch --ignore-missing --out-of-order`;
  `node --check` for `flyway-docker.mjs`, `postgres-wire-client.mjs`, and
  `tenant-isolation-runtime-proof.mjs`; path-scoped `git diff --check`.
- Failed from pre-existing source-history gaps: `bun run --cwd launch db:migrations:source-check`
  still reports missing Flyway source versions `V269` and `V288`-`V291` after V319.
- Timed out before a test result: `timeout 300 ./gradlew --no-daemon --console=plain test --tests chat.gateway.security.RlsTenantIsolationTest`
  was still in Gradle setup when killed at 300 seconds.
- Not completed: repo-wide `bun run security:secrets` did not finish in the dirty worktree and
  was interrupted; a narrow touched-file search found no local dev password literal or
  hardcoded default password string in this task's files.

## Goal
Activate the dormant policies as a DB-level backstop, without breaking auth/bootstrap or any
existing query, validated in a real build before the enforcing cutover merges.

---

## Layer 2 — runtime GUC propagation (writeable now, NOT locally testable)

Execution model is fully blocking JDBC (`@ExecuteOn(BLOCKING)`, no reactive/suspend), so a
ThreadLocal set on the request's blocking thread is safe for the duration of that thread's work.

**2a. Tenant context holder**
```
data class TenantContext(
    val userId: UUID?, val organizationId: UUID?,
    val workspaceId: UUID?, val platformAdmin: Boolean,
)
object TenantContextHolder {            // ThreadLocal<TenantContext?>
    fun set(ctx: TenantContext); fun get(): TenantContext?; fun clear()
}
```

**2b. Population — centralize at session resolution (DRY over ~35 controllers).**
Controllers call `authenticatedSessionProvider.requireSession(token)` on the blocking thread
(`http/auth/AuthenticatedSessionResolver.kt`). Have the resolver (or a decorator over it) call
`TenantContextHolder.set(...)` from the resolved `AuthenticatedSession` as a side effect.
- Must run on the **blocking thread** (it does — controllers are `@ExecuteOn(BLOCKING)`).
- Must be **cleared** at request end — add a terminal hook (a `@ServerFilter` finalizer on
  `/backend/**`, or clear in a `finally` around dispatch) so a pooled thread never leaks tenant
  into the next request. Confirm the filter's clear runs on the same thread as the set (the
  existing `RequestContextFilter` runs on the event loop — do the **clear** on the blocking
  thread, e.g. an `@Around` interceptor or a per-request close callback, not the inbound filter).

**2c. Connection-checkout hook — `BeanCreatedEventListener<DataSource>` (zero repo edits).**
Wrap ONLY the primary/unqualified pool in a delegating `DataSource`. **Do not wrap
`@Named("chatapp")`** (the default-disabled Airtable pool).
- On `getConnection()`: read `TenantContextHolder.get()`; issue
  `SELECT set_config('wa_aas.current_organization_id', ?, false)` (+ user, workspace, platform_admin).
- **Reset on return to pool** (Hikari reuses connections): wrap the returned `Connection` so
  `close()` runs `RESET wa_aas.current_organization_id` (×4, or `set_config(..., '', false)`)
  **before** delegating `close()`. Missing this = tenant bleed across pooled requests. ⚠️ critical.
- Alternative considered: `SET LOCAL` inside an explicit transaction. Rejected — repos use
  `connection.use{}` with autocommit-per-statement, so there's no surrounding tx for `LOCAL` to
  bind to. Use `set_config(..., is_local=false)` + explicit RESET on close.

**2d. No-tenant path (THE critical risk).** Auth/session/login/bootstrap queries run before a
tenant exists (`organizationId`/`workspaceId` are nullable; `SessionLookupRepository` hits the DB
to validate the token itself). The hook MUST tolerate a null/absent context: set GUCs to `''`
(not a fake UUID). RLS policies treat empty/missing GUC as "no tenant" → tenant-table reads
return 0 rows. **This means any table the bootstrap path reads under the restricted role must
either (i) have no RLS, or (ii) have a policy that permits the pre-tenant read** (e.g. session
lookup keyed by token/user-id). Enumerate every table touched before `requireSession` succeeds
(sessions, users, throttle buckets, login/registration) and confirm V121's generated policies
don't lock them out. This audit is mandatory before Layer 3.

---

## Layer 3 — role cutover (the enforcing switch; CI/staging ONLY, never "done" from a dev box)

1. **Create an RLS-restricted Postgres role** — done as dormant `NOLOGIN`
   `wa_aas_app` in V319, with **no `BYPASSRLS`** and not the table owner.
   Deployments should attach `LOGIN`/password only when CI or staging is ready for the
   cutover. Flyway migrations continue to run as the **owner** (so DDL/`ENABLE RLS` is unaffected).
2. **Point `datasources.default.username` (env `DB_USER`) at the restricted role.** This is the
   single switch that turns enforcement on for **all 278 tables at once**, across both services.
3. **Sequencing (safe rollout):**
   - Ship Layer 2 with role still = owner → GUCs get set harmlessly, policies stay dormant.
   - In CI/staging, run the Testcontainers enforcement test (below) + full auth/CS/cross-service
     smoke under the restricted role.
   - Only then flip `DB_USER` to the restricted role in staging; re-run smoke.
   - **Rollback = revert the `DB_USER` env var.** No code/migration rollback needed.

---

## Test plan (Testcontainers — no precedent in repo; build the harness)
1. Spin Postgres, run Flyway as owner (applies V121).
2. Create the restricted role; open a connection as it.
3. Seed two orgs A/B. With GUCs set to org A: assert only A's `success_accounts` (and a few other
   tenant tables) are visible; B invisible. INSERT/UPDATE/DELETE into B is rejected.
4. With **no** GUC set: assert tenant tables return 0 rows AND the **auth/session bootstrap path
   still works** (the no-tenant audit from 2d, encoded as a test).
5. Assert `platform_admin=true` GUC bypasses per-policy.

## Open questions (resolve before implementing Layer 3)
- Exact set of pre-tenant tables and whether their V121 policies permit bootstrap reads (2d).
- Performance: 4 `set_config` round-trips per checkout — measure; consider batching into one
  `SELECT set_config(...), set_config(...), ...` statement.
- Whether `platform_admin` should ever be true for app sessions, or only internal ops.
- Connection reset cost on every `close()` — verify against pool churn.

## Files to create (app-shell, package `chat.gateway.security` or similar)
- `TenantContext.kt` + `TenantContextHolder.kt` (2a)
- decorator/side-effect in `http/auth/AuthenticatedSessionResolver.kt` + a blocking-thread clear (2b)
- `TenantAwareDataSourceListener.kt` (`BeanCreatedEventListener<DataSource>`) + delegating
  `DataSource`/`Connection` (2c)
- `db/app-shell/migration/platform/V319__create_rls_restricted_app_role.sql` (Layer 3 dormant role+grants; no password and no `DB_USER` cutover)
- `src/test/.../RlsTenantIsolationTest.kt` (Testcontainers harness)
- chat-gateway `application.yml`: no change until the cutover; then `DB_USER` → restricted role.

---

## RESOLUTION — 2026-06-09 (Layer 2 built, bootstrap audit completed)

Status now: **Layer 2 shipped (dormant) + pre-tenant audit resolved. Layer 3 still NOT activated.**
`DB_USER` remains the table owner, so RLS stays inert and behavior is unchanged. This is
groundwork + the safety gate the design called mandatory — it is **not** "RLS activated".

### The pre-tenant bootstrap audit (resolves §2d, the critical risk)
Traced every request path that runs before a tenant GUC can be set — signup
(`RegistrationService.register` → `ensureDefaultAccess`, invite claim, session create),
login (`AuthController`, MFA), password reset, email verification, and the per-request
session validation (`SessionAuthService.validateSessionToken` → `SessionLookupRepository`,
`UserPreferencesRepository`, `AccessControlService.resolveAccessContext`, `AuthAuditService`
→ `platform_event_log`). Cross-referenced the tables each touches against the 278 RLS tables
in V121.

**Confirmed: cutover as originally specified would brick auth AND signup.** `sessions`
SELECT policy is `USING (is_platform_admin() OR user_id = current_user_id())`; the token is
looked up *before* any GUC is set, so under the restricted role it returns 0 rows → no session
ever validates. Symmetrically, signup INSERTs `organizations`/`workspaces`/memberships whose
`WITH CHECK (... created_by_user_id = current_user_id())` rejects under empty GUCs → signup
impossible. `platform_event_log` INSERTs from pre-auth login/session events would also be
rejected → security audit logging breaks.

**Exemption set — 14 tables (proven pre-tenant; removed from tenant RLS):**
`sessions`, `profile`, `organizations`, `workspaces`, `organization_memberships`,
`workspace_memberships`, `organization_invites`, `login_challenges`, `password_reset_tokens`,
`email_verification_tokens`, `user_preferences`, `user_mfa_settings`, `user_mfa_recovery_codes`,
`platform_event_log`. Their isolation stays enforced at the application layer (token/user-id
scoped lookups). Trade-off: these identity/structure/audit tables lose the DB-level backstop;
they are not tenant business data.

**Explicitly KEPT under RLS (post-auth only, do not exempt):**
`organization_admin_settings`, `organization_billing_invoices`, `organization_billing_settings`,
`profile_onboarding_activity_log`, and all business-data tables (`success_*`, crm, creative,
finance, …). Over-exempting these would silently weaken isolation on financial/tenant data.

### What shipped this session (all dormant while `DB_USER` = owner)
1. **Layer 2 runtime** — `chat.gateway.security.{TenantContext, TenantContextHolder,
   TenantAwareDataSource}` + `AuthenticatedSessionResolver` now publishes the resolved identity.
   - The DataSource wrapper is **OFF by default** (`wa-aas.security.tenant-context.enabled=false`):
     the bean is not created, so there are zero added round-trips / proxy cost on deploy. The
     resolver still populates the (cheap) `@RequestScope` holder. Enabling the flag is a staging
     step (below), to measure the per-checkout `set_config` + reset-on-close cost — the design's
     open perf questions — before the enforcing cutover.
   - Holder is `@RequestScope` (not a ThreadLocal): leak-free by construction — Micronaut
     disposes it at request end, so no cross-request bleed on pooled worker threads.
   - All four GUCs are rewritten on **every** connection checkout (`set_config(..., false)`,
     one round-trip) + reset-on-close. A pooled connection can never carry a stale tenant.
   - Failure mode if request context does not reach the blocking thread is **fail-safe**
     (empty GUCs → 0 rows), never a leak.
   - Wraps ONLY the `gateway-default` pool; never the `@Named("chatapp")` pool.
2. **Bootstrap exemption** — `V130__exempt_identity_tables_from_rls.sql` (forward-only,
   idempotent; `DISABLE ROW LEVEL SECURITY` + drop generated policies on the 14 tables) and a
   `bootstrapExemptTables` exclusion in `generate-rls-policy-baseline.mjs` so regen never
   re-enables them. (Verified locally: regen drops exactly those 14, V121 left frozen.)
3. **Dormant restricted role** — `V319__create_rls_restricted_app_role.sql` creates
   `wa_aas_app` with `NOLOGIN`, no `BYPASSRLS`, and application table/sequence grants.
   Live Docker proof used `SET ROLE wa_aas_app` and confirmed RLS enforcement without
   flipping `DB_USER`.

### Cutover runbook (Layer 3 — CI/staging only, NOT done here)
1. Attach `LOGIN`/password to the V319 `wa_aas_app` role in CI/staging secret management.
2. Build + run the Testcontainers enforcement test below under the restricted role.
3. **Enable the GUC propagation** (`wa-aas.security.tenant-context.enabled=true`) in staging while
   still on the owner role. Functionally a no-op (owner bypasses RLS); measure the per-checkout
   `set_config` round-trip + reset-on-close cost (the open perf questions) before going further.
4. Flip `DB_USER` → restricted role in staging; run full auth/signup/cross-service smoke.
5. Promote to prod. **Rollback = revert `DB_USER`** (and, if needed, the enable flag) — no
   code/migration rollback.

### Test plan before cutover
Tracked harness exists at
`services/chat/chat-gateway/src/test/kotlin/chat/gateway/security/RlsTenantIsolationTest.kt`.
It runs the full Flyway history in Testcontainers as owner, creates a non-owner
restricted role, and asserts tenant visibility, no-GUC behavior, and platform-admin
bypass. Keep using it as the focused CI gate before a real `DB_USER` cutover, then
add full auth/signup/cross-service smoke in staging under the cutover secret.

### Remaining open items
> Phased execution plan: **`RLS_IMPLEMENTATION_PLAN.md`** (Phases 0–7, gated).
- Focused Testcontainers role/RLS enforcement must remain green in CI.
- Layer 3 `DB_USER` cutover and full auth/signup/cross-service smoke remain staging/prod
  release work.
- Side finding resolved for authoritative source migrations on 2026-08-03: forward
  migrations V317 and V318 brought the canonical source RLS gate back to green, and the
  live Docker database is caught up through V319. Mirror schema-pack baseline debt remains
  separately tracked by `bun run security:rls`.
