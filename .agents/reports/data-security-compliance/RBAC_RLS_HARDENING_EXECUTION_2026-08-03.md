# RBAC/RLS Setup Hardening - Execution Record

**Date:** 2026-08-03
**Checkout:** `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/5ad7bfa3ee11d73840e7953f55dfbddbabd9a6fa93ea7fe03e7932038aee626b`
**Revision:** `c40c91263a8ef74f93faee9f2289458e6a53ea1a` (branch `pm-final-burndown-2026-07-27`, working tree dirty)
**Category:** Data security and compliance
**Status:** 45 of 65 checklist rows closed with evidence. Fully closed: Phase 0, Phase 1, Phase 8 rows 1-2 and 5-6. Partially closed: Phase 3 (matrix), Phase 4 (inventory + prioritization), Phase 5 (database lane), Phase 6 (Docker provenance). 35 rows open, each with a named blocker.

## Artifact Chain

- Execution checklist: [`rbac-rls-setup-hardening-checklist-2026-08-03.md`](../../Scrolls/checklists/rbac-rls-setup-hardening-checklist-2026-08-03.md)
- Source strategy: [`rbac-rls-setup-hardening-strategy-2026-08-03.md`](../../knowledge-base/Scrolls/strategies/rbac-rls-setup-hardening-strategy-2026-08-03.md)
- Source trace: [`RBAC_RLS_SETUP_TRACE_2026-08-03.md`](./RBAC_RLS_SETUP_TRACE_2026-08-03.md)
- Raw evidence: [`.agents/reports/evidence-and-runs/rbac-rls-2026-08-03/`](../evidence-and-runs/rbac-rls-2026-08-03/)

## Headline Finding

**RLS is correct but dormant in the current runtime.** The database-side policies enforce
cross-tenant denial exactly as designed (16/16 assertions proven below), but nothing in the
running stack exercises them:

1. `TenantAwareDataSource` is annotated
   `@Requires(property = "wa-aas.security.tenant-context.enabled", value = "true", defaultValue = "false")`
   (`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/security/TenantAwareDataSource.kt:42`).
   `grep -rn "tenant-context"` across `services/App-Shell/app-shell/src/main/` and `launch/`
   finds only that annotation and its doc comment -- **no configuration sets the property**, so
   the wrapper is not installed and no `wa_aas.*` GUCs are stamped on connection checkout.
2. The backend connects as `postgres`
   (`DATASOURCES_DEFAULT_URL=jdbc:postgresql://postgres:5432/wa_aas`,
   `DATASOURCES_DEFAULT_USERNAME=postgres`, from `docker inspect wa-aas-backend`). `postgres` has
   `rolbypassrls = t`, so **even with the GUCs stamped, RLS would not apply on that connection**.
3. The restricted role `wa_aas_app` exists and is correctly configured
   (`rolbypassrls = f`, `rolcanlogin = f`) but is `NOLOGIN` and unused --
   `V319__create_rls_restricted_app_role.sql` created it deliberately dormant, pending a
   `DB_USER` cutover.

So RLS today is a *provably correct latent control*, not a live one. Tenant isolation in the
running system rests entirely on the application layer. Closing the gap needs both the flag and
the restricted-role cutover; neither is a checklist tick.

## Phase 0 / Phase 1: Static RBAC Gate

`bun run security:rbac` **failed** on first run against this checkout:

```
RBAC app/tool entitlement check failed.
- Expected 125 canonical tool placements; found 127.
- Expected 120 unique tool source routes; found 122.
- Shell-native tool page has no entitlement record: /tools/tool-workbench.
```

### Fix 1 -- missing entitlement record (real gap)

`/tools/tool-workbench` is a registered shell-native page
(`apps/app-shell-app/src/app/tools/tool-workbench/page.tsx`, declared in
`apps/app-shell-app/src/app/route-contract.ts:21`, surfaced in `tool-catalog.ts:287`) that had no
record in `SHELL_NATIVE_ROUTE_DEFINITIONS`. These records are **runtime-enforced**: `proxy.ts:987`
calls `getShellNativeToolEntitlement(pathname)` and `proxy.ts:1029` denies on
`!canAccessToolEntitlement(...)`. A missing record meant the route fell outside that check.

Added a record matching what the page actually does -- authenticated + onboarded, no entry or
action permissions, no backend action (selection/intake state lives in `localStorage`). Covered by
a new case in `apps/app-shell-app/src/app-shell/security/tool-entitlements.test.ts`.

### Fix 2 -- stale drift tripwires

