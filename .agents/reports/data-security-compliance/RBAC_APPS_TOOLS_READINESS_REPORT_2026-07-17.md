# RBAC Apps And Tools Readiness Report

**Date:** 2026-07-17  
**Status:** Source audit complete; remediation and runtime proof open  
**Checkout:** `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/59a2b3d09e2b06a3c384de4b3156267844d4b0e923da6f9da4313fa86dd07fa8`

## Artifact Chain

- Evidence index: [RBAC app and tool index](../../knowledge-base/Scrolls/indexes/RBAC_APP_TOOL_INDEX_2026-07-17.md)
- Related ownership index: [All apps and tools data model index](../../knowledge-base/Scrolls/indexes/ALL_APPS_TOOLS_DATA_MODEL_INDEX_2026-07-16.md)
- Related route index: [Tools page ownership index](../../knowledge-base/Scrolls/indexes/TOOLS_PAGE_OWNERSHIP_INDEX_2026-07-16.md)
- Remediation strategy: [RBAC apps and tools remediation strategy](../../knowledge-base/Scrolls/strategies/rbac-apps-tools-remediation-strategy-2026-07-17.md)
- Execution record: [RBAC apps and tools remediation checklist](../../Scrolls/checklists/rbac-apps-tools-remediation-checklist-2026-07-17.md)
- Umbrella control record: [RBAC, RLS, and resource ownership checklist](../../Scrolls/checklists/rbac-rls-resource-ownership-checklist.md)

## Executive Verdict

The repository has a credible central RBAC foundation, but it is not yet a uniformly enforced app-and-tool authorization system.

The shell route model, permission catalog, role bundles, backend capability policies, and tenant RLS controls provide useful layers. The main readiness gap is consistency: route visibility, direct-route access, backend authorization, permission names, tool entitlements, and verifier coverage do not yet derive from one contract. A user can therefore encounter different answers depending on whether access is evaluated by the shell, a subapp, a backend route, or a catalog UI.

The highest-priority issues are:

1. Legal, Tech, and Game do not have uniform backend app-level permission enforcement comparable to the stronger app policies.
2. CRM and Finance use permission names that differ between catalog/default-grant sources and backend policy sources.
3. `platform.admin` behaves as a universal shell app-access override, while Sandbox policy also advertises explicit permission and MFA requirements.
4. Tool routes are inventoried across multiple catalogs but lack a shared per-tool entitlement contract and uniform server-side enforcement.
5. Identity-surface verification is not runnable from the current root command registry, and the role-bundle verifier does not cover all declared agency bundles.

This report does not claim production readiness. Source and static guardrail evidence is available; authenticated multi-role runtime, direct API, database denial, browser, and public-host proof remains open.

## Scope And Inventory

| Surface | Count | What was assessed |
|---|---:|---|
| App registry entries | 12 | Admin plus 11 workspace apps |
| Baseline default app grants | 9 | Chat, CRM, Success, Finance, Projects, Creative, Product, Legal, and Game |
| Rendered Tools catalog placements | 102 | 97 unique routes: 88 Sandbox and 14 workspace/shell placements |
| Expanded tool/workbench placements | 125 | 120 unique routes: 97 Sandbox and 28 workspace/shell placements |
| Rendered-only route variants | 5 | Alternate or redirected catalog entries requiring canonicalization |
| Required permission catalog entries | 49 | Current focused permission-catalog verifier baseline |
| Declared role bundles | 14 | Four organization, six workspace, and four agency bundles |
| Role bundles covered by current verifier | 10 | Organization and workspace bundles only |
| Tenant-scoped tables in the RLS gate | 496 | Checked across 262 SQL files with 33 approved exceptions |

Counts are derived from the exact checkout named above. The [RBAC app and tool index](../../knowledge-base/Scrolls/indexes/RBAC_APP_TOOL_INDEX_2026-07-17.md) is the canonical detailed inventory for this report.

## Readiness By Layer

| Layer | Verdict | Evidence | Main gap |
|---|---|---|---|
| Permission vocabulary | Partial | Central catalog and focused verifier exist | CRM and Finance naming drift; tool vocabulary is incomplete |
| Role bundles | Partial | Organization and workspace bundles are verified | Agency bundles are declared but not covered by the focused verifier |
| Shell app access | Partial | Registry routes use a central access evaluator | Platform-admin override semantics differ from explicit app requirements |
| App UI visibility | Partial | Registry-driven apps can be hidden or gated | Visibility is not proof of direct-route or backend denial |
| Backend app enforcement | Mixed | Chat, Projects, Creative, Product, and Sandbox have material policy enforcement | Legal, Tech, and Game lack uniform app-level checks; CRM/Finance vocabulary drifts |
| Tool catalog access | Weak | Tool routes and owners are enumerable | Catalog entries do not share a complete entitlement schema |
| Tool backend enforcement | Mixed | Some native tools repeat session, platform-admin, or data-operation checks | Many routes rely on session/onboarding or destination policy rather than explicit tool permission |
| Tenant isolation | Static gate passes | `security:rls` checks authoritative tenant tables and exceptions | Direct negative database proof for the indexed surfaces was not collected |
| Runtime and browser proof | Open | No multi-role authenticated matrix was run | Shell, direct URL, direct API, and public-host behavior remain unproven |

## App Findings

### Stronger policy surfaces

