# Component index — `apps/customer-success-app`

_66 source files across 2 bucket(s); 67 catalogued entries._

[← master index](../INDEX.md)

---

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

<!-- bucket 0044 -->

#### apps/customer-success-app/src/app/customer_succes_components

### LogFeedbackDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/LogFeedbackDialog.tsx`
- **Kind:** react
- **Purpose:** Modal dialog to log product feedback (account, source, category, summary, detail) for an account; submits via mutation hook and closes on success.
- **Props:** `{ accounts: SuccessAccount[]; defaultAccountId?: string }`
- **Variants/State:** Local open/form state (accountId, source, category, summary, detail); shows pending/error states from mutation.
- **Uses:** ui-kit Dialog/Select/Input/Label/Textarea/Button, `useSuccessAccountMutations`.

### LogRenewalStageDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/LogRenewalStageDialog.tsx`
- **Kind:** react
- **Purpose:** Modal dialog to append a stage-progression event (stage, next action, note) to a renewal's history.
- **Props:** `{ renewal: CustomerSuccessRenewal }`
- **Variants/State:** Local open/stage/nextAction/note state; pending/error UI.
- **Uses:** ui-kit Dialog/Input/Label/Textarea/Button, `useSuccessAccountMutations`.

### ManagerCapacityView
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/ManagerCapacityView.tsx`
- **Kind:** react
- **Purpose:** Manager-facing capacity card showing overloaded CSMs (heuristic threshold breaches) and uncovered accounts, each with a link to assign an owner. Includes internal `SubSectionHeader`, `EmptyState`, `OverloadedOwnerRow`, `UncoveredAccountRow` sub-components.
- **Props:** `ManagerCapacityViewProps = { accounts: CustomerSuccessAccountSummary[] }`
- **Variants/State:** Danger vs warning row tone based on breach severity; empty states per section.
- **Uses:** ui-kit Card, react-router Link, `../models/portfolio-capacity` helpers.

### SuccessPageFrame
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/SuccessPageFrame.tsx`
- **Kind:** react
- **Purpose:** Page shell/hero for Customer Success routes: title/description/eyebrow header, quick-link cards to Chat/Projects/CRM/Finance handoffs, workspace state notice, and freshness strip; wraps page content as children. Includes internal `SuccessFreshnessStrip`, `SuccessWorkspaceStateNotice`, `QuickLinkCard`, `formatRelativeTime`.
- **Props:** `{ title: string; description: string; eyebrow?: string; actions?: ReactNode; workspaceState?: SuccessWorkspaceState; freshness?: SuccessPageFreshnessProps; children: ReactNode }`
- **Variants/State:** Renders loading/error/empty/stale workspace notices; freshness strip with refresh button and stale badge.
- **Uses:** lucide-react icons, ui-kit Badge/Button, react-router Link, `../handoffs`.

### SuccessRouteDataState
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/SuccessRouteDataState.tsx`
- **Kind:** react
- **Purpose:** Thin wrapper around the shared `WorkspaceRouteDataState` configured with Customer-Success-specific loading/empty/error copy and retry handling.
- **Props:** `{ title: string; description?: string; model: SuccessWorkspaceRouteDataModel & { refetch?: () => unknown }; children: ReactNode }`
- **Variants/State:** —
- **Uses:** `@wa-aas/app-shell/components/route-data-state`, `SuccessRouteLoadingState`.

### SuccessRouteLoadingState / SuccessWorkspaceLoadingScreen / SuccessWorkspaceLoadingPanel
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/SuccessRouteLoadingState.tsx`
- **Kind:** react
- **Purpose:** Route-loading configuration and components for Customer Success: builds per-route loading copy/stage profiles (overview, account, onboarding, renewal, portal) keyed by title keywords, and exposes loading state/screen/panel components.
- **Props:** `SuccessRouteLoadingState: { title?: string; compact?: boolean; className?: string }`; screen/panel components take no props.
- **Variants/State:** `successLoadingProfiles` keyword-matched configs; falls back to generic route config.
- **Uses:** `@wa-aas/app-shell/components/route-loading-panels` and `route-loading-types`.

