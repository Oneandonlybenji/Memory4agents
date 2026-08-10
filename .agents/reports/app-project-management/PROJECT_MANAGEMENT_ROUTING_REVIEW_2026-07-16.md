# Project Management Routing Review

**Date:** 2026-07-16  
**Status:** Source, test, and local unauthenticated-runtime review complete  
**Scope:** Project Management app routing, App Shell handoff, route contracts, navigation exposure, and proxy ownership  
**Checkout:** `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/f52571e0ca12f5866d0780d5b42223489121b1eee40ca363999d3ccd09ad495e`

## Related artifacts

- [Routing hardening strategy](../../knowledge-base/Scrolls/apps/PMscrolls/strategies/PROJECT_MANAGEMENT_ROUTING_HARDENING_STRATEGY_2026-07-16.md)
- [Routing hardening checklist](../../knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_ROUTING_HARDENING_CHECKLIST_2026-07-16.md)

## Executive summary

The core `/projects/*` route chain is structurally coherent: App Shell owns authentication and entitlement checks, forwards the workspace to the Project Management app on port `3003`, and the app mounts its React Router tree through a Next.js catch-all page. The canonical contract currently contains 40 routes, and focused path-parity tests show no implementation-only route drift.

The review found two high-priority contract/runtime mismatches and two medium-priority routing-quality gaps:

1. Five declared top-level compatibility routes are unreachable because App Shell does not claim or redirect them.
2. Hidden and internal route states do not consistently control sidebar, command-palette, or direct-route exposure.
3. Unknown `/projects/*` URLs silently redirect to the dashboard instead of producing a diagnosable not-found state.
4. Module, manifest, README, and route-readiness metadata describe different levels of production maturity.

This is not a backend-data readiness report. Authenticated browser flows, authenticated `/backend/projects*` responses, write operations, and public-host behavior were not proved in this review.

## Routing architecture

```text
/projects/*
    |
    v
App Shell proxy
  - session check
  - entitlement check
  - subapp lookup
    |
    v
Project Management :3003
  Next [[...path]] catch-all
    |
    v
React Router route tree
    |
    v
Project page

/backend/* --------------------------> backend :8080

/task-log and other root aliases
    |
    v
App Shell finds no owning subapp
    |
    v
404 before Project Management can redirect
```

Primary ownership:

- Shell registration: `apps/app-shell-app/platform/app-shell/src/manifest/subapps.json`
- Shell access and forwarding: `apps/app-shell-app/src/app/proxy.ts`
- Next catch-all: `apps/project-management-app/src/app/[[...path]]/page.next.tsx`
- In-app router: `apps/project-management-app/src/app/routes.ts`
- Canonical route contract: `libraries/contracts/projects/src/routes.ts`
- Project navigation: `apps/project-management-app/src/components/Sidebar.tsx`
- Backend proxy configuration: `apps/project-management-app/src/app/next.config.ts`
- Compose target: `launch/compose.apps.yaml`

## Route inventory

| Contract category | Count |
| --- | ---: |
| Canonical routes | 40 |
| Redirects | 14 |
| Internal-only paths | 9 |
| Ready | 2 |
| Preview | 25 |
| Internal | 8 |
| Hidden | 5 |

The readiness totals cover all 40 canonical routes. The distribution shows that the workspace is predominantly preview/internal, even though some higher-level metadata calls it live or production-ready.

## Findings

### R1 — High: declared top-level aliases are dead before app handoff

The canonical contract declares these top-level compatibility redirects:

- `/workload/meetings`
- `/workload/agents`
- `/task-log`
- `/library`
- `/object-library`

Their destinations are Project Management routes, but none of the source paths begin with `/projects`. App Shell subapp lookup only associates the Project Management app with `/projects`, and the shell-level `projectsCompatRedirects` map is empty. Therefore the request never reaches the app router that understands the destination.

Local runtime evidence:

| URL | Result |
| --- | --- |
| `http://127.0.0.1:3003/task-log` | `404` |
| `http://127.0.0.1:3000/task-log` | `404` |

Consequence: the route contract and route documentation promise compatibility that neither the direct app nor the shell currently provides.

Recommendation: make App Shell the explicit owner of top-level legacy aliases, derive its redirect table from the canonical Project Management contract, preserve query strings, and let the canonical `/projects/*` target pass through normal session and entitlement enforcement.

### R2 — High: route exposure does not consistently follow readiness policy

The contract marks four operations routes hidden:

- `/projects/operations/deals`
- `/projects/operations/conversations`
- `/projects/operations/agents`
- `/projects/operations/time-log`

