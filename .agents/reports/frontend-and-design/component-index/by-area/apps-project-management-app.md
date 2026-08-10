# Component index — `apps/project-management-app`

_89 source files across 3 bucket(s); 88 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0054 -->

#### apps/project-management-app/projects_pages

### ActivityLogPage
- **Path:** `apps/project-management-app/projects_pages/ActivityLogPage.tsx`
- **Kind:** react
- **Purpose:** Renders a system-wide activity log with tabs, filters, search, and a table of user actions (auth/user/finance/product/system/crm/marketing) with status badges.
- **Props:** `none`
- **Variants/State:** categoryIcons map by activity category; filter/search local state.
- **Uses:** Card, Button, Badge, Tabs, Input, Select, Table, Avatar (`@wa-aas/ui-kit/primitives`), lucide-react icons.

### LibraryPage
- **Path:** `apps/project-management-app/projects_pages/LibraryPage.tsx`
- **Kind:** react
- **Purpose:** Asset library page with file management and Vert-powered multi-format conversion (images/video/audio/docs), cloud storage integration, grid/list views.
- **Props:** `none`
- **Variants/State:** grid/list view mode, dialogs for conversion/upload.
- **Uses:** Layout (`@wa-aas/workspace-ui/LegacyWorkspaceLayout`), Card, Button, Input, Badge, Dialog, Tabs, Separator (ui-kit primitives), lucide-react icons.

### ObjectLibraryPage
- **Path:** `apps/project-management-app/projects_pages/ObjectLibraryPage.tsx`
- **Kind:** react
- **Purpose:** Media object library (images/video) with animated grid/list, filtering, sorting, favoriting, and dropdown/dialog actions.
- **Props:** `none`
- **Variants/State:** view mode (grid/list), playing/paused video state, filters, sort order.
- **Uses:** Layout, Card, Badge, Tabs, Dialog, DropdownMenu, Select (ui-kit primitives), `motion/react` for animation, lucide-react icons.

### ProjectManagerDataMap
- **Path:** `apps/project-management-app/projects_pages/ProjectManagerDataMap.tsx`
- **Kind:** react
- **Purpose:** Static navigational data-map page linking to Project Manager sub-routes grouped by category (Projects & Planning, Tasks & Execution, etc.).
- **Props:** `none`
- **Variants/State:** — (static data array with route links)
- **Uses:** Card, Badge, Separator (ui-kit primitives), react-router `Link`, lucide-react icons.

### ProjectManagerMetricsPage
- **Path:** `apps/project-management-app/projects_pages/ProjectManagerMetricsPage.tsx`
- **Kind:** react
- **Purpose:** Analytics dashboard for project manager metrics: progress, budget, and status charts (bar/line/area/pie) plus KPI cards.
- **Props:** `none`
- **Variants/State:** — (static sample datasets)
- **Uses:** Layout, Card, Tabs, Badge (ui-kit), Recharts wrapper components from `@wa-aas/ui-kit/apps/app-shell-app/shell_components/chart`, lucide-react icons.

### ProjectManagerPage
- **Path:** `apps/project-management-app/projects_pages/ProjectManagerPage.tsx`
- **Kind:** react
- **Purpose:** "PM - Fields" page showing tabbed CRUD field configuration for Project Manager entities (Projects/Tasks/Milestones/Team).
- **Props:** `none`
- **Variants/State:** `activeTab` state; `handleEditClick` stub handler.
- **Uses:** Layout, Tabs, Badge (ui-kit), `ProjectsTab/TasksTab/MilestonesTab/TeamMembersTab` from `@wa-aas/workspace-ui/pm`, lucide-react icons.

### ProjectManagerSchemaPage
- **Path:** `apps/project-management-app/projects_pages/ProjectManagerSchemaPage.tsx`
- **Kind:** react
- **Purpose:** Displays entity schema browser for PM data model (fields, relationships, completion state) with entity selector and navigation.
- **Props:** `none`
- **Variants/State:** selected entity, memoized computations, navigate via react-router.
- **Uses:** Layout, Card, Badge, Button, Select, Progress (ui-kit), lucide-react icons.

