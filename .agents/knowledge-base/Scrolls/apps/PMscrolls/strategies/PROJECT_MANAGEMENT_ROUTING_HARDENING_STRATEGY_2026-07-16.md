# Project Management Routing Hardening Strategy

**Date:** 2026-07-16  
**Status:** **In execution — Phases 0–3 delivered; Phase 6 partially proven; Phases 4–5 open** (status reviewed 2026-07-27)  
**Owners:** Project Management and App Shell platform  
**Source report:** [Project Management routing review](../../../../../reports/app-project-management/PROJECT_MANAGEMENT_ROUTING_REVIEW_2026-07-16.md)  
**Execution checklist:** [Project Management routing hardening checklist](../checklists/PROJECT_MANAGEMENT_ROUTING_HARDENING_CHECKLIST_2026-07-16.md)

## Goal

Make Project Management routing behavior match its declared contract across App Shell ownership, in-app routing, discovery surfaces, metadata, and runtime proof.

The desired end state is:

- every supported alias resolves through an explicitly owned boundary;
- hidden and internal route states have enforceable meanings;
- navigation and command discovery use the same exposure policy;
- unknown paths remain diagnosable;
- launch and readiness claims are consistent;
- automated guards fail when those properties drift.

## Operating decisions

### One canonical route contract

`libraries/contracts/projects/src/routes.ts` remains the route-level source of truth for:

- canonical paths;
- supported redirects;
- readiness;
- internal-only classification;
- navigation eligibility.

Consumers should import or derive from the contract instead of maintaining parallel route lists.

### Shell owns aliases outside `/projects`

A request such as `/task-log` cannot be repaired by the Project Management router because App Shell does not hand that path to the subapp. App Shell must resolve declared top-level aliases before subapp matching.

The redirect should preserve the query string. The canonical destination must then undergo the normal `/projects/*` session and entitlement path. Use a permanent redirect only when the compatibility mapping is intentionally permanent.

### Readiness and exposure are separate but related

The implementation should define explicit semantics:

| State | Navigation | Command palette | Direct access |
| --- | --- | --- | --- |
| Ready | Visible | Visible | Allowed |
| Preview | Visible with preview treatment where useful | Visible | Allowed |
| Internal | Only for the declared internal audience | Only for that audience | Guarded by the same audience policy |
| Hidden | Not discoverable | Not discoverable | Denied or routed to an intentional unavailable state |

If a route needs different behavior, encode a separate policy field rather than overloading a readiness label.

### Unknown routes are errors, not dashboard intent

An unmatched `/projects/*` path should show a Project Management not-found surface and record the attempted path. The user may choose to return to the dashboard, but the router should not silently make that decision.

### Metadata sources have bounded responsibilities

- Route contract: route-level path, readiness, and exposure truth.
- App Shell manifest: shell registration, base path, port, and overall launch state.
- Module catalog: migration and ownership posture.
- README: human-readable summary derived from the above.

## Phased execution

### Phase 0 — Confirm policy language

Before changing access behavior:

1. Confirm which top-level aliases remain supported.
2. Define the audience for internal routes.
3. Decide whether hidden routes must be denied or merely undiscoverable.
4. Confirm whether `live` in the shell manifest is compatible with a predominantly preview route inventory.

Record these decisions in the contract or adjacent route-policy documentation so implementation and tests share the same vocabulary.

### Phase 1 — Restore top-level compatibility redirects

Primary files:

- `libraries/contracts/projects/src/routes.ts`
- `apps/app-shell-app/src/app/proxy.ts`
- `apps/app-shell-app/src/app/proxy.test.ts`

Actions:

1. Export a shell-consumable map for declared top-level Project Management redirects.
2. Resolve those aliases before normal subapp lookup.
3. Preserve query parameters.
4. Avoid duplicating literal source and destination paths in the shell.
5. Test every declared alias, not just one representative example.
6. Prove that the destination still passes through normal Project Management authentication and entitlement enforcement.

Rollback: remove the shell resolver while leaving the canonical destinations intact. Do not remove contract declarations unless support for those aliases is explicitly retired.

### Phase 2 — Enforce route exposure consistently

Primary files:

- `libraries/contracts/projects/src/routes.ts`
- `apps/project-management-app/src/components/Sidebar.tsx`
- Project Management command-palette implementation
- Project Management route boundary or guard
- focused navigation and route-policy tests

Actions:

1. Introduce a shared selector that resolves route visibility for the current audience.
2. Apply it to every sidebar group, including operations and admin groups.
3. Apply the same selector to command-palette entries.
4. Guard direct access for internal and hidden routes according to the Phase 0 decision.
5. Test rendered navigation rather than only exported source arrays.
6. Add cases for every hidden route and representative routes from each internal group.

Rollback: retain the selector and relax only the policy mapping. This keeps navigation surfaces synchronized while allowing policy adjustment.

### Phase 3 — Add a diagnosable not-found route

Primary files:

- `apps/project-management-app/src/app/routes.ts`
- a Project Management not-found component
- route telemetry integration
- route tests

Actions:

1. Replace the wildcard dashboard redirect with a not-found page.
2. Capture the attempted pathname without recording sensitive query values.
3. Offer clear actions to return to the dashboard or a known project view.
4. Test unknown nested routes and stale legacy paths.

Rollback: retain the not-found component and disable telemetry independently if telemetry causes runtime issues.

### Phase 4 — Reconcile status metadata

Primary sources:

- Project Management module catalog entry
- `apps/app-shell-app/platform/app-shell/src/manifest/subapps.json`
- `libraries/contracts/projects/src/routes.ts`
- Project Management README route table

Actions:

1. Choose an overall launch label that honestly summarizes the current route distribution.
2. Correct README statements that conflict with contract readiness or internal-only state.
3. Ensure route-level status remains in the contract rather than expanding the manifest into a second route registry.
4. Add a lightweight consistency guard for machine-readable sources where practical.

### Phase 5 — Strengthen automated guards

Add focused checks for:

- all declared top-level aliases resolving at the shell;
- query-string preservation;
- canonical target authentication and entitlement behavior;
- rendered navigation excluding hidden routes;
- internal-route audience behavior;
- command-palette parity with sidebar exposure;
- unknown route not-found behavior;
- route metadata consistency.

Keep these separate from path-parity tests so a failure points to the policy boundary that regressed.

### Phase 6 — Runtime and browser proof

Prove each lane independently:

| Lane | Required proof |
| --- | --- |
| Shell alias | Each declared root alias reaches its canonical `/projects/*` destination |
| Authentication | Unauthenticated canonical targets return to login with the intended `returnTo` |
| Entitlement | Authenticated users without access cannot enter the workspace through aliases or canonical URLs |
| Navigation | Hidden routes absent; internal routes visible only to intended audience |
| Direct route | Hidden/internal direct access follows the same policy as discovery |
| Not found | Unknown `/projects/*` path renders a diagnosable not-found state |
| Backend read | Authenticated `/backend/projects`, `/backend/projects/tasks`, and `/backend/projects/state` succeed as expected |
| Persistence | At least one scoped write survives refresh if routing changes touch workflow entry points |
| Public host | Production-like host applies the same shell ownership and redirect behavior |

Do not use a direct-port `200` as proof that shell authentication, entitlement, or route policy is correct.

## Verification commands

Use the smallest relevant suites first:

```bash
bun test \
  apps/project-management-app/src/app/route-contract.test.ts \
  apps/project-management-app/src/app/route-redirects.test.ts \
  apps/project-management-app/src/app/navigation.test.ts \
  apps/project-management-app/src/app/backend-proxy-config.test.ts

bun test \
  apps/app-shell-app/src/app/proxy.test.ts \
  apps/app-shell-app/src/lib/workspaceRegistry.test.ts

bun run quality:shell-routes
bun run quality:shell-manifest
```

Add new focused route-policy tests to this set as they are introduced. Run broader suites only after the focused failures are understood, especially in the current dirty workspace.

## Success criteria

The routing hardening work is complete when:

1. Every retained top-level alias is covered by a passing shell test and local runtime proof.
2. Sidebar, command palette, and direct access share one tested exposure policy.
3. Unknown paths produce a Project Management not-found state and telemetry.
4. Manifest, module catalog, contract, and README no longer make contradictory maturity claims.
5. Focused Project Management and App Shell routing suites pass.
6. Authenticated browser and backend proof is recorded separately from source/test proof.
7. The linked checklist contains evidence for every completed row and no unresolved high-priority routing item remains.

## Delivery posture

Implement in small, reversible slices:

1. shell aliases;
2. exposure selectors and guards;
3. not-found behavior;
4. metadata reconciliation;
5. guard expansion;
6. authenticated and public-host proof.

Do not bundle unrelated Project Management feature work into the routing change set. The current worktree already contains user-owned modifications, so each slice should use scoped diffs and focused verification.

---

## Status review — 2026-07-27

Phase status against the phased plan above. Nothing in the phase definitions,
operating decisions, or success criteria has been rewritten; this section
records execution state only.

