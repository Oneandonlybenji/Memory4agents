# RBAC Wiring Assessment — how role-based access control flows through the apps & tools

**Date:** 2026-07-10 · **Scope:** repo-wide (catalog → backend → frontend) · **Method:** three parallel read-only research sweeps + guardrails cross-check · **Status:** descriptive map + gap list, no files modified.

> Companion to the open checklist `.agents/Scrolls/checklists/rbac-rls-resource-ownership-checklist.md` (~38% done) — extend that, don't duplicate it. Related: `RLS_TENANT_ISOLATION_DESIGN.md`, `RLS_IMPLEMENTATION_PLAN.md` (same lane), and `.agents/knowledge-base/guardrails/SECURITY-AND-SECRETS.md`.

---

## TL;DR

RBAC is a **hand-maintained, session-based** system with three layers:

1. **Model** — a declarative permission catalog (`permissions.yml`) + role bundles (`authorization-policy.json`) mirrored into Kotlin (`AccessModels.kt`), kept honest by two CI checker scripts. No code generation.
2. **Backend** — all services compile into **one `chat-gateway` Micronaut monolith**. AuthN is universal (opaque DB-backed session cookie → `AuthenticatedSession`); **AuthZ is hand-rolled per service** with no framework annotations, and its rigor varies by service.
3. **Frontend** — the shell launchpad filters apps by `requiredPermissions` server-side; each subapp then re-implements its own permission gate, and **coverage is uneven** (Finance strong, most others thin or absent).

**Multi-tenant RLS is built but dormant** — tenant isolation is enforced at the app layer today, not by the database.

---

## Layer 1 — The permission model (source of truth)

Declarative, hand-maintained, cross-checked against Kotlin — **no generated artifacts**.