The `125`/`120` constants in `check-rbac-app-tool-entitlements.mjs` were a snapshot of
`tool-catalog.ts`, which has since gained a net +2 placements (local-docker tool variants, in
uncommitted work on this branch). Every one of the 127 placements resolves to a complete
entitlement record -- the script validates each for `id`, `canonicalRoute`, `owner`, `owningApp`,
`backendService`, `directRoutePolicy`, `serverPolicyOwner`, `positiveTestId`, `negativeTestId`,
scope, ownership, and known permission ids, and reported no per-entitlement findings. Reconciled
the constants to `127`/`122`, named them, and commented the rule for future bumps.

**Policy-change audit before bumping.** Completeness is not correctness — a bumped tripwire could
absorb a silent *reduction* in declared requirements, because `path:` items are rewritten to
`/sandbox/<route>` (sandbox policy: `platform.admin` + `app.sandbox.access` + `sandbox:read` +
MFA) while `href:` items stay literal. Two `path:`→`href:` flips in the same uncommitted diff do
exactly that:

| Placement | Before | After | Verdict |
| --- | --- | --- | --- |
| `/tools/workflow-builder` ("Automations" and "Workflows", twice) | sandbox policy | CRM policy (`app.crm.access` + `crm:read`, no MFA, no `platform.admin`) | **Intentional.** The shell-native page at `apps/app-shell-app/src/app/tools/workflow-builder/page.tsx` fetches `/backend/crm`, and `/tools/workflow-builder` is already in `SHELL_NATIVE_ROUTE_DEFINITIONS` with the CRM policy. The flip retargets the catalog from a sandbox route to the real CRM-backed page, and the policy correctly follows the destination. |
| `/creative/studios/characters` → `/tools/characters` | Creative policy | sandbox policy | Tightening; no risk. |

No other placement changed policy class. Only after that audit were the constants bumped.

### Result

`bun run security:rbac` now passes end to end (exit 0). Full output, with checkout path and UTC
timestamps, in `evidence-and-runs/rbac-rls-2026-08-03/security-rbac-run.txt`:

| Sub-check | Result |
| --- | --- |
| `security:permission-catalog` | passed, 58 required permission entries |
| `security:role-bundles` | passed, 14 default role bundles |
| `security:identity-surface` | passed (confirms the row asking that `security:rbac` still chains identity-surface coverage -- `package.json:225`) |
| `security:app-tool-entitlements` | passed, 12 apps / 127 placements / 122 unique routes / 13 shell-native routes |
| `security:privileged-grants` | passed, 4 grant classes, 0 active grants, 0 exceptions, 30-day cadence |
| `security:rls` | passed, 576 authoritative tenant-scoped tables, 37 approved exceptions, 461 baselined mirror violations |

Note the `security:rls` line reports **static coverage**, not enforcement; per the checklist's
completion rules it is kept separate from the restricted-role record below.

Its 461-item baseline is also not uniform, and the single number flattens a real distinction:
`mirror-rls-deferred=407` is mirror-schema-pack debt, but `authoritative-tenant-gap=26` and
`mirror-rls-missing=2` are gaps on **authoritative** tenant-scoped tables. Those 28 deserve their
own triage rather than being read as accepted debt. Not actioned in this pass — raised here.

## Phase 0: Older-Report Reconciliation

The 2026-08-03 trace supersedes the platform-admin bypass language in the older reports.

| Source | Claim | Current state |
| --- | --- | --- |
| `RBAC_WIRING_ASSESSMENT_2026-07-10.md:78` | "`canAccessRegistryApp(identity, app)` (platform-admin bypass, else every `app.requiredPermissions` must be granted)" | **Stale.** No bypass exists. |
| `RBAC_APPS_TOOLS_READINESS_REPORT_2026-07-17.md:26,107` | P0: "`platform.admin` behaves as a universal shell app-access override"; "Platform-admin override conflicts with explicit app requirements" | **Stale as written.** |

Current implementation (`apps/app-shell-app/platform/app-shell-sdk/src/index.ts:761-771`, the only
definition in the repo; `libraries/platform/app-shell-sdk/src/index.ts` is the same inode):

```ts
export function canAccessRegistryApp(identity, app) {
  if (app.requiredPermissions.length === 0) return true;
  const grantedPermissions = new Set(identity.permissions);
  return app.requiredPermissions.every((permission) => grantedPermissions.has(permission));
}
```

**Decision:** the 2026-08-03 trace **supersedes** the older bypass language for
`canAccessRegistryApp`. The July P0 "decide and encode one override policy" item is resolved in
code -- the encoded policy is strict conjunction, no override. The rest of the July remediation
strategy (per-app backend action coverage, direct-route matrices) is **supplemented**, not
replaced, by the 2026-08-03 strategy.

