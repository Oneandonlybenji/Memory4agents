<!-- bucket 0008 -->

#### apps/app-shell-app/shell_pages

### AgentsDataMap
- **Path:** `apps/app-shell-app/shell_pages/AgentsDataMap.tsx`
- **Kind:** react
- **Purpose:** Sandbox page listing the Agents module's data categories/entities as linked cards for exploration.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Card`/`Badge`/`Separator` from `@wa-aas/ui-kit/primitives`, `react-router-dom` `Link`, lucide icons

### AgentsFieldsPage
- **Path:** `apps/app-shell-app/shell_pages/AgentsFieldsPage.tsx`
- **Kind:** react
- **Purpose:** Tabbed sandbox page listing Agents entities (directory, performance, etc.) with navigation to sub-routes.
- **Props:** `none`
- **Variants/State:** `activeTab` state
- **Uses:** `LegacyWorkspaceLayout`, `Tabs`, `Card`, `Button`, `Badge`

### AgentsMetricsPage
- **Path:** `apps/app-shell-app/shell_pages/AgentsMetricsPage.tsx`
- **Kind:** react
- **Purpose:** Memoized dashboard of agent performance charts (calls/satisfaction over time, department distribution).
- **Props:** `none`
- **Variants/State:** `memo`-wrapped component
- **Uses:** recharts wrappers from shell chart component, `Tabs`, `Card`, `LegacyWorkspaceLayout`

### AgentsPage
- **Path:** `apps/app-shell-app/shell_pages/AgentsPage.tsx`
- **Kind:** react
- **Purpose:** Main AI agents management page — list/create/manage automated agents with status controls.
- **Props:** `none`
- **Variants/State:** local `useState`, agent status (play/pause/delete)
- **Uses:** `LegacyWorkspaceLayout`, `Card`, `Button`, `Badge`, `Tabs`

### AgentsPage2
- **Path:** `apps/app-shell-app/shell_pages/AgentsPage2.tsx`
- **Kind:** react
- **Purpose:** Alternate/variant build of the agents management page (near-duplicate of AgentsPage with extra icons).
- **Props:** `none`
- **Variants/State:** local `useState`
- **Uses:** `Card`, `Button`, `Badge`, `Tabs`

### AgentsSchemaPage
- **Path:** `apps/app-shell-app/shell_pages/AgentsSchemaPage.tsx`
- **Kind:** react
- **Purpose:** Displays the Agents module's data entity schema (fields, relationships) with a selector.
- **Props:** `none`
- **Variants/State:** `useState`/`useMemo` for selected entity
- **Uses:** `Card`, `Badge`, `Button`, `Select`, `Progress`, `LegacyWorkspaceLayout`

### AirtableIntegrationManagerPage
- **Path:** `apps/app-shell-app/shell_pages/AirtableIntegrationManagerPage.tsx`
- **Kind:** react
- **Purpose:** Manages Airtable table-mapping configuration (connect/disconnect, map tables) for the integration.
- **Props:** `none`
- **Variants/State:** connection status, `useState`/`useEffect`
- **Uses:** `AirtableConfigModal`, `airtableIntegration` lib, `Card`, `Badge`, `Alert`, toast notifications

### AirtableIntegrationPage
- **Path:** `apps/app-shell-app/shell_pages/AirtableIntegrationPage.tsx`
- **Kind:** react
- **Purpose:** Simpler Airtable connection/test page with a config modal and connect/test-connection flow.
- **Props:** `none`
- **Variants/State:** `showConfig`, `isConnected`
- **Uses:** `AirtableConfigModal`, `Card`, `Button`, `Badge`, toast

### AnalyticsOverviewPage
- **Path:** `apps/app-shell-app/shell_pages/AnalyticsOverviewPage.tsx`
- **Kind:** react
- **Purpose:** Overview analytics dashboard with revenue/traffic metrics, charts, and a time-range/tab selector.
- **Props:** `React.FC`, `none`
- **Variants/State:** `timeRange`, `activeTab`
- **Uses:** recharts wrappers, `Select`, `Badge`, `Card`, `Tabs`

### AnimatedNotFoundPage
- **Path:** `apps/app-shell-app/shell_pages/AnimatedNotFoundPage.tsx`
- **Kind:** react
- **Purpose:** 404 page with a GSAP-animated canvas particle/shader background and glitch title effect.
- **Props:** `none`
- **Variants/State:** canvas refs, shader token config
- **Uses:** `gsap`, `Button`, `Badge`, `react-router-dom` `Link`

