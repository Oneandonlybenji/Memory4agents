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
