# RBAC And RLS Setup Hardening Strategy

**Date:** 2026-08-03
**Status:** Proposed execution strategy
**Primary owners:** Security/Auth, App Shell, Data Platform, application owners, QA/Release

## Artifact Chain

- Source trace report: [RBAC and RLS setup trace](../../../reports/data-security-compliance/RBAC_RLS_SETUP_TRACE_2026-08-03.md)
- Prior readiness report: [RBAC apps and tools readiness report](../../../reports/data-security-compliance/RBAC_APPS_TOOLS_READINESS_REPORT_2026-07-17.md)
- Prior remediation strategy: [RBAC apps and tools remediation strategy](./rbac-apps-tools-remediation-strategy-2026-07-17.md)
- Umbrella checklist: [RBAC, RLS, and resource ownership checklist](../../../Scrolls/checklists/rbac-rls-resource-ownership-checklist.md)
- Execution checklist: [RBAC and RLS setup hardening checklist](../../../Scrolls/checklists/rbac-rls-setup-hardening-checklist-2026-08-03.md)

## Objective

Move the current RBAC/RLS setup from source-understood to operationally proven. Completion means app entry, backend action authorization, tenant row isolation, and privileged access behavior produce the same allow/deny answer across shell routes, direct URLs, backend APIs, database reads, browser sessions, Docker runtime, and deployed hosts.

This strategy is intentionally narrower than the July app/tool remediation strategy. It focuses on the live setup traced on 2026-08-03:

- cataloged permissions and role bundles;
- membership-backed `AuthenticatedSession` resolution;
- active tenant context and agency account switching;
- App Shell proxy route checks;
- backend domain policies;
- RLS GUC stamping and identity-table exemptions; and
- the proof lanes still open in the source report.

## Operating Rules

1. Treat `permissions.yml`, `apps.yml`, `authorization-policy.json`, `AccessModels.kt`, and `AccessControlService.kt` as the control spine.
2. Keep app-entry permission, action permission, tenant scope, and resource ownership as separate decisions.
3. Backend policies repeat authorization even when the shell already filtered navigation.
4. RLS is a database isolation layer, not a substitute for RBAC.
5. Identity/bootstrap tables remain application-layer scoped unless a new pre-tenant design is approved.
6. Platform-admin behavior is explicit at each boundary; do not infer a bypass from role labels.
7. Static source checks, local runtime, browser proof, direct API proof, database readback, Docker provenance, and deployed/public proof are separate closure gates.

## Target Contract

Every protected app, tool, backend action, and tenant table should resolve to a record containing:

- owning module and owner;
- route or API endpoint;
- app-entry permission;
- action permission;
- required feature flag;
- tenant scope;
- resource-owner rule;
- platform-admin behavior;
- MFA behavior where relevant;
- frontend route state;
- backend policy class or function;
- RLS policy shape or explicit bootstrap exception;
- positive test; and
- negative test.

The target is a joinable contract. A future auditor should be able to answer, for one route or table, exactly which role can reach it, which permission gates the action, which tenant rows can be read, and which test proves denial.

## Phase 0 - Freeze The Current Source Baseline

**Goal:** Prevent ambiguity before changing behavior.

- Confirm the 2026-08-03 setup report stays current with the files it cites.
- Re-run the static gate: `bun run security:rbac`.
- Capture the output as evidence, including any failure text, in an evidence report or checklist note.
- Diff current registry behavior against older RBAC reports, especially platform-admin bypass language.
- Decide whether the new strategy supersedes, supplements, or narrows the older July remediation strategy.

**Exit gate:** The source report, this strategy, and the static RBAC command output are linked from the umbrella checklist with no stale “green” claims.

## Phase 1 - Make Static RBAC Checks Authoritative

**Goal:** Ensure the command surface catches drift before runtime work starts.

