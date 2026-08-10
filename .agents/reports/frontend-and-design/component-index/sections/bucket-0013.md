<!-- bucket 0013 -->

#### apps/app-shell-app/src/app (auth routes: reset-password, sign-in, verify-email)

### Loading (reset-password)
- **Path:** `apps/app-shell-app/src/app/reset-password/loading.tsx`
- **Kind:** page-level
- **Purpose:** Suppresses the app-wide startup splash on the reset-password auth route by rendering `null`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### Page (reset-password)
- **Path:** `apps/app-shell-app/src/app/reset-password/page.tsx`
- **Kind:** page-level
- **Purpose:** Force-dynamic route that renders `ResetPasswordPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResetPasswordPage`

### Loading (sign-in)
- **Path:** `apps/app-shell-app/src/app/sign-in/loading.tsx`
- **Kind:** page-level
- **Purpose:** Suppresses the app-wide startup splash for `/sign-in` (mirrors `/login`).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### Page (sign-in)
- **Path:** `apps/app-shell-app/src/app/sign-in/page.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the `default` component and `dynamic` config from `../login/page`, so `/sign-in` renders the same sign-in UI.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../login/page`

### Loading (verify-email)
- **Path:** `apps/app-shell-app/src/app/verify-email/loading.tsx`
- **Kind:** page-level
- **Purpose:** Suppresses the app-wide startup splash on the verify-email route.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### Page (verify-email)
- **Path:** `apps/app-shell-app/src/app/verify-email/page.tsx`
- **Kind:** page-level
- **Purpose:** Async server route that consumes an email-verification `token` via POST to `/backend/auth/verify-email`, redirects to a success/expired status URL, or renders `VerifyEmailResultPage` with the resolved status.
- **Props:** `searchParams?: Promise<{ token?; status?; email?; returnTo? }>`
- **Variants/State:** status = `success | expired | invalid`
- **Uses:** `VerifyEmailResultPage`

#### apps/app-shell-app/src/app/sandbox (merged sandbox/"Tools" SPA mount)

### SandboxClientRoot
- **Path:** `apps/app-shell-app/src/app/sandbox/[[...path]]/SandboxClientRoot.tsx`
- **Kind:** react
- **Purpose:** Client component that dynamically (ssr:false) imports and renders the sandbox app's `ClientRoot`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@sandbox/next/ClientRoot`