### Projects
- **Path:** `apps/project-management-app/projects_pages/Projects.tsx`
- **Kind:** react
- **Purpose:** Simple projects overview page rendering a static list of sample projects with status/progress/team/priority cards.
- **Props:** `none`
- **Variants/State:** — (static array)
- **Uses:** Card, Button, Badge, Progress (ui-kit primitives), lucide-react icons.

### ProjectsMatrixPage
- **Path:** `apps/project-management-app/projects_pages/ProjectsMatrixPage.tsx`
- **Kind:** react
- **Purpose:** Multi-view (list/matrix/kanban/analytics) projects browser with search and sample project dataset including budget/health/completion metrics.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `selectedView` ('list'|'matrix'|'kanban'|'analytics').
- **Uses:** Layout, Card, Button, Input, Badge, Tabs (ui-kit), lucide-react icons.

### SchedulePage
- **Path:** `apps/project-management-app/projects_pages/SchedulePage.tsx`
- **Kind:** react
- **Purpose:** Full scheduling/calendar page: events, tasks, projects, time logs, and cron tasks in a calendar UI with modals for each entity type.
- **Props:** `none`
- **Variants/State:** mobile-responsive via `useIsMobile`; navigation; multiple dialog/sheet open states.
- **Uses:** Layout, ScrollArea, Card, Button, Badge, Calendar, Sheet, Dialog (ui-kit); `UserAvatar`, `EventModal`, `TaskModal`, `ProjectModal`, `TimeLogModal`, `CronTaskManager` from `@wa-aas/workspace-ui`; local `getAllUsers`/cron-task loaders; toast.

### TaskLogPage
- **Path:** `apps/project-management-app/projects_pages/TaskLogPage.tsx`
- **Kind:** react
- **Purpose:** Log of task/team actions (created/updated/deleted/login/etc.) with category/severity filters and tabs.
- **Props:** `none`
- **Variants/State:** filter state; theme via `useTheme`.
- **Uses:** Layout, Card, Badge, Button, Input, Select, Tabs, ScrollArea, Separator (ui-kit); `UserAvatar` (`@wa-aas/workspace-ui`); local `ThemeContext`.

### TaskMatrixPage
- **Path:** `apps/project-management-app/projects_pages/TaskMatrixPage.tsx`
- **Kind:** react
- **Purpose:** Multi-view (list/matrix/kanban/analytics) tasks browser with search over a sample task dataset (status/priority/estimates/subtasks).
- **Props:** `none`
- **Variants/State:** `searchQuery`, `selectedView`.
- **Uses:** Layout, Card, Button, Input, Badge, Tabs (ui-kit); `toSandboxRouteHref` from `@/lib/route-loader`; lucide-react icons.

### ProjectsTaskManagementPage (TasksPage.tsx)
- **Path:** `apps/project-management-app/projects_pages/TasksPage.tsx`
- **Kind:** react
- **Purpose:** Very large (6400+ line) full task-management page: task list/detail, epics, dialogs for creating/editing tasks, calendar picker, avatars — the primary Tasks workspace surface.
- **Props:** `none`
- **Variants/State:** many local states (search, filters, modals, selected task); mobile responsive.
- **Uses:** Layout, Card, Button, Input, Badge, Tabs, Dialog, Label, Textarea, Select, Popover, Progress, Separator, ScrollArea (ui-kit); `UserAvatar`, `TaskModal`, `EpicModal` (`@wa-aas/workspace-ui`); local `users` lib.