One caveat that keeps the July concern alive in a narrower form: strict conjunction at the
registry does not preclude a *wrapper* adding permissions to the identity before the call. That is
what the checklist's `canAccessRegistryApp` row asks to verify per call site, and it is not yet
done.

## Phase 5: Restricted-Role RLS Enforcement Proof

Harness: `apps/app-shell-app/platform-ops/scripts/quality/rls-restricted-role-proof.sql` — tracked,
and re-runnable as **`bun run security:rls:enforcement`** (added in this pass). It is the
enforcement companion to `security:rls`, which only checks static coverage.
Output: `evidence-and-runs/rbac-rls-2026-08-03/rls-restricted-role-proof.out.txt` (exit 0)

- Container `wa-aas-postgres` (`postgres:16`), database `wa_aas`.
- Enforcing role `wa_aas_app`, asserted `NOBYPASSRLS` as a precondition so the proof cannot be
  vacuous. Not the table owner.
- Tenant context stamped through the same GUCs `TenantAwareDataSource` uses
  (`wa_aas.current_user_id`, `wa_aas.current_organization_id`, `wa_aas.current_workspace_id`,
  `wa_aas.platform_admin = false`), read by `wa_aas_security.current_*()` /
  `is_platform_admin()`.
- Two fully disjoint tenants seeded; all work inside one transaction ending in `ROLLBACK`, so no
  existing data is touched and fixtures clean themselves up.

16/16 assertions passed:

| Scope | Table | SELECT | UPDATE | DELETE | INSERT |
| --- | --- | --- | --- | --- | --- |
| Organization | `public.legal_clause_library` | denied | denied | denied | denied |
| Workspace | `inbox_os.channels` | denied | denied | denied | denied |
| User | `public.chat_conversation_states` | denied | denied | denied | denied |

Two classes of control keep the attribution honest:

- **Grant control (one per table).** `insufficient_privilege` (SQLSTATE 42501) is raised both by a
  `WITH CHECK` violation *and* by a missing table-level INSERT grant, so a blocked cross-tenant
  insert alone proves nothing. Each table therefore also performs a **same-tenant insert that must
  succeed**, which establishes the grant exists and isolates RLS as the only possible cause of the
  denial above it. (The SELECT/UPDATE/DELETE legs need no such control: a missing privilege would
  have raised out of those unguarded statements rather than returning zero rows.)
- **Positive control.** Tenant A still reads its own seeded organization-scoped row, guarding
  against a false pass from a blanket-deny grant error.

Cross-tenant reads/writes by direct ID return zero rows; cross-tenant inserts are rejected.

### Identity/bootstrap exemption

Confirmed live in the database -- `relrowsecurity = false` for `public.sessions`,
`public.profile`, `public.organizations`, `public.workspaces`,
`public.organization_memberships`, and `public.workspace_memberships`, matching
`V130__exempt_identity_tables_from_rls.sql`. This half of the checklist row is evidenced; the
other half (application-layer scoped-lookup negative tests) is **not** done, so that row stays
open.

## Phase 3: Role-By-App Matrix

New gate `bun run security:role-app-matrix`
(`apps/app-shell-app/platform-ops/scripts/quality/check-role-app-access-matrix.mjs`), **wired into
CI** at `.github/workflows/security.yml` alongside `security:rbac`. Output:
`evidence-and-runs/rbac-rls-2026-08-03/role-app-matrix.txt`.

It resolves all 14 default role bundles (including the `AccessModels.kt` `include` lists) and
evaluates `canAccessRegistryApp`'s contract against all 12 registry apps:

| Bundle group | Reaches |
| --- | --- |
| `organization.owner`, `organization.admin` | the 9 baseline apps (Chat, CRM, Success, Finance, Projects, Creative, Product, Legal, Game) |
| `workspace.owner` … `workspace.viewer` (all 6) | the same 9 baseline apps |
| `organization.manager`, `organization.member` | **none** |
| `agency.owner/admin/manager/member` | **none** |
| Any default bundle → Admin, Tech, Sandbox | **none** |

The script *fails the build* on two invariants: no default bundle may carry `platform.admin`,
`app.tech.access`, or `app.sandbox.access` (Completion Rule 15), and Admin/Tech/Sandbox must stay
unreachable from every default bundle. Both currently hold.

It **imports and calls the shipped `canAccessRegistryApp`** from
`apps/app-shell-app/platform/app-shell-sdk/src/index.ts`. An earlier revision re-implemented the
evaluator's contract locally and claimed that would surface drift — it would not: a local copy
cannot detect a change in the thing it replaces, so a bypass added to the real evaluator would have
left this gate green while the runtime granted access. Verified by self-test: injecting a bypass
into the SDK made the gate fail (`workspace.viewer can enter privileged app admin/tech/sandbox`),
and restoring the SDK byte-identically made it pass again. Both runs are recorded in
`role-app-matrix.txt`.

