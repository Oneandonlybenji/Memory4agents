# RBAC Role, App, And Tool Matrix

**Date:** 2026-07-17  
**Status:** Approved by `.agents/Scrolls/architecture/adrs/adr-2026-07-17-explicit-app-entry-and-permission-vocabulary.md`  
**Policy owners:** Security/Auth and Identity Platform

## Default organization role to app matrix

| Role | Default app entry | Default action level | Elevated-only |
|---|---|---|---|
| Owner | Chat, CRM, Customer Success, Finance, Projects, Creative, Product, Legal, Game | Read for every listed app; Chat member actions | Domain write/admin, Tech, Sandbox, platform administration |
| Admin | Same as owner | Same as owner | Same as owner |
| Manager | No default app entry from the organization bundle; workspace grants may add it | Chat manager capabilities do not by themselves open the Chat route | All app entry not supplied by a workspace; domain admin |
| Member | No default app entry from the organization bundle; workspace grants may add it | Chat member capabilities do not by themselves open the Chat route | All app entry not supplied by a workspace; domain write/admin |

## Default workspace role to app matrix

Every supported workspace role receives the nine baseline app-entry permissions and their least-privilege read permissions. App entry never implies write or admin authority.

| Role | Baseline apps | Baseline domain level | Additional default capabilities |
|---|---|---|---|
| Owner (runtime fallback only) | 9 baseline apps | Read | Workspace settings/members/content edit; Chat member |
| Admin | 9 baseline apps | Read | Workspace settings/members/content edit; Chat member |
| Manager | 9 baseline apps | Read | Workspace update/content edit; Chat manager |
| Member | 9 baseline apps | Read | Content edit; Chat member |
| Editor | 9 baseline apps | Read | Content edit; Chat member |
| Viewer | 9 baseline apps | Read | Content view; Chat read |

The nine baseline apps are Chat, CRM, Customer Success, Finance, Projects, Creative, Product, Legal, and Game. The paired read list is `crm:read`, `success:read`, `finance:view`, `projects:read`, `creative:read`, `product:read`, `legal:read`, and `game:read`; Chat uses `chat:read` from its role-specific bundle.

## Agency role matrix

| Agency role | Agency-console permissions | Acting-into-child mapping | Child app outcome |
|---|---|---|---|
| Owner | Read, manage, member-manage, create-child, child-access | Organization owner | Inherits organization-owner baseline apps/read |
| Admin | Read, manage, member-manage, create-child, child-access | Organization admin | Inherits organization-admin baseline apps/read |
| Manager | Read, child-access | Organization manager | No baseline app entry unless a child workspace membership supplies it |
| Member | Read | Organization member when child access is separately approved | No baseline app entry unless a child workspace membership supplies it |

Agency access is scoped to one active child organization. `agency:child:access` does not grant platform administration, Tech, Sandbox, or domain write/admin permissions.

## Platform and privileged app matrix

| Principal/grant | Admin | Tech | Sandbox | Other apps |
|---|---|---|---|---|
| `platform.admin` only | Allowed | Denied | Denied | No bypass |
| Platform admin + `app.tech.access` + `tech:read` + MFA | Allowed | Read allowed | Denied without Sandbox grants | Only explicit grants |
| Platform admin + `app.sandbox.access` + `sandbox:read` + MFA | Allowed | Denied without Tech grants | Read allowed | Only explicit grants |
| Tech/Sandbox admin action | Requires matching `tech:admin` / `sandbox:admin` and MFA | Explicit | Explicit | No implication |

## Tool policy matrix

| Tool family | Entry/read requirement | Tenant/owner model | Direct route |
|---|---|---|---|
| Sandbox catalog tools | `platform.admin` + `app.sandbox.access` + `sandbox:read` + MFA | Platform operator; called APIs repeat tenant/action policy | Registry/proxy and backend deny independently |
| Finance compatibility tools | Finance entry/read plus Sandbox privileged combination and MFA | Finance first hop, Sandbox final owner | Alias canonicalizes to Sandbox then rechecks |
| Projects/Product/Creative/Legal tools | Owning app entry + owning domain read | Organization/workspace membership; resource policy remains backend-owned | Owning app route policy |
| Workflow Builder | `app.crm.access` + `crm:read`; mutations require `crm:write` on backend | Organization/workspace; CRM API owns data | Shell-native tool policy plus CRM backend policy |
| Airtable operations | Platform admin + CRM app/admin + MFA | Platform operator; CRM/Airtable backend owns action | Shell-native privileged tool policy |
| Front-end Builder and Route Catalog | Explicit Sandbox or Tech privileged grants + MFA | Platform operator | Shell-native privileged tool policy |
| Media Organizer launcher | Authenticated/onboarded session | Local OS user/process owns filesystem and SQLite | Launcher only; no tenant-data backend grant |
| Driver License Renewal | Authenticated/onboarded session | Client-local state | Explicit auth-only policy |

Every individual record, including duplicates across categories, is materialized by `apps/app-shell-app/src/app-shell/security/tool-entitlements.ts` with stable test IDs and validated by `bun run security:app-tool-entitlements`.

## Grant classes and review

- Baseline: role-derived app entry/read; no expiry.
- Elevated: write/admin outside defaults; maximum 90 days.
- Temporary: task/incident grant; maximum 30 days.
- Break-glass: emergency grant; maximum 4 hours and immediate audit.

Non-baseline grants require owner, rationale, ticket, granted time, expiry, and review time. Security/Auth owns a 30-day privileged and agency review cadence. CI validates the policy and rejects expired or malformed active grant/exception records through `services/App-Shell/platform/app-registry/elevated-access-policy.json`.

## Persisted-membership migration

`services/chat/chat-gateway/src/main/resources/db/migration/platform/V264__align_canonical_rbac_membership_grants.sql` preserves existing elevated permissions, replaces retired CRM/Finance aliases, and adds paired baseline app-entry/read grants to the persisted organization owner/admin and supported workspace-role rows. It does not broaden organization manager/member defaults.
