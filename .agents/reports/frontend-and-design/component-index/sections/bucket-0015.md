<!-- bucket 0015 -->

All files below live under `apps/app-shell-app/src/sandbox/src/pages/` (React Router sandbox app pages, none from mirrored-components/_starter-template).

#### account-management

### LocationsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/LocationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists/manages business locations with stats (leads, revenue, growth) via cards and tabs.
- **Props:** none
- **Variants/State:** local mock `locations` array; tabbed views
- **Uses:** Card, Button, Input, Badge, Tabs, Progress, Avatar (ui-kit/primitives)

### NicheManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/NicheManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Admin UI for managing business niches — create/edit/delete via dialog, filter/search, stats.
- **Props:** none
- **Variants/State:** dialog open state, filters, tabs
- **Uses:** Card, Dialog, Tabs, Badge, Label, Input, Button (ui-kit/primitives)

### NichesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/NichesPage.tsx`
- **Kind:** page-level
- **Purpose:** Displays niche catalog with performance metrics and selection state.
- **Props:** none
- **Variants/State:** `selectedNiche` local state
- **Uses:** Card, Tabs, Progress, Badge (ui-kit/primitives)

### RouteManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/RouteManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages delivery/sales "routes" (territories) with CRUD-style controls, filters, and stats.
- **Props:** none
- **Variants/State:** search/filter state, dialogs
- **Uses:** Card, Button, Input, Badge, Table-like layout (ui-kit/primitives)

### RoutesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/RoutesPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists routes with metrics (revenue, growth) and quick actions similar to RouteManagementPage but simpler listing view.
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Card, Tabs, Badge, Input (ui-kit/primitives)

#### account

### AccountOnboardingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account/AccountOnboardingPage.tsx`
- **Kind:** page-level
- **Purpose:** Multi-step onboarding progress screen (account setup, team config, integrations, first campaign) with a step indicator.
- **Props:** none
- **Variants/State:** static `steps` array with complete/current/pending status styling
- **Uses:** Button, Input, Card (ui-kit/primitives), CheckCircle/ArrowRight icons

#### activity

### ToDoPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/activity/ToDoPage.tsx`
- **Kind:** page-level
- **Purpose:** Full task-management UI: list/create/edit tasks, due dates via calendar popover, filters, dialogs.
- **Props:** none
- **Variants/State:** heavy local state (dialogs, dropdowns, tabs, popover calendar, search)
- **Uses:** Dialog, DropdownMenu, Calendar, Popover, Progress, Tabs, Select (ui-kit/primitives), date-fns

#### analytics

### AnalyticsOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/analytics/AnalyticsOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Overview dashboard with KPI cards and multiple chart types (bar/line/pie/area) for marketing metrics.
- **Props:** none
- **Variants/State:** `timeRange`, `activeTab` state; memoized mock metrics
- **Uses:** Card, Tabs, Select, Badge (ui-kit/primitives); chart primitives from shell_components/chart

### CampaignAnalyticsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/analytics/CampaignAnalyticsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table/chart view of campaign performance (impressions, clicks, ROAS) with filters and search.
- **Props:** none
- **Variants/State:** search/status/channel filters, `selectedCampaign`
- **Uses:** Card, Button, Input, Badge, Select, Tabs; LineChart/BarChart/AreaChart

### ContentAnalyticsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/analytics/ContentAnalyticsPage.tsx`
- **Kind:** page-level
- **Purpose:** Content performance analytics (engagement, reach, likes/comments/shares) with charts including a radar chart.
- **Props:** none
- **Variants/State:** search, contentType, timeRange filters
- **Uses:** Card, Select, Tabs; Bar/Line/Pie/Radar charts from shell_components/chart

### ROIAnalyticsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/analytics/ROIAnalyticsPage.tsx`
- **Kind:** page-level
- **Purpose:** ROI-by-channel dashboard (spend, revenue, ROI%, ROAS, profit) with composed charts.
- **Props:** none
- **Variants/State:** timeRange, channel filters
- **Uses:** Card, Select, Tabs; Line/Bar/Area/ComposedChart

#### assets

### CompaniesAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/assets/CompaniesAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table listing owned company assets (ownership %, value, status) with search and edit/delete actions.
- **Props:** none (also exported as named `CompaniesAssetsPage` and default)
- **Variants/State:** local useState list filters
- **Uses:** Layout (@sandbox/sandbox_components), Card, Table, Badge, Input (ui-kit/primitives)

### DevicesAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/assets/DevicesAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of company device assets (laptops/phones/monitors) with purchase/value/status tracking.
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

### MaterialsAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/assets/MaterialsAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Inventory table of material assets (quantity, reorder level, stock status).
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

### RealEstateAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/assets/RealEstateAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of owned real-estate assets (purchase price, current value, monthly income, status).
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

### ToolsAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/assets/ToolsAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of physical tool assets (condition, assigned-to, status).
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

### VehiclesAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/assets/VehiclesAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of company vehicle assets (mileage, VIN, maintenance/sold status).
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

#### auth

### ForgotPasswordPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/auth/ForgotPasswordPage.tsx`
- **Kind:** page-level
- **Purpose:** Password-reset request form with mock async submit and success/error states.
- **Props:** none
- **Variants/State:** email, isLoading, error, emailSent state
- **Uses:** Card, Alert, Button, Input, Label (ui-kit/primitives); sandbox-toast

### LoginPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/auth/LoginPage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox login form with email/password + mock OAuth provider buttons (Google/GitHub/Facebook/Twitter/Apple).
- **Props:** none
- **Variants/State:** password visibility toggle, loading/error state; consumes AppModeContext
- **Uses:** Card, Alert, Separator, Button, Input, Label; lib/auth mock-auth helpers

### OAuthCallbackPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/auth/OAuthCallbackPage.tsx`
- **Kind:** page-level
- **Purpose:** Handles mock OAuth redirect callback, shows loading/success/error status, then redirects to launchpad.
- **Props:** none
- **Variants/State:** `status` loading|success|error; consumes AppModeContext
- **Uses:** Card, Alert, Button; lib/auth (getOAuthProvider, validateOAuthState)

### ResetPasswordPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/auth/ResetPasswordPage.tsx`
- **Kind:** page-level
- **Purpose:** Password reset form reading token/email from query params, with validation and mock submit.
- **Props:** none
- **Variants/State:** password/confirm visibility toggles, loading/error/success
- **Uses:** Card, Alert, Button, Input, Label; sandbox-toast

### SignupPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/auth/SignupPage.tsx`
- **Kind:** page-level
- **Purpose:** Signup form with mock OAuth options, terms checkbox, and account creation flow.
- **Props:** none
- **Variants/State:** password visibility, loading/error; consumes AppModeContext
- **Uses:** Card, Alert, Checkbox, Separator, Button, Input, Label; lib/auth mock helpers

#### automation

### AgenticWorkflowBuilderPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/automation/AgenticWorkflowBuilderPage.tsx`
- **Kind:** page-level
- **Purpose:** Visual builder for AI-agent workflows — draggable node palette (triggers/actions/agents/integrations) and canvas.
- **Props:** none
- **Variants/State:** node/connection graph state via useState/useRef/useCallback
- **Uses:** Card, Sheet, Tabs, Select, Switch, Textarea (ui-kit/primitives)

### AutomationsManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/automation/AutomationsManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** Grid/list manager for automations with play/pause, duplicate, delete, and status/category filters.
- **Props:** none
- **Variants/State:** view mode (grid/list), search/filter state, dropdown menus
- **Uses:** Layout, Card, DropdownMenu, Select, Badge; sandbox-toast

### WorkflowBuilderPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/automation/WorkflowBuilderPage.tsx`
- **Kind:** page-level
- **Purpose:** Detailed workflow builder/editor screen with steps, triggers, conditions, and stats (largest file in bucket, 1245 lines).
- **Props:** none
- **Variants/State:** extensive local state via useMemo/useState; reads route location
- **Uses:** Layout, Card, Badge, Textarea, Button, Input

### WorkflowLogsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/automation/WorkflowLogsPage.tsx`
- **Kind:** page-level
- **Purpose:** Log table of workflow execution runs with status (success/failed/pending/warning), search, and status filter.
- **Props:** none
- **Variants/State:** searchQuery, statusFilter
- **Uses:** Layout, Card, Input, Badge, Select

### WorkflowsOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/automation/WorkflowsOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Overview list of workflows (active/paused/draft) with success-rate charts and CRUD-style actions.
- **Props:** none
- **Variants/State:** search/status/category filters
- **Uses:** Layout, Card, Select; Bar/Line/Pie charts from shell_components/chart