| Artifact | Path | Role |
| --- | --- | --- |
| Permission catalog | `services/App-Shell/platform/app-registry/permissions.yml` | Flat `{ id, description }` list — the canonical vocabulary |
| Role bundles + policy | `services/App-Shell/platform/app-registry/authorization-policy.json` | `defaultRoleBundles.{organization,workspace,agency}`, `requiredPermissions`, `privilegedDefaultPatterns`, `forbiddenDefaultPermissions` |
| Kotlin mirror | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessModels.kt` | `defaultOrganizationPermissionsByRole` / `defaultWorkspacePermissionsByRole`, role catalogs |
| Per-domain constants | `.../chat/gateway/<domain>/*AccessPolicy.kt` | e.g. `FinanceAccessPolicy.kt` (`const val VIEW = "finance:view"`, `canView(session)`) |

**Naming convention**
- `<resource>:<action>` — `chat:read`, `finance:view`, `finance:tax:edit` (colon-namespaced, can nest)
- `app.<name>.access` — per-app entry gate (`app.finance.access`, `app.tech.access`)
- `platform.admin` — global super-permission (MFA-gated)

**Enforcement (CI — `.github/workflows/security.yml`)**
- `check-permission-catalog.mjs` (`security:permission-catalog`) — every `requiredPermissions` id exists in `permissions.yml` + has a description, no dupes, and **no privileged permission is a default role grant** (privileged patterns must be allow-listed).
- `check-role-bundle-permissions.mjs` (`security:role-bundles`) — the JSON bundles and the Kotlin maps describe the **same set per role**; no `forbiddenDefaultPermissions` leak; workspace catalog must not expose `owner`.

---

## Layer 2 — Backend enforcement

**Topology:** `services/product/*`, `services/crm/*`, `services/legal/*`, `services/customer-success/*`, `services/tech/*`, `services/project-management/*`, `services/game/*` are **Gradle library modules compiled into a single `chat-gateway` Micronaut runtime** (`services/App-Shell/app-shell`), sharing the `chat.gateway.*` namespace. "Backend RBAC" = authorization inside one monolith, not per-service policy.

**AuthN — universal & structural (opaque session, no JWT)**
1. `@SessionTokenValue` binder reads the session token from the `Cookie` header (`.../http/auth/SessionTokenValue.kt` + `SessionTokenValueBinder.kt`).
2. `AuthenticatedSessionResolver` → `SessionAuthService.validateSessionToken` hashes the token, checks cache/DB, enforces idle timeout (`.../auth/session/SessionAuthService.kt`).
3. `AccessControlService.resolveAccessContext(userId, orgId, workspaceId)` (`.../access/AccessControlService.kt`) builds a `ResolvedAccessContext` from memberships (falling back to `default*PermissionsForRole` when no explicit `permissions_json` is stored).
4. Result → immutable `AuthenticatedSession` carrying `role`, `globalRole`, `organizationPermissions`, `workspacePermissions`, `agencyPermissions`, memberships. **Threaded explicitly through every controller** (`requireSession(token)`) — no thread-local `SecurityContext`/`Principal`.

**AuthZ — hand-rolled, per service, inconsistent style** (no `@PreAuthorize`/`@Secured`/`@RolesAllowed` anywhere):
- **Dedicated `*AccessPolicy.kt` objects:** product, finance, game (economy), project-management.
- **Inline checks in the service class** that throw `ApiForbiddenException`: crm, legal, customer-success.
- **Delegated platform-admin gate:** tech → `OperatorAccessService.requireReadAccess/requireWriteAccess` (`platform.admin`-only).

> **The realistic gap shape:** authentication is structural and universal, but authorization is only as good as each service remembering to call its policy. A controller that authenticates but whose service never checks a permission is the failure mode — not a missing framework. Verifying "does controller X gate action Y" requires a per-route audit; this pass sampled rather than exhaustively crawled every route.

---

## Layer 2b — Multi-tenancy / RLS (built, **dormant**)

Row-level security is **prepared infrastructure, not live enforcement**:
- `AuthenticatedSessionResolver.publishTenantContext` mirrors user/org/workspace into a request-scoped `TenantContext`; `TenantAwareDataSource` stamps `wa_aas.current_*` Postgres GUCs that V121 RLS policies read.
- **Gated off:** the wrapper bean requires `wa-aas.security.tenant-context.enabled=true` (defaults **false**).
- **Bypassed even if enabled:** the app connects as the **table-owner role**, which Postgres RLS always bypasses. Real enforcement only begins once `DB_USER` is cut over to a restricted role (see `RLS_TENANT_ISOLATION_DESIGN.md`).
- `security:rls` only verifies migrations **declare** policies (765 tables), not that they enforce.

**Net:** today tenant/org/workspace scoping is enforced entirely at the **app layer** (the IDs baked into `AuthenticatedSession`, checked by hand in repos/services). RBAC and RLS are two separate, currently-unlinked layers.

---

## Layer 3 — Frontend gating

**Shell launchpad (server-computed, registry-driven)**
- Inputs: `services/App-Shell/platform/app-registry/{apps.yml,navigation.yml,permissions.yml,feature-flags.yml}` (owner: platform-ui).
- `apps/app-shell-app/platform/app-shell-sdk/src/index.ts` → `canAccessRegistryApp(identity, app)` (platform-admin bypass, else every `app.requiredPermissions` must be granted) + `getVisibleRegistryApps`.
- `apps/app-shell-app/src/lib/workspaceRegistry.ts` builds `WorkspaceRegistryIdentity` from the Micronaut session and computes `accessGranted` + `effectiveEnabled` per app.
- `apps/app-shell-app/src/lib/workspaceLaunchpad.ts` + `LaunchpadPage.tsx` render apps as **granted / locked / denied** (apps can be shown-but-locked, not just hidden). `workspaceAccess.ts#getAdminAccessContext` re-gates the admin control plane.

**Client permission load:** `/backend/profile` via `fetchCurrentUser()` (`@wa-aas/static-server`), typed `CurrentUserSession`.

**Per-subapp gates — no shared hook; each reimplements over the session shape:**

| Subapp | File | Gate strength |
| --- | --- | --- |
| Finance | `apps/finance-app/src/app/route-access.ts` + `routes.ts` (`FinanceRouteAccessGate`) | **Strong** — only subapp with router-level, loop-safe redirect gating (`resolveFinanceRouteGateOutcome`, the React #185 fix). Regression test: `routes-access-gate.test.ts` |
| CRM | `apps/crm-app/src/features/manager/manager-access.ts` + `ManagerRouteGate.tsx` | Medium — terminal "access required" state, no redirect (loop-safe by construction) |
| Projects | `apps/project-management-app/src/app/permissions.ts` | Weak — permission booleans only *disable* UI; no route block; also plan-tier gated |
| Legal / Chat / Success / Creative / Product / Tech / Sandbox | — | **None found / unverified** |

---

## Gaps & drift (prioritized)

1. **Uneven frontend gating.** Only Finance (route-level) and CRM (component-level) truly gate; others rely on backend denial, so a direct URL hit can render a broken page instead of a clean deny. Tracked in the RBAC checklist items 35, 42, 44 (still open).
2. **RLS dormant.** DB-level tenant isolation is not enforcing; app-layer scoping is the only line today.
3. **Agency role bundle unverified.** Only `organization`/`workspace` bundles are machine-checked; the `agency` JSON↔Kotlin sync (`AccessModels.kt` `agencyManagementPermissionsByRole`) is a manual "keep in sync" comment with no checker.
4. **Orphaned second model.** `@wa-aas/permissions` (`apps/app-shell-app/contracts/data/permissions/src/index.ts`) defines a *different, drifted* taxonomy (`contact`/`company`/`deal`/`manage`…) and is imported by nothing at runtime — legacy, not derived from the canonical catalog. Delete or ignore.
5. **Drift — `security:identity-surface` script missing.** `.github/workflows/security.yml` invokes `bun run security:identity-surface` directly, but **no `package.json` defines that script** — the CI job would fail "script not found." Guardrails doc still flags it 🟢 LIVE. *(Needs direct verification before acting.)*
6. **Drift — root vs `launch/package.json` divergence.** The `security:*` keys live in `launch/package.json`, not the current root `package.json` (contrary to the symlink relationship CLAUDE.md/memory describe). CI works via `repo:run`, but a bare `bun run security:role-bundles` from repo root won't resolve. *(Needs direct verification.)*

---

## Key file index

- **Catalog/policy:** `services/App-Shell/platform/app-registry/{permissions.yml,authorization-policy.json,apps.yml,navigation.yml,feature-flags.yml}`
- **Backend authZ:** `.../chat/gateway/access/{AccessControlService.kt,AccessModels.kt}`, `.../auth/session/{SessionAuthService.kt,AuthenticatedSession.kt}`, `.../http/auth/SessionTokenValue*.kt`, `.../<domain>/*AccessPolicy.kt`, `.../operations/OperatorAccessService.kt`
- **RLS:** `.../security/{TenantContext.kt,TenantAwareDataSource.kt}`, V121 migration, `RLS_TENANT_ISOLATION_DESIGN.md`
- **Frontend:** `apps/app-shell-app/platform/app-shell-sdk/src/index.ts`, `apps/app-shell-app/src/lib/{workspaceRegistry.ts,workspaceLaunchpad.ts,workspaceAccess.ts}`, `apps/finance-app/src/app/{route-access.ts,route-visibility.ts,routes.ts}`, `apps/crm-app/src/features/manager/*`, `apps/project-management-app/src/app/permissions.ts`
- **CI checkers:** `scripts/quality/{check-permission-catalog.mjs,check-role-bundle-permissions.mjs,check-rls-policy-coverage.mjs}`