### TeamDashboardPage
- **Path:** `apps/project-management-app/projects_pages/TeamDashboardPage.tsx`
- **Kind:** react
- **Purpose:** Small team performance dashboard showing KPI cards (members, active today, avg hours, team score).
- **Props:** `none`
- **Variants/State:** — (static metrics array)
- **Uses:** Card (ui-kit primitives), lucide-react icons.

### TeamManagementPage
- **Path:** `apps/project-management-app/projects_pages/TeamManagementPage.tsx`
- **Kind:** react
- **Purpose:** Thin wrapper page that renders the shared `TeamManagement` component.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `TeamManagement` from `@wa-aas/workspace-ui/TeamManagement`.

### TechDebtPage
- **Path:** `apps/project-management-app/projects_pages/TechDebtPage.tsx`
- **Kind:** react
- **Purpose:** Tech-debt tracking/scoring workspace with charts (bar/line/pie/radar), filters, sliders, and item cards for feature/bug/refactor/architecture debt.
- **Props:** `none`
- **Variants/State:** search/filter state via `useMemo`; toast notifications.
- **Uses:** Layout, Card, Button, Input, Badge, Label, Slider, Select, Tabs, Progress (ui-kit); Recharts wrappers (`shell_components/chart`); `toast` from `@/notifications/sandbox-toast`.

### TechWorkspacePage
- **Path:** `apps/project-management-app/projects_pages/TechWorkspacePage.tsx`
- **Kind:** react
- **Purpose:** Landing/index page for the Tech workspace linking to Page Index, Tech Debt, Developer Studio, etc.
- **Props:** `none`
- **Variants/State:** — (static link data derived from `getTechWorkspaceSnapshotDateLabel`)
- **Uses:** Badge, Button, Card (ui-kit); react-router `Link`; local `lib/tech-workspace-snapshot`.

### TimeLogPage
- **Path:** `apps/project-management-app/projects_pages/TimeLogPage.tsx`
- **Kind:** react
- **Purpose:** Time-tracking page: clock-in/out entries, workforce productivity stats, filters and a dialog for logging time.
- **Props:** `none`
- **Variants/State:** entries/workforce sample data; dialog open state.
- **Uses:** Layout, Card, Button, Badge, Tabs, Progress, Separator, Select, Dialog, Input, Label, Textarea (ui-kit); lucide-react icons.

### ToDoPage
- **Path:** `apps/project-management-app/projects_pages/ToDoPage.tsx`
- **Kind:** react
- **Purpose:** Personal to-do management page with cards, tabs, search, dialogs for creating/editing todos, calendar picker, dropdown actions.
- **Props:** `none`
- **Variants/State:** many local states for filters/dialogs.
- **Uses:** Button, Card, Badge, Input, Textarea, Tabs, Select, Dialog, DropdownMenu, Calendar, Popover, Progress (ui-kit); `date-fns` `format`; lucide-react icons.

### WorkloadAgentsPage
- **Path:** `apps/project-management-app/projects_pages/WorkloadAgentsPage.tsx`
- **Kind:** react
- **Purpose:** Lists automation/analytics/support/marketing "agents" with status, success rate, and processing metrics; search filter.
- **Props:** `none`
- **Variants/State:** `searchTerm` state; sample agent dataset.
- **Uses:** Card, Button, Input, Badge, Progress (ui-kit primitives), lucide-react icons.

### WorkloadMeetingsPage
- **Path:** `apps/project-management-app/projects_pages/WorkloadMeetingsPage.tsx`
- **Kind:** react
- **Purpose:** Lists meetings (virtual/in-person/hybrid) with date/time/attendee info and status; search filter.
- **Props:** `none`
- **Variants/State:** `searchTerm` state; sample meeting dataset.
- **Uses:** Card, Button, Input, Badge (ui-kit primitives), lucide-react icons.

