# Projects Admin Accordion Page Index

Date: 2026-07-21

Companion artifacts:
- [Completeness Report](../apps/PMscrolls/reports/ADMIN_ACCORDION_COMPLETENESS_REPORT_2026-07-21.md) — full per-page findings, data-layer traces, and contract-exposure evidence behind this index.
- [Completion Strategy](../strategies/PROJECTS_ADMIN_ACCORDION_COMPLETION_STRATEGY_2026-07-21.md) — lanes and sequencing for closing the gaps.
- [Completion Checklist](../../../Scrolls/checklists/PROJECTS_ADMIN_ACCORDION_COMPLETION_CHECKLIST_2026-07-21.md) — execution-lane `- [ ]` items derived from the report.

## Purpose and proof boundary

Inventory of every nav item in the project-management sidebar **Admin accordion** with a source-level completeness assessment of each page. Reflects the 2026-07-21 sidebar restructure: Team and Workload moved into the Collaboration group, and the Collaboration group moved inside the Admin accordion.

- Accordion definition: `SIDEBAR_ADMIN_NAV_GROUPS` in [apps/project-management-app/src/app/navigation.ts](../../../../apps/project-management-app/src/app/navigation.ts) (rendered by [Sidebar.tsx](../../../../apps/project-management-app/src/app/project_mangement_components/Sidebar.tsx), each group filtered through `filterProjectsSidebarNavItems`).
- Contract states from [apps/app-shell-app/contracts/projects/src/routes.ts](../../../../apps/app-shell-app/contracts/projects/src/routes.ts) (`projectsRouteExposure`): `preview` → sidebar-visible, `hidden` → never renders and direct access is **denied**.
- Completeness verdicts are from reading the page source and tracing its data hooks, not from runtime testing. Note `WorkloadWorkspacePage.tsx` carried a large uncommitted rewrite in the worktree at assessment time; the on-disk version was assessed.

**Verdict scale:** COMPLETE (real data + persisting writes) · FUNCTIONAL-READONLY (real backend data, no/peripheral writes) · PARTIAL (real data, advertised features disabled or proof-only writes) · MOCKED (polished UI over hardcoded/seed data) · STUB (skeleton).

## Executive tally

26 nav items across 5 groups. **21 render; 5 are contract-hidden dead entries.** Of the 21 rendering: 13 FUNCTIONAL-READONLY, 6 PARTIAL, 2 MOCKED. **Zero pages reach COMPLETE; zero are bare STUBs.** All live-data pages hydrate from `ProjectContext` → `fetchBackendApi(PROJECTS_API_ENDPOINTS.overview/state)` (real Kotlin backend; seed data only in lab/offline mode).

| Group | Items | Render? | COMPLETE | FUNC-RO | PARTIAL | MOCKED |
| --- | ---: | --- | ---: | ---: | ---: | ---: |
| Collaboration | 9 | all | 0 | 3 | 6 | 0 |
| Manager | 4 | all | 0 | 3 | 0 | 1 |
| Team | 5 | all | 0 | 5 | 0 | 0 |
| Data | 4 | 3 of 4 | 0 | 2 | 0 | 2 |
| Operations | 4 | **none** | 0 | 0 | 0 | 4 |

## Collaboration group

Components: `TeamPage.tsx` (re-export of `TeamWorkspacePages/TeamOverviewWorkspacePage.tsx`), `WorkloadWorkspacePage.tsx`, and seven wrappers over the parameterized `CollaborationExpansionPage.tsx` (2,765 lines). The seven collaboration pages all live-fetch records from the real `ProjectsCollaborationController` (`/backend/projects/collaboration/{featureKey}`, DB migration `V168__create_project_collaboration_tables`); their hardcoded parts are governance chrome (endpoint contracts, templates, keyboard paths), not the record source.

| Item | Route | ~LOC | Data | Verdict | Gap |
| --- | --- | ---: | --- | --- | --- |
| Team | /projects/team | 125 + model | live (`useTeamWorkspaceModel`) | FUNCTIONAL-READONLY | none |
| Workload | /projects/workload | 1,250 | live + real Google Calendar hooks | FUNCTIONAL-READONLY | only write is peripheral calendar-OAuth connect |
| Whiteboards | /projects/whiteboards | shared | live CRUD + proof writes | PARTIAL | full canvas editor disabled; template create disabled |
| Mind Maps | /projects/mind-maps | shared | live CRUD + proof writes | PARTIAL | structured editor disabled |
| Approvals | /projects/approvals | shared | live; richest proof writes (create/comment/request-changes/resubmit/approve) | PARTIAL | reviewer/reminder backend endpoints return status stubs |
| Docs | /projects/docs | shared | live | FUNCTIONAL-READONLY | landing list only; no authoring here |
| Integrations | /projects/integrations | shared | live (Slack/Jira/Figma secret-refs) | PARTIAL | disconnect disabled pending backend OAuth/revocation; no connect flow |
| SLAs | /projects/slas | shared | live policy rows | PARTIAL | policy creation disabled; SLA timer/breach endpoints are status stubs |
| Email-In | /projects/email-in | shared | live inbox rows | PARTIAL | receive/reply/triage handlers disabled |

