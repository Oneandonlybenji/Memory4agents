# App Page Hydration Index

Generated: 2026-08-04

Generator: `scripts/quality/app-page-hydration-index.mjs` (real path `services/App-Shell/scripts/quality/`).

Commands:

- Refresh: `bun run index:hydration`
- Drift check: `bun run index:hydration:check`

Machine-readable data: `.agents/reports/data-exports/app-page-hydration-index.csv`

## What this index proves (and does not)

Every sub-app hydrates as a client SPA: a `force-dynamic` Next entry (`[[...path]]/page.next.tsx`) renders a `"use client"` `ClientRoot` that calls `bootstrapSubApp` and mounts the app under a react-query provider, with internal pages routed by the app's route contract. This index records, per page source file, the **hydration signals present in the source** and a derived classification. It is source proof only — it does not prove runtime hydration succeeds in a browser (see the launchpad load checklist for runtime evidence).

Row kinds: `next-entry` (a real Next route file), `logical-page` (a page component under a `pages/`/`shell_pages/` dir, routed internally), `mount` (an app-level mount/root component that boots the SPA). For `next-entry` and `mount` rows, signals are merged from the file plus two hops of its local imports, since entries are usually thin re-exports of the real mount.

Classifications, in priority order:

- `backend-data` — hydrates from service data (react-query/swr, `/backend/` proxy, `fetch()`, or feature data hooks).
- `browser-storage` — hydrates from local/session storage.
- `interactive-state` — client interactivity (effects/state) with no external data source detected.
- `static-render` — no client data signals detected in the file itself.

The root `tool/` container fleet and repo-operational CLI tools have no pages and are out of scope; the `/tools` catalog's sandbox-backed tool pages are covered under `app-shell:sandbox-tools`.

## Summary by surface

| Surface | Pages | backend-data | browser-storage | interactive-state | static-render |
| --- | ---: | ---: | ---: | ---: | ---: |
| app-shell | 123 | 51 | 3 | 53 | 16 |
| app-shell:sandbox-tools | 370 | 50 | 34 | 212 | 74 |
| app-shell:workspace-ui | 1 | 1 | 0 | 0 | 0 |
| chat-app | 4 | 4 | 0 | 0 | 0 |
| creative-app | 43 | 33 | 0 | 6 | 4 |
| crm-app | 136 | 87 | 0 | 30 | 19 |
| customer-success-app | 13 | 10 | 1 | 0 | 2 |
| finance-app | 26 | 23 | 1 | 1 | 1 |
| front-end | 2 | 0 | 0 | 0 | 2 |
| game-app | 3 | 3 | 0 | 0 | 0 |
| legal-app | 10 | 10 | 0 | 0 | 0 |
| product-app | 22 | 18 | 0 | 1 | 3 |
| project-management-app | 3 | 3 | 0 | 0 | 0 |
| tech-app | 3 | 3 | 0 | 0 | 0 |
| **Total** | **759** | **296** | **39** | **303** | **121** |

