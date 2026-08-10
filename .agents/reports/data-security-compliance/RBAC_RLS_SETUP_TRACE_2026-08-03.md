# RBAC And RLS Setup Trace

**Date:** 2026-08-03
**Checkout:** `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/5ad7bfa3ee11d73840e7953f55dfbddbabd9a6fa93ea7fe03e7932038aee626b`
**Status:** Source trace complete; runtime, database, browser, and deployed proof not collected in this pass.
**Category:** Data security and compliance

## Purpose

This report records how role-based access control is currently wired in this checkout and how that RBAC context feeds the tenant row-level security path. It is a current-code trace, not a replacement for the older RBAC readiness and RLS design reports.

Related durable reports:

- [`RBAC_WIRING_ASSESSMENT_2026-07-10.md`](./RBAC_WIRING_ASSESSMENT_2026-07-10.md)
- [`RBAC_APPS_TOOLS_READINESS_REPORT_2026-07-17.md`](./RBAC_APPS_TOOLS_READINESS_REPORT_2026-07-17.md)
- [`RBAC_ROLE_APP_TOOL_MATRIX_2026-07-17.md`](./RBAC_ROLE_APP_TOOL_MATRIX_2026-07-17.md)
- [`RLS_TENANT_ISOLATION_DESIGN.md`](./RLS_TENANT_ISOLATION_DESIGN.md)
- [`rbac-rls-setup-hardening-strategy-2026-08-03.md`](../../knowledge-base/Scrolls/strategies/rbac-rls-setup-hardening-strategy-2026-08-03.md)
- [`rbac-rls-setup-hardening-checklist-2026-08-03.md`](../../Scrolls/checklists/rbac-rls-setup-hardening-checklist-2026-08-03.md)

## Executive Summary

RBAC is set up as a layered, session-resolved authorization model:

1. `permissions.yml` defines the canonical permission names.
2. `apps.yml` declares which app permissions are needed to enter each shell app.
3. `authorization-policy.json` defines default role bundles and forbidden default grants.
4. Kotlin access models mirror those bundles and resolve membership rows into an `AuthenticatedSession`.
5. The Next proxy checks session state and registry app access before direct app-route entry.
6. Backend services apply domain-specific action checks using the resolved session permissions.
7. Authenticated backend requests publish the active user/org/workspace into tenant context for the RLS GUC path.

The important split: app visibility or route entry is not the same thing as backend action authorization, and RBAC is not the same thing as RLS. RBAC decides whether the app or action should be allowed. RLS uses the active tenant identity to constrain database rows when the RLS-enforcing database role is active.

## Source Files Reviewed

| Area | Current source |
| --- | --- |
| Permission catalog | [`services/App-Shell/platform/app-registry/permissions.yml`](../../../services/App-Shell/platform/app-registry/permissions.yml) |
| App registry gates | [`services/App-Shell/platform/app-registry/apps.yml`](../../../services/App-Shell/platform/app-registry/apps.yml) |
| Role bundle policy | [`services/App-Shell/platform/app-registry/authorization-policy.json`](../../../services/App-Shell/platform/app-registry/authorization-policy.json) |
| Kotlin default grants | [`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessModels.kt`](../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessModels.kt) |
| Membership resolution | [`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessControlService.kt`](../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessControlService.kt) |
| Membership persistence | [`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessRepository.kt`](../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessRepository.kt) |
| Session validation | [`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionAuthService.kt`](../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionAuthService.kt) |
| Session shape | [`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/AuthenticatedSession.kt`](../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/AuthenticatedSession.kt) |
| Active-session permission helper | [`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/SessionPermissionAccess.kt`](../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/SessionPermissionAccess.kt) |
| Shell registry evaluator | [`libraries/platform/app-shell-sdk/src/index.ts`](../../../libraries/platform/app-shell-sdk/src/index.ts) |
| Workspace registry identity | [`apps/app-shell-app/src/lib/workspaceRegistry.ts`](../../../apps/app-shell-app/src/lib/workspaceRegistry.ts) |
| Direct app-route proxy | [`apps/app-shell-app/src/app/proxy.ts`](../../../apps/app-shell-app/src/app/proxy.ts) |
| RLS tenant context bridge | [`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/auth/AuthenticatedSessionResolver.kt`](../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/auth/AuthenticatedSessionResolver.kt), [`TenantAwareDataSource.kt`](../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/security/TenantAwareDataSource.kt), [`TenantContext.kt`](../../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/security/TenantContext.kt) |
| RLS generated baseline | [`services/chat/chat-gateway/src/main/resources/db/migration/shared/V121__add_rls_policy_baseline.sql`](../../../services/chat/chat-gateway/src/main/resources/db/migration/shared/V121__add_rls_policy_baseline.sql) |
| Identity-table RLS exemption | [`services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V130__exempt_identity_tables_from_rls.sql`](../../../services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V130__exempt_identity_tables_from_rls.sql) |
| Security command surface | [`package.json`](../../../package.json) |

