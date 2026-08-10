<!-- burn-phase: 2 (Core value) — set 2026-07-23 by checklist:phases --apply -->
# RBAC Hardening — 2026-07-11

Branch `security/rbac-hardening`. Source: `.agents/reports/data-security-compliance/RBAC_AUDIT_2026-07-11.md`.

## Gap #1 — operator/service-run/workflow cross-tenant reads (backend Kotlin)
- [ ] Add `requireServiceRunReadAccess` / `requireWorkflowReadAccess` to `OperatorAccessService` (platform.admin OR `service-run:read`/`workflow:read`; NOT baseline member perms)
- [ ] Add `resolveReadScope(session)` → Unrestricted (admin) / Organization(id) / None
- [ ] Org-scope `ServiceRunStore.recent/statusCounts/outcomeRollup` queries
- [ ] Org-scope workflow outbox store `statusCounts/deadLetterGroups/recentDeadLetters` + run-ref `active`
- [ ] Wire the new gate + scope into `ServiceRunsController` and `WorkflowOutboxStatusController` read endpoints; None → empty response
- [ ] DB-free unit tests for the gate + scope resolution

## Gap #2 — sandbox endpoints ungated (backend Kotlin)
- [ ] Add `requirePlatformAdmin` to `OperatorAccessService`; call it in `SandboxController` before the MFA step
- [ ] Unit test

## Gap #3 — RLS coverage red (SQL migrations)
- [ ] Author/regenerate RLS policies for all post-V121 flagged tables (finance/crm-signing/legal-litigation/project-collab) using the V121 GUC pattern, in a NEW Flyway migration in an authoritative location (scanner matches globally, so no need to edit applied migrations)
- [ ] `check-rls-policy-coverage.mjs` passes
- [ ] Flip guardrails flag for RLS coverage from 🟢 to reflect reality; note the dormant-RLS caveat

## Gap #4 — frontend gates + misc
- [ ] Wire `canApproveFinance`/`canIngestFinance` into finance approvals UI (currently connectivity-only)
- [ ] Add route access gates to subapps with real backend surfaces (CRM first)
- [ ] De-hardcode the CRM permissions-admin email
- [ ] `MemoryService`: validate request `workspaceId` against caller membership (backend Kotlin)

## Verify + land
- [ ] Backend module compiles + new unit tests pass
- [ ] Frontend `check-types` on touched apps
- [ ] `check-rls-policy-coverage.mjs`, `check-permission-catalog.mjs`, `check-role-bundle-permissions.mjs` green
- [ ] Scoped commit(s) — RBAC paths only (tree has unrelated sites work)