### ApiPage
- **Path:** `apps/app-shell-app/shell_pages/ApiPage.tsx`
- **Kind:** page-level
- **Purpose:** Public-facing marketing/docs page describing the API (endpoints list, copy-to-clipboard).
- **Props:** `none`
- **Variants/State:** `copiedEndpoint`
- **Uses:** `LandingHeader`, `Footer`, `Card`, `Badge`, `Button`

### AppSpeedPage
- **Path:** `apps/app-shell-app/shell_pages/AppSpeedPage.tsx`
- **Kind:** react
- **Purpose:** App performance dashboard showing speed/health metrics, alerts, and route-level stats.
- **Props:** `none`
- **Variants/State:** `useState`/`useEffect` for live metrics
- **Uses:** `Card`, `Tabs`, `Badge`, `Progress`, `Alert`, `Separator`

### AppearancePage
- **Path:** `apps/app-shell-app/shell_pages/AppearancePage.tsx`
- **Kind:** react
- **Purpose:** User appearance/preferences settings page (theme, chat prefs, locale, currency).
- **Props:** `none`
- **Variants/State:** `useState`/`useEffect` for theme/settings
- **Uses:** `LegacyWorkspaceLayout`, `ChatPreferenceControls`, `Switch`, `Select`, `Alert`, `Card`

### AutomationRulesPage
- **Path:** `apps/app-shell-app/shell_pages/AutomationRulesPage.tsx`
- **Kind:** react
- **Purpose:** Rules list/management UI for automations (search, edit, toggle enabled, delete).
- **Props:** `React.FC`, `none`
- **Variants/State:** `useState`/`useMemo` search & filter
- **Uses:** `LegacyWorkspaceLayout`, `Card`, `Button`, `Input`, `Badge`

### AutomationsManagerPage
- **Path:** `apps/app-shell-app/shell_pages/AutomationsManagerPage.tsx`
- **Kind:** react
- **Purpose:** Larger automations dashboard: list/grid views, workflow-builder navigation, step summaries, id/token helpers.
- **Props:** `none`
- **Variants/State:** grid vs list view, search
- **Uses:** `LegacyWorkspaceLayout`, `Card`, `Button`, `Input`, `Badge`; local helpers `createAutomationIds`, `humanizeToken`, `getStepSummary`, `toBuilderNodeType`, `createWorkflowBuilderState`

### BackendHomePage
- **Path:** `apps/app-shell-app/shell_pages/BackendHomePage.tsx`
- **Kind:** react
- **Purpose:** Internal backend/team home dashboard with quick actions, team member dialog, and stats.
- **Props:** `none`
- **Variants/State:** `useState`
- **Uses:** `Card`, `Button`, `Badge`, `UserAvatar`, `TeamMemberDialog`