## Layer 1: Permission Vocabulary

`permissions.yml` is the catalog of named permissions. It includes:

- platform-level access: `platform.admin`;
- app entry permissions: `app.chat.access`, `app.crm.access`, `app.finance.access`, `app.projects.access`, `app.legal.access`, `app.tech.access`, `app.sandbox.access`, `app.game.access`, and related app access IDs;
- action permissions: `chat:*`, `crm:*`, `finance:*`, `projects:*`, `success:*`, `creative:*`, `product:*`, `legal:*`, `tech:*`, `sandbox:*`, `game:*`;
- platform workflow and support permissions such as `service-run:*`, `workflow:*`, `artifact:*`, `webhook:*`, `support:*`, `admin:*`, and `agency:*`.

This is the vocabulary the static guardrails are supposed to keep coherent with app registry and role bundles.

## Layer 2: App Registry Gates

`apps.yml` defines each App Shell app and the permissions needed to enter it. Examples:

| App | Required permissions | Notes |
| --- | --- | --- |
| Admin | `platform.admin` | Disabled by default; MFA required; platform tenant scope. |
| Chat | `app.chat.access`, `chat:read` | Enabled; organization-workspace tenant scope. |
| CRM | `app.crm.access`, `crm:read` | Enabled; organization-workspace tenant scope. |
| Finance | `app.finance.access`, `finance:view` | Disabled by default; domain policy owner is Finance. |
| Projects | `app.projects.access`, `projects:read` | Enabled; organization-workspace tenant scope. |
| Legal | `app.legal.access`, `legal:read` | Enabled; organization-workspace tenant scope. |
| Tech | `platform.admin`, `app.tech.access`, `tech:read` | Disabled by default; platform tenant scope; MFA required. |
| Sandbox | `platform.admin`, `app.sandbox.access`, `sandbox:read` | Disabled by default; platform tenant scope; MFA required. |

The current SDK evaluator in `libraries/platform/app-shell-sdk/src/index.ts` grants access only when every `requiredPermissions` entry is present. There is no separate platform-admin bypass inside `canAccessRegistryApp` in the current code path reviewed here. Older reports that describe platform admin as a registry-wide override should be treated as stale unless another wrapper intentionally adds the missing app/action permissions to the identity first.

## Layer 3: Role Bundles

`authorization-policy.json` declares:

- the required permission universe;
- privileged default patterns;
- allow-listed privileged defaults;
- forbidden default grants;
- default role bundles for organization, workspace, and agency roles.

The Kotlin mirror in `AccessModels.kt` carries the runtime defaults. Baseline workspace app grants include ordinary app entry permissions for Chat, CRM, Success, Finance, Projects, Creative, Product, Legal, and Game. Tech and Sandbox are intentionally excluded from baseline default grants.

Default role shape:

- Organization `owner` / `admin`: organization management permissions, workspace creation/management, membership management, billing view, baseline app entry/read grants, and member-level chat permissions.
- Organization `manager`: organization view/update plus manager-level chat permissions, but no baseline app entry bundle from the org role alone.
- Organization `member`: organization view plus member-level chat permissions.
- Workspace `owner` / `admin`: workspace management/settings/members/content permissions, baseline app entry/read grants, and member-level chat permissions.
- Workspace `manager`: workspace view/update/content permissions, baseline app entry/read grants, and manager-level chat permissions.
- Workspace `member` / `editor`: workspace view/content edit, baseline app entry/read grants, and member-level chat permissions.
- Workspace `viewer`: workspace view/content view, baseline app entry/read grants, and read-only chat permission.
- Agency roles: agency management permissions are separate from synthesized child-account access.

## Layer 4: Membership Persistence And Session Resolution

The persistent RBAC rows are `organization_memberships` and `workspace_memberships`. Each row stores:

- `user_id`;
- owning `organization_id` or `workspace_id`;
- role;
- optional `permissions_json`.

Sessions also store `active_organization_id` and `active_workspace_id`. `SessionAuthService.validateSessionToken` validates the opaque session token, touches the session, resolves the active access context, normalizes stale active context back into the session row when needed, and returns an `AuthenticatedSession`.

`AccessControlService.resolveAccessContext` is the main resolver. It loads direct organization/workspace memberships, creates default access for users with no memberships, loads agency child-account access, validates strict context switches, and returns the active organization/workspace roles and permissions.

`SessionPermissionAccess.kt` is the key guardrail for backend authorization: only `organizationPermissions`, `workspacePermissions`, and `agencyPermissions` from the active request context are grants. Other membership summaries are switcher metadata, not grants for the current request.

## Layer 5: Shell And Direct Route Enforcement

`apps/app-shell-app/src/app/proxy.ts` is the direct route chokepoint for App Shell app routes.

The proxy:

- strips inbound `x-wa-aas-*` trust headers before forwarding;
- redirects missing sessions to login for protected routes;
- calls `/backend/session/check`;
- collects permissions, roles, memberships, MFA state, plan tier, access status, and active tenant IDs;
- requires active session workspace context before registry access;
- loads the workspace registry with feature flags;
- denies direct app routes when the registry app is disabled or `accessGranted` is false;
- handles explicit local-dev bypasses only when server-side env flags allow them.

The shell gate answers whether a user can enter or see an app route. It is not the final backend action policy.

## Layer 6: Backend Action Authorization

Backend action authorization is domain-owned and hand-rolled. The stronger examples use explicit policy classes:

- Chat: `ChatAccessPolicy` maps `chat:read`, `chat:send`, `chat:resolve`, comments, manager override, integration, sync, coaching, and admin capabilities.
- CRM: `AirtableCrmFrontendAccessService` requires `app.crm.access` before read/write/admin checks.
- Finance: `FinanceAccessPolicy` separates view, ingest, approve, tax, card, merchant, and admin operations.
- Operator surfaces: `OperatorAccessService` handles platform-admin and scoped operator checks.

The practical rule for audits: route visibility is insufficient. Each backend action still needs a domain-level policy call and a negative test for users missing the relevant permission.

## Layer 7: RBAC To RLS Bridge

Authenticated backend requests publish the resolved active tenant context through `AuthenticatedSessionResolver.publishTenantContext`:

- `userId`;
- `organizationId`;
- `workspaceId`;
- `platformAdmin = false` for app sessions.

`TenantAwareDataSource` can wrap the primary Hikari pool when `wa-aas.security.tenant-context.enabled=true`. On each connection checkout it stamps:

- `wa_aas.current_user_id`;
- `wa_aas.current_organization_id`;
- `wa_aas.current_workspace_id`;
- `wa_aas.platform_admin`.

The generated RLS baseline uses these GUCs through `wa_aas_security.current_user_id()`, `current_organization_id()`, `current_workspace_id()`, and `is_platform_admin()`.

Important boundary: app sessions deliberately do not publish platform-admin RLS bypass. Even a platform admin session is stamped into RLS with `platformAdmin = false` on this path. Any RLS bypass is intended for internal/ops paths, not ordinary app-session traffic.

## RLS Bootstrap Exception

`V130__exempt_identity_tables_from_rls.sql` disables RLS for identity/bootstrap tables, including:

- `sessions`;
- `profile`;
- `organizations`;
- `workspaces`;
- `organization_memberships`;
- `workspace_memberships`;
- invite, login challenge, password reset, email verification, MFA, preference, and event-log tables.

That exemption is intentional because login, signup, session validation, and access-context resolution must run before a tenant context exists. The isolation for those tables is therefore application-layer scoped lookup logic, not tenant RLS.

## Static Guardrails

The root security command surface currently includes:

- `bun run security:permission-catalog`;
- `bun run security:role-bundles`;
- `bun run security:app-tool-entitlements`;
- `bun run security:privileged-grants`;
- `bun run security:rls`;
- `bun run security:rbac`, which chains the RBAC-related checks plus identity-surface, entitlement, privileged-grant, and RLS checks.

**Update 2026-08-03 (post-trace):** `bun run security:rbac` has since been run from this checkout.
It initially **failed** — `/tools/tool-workbench` was a registered shell-native page with no
entitlement record, and the tool-placement drift tripwires were stale. Both were fixed and the gate
now passes. See [`RBAC_RLS_HARDENING_EXECUTION_2026-08-03.md`](./RBAC_RLS_HARDENING_EXECUTION_2026-08-03.md).

## Current Risk Notes

| Risk | Why it matters | Current evidence |
| --- | --- | --- |
| Shell access and backend action access are separate | A user can pass an app-entry gate but still need action-specific backend permissions. | Registry and backend policy files are separate by design. |
| Identity/bootstrap tables are RLS-exempt | Membership and session resolution must stay correctly scoped in application code. | `V130__exempt_identity_tables_from_rls.sql` intentionally disables tenant RLS for these tables. |
| RLS enforcement depends on runtime flags and DB role | Generated policies alone do not prove live isolation. | **Confirmed 2026-08-03:** no config sets `wa-aas.security.tenant-context.enabled`, so the wrapper defaults off; the backend also connects as `postgres`, which is `BYPASSRLS`. The policies themselves are proven correct under the `NOBYPASSRLS` role `wa_aas_app` (16/16 cross-tenant denial assertions), so RLS is a correct but **dormant** control in the current runtime. |
| Current platform-admin registry behavior differs from older report language | Older docs can overstate platform-admin bypass semantics. | Current `canAccessRegistryApp` requires every permission in `requiredPermissions`. |
| Tool and app policy proof still needs live negative tests | Source inspection does not prove unauthenticated, unauthorized, cross-tenant, browser, or public-host behavior. | No runtime/API/browser/DB proof was collected in this pass. |

## Catch-Up Work

To treat RBAC/RLS as current and provable, run these lanes separately:

1. Static gate: run `bun run security:rbac` and record the exact output.
2. Shell/browser gate: run authenticated multi-role browser checks for visible, locked, and denied apps.
3. Direct URL gate: hit direct app routes for unauthorized roles and confirm redirects or denials.
4. Backend API gate: run negative API tests for missing app-entry and missing action permissions.
5. Database/RLS gate: run restricted-role database tests proving cross-tenant rows are hidden for representative resources.

## Proof Status

| Proof lane | Status | Notes |
| --- | --- | --- |
| Source trace | Complete | Files listed above were inspected for the current setup. |
| Static security gate | Open | `bun run security:rbac` was identified but not run. |
| Authenticated browser proof | Open | No browser session matrix was run. |
| Direct backend API proof | Open | No negative API requests were executed. |
| Direct database proof | Open | No Postgres restricted-role readback was executed. |
| Docker/runtime proof | Open | No container, mount, or live service provenance was collected in this pass. |
| Public/deployed proof | Open | No public host was checked. |

## Bottom Line

The repo has a coherent RBAC foundation: cataloged permissions, declarative app requirements, default role bundles, membership-backed active session resolution, shell route gating, domain-owned backend action policies, and a tenant-context bridge for RLS. The remaining work is proof and consistency: run the static gate, prove direct route/API/database denial, and keep identity/bootstrap RLS exemptions under explicit app-layer tests.
