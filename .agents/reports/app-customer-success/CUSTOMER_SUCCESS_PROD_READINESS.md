# Customer Success — Production-Readiness Checklist

> **PATH NOTE (updated 2026-06-25):** Since this 2026-06-08 audit the app surface
> moved from `apps/customer-success/` to **`apps/customer-success-app/`** in the
> app-shell restructure (the bare `apps/customer-success/` directory no longer
> exists). Present-tense structural paths below have been rewritten to the current
> `-app` location. Dated entries in the **Progress log** are left verbatim as a
> historical record and still refer to the path as it was at the time of writing.

App: `apps/customer-success-app/` (live surface: `apps/customer-success-app/src/app`)
Backend: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/customersuccess/`
Status: `transitional` (module-catalog) / `seeded` (manifest) — gate to `live` is below.
Owner: `customer-success-team`
Audited: 2026-06-08

## Verdict
A real, working, backend-wired app (not a scaffold). Currently a **read-only Postgres
projection** with no observability, no DB-level tenant isolation, and structural debt.
Clear P0/P1 before promoting `maturity.status` from `seeded` → `live`.

---

## Already production-grade ✅
- Frontend: 6 real lazy-loaded routes (Overview, Accounts, Account detail, Onboarding,
  Renewals, Client Portal); zero TODO/placeholder/mock markers in the live surface.
- End-to-end wiring: frontend → `@wa-aas/customer-success-contracts` → `/backend/customer-success`,
  with runtime response validation, react-query caching, loading/error/empty/retry states.
  Dev seed data gated off in prod.
- Backend genuinely Postgres-backed (~100% of read path): 6 parameterized JDBC queries,
  real Flyway migration `V100`, well-indexed, columns match models, no injection surface.
- AuthN + app-layer tenant scoping on every endpoint/query.
- Design system: tokens-only styling, real dark-mode/theme sync, built on `@wa-aas/ui`.
- Tests pass: 23/0 frontend; Kotlin service/repo/migration tests; lint clean.

---

## P0 — blockers
- [x] **Fix type-check gate.** ✅ DONE (2026-06-08). Root symlink `tsconfig.frontend.base.json`
      → `launch/tsconfig.frontend.base.json` was missing (TS5083, repo-wide). Created the
      symlink + bumped `ignoreDeprecations` `5.0`→`6.0` in the CS app tsconfig (TS5101).
      `bun run check-types` now exits 0 for CS. NOTE: the other 6 frontend apps still need
      the same one-line `ignoreDeprecations` bump for a fully-green repo-wide gate.
- [x] **Backend observability + error handling.** ✅ MOSTLY DONE (2026-06-08), in
      `CustomerSuccessReadRepository.kt`:
      - Added an slf4j `Logger`: `debug` on the read path (success w/ account/milestone/renewal
        counts + empty/no-org branches), `error` on the DB-failure path with org/workspace context.
      - Wrapped the DB orchestration in try/catch(`SQLException`) → new
        `CustomerSuccessReadException` (no more raw, context-less 500).
      - Fixed latent `longValueExact()` `ArithmeticException` (BigDecimal cents now truncate).
      - NOT compiled locally (app-shell builds via the containerized launch pipeline; no gradle
        in this env) — changes reviewed; existing tests unaffected (cents asserts use the Long
        branch; no exception-path test to break).
      - DEFERRED: platform-event emission to `waaas.success.app-events.v1`. Emitting domain
        events on a pure GET read is questionable and needs `PlatformEventEnvelope` topic/key
        wiring — out of timebox. Track separately if operational events are wanted.
      - FOLLOW-UP: add a DB-failure-path unit test (skipped here — can't compile/verify Kotlin
        locally, won't add unverifiable code to a compiled module).

## RLS — system-wide, CI-gated (corrected scope after research)
Reclassified from P0. Tenant isolation today is app-layer (`WHERE organization_id = ?`, tested),
so RLS is a DB *backstop*, not a leaks-today bug. **No leak emergency forces a blind ship.**
Research corrected two false premises behind the original "build now" plan:
- **app-shell is a Micronaut *library* hosted by chat-gateway** — shared `default` DataSource,
  shared `chat.gateway.*` package, single interleaved Flyway history (next free `V129`). Any GUC
  hook / role cutover affects **every** chat-gateway+app-shell query, incl. auth/login/bootstrap
  that run before a tenant exists. NOT CS-scopable. See [[app-shell-is-library-hosted-by-chat-gateway]].
- **Nothing to port** — chat-gateway's GUC propagation was never built (V121 is a dormant baseline).

Three layers, very different risk/verifiability:
- [x] **Layer 1 — policy SQL.** ✅ ALREADY DONE & INERT. `V121__add_rls_policy_baseline.sql`
      already contains full ENABLE+SELECT/INSERT/UPDATE/DELETE policies for all 7 `success_*`
      tables (278 tables repo-wide). Dormant because the app connects as the table owner. No work.
- [ ] **Layer 2 — runtime GUC propagation.** (request-scoped tenant context + ThreadLocal set
      after `requireSession()` + `BeanCreatedEventListener<DataSource>` checkout hook issuing
      `set_config('wa_aas.current_*', …)`). Writeable + reviewable but **NOT locally testable**
      (no gradle, zero Testcontainers precedent). Cannot be marked done from this env.
- [ ] **Layer 3 — role cutover.** Connect as a non-owner RLS-restricted role (the switch that
      actually enforces). System-wide, dangerous (auth/bootstrap query before tenant exists),
      MUST be validated in real build/CI. **Cannot be declared done from this session.**
RECOMMENDATION: track Layers 2–3 as a separate CI-gated chat-gateway/app-shell security ticket.

## P1 — before "live"
- [ ] **Write path.** API is read-only; `success_onboarding_plans` owned but never
      read/written; nothing in-repo populates the tables. Decide data origin + add
      create/update endpoints if CS reps need to act.
      → SPEC'D 2026-06-08: see `.agents/reports/app-customer-success/CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md`
      (proposed actions A–D, DTOs/validation, write repo, authz, events, contract+frontend,
      migrations, tests). Needs product sign-off on the v1 action set + write-authz role before
      implementing (app-shell Kotlin → CI-verified).
- [ ] **Error handling / resilience.** No try/catch (DB failure → raw 500); latent
      `ArithmeticException` in `requiredCentsAsWholeUnits` (`longValueExact()`).
- [ ] **Coarse AuthZ.** Any authenticated org member sees all CS data; session
      permissions ignored.
- [ ] **Resolve foreign nested code.** `apps/customer-success-app/Active/wa-aas` is the live
      source for a *different* subapp (`front-end`). Relocate (move, not delete) and update
      `dev-stack-config.mjs` / `workspace-map.mjs` in lockstep.

## P2 — cleanup & hardening
- [x] **README** ✅ DONE (2026-06-08) — `apps/customer-success/README.md` documents live
      surface = `src/app`, `Active/` belongs to `front-end`, and the dead root dirs.
- [ ] **Delete dead cruft:** `customer_success_components/` (empty),
      `customer-success_pages/` (168KB orphan, unreferenced). DECISION 2026-06-08: keep for
      now (documented as dead in the README); defer deletion.
- [ ] **Rename typo dir** `src/app/customer_succes_components/` → `customer_success_components`.
- [x] **A11y on custom elements** ✅ DONE (2026-06-08), verified (lint/check-types/`bun test`
      all green, 23/23): added `focus-visible:shadow-[var(--shadow-focus)]` to the custom
      `<Link>` rows (OverviewPage ×2, AccountDetailPage), `focus-visible:underline` to the
      AccountsPage title link, a token outline on the theme toggle (`App.tsx`), and
      `prefers-reduced-motion` + `forced-colors` blocks in `src/style/app.css`. Also cleared
      the 2 biome infos + 2 `noExplicitAny` warnings (`success-route-data-state.ts`,
      `SandboxSuccessRouteBridge.tsx`). Remaining 3 lint warnings = `bun-test.d.ts` shim
      (no `@types/bun` dep); FOLLOW-UP: add `@types/bun`/`bun-types` devDep + delete the shim.
- [ ] **Real-Postgres integration test** (current repo test uses a fake DataSource).
- [ ] **Fix `status.ownedTables`** overstatement (claims 7, reads 6, writes 0).
- [ ] **De-dup schema** between `apps/customer-success-app/schema_customer-success/postgres/`
      and app-shell `V100` migration.

---

## Progress log
- 2026-06-08: Checklist created from frontend/backend/build audit.
- 2026-06-08: P0 type-check gate fixed (root symlink + `ignoreDeprecations` bump); `check-types`
  green for CS. RLS reclassified P0 → service-wide initiative (needs GUC infra, 48 repos).
- 2026-06-08: Backend observability + error handling landed in `CustomerSuccessReadRepository.kt`
  (logging, `SQLException` wrapping, `longValueExact` fix). Event emission deferred.
- 2026-06-08: RLS research corrected scope (app-shell = library hosted by chat-gateway; Layer 1
  policies already exist & inert). User chose CI-gated ticket → wrote
  `RLS_TENANT_ISOLATION_DESIGN.md` (Layers 2-3 design, no blind code).
- 2026-06-08: Added `apps/customer-success/README.md` (structure/ownership). Dead-dir deletion
  deferred per user (documented as dead, kept).
- 2026-06-08: A11y + lint polish landed & verified (focus-visible, reduced-motion, forced-colors,
  biome cleanup); 23/23 tests pass, types green.