- Chat uses capability-oriented backend authorization and is the strongest reference for separating read, write, and administrative actions.
- Projects, Creative, and Product have meaningful backend policies that can serve as templates for weaker app boundaries.
- Sandbox backend policy requires platform administration, explicit Sandbox access, and MFA, providing a strong target contract even though shell semantics still need reconciliation.

### Partial or drifting surfaces

- CRM checks `crm:view` and `crm:write` in backend policy while catalog/default-grant sources use `crm:read`. The policy must accept an intentional compatibility alias or converge on one generated vocabulary.
- Finance advertises `finance:read` but backend policies use `finance:view` plus granular permissions. The route, catalog, bundles, backend, and tests need one canonical mapping.
- Success relies on broader workspace/customer-success context and needs the same route-to-backend matrix used for other apps.

### App-level enforcement gaps

- Legal requires a uniform backend `app.legal.access` boundary and action-level read/write/admin checks.
- Tech requires an explicit decision on whether platform administration alone is sufficient or whether `app.tech.access` and MFA are mandatory at every entry boundary.
- Game needs backend app-access enforcement rather than relying on shell visibility or ordinary session checks.

## Tool Findings

The tool fleet is larger than the rendered Tools page. The expanded inventory includes hidden workbenches, shell-native routes, Sandbox-hosted utilities, and route variants. This matters for authorization because a filtered catalog cannot secure an unlisted direct URL.

The current catalogs are useful for discovery and ownership, but they do not consistently express:

- a stable tool identifier;
- canonical route and aliases;
- owning app and backend service;
- required app permission;
- required action permission;
- tenant scope;
- platform-admin and MFA requirements;
- direct-route policy;
- server-side policy owner; and
- negative-test identifier.

Until those fields are centralized and enforced, the tool page should be treated as navigation, not as an authorization boundary.

## Risk Register

| Priority | Risk | Consequence | Required response |
|---|---|---|---|
| P0 | Missing uniform backend app checks for Legal, Tech, and Game | Direct requests may not match shell intent | Add backend policies and negative tests |
| P0 | CRM and Finance permission-name drift | Legitimate users can be denied or unintended aliases can persist | Establish canonical names and compatibility plan |
| P0 | Platform-admin override conflicts with explicit app requirements | Sandbox/Tech access semantics can be bypassed at the shell layer | Decide and encode one override policy |
| P0 | Identity-surface gate is not runnable from the current command registry | Auth-boundary regressions can escape the intended gate | Restore command registration and CI execution |
| P1 | Agency bundles are not checked by the role-bundle verifier | Declared roles can drift without detection | Expand the verifier to all declared bundle families |
| P1 | Tool catalogs lack explicit entitlement metadata | UI filtering and backend enforcement cannot share a contract | Create a typed tool-entitlement registry |
| P1 | Shell-native tools mostly rely on session/onboarding checks | Direct tool access may be broader than intended | Assign explicit tool/action policies and repeat them server-side |
| P1 | Root security aliases do not expose all working repo-run gates | Developers can run a misleading or missing command | Restore aliases or document one canonical invocation |
| P1 | Direct subapp ingress is not covered by a multi-role matrix | Shell gating may be bypassed by direct URLs | Test shell, subapp, and API entry independently |
| P2 | No authenticated browser/public-host proof was collected | Source readiness can be mistaken for deployed readiness | Run and retain environment-specific evidence |

## Verification Evidence

| Command or check | Result on 2026-07-17 | Proof lane |
|---|---|---|
| App/tool inventory parser | Pass: 125 placements, 125 unique placements, 120 unique routes | Source inventory |
| `bun run repo:run security:permission-catalog` | Pass: 49 required entries | Static permission guardrail |
| `bun run repo:run security:role-bundles` | Pass: 10 checked bundles | Static role guardrail, partial family coverage |
| `bun run security:rls` | Pass: 496 tenant-scoped tables, 262 SQL files, 33 approved exceptions | Static database-policy guardrail |
| `bun run security:permission-catalog` | Fail: root alias missing | Root command contract |
| `bun run security:role-bundles` | Fail: root alias missing | Root command contract |
| `bun run repo:run security:identity-surface` | Fail: command absent from moved-command registry | Identity-surface guardrail |
| `bun run index:check:write` then `bun run index:check` | Pass: 219 cataloged indexes; RBAC index registered | Documentation structure |
| `bun run strategy:report:index` | Pass: readiness report linked to two active checklists | Report execution tracking |
| `bun run repo:run strategy:doc-index:write` | Pass: remediation strategy registered and linked | Strategy execution tracking |
| `bun run checklists:refresh` | Incomplete: two runs produced no progress and were stopped after more than four minutes | Canonical checklist RYG registration remains open |

## Proof Not Yet Collected

- Authenticated shell access for each default role.
- Direct subapp URL denial for unauthorized roles.
- Direct backend API denial for unauthorized or cross-tenant principals.
- Negative database queries proving tenant isolation for representative app resources.
- MFA-required behavior for Sandbox and any Tech administrative route.
- Browser visibility and redirect behavior across all tool route variants.
- Deployed or public-host behavior on a named environment.

## Recommendation

Proceed with the linked [remediation strategy](../../knowledge-base/Scrolls/strategies/rbac-apps-tools-remediation-strategy-2026-07-17.md) in ordered phases. Do not start by adding scattered route conditions. First establish one canonical app/tool entitlement vocabulary, close the P0 backend gaps, make the static gates complete and runnable, and then prove the same decisions through shell, direct URL, API, database, browser, and live-host lanes.
