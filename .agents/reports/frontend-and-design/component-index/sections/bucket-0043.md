<!-- bucket 0043 -->

#### apps/customer-success-app/customer-success_pages

### AccountOnboardingPage
- **Path:** `apps/customer-success-app/customer-success_pages/AccountOnboardingPage.tsx`
- **Kind:** react
- **Purpose:** Full-screen marketing-style onboarding wizard with a 4-step progress indicator and a "configure your team" form (team name, size, use case, invites).
- **Props:** `none`
- **Variants/State:** static step data (no live state); step status is `complete | current | pending`.
- **Uses:** `@wa-aas/ui-kit/primitives` Button/Input/Card, lucide `CheckCircle`/`ArrowRight`.

### AgentAvailabilityPage
- **Path:** `apps/customer-success-app/customer-success_pages/AgentAvailabilityPage.tsx`
- **Kind:** react
- **Purpose:** Searchable, paginated table of mock agent availability records (status, queue, active call).
- **Props:** `none`
- **Variants/State:** local `searchQuery` state filters `mockData` (234 generated rows) via `useMemo`.
- **Uses:** `@wa-aas/ui-kit/primitives` Card/Input/Badge, `@wa-aas/workspace-ui/DataTableWithPagination`, `@wa-aas/workspace-ui/LegacyWorkspaceLayout`.

### AgentDirectoryPage
- **Path:** `apps/customer-success-app/customer-success_pages/AgentDirectoryPage.tsx`
- **Kind:** react
- **Purpose:** Searchable, paginated agent directory table with an "Add Agent" action button, seeded from a shared mock-data generator.
- **Props:** `none`
- **Variants/State:** `searchQuery` state filters seed records by name/email.
- **Uses:** `DataTableWithPagination`, `LegacyWorkspaceLayout`, `getToolsLabSeedRecords` (../../../lib).

### AgentPerformancePage
- **Path:** `apps/customer-success-app/customer-success_pages/AgentPerformancePage.tsx`
- **Kind:** react
- **Purpose:** Searchable, paginated agent performance table (calls, handle time, satisfaction, quality).
- **Props:** `none`
- **Variants/State:** `searchQuery` filters seed records by agent name.
- **Uses:** `DataTableWithPagination`, `LegacyWorkspaceLayout`, `getToolsLabSeedRecords`.

### AgentQualityPage
- **Path:** `apps/customer-success-app/customer-success_pages/AgentQualityPage.tsx`
- **Kind:** react
- **Purpose:** Searchable, paginated QA review table (reviewer, score, review date) for agent quality assurance.
- **Props:** `none`
- **Variants/State:** `searchQuery` filters seed records by agent name.
- **Uses:** `DataTableWithPagination`, `LegacyWorkspaceLayout`, `getToolsLabSeedRecords`.

### AgentSchedulesPage
- **Path:** `apps/customer-success-app/customer-success_pages/AgentSchedulesPage.tsx`
- **Kind:** react
- **Purpose:** Searchable, paginated agent shift-schedule table with an "Add Schedule" action.
- **Props:** `none`
- **Variants/State:** `searchQuery` filters seed records by agent name.
- **Uses:** `DataTableWithPagination`, `LegacyWorkspaceLayout`, `getToolsLabSeedRecords`.

### AgentTeamsPage
- **Path:** `apps/customer-success-app/customer-success_pages/AgentTeamsPage.tsx`
- **Kind:** react
- **Purpose:** Searchable, paginated team-roster table (lead, department, member count, active/inactive badge) with an "Add Team" action.
- **Props:** `none`
- **Variants/State:** `searchQuery` filters seed records by team name.
- **Uses:** `DataTableWithPagination`, `LegacyWorkspaceLayout`, `getToolsLabSeedRecords`.

### AgentTrainingPage
- **Path:** `apps/customer-success-app/customer-success_pages/AgentTrainingPage.tsx`
- **Kind:** react
- **Purpose:** Searchable, paginated training-records table (course, category, score, completion status).
- **Props:** `none`
- **Variants/State:** `searchQuery` filters by agent name or course name.
- **Uses:** `DataTableWithPagination`, `LegacyWorkspaceLayout`, `getToolsLabSeedRecords`.