### WorkloadProjectsPage
- **Path:** `apps/project-management-app/projects_pages/WorkloadProjectsPage.tsx`
- **Kind:** react
- **Purpose:** Lists projects with progress/status/priority/team/tasks for workload view; search filter.
- **Props:** `none`
- **Variants/State:** `searchTerm` state; sample project dataset.
- **Uses:** Card, Button, Input, Badge, Progress (ui-kit primitives), lucide-react icons.

### WorkloadTeamPage
- **Path:** `apps/project-management-app/projects_pages/WorkloadTeamPage.tsx`
- **Kind:** react
- **Purpose:** Lists team members with role/department/status/workload/task completion; search filter.
- **Props:** `none`
- **Variants/State:** `searchTerm` state; sample team-member dataset.
- **Uses:** Card, Button, Input, Badge, Avatar, Progress (ui-kit primitives), lucide-react icons.

#### apps/project-management-app/src/app (Next.js route shell)

### SubAppPage
- **Path:** `apps/project-management-app/src/app/[[...path]]/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Catch-all Next.js route that mounts the `ClientRoot` client entry for the projects sub-app; forces dynamic rendering.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ClientRoot` from `../../next/ClientRoot`.

### AppError
- **Path:** `apps/project-management-app/src/app/error.next.tsx`
- **Kind:** react
- **Purpose:** Next.js route-level error boundary UI showing an error message and "Try again" reset button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** — (plain HTML/inline styles)

### GlobalError
- **Path:** `apps/project-management-app/src/app/global-error.tsx`
- **Kind:** react
- **Purpose:** Next.js global error boundary rendering a full `<html>/<body>` fallback page with reset button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** — (plain HTML/inline styles)

### RootLayout
- **Path:** `apps/project-management-app/src/app/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Root Next.js layout for the projects app: injects workspace theme bootstrap script and app-shell/local CSS, sets page metadata title.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `WorkspaceThemeBootstrapScript` (`@wa-aas/app-shell`), CSS imports.

#### apps/project-management-app/src/app/project_mangement_components

### AirtableExplorer
- **Path:** `apps/project-management-app/src/app/project_mangement_components/AirtableExplorer.tsx`
- **Kind:** react
- **Purpose:** Browses synced Airtable tables/rows with pagination, search, add/edit/delete row modals, and column visibility limits.
- **Props:** `none`
- **Variants/State:** `ModalMode` ('add'|'edit'|null), pagination (PAGE_SIZE=50), selected table.
- **Uses:** `useHotkey` (`@wa-aas/hotkeys/react`); lucide-react icons; local `toProjectsAppHref`.

### App
- **Path:** `apps/project-management-app/src/app/project_mangement_components/App.tsx`
- **Kind:** react
- **Purpose:** Top-level projects app component: builds the router lazily, syncs theme across storage/events, wraps route provider with `MotionConfig` and realtime context.
- **Props:** `none`
- **Variants/State:** `router` state built from `createProjectsRouter()`.
- **Uses:** `RouterProvider` (react-router), `createProjectsRouter`, `ProjectsRouteLoadingState`, `ProjectsRealtimeProvider`, shared theme utils (`@wa-aas/app-shell/theme/sharedTheme`).

### AttachmentLinksPanel
- **Path:** `apps/project-management-app/src/app/project_mangement_components/AttachmentLinksPanel.tsx`
- **Kind:** react
- **Purpose:** Lists and manages attachments/links for a task or project (upload, add link, remove) with size formatting and host display.
- **Props:** `{ ownerType: "task" | "project"; ownerId: string; className?: string }`
- **Variants/State:** local upload/edit state.
- **Uses:** `useProjectContext`, `getProjectAttachments`/`getTaskAttachments`/`buildProjectAttachmentDownloadUrl` (local logic), `getProjectsWriteControlState`, attachments API (`@/features/projects-attachments/api`), lucide-react icons.

### AutomationWorkspacePage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/AutomationWorkspacePage.tsx`
- **Kind:** react
- **Purpose:** Displays automation passes, scheduled jobs, and quick actions for the automation workspace with status badges (done/partial/planned).
- **Props:** `none`
- **Variants/State:** status-driven className maps.
- **Uses:** Badge (ui-kit), `TransitionSurfaceNotice`, react-router `Link`, lucide-react icons.