- Verify `security:permission-catalog` covers every `apps.yml` permission and every required entitlement vocabulary entry.
- Verify `security:role-bundles` covers all declared organization, workspace, and agency bundles.
- Verify `security:identity-surface` is present and runnable from the root command.
- Verify `security:app-tool-entitlements` covers shell-native tools, hidden workbenches, direct routes, and aliases.
- Verify `security:privileged-grants` fails any unowned or default privileged grant.
- Keep `security:rls` separate from runtime RLS enforcement claims.

**Exit gate:** `bun run security:rbac` passes from the checkout root, and failures are actionable by file path and permission id.

## Phase 2 - Prove Session And Tenant Context

**Goal:** Prove the resolved session is the only source of effective grants.

- Create fixture users for default organization owner/admin/manager/member roles.
- Create fixture users for default workspace owner/admin/manager/member/editor/viewer roles.
- Create fixture users for platform admin, agency owner/admin/manager/member, inactive access status, and missing active workspace context.
- Assert `AuthenticatedSession` exposes only active organization/workspace grants as effective permissions.
- Assert membership summaries remain switcher metadata, not active grants.
- Assert agency child-account switching pins active organization and selects a valid workspace or fails closed.
- Assert `AuthenticatedSessionResolver.publishTenantContext` stamps `platformAdmin = false` for app sessions.

**Exit gate:** Unit or integration tests prove active-context grants, inactive-account denial, agency switch behavior, and tenant-context publication.

## Phase 3 - Align Shell And Direct Route Gates

**Goal:** Ensure route entry matches registry policy.

- Build a role-by-app matrix for Admin, Chat, CRM, Success, Finance, Projects, Creative, Product, Legal, Tech, Sandbox, and Game.
- Test launchpad visibility separately from direct URL access.
- Test direct app URLs for missing session, disabled app, missing active workspace, missing app-entry permission, missing domain read permission, missing MFA, and local-dev bypass disabled.
- Verify `canAccessRegistryApp` semantics are intentional: every listed `requiredPermissions` entry is required unless a wrapper deliberately grants more permissions.
- Verify CRM requires both `app.crm.access` and `crm.enabled` where the workspace registry applies feature flags.

**Exit gate:** Shell navigation, direct app URLs, route redirects, locked app states, and denial telemetry agree for each fixture role.

## Phase 4 - Close Backend Action Gaps

**Goal:** Make every protected backend action deny independently of the shell.

- Inventory controllers that only call `requireSession` and classify whether they need action-level permission checks.
- For each app, map read/write/admin or domain-specific permissions to backend policy functions.
- Prioritize Legal, Tech, Game, Success, Creative, Product, CRM, Finance, Chat, Projects, and Sandbox based on exposed write/admin actions.
- Add negative API tests for missing app-entry permission.
- Add negative API tests for missing action permission.
- Add cross-tenant and wrong-resource tests for direct object IDs.
- Keep operator/platform actions behind platform-admin and MFA policy, not ordinary workspace role labels.

**Exit gate:** Every protected backend route has a documented access class, policy owner, positive test, and negative test.

## Phase 5 - Turn RLS From Static Coverage Into Enforcement Proof

**Goal:** Prove tenant-scoped rows are hidden when the enforcing database role is used.

- Verify `wa-aas.security.tenant-context.enabled=true` in a staging/test harness.
- Run database tests with the non-owner RLS-restricted role; do not rely on table-owner behavior.
- For representative app resources, prove tenant A cannot select, insert, update, or delete tenant B rows by direct ID.
- Include tables scoped by organization, workspace, user, creator, actor, owner, service run, artifact, and workflow where applicable.
- Verify identity/bootstrap RLS exemptions are covered by application-layer scoped lookups and negative tests.
- Verify background jobs and service-run/workflow execution either receive tenant context or use an explicit service identity.

**Exit gate:** Restricted-role tests prove negative database isolation for representative resource families, and identity/bootstrap exceptions are explicitly tested at the app layer.

## Phase 6 - Prove Runtime And Browser Behavior

**Goal:** Validate that source policy is what the running system serves.