### SandboxPage (catch-all)
- **Path:** `apps/app-shell-app/src/app/sandbox/[[...path]]/page.tsx`
- **Kind:** page-level
- **Purpose:** Optional catch-all route so the client-side React Router (basename `/sandbox`) owns every `/sandbox/**` path; force-dynamic to skip static generation.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SandboxClientRoot`

### SandboxError
- **Path:** `apps/app-shell-app/src/app/sandbox/error.tsx`
- **Kind:** react
- **Purpose:** Client error boundary for the `/sandbox` route segment; shows an error message and a "Try again" button calling `reset()`.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** —

### SandboxLayout
- **Path:** `apps/app-shell-app/src/app/sandbox/layout.tsx`
- **Kind:** layout
- **Purpose:** Nested segment layout for the sandbox SPA; imports sandbox global/Tailwind CSS scoped to `/sandbox/**` and wraps children in a `.sandbox-root` div.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `@sandbox/style/index.css`

### Loading (sandbox)
- **Path:** `apps/app-shell-app/src/app/sandbox/loading.tsx`
- **Kind:** react
- **Purpose:** Renders the shared `WorkspaceSubAppLoading` splash configured for the "Tools" workspace while the sandbox lab runtime prepares.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `WorkspaceSubAppLoading` (`@wa-aas/app-shell/components/workspace-subapp-loading`)

#### apps/app-shell-app/src/app/team

### Page (team/dns)
- **Path:** `apps/app-shell-app/src/app/team/dns/page.tsx`
- **Kind:** page-level
- **Purpose:** Auth-gated server route; redirects unauthenticated users to `/login`, otherwise renders `TeamDnsManagementPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `TeamDnsManagementPage`

### Page (team)
- **Path:** `apps/app-shell-app/src/app/team/page.tsx`
- **Kind:** page-level
- **Purpose:** Auth-gated server route that loads session, profile, workspace registry, and operating-mode cookie, then renders `TeamPage` with a large set of initial session/org/workspace props plus the initial tab and setup-guide flag from search params.
- **Props:** `{ searchParams: Promise<{ tab?; onboarding? }> }`
- **Variants/State:** `initialTab`, `showSetupGuide` derived from query params
- **Uses:** `TeamPage`

#### apps/app-shell-app/src/app/tools

### DriverLicenseRenewalPage
- **Path:** `apps/app-shell-app/src/app/tools/driver-license-renewal/page.tsx`
- **Kind:** page-level
- **Purpose:** Auth + onboarding-gated route rendering `DriverLicenseRenewalTool`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `DriverLicenseRenewalTool`

### FrontEndBuilderImportsPage
- **Path:** `apps/app-shell-app/src/app/tools/front-end/imports/page.tsx`
- **Kind:** page-level
- **Purpose:** Auth + onboarding-gated route rendering `FrontEndWorkspaceClient` in `"imports"` view.
- **Props:** `none`
- **Variants/State:** `initialView="imports"`
- **Uses:** `FrontEndWorkspaceClient`

### FrontEndBuilderPage
- **Path:** `apps/app-shell-app/src/app/tools/front-end/page.tsx`
- **Kind:** page-level
- **Purpose:** Auth + onboarding-gated route rendering `FrontEndWorkspaceClient` in `"editor"` view.
- **Props:** `none`
- **Variants/State:** `initialView="editor"`
- **Uses:** `FrontEndWorkspaceClient`

### FrontEndBuilderPreviewDraftPage
- **Path:** `apps/app-shell-app/src/app/tools/front-end/previews/[id]/page.tsx`
- **Kind:** page-level
- **Purpose:** Auth + onboarding-gated route rendering `FrontEndWorkspaceClient` in `"preview"` view for a given draft `id`.
- **Props:** `{ params: Promise<{ id: string }> }`
- **Variants/State:** `initialView="preview"`, `previewId`
- **Uses:** `FrontEndWorkspaceClient`

### FrontEndBuilderTemplatesPage
- **Path:** `apps/app-shell-app/src/app/tools/front-end/templates/page.tsx`
- **Kind:** page-level
- **Purpose:** Auth + onboarding-gated route rendering `FrontEndWorkspaceClient` in `"templates"` view.
- **Props:** `none`
- **Variants/State:** `initialView="templates"`
- **Uses:** `FrontEndWorkspaceClient`

### Page (tools)
- **Path:** `apps/app-shell-app/src/app/tools/page.tsx`
- **Kind:** page-level
- **Purpose:** Auth + onboarding-gated tools landing route; resolves display name, local-lab-data permission, and sandbox base href, then renders `ToolsPage`.
- **Props:** `{ searchParams: Promise<{ view? }> }`
- **Variants/State:** redirects to `/tools` if `view=all`
- **Uses:** `ToolsPage`, `getLabsAppHref`

### WorkflowBuilderPage
- **Path:** `apps/app-shell-app/src/app/tools/workflow-builder/page.tsx`
- **Kind:** page-level
- **Purpose:** Auth + onboarding-gated route that fetches CRM automations from `/backend/crm`, resolves a selected automation from `automationId` query param, and renders `WorkflowBuilderRuntimePage`.
- **Props:** `{ searchParams: Promise<{ automationId? }> }`
- **Variants/State:** handles/exposes `loadingError` if the CRM fetch fails
- **Uses:** `WorkflowBuilderRuntimePage`

#### apps/app-shell-app/src/app/workspace

### Page (workspace/[appId])
- **Path:** `apps/app-shell-app/src/app/workspace/[appId]/page.tsx`
- **Kind:** page-level
- **Purpose:** Large (962-line) admin-aware subapp mount route; validates access via `canAccessProtectedWorkspaceSurface`, builds admin dashboard data, tracks denied-route telemetry, and renders a "workspace unavailable" fallback panel (`renderWorkspaceUnavailable`) or the mounted subapp.
- **Props:** `{ params: Promise<{ appId }>; searchParams?: Promise<{ q?; kind?; severity?; status?; adminAction?; adminStatus?; adminMessage?; deniedPath? }> }`
- **Variants/State:** admin-action/status query-driven banners; denied-route telemetry path
- **Uses:** `ShellRouteAccessDeniedTelemetry`, `buildControlPlane` helpers

### ViewAsAdminPage
- **Path:** `apps/app-shell-app/src/app/workspace/admin/view-as/page.tsx`
- **Kind:** page-level
- **Purpose:** Platform-admin-gated page for impersonating ("viewing as") a role/plan-tier/access-status combo; redirects unauthenticated/onboarding users, and renders an access-denied panel for non-privileged operators.
- **Props:** `{ searchParams?: Promise<{ adminAction?; adminStatus?; adminMessage? }> }`
- **Variants/State:** view-as presets (`VIEW_AS_PRESETS`), role/plan-tier/access-status option sets
- **Uses:** CSS module `view-as-page.module.css`, `getAdminAccessContext`

### WorkspaceLayout
- **Path:** `apps/app-shell-app/src/app/workspace/layout.tsx`
- **Kind:** layout
- **Purpose:** Wraps every `/workspace/**` route (registry page + mounted subapps) with a persistent `ViewAsBanner`.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `ViewAsBanner`

### WorkspaceRegistryPage
- **Path:** `apps/app-shell-app/src/app/workspace/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the workspace/launchpad app registry grid; redirects unauthenticated/onboarding users, computes accessible app count from `getWorkspaceLaunchpadApps`.
- **Props:** `none`
- **Variants/State:** inline gradient/badge style helpers (`shellPageStyle`, `badgeStyle`)
- **Uses:** `getWorkspaceAccessContext`, `getWorkspaceLaunchpadApps`

#### apps/app-shell-app/src/components + src/pages

### Turnstile
- **Path:** `apps/app-shell-app/src/components/turnstile/Turnstile.tsx`
- **Kind:** react
- **Purpose:** Reusable Cloudflare Turnstile bot-protection widget; loads the Turnstile script on mount, renders the widget, and fires callbacks for token/error/expire events.
- **Props:** `{ onToken: (token: string) => void; onError?: () => void; onExpire?: () => void; theme?: "light"|"dark"|"auto"; size?: "normal"|"compact"|"invisible"; className?: string }`
- **Variants/State:** `theme`, `size`; internal widget-id/callback refs
- **Uses:** global `window.turnstile` script API

### App (_app.tsx)
- **Path:** `apps/app-shell-app/src/pages/_app.tsx`
- **Kind:** react
- **Purpose:** Legacy Pages Router custom App shell — renders `<Component {...pageProps} />`.
- **Props:** `AppProps`
- **Variants/State:** —
- **Uses:** —

### Document (_document.tsx)
- **Path:** `apps/app-shell-app/src/pages/_document.tsx`
- **Kind:** react
- **Purpose:** Legacy Pages Router custom Document; wraps `<Html>`/`<Head>`/`<Main>`/`<NextScript>`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### ErrorPage (_error.tsx)
- **Path:** `apps/app-shell-app/src/pages/_error.tsx`
- **Kind:** react
- **Purpose:** Legacy Pages Router error page showing a status code and generic message ("Page not found" for 404, generic otherwise) with a "Go home" link.
- **Props:** `{ statusCode?: number }`
- **Variants/State:** `statusCode` from `getInitialProps`
- **Uses:** —

#### apps/app-shell-app/src/sandbox/sandbox_components (mock-data CRM-style tab components for the sandbox/Tools SPA)

### ActivityTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/ActivityTab.tsx`
- **Kind:** react
- **Purpose:** Renders a paginated/filterable table of 456 generated mock activity-log rows (entity type, action, user, timestamp) with add/edit/delete affordances and a collapsible growth-metrics panel.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage pagination, `detailsOpen` collapsible, `activeFilters`
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters`, ui-kit `Card`/`Badge`/`Button`/`Select`/`Collapsible`

### ChannelsTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/ChannelsTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of 24 generated mock marketing-channel rows (name, type, platform, status, followers) with CRUD affordances.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** pagination, filters
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters`, ui-kit primitives

### CommLogTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/CommLogTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of 234 generated mock communication-log rows (type, contact, subject, date, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** pagination, filters
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters`, ui-kit primitives

### CompaniesTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/CompaniesTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of 56 generated mock company rows (name, industry, size, revenue, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** pagination, filters
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters`, ui-kit primitives

### ContactsTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/ContactsTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of 87 generated mock contact rows (name, email, company, status, phone).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** pagination, filters
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters`, ui-kit primitives

### CreativesTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/CreativesTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of 78 generated mock creative-asset rows (name, type, format, size, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** pagination, filters
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters`, ui-kit primitives

### DocumentsTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/DocumentsTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of 67 generated mock document rows (name, type, size, date, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** pagination, filters
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters`, ui-kit primitives

### ExpenseTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/ExpenseTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of 198 generated mock expense rows (amount, category, date, description, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** pagination, filters
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters`, ui-kit primitives

### ExternalTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/ExternalTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of 89 generated mock external-client rows (name, company, email, account type, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** pagination, filters
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters`, ui-kit primitives

### FilterBar (re-export)
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/FilterBar.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of `FilterBar` and `FilterOption` from `@wa-aas/workspace-ui/FilterBar`.
- **Props:** `none` (re-export)
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/FilterBar`

### GlobalSearch
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/GlobalSearch.tsx`
- **Kind:** react
- **Purpose:** Cmd/Ctrl+K global search dialog across sandbox entities (contacts, companies, documents, etc.); debounces query input, navigates to a result's route via React Router.
- **Props:** `none`
- **Variants/State:** `isOpen`, `searchTerm`/debounced, `results`, `selectedIndex`, responsive via `useBreakpoint`
- **Uses:** `Dialog`, `Input`, `Badge`, `ScrollArea`, `Command` (ui-kit primitives), `useDebounce`, `useKeyPress`, `useClickOutside`, `useBreakpoint` hooks

### AppSidebar
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/AppSidebar.tsx`
- **Kind:** react
- **Purpose:** Very large (6391-line) main navigation sidebar for the sandbox/Tools SPA, built from an extensive set of lucide-react icons covering all entity/nav sections (CRM, finance, creative, chat, projects, etc.).
- **Props:** not fully enumerated (file truncated at read limit due to size)
- **Variants/State:** extensive nav-section expand/collapse state (not fully enumerated)
- **Uses:** `lucide-react` icon set; likely local nav-section components (not fully enumerated)