### BoardView
- **Path:** `apps/project-management-app/src/app/project_mangement_components/BoardView.tsx`
- **Kind:** react
- **Purpose:** Kanban-style board rendering tasks per status column with drag-and-drop reordering, sprint lane grouping, and task cards.
- **Props:** (BoardView props not fully captured — accepts project/filter-driven props similar to ListView)
- **Variants/State:** drag state via `useDrag`/`useDrop`.
- **Uses:** `useProjectContext`, `STATUS_CONFIG`/`PRIORITY_CONFIG`, `ProjectAvatar`, `ProjectFilterEmptyState`, `formatTaskEstimatePoints`, `getVisibleTaskCustomFieldValues`, sprint presentation logic, `react-dnd`, lucide-react icons.

### CalendarView
- **Path:** `apps/project-management-app/src/app/project_mangement_components/CalendarView.tsx`
- **Kind:** react
- **Purpose:** Month calendar grid showing filtered tasks per day with navigation between months.
- **Props:** `{ projectId: string; filterState: TaskRouteFilterState }`
- **Variants/State:** `currentMonth` state; memoized calendar day grid.
- **Uses:** `useProjectContext`, `PRIORITY_CONFIG`, `ProjectFilterEmptyState`, `getProjectsDynamicChipStyle`, `date-fns`, lucide-react icons.

### CollaborationExpansionPage (WhiteboardsPage, MindMapsPage, ApprovalsPage, DocsPage, IntegrationsPage, SlasPage)
- **Path:** `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- **Kind:** react
- **Purpose:** Very large (3100+ line) collaboration-features workspace covering approvals, doc templates, whiteboards, mind maps, integrations, and SLAs; exports six route-level page components.
- **Props:** `none` (each exported page component)
- **Variants/State:** extensive policy/config constants imported from `PROJECTS_COLLABORATION_*` API contracts.
- **Uses:** react-router `Link`; large set of `PROJECTS_*` constants/API endpoints.

### Dashboard
- **Path:** `apps/project-management-app/src/app/project_mangement_components/Dashboard.tsx`
- **Kind:** react
- **Purpose:** Main projects dashboard: portfolio health, attention queue, team capacity, customizable widget layout, report builder with date range/grouping/template filters.
- **Props:** `none`
- **Variants/State:** dashboard layout/template/grouping/date-range selections; widget visibility toggles.
- **Uses:** Badge (ui-kit); `useProjectContext`, `getProjectPath`; project health & reporting-dashboard logic modules; lucide-react icons.

### Layout
- **Path:** `apps/project-management-app/src/app/project_mangement_components/Layout.tsx`
- **Kind:** layout
- **Purpose:** App-wide layout shell for the projects app: navigation outlet, mobile overlay, theme sync, department chat panel, shortcut help overlay, sync-status indicators.
- **Props:** `none`
- **Variants/State:** exported `ProjectsSyncUiState` type; mobile nav state; theme state.
- **Uses:** `DEVICE_SURFACE_MEDIA_QUERIES`, `useMobileNavigationOverlay` (`@wa-aas/app-shell`), `DepartmentChatPanel` (`@wa-aas/department-chat/react`), `ShortcutHelpOverlay`/`useHotkey` (`@wa-aas/hotkeys/react`), `Outlet`/`useLocation` (react-router), local sync/navigation/memory logic.

### ListView
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ListView.tsx`
- **Kind:** react
- **Purpose:** Table/list rendering of tasks with drag-reorder, inline CRM contact/company pills, status/priority indicators.
- **Props:** (rendered via `ListView({...})`, project/filter driven)
- **Variants/State:** drag item state via `react-dnd`.
- **Uses:** `useProjectContext`, `STATUS_CONFIG`/`PRIORITY_CONFIG`, `getProjectsWriteControlState`, `ProjectAvatar`, `getCrmRefHref`, `ProjectFilterEmptyState`, `formatTaskEstimatePoints`, `getVisibleTaskCustomFieldValues`, react-router `Link`, lucide-react icons.

