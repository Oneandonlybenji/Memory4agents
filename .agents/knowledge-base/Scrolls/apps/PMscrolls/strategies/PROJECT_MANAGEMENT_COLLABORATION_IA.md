# Project Management Collaboration IA

Date: 2026-06-18

This defines the information architecture for the collaboration expansion work: whiteboards, mind maps, proofing and approvals, Scrolls-backed docs, Slack/Jira/Figma integrations, SLAs, and email-in.

## Principles

- Keep collaboration route actions read-only or disabled until feature-specific mutation workflows and release proof are green.
- Sidebar and command-palette entry points may be visible after backend read capability, permission policy, and checklist evidence exist for the route.
- Keep operational surfaces dense and repeat-user oriented; avoid marketing-style overview pages.
- Treat Scrolls as the first docs source and project docs as app-owned persisted documents.
- Treat approvals as the shared proofing domain for docs, Scrolls, whiteboards, mind-map branches, attachments, tasks, Figma files, Jira issues, and email-in requests.
- Keep settings and credentials backend-owned; browser UI may show status and disabled controls but must not hold secrets.

## Surface Map

| Surface | Primary Collaboration Role | Features | Route Or Placement | Current Entry Policy |
| --- | --- | --- | --- | --- |
| Dashboard | Risk, attention, and response queue | SLA warnings, SLA breaches, approval requests, failed integration sync, untriaged email-in, high-risk collaboration activity | Dashboard risk panels and work queue; no new public route | Show only contract-backed summaries after backend proof |
| Project Detail | Project-scoped collaboration hub | Whiteboards, mind maps, docs, approvals, linked integrations, SLA clocks, email threads | Project detail panels/tabs linking to internal feature routes | Deep links allowed after object permission checks |
| Task Detail | Action surface for task-owned collaboration | Task-linked boards/maps, deliverable approvals, Jira issue links, Figma frame links, SLA timers, email comments | Task detail panel sections and actions | Inline actions stay disabled until mutation flows are complete |
| Scrolls/Docs | Documentation and proof seed | Scrolls browser, project docs landing, templates, doc search, approval status, review cadence | `/projects/scrolls` plus `/projects/docs` | Sidebar entry visible; Scrolls read-only and app-owned docs editable only through backend policy |
| Integrations | Connection and sync operations | Slack, Jira, Figma accounts, credential refs, webhooks, sync jobs, external object links | `/projects/integrations` | Sidebar entry visible; settings remain read-only until OAuth, verification, retry, and support tooling are complete |
| Settings | Admin-owned configuration | Collaboration feature flags, role policy, credential ownership, SLA calendars, email routing, audit/retention policy | Workspace/admin settings and support routes, not primary app navigation | Platform/admin-only until permission matrix and rollback proof are complete |

## Feature Route Ownership

| Feature | Internal Route | Backend Base | IA Placement |
| --- | --- | --- | --- |
| Whiteboards | `/projects/whiteboards` | `/backend/projects/collaboration/whiteboards` | Project and task detail deep links, dashboard activity rollups |
| Mind Maps | `/projects/mind-maps` | `/backend/projects/collaboration/mind-maps` | Project planning, task decomposition, decision/risk mapping |
| Proofing And Approvals | `/projects/approvals` | `/backend/projects/collaboration/approvals` | Docs, Scrolls, task deliverables, Figma/Jira/email proof requests |
| Docs | `/projects/docs` | `/backend/projects/collaboration/docs` | Docs landing backed by Scrolls and app-owned project docs |
| Integrations | `/projects/integrations` | `/backend/projects/collaboration/integrations` | Slack/Jira/Figma settings, sync state, external object links |
| SLAs | `/projects/slas` | `/backend/projects/collaboration/slas` | Dashboard risk panels, project/task/detail clocks, approvals, email-in |
| Email-In | `/projects/email-in` | `/backend/projects/collaboration/email-in` | Workspace inbox, project/task/approval routing, first-response clocks |

## Navigation Gate

Sidebar/header entry points for the new collaboration routes are now allowed because the checklist has source-backed backend read paths, permission policy, route contracts, and disabled mutation controls. Keep these routes in the Collaboration sidebar group and command palette, and keep unfinished mutation controls disabled until feature proof closes.

The gate may stay closed for any future collaboration route until all of these are true:

- Backend read paths are live for the route.
- Mutation paths either work with permission checks or are visibly disabled.
- Route-level feature flag exists and defaults to internal/disabled.
- Read-only, permission-denied, offline, empty, and degraded states are tested.
- Checklist evidence includes route, backend, data, and browser proof for that feature.

The current visible Collaboration entries are `/projects/whiteboards`, `/projects/mind-maps`, `/projects/approvals`, `/projects/docs`, `/projects/integrations`, `/projects/slas`, and `/projects/email-in`. `/projects/scrolls` remains the existing Scrolls browser entry under the Workspace section.

## Cross-Surface Rules

- Dashboard cards link to the owning object surface, not to generic reports.
- Project and task detail links must carry project/task/object ids and re-check permissions server-side.
- Docs and approval references must store exact source object, revision/version, approval request id, and review due date where available.
- Integration links must store provider, external object type, external id, source URL, sync status, and last sync/failure metadata.
- SLA clocks must expose warning/breach state consistently across dashboard, task detail, project detail, approvals, and email-in.
- Email-in routes must preserve sender policy, assignment, routing result, linked project/task/approval/doc, attachment artifact refs, and quarantine state.

## Verification Hooks

- Route contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Internal app routes: `apps/project-management-app/src/app/routes.ts`
- Shared route UI: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Scrolls browser: `apps/project-management-app/src/app/project_mangement_components/ScrollsLibraryPage.tsx`
- Checklist contract: `.agents/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md`
