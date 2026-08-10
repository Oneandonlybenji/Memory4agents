<!-- bucket 0055 -->

#### apps/project-management-app/src/app/project_mangement_components

### ProjectAvatar
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ProjectAvatar.tsx`
- **Kind:** react
- **Purpose:** Renders a small circular avatar pill showing a member's initials derived from their name.
- **Props:** `{ name?: string | null; className?: string; title?: string }`
- **Variants/State:** none (pure presentational)
- **Uses:** —

### ProjectCollaborationCanvas
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ProjectCollaborationCanvas.tsx`
- **Kind:** react
- **Purpose:** Interactive whiteboard-style canvas for moving, aligning, grouping, and zooming shapes, with undo/redo toolbar. Exports default demo element data plus the main component.
- **Props:** likely `{ elements?, onChange?, ... }` (canvas state config; not fully enumerated)
- **Variants/State:** selection state, zoom/pan, undo/redo history via local canvas-state reducer
- **Uses:** `Button` (ui-kit), collaborationCanvas logic module (align/group/move/zoom/undo/redo)

### ProjectManagerWorkspacePages
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ProjectManagerWorkspacePages.tsx`
- **Kind:** react (page-level, multi-export)
- **Purpose:** Four large workspace pages for the Project Manager persona: overview, metrics, schema, and data-map views.
- **Props:** `none` (route-level components)
- **Variants/State:** `ProjectManagerWorkspacePage`, `ProjectManagerMetricsWorkspacePage`, `ProjectManagerSchemaWorkspacePage`, `ProjectManagerDataMapWorkspacePage`
- **Uses:** `Badge` (ui-kit), `projectContentSchema` (content-projects), react-router `Link`/`useSearchParams`, lucide icons

### ProjectPage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ProjectPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Main single-project workspace page with switchable views (list/board/table/calendar/timeline/chat), a task detail sheet, filters, and drag-and-drop support.
- **Props:** `none` (reads project id via `useParams`)
- **Variants/State:** view mode (`ViewType`), filter state, sheet open/close, mobile responsive layout
- **Uses:** `Sheet*` (ui-kit), `useIsMobile`, `useTaskRouteFilters`, `ProjectContext`, react-dnd `DndProvider`/`HTML5Backend`, `StableLoadingFallback`, `ProjectsRouteLoadingState`

### ProjectSupportPages
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ProjectSupportPages.tsx`
- **Kind:** react (page-level, multi-export)
- **Purpose:** Five secondary workspace pages: team deals, project library, project object library, workload meetings, and workload agents.
- **Props:** `none`
- **Variants/State:** `TeamDealsWorkspacePage`, `ProjectLibraryWorkspacePage`, `ProjectObjectLibraryWorkspacePage`, `WorkloadMeetingsWorkspacePage`, `WorkloadAgentsWorkspacePage`
- **Uses:** `OperationsPageShell`/`OperationsPanel`/`OperationsStatCard`/`ToneBadge`, `ProjectContext`, `TransitionSurfaceNotice`, `recurringSchedule` logic

### ProjectsDataPage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ProjectsDataPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Data/health dashboard summarizing portfolio health, attention queue, and team capacity, plus an Airtable explorer panel.
- **Props:** `none`
- **Variants/State:** search/filter local state
- **Uses:** `AirtableExplorer`, `ProjectContext`, `useProjectsTasksData`, `projectHealth` logic (attention queue, health snapshots, capacity signals), navigation constants