It also identifies nine internal-only routes, including automation, workload, manager-tool, GitHub, and design-system paths.

The rendered sidebar constructs admin and operations groups directly, and the command palette maps workspace and operations items without applying a common readiness/exposure selector. A focused navigation test validates an exported workspace list, but it does not exercise every group rendered by the actual sidebar. This creates a green-test blind spot.

Local runtime evidence:

| URL | Result |
| --- | --- |
| `http://127.0.0.1:3003/projects/operations/deals` | `200` |

Consequence: hidden routes can be directly reachable, and internal or hidden items can be discoverable through navigation surfaces. The meaning of `hidden` and `internal` is therefore descriptive rather than enforced.

Recommendation: define route-state semantics once, derive sidebar and command-palette visibility from the canonical contract, and test the rendered navigation groups plus direct-route policy. If internal routes are intentionally available to specific roles or environments, encode that audience explicitly.

### R3 — Medium: unknown workspace routes silently become the dashboard

The app router ends with a wildcard route that redirects unknown paths to `/projects/`.

Consequence:

- stale or mistyped links appear to work while losing the requested destination;
- support and analytics cannot distinguish an invalid route from intentional dashboard navigation;
- compatibility regressions are harder to detect.

Recommendation: replace the wildcard dashboard redirect with a Project Management not-found surface that records the attempted path and offers a deliberate return to the dashboard.

### R4 — Medium: route and module maturity metadata disagree

Current sources describe different states:

| Source | Current signal |
| --- | --- |
| Module catalog | Transitional |
| App Shell manifest | Live |
| Route contract | 2 ready, 25 preview, 8 internal, 5 hidden |
| Project README | Some internal routes described as native production |

One concrete example is `/projects/admin/design-system`: the README describes it as native production, while the contract treats it as internal-only and its readiness resolution does not consistently communicate that status.

Consequence: launch decisions, navigation expectations, and operational claims can be based on whichever metadata source a reader happens to inspect.

Recommendation: assign each source a clear responsibility. The route contract should own route-level readiness and exposure; the App Shell manifest should describe shell registration and overall launch state; the module catalog should describe migration posture; the README should summarize those sources without inventing a fourth status model.

### R5 — Medium: current guards prove parity but not routing policy

The focused route-contract suite proves that canonical route paths and implementation paths align. Shell route and manifest guards also pass. Those checks do not currently prove:

- that every declared root alias resolves at the shell boundary;
- that actual rendered navigation excludes hidden routes;
- that internal routes follow an explicit audience policy;
- that unknown paths produce a not-found state;
- that readiness labels agree across metadata sources.

Recommendation: add policy-focused tests at the boundary where each rule is enforced instead of extending path-parity tests beyond their purpose.

## What is sound

- Project Management is consistently registered at `/projects` on port `3003`.
- App Shell applies session and entitlement checks to the canonical workspace route.
- `/backend/*` handling is ordered before the app catch-all.
- The app is configured for remote backend access rather than silently falling back to mock data.
- Docker targets the backend service at `http://backend:8080`.
- Canonical route paths and the current implementation are in parity: 40 contract paths with no implementation-only paths.

## Verification evidence

### Focused Project Management tests

```bash
bun test \
  apps/project-management-app/src/app/route-contract.test.ts \
  apps/project-management-app/src/app/route-redirects.test.ts \
  apps/project-management-app/src/app/navigation.test.ts \
  apps/project-management-app/src/app/backend-proxy-config.test.ts
```

Result: **19 passed, 0 failed**.

### Shell guards

```bash
bun run quality:shell-routes
bun run quality:shell-manifest
```

Results:

- Shell route guard passed with the repository's known baseline of seven violations.
- Shell manifest guard passed.

### Shell unit tests

```bash
bun test \
  apps/app-shell-app/src/app/proxy.test.ts \
  apps/app-shell-app/src/lib/workspaceRegistry.test.ts
```

Result: **66 passed, 8 failed**. The failures concern broader feature-flag and launchpad visibility expectations across apps; they are not evidence that the Project Management routing findings are fixed or caused by this review.

### Local runtime

At review time:

- App Shell on port `3000` was running.
- Project Management on port `3003` was running.
- Backend on port `8080` was healthy.
- Unauthenticated `http://127.0.0.1:3000/projects` returned a `307` to `/login?returnTo=%2Fprojects&proxyAlert=no_session`, confirming shell authentication ownership.
- The root alias and hidden-route results recorded above reproduced locally.

## Proof boundaries