Scope limit: policy matrix only. Direct-URL behavior, feature-flag interaction, and MFA enforcement
are separate open rows needing authenticated sessions.

**The bundles changed mid-session, and the gate caught it.** An early capture in this session showed
`workspace.member/editor/viewer` reaching Finance and Legal. `AccessModels.kt` subsequently gained a
`restrictedWorkspaceApp*` tier for exactly those three roles that omits both apps — the rationale
note added alongside it observes that "before 2026-08-03 every workspace role down to `viewer`
carried all nine `app.*.access` claims, which made `role` useless as an app-access control."

Two things follow. First, the matrix evidence was **regenerated**; the earlier capture is superseded
and labelled as such rather than left to contradict the current state. Second, this is the argument
for making these artifacts re-runnable commands instead of hand-written tables: a static table
written an hour earlier would now be quietly wrong, and nothing would have flagged it. The gate also
now asserts the restriction, so the tier cannot be widened back without failing CI.

## Phase 4: Backend Controller Inventory

New report `bun run security:controller-inventory`
(`apps/app-shell-app/platform-ops/scripts/quality/report-controller-authorization-inventory.mjs`).
Output: `evidence-and-runs/rbac-rls-2026-08-03/controller-authorization-inventory.md`.

**1126 routes across 167 controllers: POLICY 468, SESSION 553, OPEN 105** — 658 review candidates,
**412 mutating (non-GET)**, of which **489 (312 mutating)** fall in the eleven domains the checklist
names.

Three corrections were needed before those numbers were trustworthy, each worth recording:

1. **Scope.** The first revision scanned only `services/App-Shell/**` and reported *zero* candidates
   for 9 of the 11 prioritized domains — not because they were clean, but because legal, game,
   product, tech, creative, customer-success, chat, project-management, and crm controllers live in
   sibling services. Now scans all of `services/**`.
2. **Detector coverage.** `@SessionTokenValue` and the dominant `withXSession(token) { }` wrapper
   pattern were unmatched, inflating OPEN from 45 to 147 — `POST /backend/assets/upload-intents`
   was classified OPEN despite being a session-wrapped authenticated endpoint. A route delegating to
   a wrapper that itself performs the policy check is now credited POLICY.
3. **Ranking.** The first revision sorted mutating-first then alphabetically by controller, which
   surfaced A-named platform controllers and none of the eleven domains. Replaced with an explicit
   risk score: verb weight (DELETE 4 / POST,PUT,PATCH 3 / GET 1) x guard weight (OPEN 2 / SESSION 1)
   x domain weight (named domain 2 / platform 1), plus per-domain totals.

Per-domain review candidates (mutating in parentheses): chat 123 (88), crm 108 (77), creative 90
(47), finance 74 (34), product 29 (16), legal 24 (18), success 23 (20), projects 17 (11), game 1 (1),
tech 0, sandbox 0.

Classification stays deliberately conservative: SESSION/OPEN is a candidate for review, not a
finding. Some OPEN routes are legitimately unauthenticated — provider webhooks such as
`POST /backend/finance/**/webhooks/**` authenticate by signature header, not session. Read OPEN as
"explain why", not "this is broken".

## Phase 6: Docker Provenance — And A False Alarm Worth Recording

Evidence: `evidence-and-runs/rbac-rls-2026-08-03/docker-provenance.txt`.

A naive path comparison **appears to fail**: `wa-aas-app-shell` binds
`…/Ubuntu/f52571e0ca12…` and `wa-aas-backend` binds `…/Ubuntu/f03bf72e2b1b…`, while this checkout is
`…/Ubuntu/5ad7bfa3ee11…`. Read literally, that says the running stack serves different source — which
would have invalidated every runtime claim in this report, including the Phase 5 database proof.

It does not. Docker Desktop registers the same host directory under a distinct hash path per mount,
so **path comparison is not a valid provenance test on this platform**. Identity was proven three
ways instead:

1. **inode equality** — all three paths resolve to inode `562949953764858` and report the same HEAD
   (`c40c91263`) on the same branch;
2. **write probe** — a file created in this checkout was immediately readable at `/workspace` inside
   *both* containers via `docker exec cat`;
3. **initdb inode** — the postgres `/docker-entrypoint-initdb.d` bind source and
   `apps/app-shell-app/db/postgres/init` in this checkout share inode `8444249301635941`.

`wa-aas-postgres` also carries the network alias `postgres` on `services_default`, which is exactly
what the backend's `DATASOURCES_DEFAULT_URL=jdbc:postgresql://postgres:5432/wa_aas` resolves to.
That completes the chain letting the Phase 5 proof be attributed to this checkout's stack.