## Manager group

Component: `ProjectManagerWorkspacePages/` (barrel re-export). All consume `useProjectManagerModel()` over `ProjectContext`. No writes anywhere.

| Item | Route | ~LOC | Data | Verdict | Gap |
| --- | --- | ---: | --- | --- | --- |
| Portfolio | /projects/manager | 425 | live | FUNCTIONAL-READONLY | none |
| Portfolio Metrics | /projects/manager/metrics | 199 | live | FUNCTIONAL-READONLY | none |
| Data Model | /projects/manager/schema | 270 | static `projectContentSchema` + live entity counts | FUNCTIONAL-READONLY | none |
| Relationships | /projects/manager/data-map | 803 | **entirely hardcoded** catalog constants | MOCKED | hand-maintained "live/target" labels = drift risk |

## Team group

Component: `TeamWorkspacePages/` + `shared.tsx` (~435 LOC shared cards). All consume `useTeamWorkspaceModel()` (live). All read-only; filters are local view state only.

| Item | Route | ~LOC | Verdict |
| --- | --- | ---: | --- |
| Team Dashboard | /projects/team/dashboard | 183 | FUNCTIONAL-READONLY |
| Team Management | /projects/team/management | 211 | FUNCTIONAL-READONLY |
| Team Matrix | /projects/team/matrix | 415 | FUNCTIONAL-READONLY |
| Team Salespeople | /projects/team/salespeople | 344 | FUNCTIONAL-READONLY |
| Team Managers | /projects/team/managers | 326 | FUNCTIONAL-READONLY |

## Data group

| Item | Route | ~LOC | Data | Verdict | Gap |
| --- | --- | ---: | --- | --- | --- |
| Projects Matrix | /projects/matrix | 1,038 | live (4 view modes, all derived in-page) | FUNCTIONAL-READONLY | none |
| Data | /projects/data | 1,217 | live; **one real write** (`syncPendingChanges` → backend) | FUNCTIONAL-READONLY | none material |
| Migration Map | /projects/merge | 281 | hardcoded `NATIVE_SURFACES` nav-card array | MOCKED | static by design (migration landing) |
| Design System | /projects/admin/design-system | 880 | hardcoded token/audit catalogs | MOCKED | **never renders** — see contract inconsistency below |

## Operations group — configured but dead

All four items point at routes **absent from `projectsProductionPaths`** → contract state `hidden` → filtered out of the sidebar AND direct access denied (Projects not-found). The group exists in `SIDEBAR_ADMIN_NAV_GROUPS` but renders nothing for any audience.

| Item | Route | ~LOC | Verdict |
| --- | --- | ---: | --- |
| Deals | /projects/operations/deals | 316 | MOCKED (seed-derived `buildOperationsState`; empty in prod) |
| Conversations | /projects/operations/conversations | 269 | MOCKED (same) |
| Agents | /projects/operations/agents | 316 | MOCKED (same; live links to project chat/detail) |
| Time Log | /projects/operations/time-log | 196 | MOCKED (same) |

## Cross-cutting findings / gap checklist

- [ ] **Operations group is dead weight**: 4 nav entries whose routes are contract-hidden + access-denied. Either add the routes to `projectsProductionPaths` (and give them first-class persisted data — they currently derive from seed projects/tasks and are empty in production) or remove the group from `SIDEBAR_ADMIN_NAV_GROUPS`.
- [ ] **Design System contract inconsistency**: `/projects/admin/design-system` is in `PROJECTS_INTERNAL_ONLY_ROUTE_PATHS` but omitted from `projectsProductionPaths`, so it computes `hidden`/denied instead of `internal`/audience-gated — the internal-routes flag can never reveal it. Reconcile in `apps/app-shell-app/contracts/projects/src/routes.ts`.
- [ ] **No admin surface reaches COMPLETE**: writes across all 21 rendering pages are limited to collaboration proof-writes (whiteboards/mind-maps/approvals), the Data page's pending-sync flush, and the Workload calendar-OAuth connect.
- [ ] Collaboration feature gaps advertised in-UI: whiteboard canvas editor, mind-map structured editor, approvals reviewer/reminder flow, integrations OAuth connect/disconnect, SLA timers/breach workflows, email-in receive/reply.
- [ ] `/projects/manager/data-map` is a hand-maintained catalog page (803 lines of constants) — verify against `module-catalog.yml`/route contract when routes change.

Key data-layer files for follow-up: `src/app/store/ProjectContext.tsx` (~4,700 lines), `src/features/projects/hooks/useProjectManagerModel.ts`, `src/features/team/hooks/useTeamWorkspaceModel.ts`, `src/features/offline-query.ts`, `src/app/logic/workloadPlanning.ts`, `src/app/logic/projectHealth.ts` (all under `apps/project-management-app/`).