### LogsPage
- **Path:** `apps/project-management-app/src/app/project_mangement_components/LogsPage.tsx`
- **Kind:** react
- **Purpose:** Large (1600+ line) activity-logs workspace with charts, filters, pagination, streaming events, export (JSON/CSV) and detailed log dialogs.
- **Props:** `none`
- **Variants/State:** extensive filter/pagination/streaming state.
- **Uses:** Recharts wrappers (`shell_components/chart`), Dialog (`@wa-aas/ui/dialog`), Badge (ui-kit), `useProjectContext`, `STREAM_EVENTS`, lucide-react icons.

### MarkdownViewer (+ parseMarkdownBlocks)
- **Path:** `apps/project-management-app/src/app/project_mangement_components/MarkdownViewer.tsx`
- **Kind:** react / util-with-jsx
- **Purpose:** Custom markdown parser/renderer supporting headings with a table of contents, checklists, inline formatting, and resolvable inter-doc `.md` links.
- **Props:** `{ markdown: string; className?: string; emptyLabel?: string; currentPath?: string; knownPaths?: ReadonlySet<string>; onNavigateToDoc?: (path: string) => void }`
- **Variants/State:** none (pure render); exposes standalone `parseMarkdownBlocks(markdown)` util.
- **Uses:** `resolveScrollsDocLink`/`slugifyScrollsHeading` (local scrolls-docs lib), lucide-react icons.

### MarketParityWorkspacePages (GoalsWorkspacePage, PortfoliosWorkspacePage, ProjectHierarchyWorkspacePage, IntakeFormsWorkspacePage, TriageInboxWorkspacePage, DashboardLayoutsWorkspacePage)
- **Path:** `apps/project-management-app/src/app/project_mangement_components/MarketParityWorkspacePages.tsx`
- **Kind:** react
- **Purpose:** Large (1200+ line) file exporting six workspace pages covering goals, portfolios, project hierarchy, intake forms, triage inbox, and dashboard layouts — market-parity feature surfaces.
- **Props:** `none` (each exported page component)
- **Variants/State:** tone-based styling map (`neutral|success|warning|danger|info`).
- **Uses:** `useProjectContext`, `PRIORITY_CONFIG`, `getProjectPath`, project-health/planning-pressure/intake-routing/triage-duplicate logic modules, react-router `Link`, lucide-react icons.