### BenefitsPage
- **Path:** `apps/customer-success-app/customer-success_pages/BenefitsPage.tsx`
- **Kind:** react
- **Purpose:** Wraps the shared `Benefits` workspace-ui feature in `Layout`; shows a "backend mode only" placeholder message when the light theme is active.
- **Props:** `none`
- **Variants/State:** reads `theme` from `ThemeContext`; light vs dark render branch.
- **Uses:** `@wa-aas/workspace-ui/Benefits`, `@wa-aas/workspace-ui/LegacyWorkspaceLayout`, local `ThemeContext`.

### ClientDashboardPage
- **Path:** `apps/customer-success-app/customer-success_pages/ClientDashboardPage.tsx`
- **Kind:** react
- **Purpose:** Large, mostly-static 8-tab client account dashboard (Overview, Offers, Product, Service, Campaigns, Sales, Billing, Support) covering revenue/usage/support metrics with cards and icons.
- **Props:** `none`
- **Variants/State:** `Tabs` local active-tab state (uncontrolled, `defaultValue="overview"`).
- **Uses:** `@wa-aas/ui-kit/primitives` Card/Tabs, many lucide icons.

### ClientSuccessDashboardPage
- **Path:** `apps/customer-success-app/customer-success_pages/ClientSuccessDashboardPage.tsx`
- **Kind:** react
- **Purpose:** Static dashboard of client-success KPIs (satisfaction, retention, support tickets), health-by-segment bars, engagement/support/feedback cards, and an at-risk client list.
- **Props:** `none`
- **Variants/State:** none (all data is inline mock arrays rendered via `.map`).
- **Uses:** `@wa-aas/ui-kit/primitives` Card, lucide icons.

### MentorPage
- **Path:** `apps/customer-success-app/customer-success_pages/MentorPage.tsx`
- **Kind:** react
- **Purpose:** Placeholder "under construction" mentorship dashboard page.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `@wa-aas/ui-kit/primitives` Card, lucide `GraduationCap`.

### OffboardingPage
- **Path:** `apps/customer-success-app/customer-success_pages/OffboardingPage.tsx`
- **Kind:** react
- **Purpose:** Wraps the shared `Offboarding` workspace-ui feature in `Layout`; shows a "backend mode only" message in light theme.
- **Props:** `none`
- **Variants/State:** reads `theme` from `ThemeContext`.
- **Uses:** `@wa-aas/workspace-ui/Offboarding`, `@wa-aas/workspace-ui/LegacyWorkspaceLayout`.

### OnboardingPage
- **Path:** `apps/customer-success-app/customer-success_pages/OnboardingPage.tsx`
- **Kind:** react
- **Purpose:** Wraps the shared `Onboarding` workspace-ui feature in `Layout`; shows a "backend mode only" message in light theme.
- **Props:** `none`
- **Variants/State:** reads `theme` from `ThemeContext`.
- **Uses:** `@wa-aas/workspace-ui/Onboarding`, `@wa-aas/workspace-ui/LegacyWorkspaceLayout`.

### ScoreCardsTab
- **Path:** `apps/customer-success-app/customer-success_pages/ScoreCardsTab.tsx`
- **Kind:** react
- **Purpose:** KPI score-card grid (revenue, users, etc. with trend badges) plus chart sections (area/line/bar) driven by data passed in as props.
- **Props:** `{ simpleLineData: any[]; stepLineData: any[]; simpleBarData: any[] }`
- **Variants/State:** none (pure render of props + static KPI numbers).
- **Uses:** `@wa-aas/ui-kit/primitives` Card/Badge/Separator, `@wa-aas/ui-kit/apps/app-shell-app/shell_components/chart` (Recharts wrappers), many lucide icons.

#### apps/customer-success-app/src/app

### SubAppPage
- **Path:** `apps/customer-success-app/src/app/[[...path]]/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js catch-all route entry that force-dynamically renders `ClientRoot` to hand off to the client-side subapp router.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** local `ClientRoot`.

#### apps/customer-success-app/src/app/customer_succes_components

### App (default export)
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/App.tsx`
- **Kind:** react
- **Purpose:** Root shell component for the Customer Success subapp: renders a floating light/dark theme toggle and either the router (`createSuccessRouter`) once mounted or a loading skeleton.
- **Props:** `none`
- **Variants/State:** `router` (async-created), `theme` (`AppTheme`) synced with shared theme storage/events.
- **Uses:** `@wa-aas/app-shell/components/workspace-shell-loading`, `@wa-aas/app-shell/theme/sharedTheme`, `react-router` `RouterProvider`, local `SuccessWorkspaceLoadingPanel`.