Recorded prominently because the next auditor will hit the same apparent mismatch.

## Finding: /sandbox Serves 200 To Unauthenticated Requests

Evidence: `evidence-and-runs/rbac-rls-2026-08-03/unauthenticated-route-matrix.txt`.

Twelve of thirteen protected app routes redirect unauthenticated requests to `/login` with
`proxyAlert=no_session`, including the privileged `/tech`. `/sandbox` does not — it returns a 200
HTML SPA shell.

`apps.yml` declares sandbox as the *most* restricted app: `platform.admin` + `app.sandbox.access` +
`sandbox:read`, `tenantScope: platform`, `mfaRequired: true`, `enabled: false`.

**Traced cause.** Because sandbox is `enabled: false`, `getShellAppByRoute("/sandbox")` returns no
registry app. The proxy then takes the `if (!matchedApp)` catch-all at `proxy.ts:1052` and passes
the request straight through, so the registry access-control block that produces the other twelve
307s is never reached. The segment that serves it,
`apps/app-shell-app/src/app/sandbox/[[...path]]/page.tsx`, has no server-side guard — it renders a
client SPA shell and relies entirely on the proxy.

**Ruled out:** this is not the local-dev bypass. That path needs
`WA_AAS_ALLOW_LOCAL_APP_ROUTES_WITHOUT_SESSION` (`proxy.ts:792-806`) and would have bypassed `/crm`
from the same localhost request; `/crm` redirected, so the flag is off.

**Severity: low, stated deliberately.** Only the SPA shell and mock endpoints are reachable —
`/sandbox/api/backend/platform-events` returns `{"mode":"mock","enabled":true}` and
`/sandbox/api/backend/user-preferences` returns a hardcoded `mockUserPreferences` object. No tenant
data is exposed and the real backend refuses correctly (`/backend/session/check` → 401).

What makes it worth fixing is the **failure mode**, not the current blast radius: *disabling* an app
removes its route gate. That is counter-intuitive and applies to any app set `enabled: false` —
the disabled state is exactly when an operator would assume the route is least reachable.

**Public exposure unverified** — see the Phase 7 section.

## Phase 2/3: Fixture Identities And The Authenticated Matrix

Fixture coverage gaps were real: the live database had organization owner/member and workspace
admin/manager/member, but **no** organization admin/manager and **no** workspace owner/editor/viewer.
Those five were seeded (`apps/app-shell-app/platform-ops/scripts/quality/rbac-fixture-identities-seed.sql`),
driven through the shell over HTTP with real session cookies, then removed
(`rbac-fixture-identities-teardown.sql`, which asserts zero remain). Post-teardown verification:
0 fixture users/orgs/workspaces/memberships, total users back to the original 18. Fixtures were not
left behind because this database is reachable from the public tunnel.

Result (`evidence-and-runs/rbac-rls-2026-08-03/authenticated-route-matrix.txt`), 5 roles x 8 routes.
Every denial redirected to `/workspace/<app>?deniedPath=…`, **not** `/login` — so the sessions were
valid and each 307 is an authorization decision, not an auth failure.

Three results worth keeping:

1. **`/tech` denied for every role.** The privileged-app invariant asserted statically by
   `security:role-app-matrix` holds at runtime.
2. **Organization admins and managers are denied every app.** They hold org memberships but no
   workspace membership. This is the runtime confirmation of `SessionPermissionAccess`: baseline app
   entry rides on the *workspace* bundle, and org-level seniority does not inherit it.
3. **Workspace roles reached `/chat` and `/game` but were denied `/crm`, `/legal`, `/finance`** —
   despite holding `app.crm.access` + `crm:read`. The static matrix predicted ALLOW.

That third result looked like a static/runtime conflict and is not one. `feature-flags.yml` defaults
`chat.enabled: true`, `game.enabled: true`, `crm.enabled: false`, `legal.enabled: false`,
`finance.enabled: false` — every cell is explained by *permission ∧ flag*. The static matrix had
scoped itself to permission bundles and recorded "does not prove feature-flag interaction" as a
limit; runtime shows the flag is a second, independent gate applied after the permission check.

This also settles the CRM row by natural experiment: an identity **with** `app.crm.access` +
`crm:read` was still denied `/crm` while reaching `/chat`. Permission alone is insufficient.

## Phase 7: Public-Host Proof

The earlier "no deployed host identified" assessment in this report was **wrong**, and the correction
matters. `launch/cloudflared/leadcaravan-legacy.yml` names **`app.leadcaravan.com`** as "the
CANONICAL production tunnel … live Cloudflare DNS points here" (tunnel
`be9ca09b-cb9a-45b0-a9d5-63d2fb199652`), and `wa-aas-cloudflared-leadcaravan-1/2` are running.

