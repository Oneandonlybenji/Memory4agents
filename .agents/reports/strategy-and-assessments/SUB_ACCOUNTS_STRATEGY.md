# Sub-Accounts Strategy — Agency → Client Accounts

**Date:** 2026-06-18
**Model chosen:** Agency → client accounts (GoHighLevel "sub-account / location" model). A new
**parent layer above Organization**: one agency account owns and switches between many isolated
client accounts. Parent users can manage any child; children never see siblings.
**Author:** strategy pass over current repo state.

> Scope note: this is a *strategy*, not an implementation. It maps the build onto what already
> exists, names the hard sequencing constraint, and proposes a phased rollout. Paths are verified
> against the current tree. Treat `RLS_TENANT_ISOLATION_DESIGN.md` and
> `cto-move-14-dr-rls-productionization-checklist.md` (both under `.agents/`) as the upstream
> dependency this plan extends, not duplicates.

---

## 1. What exists today (the foundation)

The platform already models a **two-level tenancy**: `User → Organization → Workspace`, with
memberships and an RLS scaffold. Sub-accounts slot in by treating **each client account as an
Organization** and adding an **Agency** entity that owns a set of organizations.

| Concept | Status | Source of truth |
| --- | --- | --- |
| `organizations` table | ✅ exists, **no parent column** | `services/chat/chat-gateway/src/main/resources/db/migration/V23__add_organization_workspace_access.sql` |
| `workspaces` (child of org) | ✅ exists | same V23 |
| `organization_memberships` / `workspace_memberships` (role + permissions_json) | ✅ exists | same V23 |
| `sessions.active_organization_id` / `active_workspace_id` | ✅ exists | V23 |
| RLS policies on ~278 tenant tables | ✅ **defined** | `…/migration/V121__add_rls_policy_baseline.sql` (generated) |
| RLS generator | ✅ | `scripts/quality/generate-rls-policy-baseline.mjs` |
| Tenant GUC propagation (`wa_aas.current_organization_id`, etc.) | ⚠️ **wired but flagged OFF** | `services/App-Shell/app-shell/.../security/TenantAwareDataSource*.kt` |
| Permission catalog (108 perms) + role bundles | ✅ | `services/App-Shell/platform/app-registry/permissions.yml`, `authorization-policy.json` |
| Account/workspace switcher UI | ❌ **does not exist** | — (build target) |
| Team/member management API | ✅ partial | `apps/app-shell-app/platform/app-shell/src/settings/features/team/api.ts` |

**No parent/child account structure exists.** `organizations` has no `parent_*` column and no agency
table. This is the greenfield surface.

> Schema ownership note: the `organizations`/`workspaces`/`sessions` tables originate in the
> **chat-gateway Flyway tree** (`services/chat/chat-gateway/.../db/migration/`, currently at ~V171).
> There is a **second** Flyway history under `services/App-Shell/app-shell/.../db/app-shell/migration/`
> (currently ~V172) that also touches these tables (e.g. `V130__exempt_identity_tables_from_rls.sql`).
> The `libraries/artifacts/schema-packs/**` and `apps/app-shell-app/schema_shell/**` copies are
> **generated packs**, not edit targets. **Action item before any schema work: confirm which tree is
> authoritative for `organizations` going forward** and land the new migration there, then regenerate
> the packs. Do not hand-edit the generated `3000_shell_*.sql` files.

---

## 2. The hard constraint that sets the order (read this first)

**RLS is defined but not enforcing today.** The app connects to Postgres as the **table owner**, and
a table owner **bypasses RLS**. Real isolation right now is application-layer `WHERE organization_id = ?`,
not the database. The GUC-propagation switch (`wa-aas.security.tenant-context.enabled`) defaults to
`false`.

Consequence for sub-accounts: **client-account data isolation cannot rely on RLS as the security
boundary until the Layer 3 `DB_USER` cutover** (create an RLS-restricted role, flip the app's DB user
to it, enable GUC propagation). That cutover is already designed in
`.agents/reports/data-security-compliance/RLS_TENANT_ISOLATION_DESIGN.md` and tracked in
`.agents/Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md`.

This is **not a blocker** — agency hierarchy can be designed and even shipped against app-layer
scoping — but it **dictates sequencing**: the cross-account access surface (a parent reaching into
many children) dramatically raises the cost of a scoping bug, so the RLS cutover should land **before
or alongside** the hierarchy, not after. Until it does, every query path that crosses accounts must be
audited at the application layer.

**Do NOT use `platform_admin` as the parent-access mechanism.** `is_platform_admin()` is a total RLS
bypass (sees everything, all tenants). Agency→child access must be *scoped* to the agency's own
children, per-member and per-permission. Platform admin is the wrong seam.