### SuccessShellLoadingScreen / SuccessRootThemeToggle
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/App.tsx`
- **Kind:** react
- **Purpose:** Internal helpers for `App`: `SuccessShellLoadingScreen` wraps the loading panel in the shared workspace-shell skeleton; `SuccessRootThemeToggle` renders the fixed theme-switch button.
- **Props:** `SuccessRootThemeToggle: { theme: AppTheme; onToggle: () => void }`; `SuccessShellLoadingScreen: none`
- **Variants/State:** `—`
- **Uses:** `WorkspaceShellLoadingLayout`, lucide `Moon`/`Sun`.

### Layout
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/Layout.tsx`
- **Kind:** layout
- **Purpose:** Route-level shell for the Customer Success workspace: renders `WorkspaceAppFrame` with nav items (Overview/Accounts/Onboarding/Renewals/Escalations/Client Portal), an `Outlet`, and a department chat panel; reports navigation/bootstrap observability events.
- **Props:** `none`
- **Variants/State:** derives active page label from `location.pathname`; `hasReportedBootstrapRef` guards a one-time bootstrap event.
- **Uses:** `@wa-aas/app-shell/components/workspace-app-frame`, `@wa-aas/department-chat/react` `DepartmentChatPanel`, `react-router`.

### ExportCsvButton
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/ExportCsvButton.tsx`
- **Kind:** react
- **Purpose:** Small outline button that serializes given rows to CSV and triggers an SSR-safe browser download.
- **Props:** `{ filename: string; rows: Array<Record<string, string|number|null|undefined>>; columns: CsvColumn[]; disabled?: boolean; onExport?: () => void }`
- **Variants/State:** auto-disables when `rows` is empty or `disabled` is set.
- **Uses:** `@wa-aas/ui-kit/primitives` Button, local `downloadCsv`/`toCsv` (../models/csv-export).

### AuditLogPanel
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/AuditLogPanel.tsx`
- **Kind:** react
- **Purpose:** Read-only append-only audit-event log list for the workspace; tones each row (success/warning/danger/muted) by action type and truncates display to 25 most-recent events.
- **Props:** `{ auditEvents: CustomerSuccessAuditEvent[] }`
- **Variants/State:** `—` (pure render); internal `AuditRow` subcomponent.
- **Uses:** `@wa-aas/ui-kit/primitives` Card, `@wa-aas/customer-success-contracts` types.

