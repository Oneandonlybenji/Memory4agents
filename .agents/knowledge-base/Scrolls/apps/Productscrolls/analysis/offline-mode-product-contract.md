# Offline Mode Product Contract

This document defines the intended product contract for offline mode across the WA-AAS shell and sub-apps.

It is a working decision document for the implementation plan that starts with:

1. define the contract
2. align runtime capability checks
3. unify settings, boot, and fallback behavior
4. harden route and startup diagnostics

## Decision Summary

Offline mode should be treated as a first-class browser capability, not a localhost-only feature.

The contract for v1 is:

- Offline mode does not introduce a second port topology.
- Online and offline use the same public routes and same app identities.
- Offline support is browser-scoped and capability-based.
- Offline support is read-only in v1.
- Offline access requires a prior successful online session in the same browser profile.
- Backend APIs are never the offline source of truth.
- Offline app state comes from cached app documents/assets plus app-owned fallback data.
- Unsupported runtimes must hide the offline setting entirely.

## Live Topology

The live deployment remains:

- shell on `3000`
- backend on `8080`
- sub-apps on internal ports:
  - chat `3001`
  - crm `3002`
  - projects `3003`
  - finance `3004`
  - creative `3005`
  - sandbox `3069`

Source:

- `config/ports.mjs`
- `apps/app-shell-next/src/proxy.ts`
- `scripts/provision-vps.sh`

Offline mode does not add any new public or internal ports. The port topology is identical; only the browser behavior changes when the network or backend becomes unavailable.

## Runtime Contract

Offline mode is supported only when all of the following are true:

- the runtime is a secure context, or localhost-equivalent browser dev context
- service workers are available
- browser storage is available
- the app has already been loaded online at least once and has cached assets

Supported runtime classes:

- hosted HTTPS origins: supported
- localhost, `127.0.0.1`, `::1`: supported for development
- non-local plain HTTP origins: unsupported
- browsers without service-worker support: unsupported
- browsers where storage is blocked: unsupported

Implication:

- `localhost` is a development subset of the supported runtime model
- `localhost` is not the product rule

## App Support Matrix

This contract distinguishes between:

- asset-cached: the app shell or document can still load offline
- usable offline: the app can bootstrap into a meaningful read-only experience with fallback data

### V1 Supported

- `app-shell-next`
  - asset-cached: yes
  - usable offline: partial
  - behavior: cached shell routes and offline landing states may render, but backend-backed account, auth, billing, and settings mutations remain unavailable

- `chat-app`
  - asset-cached: yes
  - usable offline: yes
  - behavior: cached app boot plus read-only fallback data

- `crm-tool`
  - asset-cached: yes
  - usable offline: yes
  - behavior: cached app boot plus read-only fallback CRM snapshot

- `finance-app`
  - asset-cached: yes
  - usable offline: yes
  - behavior: cached app boot plus read-only fallback finance snapshot

- `creative-app`
  - asset-cached: yes
  - usable offline: yes
  - behavior: cached app boot plus read-only fallback creative workspace state

- `project-management`
  - asset-cached: yes
  - usable offline: yes
  - behavior: cached app boot plus read-only fallback project, team, and state models

### V1 Unsupported

- `sandbox`
  - unsupported for the shared offline contract in v1
  - reason: it has separate offline/network handling and is not part of the shell-routed product contract

## Authentication And Session Contract

Offline mode is for returning users, not first-time sign-in.

Rules:

- A user must successfully authenticate online at least once in the same browser profile before offline access is allowed.
- Offline mode never creates or refreshes a backend session.
- `/backend/*` remains online-only.
- If the browser has no prior authenticated app state and no cached offline data, offline launch is not allowed and the user gets an offline-unavailable screen.
- When connectivity returns, the app must revalidate the backend session before switching back to live mode.
- If session revalidation fails, the app must move to a re-auth-required state and stop presenting live organization data as current.

Security stance for v1:

- cached read-only offline views are allowed only as a continuity mechanism for a previously authenticated browser
- offline mode is not a bypass for sign-in, org membership checks, or fresh backend authorization

## Data Contract

Offline data is read-only in v1.

Rules:

- All backend mutations fail fast while offline.
- There is no mutation queue, background sync queue, or deferred write replay in v1.
- Offline data is derived from app-owned fallback models and last-synced browser state.
- The UI must clearly mark offline content as offline or last-synced.
- On reconnect, the app refreshes from live APIs and replaces stale offline views.

Out of scope for v1:

- queued writes
- optimistic mutation replay
- merge conflict resolution
- cross-device offline synchronization

## Route Contract

### Public/App Routes

These routes may be served from cache when supported:

- `/`
- `/chat`
- `/crm`
- `/finance`
- `/projects`
- `/creative`

Rules:

- If the route and its assets are cached, the app may boot offline.
- If the route is not cached, the service worker should return the app offline document or a clear offline-unavailable response.
- Offline boot must never depend on a successful `/backend/session/check`.
- Protected app-route proxying must treat these cases distinctly:
  - `live`: valid session check, rewrite normally
  - `backend_unavailable`: shell route may continue to the cached app when the backend/session check is unavailable
  - `re_auth_required`: shell route may continue to the cached app only when the browser previously authenticated online and offline mode is enabled
