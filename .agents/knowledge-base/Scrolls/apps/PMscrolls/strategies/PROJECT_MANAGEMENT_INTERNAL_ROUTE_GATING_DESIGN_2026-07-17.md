# Project Management Internal-Route Gating — Design & Decision (2026-07-17)

**Status:** Accepted (mechanism), implementation in progress
**Owners:** Project Management + App Shell platform
**Relates to:** [Routing hardening checklist](../checklists/PROJECT_MANAGEMENT_ROUTING_HARDENING_CHECKLIST_2026-07-16.md)
(P0 — Align readiness with navigation and direct access), and the exposure
policy added to `apps/app-shell-app/contracts/projects/src/routes.ts`.

## Problem

Project Management route readiness classifies routes as `ready` / `preview` /
`internal` / `hidden`. Discovery (sidebar, command palette) and direct access
must honor those states, and `internal` routes must be limited to an internal
audience. The open question was the **gate mechanism**.

## Decision

Gate internal routes by **permission**, not by feature flag.

- **Rejected: feature flag.** Per-tenant flags live only in org-scoped
  `company_settings` and are consumed at the shell edge to gate *whole apps*
  (`fetchCompanySettingsFeatureFlags` → registry). They are **never forwarded
  into the Projects subapp**, so gating routes by flag is net-new transport, and
  a flag is a rollout switch, not a per-user audience gate.
- **Chosen: permission.** Permissions are already tenant-scoped and already
  delivered to both sides:
  - Backend: `ProjectsAccessPolicy` (`requireReadAccess`/`Write`/`Manage`) reads
    them off `AuthenticatedSession`.
  - Client: `/backend/session/check` → `current-user.tsx` → `permissions.ts`
    (`resolveProjectsWorkspacePermissions`) already mirrors that policy exactly.

  This mirrors the existing internal-app precedent (`tech`/`sandbox` gated by
  `canAccessRegistryApp` = `platform.admin` OR required permission), lifted to
  route granularity.

**Predicate (org-scoped):** `canAccessInternal = isPlatformAdmin() || canManage`
(org owner/admin, workspace admin, manage permissions). Zero new permission to
provision; a dedicated `app.projects.internal` permission can be added to both
sides later without changing the shape. Workspace-scoped granularity is a future
refinement, not a blocker.

## Enforcement (defense in depth)

| Layer | Mechanism | Authority |
| --- | --- | --- |
| Backend (authoritative) | `ProjectsAccessPolicy.requireInternalAccess` applied to internal-route controllers (`ProjectsGitHubController`, `ProjectWorkflowController`) → `403` | **Real RBAC** |
| Client discovery | `isProjectsRouteDiscoverable(path, surface, { internalAudienceEnabled: permissions.canAccessInternal })` — internal shown only to internal audience; hidden never shown | UX (don't advertise) |
| Client direct access | `isProjectsDirectAccessDenied(path, ctx)` in `Layout` → renders `ProjectsNotFound` (hidden always; internal unless permitted) | UX (don't render unusable routes) |

Threat model: endpoints are already authenticated + tenant-scoped (no
cross-tenant leak); the gap closed here is the **intra-tenant** one — any Projects
reader could previously reach automation/github/operations. The backend gate is
the fix; the client layers avoid rendering/advertising routes the user can't use.

## Semantics

| State | Sidebar | Command palette | Direct access |
| --- | --- | --- | --- |
| ready / preview | visible | visible | allowed |
| internal | audience-gated | audience-gated | audience-gated (else not-found) |
| hidden | hidden | hidden | denied (not-found) |

`hidden` direct URLs render a diagnosable Projects not-found (owner decision:
not-found, not a silent dashboard redirect), showing only the pathname (never
query values).

## Keeping both sides in sync

The client `canAccessInternal` (`permissions.ts`) is defined to equal the backend
`ProjectsAccessPolicy.canAccessInternal`. Any change to one predicate must be
mirrored in the other; both carry a comment pointing at the counterpart.

## Out of scope / follow-ups

- Dedicated `app.projects.internal` permission + catalog wiring.
- Workspace-scoped (not just org-scoped) resolution.
- P1: replace the router wildcard dashboard redirect with a not-found + telemetry
  for genuinely unknown `/projects/*` paths (distinct from this exposure gate).