#### blog

### BlogArticlePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/blog/BlogArticlePage.tsx`
- **Kind:** page-level
- **Purpose:** Marketing blog article detail page with lead-magnet popup and article header/meta.
- **Props:** none
- **Variants/State:** —
- **Uses:** Card, Badge, ImageWithFallback (ui-kit/primitives); LeadMagnetPopup (workspace-ui)

### BlogCategoriesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/blog/BlogCategoriesPage.tsx`
- **Kind:** page-level
- **Purpose:** Grid of blog categories with post counts, icons, and links; includes lead-magnet popup.
- **Props:** none
- **Variants/State:** —
- **Uses:** Card, Badge (ui-kit/primitives); LeadMagnetPopup (workspace-ui); react-router Link

#### board-management

### BoardMeetingsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/board-management/BoardMeetingsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table/list of board meetings (date, type, attendees, status, agenda) with search and CRUD actions.
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

### EquityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/board-management/EquityPage.tsx`
- **Kind:** page-level
- **Purpose:** Cap-table/equity-grants table with a pie chart breakdown by recipient type.
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge; PieChart (shell_components/chart)

### InvestorUpdatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/board-management/InvestorUpdatesPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of investor update emails/reports (quarter, recipients, open rate, status).
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

### LiabilitiesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/board-management/LiabilitiesPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of company liabilities (loans, credit lines, leases) with a bar chart summary.
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge; BarChart (shell_components/chart)

### ShareholdersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/board-management/ShareholdersPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of shareholders (shares owned, ownership %, investment amount, share class).
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

#### booking

### ServicePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/booking/ServicePage.tsx`
- **Kind:** page-level
- **Purpose:** Pricing/service-package marketing page (Marketing Audit / Strategy Session / Done-For-You tiers).
- **Props:** none
- **Variants/State:** static `packages` array with a "popular" flag
- **Uses:** Card, Badge, Button (ui-kit/primitives)

#### communication

### InboxPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/communication/InboxPage.tsx`
- **Kind:** page-level
- **Purpose:** Unified messaging inbox; renders mobile vs desktop shells with thread list, meeting/research/phone dialogs, driven by `useInboxController`.
- **Props:** none
- **Variants/State:** researchOpen/meetingOpen/phoneOpen dialogs; responsive via `useIsMobile`
- **Uses:** InboxDesktopShell/InboxMobileShell/InboxMeetingDialog/InboxResearchDialog (local), PhoneDialer (workspace-ui), MobileNav (sandbox_components)

#### core

### AboutPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/AboutPage.tsx`
- **Kind:** page-level
- **Purpose:** Marketing "About" page with animated (motion/react) stats, company values, and team section.
- **Props:** none
- **Variants/State:** hoveredValue/hoveredTeam hover state; scroll-to-top on mount
- **Uses:** LandingHeader, Footer (workspace-ui); Card, Badge, Avatar (ui-kit/primitives); motion/react

### AnimatedNotFoundPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/AnimatedNotFoundPage.tsx`
- **Path note:** default-exports as `NotFoundPage`
- **Kind:** page-level
- **Purpose:** Animated 404 page with GSAP-driven glitch text effect and particle canvas config, respects reduced-motion.
- **Props:** none
- **Variants/State:** gsap timeline refs (canvas/title/subtitle/buttons/glitch)
- **Uses:** Button, Badge (ui-kit/primitives); gsap; react-router Link

### ApiPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/ApiPage.tsx`
- **Kind:** page-level
- **Purpose:** Public API documentation/marketing page listing REST endpoints with copy-to-clipboard.
- **Props:** none
- **Variants/State:** copiedEndpoint state; scroll-to-top on mount
- **Uses:** LandingHeader, Footer (workspace-ui); Card, Badge, Button (ui-kit/primitives)

### BackendHomePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/BackendHomePage.tsx`
- **Kind:** page-level
- **Purpose:** Authenticated home/dashboard landing page with quick-action tiles and team member dialog.
- **Props:** none
- **Variants/State:** selectedMember/memberDialogOpen state; uses haptics hook
- **Uses:** UserAvatar, TeamMemberDialog (workspace-ui); Card, Badge, Button (ui-kit/primitives)