| Proof lane | Status |
| --- | --- |
| Source and contract inspection | Complete |
| Focused Project Management tests | Complete |
| Shell route and manifest guards | Complete |
| Local unauthenticated route behavior | Complete |
| Authenticated browser navigation | Not performed |
| Authenticated backend reads | Not performed |
| Backend writes and persistence | Not performed |
| Public-host routing | Not performed |

## Recommended outcome

Execute the linked strategy in this order:

1. Restore shell ownership of declared top-level aliases.
2. Define and enforce route-state semantics across discovery and direct access.
3. Replace wildcard dashboard fallback with a not-found surface and telemetry.
4. Reconcile module, manifest, contract, and README status responsibilities.
5. Add focused guards and complete authenticated/runtime proof.

The linked checklist is the live execution record. This report should remain the stable review baseline rather than being overwritten with implementation progress.

## Workspace note

This review was performed in a dirty worktree containing pre-existing user changes, including Project Management routing and App Shell files. No conclusion assumes those changes are committed, and the report does not modify application source.

---

## Closure addendum — 2026-07-27 (runtime proof pass)

This addendum is appended without altering any finding, table, or conclusion
above. The 2026-07-16 review remains the stable baseline; this section records
only what was **additionally exercised against live local runtime** on
2026-07-27, and what remains genuinely unproven.

### Runtime available during this pass

| Lane | Reachable | Evidence |
| --- | --- | --- |
| Direct Projects, `127.0.0.1:3003` | Yes | `<title>project management</title>`, `basePath=/projects`; `/projects/` → `200`, `/` → `404` |
| App Shell, `127.0.0.1:3000` | Yes (unauthenticated only) | container `wa-aas-app-shell`, `/login` → `200`, `/` → `502` |
| Backend, `127.0.0.1:8080` | Container up, session-gated | `wa-aas-backend` healthy; `/backend/session/check` → `401` from the browser |
| Authenticated session | **No** | no non-interactive session issuance; see "Still not proven" |

**Build freshness confirmed** (the stale-build trap recorded at the P0 alias row
did not apply here): the chunks actually served by `:3003` contain
`This Projects page isn't available`, `unknown-route`, `access-denied`, and
`projects.route.not_found`, so the not-found work is present in the running build.

### R3 — unknown workspace routes: now proven in a real browser

Finding R3 ("unknown workspace routes silently become the dashboard") is
**resolved and browser-proven**. Playwright (chromium) against `:3003`, asserted
two-sided so a blank screen or hydration failure cannot pass:

| Path | not-found copy | requested path echoed | dashboard rendered |
| --- | --- | --- | --- |
| `/projects/` (control) | no | n/a | **yes** — objectives, task-relation-risk widgets |
| `/projects/zzz-nope` | **yes** | `/projects/zzz-nope` | no |
| `/projects/team/zzz-nope` | **yes** | `/projects/team/zzz-nope` | no |
| `/projects/manager/nope-nope` | **yes** | `/projects/manager/nope-nope` | no |

Each invalid path renders "This Projects page isn't available", echoes only the
path (no query/hash), and offers "Back to dashboard" inside workspace chrome.

**Timing note for future runs:** the workspace bootstrap takes roughly 30–90 s
unauthenticated, because `/backend/user-preferences`, `/backend/platform-events`,
and `/backend/session/check` each return `401` and the app settles into queued/
offline mode. A short (2–3 s) wait captures only the loading skeleton and will
read as a false negative. Wait on the not-found text, not on `networkidle`.

**Soft-404 unchanged and intentionally retained:** every `/projects/*` path,
valid or invalid, still returns **HTTP 200** from the Next optional catch-all.
The not-found state is client-side. A true HTTP 404 remains deferred.

### Direct-port route-class matrix (`:3003`), complete over the contract

Classes enumerated from `libraries/contracts/projects/src/routes.ts` — not
sampled — via `projectsRouteReadiness`, `PROJECTS_TOP_LEVEL_ROUTE_REDIRECTS`,
and `PROJECTS_LEGACY_ROUTE_REDIRECTS`:

| Class | Count | HTTP result |
| --- | --- | --- |
| ready | 2 | all `200` |
| preview | 30 | all `200` |
| internal | 9 | all `200` |
| hidden | 4 | all `200` |
| nested legacy (`/projects/*`) | 9 | all `200` (client-side redirect) |
| top-level legacy | 5 | all `404` — correct; these are App Shell-owned, not Projects-owned |
| invalid | 4 | all `200` (soft-404) |