### ProjectFilterChips
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ProjectFilterChips.tsx`
- **Kind:** react
- **Purpose:** Renders removable filter "chips" (search query, priority, assignee, tag, plus caller-supplied extra chips) for the project task views, each with an X to clear it and an optional "Clear all" action.
- **Props:** `{ className?: string; filterState: Pick<TaskRouteFilterState, "searchQuery"|"setSearchQuery"|"filterPriority"|"setFilterPriority"|"filterAssignee"|"setFilterAssignee"|"filterTag"|"setFilterTag">; extraChips?: Array<{ key; label; onClear }>; onClearAll?: () => void }`
- **Variants/State:** derives chip list from active filters; resolves assignee label via `useProjectContext().teamMembers`.
- **Uses:** `@wa-aas/ui-kit` Badge, lucide `X`, `PRIORITY_CONFIG` + `useProjectContext`.

### ProjectsRealtimeProvider (ProjectsRealtimeContext)
- **Path:** `apps/project-management-app/src/app/project_mangement_components/ProjectsRealtimeContext.tsx`
- **Kind:** context/provider
- **Purpose:** React context provider that lazily creates and shares a single Ably realtime client for the project-management app, exposing connection state, client id, and a `subscribeToStateUpdates(channel, listener)` helper for live task/board updates.
- **Props:** `{ children: ReactNode }` (provider); consumed via a `useProjectsRealtime()` hook.
- **Variants/State:** refs for the Ably client/promise/unmount guard; `connectionState` + `clientId` state; emits `PROJECTS_REALTIME_STATE_UPDATED_EVENT`.
- **Uses:** `ably`, `@/features/realtime` (`createProjectsRealtimeClient`, `waitForProjectsRealtimeConnection`).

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

<!-- bucket 0056 -->

#### apps/project-management-app/src/app/project_mangement_components/workflows

### WorkflowDraftEditor
- **Path:** `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowDraftEditor.tsx`
- **Kind:** react
- **Purpose:** Full editor form for building/publishing a project task-automation workflow: name/description/scope details, trigger/conditions/actions node pickers, live validation, version notes, and dry-run preview panel. Also defines local `NodeCard` and `NodePicker` helper components.
- **Props:** `{ initialState: WorkflowBuilderFormState; saving: boolean; publishing: boolean; dryRunning: boolean; statusMessage: string | null; errorMessage: string | null; conflict: { message: string } | null; matchedTaskIds: string[] | null; plannedChanges: PlannedTaskChange[] | null; onSave: (state) => void; onPublish: (state, versionNotes) => void; onDisable: () => void; onDryRun: (state) => void; onRecoverConflict: () => void; onBack: () => void; canDisable: boolean }`
- **Variants/State:** local `state` (WorkflowBuilderFormState), `versionNotes`; shows conflict/error/status banners; publish gated by validation + name required.
- **Uses:** `WorkflowNodeConfig`, `WorkflowPlannedChanges`, `@wa-aas/projects-contracts/task-workflows`, `./workflow-builder-model`, lucide-react icons.

### WorkflowList
- **Path:** `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowList.tsx`
- **Kind:** react
- **Purpose:** Lists workspace workflow definitions with status badges, empty/loading states, and per-row Open/Disable/Archive actions. Defines a local `WorkflowStatusBadge` subcomponent.
- **Props:** `{ workflows: ProjectWorkflowDefinitionRecord[]; loading: boolean; error: string | null; busyId: string | null; onCreate: () => void; onOpen: (record) => void; onDisable: (record) => void; onArchive: (record) => void }`
- **Variants/State:** stateless; empty-state CTA when no workflows; per-row busy/disabled logic.
- **Uses:** `./workflow-status` (WORKFLOW_STATUS_BADGE_CLASSES/LABELS), lucide-react icons.

### WorkflowNodeConfig
- **Path:** `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowNodeConfig.tsx`
- **Kind:** react
- **Purpose:** Renders dynamic config-field inputs (text/number/enum select) for a single workflow trigger/condition/action node based on its field schema.
- **Props:** `{ nodeId: string; config: Record<string, unknown>; onConfigChange: (key: string, value: unknown) => void }`
- **Variants/State:** none local; field rendering branches on enum vs number vs text.
- **Uses:** `findProjectWorkflowNode`, `getConfigFields` from `./workflow-builder-model`.

### WorkflowPlannedChanges
- **Path:** `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowPlannedChanges.tsx`
- **Kind:** react
- **Purpose:** Renders a list of proposed task changes a workflow would apply (action label, task id, diff detail), flagging non-executable/deferred changes as preview-only.
- **Props:** `{ changes: PlannedTaskChange[]; label?: string }`
- **Variants/State:** empty state when no changes; per-item executable/deferred badge.
- **Uses:** `formatPlannedChanges` (`./workflow-test-run-model`), `findProjectWorkflowNode`.

### WorkflowRunHistory
- **Path:** `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowRunHistory.tsx`
- **Kind:** react
- **Purpose:** Displays a list of past workflow runs (trigger source, version, matched-task count, timestamp, status badge).
- **Props:** `{ runs: ProjectWorkflowRunRecord[]; loading: boolean }`
- **Variants/State:** loading / empty / populated list states.
- **Uses:** `WORKFLOW_RUN_STATUS_BADGE_CLASSES` from `./workflow-status`.

### WorkflowTestRunPanel
- **Path:** `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowTestRunPanel.tsx`
- **Kind:** react
- **Purpose:** Danger-zone panel to manually test-run a workflow against a real task or project: pick target, preview blast radius/proposed changes, confirm, then execute and show outcome results. Defines local `PanelShell` wrapper.
- **Props:** `{ canWrite: boolean; readOnlyReason: string | null; taskOptions: TestRunTargetOption[]; projectOptions: TestRunTargetOption[]; previewing: boolean; executing: boolean; errorMessage: string | null; previewChanges: PlannedTaskChange[] | null; result: ProjectWorkflowTestRunResponse | null; onPreview: (target) => void; onExecute: (target) => void; onResetPreview: () => void }`
- **Variants/State:** local `scope` (task/project), `targetId`, `confirmed`; read-only fallback view when `canWrite` is false; preview vs outcome sections.
- **Uses:** `WorkflowPlannedChanges`, `./workflow-status`, `./workflow-test-run-model` helpers, lucide-react icons.

#### apps/project-management-app/src/app/store

### ProjectContext (ProjectProvider)
- **Path:** `apps/project-management-app/src/app/store/ProjectContext.tsx`
- **Kind:** context/provider
- **Purpose:** Large (~4700-line) global React context/provider for the Projects app: owns projects/tasks/views/custom-fields/templates/sprints/recurring-tasks/saved-views state, sync with backend, conflict handling, and exposes `useProjectContext()` plus `STATUS_CONFIG`/`PRIORITY_CONFIG` token maps consumed across the app.
- **Props:** `ProjectProvider({ children: React.ReactNode })`; consumers use `useProjectContext()` (no props, returns `ProjectContextType`).
- **Variants/State:** extensive internal state (projects data, sync conflicts, save mutations, custom field validation) — too large to enumerate line-by-line.
- **Uses:** many local task-workflow/template/sprint/saved-view domain types; is the primary data provider consumed by nearly all project_mangement_components.

#### apps/project-management-app/src/features/projects-github

### GitHubProjectsDashboardPage
- **Path:** `apps/project-management-app/src/features/projects-github/GitHubProjectsDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Dashboard page mapping GitHub repositories to Projects: summary metric cards, a sync-with-GitHub action, unmatched-PR callouts, and a per-repository card grid linking into each project. Defines local `SummaryCard` and `Metric` subcomponents.
- **Props:** `none` (route-level component; reads data via `useQuery`/`useMutation`).
- **Variants/State:** loading/error/empty states; sync mutation pending spinner; write-guard disabled state via `useShellWriteActionGuard`.
- **Uses:** `@wa-aas/app-shell/offline/routeStateBoundary` (`ShellWriteActionNotice`, `useShellWriteActionGuard`), `./api` (query/mutation), `react-router` `Link`, lucide-react icons, `@tanstack/react-query`.

#### apps/project-management-app/src/next

### ClientRoot
- **Path:** `apps/project-management-app/src/next/ClientRoot.tsx`
- **Kind:** react
- **Purpose:** Next.js client-side bootstrap wrapper for the Projects subapp: initializes subapp bootstrap/tracking lifecycle once on mount and renders the app's `QueryClientProvider` + root `App`.
- **Props:** `none`
- **Variants/State:** `bootstrappedRef` guards a one-time `useEffect` bootstrap call.
- **Uses:** `bootstrapSubApp`, `buildNextPublicTrackingConfig` (`@wa-aas/app-shell`), `App` (`../app/project_mangement_components/App`), `getProjectsLabRuntimeConfig`, `queryClient`.