## app-shell (123 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/app-shell-app/mobile-app/src/app/src/App.tsx` | mount | backend-data | fetch(), data hooks, effects, local state |
| `apps/app-shell-app/shell_pages/AgenticWorkflowBuilderPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/AgentsDataMap.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/shell_pages/AgentsFieldsPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/shell_pages/AgentsMetricsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/shell_pages/AgentsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/AgentsPage2.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/AgentsSchemaPage.tsx` | logical-page | static-render | router state |
| `apps/app-shell-app/shell_pages/AirtableIntegrationManagerPage.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/app-shell-app/shell_pages/AirtableIntegrationPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/AnalyticsOverviewPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/AnimatedNotFoundPage.tsx` | logical-page | interactive-state | router state, effects |
| `apps/app-shell-app/shell_pages/APIDocsPage.tsx` | logical-page | backend-data | backend proxy, local state |
| `apps/app-shell-app/shell_pages/ApiPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/shell_pages/AppearancePage.tsx` | logical-page | backend-data | data hooks, local/session storage, effects |
| `apps/app-shell-app/shell_pages/AppSpeedPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/shell_pages/AutomationRulesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/AutomationsManagerPage.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/app-shell-app/shell_pages/BackendHomePage.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/app-shell-app/shell_pages/BizDashboardPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/shell_pages/Browse.tsx` | logical-page | backend-data | data hooks |
| `apps/app-shell-app/shell_pages/CacheBustRedirect.tsx` | logical-page | interactive-state | router state, effects |
| `apps/app-shell-app/shell_pages/ChangelogPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/shell_pages/ChartsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/CICDPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/ContentSchemaExplorerPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/shell_pages/CustomTabPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/DashboardPage.tsx` | logical-page | backend-data | data hooks |
| `apps/app-shell-app/shell_pages/DatabaseManagementPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/shell_pages/DataPipelinePage.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/shell_pages/DatasetsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/DesignSystemPage.tsx` | logical-page | browser-storage | local/session storage, local state |
| `apps/app-shell-app/shell_pages/DevPage.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/app-shell-app/shell_pages/DNSHandlerPage.tsx` | logical-page | backend-data | fetch(), effects, local state |
| `apps/app-shell-app/shell_pages/DocsPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/shell_pages/EventsManager.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/shell_pages/ExtraPagesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/ExtraSectionsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/shell_pages/ForgotPasswordPage.tsx` | logical-page | backend-data | backend proxy, backend client, local state |
| `apps/app-shell-app/shell_pages/GiantStatBaseDataMap.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/shell_pages/GiantStatBaseMetricsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/shell_pages/GiantStatBasePage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/GiantStatBaseSchemaPage.tsx` | logical-page | static-render | router state |
| `apps/app-shell-app/shell_pages/HelpPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/shell_pages/HooksManagementPage.tsx` | logical-page | backend-data | data hooks, local/session storage, effects, local state |
| `apps/app-shell-app/shell_pages/IconsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/IDEPage.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/app-shell-app/shell_pages/InfoOverviewPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/shell_pages/IntegrationManagerPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/IntegrationsMarketplacePage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/shell_pages/IntegrationsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/LiveDataDashboardPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/shell_pages/LoginPage.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/app-shell-app/shell_pages/MasterSchemaPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/MicroAppTemplatePage.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/app-shell-app/shell_pages/ModalsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/ModelsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/NodeManager.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/NotFoundPage.tsx` | logical-page | interactive-state | router state, effects |
| `apps/app-shell-app/shell_pages/OAuthCallbackPage.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/app-shell-app/shell_pages/ObjectsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/PageIndexPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/shell_pages/PermissionsPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/shell_pages/ProfilePage.tsx` | logical-page | backend-data | backend proxy, local/session storage, effects, local state |
| `apps/app-shell-app/shell_pages/ResetPasswordPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/shell_pages/ResponsiveDemoPage.tsx` | logical-page | backend-data | data hooks, local/session storage |
| `apps/app-shell-app/shell_pages/RolesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/SecurityPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/shell_pages/SettingsPage.tsx` | logical-page | backend-data | data hooks, local/session storage, router state, effects, local state |
| `apps/app-shell-app/shell_pages/ShortKeyPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/shell_pages/SignupPage.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/app-shell-app/shell_pages/SitemapPage.tsx` | logical-page | browser-storage | local/session storage, effects, local state |
| `apps/app-shell-app/shell_pages/StatsOverviewPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/shell_pages/StatusDropdownExample.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/shell_pages/StatusPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/shell_pages/TokenEyesYouPage.tsx` | logical-page | backend-data | fetch(), effects, local state |
| `apps/app-shell-app/shell_pages/TokenManagementPage.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/app-shell-app/shell_pages/Tools.tsx` | logical-page | backend-data | data hooks, router state, effects, local state |
| `apps/app-shell-app/shell_pages/UbuntuServerAccessPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/UnlinkedPagesPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/shell_pages/UtilitiesStatusDemoPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/shell_pages/ViewOptionsPage.tsx` | logical-page | browser-storage | local/session storage, effects |
| `apps/app-shell-app/shell_pages/ViewOptionsPageNew.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/shell_pages/ViewOptionsRedirect.tsx` | logical-page | static-render | router state |
| `apps/app-shell-app/shell_pages/WorkflowBuilderPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/shell_pages/WorkflowLogsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/shell_pages/WorkflowsOverviewPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/app/[locale]/i18n-example/page.tsx` | next-entry | static-render | use client, async server component, force-dynamic |
| `apps/app-shell-app/src/app/auth/callback/page.tsx` | next-entry | backend-data | use client, force-dynamic, fetch(), router state, effects, local state |
| `apps/app-shell-app/src/app/components/controller/App.tsx` | mount | static-render | — |
| `apps/app-shell-app/src/app/components/controller/docs/standalone/app/page.tsx` | next-entry | static-render | force-dynamic |
| `apps/app-shell-app/src/app/confirm-email/page.tsx` | next-entry | backend-data | use client, force-dynamic, fetch(), local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/app/create-account/page.tsx` | next-entry | backend-data | use client, force-dynamic, backend proxy, fetch(), local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/app/dashboards/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch() |
| `apps/app-shell-app/src/app/forgot-password/page.tsx` | next-entry | backend-data | use client, force-dynamic, fetch(), router state, local state |
| `apps/app-shell-app/src/app/launchpad/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), local/session storage, effects, local state |
| `apps/app-shell-app/src/app/login/page.tsx` | next-entry | backend-data | use client, force-dynamic, backend proxy, fetch(), router state, effects, local state |
| `apps/app-shell-app/src/app/onboarding/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), effects |
| `apps/app-shell-app/src/app/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), effects, local state |
| `apps/app-shell-app/src/app/profile/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), local/session storage, effects, local state |
| `apps/app-shell-app/src/app/reset-password/page.tsx` | next-entry | backend-data | use client, force-dynamic, fetch(), router state, effects, local state |
| `apps/app-shell-app/src/app/sign-in/page.tsx` | next-entry | static-render | — |
| `apps/app-shell-app/src/app/team/dns/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch() |
| `apps/app-shell-app/src/app/team/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), effects, local state |
| `apps/app-shell-app/src/app/tools/data-operations/airtable/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), effects, local state |
| `apps/app-shell-app/src/app/tools/design-system/page.tsx` | next-entry | backend-data | async server component, force-dynamic, backend proxy, fetch() |
| `apps/app-shell-app/src/app/tools/driver-license-renewal/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch() |
| `apps/app-shell-app/src/app/tools/front-end/imports/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), effects, local state |
| `apps/app-shell-app/src/app/tools/front-end/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), effects, local state |
| `apps/app-shell-app/src/app/tools/front-end/previews/[id]/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), effects, local state |
| `apps/app-shell-app/src/app/tools/front-end/templates/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), effects, local state |
| `apps/app-shell-app/src/app/tools/media-organizer/page.tsx` | next-entry | backend-data | async server component, force-dynamic, backend proxy, fetch() |
| `apps/app-shell-app/src/app/tools/model-manager/page.tsx` | next-entry | backend-data | async server component, force-dynamic, backend proxy, fetch() |
| `apps/app-shell-app/src/app/tools/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), local/session storage, effects, local state |
| `apps/app-shell-app/src/app/tools/routes/page.tsx` | next-entry | backend-data | async server component, force-dynamic, backend proxy, fetch() |
| `apps/app-shell-app/src/app/tools/tool-workbench/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), local/session storage, effects, local state |
| `apps/app-shell-app/src/app/tools/workflow-builder/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), effects, local state |
| `apps/app-shell-app/src/app/verify-email/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, fetch(), effects |
| `apps/app-shell-app/src/app/workspace/[appId]/page.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, backend proxy, fetch(), effects |
| `apps/app-shell-app/src/app/workspace/[appId]/unavailable/page.tsx` | next-entry | backend-data | async server component, force-dynamic, backend proxy, fetch() |
| `apps/app-shell-app/src/app/workspace/admin/logs/page.tsx` | next-entry | backend-data | async server component, force-dynamic, backend proxy, fetch() |
| `apps/app-shell-app/src/app/workspace/admin/view-as/page.tsx` | next-entry | backend-data | async server component, force-dynamic, backend proxy, fetch() |
| `apps/app-shell-app/src/app/workspace/page.tsx` | next-entry | backend-data | async server component, force-dynamic, backend proxy, fetch() |

