# RBAC Apps And Tools Remediation Strategy

**Date:** 2026-07-17  
**Status:** Proposed execution strategy  
**Primary owners:** Security/Auth, App Shell, application owners, Tooling/Platform, Data Platform

## Artifact Chain

- Evidence index: [RBAC app and tool index](../indexes/RBAC_APP_TOOL_INDEX_2026-07-17.md)
- Readiness report: [RBAC apps and tools readiness report](../../../reports/data-security-compliance/RBAC_APPS_TOOLS_READINESS_REPORT_2026-07-17.md)
- Execution checklist: [RBAC apps and tools remediation checklist](../../../Scrolls/checklists/rbac-apps-tools-remediation-checklist-2026-07-17.md)
- Umbrella control record: [RBAC, RLS, and resource ownership checklist](../../../Scrolls/checklists/rbac-rls-resource-ownership-checklist.md)

## Objective

Make every indexed app and tool answer the same authorization question at every boundary: may this principal perform this action on this tenant-scoped resource through this route?

The target is not merely a filtered launchpad. Completion requires a shared permission vocabulary, deterministic role grants, route and catalog metadata, repeated server-side enforcement, tenant isolation, and retained negative proof.

## Operating Principles

1. The backend repeats authorization. Shell visibility and client routing are never the final control.
2. Access and visibility are separate decisions. Hidden routes must still deny direct requests.
3. Permissions describe actions, not screens. App-entry permissions may gate navigation, while read/write/admin permissions gate operations.
4. One canonical vocabulary feeds catalogs, bundles, policies, tests, and documentation.
5. Platform-administrator bypass behavior is explicit, narrow, and tested; it is never an accidental early return.
6. Tenant and resource ownership checks remain mandatory after a role check succeeds.
7. Source, static guardrail, backend, database, browser, and deployed proof are recorded separately.
8. New grants default to least privilege and require an owner, rationale, and review path.

## Target Authorization Contract

Each app and tool should resolve to a typed entitlement record containing:

- stable resource identifier and canonical route;
- route aliases or redirect sources;
- owning team, app, and backend service;
- entry permission;
- action permissions for read, create, update, delete, export, execute, and administer as applicable;
- tenant and resource-ownership policy;
- platform-administrator and MFA behavior;
- direct-route behavior;
- server-side policy implementation; and
- positive and negative test identifiers.

The shell, subapps, APIs, catalog UI, and verification scripts should consume or validate the same contract instead of maintaining parallel permission spellings.

## Execution Sequence

### Phase 0 - Freeze The Baseline

**Goal:** Preserve the current inventory and prevent new unindexed surfaces.

- Register the RBAC index, report, strategy, and checklist in the generated documentation indexes.
- Add a deterministic inventory check for app entries, tool placements, canonical routes, and aliases.
- Assign one owner to every app and tool entitlement record.
- Require new app/tool manifests to declare their authorization contract before route registration.

**Exit gate:** The 12 app entries, 125 expanded placements, and 120 unique tool routes are reproducible from source, with no orphan owner or route.

### Phase 1 - Close P0 App Boundaries

**Goal:** Ensure direct backend requests match intended app access.

- Add uniform backend app-entry and action policies for Legal, Tech, and Game.
- Reconcile CRM `crm:read` versus `crm:view` and Finance `finance:read` versus `finance:view` with an explicit migration or compatibility policy.
- Decide whether platform administrators bypass app-entry permissions globally, selectively, or never.
- Apply that decision consistently to Sandbox and Tech, including MFA requirements.
- Add allow and deny tests for every changed policy.

**Exit gate:** Shell, direct subapp, and direct API tests return the same allow/deny decision for the P0 apps, and every privileged boundary has a negative test.

### Phase 2 - Make The Control Plane Complete

**Goal:** Make declared permission and role policy machine-checkable.

- Generate or validate permission constants from one catalog.
- Expand the role-bundle verifier from the 10 organization/workspace bundles to all 14 declared bundles, including agency roles.
- Restore the identity-surface check to the current command registry and CI path.
- Restore or deliberately replace the missing root aliases for permission and role-bundle checks.
- Fail on unknown permissions, unknown bundles, unowned privileged grants, and expired exceptions.

**Exit gate:** One documented root command runs all RBAC catalog, bundle, identity, and RLS checks, and all declared bundle families are covered.