### TransferOwnerDialog
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/TransferOwnerDialog.tsx`
- **Kind:** react
- **Purpose:** Modal dialog to reassign account ownership with an optional reason, writing an append-only audit entry.
- **Props:** `{ account: CustomerSuccessAccountSummary }`
- **Variants/State:** Local open/toOwner/reason state; pending/error UI.
- **Uses:** ui-kit Dialog/Input/Label/Textarea/Button, `useSuccessAccountMutations`.

### RootLayout (customer_succes_components/layout.next.tsx)
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root layout importing Customer Success app-shell/app CSS and rendering `<html><body>{children}</body></html>`.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `@wa-aas/app-shell/style/success/index.css`, `../../style/app.css`.

### loading (customer_succes_components/loading.tsx)
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/loading.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-export shim pointing to the canonical Next route loader `../loading.next` so component-dir imports resolve to one source of truth.
- **Props:** none
- **Variants/State:** —
- **Uses:** `../loading.next`.

### routes.test.tsx (test)
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/routes.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test asserting `successRouteObjects` mounts all native workspace child routes and compat redirects.
- **Props:** none
- **Variants/State:** —
- **Uses:** `./routes`.

### successRouteObjects / createSuccessRouter
- **Path:** `apps/customer-success-app/src/app/customer_succes_components/routes.tsx`
- **Kind:** react
- **Purpose:** Defines the Customer Success react-router route tree (index, overview, portal, accounts, account detail, onboarding, renewals, escalations), lazy-loaded page elements with Suspense/loading fallback, compat redirects, and a catch-all Navigate; exports a `createBrowserRouter` factory.
- **Props:** none (module-level route config)
- **Variants/State:** `RedirectTo` performs `window.location.replace` on mount.
- **Uses:** `./Layout`, `SuccessRouteLoadingState`, `../pages/SuccessIndexPage`, `../route-contract`.

#### apps/customer-success-app/src/app (root)

### AppError (error.next.tsx)
- **Path:** `apps/customer-success-app/src/app/error.next.tsx`
- **Kind:** react
- **Purpose:** Next.js route-level error boundary UI showing the error message and a "Try again" reset button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** none (inline styles).

### GlobalError (global-error.next.tsx)
- **Path:** `apps/customer-success-app/src/app/global-error.next.tsx`
- **Kind:** react
- **Purpose:** Next.js global error boundary rendering a full `<html><body>` fallback with Customer Success branding, error message, and reset button.
- **Props:** `{ error: Error & { digest?: string }; reset: () => void }`
- **Variants/State:** —
- **Uses:** Tailwind-styled card.

### GlobalError (global-error.tsx)
- **Path:** `apps/customer-success-app/src/app/global-error.tsx`
- **Kind:** react
- **Purpose:** Simpler unstyled variant of the global Next.js error boundary (inline styles, no branding).
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** none.

### RootLayout (layout.next.tsx)
- **Path:** `apps/customer-success-app/src/app/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root layout wiring the workspace theme bootstrap script, Customer Success app-shell CSS, and app CSS, with `suppressHydrationWarning` for theme flash avoidance.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `@wa-aas/app-shell/components/workspace-theme-bootstrap`.

#### apps/customer-success-app/src/app/pages

### AccountDetailPage
- **Path:** `apps/customer-success-app/src/app/pages/AccountDetailPage.tsx`
- **Kind:** page-level
- **Purpose:** Single-account detail workspace: health drivers, QBRs, stakeholders, activity log, feedback, transfer ownership, and cross-app handoff links; redirects to `/success/accounts` if the account isn't found. Includes internal `RemoveStakeholderControl` (AlertDialog-confirmed delete), `MarkDoneControl`, `KeyValue`, `LabeledValue`, `DeepLink`.
- **Props:** none (reads `accountId` via `useParams`)
- **Variants/State:** Loads via `useSuccessWorkspaceModel`; local dialog/confirm state in sub-controls.
- **Uses:** ui-kit Card/Button/AlertDialog, many sibling dialogs (AccountBriefDialog, AddQbrActionItemDialog, CreateQbrDialog, EditAccountDialog, EditQbrDialog, EditStakeholderDialog, HealthDriversCard, LogActivityDialog, LogFeedbackDialog, TransferOwnerDialog), `SuccessPageFrame`, `SuccessRouteDataState`.

### AccountsPage
- **Path:** `apps/customer-success-app/src/app/pages/AccountsPage.tsx`
- **Kind:** page-level
- **Purpose:** Accounts list/portfolio workspace with filters, saved views, CSM portfolio rollup, manager capacity view, CSV export, and create-account dialog. Includes internal `StatCard`, `MetricPill`, `ViewsPanel`, `FilterSelect`, `isFilterActive`.
- **Props:** none
- **Variants/State:** Filter state synced to URL search params; saved views loaded/saved to local storage.
- **Uses:** ui-kit Card/Badge/Button/Label/Select, lucide icons, `CsmPortfolioRollup`, `ManagerCapacityView`, `CreateAccountDialog`, `ExportCsvButton`, `SuccessPageFrame`, `SuccessRouteDataState`, `useSuccessWorkspaceModel`, `../models/account-filters`, `../models/saved-views`.