## app-shell:sandbox-tools (370 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/app-shell-app/src/app/sandbox/[[...path]]/page.tsx` | next-entry | static-render | use client, force-dynamic, ssr:false |
| `apps/app-shell-app/src/app/sandbox/[[...path]]/SandboxClientRoot.tsx` | mount | static-render | use client, ssr:false |
| `apps/app-shell-app/src/sandbox/src/app/App.tsx` | mount | backend-data | backend proxy, backend client, data hooks, local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/next/ClientRoot.tsx` | mount | backend-data | use client, backend proxy, backend client, data hooks, local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/account-management/BrandManagementPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/account-management/BrandPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/account-management/CompanyManagementPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/account-management/CompanyPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/account-management/LocationManagementPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/account-management/LocationsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/account-management/NicheManagementPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/account-management/NichesPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/account-management/RouteManagementPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/account-management/RoutesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/account/AccountOnboardingPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/activity/ToDoPage.tsx` | logical-page | backend-data | data hooks, local/session storage, local state |
| `apps/app-shell-app/src/sandbox/src/pages/analytics/AnalyticsOverviewPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/analytics/CampaignAnalyticsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/analytics/ContentAnalyticsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/analytics/ROIAnalyticsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/assets/CompaniesAssetsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/assets/DevicesAssetsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/assets/MaterialsAssetsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/assets/RealEstateAssetsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/assets/ToolsAssetsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/assets/VehiclesAssetsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/auth/ForgotPasswordPage.tsx` | logical-page | backend-data | backend proxy, backend client, local state |
| `apps/app-shell-app/src/sandbox/src/pages/auth/LoginPage.tsx` | logical-page | backend-data | fetch(), local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/auth/OAuthCallbackPage.tsx` | logical-page | backend-data | fetch(), local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/auth/ResetPasswordPage.tsx` | logical-page | backend-data | backend proxy, backend client, router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/auth/SignupPage.tsx` | logical-page | backend-data | fetch(), local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/automation/AgenticWorkflowBuilderPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/automation/AutomationsManagerPage.tsx` | logical-page | backend-data | backend proxy, backend client, local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/automation/WorkflowBuilderPage.tsx` | logical-page | browser-storage | local/session storage, router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/automation/WorkflowLogsPage.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/automation/WorkflowsOverviewPage.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/blog/BlogArticlePage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/blog/BlogCategoriesPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/board-management/BoardMeetingsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/board-management/EquityPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/board-management/InvestorUpdatesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/board-management/LiabilitiesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/board-management/ShareholdersPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/booking/ServicePage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/communication/InboxPage.tsx` | logical-page | backend-data | data hooks, local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/AboutPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/AnimatedNotFoundPage.tsx` | logical-page | interactive-state | router state, effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/ApiPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/BackendHomePage.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/BlogPage.tsx` | logical-page | backend-data | backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/BlogPostPage.tsx` | logical-page | backend-data | backend client, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/CareersPage.tsx` | logical-page | backend-data | backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/ChangelogPage.tsx` | logical-page | backend-data | backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/CommunityPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/ContactPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/core/CookiesPage.tsx` | logical-page | browser-storage | local/session storage, effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/DashboardPage.tsx` | logical-page | backend-data | data hooks, effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/DeliveriesPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/DocsPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/FeaturesPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/FrontendHomePage.tsx` | logical-page | interactive-state | router state, effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/GetStartedPage.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/HelpPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/HomePage.tsx` | logical-page | backend-data | data hooks, local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/IntegrationsMarketplacePage.tsx` | logical-page | backend-data | backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/JobApplicationExpectationsPage.tsx` | logical-page | interactive-state | router state, effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/JobDescriptionPage.tsx` | logical-page | backend-data | backend client, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/LandingPage.tsx` | logical-page | static-render | router state |
| `apps/app-shell-app/src/sandbox/src/pages/core/LeadCaravanInteractivePage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/core/LeadCaravanStylePage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/NotFoundPage.tsx` | logical-page | interactive-state | router state, effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/PressPage.tsx` | logical-page | backend-data | backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/PricingPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/PrivacyPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/ProfilePage.tsx` | logical-page | browser-storage | local/session storage, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/RefundsPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/SecurityPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/SitemapPage.tsx` | logical-page | browser-storage | local/session storage, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/core/StatusPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/core/TermsPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/crm/CRMFieldsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/CRMMetricsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/crm/CRMSchemaPage.tsx` | logical-page | browser-storage | local/session storage, router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/matrices/AppointmentMatrixPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/matrices/LeadMatrixPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/matrices/MeetingsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/matrices/ProjectsMatrixPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/records/CompaniesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/records/CompanyInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/records/ContactInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/records/ContactsPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/records/DealInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/records/LocationInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/records/ManagerInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/records/PropertiesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/records/PropertyInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/records/RegionInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/records/RegionsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/crm/records/SalespersonInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/dashboard/BizDashboardPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/dashboard/ClientDashboardPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/dashboard/ClientSuccessDashboardPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/dashboard/CounterSurveillanceDashboardPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/dashboard/DeviceMonitoringPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/dashboard/LiveDataDashboardPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/dashboard/MarketingDashboardPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/dashboard/OffersDashboardPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/dashboard/ProductDashboardPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/dashboard/SalesDashboardPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/dashboard/TeamDashboardPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomDataMap.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomMetricsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomSchemaPage.tsx` | logical-page | static-render | router state |
| `apps/app-shell-app/src/sandbox/src/pages/dataroom/new-file.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/development/CacheBustRedirect.tsx` | logical-page | interactive-state | router state, effects |
| `apps/app-shell-app/src/sandbox/src/pages/development/ExtraPagesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/development/ExtraSectionsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/editor/AdsEditorPage.tsx` | logical-page | browser-storage | local/session storage, local state |
| `apps/app-shell-app/src/sandbox/src/pages/editor/AssetsOverviewPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/editor/CommunicationMatrixEditorPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/editor/KnowledgeBaseEditorPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/editor/LanderEditorPage.tsx` | logical-page | browser-storage | local/session storage, local state |
| `apps/app-shell-app/src/sandbox/src/pages/editor/ListEditorPage.tsx` | logical-page | browser-storage | local/session storage, local state |
| `apps/app-shell-app/src/sandbox/src/pages/editor/LowProfileEditorPage.tsx` | logical-page | browser-storage | local/session storage, local state |
| `apps/app-shell-app/src/sandbox/src/pages/editor/PostEditorPage.tsx` | logical-page | browser-storage | local/session storage, local state |
| `apps/app-shell-app/src/sandbox/src/pages/examples/StatusDropdownExample.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/giantstatbase/GiantStatBaseDataMap.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/giantstatbase/GiantStatBaseMetricsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/giantstatbase/GiantStatBasePage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/giantstatbase/GiantStatBaseSchemaPage.tsx` | logical-page | static-render | router state |
| `apps/app-shell-app/src/sandbox/src/pages/inbox/inbox.mock-data.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxActionsPanel.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxDesktopShell.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxMeetingDialog.tsx` | logical-page | browser-storage | local/session storage, local state |
| `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxMobileShell.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxResearchDialog.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/info/InfoOverviewPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/landers/AffiliatePage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/landers/BrandPartnershipPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/landers/LeadMagnetPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/landers/MarketingAutomationLander.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/landers/WaitlistPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/landers/WaitlistThankYouPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/legal/CompliancePage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/legal/ContractBuilderPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/legal/ContractPreviewPage.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/legal/IntellectualPropertyPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/legal/LitigationPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/logs/CommentLogPage.tsx` | logical-page | browser-storage | local/session storage, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/logs/ConversationLogPage.tsx` | logical-page | backend-data | backend proxy, backend client, local/session storage, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/logs/ExpenseLogPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/logs/IncomeLogPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/logs/PostsLogPage.tsx` | logical-page | browser-storage | local/session storage, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/management/CRMDataMap.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/manager/AdsManagerPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/manager/LanderManagerPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/manager/ListManagerPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/manager/PostManagerPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/AppearancePage.tsx` | logical-page | backend-data | data hooks, local/session storage, effects |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/CampaignsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/ChartsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/CMSPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/CustomTabPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/DesignSystemPage.tsx` | logical-page | browser-storage | local/session storage, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/EmailListsPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/EmailManagerPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/IconsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/LandingPagesPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/LinkManagerPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/MapsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/MarketingAssetsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/MarketingWorkspacePage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/MediaPage.tsx` | logical-page | static-render | router state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/MetricsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/ObjectsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/PaidAdsPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/PromotionsPage.tsx` | logical-page | browser-storage | local/session storage, effects |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/ScoreCardsTab.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/SMSManagerPage.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/SocialPostsPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/SourcesInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/SourcesPage.tsx` | logical-page | backend-data | backend proxy, backend client, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/SwipeFilePage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/UTMManagerPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/WordOfMouth.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/marketing/WritersRoom.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/operations/people/AgentsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/operations/people/TimeLogPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/operations/sales/ConversationsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/operations/sales/DealsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/people/ActivityLogPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/people/AgentAvailabilityPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/people/AgentsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/people/BenefitsPage.tsx` | logical-page | browser-storage | local/session storage, effects |
| `apps/app-shell-app/src/sandbox/src/pages/people/LaborPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/people/MentorPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/people/OffboardingPage.tsx` | logical-page | browser-storage | local/session storage, effects |
| `apps/app-shell-app/src/sandbox/src/pages/people/OnboardingPage.tsx` | logical-page | browser-storage | local/session storage, effects |
| `apps/app-shell-app/src/sandbox/src/pages/people/RecruitingPage.tsx` | logical-page | browser-storage | local/session storage, effects |
| `apps/app-shell-app/src/sandbox/src/pages/people/RolesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/people/TaskMatrixPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/people/TeamManagementPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/product/BizModel.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/product/Offers.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductCatalogPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductCategoriesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductDataMap.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductFieldsPage.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductInventoryPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductLendingPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductManagementPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductMetricsPage.tsx` | logical-page | interactive-state | effects |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductOrdersPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductOverviewPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductPricingPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductReviewsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductSchemaPage.tsx` | logical-page | interactive-state | router state, effects |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductSuppliersPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/ProductSystemDataMap.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/product/records/FactoryInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/records/ProductCatalogInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/records/ProductSKUInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/records/RetailLocationInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/records/ShipmentInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/records/WarehouseInformationPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/product/ReviewManagementPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/project/ProjectManagerDataMap.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/projectmanager/LibraryPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ObjectLibraryPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerDataMap.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerMetricsPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerSchemaPage.tsx` | logical-page | static-render | router state |
| `apps/app-shell-app/src/sandbox/src/pages/projectmanager/Projects.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/projectmanager/SchedulePage.tsx` | logical-page | browser-storage | local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/projectmanager/TaskLogPage.tsx` | logical-page | browser-storage | local/session storage, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/projectmanager/TasksPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/research/ResearchOverviewPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/ColdOutreachPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/CompanyResearchPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/CompetitiveResearchPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/ContactResearchPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/ConversationMatrixPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/CustomerResearchPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/DataPipelinePage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/DealMatrixPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/display-pages/ContactsPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/display-pages/SocialPostsPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/display-pages/SourcesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/FarmPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/HuntPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/ManagementOverviewPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/MapPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/MarketResearchPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/MeetingMatrixPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/PropertyResearchPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/RegionResearchPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/ResearchOverviewPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/RouteMatrixPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/SalesManagementOverviewPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/SalesPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/sales/SalesPipelinePage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/SalesResourcesPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/sales/TagMatrixPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/TeamAccountabilityPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/sales/TeamMatrixPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/settings/Browse.tsx` | logical-page | backend-data | data hooks |
| `apps/app-shell-app/src/sandbox/src/pages/settings/IntegrationsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/settings/PermissionsPage.tsx` | logical-page | browser-storage | local/session storage, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/settings/SettingsPage.tsx` | logical-page | backend-data | data hooks, local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/settings/ViewOptionsPage.tsx` | logical-page | browser-storage | local/session storage, effects |
| `apps/app-shell-app/src/sandbox/src/pages/settings/ViewOptionsPageNew.tsx` | logical-page | backend-data | backend proxy, fetch(), router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/settings/ViewOptionsRedirect.tsx` | logical-page | static-render | router state |
| `apps/app-shell-app/src/sandbox/src/pages/stats/LocationsPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/stats/StatsOverviewPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/store/CartPage.tsx` | logical-page | browser-storage | local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/store/CheckoutPage.tsx` | logical-page | browser-storage | local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/store/CollectionPage.tsx` | logical-page | browser-storage | local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/store/OrderConfirmationPage.tsx` | logical-page | browser-storage | local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/store/ProductPage.tsx` | logical-page | browser-storage | local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/team/DealsPageTeam.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/team/ManagersPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/team/SalesPeoplePage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/AirtableIntegrationManagerPage.tsx` | logical-page | browser-storage | local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/AirtableIntegrationPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/APIDocsPage.tsx` | logical-page | backend-data | backend proxy, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/AppSpeedPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/AutomationRulesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/CICDPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/ContentSchemaExplorerPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/DatabaseManagementPage.tsx` | logical-page | backend-data | fetch(), effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/DatasetsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/DNSHandlerPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/EventsManager.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/FeaturesPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/tech/HooksManagementPage.tsx` | logical-page | backend-data | data hooks, local/session storage, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/IDEPage.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/IntegrationManagerPage.tsx` | logical-page | backend-data | backend proxy, backend client, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/MasterSchemaPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/ModalsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/ModelsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/NodeManager.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentAvailabilityPage.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentCommissionsPage.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentDirectoryPage.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentPerformancePage.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentQualityPage.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsDataMap.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsFieldsPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsMetricsPage.tsx` | logical-page | backend-data | backend proxy, backend client, effects |
| `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsSchemaPage.tsx` | logical-page | static-render | router state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentSchedulesPage.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentTeamsPage.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentTrainingPage.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/PageIndexPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/ResponsiveDemoPage.tsx` | logical-page | backend-data | data hooks, local/session storage, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/ServersPage.tsx` | logical-page | backend-data | fetch(), effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/TechDebtPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/TechWorkspacePage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/tech/TokenManagementPage.tsx` | logical-page | backend-data | data hooks, local/session storage, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tech/UnlinkedPagesPage.tsx` | logical-page | interactive-state | router state, local state |
| `apps/app-shell-app/src/sandbox/src/pages/templates/AdTemplatesPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/templates/ContentTemplatesPage.tsx` | logical-page | browser-storage | local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/templates/LanderTemplatesPage.tsx` | logical-page | browser-storage | local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/templates/ListTemplatesPage.tsx` | logical-page | browser-storage | local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/templates/ProductTemplatesPage.tsx` | logical-page | browser-storage | local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/templates/SocialTemplatesPage.tsx` | logical-page | browser-storage | local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/templates/TemplatesLibraryPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/AirtableCrmSyncPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/AirtableIntakePage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/AIStudioPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/AutoMeetPage.tsx` | logical-page | backend-data | backend client, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/CameraPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/CharactersPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/CreativeBuilderPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/CurrencyCommoditiesDeskPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/DevPage.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/DirectMailPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/EventManagementPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/HiringSignalMonitorPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/LeadScoring.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/MacroRecorderPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/market-radars/CryptoMarketAnalyzerPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/market-radars/CurrencyAndCommoditiesPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/market-radars/HousingMarketAnalyzerPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/MetaHumanStudioPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/MicroAppTemplatePage.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/PrototypeLibraryPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/ResponsiveQaLabPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/ScreenRecordingPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/ShortKeyPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/SocialAccountsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/SpaceManPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/TokenEyesYouPage.tsx` | logical-page | backend-data | fetch(), effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/Tools.tsx` | logical-page | backend-data | data hooks, local/session storage, router state, effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/TriggerLinks.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/UbuntuServerAccessPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/UtilitiesStatusDemoPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/tools/VideoEditorPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/tools/VoiceAssistantPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/tools/WorldBuilderPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/traffic/CollectionPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/traffic/ProductsPage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/app-shell-app/src/sandbox/src/pages/traffic/VSLPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/traffic/WebinarPage.tsx` | logical-page | static-render | — |
| `apps/app-shell-app/src/sandbox/src/pages/workload/WorkloadAgentsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/workload/WorkloadMeetingsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/workload/WorkloadProjectsPage.tsx` | logical-page | interactive-state | local state |
| `apps/app-shell-app/src/sandbox/src/pages/workload/WorkloadTeamPage.tsx` | logical-page | static-render | router state |

## app-shell:workspace-ui (1 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/app-shell-app/platform/workspace-ui/src/pages/tools/Tools.tsx` | logical-page | backend-data | data hooks, local/session storage, router state, effects, local state |