### ProjectsHeader
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ProjectsHeader.tsx`
- **Kind:** react
- **Purpose:** Top app-bar header for the Projects workspace: brand, project switcher, notifications, theme toggle, sync status, command palette trigger.
- **Props:** `ProjectsHeaderProps` (theme, project list/current project, sync state, notification/menu callbacks — not fully enumerated)
- **Variants/State:** notification popover open state, mobile menu state
- **Uses:** `LaunchpadBrand`/`Popover*`/`cn` (ui-kit), `useProjectsNotifications`, `StatusBadge`, `ProjectsSyncUiState` (from Layout)

### ProjectsMatrixWorkspacePage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ProjectsMatrixWorkspacePage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Priority/urgency matrix view of tasks across projects with switchable list/matrix/kanban/analytics sub-views.
- **Props:** `none`
- **Variants/State:** `MatrixView` = list | matrix | kanban | analytics; `PriorityBucket` buckets
- **Uses:** `ProjectContext` (PRIORITY_CONFIG/STATUS_CONFIG), `ProjectAvatar`, project-ui-theme helpers

### RBACPage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/RBACPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Full role-based access control admin UI: define roles, assign resource permissions, manage user-role assignments.
- **Props:** `none`
- **Variants/State:** role expand/collapse, search, edit mode per role; fetches/saves via `fetchProjectsRbacConfig`/`saveProjectsRbacConfig`
- **Uses:** `ProjectContext`, `useProjectsCurrentUser`, `ProjectAvatar`, project-ui-theme dynamic styles, `@wa-aas/projects-contracts` types

### RootProvider
- **Path:** `apps/project-management-app/src/app/project_mangement_components/RootProvider.tsx`
- **Kind:** react (context/provider)
- **Purpose:** Top-level Projects route provider composing current-user auth bootstrap, project context, and shell loading/error screens around an `Outlet`.
- **Props:** `none`
- **Variants/State:** internal loading/error screen sub-components
- **Uses:** `ProjectsCurrentUserProvider`, `ProjectProvider`, `WorkspaceShellLoadingLayout` (app-shell), `ProjectsWorkspaceLoadingPanel`

### SandboxMergePage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/SandboxMergePage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Landing page listing links to native Projects surfaces vs sandbox/prototype surfaces during a migration/merge period.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** react-router `Link`, lucide icons

### ScheduleWorkspacePage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ScheduleWorkspacePage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Calendar/schedule workspace with month/week navigation, recurring events, and write-action guarding.
- **Props:** `none`
- **Variants/State:** current month/week cursor, search/filter
- **Uses:** `date-fns` helpers, `ShellWriteActionNotice`/`useShellWriteActionGuard` (app-shell)

### ScrollsLibraryPage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ScrollsLibraryPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Browser for "Scrolls" knowledge docs with git-status/approval workflow (approve/reject decisions) and markdown viewer.
- **Props:** `none`
- **Variants/State:** approval decision state, search/filter
- **Uses:** `scrolls-approvals` lib, `fetchScrollsApprovalStore`/`saveScrollsApprovalRecord`, `usePersistentState`, `MarkdownViewer`, `useProjectsCurrentUser`

### Sidebar
- **Path:** `apps/project-management-app/src/app/project_mangement_components/Sidebar.tsx`
- **Kind:** react
- **Purpose:** Primary left navigation sidebar for the Projects workspace with collapsible sections, nav items, sync status, and collapse/expand toggle.
- **Props:** likely `{ collapsed, onToggleCollapse, syncState, ... }` (not fully enumerated)
- **Variants/State:** collapsed/expanded, section expand/collapse
- **Uses:** `AppShellTooltip`, `LaunchpadBrand` (ui-kit), navigation constants, `syncStatus` logic

### StatusBadge
- **Path:** `apps/project-management-app/src/app/project_mangement_components/StatusBadge.tsx`
- **Kind:** react
- **Purpose:** Small pill badge used across the Projects shell to surface short status labels (sync status, read-only flags).
- **Props:** `{ children: ReactNode; className?: string; title?: string }`
- **Variants/State:** —
- **Uses:** `cn` (ui-kit)

### TableView
- **Path:** `apps/project-management-app/src/app/project_mangement_components/TableView.tsx`
- **Kind:** react
- **Purpose:** Sortable, filterable, drag-reorderable table view of tasks with custom-field columns.
- **Props:** likely `{ tasks, filterState, ... }` (large prop signature, not fully enumerated)
- **Variants/State:** `SortKey`/`SortDir`, column drag-reorder via `useDrag`/`useDrop`
- **Uses:** `ProjectContext`, `getProjectsWriteControlState`, `ProjectFilterEmptyState`, `taskEstimates`/`customFieldValues`/`sprintViewPresentation` logic

### TaskCreatePanel
- **Path:** `apps/project-management-app/src/app/project_mangement_components/TaskCreatePanel.tsx`
- **Kind:** react
- **Purpose:** Panel/form for creating a new task from templates (blank, follow-up, deal follow-up, etc.) with priority, tags, estimates.
- **Props:** likely `{ onCreate, onClose, ... }` (not fully enumerated)
- **Variants/State:** selected template, form field state
- **Uses:** `ProjectContext` (PRIORITY_CONFIG), `projectHealth` (team capacity), `getProjectsWriteControlState`, `taskEstimates`

### TaskDetailPanel
- **Path:** `apps/project-management-app/src/app/project_mangement_components/TaskDetailPanel.tsx`
- **Kind:** react (largest component in bucket, 1866 lines)
- **Purpose:** Full task detail side panel: fields, comments, links (Jira/GitHub/CRM), dependencies, relations, recurrence.
- **Props:** `none` (reads active task from context)
- **Variants/State:** edit mode per field, dependency search, relation type
- **Uses:** `ProjectContext`, `ProjectAvatar`, `Badge` (ui-kit), `@wa-aas/projects-contracts` (Jira conflict/attach/search request builders), `getCrmRefHref`, `getProjectsWriteControlState`

### TasksWorkspacePage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/TasksWorkspacePage.tsx`
- **Kind:** react (page-level, largest file in bucket, 3315 lines)
- **Purpose:** Central multi-view tasks workspace (list/board/table/timeline/calendar) with bulk actions, filters, saved views, and route search-param sync.
- **Props:** `none`
- **Variants/State:** view mode, selection, filter panel, saved-view state
- **Uses:** react-router `useSearchParams`, `ProjectContext`, `TaskDetailPanel`, `TableView`, `TimelineView`, lazy-loaded sub-views