### Phase 3 - Establish Tool Entitlements

**Goal:** Move tool authorization from catalog convention to explicit policy.

- Merge the rendered Tools catalog, hidden workbench inventory, shell-native tools, and route variants into one typed entitlement registry.
- Canonicalize the five rendered-only route variants and document redirect behavior.
- Add entry and action permissions for shell-native tools based on actual risk, not catalog location.
- Filter or annotate the Tools page from the entitlement registry while retaining direct-route denial.
- Require every backend-powered tool to name its server-side policy and tenant scope.

**Exit gate:** Every one of the 120 unique tool routes has a canonical owner, entitlement, direct-route policy, and server-side enforcement statement.

### Phase 4 - Reconcile Roles And Defaults

**Goal:** Make role outcomes intentional and reviewable.

- Produce a role-to-app and role-to-tool matrix for organization, workspace, agency, and platform-admin roles.
- Reconcile Finance entry/read defaults and any other app whose registry access differs from the default grants.
- Define how persisted memberships are backfilled when bundle definitions change.
- Separate default grants from elevated, temporary, or break-glass grants.
- Add expiry and review requirements for elevated access.

**Exit gate:** Every default role has an approved least-privilege matrix, migration behavior, and deterministic test fixture.

### Phase 5 - Prove Every Boundary

**Goal:** Demonstrate that the model works beyond source inspection.

- Run a multi-role shell visibility and route-access matrix.
- Test direct subapp URLs independently of the shell.
- Test direct backend APIs for missing permission, wrong tenant, wrong resource owner, and expired elevation.
- Run representative negative database queries for tenant-scoped resources.
- Verify MFA denial and success paths for privileged Sandbox and Tech operations.
- Retain browser evidence for canonical routes, aliases, redirects, and unauthorized states.
- Run the same critical matrix on a named deployed host.

**Exit gate:** Evidence exists for each proof lane, with environment, role, route, expected result, actual result, and artifact path.

### Phase 6 - Ratchet And Operate

**Goal:** Keep the repaired system from drifting.

- Block new app/tool routes that lack entitlement metadata and negative tests.
- Diff permission, bundle, and route changes in CI.
- Track exceptions with owner, reason, expiry, and compensating control.
- Review privileged and agency grants on a defined cadence.
- Regenerate the RBAC index as part of the owning manifest workflow.

**Exit gate:** Drift creates an actionable CI failure, and every exception is owned and time-bounded.

## Ownership Matrix

| Workstream | Accountable owner | Required partners |
|---|---|---|
| Permission vocabulary and platform-admin semantics | Security/Auth | App Shell, backend platform |
| App registry and route enforcement | App Shell | Individual app owners |
| Legal, Tech, and Game backend policies | Respective app owners | Security/Auth |
| CRM and Finance vocabulary migrations | CRM and Finance owners | Security/Auth, data owners |
| Tool entitlement registry | Tooling/Platform | Sandbox, App Shell, tool owners |
| Role bundles and membership migration | Identity Platform | Workspace and agency owners |
| Tenant and resource isolation | Data Platform | Service owners, Security/Auth |
| Browser and deployed proof | Quality/Release | App owners, Security/Auth |

## Verification Model

| Proof lane | Minimum evidence |
|---|---|
| Source contract | Generated inventory and zero unknown entitlement references |
| Static guardrails | Permission, bundle, identity-surface, and RLS checks pass from the canonical root command |
| Backend policy | Positive and negative tests for app entry and each privileged action |
| Database isolation | Cross-tenant and wrong-owner operations are denied for representative resources |
| Route runtime | Shell and direct subapp routes agree for every tested role |
| Browser | Visible, hidden, forbidden, MFA-required, and redirect states are captured |
| Deployed host | Critical matrix passes on an explicitly named environment and revision |

## Completion Definition

This strategy is complete only when:

- all 12 registry apps and all 120 unique tool routes have typed entitlement records;
- permission names are canonical across catalog, bundles, frontend, backend, and tests;
- Legal, Tech, Game, CRM, Finance, and Sandbox P0 decisions are enforced and negatively tested;
- all declared role-bundle families and the identity surface are checked in CI;
- tenant and resource-owner denial is proven for representative app and tool operations;
- shell, direct-route, API, browser, and deployed-host matrices are retained; and
- the linked checklist contains no open implementation or proof rows.