- Confirm Docker bind mounts point to the exact checkout before trusting runtime behavior.
- Start or reuse the canonical local stack and record container names, images, working directories, and mounted source paths.
- Run authenticated browser checks for allowed, locked, denied, disabled, and MFA-required app states.
- Run unauthenticated direct URL checks and confirm login redirects or public exceptions.
- Run backend API checks through the same proxy path the browser uses.
- Capture evidence paths for screenshots, HTTP statuses, denial payloads, and relevant logs.

**Exit gate:** Local runtime evidence proves the exact source state, route behavior, API denial, and browser UX for the fixture matrix.

## Phase 7 - Prove Deployed/Public Behavior

**Goal:** Avoid confusing local success with production readiness.

- Identify the deployed host, revision, and runtime source.
- Repeat the critical route/API/browser denial matrix on the named host.
- Verify local-dev bypass flags are off in the public container.
- Verify no forged `x-wa-aas-*` trust headers survive through the public route.
- Verify platform-admin plus MFA behavior for Tech/Sandbox/Admin on the named environment.
- Record public proof separately from source and local Docker proof.

**Exit gate:** Public-host evidence matches the local authorization matrix or records explicit environment differences.

## Phase 8 - Ratchet The Workflow

**Goal:** Keep the system caught up after this strategy lands.

- Require every new protected route to declare app-entry, action permission, tenant scope, and policy owner.
- Require every tenant table to land with RLS coverage or an owner-tagged bootstrap/global exception.
- Require every new app/tool entitlement to include a direct-route negative test.
- Add expiring exception metadata for any compatibility alias or temporary elevated grant.
- Regenerate strategy/checklist/report indexes after durable artifact changes.
- Refresh the RBAC setup report when catalog, role bundle, session context, proxy, or RLS bridge behavior changes.

**Exit gate:** New drift fails in CI or appears as an owned, dated checklist row before release.

## Prioritized First Five Tasks

1. Run `bun run security:rbac` and record exact output against the 2026-08-03 checkout.
2. Add or update tests proving active-session grants exclude inactive memberships and switcher-only memberships.
3. Build the role-by-app direct route matrix for the 12 registry apps.
4. Add representative backend negative API tests for missing app-entry and missing action permissions.
5. Build restricted-role RLS tests for one organization-scoped table, one workspace-scoped table, one user-scoped table, and one bootstrap-exempt identity table.

## Proof Ledger

| Lane | Required artifact |
| --- | --- |
| Static | `bun run security:rbac` output with timestamp and checkout path |
| Session | Unit/integration test names proving active context and agency switching |
| Shell route | Role-by-app route matrix with expected/actual redirect or allow state |
| Backend API | Negative API test report for missing permission, wrong tenant, wrong owner |
| Database | Restricted-role SQL/test output proving cross-tenant denial |
| Browser | Screenshot or Playwright report for allowed, denied, locked, and MFA states |
| Docker | Container/mount/source provenance record |
| Public host | Named host, revision, route/API/browser proof |

## Stop Rules

- Do not mark RBAC complete from source inspection alone.
- Do not mark RLS complete from generated policy presence alone.
- Do not treat a shell-visible or shell-hidden app as backend authorization proof.
- Do not weaken identity/bootstrap table scoping to make RLS simpler.
- Do not grant `platform.admin`, `app.tech.access`, or `app.sandbox.access` through default tenant role bundles.
- Do not run destructive data cleanup or production payment flows as authorization proof.

## Completion Definition

This strategy is complete when:

- the static RBAC gate passes from the root command surface;
- session, agency, and active tenant context behavior are test-proven;
- all 12 app registry entries have direct-route proof for representative roles;
- protected backend actions have positive and negative permission tests;
- restricted-role database tests prove representative tenant isolation;
- identity/bootstrap RLS exemptions are covered by application-layer tests;
- local Docker/browser proof and public-host proof are stored in separate evidence lanes; and
- the umbrella RBAC/RLS checklist links the final evidence without open P0 proof gaps.