#### apps/project-management-app/src/app/project_mangement_components (team/admin/operations/workflows)

### TeamPage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/TeamPage.tsx`
- **Kind:** react (barrel re-export)
- **Purpose:** Thin re-export aliasing `TeamOverviewWorkspacePage` as `TeamPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `TeamWorkspacePages`

### TeamWorkspacePages
- **Path:** `apps/project-management-app/src/app/project_mangement_components/TeamWorkspacePages.tsx`
- **Kind:** react (page-level, multi-export, 2024 lines)
- **Purpose:** Six team-related workspace pages: overview, dashboard, management, matrix, salespeople, and managers views.
- **Props:** `none`
- **Variants/State:** `TeamOverviewWorkspacePage`, `TeamDashboardWorkspacePage`, `TeamManagementWorkspacePage`, `TeamMatrixWorkspacePage`, `TeamSalespeopleWorkspacePage`, `TeamManagersWorkspacePage`
- **Uses:** react-router `Link`, shared format helpers (formatDateLabel/formatHours/getProgressWidth)

### TimelineView
- **Path:** `apps/project-management-app/src/app/project_mangement_components/TimelineView.tsx`
- **Kind:** react
- **Purpose:** Gantt-style timeline/calendar view of tasks with zoom (day/week/month), dependency arrows, and drag support.
- **Props:** likely `{ tasks, filterState, ... }` (not fully enumerated)
- **Variants/State:** `ZoomLevel` = day | week | month
- **Uses:** `date-fns`, `ProjectContext`, `ProjectAvatar`, `ProjectFilterEmptyState`

### TransitionSurfaceNotice
- **Path:** `apps/project-management-app/src/app/project_mangement_components/TransitionSurfaceNotice.tsx`
- **Kind:** react
- **Purpose:** Small warning-styled notice banner with title and detail text, used to flag transitional/legacy surfaces.
- **Props:** `{ title: string; detail: string }`
- **Variants/State:** —
- **Uses:** —

### WorkloadWorkspacePage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/WorkloadWorkspacePage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Team workload/capacity dashboard with calendar-connection actions and per-member load visualization.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Badge` (ui-kit), `ShellWriteActionNotice`/`useShellWriteActionGuard`, `ProjectContext`, `ProjectAvatar`, `useProjectsCurrentUser`, Google Calendar connection mutation hook

### DesignSystemManager
- **Path:** `apps/project-management-app/src/app/project_mangement_components/admin/DesignSystemManager.tsx`
- **Kind:** react ("use client")
- **Purpose:** Admin UI for editing design tokens and viewing component-service wiring, backed by REST endpoints.
- **Props:** `none`
- **Variants/State:** tabs (`Tabs`/`TabsContent`/`TabsList`/`TabsTrigger`), token edit/search state
- **Uses:** `Badge`/`Button`/`Input`/`Tabs*` (ui-kit), `design-system/types`, `toProjectsAppHref`

### ProjectAdminDesignSystemPage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/admin/ProjectAdminDesignSystemPage.tsx`
- **Kind:** react ("use client", page-level)
- **Purpose:** Admin page wrapping `DesignSystemManager` with additional design-system preview/reference UI (typography, icons, layout showcase).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `DesignSystemManager`, `AppShellTooltip` (app-shell), many lucide icons