**There is no separate deployed build.** The tunnel ingress maps `app.leadcaravan.com` to the same
containers already proven to serve this checkout — App Shell on `:3000`, sub-apps such as
`http://chat:3001`, and a `leadcaravan-fallback` on `:3012` that serves auth pages when the shell is
down. So public-host proof adds the Cloudflare edge, the fallback server, and non-localhost hostname
handling — not a different build or revision.

That hostname dependency is precisely why the local matrix cannot substitute for public proof:
`isLocalDevelopmentRequest` (`proxy.ts:653`) keys the local-dev bypass on hostname, so one process
can answer differently depending on which ingress the request arrived through.

With outbound probes authorized, the public matrix was run and recorded separately from local proof
in `evidence-and-runs/rbac-rls-2026-08-03/public-host-proof.txt`.

**Correct behavior:** `/crm` and `/tech` deny unauthenticated (`307 → /login?…&proxyAlert=no_session`);
`/backend/session/check` returns 401; `/login` and `/` serve 200.

**Forged trust headers do not survive.** `/crm` with forged `x-wa-aas-user-id`,
`-organization-id`, `-workspace-id`, `-platform-admin: true`, and
`-permissions: platform.admin,app.crm.access,crm:read,app.tech.access,tech:read` returned a response
byte-identical to the no-header baseline. Same for `/tech`. This confirms
`stripInternalTrustHeaders`/`sanitizedRequestInit` end to end through the Cloudflare edge, not just
in source.

**The local-dev bypass is inert publicly, but not globally off.** `isLocalDevelopmentRequest`
(`proxy.ts:653`) matches on hostname, so the bypass branch at `proxy.ts:1117` is unreachable for
public traffic while remaining reachable for localhost. That hostname scoping is exactly why public
proof could not be inferred from the local matrix.

**`/sandbox` reproduces publicly.** `https://app.leadcaravan.com/sandbox` returns 200 with no
session, as do its `/sandbox/api/backend/*` routes. The reachable surface is still only the SPA
shell and mock endpoints — no tenant data — but it is now an internet-facing unauthenticated
surface on a production host rather than a localhost quirk.

**Still open:** the authenticated multi-role browser matrix and platform-admin-with-MFA behavior on
the public host. Both need live authenticated sessions against production, a larger step than the
read-only GETs run here.

## Finding: The Registry Identity Is Expanded Before The Access Check

This **revises the Phase 0 reconciliation above**. That section concluded the July "platform-admin
override" language was stale because `canAccessRegistryApp` is strict conjunction. The evaluator
claim is correct. The broader claim — that app entry is purely membership-driven — is not.

`apps/app-shell-app/src/lib/workspaceRegistry.ts:236-262` builds the identity handed to
`canAccessRegistryApp` and adds three permissions no membership bundle granted:

| Added permission | Trigger | Note |
| --- | --- | --- |
| `platform.admin` | `session.globalRole?.toLowerCase() === "admin"` | A role **string** is promoted to a platform **permission** |
| `app.creative.access` | paid creative `planTier` + `accessStatus === "active"` | Billing-derived app entry |
| `app.projects.access` | `hasProjectsPlanEntitlement` | Also *filters out* projects access when unentitled, so it restricts as well as grants |

**Bounded impact.** Tech and Sandbox require all three of `platform.admin` + `app.<app>.access` +
`<app>:read`, so synthesizing one does not admit them, and the runtime matrix confirms no fixture
role reached Tech. Admin needs only `platform.admin` but is `enabled: false` and 404s.

**The same promotion exists on the backend.** `SessionPermissionAccess.kt:16`:

```kotlin
fun AuthenticatedSession.isPlatformAdministrator(): Boolean =
    globalRole.equals("admin", ignoreCase = true) || hasGrantedPermission("platform.admin")
```

So the role-string-to-platform-admin promotion is not a frontend quirk that the backend would
catch — both layers agree that `globalRole == "admin"` *is* platform admin. That makes it a
deliberate design decision rather than a bug, which is exactly why it needs to be documented and
decided rather than silently relied on. `OperatorAccessService.isPlatformAdmin` delegates to this
same predicate, so every operator surface inherits it.

**Real design impact.** "No bypass inside `canAccessRegistryApp`" and "app entry is
membership-driven" are different claims and only the first holds. The July P0 should be re-scoped
from "encode one override policy in the evaluator" to "decide whether role-label and plan-tier
promotion is intended, and document it" — it was never resolved, it moved one layer up.