---

## 3. Target model

```
Agency (NEW)                      ← new entity: the parent/reseller account
 ├─ agency_memberships (NEW)      ← who can administer the agency + which children
 ├─ Organization A  (= client "sub-account")   org.agency_id → Agency
 │    └─ Workspaces…                            (existing org→workspace untouched)
 ├─ Organization B  (= client "sub-account")
 └─ Organization C  (= client "sub-account")
```

**Key decisions:**

1. **Agency is a new layer ABOVE org, not a self-FK on org.** A self-referential
   `parent_organization_id` (the enterprise/nested-org model) was considered and rejected for the
   agency use case: agencies and clients have different lifecycles, billing, and membership semantics.
   Add `organizations.agency_id uuid NULL REFERENCES agencies(id)`. `NULL` = a standalone org with no
   agency (preserves every existing org unchanged → zero-migration-risk for current tenants).

2. **Sibling isolation is the invariant.** Client A must never see Client B. The agency relationship
   grants a parent *downward* visibility only, gated by agency membership + an explicit
   `can_access_children` permission. RLS predicate widens from `organization_id = current_org()` to
   `organization_id = current_org() OR organization_id IN (children of current_agency())` — and the
   "current agency" GUC is only populated when the acting user is an authorized agency member.

3. **"Acting as" a child = setting `sessions.active_organization_id` to a child org**, after an
   ancestry/authorization check. No new session model needed — reuse the existing active-org switch,
   add the authorization gate.

4. **Agency-scoped roles are additive to org roles.** An agency admin acting inside Client A gets
   their agency role's permission bundle for that child; the child's own members keep their org roles.

---

## 4. Phased rollout

Each phase is independently shippable and reversible. Phase 0 is the prerequisite that de-risks
everything after it.

### Phase 0 — Land the RLS enforcement cutover (prerequisite, mostly already designed)
Extend, don't re-derive, `cto-move-14-dr-rls-productionization-checklist.md`:
- Create RLS-restricted DB role; build a Testcontainers test proving owner-bypass is gone.
- Enable `wa-aas.security.tenant-context.enabled=true` in staging; measure GUC round-trip cost.
- Flip `DB_USER` to the restricted role in staging → prod.
**Exit:** RLS is the real boundary for the existing org/workspace scoping. *Now* cross-account
features are safe to build.

### Phase 1 — Schema: the Agency entity
New migration in the authoritative tree (see §1 ownership note):
- `agencies (id, name, created_by_user_id, billing_account_id NULL, created_at, updated_at)`.
- `agency_memberships (id, agency_id, user_id, role, permissions_json, can_access_children bool)`.
- `organizations.agency_id uuid NULL REFERENCES agencies(id) ON DELETE SET NULL` + index.
- Exempt `agencies`/`agency_memberships` from RLS at bootstrap (they're resolved pre-tenant-context,
  like `organizations` already is in `V130__exempt_identity_tables_from_rls.sql`).
- Regenerate schema packs (`bun run` the pack generator; do not hand-edit generated SQL).
**Exit:** hierarchy is expressible; every existing org has `agency_id = NULL` and behaves exactly as
before.

### Phase 2 — RLS: confirm switch-in isolation; do NOT widen base policies
**Correction (2026-06-18):** under the confirmed switch-in model (a parent acts as ONE child at a
time), the **existing** base predicate `organization_id = current_organization_id()` already isolates
to exactly that child and excludes siblings. Adding `current_agency_id` to the base policies would set
the agency GUC whenever an agency user is active, so an admin "in Client A" would also see Client B on
every query — **violating children-never-see-siblings.** So:
- **Do not** add `current_agency_id()` / the `wa_aas.current_agency_id` GUC to
  `generate-rls-policy-baseline.mjs`; **do not** widen the ~278 base policies (that would also make
  every org-scoped read a correlated subquery against `organizations`).
- The base predicate is unchanged. Sibling isolation for a switched-in child is automatic.
- Add a Testcontainers test: switch `active_organization_id` to Client A ⇒ only A's rows visible, not
  B's. (Requires the Phase 0 restricted role to actually assert at the DB layer.)
- Cross-child **roll-up** (one dashboard spanning children), if product ever needs it, must be
  **explicit dedicated endpoints** with their own additive policy path — never bolted onto base RLS.
**Exit:** confirmed the DB already isolates a switched-in child from siblings; no base-policy change.