## chat-app (4 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/chat-app/chat_components/page.tsx` | next-entry | backend-data | use client, ssr:false, react-query, effects |
| `apps/chat-app/src/app/[[...path]]/page.next.tsx` | next-entry | backend-data | use client, ssr:false, react-query, effects |
| `apps/chat-app/src/app/App.tsx` | mount | backend-data | react-query, fetch(), data hooks, effects, local state |
| `apps/chat-app/src/app/ChatClientRoot.tsx` | mount | backend-data | use client, react-query, effects |

## creative-app (43 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/creative-app/src/app/[[...path]]/page.next.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, react-query, local/session storage, effects, local state |
| `apps/creative-app/src/app/features/assets/page.tsx` | next-entry | backend-data | react-query, backend client, data hooks, local/session storage, router state, effects, local state |
| `apps/creative-app/src/app/features/creatives/page.tsx` | next-entry | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/creative-app/src/app/features/email-builder/page.tsx` | next-entry | backend-data | react-query, backend proxy, backend client, data hooks, local/session storage, effects, local state |
| `apps/creative-app/src/app/features/landing-page-builder/page.tsx` | next-entry | interactive-state | router state, effects, local state |
| `apps/creative-app/src/app/features/marketing-content/page.tsx` | next-entry | backend-data | react-query, backend proxy, backend client, data hooks, effects, local state |
| `apps/creative-app/src/app/features/marketing-content/pages/affiliates.tsx` | logical-page | backend-data | react-query, backend client, data hooks, local state |
| `apps/creative-app/src/app/features/marketing-content/pages/creators.tsx` | logical-page | backend-data | react-query, backend client, data hooks, local state |
| `apps/creative-app/src/app/features/marketing-content/pages/influencers.tsx` | logical-page | backend-data | react-query, backend client, data hooks, local state |
| `apps/creative-app/src/app/features/marketing-content/pages/seeding.tsx` | logical-page | backend-data | react-query, backend client, data hooks, local state |
| `apps/creative-app/src/app/features/marketing-content/pages/settings.tsx` | logical-page | backend-data | react-query, backend client, data hooks, local state |
| `apps/creative-app/src/app/features/marketing-content/pages/workflows.tsx` | logical-page | backend-data | react-query, backend proxy, backend client, effects, local state |
| `apps/creative-app/src/app/features/projects-directory/page.tsx` | next-entry | backend-data | use client, react-query, backend client |
| `apps/creative-app/src/app/features/reporting/page.tsx` | next-entry | interactive-state | router state, effects, local state |
| `apps/creative-app/src/app/features/roadmap-creative/page.tsx` | next-entry | static-render | — |
| `apps/creative-app/src/app/features/visitor-fingerprint-lab/page.tsx` | next-entry | backend-data | use client, backend proxy, fetch(), local/session storage, local state |
| `apps/creative-app/src/app/pages/AssetsPage.tsx` | logical-page | backend-data | data hooks, router state, effects, local state |
| `apps/creative-app/src/app/pages/AudiencesPage.tsx` | logical-page | backend-data | backend client, router state, local state |
| `apps/creative-app/src/app/pages/BrandThemesPage.tsx` | logical-page | backend-data | backend client, local state |
| `apps/creative-app/src/app/pages/CampaignsPage.tsx` | logical-page | backend-data | react-query, backend client, data hooks, router state, effects, local state |
| `apps/creative-app/src/app/pages/ConversionsPage.tsx` | logical-page | backend-data | react-query, data hooks, local/session storage, effects, local state |
| `apps/creative-app/src/app/pages/CopyLabPage.tsx` | logical-page | backend-data | react-query, backend client, data hooks, local state |
| `apps/creative-app/src/app/pages/CreativesPage.tsx` | logical-page | backend-data | data hooks, router state, effects, local state |
| `apps/creative-app/src/app/pages/CreativeStudioRoutePages.tsx` | logical-page | backend-data | data hooks, local/session storage, effects, local state |
| `apps/creative-app/src/app/pages/DashboardPage.tsx` | logical-page | static-render | router state |
| `apps/creative-app/src/app/pages/DataPage.tsx` | logical-page | backend-data | react-query, data hooks |
| `apps/creative-app/src/app/pages/DecksPage.tsx` | logical-page | backend-data | backend client, local state |
| `apps/creative-app/src/app/pages/GraphicsLabPage.tsx` | logical-page | backend-data | react-query, backend client, data hooks, effects, local state |
| `apps/creative-app/src/app/pages/HeadlineLabPage.tsx` | logical-page | backend-data | react-query, backend client, data hooks, local state |
| `apps/creative-app/src/app/pages/LeadCaravanContentPage.tsx` | logical-page | backend-data | backend proxy, effects, local state |
| `apps/creative-app/src/app/pages/LeadMagnetsPage.tsx` | logical-page | backend-data | backend client, local state |
| `apps/creative-app/src/app/pages/MediaPage.tsx` | logical-page | static-render | router state |
| `apps/creative-app/src/app/pages/MemoryHubPage.tsx` | logical-page | backend-data | react-query, backend proxy, backend client, data hooks, local/session storage, local state |
| `apps/creative-app/src/app/pages/MotionLabPage.tsx` | logical-page | backend-data | backend client, effects, local state |
| `apps/creative-app/src/app/pages/ObjectsPage.tsx` | logical-page | interactive-state | local state |
| `apps/creative-app/src/app/pages/PixelSetupPage.tsx` | logical-page | backend-data | backend proxy, backend client, effects, local state |
| `apps/creative-app/src/app/pages/ReportingPage.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/creative-app/src/app/pages/SwipeFilePage.tsx` | logical-page | backend-data | react-query, backend client, data hooks, effects, local state |
| `apps/creative-app/src/app/pages/TemplatesPage.tsx` | logical-page | interactive-state | local state |
| `apps/creative-app/src/app/pages/WritersRoomPage.tsx` | logical-page | backend-data | backend client, local state |
| `apps/creative-app/src/next/ClientRoot.tsx` | mount | backend-data | use client, react-query, local/session storage, router state, effects, local state |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/app/page.tsx` | next-entry | static-render | use client, force-dynamic |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/App.tsx` | mount | interactive-state | local state |

## crm-app (136 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/crm-app/src/app/[[...path]]/page.next.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, react-query, data hooks, router state, effects, local state |
| `apps/crm-app/src/app/App.tsx` | mount | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/crm-app/src/app/CrmAppShell.tsx` | mount | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/crm-app/src/app/pages/SandboxCrmRouteBridge.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/admin/pages/ai-review.tsx` | logical-page | interactive-state | local state |
| `apps/crm-app/src/features/admin/pages/analytics.tsx` | logical-page | backend-data | react-query, local state |
| `apps/crm-app/src/features/admin/pages/BookingSchedulePage.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/crm-app/src/features/admin/pages/brand-themes.tsx` | logical-page | interactive-state | effects, local state |
| `apps/crm-app/src/features/admin/pages/CustomFieldsPage.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/crm-app/src/features/admin/pages/dashboard.tsx` | logical-page | backend-data | react-query |
| `apps/crm-app/src/features/admin/pages/entity-registry.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/crm-app/src/features/admin/pages/notifications.tsx` | logical-page | backend-data | data hooks |
| `apps/crm-app/src/features/admin/pages/PermissionsPage.tsx` | logical-page | backend-data | react-query, backend proxy, backend client, effects, local state |
| `apps/crm-app/src/features/content/pages/GrowthToolsPage.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/crm-app/src/features/content/pages/ScriptsPage.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/crm-app/src/features/crm-core/pages/ActivityPage.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/crm-app/src/features/crm-core/pages/AppointmentMatrixPage.tsx` | logical-page | backend-data | react-query |
| `apps/crm-app/src/features/crm-core/pages/CampaignsPage.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/crm-app/src/features/crm-core/pages/DeviceDetailPage.tsx` | logical-page | backend-data | data hooks, router state |
| `apps/crm-app/src/features/crm-core/pages/DevicesPage.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/crm-app/src/features/crm-core/pages/PipelinePage.tsx` | logical-page | backend-data | react-query, data hooks, local/session storage, effects, local state |
| `apps/crm-app/src/features/crm-core/pages/SalesLeaderboardPage.tsx` | logical-page | backend-data | react-query, data hooks, effects, local state |
| `apps/crm-app/src/features/crm-core/pages/TasksPage.tsx` | logical-page | backend-data | backend client, data hooks, effects, local state |
| `apps/crm-app/src/features/crm-core/pages/VehicleDetailPage.tsx` | logical-page | backend-data | data hooks, router state |
| `apps/crm-app/src/features/crm-core/pages/VehiclesPage.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/crm-app/src/features/decks/pages/deck-analytics.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/decks/pages/deck-categories.tsx` | logical-page | interactive-state | router state, local state |
| `apps/crm-app/src/features/decks/pages/deck-creation.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/crm-app/src/features/decks/pages/deck-detail.tsx` | logical-page | static-render | router state |
| `apps/crm-app/src/features/decks/pages/decks-list.tsx` | logical-page | interactive-state | effects, local state |
| `apps/crm-app/src/features/decks/pages/media-kits.tsx` | logical-page | interactive-state | local state |
| `apps/crm-app/src/features/decks/pages/pitch-decks.tsx` | logical-page | interactive-state | local state |
| `apps/crm-app/src/features/decks/pages/property-decks.tsx` | logical-page | interactive-state | local state |
| `apps/crm-app/src/features/decks/pages/vsl-templates.tsx` | logical-page | interactive-state | local state |
| `apps/crm-app/src/features/decks/pages/webinar-kits.tsx` | logical-page | interactive-state | local state |
| `apps/crm-app/src/features/documents/pages/bulk-send.tsx` | logical-page | backend-data | react-query, router state, local state |
| `apps/crm-app/src/features/documents/pages/clause-library.tsx` | logical-page | backend-data | react-query, router state, effects, local state |
| `apps/crm-app/src/features/documents/pages/compare.tsx` | logical-page | backend-data | react-query |
| `apps/crm-app/src/features/documents/pages/contacts.tsx` | logical-page | backend-data | react-query, local state |
| `apps/crm-app/src/features/documents/pages/document-detail.tsx` | logical-page | backend-data | react-query, backend proxy, data hooks, router state, local state |
| `apps/crm-app/src/features/documents/pages/document-editor.tsx` | logical-page | backend-data | react-query, data hooks, router state, local state |
| `apps/crm-app/src/features/documents/pages/document-editor/constants.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/documents/pages/document-editor/DetailsStep.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/documents/pages/document-editor/DocumentEditorProgressBar.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/documents/pages/document-editor/RecipientsStep.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/documents/pages/document-editor/StartStep.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/documents/pages/documents.tsx` | logical-page | backend-data | react-query, router state, effects, local state |
| `apps/crm-app/src/features/documents/pages/documents/config.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/documents/pages/obligations.tsx` | logical-page | backend-data | react-query, local state |
| `apps/crm-app/src/features/documents/pages/renewals.tsx` | logical-page | backend-data | react-query |
| `apps/crm-app/src/features/documents/pages/sign.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/crm-app/src/features/documents/pages/templates.tsx` | logical-page | backend-data | react-query, local state |
| `apps/crm-app/src/features/experience-intel/pages/QuestionAnalyticsPage.tsx` | logical-page | backend-data | react-query, backend proxy, backend client, router state, effects, local state |
| `apps/crm-app/src/features/growth/pages/automations/components.tsx` | logical-page | backend-data | react-query, local state |
| `apps/crm-app/src/features/growth/pages/AutomationsPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/crm-app/src/features/growth/pages/AutomationsSolidPage.tsx` | logical-page | backend-data | data hooks, router state, effects, local state |
| `apps/crm-app/src/features/growth/pages/calendar/components.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/crm-app/src/features/growth/pages/CalendarPage.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/crm-app/src/features/growth/pages/ConversationOptimizerPage.tsx` | logical-page | backend-data | react-query, data hooks |
| `apps/crm-app/src/features/growth/pages/EmailAudiencesPage.tsx` | logical-page | backend-data | react-query, backend proxy, backend client, local state |
| `apps/crm-app/src/features/growth/pages/FormsAndSurveysPage.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/crm-app/src/features/growth/pages/ListsPage.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/crm-app/src/features/growth/pages/MeetingsPage.tsx` | logical-page | backend-data | data hooks, local state |
| `apps/crm-app/src/features/growth/pages/PaymentLinksPage.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/crm-app/src/features/growth/pages/SegmentsPage.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/crm-app/src/features/growth/pages/SuppressionPage.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/crm-app/src/features/growth/pages/TagsPage.tsx` | logical-page | backend-data | data hooks, router state, effects, local state |
| `apps/crm-app/src/features/invoicing/pages/InvoiceDetailPage.tsx` | logical-page | backend-data | use client, react-query, backend client, router state, effects, local state |
| `apps/crm-app/src/features/invoicing/pages/InvoicesListPage.tsx` | logical-page | backend-data | use client, react-query, backend client, router state, effects, local state |
| `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-analytics.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-categories.tsx` | logical-page | interactive-state | router state, local state |
| `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-detail.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-editor.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/crm-app/src/features/lead-magnets/pages/lead-magnets.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-checklists.tsx` | logical-page | interactive-state | router state, local state |
| `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-ebooks.tsx` | logical-page | interactive-state | router state, local state |
| `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-templates.tsx` | logical-page | interactive-state | router state, local state |
| `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-toolkits.tsx` | logical-page | interactive-state | router state, local state |
| `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-webinars.tsx` | logical-page | interactive-state | router state, local state |
| `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-whitepapers.tsx` | logical-page | interactive-state | router state, local state |
| `apps/crm-app/src/features/legal/pages/compliance.tsx` | logical-page | interactive-state | local state |
| `apps/crm-app/src/features/legal/pages/contract-builder.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/crm-app/src/features/legal/pages/contract-preview.tsx` | logical-page | interactive-state | router state, effects, local state |
| `apps/crm-app/src/features/legal/pages/contracts.tsx` | logical-page | interactive-state | router state, local state |
| `apps/crm-app/src/features/legal/pages/intellectual-property.tsx` | logical-page | interactive-state | local state |
| `apps/crm-app/src/features/legal/pages/litigation.tsx` | logical-page | interactive-state | local state |
| `apps/crm-app/src/features/manager/pages/analytics.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/manager/pages/dashboard.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/manager/pages/ManagerRouteGate.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/manager/pages/notifications.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/offers/pages/NicheDetailModal.tsx` | logical-page | backend-data | react-query, effects, local state |
| `apps/crm-app/src/features/offers/pages/NicheEstimatorPage.tsx` | logical-page | static-render | router state |
| `apps/crm-app/src/features/offers/pages/NichesPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/crm-app/src/features/offers/pages/OfferDetailPage.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/crm-app/src/features/offers/pages/OffersPage.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/crm-app/src/features/offers/pages/shared.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/ops/pages/DataEnrichmentPage.tsx` | logical-page | backend-data | react-query, data hooks, local state |
| `apps/crm-app/src/features/ops/pages/IntegrationsPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/crm-app/src/features/ops/pages/SettingsPage.tsx` | logical-page | interactive-state | effects |
| `apps/crm-app/src/features/people/pages/CompanyDetailPage.tsx` | logical-page | backend-data | data hooks, local/session storage, router state, effects, local state |
| `apps/crm-app/src/features/people/pages/contact-detail/components.tsx` | logical-page | backend-data | react-query, router state |
| `apps/crm-app/src/features/people/pages/ContactDetailPage.tsx` | logical-page | backend-data | react-query, data hooks, local/session storage, router state, effects, local state |
| `apps/crm-app/src/features/people/pages/detail-workspace/CrmRecordEditModals.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/crm-app/src/features/people/pages/detail-workspace/CrmRecordWorkspacePanel.tsx` | logical-page | backend-data | data hooks, local/session storage, effects, local state |
| `apps/crm-app/src/features/people/pages/list/AccountPlayAutomationControls.tsx` | logical-page | backend-data | react-query, data hooks |
| `apps/crm-app/src/features/people/pages/list/AccountPlayCollaborationPanel.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/crm-app/src/features/people/pages/list/AccountPlayDialog.tsx` | logical-page | backend-data | react-query, data hooks, effects, local state |
| `apps/crm-app/src/features/people/pages/list/AccountsPage.tsx` | logical-page | backend-data | data hooks, local/session storage, effects, local state |
| `apps/crm-app/src/features/people/pages/list/CompaniesPage.tsx` | logical-page | backend-data | react-query, data hooks, local/session storage, router state, effects, local state |
| `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx` | logical-page | backend-data | backend proxy, data hooks, local/session storage, router state, effects, local state |
| `apps/crm-app/src/features/people/pages/list/ContactsPageV2.tsx` | logical-page | backend-data | data hooks, router state |
| `apps/crm-app/src/features/people/pages/list/ContactsSmartViewsPanel.tsx` | logical-page | interactive-state | local state |
| `apps/crm-app/src/features/people/pages/list/CrmSmartViewsPanel.tsx` | logical-page | interactive-state | local state |
| `apps/crm-app/src/features/people/pages/list/PropertiesPage.tsx` | logical-page | backend-data | backend proxy, data hooks, local/session storage, router state, effects, local state |
| `apps/crm-app/src/features/people/pages/list/SmartListFilterBuilder.tsx` | logical-page | static-render | — |
| `apps/crm-app/src/features/people/pages/PropertyDetailPage.tsx` | logical-page | backend-data | data hooks, local/session storage, router state, effects, local state |
| `apps/crm-app/src/features/research/pages/company-research-detail.tsx` | logical-page | static-render | router state |
| `apps/crm-app/src/features/research/pages/company-research.tsx` | logical-page | interactive-state | router state, local state |
| `apps/crm-app/src/features/research/pages/competitor-research.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/crm-app/src/features/research/pages/counter-surveillance.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/crm-app/src/features/research/pages/customer-research.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/crm-app/src/features/research/pages/investor-research.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/crm-app/src/features/research/pages/market-research.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/crm-app/src/features/research/pages/property-research.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/crm-app/src/features/research/pages/research-template.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/crm-app/src/features/research/pages/team-research.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/crm-app/src/features/research/pages/user-research-detail.tsx` | logical-page | static-render | router state |
| `apps/crm-app/src/features/research/pages/user-research.tsx` | logical-page | backend-data | data hooks, router state, local state |
| `apps/crm-app/src/features/sales-records/pages/deal-detail.tsx` | logical-page | backend-data | react-query, data hooks, router state |
| `apps/crm-app/src/features/sales-records/pages/live-sales-records.tsx` | logical-page | backend-data | react-query, data hooks, router state |
| `apps/crm-app/src/features/sales-records/pages/location-detail.tsx` | logical-page | backend-data | data hooks, router state |
| `apps/crm-app/src/features/sales-records/pages/manager-detail.tsx` | logical-page | backend-data | react-query, data hooks, router state |
| `apps/crm-app/src/features/sales-records/pages/region-detail.tsx` | logical-page | backend-data | react-query, data hooks, router state |
| `apps/crm-app/src/features/sales-records/pages/regions.tsx` | logical-page | backend-data | react-query, data hooks, router state |
| `apps/crm-app/src/features/sales-records/pages/salesperson-detail.tsx` | logical-page | backend-data | react-query, data hooks, router state |
| `apps/crm-app/src/next/ClientRoot.tsx` | mount | backend-data | use client, react-query, data hooks, local/session storage, router state, effects, local state |

## customer-success-app (13 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/customer-success-app/src/app/[[...path]]/page.next.tsx` | next-entry | backend-data | use client, force-dynamic, react-query, effects |
| `apps/customer-success-app/src/app/customer_succes_components/App.tsx` | mount | backend-data | data hooks, local/session storage, router state, effects, local state |
| `apps/customer-success-app/src/app/pages/AccountDetailPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/customer-success-app/src/app/pages/AccountsPage.tsx` | logical-page | backend-data | react-query, data hooks, local/session storage, router state, effects, local state |
| `apps/customer-success-app/src/app/pages/EscalationsPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/customer-success-app/src/app/pages/OnboardingPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/customer-success-app/src/app/pages/OverviewPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/customer-success-app/src/app/pages/PortalPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/customer-success-app/src/app/pages/RenewalsPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/customer-success-app/src/app/pages/SandboxSuccessRouteBridge.tsx` | logical-page | static-render | — |
| `apps/customer-success-app/src/app/pages/SandboxToasterCompat.tsx` | logical-page | static-render | — |
| `apps/customer-success-app/src/app/pages/SuccessIndexPage.tsx` | logical-page | browser-storage | local/session storage, router state |
| `apps/customer-success-app/src/next/ClientRoot.tsx` | mount | backend-data | use client, react-query, effects |