## Finding: `mfaRequired` Is Declared But Never Read At The Route Layer

`apps.yml` sets `mfaRequired: true` on Admin, Tech, and Sandbox. The SDK parses it into the registry
entry (`app-shell-sdk/src/index.ts:407`) and nothing reads it — `canAccessRegistryApp` takes no MFA
argument and the proxy's registry path never consults it.

MFA *is* enforced elsewhere: shell-native tool entitlements check `mfaEnrolled` via
`canAccessToolEntitlement`, and `OperatorAccessService.requireMfaForPlatformAdmin` throws
`ApiForbiddenException` for platform admins without an enrolled factor across 6 call sites. So
privileged **backend actions** require MFA while privileged **route entry** does not.

Bounded today (all three apps are `enabled: false`; Tech/Sandbox need two further permissions), but
the declaration reads as an enforced control and is not one. Either wire it into the registry check
or remove it from `apps.yml`.

## Open Finding: Tool Workbench Enumerates Privileged Routes

`ToolWorkbenchPage` builds its board from `orderedToolCategories` filtered only by runtime target
(`toolWorkbenchModel.ts:735`), unlike `ToolsPage`, which additionally filters each item through
`canAccessToolEntitlement` (`ToolsPage.tsx:74`). Any authenticated + onboarded user therefore sees
the labels and destinations of tools they cannot open, including sandbox and platform-admin
routes.

This is route-name disclosure, not an access grant -- every destination is still gated by its own
entitlement at `proxy.ts:1029`. Left unchanged here because fixing it means threading the
session identity into the page, which is a UI behavior change beyond making the gate honest. Added
as a checklist row instead.

## What Was Not Done, And Why

| Phase | Blocker |
| --- | --- |
| 2 - Session and tenant context (partly closed) | Needs fixture users across organization/workspace/agency/platform-admin role families and Kotlin tests against `AccessControlService` / `SessionPermissionAccess`. `AccessControlServiceTest.kt` and `AccessModelsTest.kt` exist as a starting point; a backend build is ~16 min cold. |
| 3 - Shell and direct route gates | Matrix row **closed** (see above). The remaining rows need direct-URL runs against the stack with real authenticated sessions — blocked on Phase 2 fixture identities. |
| 4 - Backend action authorization | Inventory and risk-ranking rows **closed** (see above). Mapping 233 routes to policy functions and writing negative tests needs per-route judgment from owning app teams. |
| 5 rows 1, 7 | `wa-aas.security.tenant-context.enabled` is unset (defaults false) and the backend connects as the BYPASSRLS `postgres` role -- see the headline finding. Background-job tenant context untested. |
| 6 - Docker and browser proof | Provenance rows **closed** (see above). Browser matrix blocked on Phase 2 fixture identities. |
| 7 - Deployed/public proof | Row 1 **closed** — host is `app.leadcaravan.com`, identified from repo tunnel config. Rows 2-6 blocked on a permission: outbound probes to that host were denied by this environment's classifier. |
| 8 - Ratchet | Rows 1, 2, 5, 6 **closed** — the route/table declaration requirements are enforced by `security:rbac` and `security:rls` in CI, and `security:role-app-matrix` was added to CI this pass. Row 3 open: `negativeTestId` is required as a *field* but auto-synthesized, so nothing verifies a matching test exists. Row 4 (expiring exception metadata) open. |

## Files Changed

| File | Change |
| --- | --- |
| `apps/app-shell-app/platform-ops/scripts/quality/rls-restricted-role-proof.sql` | New. Restricted-role RLS enforcement proof; `bun run security:rls:enforcement`. |
| `apps/app-shell-app/platform-ops/scripts/quality/check-role-app-access-matrix.mjs` | New. Role-by-app matrix gate; `bun run security:role-app-matrix`. |
| `apps/app-shell-app/platform-ops/scripts/quality/report-controller-authorization-inventory.mjs` | New. Backend authorization inventory; `bun run security:controller-inventory`. |
| `.github/workflows/security.yml` | Added `security:role-app-matrix` to the RBAC job so the Completion Rule 15 invariant is CI-enforced. |
| `package.json` | Added the three script entries above. |
| `apps/app-shell-app/src/app-shell/security/tool-entitlements.ts` | Added the `/tools/tool-workbench` policy branch and its `SHELL_NATIVE_ROUTE_DEFINITIONS` entry. |
| `apps/app-shell-app/src/app-shell/security/tool-entitlements.test.ts` | Added a case asserting the workbench is registered and non-privileged. |
| `services/App-Shell/scripts/quality/check-rbac-app-tool-entitlements.mjs` | Named and reconciled the placement/route drift tripwires (125/120 -> 127/122). Same inode as `apps/app-shell-app/platform-ops/scripts/quality/check-rbac-app-tool-entitlements.mjs`. |