### HealthDriversCard
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/HealthDriversCard.tsx`
- **Kind:** react
- **Purpose:** Displays a current-state, rule-based account risk-driver breakdown with severity badges (risk/warn/info) and staleness warnings, explicitly non-predictive.
- **Props:** `{ account: CustomerSuccessAccountSummary; staleQbr?: boolean }`
- **Variants/State:** derives drivers via `computeRiskDrivers`; severity badge variants risk/warn/info.
- **Uses:** `@wa-aas/ui-kit/primitives` Card, local `../models/health-drivers`.

### AccountBriefDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/AccountBriefDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog showing a read-only, print-friendly "executive brief" composed from current account/milestone/renewal/escalation/driver data (no backend call, no stored record).
- **Props:** `{ account: CustomerSuccessAccountSummary; milestones: CustomerSuccessOnboardingMilestone[]; renewals: CustomerSuccessRenewal[]; escalations: CustomerSuccessEscalation[]; drivers: RiskDriver[] }`
- **Variants/State:** dialog open/close (via Radix Dialog primitives); includes a print affordance.
- **Uses:** `@wa-aas/ui-kit/primitives` Button/Card/Dialog, local `buildAccountBrief` (../models/account-brief).

### AddQbrActionItemDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/AddQbrActionItemDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog form to create an action item under a specific QBR, posting via a mutation hook.
- **Props:** `{ qbrId: string }`
- **Variants/State:** `open`, `description`, `assignee`, `status` (`SuccessQbrActionItemStatus`, default `"open"`).
- **Uses:** `@wa-aas/ui-kit/primitives` Dialog/Input/Label/Select, `../hooks/useSuccessAccountMutations`.

### ApplyTemplateDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/ApplyTemplateDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to apply an onboarding plan template to a selected account, generating milestones from the template.
- **Props:** `{ template: CustomerSuccessOnboardingTemplate; accounts: SuccessAccount[] }`
- **Variants/State:** `open`, `accountId`.
- **Uses:** `@wa-aas/ui-kit/primitives` Badge/Dialog/Label/Select, `../hooks/useSuccessAccountMutations`.

### CreateAccountDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/CreateAccountDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to create a new account (name + segment required, owner optional); navigates to the new account on success.
- **Props:** `none`
- **Variants/State:** `open`, `name`, `segment`, `owner`.
- **Uses:** `@wa-aas/ui-kit/primitives` Dialog/Input/Label, `react-router` `useNavigate`, `../hooks/useSuccessAccountMutations`.

### CreateEscalationDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/CreateEscalationDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to create an escalation (accountId, severity, reason required) for the escalation queue.
- **Props:** likely `{ onCreated?: (accountId: string) => void; ... }` (accepts an `onCreated` callback per its docstring; exact prop object not fully captured).
- **Variants/State:** `open`, `accountId`, `severity` (`critical|high|medium`), `status`, `reason`, `owner`, `executiveSponsor`, `targetSaveDate`, `nextStep`, `blocker`, `arrAtRisk`.
- **Uses:** `@wa-aas/ui-kit/primitives` Dialog/Input/Label/Select, `../hooks/useSuccessAccountMutations`.

### CreateOnboardingTemplateDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/CreateOnboardingTemplateDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to create a reusable onboarding plan template with name, optional segment/description, and newline-separated milestone names.
- **Props:** `none`
- **Variants/State:** `open`, `name`, `segment`, `description`, `milestonesRaw` (parsed into `milestoneNames`).
- **Uses:** `@wa-aas/ui-kit/primitives` Dialog/Input/Label/Textarea, `../hooks/useSuccessAccountMutations`.

### CreatePortalWorkspaceDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/CreatePortalWorkspaceDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to create a client-portal workspace for an account (status, access status, goals, summary, notes, publish flag).
- **Props:** `{ accountId?: string; accounts?: SuccessAccount[]; ... }` (account-scoped creation dialog).
- **Variants/State:** `open`, `accountId`, `slug`, `status` (`SuccessPortalStatus`), `accessStatus` (`SuccessPortalAccessStatus`), `goals`, `customerSummary`, `openItems`, `meetingNotes`, `internalRiskNotes`, `published`.
- **Uses:** `@wa-aas/ui-kit/primitives` Checkbox/Dialog/Input/Label/Select/Textarea, `../hooks/useSuccessAccountMutations`.

### CreateQbrDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/CreateQbrDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to schedule a QBR for an account (accountId + status required; other fields optional, filled in later).
- **Props:** `{ defaultAccountId?: string; onCreated?: (accountId: string) => void }`
- **Variants/State:** `open`, `accountId`, `status` (`scheduled|completed|overdue`), `scheduledDate`, `lastTouchDate`, `outcomeGoals`, `successCriteria`, `renewalPosture`, `executiveSponsor`, `notes`.
- **Uses:** `@wa-aas/ui-kit/primitives` Dialog/Input/Label/Textarea/Select, `../hooks/useSuccessAccountMutations`.

### CsmPortfolioRollup
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/CsmPortfolioRollup.tsx`
- **Kind:** react
- **Purpose:** Rolls up accounts by owner (CSM) into per-owner stats — account count, total/at-risk ARR, renewals due, blocked onboarding, open issues, stale touches — using a 30-day staleness rule.
- **Props:** `CsmPortfolioRollupProps` (accounts list; exact shape not fully captured beyond `interface OwnerRollupRow`).
- **Variants/State:** `—` (pure computation/render).
- **Uses:** `@wa-aas/ui-kit/primitives` Card, `@wa-aas/customer-success-contracts` types.

