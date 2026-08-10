# RBAC Audit — org / team(workspace) / user — 2026-07-11

Scope: all app surfaces (chat, crm, finance, success, creative, product, legal, tech, sandbox, projects, game) + platform surfaces (service-run, workflow, artifact, webhook, admin, agency, team). Three lenses: backend enforcement, frontend gating, data-layer tenant isolation. Central gates re-run locally.

## Verdict

The permission model is sound and consistently enforced for the real tenant apps, **but two live backend gaps exist (cross-tenant reads on operator surfaces; ungated sandbox), the RLS coverage CI gate is red with 214 findings, and most subapp frontends have no route-level access gate.**

## Central model (all pass locally, run from repo root)

- `check-permission-catalog.mjs` — 49 required permission entries ✅
- `check-role-bundle-permissions.mjs` — 10 default role bundles ✅ (org owner/admin/manager/member; workspace owner/admin/manager/member/editor/viewer; agency)
- `check-identity-surface.mjs` — ✅
- `check-rls-policy-coverage.mjs` — ❌ 214 findings (≈half unique tables; each appears in `services/` authoritative migration + `apps/*/db` generated mirror)
- Source of truth: `services/App-Shell/platform/app-registry/authorization-policy.json` + `permissions.yml`.
- NOTE: these scripts live at `apps/app-shell-app/platform-ops/scripts/quality/` and resolve from `process.cwd()` — run from repo root. CI (`.github/workflows/security.yml`) reaches them via `bun run repo:run security:*`, which works. `launch/package.json`'s bare `security:*` paths are stale.

## Enforcement architecture (reality)

- Identity re-resolved from DB membership per request: `AuthenticatedSessionResolver` → `SessionAuthService` → `AccessControlService.resolveAccessContext` (`services/App-Shell/app-shell/.../access/AccessControlService.kt:52`) reading `organization_memberships`/`workspace_memberships`; permissions from `permissions_json` or role defaults (`access/AccessModels.kt:59-79`). Org switching strictly validated (direct membership or agency child, `AccessControlService.kt:112-125`).
- **Layer A (LIVE):** services call `require*Access(session)` then scope queries by `session.organizationId/workspaceId`. This is the ONLY live tenant-isolation control.
- **Layer B (DORMANT):** Postgres RLS. `TenantAwareDataSource` off by default (`security/TenantAwareDataSource.kt:42`, `wa-aas.security.tenant-context.enabled=false`) and app connects as table owner (owner bypasses RLS; `RLS_TENANT_ISOLATION_DESIGN.md:24-28`, status DESIGN/NOT IMPLEMENTED). Even RLS'd tables are un-enforced today.

## Backend per-surface verdicts

| Surface | Verdict | Evidence |
|---|---|---|
| chat | ✅ Enforced | `chat-gateway/.../chat/ChatController.kt:48` `requireChatCapability` |
| crm | ✅ Enforced | `AirtableCrmFrontendController` `requireCrmReadAccess/WriteAccess` |
| finance | ✅ Enforced | `finance/FinanceService.kt:3643-3744` guards per mutation; `FinanceAccessPolicy.kt:30-65` |
| projects (reads) | ✅ Enforced | `AirtableProjectsFrontendController.kt:20,38` |
| artifact | ✅ Enforced | per-row `canAccessScope` (`ArtifactStoreController.kt:158-168`) |
| admin / agency / team / assets | ✅ Enforced | `OrganizationAdminController.kt:92`, `AgencyService.kt:53-117`, `TeamService.kt:89-185` |
| webhooks | ✅ By design | signature-verified; LeadCaravan single hardcoded tenant is stipulated |
| success/creative/product/legal/tech/game | N/A | 0 backend routes (catalog metadata only) |
| **service-run / workflow reads** | 🔴 **GAP** | see Gap 1 |
| **sandbox** | 🔴 **GAP** | see Gap 2 |

## Gaps (ranked)

1. **Cross-tenant read exposure on operator/service-run/workflow endpoints (highest).**
   `OperatorAccessService.requireReadAccess/requireWriteAccess` (`operations/OperatorAccessService.kt:15-25,108-127`) is satisfied by baseline member perms (`organization:view`, `content:view`…) — NOT the intended `service-run:read`/`workflow:read`/`admin:audit`. Queries are globally unscoped:
   - `GET /backend/service-runs/recent|status|outcomes` → `ServiceRunRepository.kt:626,542` no org filter; handlers `ServiceRunsController.kt:32,58` apply no `canAccessScope`. Leaks other tenants' org ids, service names, metadata, errors.
   - `GET /backend/workflows/outbox/status|dead-letters|…|run-refs/active` → `WorkflowOutboxStatusController.kt:24-89`, `WorkflowCommandOutboxRepository.kt:171` no org filter; leaks payload_json/error_message cross-tenant.
   - `requirePlatformAdminMfa` is a no-op for non-admins. RLS would have backstopped this — it's dormant. **Any authenticated member of any org can read these.**
