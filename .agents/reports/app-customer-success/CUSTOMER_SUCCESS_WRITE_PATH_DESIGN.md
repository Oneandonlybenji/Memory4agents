# Customer Success Write Path — Design Ticket

> **PATH NOTE (updated 2026-06-25):** This 2026-06-08 design ticket predates the
> app-shell restructure, which moved the frontend surface from
> `apps/customer-success/` to **`apps/customer-success-app/`** (the bare
> `apps/customer-success/` directory no longer exists). The frontend path below has
> been rewritten to the current `-app` location; backend Kotlin paths are unchanged.

Status: **DESIGN / NOT IMPLEMENTED**. Author: 2026-06-08.
Scope: `services/App-Shell/app-shell/.../customersuccess/` (backend) + the customer-success
contract + frontend. P1 item from `CUSTOMER_SUCCESS_PROD_READINESS.md`.
Verification note: backend is app-shell Kotlin → **not locally compilable** (no gradle in this
env, see [[app-shell-no-local-gradle]]); implementation must be validated in a real build/CI.

## Why a design ticket
Today the API is a **read-only Postgres projection** (`GET /backend/customer-success` + `/status`).
Tables are owned and migrated (`V100`) but **nothing in-repo writes them** — data origin is
undefined. To promote the app `seeded → live` with CS reps actually working in it, they need to
*act*, not just view. Which actions = a product decision (see §1).

## Current shape (grounding)
- Controller: `CustomerSuccessController.kt` — `@ExecuteOn(BLOCKING)`, `@SessionTokenValue` →
  `requireSession`. Read-only.
- Models: `CustomerSuccessModels.kt` (`@Serdeable` DTOs).
- Read repo: `JdbcCustomerSuccessReadRepository` (parameterized JDBC, app-layer
  `WHERE organization_id = ? AND <workspace scope>`).
- Schema (`V100`): all `success_*` tables have `created_at`/`updated_at` (DEFAULT now()), **no
  version column**, and status/health are free **`text`** (no `CHECK`s). De-facto enums are
  enforced only by app code today (read repo ORDER BY reveals them):
  - `success_accounts.health` ∈ `{At Risk, Watch, Good}`
  - `success_onboarding_milestones.status` ∈ `{blocked, in_progress, done}`
  - `success_renewals.status` ∈ `{overdue, due-soon, healthy}`
- RLS: V121 already has INSERT/UPDATE/DELETE policies for all `success_*` (dormant — see
  `RLS_TENANT_ISOLATION_DESIGN.md`). The write path must keep the `WHERE organization_id`
  predicate regardless (RLS is not yet enforcing).

---

## §1 Proposed write actions (NEEDS PRODUCT SIGN-OFF)
Ranked by value/typical CS-rep workflow. Recommend shipping **A + B first** (smallest useful
slice), then C/D.

| | Action | Endpoint | Table | Notes |
|---|--------|----------|-------|-------|
| **A** | Update account health + next step | `PATCH /backend/customer-success/accounts/{accountId}` | `success_accounts` | The core "I worked this account" action. Fields: `health`, `nextStep` (both optional in body). |
| **B** | Log an activity event | `POST /backend/customer-success/accounts/{accountId}/activity` | `success_activity_events` (INSERT) | `label`, `detail`, optional `occurredAt` (default now). Append-only; no edit/delete. |
| **C** | Advance an onboarding milestone | `PATCH /backend/customer-success/onboarding-milestones/{milestoneId}` | `success_onboarding_milestones` | Fields: `status`, `nextStep`, optional `dueDate`. |
| **D** | Update a renewal status | `PATCH /backend/customer-success/renewals/{renewalId}` | `success_renewals` | Fields: `status`, optional `documentStatus`. |

Out of scope for v1 (flag if wanted): creating/deleting accounts, editing stakeholders,
portal-workspace publishing, populating `success_onboarding_plans` (owned-but-unused — decide
whether to wire or drop from `ownedTables`).

## §2 Endpoint conventions
- REST, sibling to the existing `@Get`s, same controller (or split into
  `CustomerSuccessWriteController` to keep read/write concerns separate — recommend split).
- Same `@SessionTokenValue` + `requireSession` auth; `@ExecuteOn(BLOCKING)`.
- PATCH = partial update (only provided fields change). Return the **updated** resource
  (re-projected via the read mapper) so the frontend can replace cache without a refetch.
- POST activity returns the created event (201).

## §3 Request DTOs + validation
New `@Serdeable` request models (nullable fields = "leave unchanged" for PATCH), e.g.:
```
@Serdeable data class UpdateAccountRequest(val health: String?, val nextStep: String?)
@Serdeable data class LogActivityRequest(val label: String, val detail: String, val occurredAt: String?)
```
Validation (app layer — fail fast with 400 before touching the DB):
- Enum fields validated against the allowed sets in §current-shape. **Recommend formalizing
  these as DB `CHECK` constraints in a new migration (`V129`/next-free) too** — defense in depth.
- Non-blank `label`/`detail`; length caps; `occurredAt`/`dueDate` parse as ISO date.
- Reject empty PATCH bodies (no fields set) → 400.