HTTP status alone therefore separates **no** exposure class on the direct port —
consistent with the review's warning that a direct-port `200` proves nothing
about policy. Browser rendering, not status, is the discriminator.

### Observed exposure inconsistency (new, reproducible — feeds R2)

Rendered behavior for internal/hidden classes on `:3003`, unauthenticated:

| Path | Contract class | Rendered |
| --- | --- | --- |
| `/projects/operations/deals` | hidden | access-denied not-found ✅ policy-consistent |
| `/projects/admin/design-system` | internal | access-denied not-found ✅ gate closed |
| `/projects/github` | internal | **route content rendered** ("Method Not Allowed") ❌ |
| `/projects/automation` | internal | **route content rendered** ❌ |
| `/projects/manager/task-log` | internal | **route content rendered** ❌ |
| `/projects/tasks` | preview | route content rendered ✅ |
| `/projects/project-manager` | nested legacy | client-redirected to `/projects/manager` ✅ |

All five paths are in `PROJECTS_INTERNAL_ONLY_ROUTE_PATHS`
(`libraries/contracts/projects/src/routes.ts:10-20`) and all compute
`state: "internal"`, yet only `/projects/admin/design-system` is denied. The
gate is `isProjectsDirectAccessDenied()`
(`apps/project-management-app/src/app/navigation.ts`), which returns `false`
when `getProjectsRouteExposure(path)` yields no entry — the likely divergence
between the contract readiness map and the navigation exposure lookup.

This **reinforces finding R2** (route exposure does not consistently follow
readiness policy) and is left open for the exposure-reconciliation and
guard-coverage work. It is recorded here as an observation; confirming whether
this is the intended audience-gate behavior requires an authenticated session.

### App Shell (`:3000`) — proven unauthenticated

Top-level aliases, query preserved (all `307`):

- `/task-log?tab=open&sort=recent` → `/projects/manager/task-log?tab=open&sort=recent`
- `/library?q=1` → `/projects/manager/library?q=1`
- `/object-library?probe=live` → `/projects/manager/object-library?probe=live`
- `/workload/meetings?x=y` → `/projects/workload/meetings?x=y`
- `/workload/agents?a=b` → `/projects/workload/agents?a=b`

Authentication gate, `returnTo` preserved and URL-encoded (all `307` → `/login`):
`/projects/`, `/projects/tasks`, `/projects/admin/design-system`,
`/projects/operations/deals`, `/projects/zzz-nope` each →
`/login?returnTo=<encoded path>&proxyAlert=no_session`.

Alias + gate compose correctly: `/task-log?tab=open` chains
`307 → /projects/manager/task-log?tab=open → 307 → /login?returnTo=…&proxyAlert=no_session`,
i.e. the alias only rewrites the path and the canonical destination performs the gating.

Also observed: `GET /` on `:3000` returns **502**, and `/api/health` returns
`404`. Recorded as live facts; neither is a routing finding and neither was
diagnosed in this pass.

### Still not proven — these lanes remain open

The `Proof boundaries` table above is **unchanged**. Per the blocked-lane
policy, none of the following may be closed from source inspection, and mocked
browser proof is not live proof:

| Lane | Status | Exact blocker |
| --- | --- | --- |
| Authenticated browser navigation | **Blocked** | No non-interactive session issuance for `127.0.0.1:3000`. Every `/projects/*` `307`s to `/login?…&proxyAlert=no_session`; no auth-bypass env, seeded test user, or stored `storageState` exists in `apps/app-shell-app`, `services/App-Shell`, `env/`, or `launch/`. Sessions are Micronaut-backed (`apps/app-shell-app/src/lib/auth/sessionCookies.ts`). An auth bypass was deliberately **not** built. |
| Entitlement | **Blocked** | Requires an authenticated user *without* Projects access; depends on the lane above. |
| Internal/hidden policy under an open audience gate | **Blocked** | `permissions.canAccessInternal` cannot be exercised true without a session. |
| Authenticated backend reads | **Not performed** | `/backend/*` returns `401` unauthenticated. |
| Backend writes and persistence | **Not performed** | Depends on authenticated backend reads. |
| Public-host routing | **Not performed** | No deployed/public host exercised in this pass. |

### Net effect on the review

- **R3 closes** — browser-proven, with the soft-404 caveat retained by decision.
- **R1 already closed** at the P0 rows (2026-07-17); re-confirmed live here.
- **R2 stays open and is now strengthened** by reproducible runtime evidence.
- **R4 and R5 unaffected** by this pass.
- Authenticated, entitlement, backend-data, and public-host lanes stay open.