### OperationsAgentsPage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/operations/OperationsAgentsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Operations dashboard listing AI/automation agents with status tone and stats.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ProjectContext`, `OperationsPageShell`/`OperationsPanel`/`OperationsStatCard`/`ToneBadge`, `getProjectChatPath`

### OperationsConversationsPage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/operations/OperationsConversationsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Operations dashboard for conversation threads with a bar chart of activity and thread status tones.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ProjectContext`, `OperationsPageShell`/`OperationsPanel`/`OperationsStatCard`/`ToneBadge`, Recharts `Bar`/`BarChart`/etc. (ui-kit chart wrapper)

### OperationsDealsPage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/operations/OperationsDealsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Operations dashboard for sales deals with revenue bar chart and KPI cards.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ProjectContext`, `OperationsPageShell`/`OperationsPanel`/`OperationsStatCard`/`ToneBadge`, Recharts chart wrapper

### OperationsScaffold
- **Path:** `apps/project-management-app/src/app/project_mangement_components/operations/OperationsScaffold.tsx`
- **Kind:** react (multi-export layout/util components)
- **Purpose:** Shared building blocks for Operations pages: page shell, stat card, panel wrapper, and tone badge.
- **Props:** `OperationsPageShell({ title, subtitle, notice?, actions?, children })`; `OperationsStatCard({ label, value, detail, icon })`; `OperationsPanel({ title, description?, action?, children })`; `ToneBadge({ label, tone })`
- **Variants/State:** `ToneBadge` tone = neutral | success | warning | danger | info
- **Uses:** project-ui-theme surface constants

### OperationsTimeLogPage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/operations/OperationsTimeLogPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Operations dashboard summarizing logged/active time entries per team member.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ProjectContext`, `OperationsPageShell`/`OperationsPanel`/`OperationsStatCard`/`ToneBadge`

### current-user (ProjectsCurrentUserProvider)
- **Path:** `apps/project-management-app/src/app/project_mangement_components/current-user.tsx`
- **Kind:** context/provider
- **Purpose:** Fetches and provides the current Projects user with live/offline bootstrap modes, dev auto-login, timeout handling, and stable loading gate.
- **Props:** `ProjectsCurrentUserProvider({ children, loadingFallback?, errorFallback? })`
- **Variants/State:** bootstrap mode (live/offline), error kind (auth/backend/unknown), dev-admin session cooldown
- **Uses:** `@tanstack/react-query`, `fetchCurrentUser`/`fetchBackendApi` (static-server), `useStableLoadingGate` (app-shell)

### layout.next (RootLayout)
- **Path:** `apps/project-management-app/src/app/project_mangement_components/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root HTML layout importing Projects and app-level CSS and setting page metadata title.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** app-shell projects CSS, local app.css

### loading (re-export)
- **Path:** `apps/project-management-app/src/app/project_mangement_components/loading.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** Thin shim re-exporting the canonical Next.js route loader from `../loading.next`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### route-loading-state
- **Path:** `apps/project-management-app/src/app/project_mangement_components/route-loading-state.tsx`
- **Kind:** react (multi-export)
- **Purpose:** Themed loading state/panel/screen components for the Projects workspace during route/data loading, with per-route title configs.
- **Props:** `ProjectsRouteLoadingState({ title, compact? })`; `ProjectsWorkspaceLoadingScreen()`; `ProjectsWorkspaceLoadingPanel()`
- **Variants/State:** compact vs full loading display
- **Uses:** `WorkspaceRouteLoadingPanel`/`WorkspaceRouteLoadingScreen`/`WorkspaceRouteLoadingState` (app-shell)

### project-command-palette
- **Path:** `apps/project-management-app/src/app/project_mangement_components/project-command-palette.tsx`
- **Kind:** react
- **Purpose:** Command palette (Cmd+K style) for quick actions across Projects: navigate, filter tasks, bulk-create, focus tasks.
- **Props:** likely `{ open, onOpenChange, ... }` (not fully enumerated)
- **Variants/State:** —
- **Uses:** `WorkspaceCommandPalette` (app-shell), `projectHealth`/`taskRouteFilters` logic, `useNavigate`

### WorkflowBuilderPage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowBuilderPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Builder UI for project automation workflows: list, draft editor, publish/dry-run/archive/disable, and run history.
- **Props:** `none`
- **Variants/State:** selected workflow, draft form state, publish/dry-run actions
- **Uses:** `@wa-aas/projects-contracts/task-workflows` API functions, `workflow-builder-model`, `WorkflowList`, `WorkflowDraftEditor`, `WorkflowRunHistory`