## finance-app (26 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/finance-app/src/app/[[...path]]/page.next.tsx` | next-entry | backend-data | use client, force-dynamic, react-query, effects |
| `apps/finance-app/src/app/finance_components/App.tsx` | mount | backend-data | react-query, data hooks, local/session storage, router state, effects, local state |
| `apps/finance-app/src/app/pages/accounting-workspaces.tsx` | logical-page | backend-data | data hooks, router state, effects |
| `apps/finance-app/src/app/pages/approvals.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/finance-app/src/app/pages/bank-accounts.tsx` | logical-page | backend-data | react-query, backend proxy, data hooks, local/session storage, effects, local state |
| `apps/finance-app/src/app/pages/card-management.tsx` | logical-page | backend-data | react-query, backend proxy, effects, local state |
| `apps/finance-app/src/app/pages/cash-flow.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/finance-app/src/app/pages/dashboard.tsx` | logical-page | backend-data | react-query, data hooks, local/session storage, effects, local state |
| `apps/finance-app/src/app/pages/log.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/finance-app/src/app/pages/memory.tsx` | logical-page | browser-storage | local/session storage, effects, local state |
| `apps/finance-app/src/app/pages/merchants.tsx` | logical-page | backend-data | data hooks, router state, effects, local state |
| `apps/finance-app/src/app/pages/personal-taxes.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/finance-app/src/app/pages/planning-and-statements.tsx` | logical-page | backend-data | data hooks, effects |
| `apps/finance-app/src/app/pages/reports.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/finance-app/src/app/pages/sandbox-finance/AccountsPayablePage.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/finance-app/src/app/pages/sandbox-finance/AccountsReceivablePage.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/finance-app/src/app/pages/sandbox-finance/BankAccountManagementPage.tsx` | logical-page | backend-data | backend proxy, data hooks, effects, local state |
| `apps/finance-app/src/app/pages/sandbox-finance/ExpensesPage.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/finance-app/src/app/pages/sandbox-finance/FinanceDashboardPage.tsx` | logical-page | static-render | — |
| `apps/finance-app/src/app/pages/sandbox-finance/IncomePage.tsx` | logical-page | interactive-state | effects, local state |
| `apps/finance-app/src/app/pages/sandbox-finance/InvoiceCustomizerPage.tsx` | logical-page | backend-data | data hooks, router state, effects, local state |
| `apps/finance-app/src/app/pages/sandbox-finance/InvoicesPage.tsx` | logical-page | backend-data | data hooks, router state, effects, local state |
| `apps/finance-app/src/app/pages/sandbox-finance/LedgerPage.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/finance-app/src/app/pages/sandbox-finance/StatementsPage.tsx` | logical-page | backend-data | data hooks, effects |
| `apps/finance-app/src/app/pages/vendors.tsx` | logical-page | backend-data | data hooks, effects, local state |
| `apps/finance-app/src/next/ClientRoot.tsx` | mount | backend-data | use client, react-query, backend proxy, fetch(), data hooks, local/session storage, router state, effects |