2. **Sandbox endpoints ungated.** `sandbox/SandboxController.kt:27,36` — auth only; no `app.sandbox.access`/read gate despite sandbox being privileged in `authorization-policy.json`. Low sensitivity, missing gate.
3. **RLS gate red: all post-V121 tables lack policies.** V121 baseline (`shared/V121__add_rls_policy_baseline.sql`, 278 tables) was a snapshot; everything after missed RLS: finance V188/V192/V193/V235, crm signing V222/V223, legal litigation V196/V198, project collaboration V168 (authoritative `services/**/db/migration`; `apps/*/db` packs are generated mirrors, not Flyway sources). Not exploitable today (Layer B dormant; finance repos consistently scope `WHERE organization_id = ? AND workspace_id = ?`, e.g. `FinanceReadRepository.kt:625+`; crm-signing/legal/project-collab have NO runtime query layer yet — schema ahead of code). But the future `DB_USER` cutover will silently leave them un-backstopped. Guardrails doc still shows RLS 🟢 and the design doc understates drift as "~16 tables" vs 214 findings.
4. **Frontend: most subapp runtimes have no access gate.** No `middleware.ts` anywhere; shell gating (launchpad `canAccessRegistryApp`, `app-shell-sdk/src/index.ts:413`) is visibility-only. Gated: finance (`route-access.ts` `resolveFinanceRouteGateOutcome`, loop-safe), projects (role-aware read-only writes, `permissions.ts:109`). Ungated runtimes: crm, creative, customer-success, legal, product, tech, game, front-end.
5. **Finance UI write actions gated on connectivity, not permission.** `approvals.tsx:76` uses `useShellWriteActionGuard` (state-based); `canApproveFinance`/`canIngestFinance` (`route-visibility.ts:166,175`) have 0 UI usages. A `finance:view`-only user sees enabled approve buttons (backend rejects).
6. **Memory service trusts request workspaceId.** `memory/MemoryService.kt:135-169` — org pinned from session but workspace taken from body without membership check → cross-workspace within own org.
7. **CRM permission-admin hardcoded to one email.** `crm-app/.../PermissionsPage.tsx:37` `CRM_PERMISSIONS_ADMIN_EMAIL = "benjilee94@gmail.com"` (conjunctive narrowing, frontend-only; brittle).
8. **No CI check asserts endpoint guard coverage.** `quality:endpoints` / `quality:backend-actions` are drift-only inventories (self-documented as not proving authorization); catalog/bundle checks keep the *model* honest, not the routes. This is why gaps 1–2 pass CI.
9. **Workspace role catalog rendered verbatim from backend** (`TeamPage.tsx:428`) — no client-side guard against `owner` appearing in workspace scope (backend catalog is the only restriction; the check-role-bundles gate does assert owner not assignable in workspace catalog).

## Recommended fix order

1. Gate + org-scope service-run/workflow reads (require `service-run:read`/`workflow:read` or `platform.admin`; add `WHERE organization_id = ?` or `canAccessScope` per row).
2. Add sandbox permission gate.
3. Author RLS policies (or `-- wa-aas-rls-exception:` markers) for post-V121 tables in authoritative migrations; regenerate mirrors; flip guardrails flag meanwhile (RLS gate currently red).
4. Wire `canApproveFinance` into finance approvals UI; add minimal route gates to CRM (has a real backend surface).
5. Validate workspace membership in MemoryService.
6. Consider a guard-coverage gate (endpoint inventory already records auth classification — make `unclassified-review-required` fail).

## Remediation update — 2026-07-16

Finding 8's endpoint-classification portion is closed. The required `Endpoint
Inventory` security job now reaches
`check-backend-sitemap.mjs --fail-on-drift --fail-on-unclassified` through the
root command alias. Current source proof reports 432 controller annotations,
430 unique method/path routes, zero unclassified routes, zero unused access
decisions, and zero expired reviews. Nine intentional non-session routes are
classified in the owner-tagged, dated
`backend-endpoint-access-registry.json`; new unknown routes fail the strict gate.

The separate backend-action inventory is also current at 300 source files, but
it remains file/category evidence. Complete action-level permission and
resource/tenant-scope mapping is still open and should not be inferred from this
remediation.