### DataQualityPanel
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/DataQualityPanel.tsx`
- **Kind:** react
- **Purpose:** Surfaces missing/stale lifecycle data issues (e.g. stale activity >30 days) computed purely from the account summary model, listing affected account names.
- **Props:** `{ accounts: CustomerSuccessAccountSummary[] }` (`DataQualityPanelProps`)
- **Variants/State:** `—` (pure computation/render).
- **Uses:** `@wa-aas/ui-kit/primitives` Card.

### EditAccountDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/EditAccountDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to edit an existing account's fields including health status.
- **Props:** `{ account: CustomerSuccessAccountSummary }`
- **Variants/State:** local form state (uses `useState`); `SuccessHealth` select.
- **Uses:** `@wa-aas/ui-kit/primitives` Dialog/Input/Label/Select.

### EditEscalationDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/EditEscalationDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to edit an existing escalation's severity, status, and other fields.
- **Props:** `{ escalation: CustomerSuccessEscalation }`
- **Variants/State:** form state seeded from `escalation`.
- **Uses:** `@wa-aas/ui-kit/primitives` Dialog/Input/Label/Select.

### EditMilestoneDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/EditMilestoneDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to edit an onboarding milestone, including blocked-reason selection from a fixed reason list.
- **Props:** `{ milestone: CustomerSuccessOnboardingMilestone }`
- **Variants/State:** form state; `SUCCESS_MILESTONE_BLOCKED_REASONS` select options.
- **Uses:** `@wa-aas/ui-kit/primitives` Dialog/Input/Label/Select, `../hooks/useSuccessAccountMutations`, `../models/success` `humanizeBlockedReason`.

### EditPortalWorkspaceDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/EditPortalWorkspaceDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to edit an existing client-portal workspace's status/access/content fields.
- **Props:** `{ workspace: CustomerSuccessPortalWorkspace }` (component name suggests a workspace prop; exact object not fully captured).
- **Variants/State:** form state for status (`SuccessPortalStatus`) and access status (`SuccessPortalAccessStatus`).
- **Uses:** `@wa-aas/ui-kit/primitives` Checkbox/Dialog/Input/Label/Select.

### EditQbrDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/EditQbrDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to edit an existing QBR record's status and details.
- **Props:** `{ qbr: CustomerSuccessQbr }`
- **Variants/State:** form state seeded from `qbr`; `SuccessQbrStatus` select.
- **Uses:** `@wa-aas/ui-kit/primitives` Dialog/Input/Label/Textarea/Select.

### EditRenewalDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/EditRenewalDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to edit an existing renewal record's status and fields.
- **Props:** `{ renewal: CustomerSuccessRenewal }`
- **Variants/State:** form state seeded from `renewal`; `SuccessRenewalStatus` select.
- **Uses:** `@wa-aas/ui-kit/primitives` Dialog/Input/Label/Select.

### EditStakeholderDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/EditStakeholderDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog to edit a stakeholder's name, role, and email, writing through the tenant-scoped backend.
- **Props:** `{ stakeholder: CustomerSuccessStakeholder }`
- **Variants/State:** form state seeded from `stakeholder`.
- **Uses:** `@wa-aas/ui-kit/primitives` Dialog/Input/Label, `../hooks/useSuccessAccountMutations`.

### GrowthSignalsPanel
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/GrowthSignalsPanel.tsx`
- **Kind:** react
- **Purpose:** Renders three current-state, rule-based candidate lists — expansion, advocacy/referral, and detractor recovery — explicitly labeled as heuristics, not predictions.
- **Props:** `{ accounts: CustomerSuccessAccountSummary[] }` (`GrowthSignalsPanelProps`)
- **Variants/State:** `—` (pure computation via `getAdvocacyCandidates`/`getDetractorAccounts`/etc.).
- **Uses:** `@wa-aas/ui-kit/primitives` Card, `react-router` `Link`, `../handoffs` `successExecutionHandoffs`.

### LogActivityDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/LogActivityDialog.tsx`
- **Kind:** react
- **Purpose:** Account-scoped dialog to log a new activity entry, posting through the tenant-scoped backend mutation hook.
- **Props:** `{ accountId: string; accountName: string }`
- **Variants/State:** dialog open state plus form fields (via `useState`).
- **Uses:** `@wa-aas/ui-kit/primitives` Dialog/Input/Label/Textarea, `../hooks/useSuccessAccountMutations`.
