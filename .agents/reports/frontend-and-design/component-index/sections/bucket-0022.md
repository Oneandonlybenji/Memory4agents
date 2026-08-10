<!-- bucket 0022 -->

All files in this bucket live under `apps/app-shell-app/src/sandbox/src/pages/` (sandbox prototype pages, not the real app). Most are page-level React components rendering mock admin/dashboard tools inside the sandbox `Layout` shell.

#### tech/ (top-level tools)

### CICDPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/CICDPage.tsx`
- **Kind:** page-level
- **Purpose:** Mock CI/CD pipeline management dashboard — pipelines list, run history, build status, deployment controls.
- **Props:** `none`
- **Variants/State:** Heavy local state (search/filter, dialogs, selected pipeline); tabbed views.
- **Uses:** Card, Button, Input, Badge, Tabs, Progress, Avatar, DropdownMenu, Select (all `@wa-aas/ui-kit/primitives`); many lucide icons.

### ContentSchemaExplorerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/ContentSchemaExplorerPage.tsx`
- **Kind:** page-level
- **Purpose:** Explorer/editor for content schema registry configs (`contentSchemaRegistryConfigs`) — browse schemas/objects/fields, save edits.
- **Props:** `none`
- **Variants/State:** search/filter state, selected schema/object; field table.
- **Uses:** Layout, Card, Checkbox, Select, Table, Textarea (`@wa-aas/ui-kit/primitives`), `@wa-aas/content-templates`.

### DNSHandlerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/DNSHandlerPage.tsx`
- **Kind:** page-level
- **Purpose:** Mock DNS provider/record management tool (godaddy/bluehost/cloudflare/etc.) — provider accounts, record types (A/CNAME/MX/...), sync/verify flows.
- **Props:** `none`
- **Variants/State:** provider accounts, record CRUD dialogs, tabs.
- **Uses:** Card, Dialog, Table, Alert, Switch, Tabs, Select (`@wa-aas/ui-kit/primitives`).

### DatabaseManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/DatabaseManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** RAID-style multi-backend database admin (local/xano/airtable) — health checks, mode selection, sync dialog.
- **Props:** `none`
- **Variants/State:** `backendHealth`, `selectedMode` (RAIDMode), `enabledBackends`, sync dialog state.
- **Uses:** Dialog, Select, Switch, Separator, ScrollArea (`@wa-aas/ui-kit/primitives`); `raid-backend-manager`, `xano-todo-service`, `airtable-todo-service`, sandbox toast.

### DatasetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/DatasetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Mock dataset browser (HuggingFace-style) — search, tabs, dataset detail dialog, mocked dataset catalog.
- **Props:** `none`
- **Variants/State:** search query, selected tab, selected dataset(s), details dialog.
- **Uses:** Card, Dialog, ScrollArea, Badge (`@wa-aas/ui-kit/primitives`); sandbox toast.

### EventsManager
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/EventsManager.tsx`
- **Kind:** page-level
- **Purpose:** Event/webhook management dashboard (gradient-styled header) for tracking system events.
- **Props:** `none`
- **Variants/State:** large local state block (~380 lines before render).
- **Uses:** ui-kit primitives, lucide icons.

### FeaturesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/FeaturesPage.tsx`
- **Kind:** page-level
- **Purpose:** Marketing-style features/landing showcase page (large hero heading) inside the sandbox tech section.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### HooksManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/HooksManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Management UI for build/CI "hooks" (named export, not default) — list/create/edit hooks.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### IDEPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/IDEPage.tsx`
- **Kind:** page-level
- **Purpose:** Mock in-browser code IDE/file tree with sample file contents (e.g. `Header.tsx`) for a code-editor demo.
- **Props:** `none`
- **Variants/State:** file tree/content mock data.
- **Uses:** ui-kit primitives.

### IntegrationManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/IntegrationManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** "Integration Manager" — manage third-party integrations (connect/configure/status).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### MasterSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/MasterSchemaPage.tsx`
- **Kind:** page-level
- **Purpose:** Named-export page displaying the "Master Schema" — an overview/aggregate schema view.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### ModalsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/ModalsPage.tsx`
- **Kind:** page-level
- **Purpose:** Demo/catalog page showcasing various modal/dialog patterns (gradient header).
- **Props:** `none`
- **Variants/State:** multiple modal open/close states.
- **Uses:** ui-kit primitives (Dialog family).

### ModelsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/ModelsPage.tsx`
- **Kind:** page-level
- **Purpose:** "AI Models" browser/catalog page (mock data of AI models).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### NodeManager
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/NodeManager.tsx`
- **Kind:** page-level
- **Purpose:** "Node Manager" — manage compute/worker nodes (mock infra admin UI).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### PageIndexPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/PageIndexPage.tsx`
- **Kind:** page-level
- **Purpose:** Very large (2300+ line) index/directory of all sandbox pages, likely with search/nav to each route.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### ResponsiveDemoPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/ResponsiveDemoPage.tsx`
- **Kind:** page-level
- **Purpose:** Demo page for responsive layout hooks (named export "Responsive Hooks Demo").
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### ServersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/ServersPage.tsx`
- **Kind:** page-level
- **Purpose:** "Servers" admin page — lists/manages backend servers; includes helper functions `backendBase()` and `formatGb()`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### TechDebtPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/TechDebtPage.tsx`
- **Kind:** page-level
- **Purpose:** "Tech Debt Management" dashboard (named export) tracking technical debt items.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### TechWorkspacePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/TechWorkspacePage.tsx`
- **Kind:** page-level
- **Purpose:** Landing/workspace hub page for the tech sandbox section.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### TokenManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/TokenManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Design/API token management admin page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### UnlinkedPagesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/UnlinkedPagesPage.tsx`
- **Kind:** page-level
- **Purpose:** "Unlinked Pages Directory" — lists sandbox pages not linked from any nav, for QA/cleanup.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

#### tech/objects/ (Agent object mock CRUD pages)

Each of these is a small, near-identical `memo()`-wrapped page: fetches mock rows via `getToolsLabSeedRecords('agents', <kind>)`, renders a search box and a `DataTableWithPagination` inside a `Layout` + `Card`.

### AgentAvailabilityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentAvailabilityPage.tsx`
- **Kind:** react
- **Purpose:** Table of agent real-time availability/queue status, filterable by agent name.
- **Props:** `none`
- **Variants/State:** `searchQuery` (useState), memoized filtered data.
- **Uses:** Card, Input, Badge, `DataTableWithPagination` (`@wa-aas/workspace-ui`), sandbox `Layout`, `getToolsLabSeedRecords`.

### AgentCommissionsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentCommissionsPage.tsx`
- **Kind:** react
- **Purpose:** Table of agent commission records (period, sales, commission $, paid status), filterable by agent name.
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Input, Badge, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

### AgentDirectoryPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentDirectoryPage.tsx`
- **Kind:** react
- **Purpose:** Agent directory table (id, name, email, department, status) with "Add Agent" button, searchable by name/email.
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Button, Input, Badge, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

### AgentPerformancePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentPerformancePage.tsx`
- **Kind:** react
- **Purpose:** Table of agent performance metrics (calls handled, avg handle time, satisfaction, quality score).
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Input, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

### AgentQualityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentQualityPage.tsx`
- **Kind:** react
- **Purpose:** Quality-assurance review table (review id, agent, call id, reviewer, score, date).
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Input, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

### AgentSchedulesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentSchedulesPage.tsx`
- **Kind:** react
- **Purpose:** Agent shift-schedule table (shift, start/end time, status) with "Add Schedule" button.
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Button, Input, Badge, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

### AgentTeamsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentTeamsPage.tsx`
- **Kind:** react
- **Purpose:** Team roster table (team id/name/lead/department/members/active) with "Add Team" button.
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Button, Input, Badge, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

### AgentTrainingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentTrainingPage.tsx`
- **Kind:** react
- **Purpose:** Training-course completion table (agent, course, category, score, status), searchable by agent/course.
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Input, Badge, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

#### tech/objects/agents/ (Agents entity hub)

### AgentsDataMap
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsDataMap.tsx`
- **Kind:** page-level
- **Purpose:** "Agents System Data Map" — visual/textual map of how the agent entities relate, with links to each sub-page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Card, Badge, Separator (`@wa-aas/ui-kit/primitives`), `react-router-dom` Link.

### AgentsFieldsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsFieldsPage.tsx`
- **Kind:** page-level
- **Purpose:** Tabbed hub linking to the 8 agent entity pages (directory/performance/teams/schedules/commissions/training/quality/availability), each tab showing a summary card with a "View Full Page" nav button.
- **Props:** `none`
- **Variants/State:** `activeTab`.
- **Uses:** Layout, Tabs, Card, Button, Badge (`@wa-aas/ui-kit/primitives`), `useNavigate`.

### AgentsMetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsMetricsPage.tsx`
- **Kind:** react
- **Purpose:** Agents analytics dashboard — KPI cards (total agents, avg performance, satisfaction, commissions) plus line/pie/bar charts (overview/performance/departments tabs) from mocked data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Card, Tabs, chart primitives (`BarChart`/`LineChart`/`PieChart`/`ResponsiveContainer` from `@wa-aas/ui-kit/apps/app-shell-app/shell_components/chart`), `Layout`.

### AgentsSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsSchemaPage.tsx`
- **Kind:** page-level
- **Purpose:** "Agents - Schema" page — view field schema/config per agent entity, with entity selector.
- **Props:** `none`
- **Variants/State:** `selectedEntity`.
- **Uses:** Layout, Card, Select, Progress, Badge, Button (`@wa-aas/ui-kit/primitives`), `useNavigate`.

#### templates/ (marketing/content template catalogs)

### AdTemplatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/AdTemplatesPage.tsx`
- **Kind:** react
- **Purpose:** Grid catalog of ad templates (Facebook/Instagram/Google/LinkedIn/Twitter/TikTok) with "Use Template"/preview/edit actions on mock data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Card, Button, Badge (`@wa-aas/ui-kit/primitives`).

### ContentTemplatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/ContentTemplatesPage.tsx`
- **Kind:** react
- **Purpose:** Grid catalog of content templates (blogs/emails/social) from `@wa-aas/content-posts`; "Use Template" switches app mode and navigates to the post manager with template params; preview modal.
- **Props:** `none`
- **Variants/State:** `selectedTemplate`, `showPreview`.
- **Uses:** Card, Button, Badge, `TemplatePreviewModal` (`@wa-aas/workspace-ui`), `useAppMode` context, `contentPostTemplates`.

### LanderTemplatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/LanderTemplatesPage.tsx`
- **Kind:** react
- **Purpose:** "Landing Page Templates" catalog with search + category/funnel/package filters, preview modal, "Use Template" flow.
- **Props:** `none`
- **Variants/State:** `selectedTemplate`, `showPreview`, `searchQuery`, `categoryFilter`, `funnelFilter`, `packageFilter`.
- **Uses:** Card, Button, Badge, Input, Select, `TemplatePreviewModal`, `useAppMode`.

### ListTemplatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/ListTemplatesPage.tsx`
- **Kind:** react
- **Purpose:** "Email List Templates" catalog with preview modal and "Use Template" action.
- **Props:** `none`
- **Variants/State:** `selectedTemplate`, `showPreview`.
- **Uses:** Card, Button, Badge, `TemplatePreviewModal`, `useAppMode`.

### ProductTemplatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/ProductTemplatesPage.tsx`
- **Kind:** react
- **Purpose:** "Product Templates" catalog with preview modal and "Use Template" action.
- **Props:** `none`
- **Variants/State:** `selectedTemplate`, `showPreview`.
- **Uses:** Card, Button, Badge, `TemplatePreviewModal`, `useAppMode`.

### SocialTemplatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/SocialTemplatesPage.tsx`
- **Kind:** react
- **Purpose:** "Social Post Templates" catalog (from `@wa-aas/content-posts`) with search-less grid, preview modal, "Use Template" navigates to post manager.
- **Props:** `none`
- **Variants/State:** `selectedTemplate`, `showPreview`.
- **Uses:** Card, Button, Badge, `TemplatePreviewModal`, `useAppMode`, `socialPostTemplates`.

### TemplatesLibraryPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/TemplatesLibraryPage.tsx`
- **Kind:** react
- **Purpose:** "Templates Library" — unified catalog across template types with search, type filter, and grid/list view toggle, tabbed by category.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `typeFilter`, `viewMode` (grid|list).
- **Uses:** Card, Button, Input, Badge, Select, Tabs (`@wa-aas/ui-kit/primitives`).