### Phase 3 — Backend: identity, session, authorization (the load-bearing control)
- Extend `AuthenticatedSession` (Kotlin) with `agencyId` + the set of accessible child org IDs.
- On active-org switch (`SessionLookupRepository` / the switch endpoint), authorize: the target org's
  `agency_id` must match an agency the user belongs to **with** `can_access_children`, OR the user is a
  direct member of the target org. Reject otherwise.
- **Synthesize the child-org permission bundle from the agency role at switch time.** An agency admin
  acting as a child has **no `organization_memberships` row** in that child, so the existing
  permission lookups would return zero — they'd be locked out. Derive effective permissions from the
  agency role's default bundle for the acted-into child.
- **Audit who-acted-as-whom** on every agency→child switch (actor, agency, target org).
- Do **not** populate `wa_aas.current_agency_id` into the base tenant context — that would re-break
  sibling isolation (see Phase 2). The switch sets `active_organization_id = child`; the context
  publishes `current_organization_id = child` exactly as a normal workspace switch does.
- Permission catalog additions in `permissions.yml` + `authorization-policy.json`:
  `agency:read`, `agency:manage`, `agency:member:manage`, `agency:child:create`,
  `agency:child:access`. Run `bun run security:permission-catalog` and `security:role-bundles`.
**Exit:** a parent user can safely "act as" any of its children with the right permissions; the switch
is authorized and audited server-side; siblings remain invisible.

### Phase 4 — Frontend: the account switcher + agency console
- **Account switcher** (new): `apps/app-shell-app/shell_components/AccountSwitcher.tsx`, mounted in the
  workspace sidebar header (`apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx`)
  or `workspace-app-frame.tsx` `headerActions`. Lists the agency's child accounts; selecting one calls
  the switch endpoint and reloads the workspace registry
  (`apps/app-shell-app/src/lib/workspaceAccess.ts` → `getWorkspaceAccessContext()` already
  re-resolves per request, so a navigation + cookie update is sufficient).
- **Agency console** (new settings area): list/create child accounts, invite agency admins, assign
  per-child access. Build on the existing team API shape in
  `apps/app-shell-app/platform/app-shell/src/settings/features/team/api.ts` and the settings registry
  `…/settings/shellSections.ts`.
- Style with design tokens (`@wa-aas/design-system-base`) per `design-tokens` skill; respect subapp
  isolation per `app-shell-structure` skill.
**Exit:** agencies self-serve switching and child management.

### Phase 5 — Billing & rollup (optional, if reselling)
- Link `agencies.billing_account_id` to the existing org billing
  (`V29__add_organization_billing_settings.sql`, `V31__add_organization_billing_invoices.sql`).
- Usage rollup across children; per-child or consolidated invoicing.
**Exit:** agency-level billing. Defer until 0–4 are proven.

---

## 5. Risks & invariants to guard

| Risk | Guard |
| --- | --- |
| Sibling data leak (Client A sees Client B) | RLS Testcontainers test asserting cross-sibling reads return 0 rows; app-layer audit until Phase 0 lands |
| Parent escalation beyond its own children | `current_agency_id()` only set for authorized agency members; child set is always filtered by `agency_id = current_agency_id()` |
| Using `platform_admin` as a shortcut for parent access | Forbidden — it's a total bypass; enforce via code review + the `forbiddenDefaultPermissions` list |
| Editing generated schema packs instead of the source migration | Land DDL in the authoritative Flyway tree; regenerate packs; never hand-edit `3000_shell_*.sql` |
| Two divergent Flyway histories | Resolve ownership of `organizations` before Phase 1 (§1) |
| Shipping hierarchy before RLS enforces | Phase 0 gates Phases 2–4 for defense-in-depth |

**Boundaries:** per `launch/boundaries.yml`, `apps/**` must not import `services/**` — the switcher
talks to the backend over HTTP/contracts, not direct imports. Keep agency logic in the platform/shell
service, not in subapps.

---

## 6. Open questions for product (resolve before Phase 1)

1. **Can a client account belong to more than one agency?** (Strategy assumes **no** — single
   `agency_id` FK. Many-to-many needs a join table instead.)
2. **Can an agency be nested under another agency** (sub-reseller)? Strategy assumes **no**; revisit
   if white-label resale is on the roadmap.
3. **Do agency admins get a seat inside every child automatically, or per-grant?** Affects whether
   `can_access_children` is a single flag or a per-child grant table.
4. **Billing:** consolidated (agency pays) vs pass-through (each child pays)? Gates Phase 5 shape.

---

## 7. First concrete step

Before writing code: **resolve the migration-tree ownership question (§1)** and **confirm Phase 0
(RLS cutover) status** with whoever owns `cto-move-14`. Those two facts determine whether this is a
2-week or a 6-week build. Everything else in this doc is then a linear walk through Phases 1→4.