| Phase | Status | Basis |
| --- | --- | --- |
| 0 — Confirm policy language | Delivered | Exposure policy table encoded in the contract |
| 1 — Restore top-level compatibility redirects | Delivered + live-proven | Five aliases `307` with query preserved through `:3000` |
| 2 — Enforce route exposure consistently | **Partially delivered — inconsistency found** | See "Open, with new evidence" below |
| 3 — Add a diagnosable not-found route | **Delivered + browser-proven** | Two-sided Playwright proof on `:3003` |
| 4 — Reconcile status metadata | Open | Manifest/catalog/README reconciliation outstanding |
| 5 — Strengthen automated guards | Open | Exposure-policy and cross-app-redirect guards outstanding |
| 6 — Runtime and browser proof | **Partially proven** | Lane table below |

### Phase 6 lane status

| Lane | Status |
| --- | --- |
| Shell alias | **Proven** — all five aliases, query preserved |
| Authentication | **Proven** — unauthenticated canonical targets `307` to `/login` with encoded `returnTo` |
| Not found | **Proven** — browser-verified, two-sided, on `:3003` |
| Direct route | **Partially proven** — hidden denied; internal inconsistent (below) |
| Entitlement | **Blocked** — needs an authenticated user without Projects access |
| Navigation | **Blocked** — audience-gated discovery needs a session |
| Backend read | **Not performed** — `/backend/*` returns `401` unauthenticated |
| Persistence | **Not performed** |
| Public host | **Not performed** |

Blocker for every blocked lane: there is no non-interactive session issuance for
`127.0.0.1:3000`. No auth-bypass env, seeded test user, or stored Playwright
`storageState` exists in `apps/app-shell-app`, `services/App-Shell`, `env/`, or
`launch/`; sessions are Micronaut-backed. An auth bypass was deliberately not
built, since manufacturing the lane would invalidate the proof.

The Phase 6 rule still holds and was respected: **a direct-port `200` was not
treated as proof** of shell authentication, entitlement, or route policy. On
`:3003` every `/projects/*` path in every exposure class returns `200`, so
status code separates no class; rendered output was the discriminator.

### Open, with new evidence — Phase 2

Five paths in `PROJECTS_INTERNAL_ONLY_ROUTE_PATHS` all compute
`state: "internal"`, but only `/projects/admin/design-system` renders the
access-denied surface. `/projects/github`, `/projects/automation`, and
`/projects/manager/task-log` render full route content unauthenticated.
`isProjectsDirectAccessDenied()` (`apps/project-management-app/src/app/navigation.ts`)
returns `false` whenever `getProjectsRouteExposure(path)` yields no entry, which
is the likely divergence between the contract readiness map and the navigation
exposure lookup. This is Phase 2 + Phase 5 work: the guard expansion should fail
on exactly this drift. Detail in the source report's 2026-07-27 closure addendum.

### Intentionally retained behavior

Recorded so later passes do not re-litigate these as defects:

1. **The five top-level legacy aliases are retained, not retired.**
   `/workload/meetings`, `/workload/agents`, `/task-log`, `/library`, and
   `/object-library` stay supported, sourced from
   `PROJECTS_TOP_LEVEL_ROUTE_REDIRECTS` in
   `libraries/contracts/projects/src/routes.ts` and applied in App Shell before
   `getShellAppByRoute()`. No literals are duplicated in the shell. They `307`
   with the query string preserved, and the canonical destination — not the
   alias — performs session/entitlement gating.

2. **The soft-404 is retained by decision.** Projects is served by the Next
   optional catch-all (`src/app/[[...path]]`), so unknown `/projects/*` URLs
   return **HTTP 200** with the SPA shell and react-router renders the
   not-found surface client-side. This satisfies the "unknown routes are
   errors, not dashboard intent" operating decision, but is not a true HTTP
   404. Emitting a real 404 status would require the catch-all page or
   middleware to resolve the route table *and* session permissions
   server-side; that is deferred as a separate decision and is explicitly not
   a defect of this strategy.

3. **Nested legacy `/projects/*` redirects resolve client-side.** They return
   `200` and then rewrite the URL in-browser (verified: `/projects/project-manager`
   → `/projects/manager`), rather than issuing an HTTP redirect. Consistent
   with the catch-all architecture and retained.

### Success criteria not yet met

Criteria 2, 4, 5, 6, and 7 remain open. Criteria 1 and 3 are met. Criterion 6
(authenticated browser and backend proof recorded separately) is the gating
item and cannot advance until a session lane exists.