## §4 Write repository
- New `CustomerSuccessWriteRepository` (interface + `Jdbc…` impl), mirroring the read repo's
  parameterized-JDBC + `dataSource.connection.use{}` style (reuse the logging/error-handling
  pattern just added to the read repo — `CustomerSuccessReadException` sibling).
- Every UPDATE/INSERT carries `organization_id = ?` (and workspace scope) in the `WHERE` /
  column list — **tenant scoping is mandatory even pre-RLS**.
- Bump `updated_at = now()` on every UPDATE.
- Use `UPDATE … WHERE id = ? AND organization_id = ? … RETURNING *` (or a follow-up SELECT) so a
  0-row result ⇒ **404** (not found / not in tenant), distinguishing from success.

## §5 AuthZ (closes the P1 coarse-authz gap for writes)
Reads currently let any authenticated org member see all CS data. **Writes should require a
role/permission** — the session already carries `organizationPermissions`/`workspacePermissions`
(today ignored). Decide the gate (e.g. a `customer-success:write` or workspace-member role) and
enforce in the controller/service → **403** on failure. PRODUCT/AUTH decision: which role.

## §6 Concurrency
No version column today. Options: (a) accept last-write-wins (simplest, fine for low-contention
single-rep edits — recommend for v1); (b) add `version int` or use `updated_at` as an optimistic
token (`WHERE … AND updated_at = ?`) → **409** on mismatch. Recommend (a) for v1, note (b) as
follow-up if multi-rep contention shows up.

## §7 Observability + events
Unlike reads, **writes are the right place to emit** `waaas.success.app-events.v1` (the channel
exists in `PlatformEventCatalog`). On each successful write, publish via `PlatformEventPublisher`
(construct `PlatformEventEnvelope` with topic/key = account/tenant) — gives audit + downstream
reactions (e.g. CRM/chat handoffs). Also `log.info` each mutation with actor + entity ids.
Timebox: if envelope wiring is heavy, ship writes with logging first, events as fast-follow.

## §8 Contract + frontend
- Extend `@wa-aas/customer-success-contracts`
  (`apps/app-shell-app/contracts/customer-success/src/index.ts`): add the new endpoint
  path/method constants + request/response types; add runtime validators mirroring `contract.ts`.
- Frontend: mutation hooks (`@tanstack/react-query` `useMutation`) that call the new endpoints and
  invalidate/optimistically update the `useSuccessWorkspaceModel` query; inline edit affordances
  on the account/onboarding/renewal pages (forms via `@wa-aas/ui`); error toasts via the existing
  `WorkspaceRouteDataState`/toaster. Keep dev-seed read-only (writes only hit the real backend).

## §9 Error model
400 (validation) · 401 (no/invalid session, existing) · 403 (authz, §5) · 404 (id not in tenant,
§4) · 409 (optional concurrency, §6) · 500 (DB failure → logged + wrapped, like the read path).

## §10 Migrations (next-free `V129`, in `db/app-shell/migration/`)
- (Recommended) `CHECK` constraints formalizing the health/status enums (§3).
- (If §6b) `version` column.
- Coordinate version number with the RLS ticket — both want `V129`; whichever lands first takes
  it (single interleaved Flyway history — see [[app-shell-is-library-hosted-by-chat-gateway]]).
- RLS restricted role (when that ticket lands) needs `GRANT INSERT/UPDATE` on `success_*` + the
  policies already exist in V121.

## §11 Tests (validate in CI — not locally compilable)
- Unit: write repo against a recording/fake DataSource (mirror `JdbcCustomerSuccessReadRepositoryTest`)
  — assert tenant predicate + `updated_at` bump + 0-row→404 mapping + enum validation rejects.
- Service/controller: authz 403 path, validation 400 path, happy-path 200/201 with re-projection.
- Integration (Testcontainers, shared with the RLS harness if built): write then read-back under
  tenant scope; cross-tenant write rejected.

## §12 Suggested sequencing
1. Land enum `CHECK`s migration + DTOs + validation (no behavior change yet).
2. Write repo + write controller for **A + B**, with authz + logging. Ship behind the existing
   app (still `seeded`).
3. Contract + frontend mutations for A + B; verify in a real build.
4. Add C + D. Add event emission. Then revisit `seeded → live` promotion.

## Open product/auth questions
- Confirm the v1 action set (§1: A+B first?).
- The write-authz role/permission (§5).
- `success_onboarding_plans`: wire a writer, or drop from `ownedTables` as overstated (§1)?
- Optimistic concurrency now or later (§6)?

## Files to create / modify
- `customersuccess/CustomerSuccessWriteController.kt` (new)
- `customersuccess/CustomerSuccessWriteService.kt` (new; or extend `CustomerSuccessService`)
- `customersuccess/CustomerSuccessWriteRepository.kt` (new)
- `customersuccess/CustomerSuccessModels.kt` (+ request/response DTOs)
- `db/app-shell/migration/V129…` (enum CHECKs; version col if §6b)
- `apps/app-shell-app/contracts/customer-success/src/index.ts` (+ endpoints/types/validators)
- `apps/customer-success-app/src/app/` mutation hooks + page edit UIs + `contract.ts` validators
- tests per §11
- update `CustomerSuccessService.status` `implementedRoutes`/`ownedTables` to match reality