- The shell proxy should persist the last app-route state for diagnostics via route-state response metadata instead of collapsing every failure into a login redirect.
- Offline continuity for protected routes requires both:
  - an offline-mode browser preference enabled for this browser
  - a previously authenticated online browser marker from a successful online preferences/session bootstrap

### Auth Routes

These routes remain online-only for functional behavior:

- `/login`
- `/signup`
- password reset and email verification routes

Rules:

- Auth pages may render from cache if already visited, but they must not pretend to complete auth while offline.
- If launched offline, auth routes should show an explicit offline/auth-unavailable state instead of a misleading live form flow.
- Cached auth pages should disable submit flows while offline and tell the user that authentication requires a live connection.

### Backend Routes

- `/backend/*` is always online-only
- service workers must not treat backend routes as offline content sources

## Preference Contract

Offline mode has one product meaning and one user-visible toggle.

Rules:

- The toggle is visible only when the runtime can actually support offline mode.
- The toggle controls service-worker registration state and app fallback eligibility together.
- A disabled toggle means:
  - do not register or keep offline support active
  - do not serve app-level offline fallback models
- An enabled toggle means:
  - register offline support where supported
  - allow offline bootstrap and read-only fallback behavior

Preference scope:

- browser-scoped at runtime
- optionally mirrored to backend user preferences for consistency across supported browsers
- backend preference values must not override runtime capability checks

## UX Contract

Users must be able to tell whether they are looking at live or offline data.

Required UX states:

- live
- offline read-only
- reconnecting
- re-auth required
- offline unavailable

Required UI behavior:

- show a visible offline banner or status when in offline mode
- show last-sync time when available
- disable or intercept save/update/delete actions while offline
- provide a retry/reconnect action when network returns

## Observability Contract

The platform should distinguish at least these cases:

- shell port/process unavailable
- sub-app port/process unavailable
- backend unavailable
- session rejected
- offline fallback engaged
- offline unavailable because nothing was cached
- last protected app-route state (`live`, `backend_unavailable`, `re_auth_required`)

This applies to both logs and user-facing diagnostics.

## Current Code Inventory

These files represent the current offline implementation surface:

- topology and routing
  - `config/ports.mjs`
  - `apps/app-shell-next/src/proxy.ts`
  - `scripts/check-local-runtime.mjs`
  - `scripts/provision-vps.sh`
  - `playwright.offline.config.ts`
  - `e2e/offline-mode.spec.ts`

- shared offline runtime
  - `apps/app-shell-next/src/app-shell/offline/register.ts`
  - `apps/app-shell-next/src/app-shell/offline/preference.ts`
  - `apps/app-shell-next/public/offline-sw.js`

- shell bootstrap
  - `apps/app-shell-next/src/app/components/PlatformEventsBootstrap.tsx`

- app bootstraps
  - `apps/chat-app/src/main.tsx`
  - `apps/crm-tool/src/main.tsx`
  - `apps/finance-app/src/main.tsx`
  - `apps/creative-app/src/main.tsx`
  - `apps/project-management/src/main.tsx`

- app fallback implementations
  - `apps/chat-app/src/features/offline-query.ts`
  - `apps/chat-app/src/app/current-user.tsx`
  - `apps/crm-tool/src/features/crm-core/api.ts`
  - `apps/crm-tool/src/features/crm-core/current-user.tsx`
  - `apps/finance-app/src/features/finance/api.ts`
  - `apps/finance-app/src/app/current-user.tsx`
  - `apps/creative-app/src/app/current-user.tsx`
  - `apps/project-management/src/features/offline-query.ts`
  - `apps/project-management/src/app/current-user.tsx`

## Known Gaps Against This Contract

The current codebase does not fully satisfy the contract yet.

Main gaps:

- the read-only offline mutation contract is not yet enforced consistently across every write path
- live vs offline vs re-auth-required state is not yet surfaced consistently in app chrome
- local startup diagnostics now exist as a CLI check, but they are not yet surfaced in the shell UI
- broader end-to-end regression coverage is still needed around offline launch, reconnect, and cached-route behavior on a fully provisioned browser runner

## Implementation Checklist

Completed in this rollout so far:

1. replaced localhost-only gating with capability-based gating
2. cleaned up preference semantics so supported runtimes share one toggle model
3. unified app fallback gating across the supported shell apps
4. added explicit `live`, `backend_unavailable`, and `re_auth_required` route states
5. added startup health checks for `3000`, `8080`, and the routed sub-app ports

Remaining implementation steps:

1. enforce the read-only offline mutation contract in UI and API layers
2. surface offline/live/re-auth state consistently in shell and app chrome
3. extend startup diagnostics from CLI-only checks into shell-visible diagnostics where useful
4. execute and expand the browser E2E harness for offline launch, reconnect, and cached-route behavior