### BizDashboardPage
- **Path:** `apps/app-shell-app/shell_pages/BizDashboardPage.tsx`
- **Kind:** react
- **Purpose:** Simple business dashboard with a static grid of revenue/client/growth metric cards.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Card`, lucide icons

### Browse
- **Path:** `apps/app-shell-app/shell_pages/Browse.tsx`
- **Kind:** react
- **Purpose:** "Discover"/browse page for features, onboarding items, or announcements with cards and dismissible entries.
- **Props:** `none`
- **Variants/State:** `useState`
- **Uses:** `Card`, `Badge`, lucide icons

### CICDPage
- **Path:** `apps/app-shell-app/shell_pages/CICDPage.tsx`
- **Kind:** react
- **Purpose:** Large CI/CD dashboard: pipelines, build/deploy status, logs, filters/search (very large file, 2500+ lines).
- **Props:** `none`
- **Variants/State:** `useState`, `CSSProperties` typed inline styles
- **Uses:** many lucide icons; likely local table/card/button primitives

### CacheBustRedirect
- **Path:** `apps/app-shell-app/shell_pages/CacheBustRedirect.tsx`
- **Kind:** react
- **Purpose:** Utility redirect page that force-reloads to clear cached modules, then navigates to /view-settings.
- **Props:** `none`
- **Variants/State:** timed `useEffect` redirect
- **Uses:** `route-loader` `toSandboxRouteHref`, lucide `RefreshCw`

### ChangelogPage
- **Path:** `apps/app-shell-app/shell_pages/ChangelogPage.tsx`
- **Kind:** page-level
- **Purpose:** Public changelog/release-notes marketing page listing version updates.
- **Props:** `none`
- **Variants/State:** scroll-to-top `useEffect`
- **Uses:** `LandingHeader`, `Footer`, `Card`, `Badge`

### ChartsPage
- **Path:** `apps/app-shell-app/shell_pages/ChartsPage.tsx`
- **Kind:** react
- **Purpose:** Very large charts showcase/dashboard page composing many enhanced chart tab components (scorecards, distribution, comparison, line/bar/advanced charts).
- **Props:** `none`
- **Variants/State:** tab-based (`Tabs`)
- **Uses:** `ScoreCardsTab`, `TaskCompletionTimeline`, `DistributionTabEnhanced`, `CustomTabEnhanced`, `ComparisonTabEnhanced`, `LineChartsTabEnhanced`, `BarChartsTabEnhanced`, `AdvancedChartsTabEnhanced`, `Card`, `Badge`

### ContentSchemaExplorerPage
- **Path:** `apps/app-shell-app/shell_pages/ContentSchemaExplorerPage.tsx`
- **Kind:** react
- **Purpose:** Explorer/editor for the generated content schema registry — browse schemas/fields, edit field values, save.
- **Props:** `none`
- **Variants/State:** `useState`/`useEffect`/`useMemo`; local helpers `getFieldTone`, `getPackageName`, `getSchemaSummary`, `getInitialFieldValue`
- **Uses:** `contentSchemaRegistryConfigs` (generated), `LegacyWorkspaceLayout`, `Card`, `Checkbox`, `Select`, `ScrollArea`

### CustomTabPage
- **Path:** `apps/app-shell-app/shell_pages/CustomTabPage.tsx`
- **Kind:** react
- **Purpose:** Sandbox page demoing a custom configurable tab/metric widget (sliders, selects) for chart tab customization.
- **Props:** `none`
- **Variants/State:** `useState`
- **Uses:** `Card`, `Tabs`, `Select`, `Slider`, `Label`, `Badge`

### DNSHandlerPage
- **Path:** `apps/app-shell-app/shell_pages/DNSHandlerPage.tsx`
- **Kind:** react
- **Purpose:** DNS management page — lists Cloudflare DNS records/hostnames, add/edit/delete via dialogs, calls a backend API.
- **Props:** `none`
- **Variants/State:** `useState`/`useMemo`/`useEffect`; typed `ApiResponse<T>`, `CoreHostname`, `CloudflareRecord`
- **Uses:** `Alert`, `Dialog`, `Table`, `Tabs`, `Switch`, `Card`

### DashboardPage
- **Path:** `apps/app-shell-app/shell_pages/DashboardPage.tsx`
- **Kind:** react
- **Purpose:** Main workspace dashboard shell composing global search, idle tracker, and the KPI dashboard, responsive to breakpoint.
- **Props:** `none`
- **Variants/State:** `useBreakpoint` responsive layout
- **Uses:** `Layout`, `KpiDashboard`, `GlobalSearch`, `IdleTracker`

### DataPipelinePage
- **Path:** `apps/app-shell-app/shell_pages/DataPipelinePage.tsx`
- **Kind:** react
- **Purpose:** Large data-pipeline configuration page (sources, jobs, schedules, run status) — 1600+ lines.
- **Props:** `none`
- **Variants/State:** `useState`; both named (`DataPipelinePage`) and default export
- **Uses:** `Layout`, `Card`, `Tabs`, `Switch`, `ScrollArea`, `Progress`

### DatabaseManagementPage
- **Path:** `apps/app-shell-app/shell_pages/DatabaseManagementPage.tsx`
- **Kind:** react
- **Purpose:** Database admin page — manage connections/tables, toggle settings, dialogs for CRUD-style actions.
- **Props:** `none`
- **Variants/State:** `useState`/`useEffect`
- **Uses:** `Dialog`, `Select`, `Switch`, `ScrollArea`, `Separator`, `Card`

### DatasetsPage
- **Path:** `apps/app-shell-app/shell_pages/DatasetsPage.tsx`
- **Kind:** react
- **Purpose:** Browse/search a catalog of datasets with download/preview actions and dialogs.
- **Props:** `none`
- **Variants/State:** `useState`
- **Uses:** `Card`, `Input`, `Badge`, `ScrollArea`, `Dialog`

### DesignSystemPage
- **Path:** `apps/app-shell-app/shell_pages/DesignSystemPage.tsx`
- **Kind:** react
- **Purpose:** Enormous (11,398-line) design-system showcase/reference page rendering component demos and lazily-loaded modals (Task/Event/Project/Contact/Coupon).
- **Props:** `none`
- **Variants/State:** many lazy-loaded modal components
- **Uses:** `@wa-aas/workspace-ui` `TaskModal`, `EventModal`, `ProjectModal`, `ContactModal`, `CouponModal` (all lazy)

### DevPage
- **Path:** `apps/app-shell-app/shell_pages/DevPage.tsx`
- **Kind:** react
- **Purpose:** Internal dev/chat sandbox page demoing message composer/timeline/thread-header chat components.
- **Props:** `none`
- **Variants/State:** `useState`
- **Uses:** `MessageComposer`, `MessageTimeline`, `ThreadHeader` from `@wa-aas/workspace-ui/chat`, `Sheet`, `Select`, `Tabs`

### DocsPage
- **Path:** `apps/app-shell-app/shell_pages/DocsPage.tsx`
- **Kind:** page-level
- **Purpose:** Public documentation landing page listing doc sections/categories.
- **Props:** `none`
- **Variants/State:** scroll-to-top `useEffect`
- **Uses:** `LandingHeader`, `Footer`, `Card`, `Badge`, `Button`

### EventsManager
- **Path:** `apps/app-shell-app/shell_pages/EventsManager.tsx`
- **Kind:** react
- **Purpose:** Large events/analytics log manager — search/filter tracked events, view details, export.
- **Props:** `none`
- **Variants/State:** `useState`/`useEffect`
- **Uses:** many lucide icons; likely local table/card components

### ExtraPagesPage
- **Path:** `apps/app-shell-app/shell_pages/ExtraPagesPage.tsx`
- **Kind:** react
- **Purpose:** Migration-tracking page listing "extra"/legacy sandbox pages as migration candidates, with batch grouping and search.
- **Props:** `none`
- **Variants/State:** `useState`/`useMemo`; local helpers `getOwnerLabel`, `matchesSearch`, `getBatchBadgeClass`, subcomponent `MigrationCandidateCard`
- **Uses:** `getShellAppById` from `@wa-aas/app-shell/routes`, `EXTRA_PAGE_*` migration-candidate config, `Layout`, `Card`, `Tabs`

### ExtraSectionsPage
- **Path:** `apps/app-shell-app/shell_pages/ExtraSectionsPage.tsx`
- **Kind:** react
- **Purpose:** Documentation/reference page cataloguing UI sections duplicated across pages, to aid refactoring.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Card`, `Badge`, `Layout`