## Verification

- `bun run security:rbac` -- exit 0 (2026-08-03T19:34Z).
- `bun test apps/app-shell-app/src/app-shell/security/tool-entitlements.test.ts` -- 7 pass, 0 fail.
- `bun test .../tool-entitlements.test.ts .../tool-catalog.test.ts` -- 17 pass, 0 fail.
- Restricted-role RLS proof -- exit 0, 16/16 assertions (2026-08-03T20:10Z).
- `bun run strategy:verify:write` -- succeeded; the prior `EROFS` blocker did not reproduce.

## Next Actions — Exact Steps To Close The Remaining 20

Each item below is the *whole* unblock for its rows. Ordered by security value, not effort.

### 1. Rebuild app-shell to activate the `/sandbox` fix  (1 row, highest urgency)

`/sandbox` currently serves 200 to unauthenticated requests **on app.leadcaravan.com**. The guard is
already written (`apps/app-shell-app/src/app/sandbox/layout.tsx`) but `wa-aas-app-shell` runs
`bun run start` — a production build — so it is inert until rebuilt.

    bun run backend:rebuild-restart        # or your app-shell rebuild path
    curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' http://localhost:3000/sandbox
    curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://app.leadcaravan.com/sandbox
    # expect: 307 -> /login?returnTo=%2Fsandbox   (both)
    # then confirm an authenticated session still reaches it

Note this briefly interrupts the public host.

### 2. Sequence the RLS cutover correctly  (2 rows + 1 finding)

Do NOT flip `DB_USER` to `wa_aas_app` first. Proven: a context-less job under that role sees 0 rows
where the owner sees 1 and 4, so every scheduled task, service-run, and workflow would silently read
an empty database. Give background paths an explicit identity first — either stamp a per-job tenant
context, or run them with `wa_aas.platform_admin = 'true'` and audit that elevation. Then set
`wa-aas.security.tenant-context.enabled=true`, then cut the DB user, re-running
`bun run security:rls:enforcement` after each step.

### 3. Decide the six open policy questions  (6 rows)

None needs code from me first; each needs an owner's answer:

  - Should `access_status` gate app entry? Today it gates only `hasPaidCreativePlan`.
  - Enforce or retire `mfaRequired`? It is parsed into the registry entry and never read.
  - Is role-label -> `platform.admin` promotion intended? Both layers do it from `globalRole == "admin"`.
  - Add `workspace_id` to the three Legal RLS policies, or document Legal as organization-wide?
  - Confirm/shorten/retire the 8 alias `reviewBy` dates (currently a 2026-11-01 placeholder I set).
  - Entitlement-filter the Tool Workbench board, or accept route enumeration?

### 4. Route the backend work-list to domain owners  (~7 rows)

    bun run security:controller-inventory -- --markdown

1126 routes / 167 controllers, risk-ranked, per-domain totals. chat 123 candidates (88 mutating),
crm 108 (77), creative 90 (47), finance 74 (34), product 29, legal 24, success 23, projects 17.
Only 26 of 259 App-Shell routes show an explicit policy call. Mapping each to a policy function and
writing negative tests is per-route judgment the owning teams have to make.

### 5. Authorize production browser/MFA proof  (3 rows)

Needs live authenticated sessions against app.leadcaravan.com — a larger step than the read-only
GETs already run. Fixtures exist (`rbac-fixture-identities-seed.sql`, 12 identities) but were built
for localhost.

### 6. Decide the test-infrastructure question  (1 row)

`publishTenantContext` needs a `SessionAuthService` with 8 constructor dependencies; no mocking
library is on the test classpath and no existing test constructs it. Add a mocking library, build
the fixture, or refactor for testability — a production build/code change made solely for a test.

## Commands This Pass Added

    bun run security:rls:enforcement      # restricted-role RLS proof, 16/16 assertions
    bun run security:role-app-matrix      # role-by-app matrix, CI-wired, calls the real evaluator
    bun run security:controller-inventory # backend authorization work-list (~5 min, I/O bound)

Plus fixture lifecycle:

    docker exec -i wa-aas-postgres psql -U postgres -d wa_aas -v ON_ERROR_STOP=1 \
      < apps/app-shell-app/platform-ops/scripts/quality/rbac-fixture-identities-seed.sql
    # ... run checks ...
    docker exec -i wa-aas-postgres psql -U postgres -d wa_aas -v ON_ERROR_STOP=1 \
      < apps/app-shell-app/platform-ops/scripts/quality/rbac-fixture-identities-teardown.sql

ALWAYS tear down — that database is reachable from the public tunnel.