## front-end (2 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/front-end/src/app/[...path]/page.next.tsx` | next-entry | static-render | async server component |
| `apps/front-end/src/app/page.next.tsx` | next-entry | static-render | — |

## game-app (3 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/game-app/src/app/[[...path]]/page.next.tsx` | next-entry | backend-data | use client, async server component, force-dynamic, react-query, data hooks, effects, local state |
| `apps/game-app/src/app/App.tsx` | mount | backend-data | use client, react-query, backend client, data hooks, local/session storage, effects, local state |
| `apps/game-app/src/app/ClientRoot.tsx` | mount | backend-data | use client, react-query, backend client, data hooks, local/session storage, effects, local state |

## legal-app (10 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/legal-app/src/app/[[...path]]/page.next.tsx` | next-entry | backend-data | use client, force-dynamic, react-query, effects |
| `apps/legal-app/src/app/App.tsx` | mount | backend-data | react-query, backend proxy, data hooks, router state, effects, local state |
| `apps/legal-app/src/features/legal/pages/compliance.tsx` | logical-page | backend-data | react-query, backend proxy, backend client, data hooks, router state, effects, local state |
| `apps/legal-app/src/features/legal/pages/contract-builder.tsx` | logical-page | backend-data | react-query, backend proxy, backend client, data hooks, router state, effects, local state |
| `apps/legal-app/src/features/legal/pages/contract-preview.tsx` | logical-page | backend-data | react-query, backend proxy, backend client, data hooks, router state, effects, local state |
| `apps/legal-app/src/features/legal/pages/contracts.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/legal-app/src/features/legal/pages/dashboard.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/legal-app/src/features/legal/pages/intellectual-property.tsx` | logical-page | backend-data | react-query, backend proxy, backend client, data hooks, router state, effects, local state |
| `apps/legal-app/src/features/legal/pages/litigation.tsx` | logical-page | backend-data | react-query, backend proxy, backend client, data hooks, router state, effects, local state |
| `apps/legal-app/src/next/ClientRoot.tsx` | mount | backend-data | use client, react-query, effects |