### ForgotPasswordPage
- **Path:** `apps/app-shell-app/shell_pages/ForgotPasswordPage.tsx`
- **Kind:** react
- **Purpose:** Password-reset request form with email input, loading/error/sent states.
- **Props:** `none`
- **Variants/State:** `email`, `isLoading`, `error`, `emailSent`
- **Uses:** `Card`, `Button`, `Input`, `Label`, `Alert`, toast

### GiantStatBaseDataMap
- **Path:** `apps/app-shell-app/shell_pages/GiantStatBaseDataMap.tsx`
- **Kind:** react
- **Purpose:** Data-map/entity overview page for the "GiantStatBase" sandbox module, linking to its sub-pages.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `react-router-dom` `Link`, many lucide icons

### GiantStatBaseMetricsPage
- **Path:** `apps/app-shell-app/shell_pages/GiantStatBaseMetricsPage.tsx`
- **Kind:** react
- **Purpose:** Metrics dashboard for GiantStatBase module with bar/line/area charts across tabs.
- **Props:** `none`
- **Variants/State:** tab-based
- **Uses:** recharts wrappers, `Layout`, `Card`, `Tabs`, `Badge`

### GiantStatBasePage
- **Path:** `apps/app-shell-app/shell_pages/GiantStatBasePage.tsx`
- **Kind:** react
- **Purpose:** Main GiantStatBase module page with tabbed sections (performance metrics, user analytics, etc.) seeded from lab data.
- **Props:** `none`
- **Variants/State:** `activeTab` state
- **Uses:** `getToolsLabSeedRecords`, `Layout`, `Tabs`, `Card`, `Badge`

### GiantStatBaseSchemaPage
- **Path:** `apps/app-shell-app/shell_pages/GiantStatBaseSchemaPage.tsx`
- **Kind:** react
- **Purpose:** Entity schema browser for the GiantStatBase module (fields, relations) with entity selector.
- **Props:** `none`
- **Variants/State:** `useState`/`useMemo`
- **Uses:** `Layout`, `Card`, `Badge`, `Button`, `Select`, `Progress`
