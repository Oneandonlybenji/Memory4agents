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