### EscalationsPage
- **Path:** `apps/customer-success-app/src/app/pages/EscalationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Escalation/save-plan queue workspace with create/edit escalation dialogs and CSV export; reports overdue save-plans and escalation-created analytics events. Includes internal `SummaryCard`, `QueueCell`, `DetailCell`, `EscalationSeverity`, `EscalationStatus`.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Card/Button, `CreateEscalationDialog`, `EditEscalationDialog`, `ExportCsvButton`, `SuccessPageFrame`, `SuccessRouteDataState`, `../models/save-plan`, `../observability/platform-events`.

### OnboardingPage
- **Path:** `apps/customer-success-app/src/app/pages/OnboardingPage.tsx`
- **Kind:** page-level
- **Purpose:** Onboarding milestone tracker: apply/create template dialogs, edit milestone, breached-milestone highlighting, CSV export. Includes internal `QueueCell`, `QueueBadge`.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Card/Button/Badge, `ApplyTemplateDialog`, `CreateOnboardingTemplateDialog`, `EditMilestoneDialog`, `ExportCsvButton`, `SuccessPageFrame`, `SuccessRouteDataState`, `../models/onboarding-sla`, `../models/success`.

### OverviewPage
- **Path:** `apps/customer-success-app/src/app/pages/OverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Executive dashboard: risk drivers, stale QBRs, audit log, data quality, growth signals, product feedback panel, and CSV export of an executive readout; fires a dashboard-viewed analytics event on mount. Includes internal `ProductFeedbackPanel`, `StatCard`, `JumpCard`.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Card/Button, lucide icons, `AuditLogPanel`, `DataQualityPanel`, `ExportCsvButton`, `GrowthSignalsPanel`, `LogFeedbackDialog`, `SuccessPageFrame`, `SuccessRouteDataState`, `../models/health-drivers`, `../models/qbr-status`.

### PortalPage
- **Path:** `apps/customer-success-app/src/app/pages/PortalPage.tsx`
- **Kind:** page-level
- **Purpose:** Client-portal workspace listing published/draft portal workspaces with create/edit dialogs and publish-history block. Includes internal `PortalKpiCard`, `PortalWorkspaceCard`, `PortalPublishHistoryBlock`.
- **Props:** none
- **Variants/State:** Splits workspaces into published vs draft.
- **Uses:** ui-kit Badge/Button/Card, lucide icons, `CreatePortalWorkspaceDialog`, `EditPortalWorkspaceDialog`, `SuccessPageFrame`, `SuccessRouteDataState`, `useSuccessAccountMutations`.

### RenewalsPage
- **Path:** `apps/customer-success-app/src/app/pages/RenewalsPage.tsx`
- **Kind:** page-level
- **Purpose:** Renewal queue workspace summarizing value at risk, renewal playbook and stage-history blocks, edit/log-stage dialogs, and CSV export. Includes internal `RenewalPlaybookBlock`, `RenewalStageHistoryBlock`, `SummaryCard`, `QueueCell`, `QueueStatus`.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Card/Button/Badge, `EditRenewalDialog`, `ExportCsvButton`, `LogRenewalStageDialog`, `SuccessPageFrame`, `SuccessRouteDataState`, `../models/renewal-playbook`.

### SandboxSuccessRouteFrame / wrapSandboxSuccessRoutePage / lazySandboxSuccessRoutePage
- **Path:** `apps/customer-success-app/src/app/pages/SandboxSuccessRouteBridge.tsx`
- **Kind:** react
- **Purpose:** Bridges legacy sandbox dashboard routes (`/dashboard/client-success`, `/dashboard/client`) into the native `/success/*` routes via a shared `SandboxRouteBridge`, plus helpers to wrap/lazy-load sandbox pages with that frame.
- **Props:** `SandboxSuccessRouteFrame: { children: ReactNode }`
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/SandboxRouteBridge`, `SandboxToasterCompat`.

### SandboxToaster
- **Path:** `apps/customer-success-app/src/app/pages/SandboxToasterCompat.tsx`
- **Kind:** react
- **Purpose:** No-op compatibility stub that renders nothing, standing in for a sandbox toaster component.
- **Props:** none
- **Variants/State:** —
- **Uses:** —

### SuccessIndexPage
- **Path:** `apps/customer-success-app/src/app/pages/SuccessIndexPage.tsx`
- **Kind:** react
- **Purpose:** Index redirect that resolves a "preview role" (client vs internal, from query param or localStorage) and navigates to `/success/portal` or `/success/overview` accordingly.
- **Props:** none
- **Variants/State:** Reads `role` search param and `wa-aas.success.preview-role` localStorage key.
- **Uses:** react-router `Navigate`, `useLocation`.

#### apps/customer-success-app/src/next

### ClientRoot
- **Path:** `apps/customer-success-app/src/next/ClientRoot.tsx`
- **Kind:** react
- **Purpose:** Client-side bootstrap for the Customer Success Next.js host: registers the subapp with the app-shell bootstrap system once, wraps the legacy `App` component in a React Query provider.
- **Props:** none
- **Variants/State:** `bootstrappedRef` guards against duplicate bootstrap on re-render.
- **Uses:** `@tanstack/react-query`, `@wa-aas/app-shell/bootstrap/subApp`, `@wa-aas/app-shell/tracking/next`, `../app/customer_succes_components/App`, `../app/queryClient`.