## product-app (22 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/product-app/src/app/[[...path]]/page.next.tsx` | next-entry | backend-data | use client, force-dynamic, react-query, effects |
| `apps/product-app/src/app/App.tsx` | mount | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/product-app/src/app/pages/InventoryMovementsPage.tsx` | logical-page | backend-data | react-query, backend client, data hooks, router state, effects, local state |
| `apps/product-app/src/app/pages/OfferCreationPage.tsx` | logical-page | backend-data | data hooks, router state |
| `apps/product-app/src/app/pages/OfferManagementPage.tsx` | logical-page | backend-data | data hooks, router state |
| `apps/product-app/src/app/pages/OffersPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects |
| `apps/product-app/src/app/pages/PlanningPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/product-app/src/app/pages/ProductDashboardPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects |
| `apps/product-app/src/app/pages/ProductRecordDetailPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects |
| `apps/product-app/src/app/pages/ProductRouteStatusPage.tsx` | logical-page | static-render | — |
| `apps/product-app/src/app/pages/ProductWorkspacePage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects |
| `apps/product-app/src/app/pages/PurchaseOrderDetailPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/product-app/src/app/pages/PurchaseOrdersPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects |
| `apps/product-app/src/app/pages/ReturnsPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects, local state |
| `apps/product-app/src/app/pages/SandboxProductRouteBridge.tsx` | logical-page | static-render | — |
| `apps/product-app/src/app/pages/SeasonalOfferDetailPage.tsx` | logical-page | backend-data | react-query, backend client, router state |
| `apps/product-app/src/app/pages/SeasonalOffersPage.tsx` | logical-page | backend-data | react-query, data hooks, router state, effects |
| `apps/product-app/src/app/pages/TrackingWorkspacePage.tsx` | logical-page | backend-data | data hooks, router state |
| `apps/product-app/src/app/standalone-imports/offer-creation/App.tsx` | mount | static-render | — |
| `apps/product-app/src/app/standalone-imports/offer-management/App.tsx` | mount | interactive-state | local state |
| `apps/product-app/src/app/standalone-imports/tracking-app/App.tsx` | mount | backend-data | react-query |
| `apps/product-app/src/next/ClientRoot.tsx` | mount | backend-data | use client, react-query, router state, effects |

## project-management-app (3 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/project-management-app/src/app/[[...path]]/page.next.tsx` | next-entry | backend-data | use client, force-dynamic, react-query, effects |
| `apps/project-management-app/src/app/project_mangement_components/App.tsx` | mount | backend-data | fetch(), data hooks, local/session storage, router state, effects, local state |
| `apps/project-management-app/src/next/ClientRoot.tsx` | mount | backend-data | use client, react-query, fetch(), effects |

## tech-app (3 pages)

| Page file | Kind | Hydration | Signals |
| --- | --- | --- | --- |
| `apps/tech-app/src/app/[[...path]]/page.next.tsx` | next-entry | backend-data | use client, force-dynamic, react-query, local/session storage, router state, effects, local state |
| `apps/tech-app/src/app/App.tsx` | mount | backend-data | react-query, backend proxy, backend client, local/session storage, router state, effects, local state |
| `apps/tech-app/src/next/ClientRoot.tsx` | mount | backend-data | use client, react-query, backend proxy, backend client, local/session storage, router state, effects, local state |
