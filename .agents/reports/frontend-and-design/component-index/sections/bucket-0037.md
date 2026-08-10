<!-- bucket 0037 -->

#### apps/crm-app/crm_components

### CommandPalette
- **Path:** `apps/crm-app/crm_components/CommandPalette.tsx`
- **Kind:** react
- **Purpose:** CRM-scoped command palette wrapping the shared `WorkspaceCommandPalette` with navigation entries, quick actions (contacts/companies/niches/properties), and sales-setup shortcuts; opens on an external `openRequest` counter bump from the Layout.
- **Props:** `{ openRequest?: number }`
- **Variants/State:** local `open` boolean state.
- **Uses:** `@wa-aas/app-shell` WorkspaceCommandPalette, `crmCommandPaletteNavItems` from `./navigation`, `crmRoutes`.

### CrmAppErrorBoundary
- **Path:** `apps/crm-app/crm_components/CrmAppErrorBoundary.tsx`
- **Kind:** react (class component / error boundary)
- **Purpose:** Top-level React error boundary for the CRM app; reports the caught error and renders a full-screen "CRM failed to render" panel with Reload / Back-to-CRM / Back-to-launchpad actions.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** `state.error`.
- **Uses:** `resolveLaunchpadHref` (ui-kit primitives), `reportFrontendError`, `crmBasePath`.

### CrmCompanyBadges
- **Path:** `apps/crm-app/crm_components/CrmCompanyBadges.tsx`
- **Kind:** react (module of small components + config maps)
- **Purpose:** Status/plan/record-source badge chips for Company records (customer/prospect/churned/partner, plan tiers, crm/hybrid/derived source).
- **Props:** `CrmCompanyStatusBadge: { status }`; `CrmCompanyPlanBadge: { plan: string }`; `CrmCompanyRecordSourceBadge: { source?: CompanyRecordSource }`
- **Variants/State:** — (pure/presentational, driven by config records)
- **Uses:** `crmBadgeTone`, lucide icons.

### CrmContactBadges
- **Path:** `apps/crm-app/crm_components/CrmContactBadges.tsx`
- **Kind:** react (module of small components + config maps)
- **Purpose:** Badge chips for Contact records: subscription status, churn risk, channel (email/sms), tag chip, and record-source badge.
- **Props:** `CrmContactStatusBadge: { status }`; `CrmContactChurnBadge: { risk }`; `CrmContactChannelBadge: { channel }`; `CrmContactTagBadge: { name; color? }`; `CrmContactRecordSourceBadge: { source }`
- **Variants/State:** —
- **Uses:** `crmBadgeTone`, lucide icons.

### CrmDataTable (CrmDataTableCard)
- **Path:** `apps/crm-app/crm_components/CrmDataTable.tsx`
- **Kind:** react
- **Purpose:** Generic responsive data-table card: desktop table + mobile card list, sortable columns, pagination, three density presets (comfortable/compact/condensed).
- **Props:** `{ title; description?; action?; columns: CrmDataTableColumn<T>[]; rows: T[]; getRowKey; onRowClick?; mobilePrimaryColumnKey?; mobileHiddenColumnKeys?; rowClassName?; colGroup?; minWidth?; tableClassName?; emptyState; page?; totalPages?; onPageChange?; summary?; density?: "comfortable"|"compact"|"condensed" }`
- **Variants/State:** density variants drive spacing/typography tokens.
- **Uses:** ui-kit `Table*`, `CrmSectionCard` (CrmPageKit), `PaginationControls`.

### CrmHeader
- **Path:** `apps/crm-app/crm_components/CrmHeader.tsx`
- **Kind:** react
- **Purpose:** Top command-bar header for the CRM workspace: title block, centered search trigger, "New" action, theme toggle, date-range selector, mobile menu trigger, command-palette trigger.
- **Props:** `{ currentPageLabel; activeWorkspace; integrationsEnabled; visibleDataSourceLabel; theme: AppTheme; onThemeToggle; onOpenMobileSidebar; onOpenCommandPalette }`
- **Variants/State:** local `headerDateRange` (Today/7 days/30 days/Quarter).
- **Uses:** `CrmTooltip`, lucide icons, `AppTheme` from app-shell theme.

### CrmLiveDataUnavailableRoute
- **Path:** `apps/crm-app/crm_components/CrmLiveDataUnavailableRoute.tsx`
- **Kind:** react + factory util
- **Purpose:** Route-level placeholder shown when a CRM entity route isn't yet backed by live data; also exports a message builder and a component-factory for wiring into the route table.
- **Props:** `{ routeId: string; status: Exclude<CrmEntityStatus, "live"|"system"> }`
- **Variants/State:** —
- **Uses:** `CrmLoadErrorState`, `crm-entity-registry`, `crmRoutes`.

### CrmLoadErrorState
- **Path:** `apps/crm-app/crm_components/CrmLoadErrorState.tsx`
- **Kind:** react
- **Purpose:** Generic error-state panel with optional Retry and Back actions, wrapping the shared `WorkspaceRouteDataState`.
- **Props:** `{ title?; message: string; onRetry?; retryLabel?; backTo?; backLabel? }`
- **Variants/State:** —
- **Uses:** `WorkspaceRouteDataState` (app-shell), ui-kit `Button`, router `Link`.

### CrmOperationalControlUnavailableRoute
- **Path:** `apps/crm-app/crm_components/CrmOperationalControlUnavailableRoute.tsx`
- **Kind:** util-with-jsx (component factory)
- **Purpose:** Builds a route component telling users a surface is disabled due to an operational-control flag being off, with the reason and env flag name.
- **Props:** `createCrmOperationalControlUnavailableRouteComponent(control: CrmOperationalSurfaceControl)`
- **Variants/State:** —
- **Uses:** `CrmLoadErrorState`, `crmRoutes`.

### CrmPageKit
- **Path:** `apps/crm-app/crm_components/CrmPageKit.tsx`
- **Kind:** react (large shared component kit, ~20 exports)
- **Purpose:** Central CRM page-building kit: page shell/header, status banners/alerts, skeleton loaders (header/stat-strip/toolbar/table/dashboard/list/detail), stat strip, section card, chart frame, filter bar/row, action bar, tab bar, search field, select filter, quick-filter group, empty state.
- **Props:** varies per export (e.g. `CrmPageHeader`, `CrmStatStrip`, `CrmSectionCard`, `CrmTabBar<TValue>`, `CrmSearchField`, `CrmSelectFilter<TValue>`, `CrmEmptyState`, etc.) — see individual function signatures.
- **Variants/State:** `CrmStatTone` (default/brand/info/success/warning/danger), `CrmPageStatus` (live/read-only/hybrid/demo/needs-setup).
- **Uses:** ui-kit `Card*`, `Input`, lucide icons, router `Link`.

### CrmPageLoadingState
- **Path:** `apps/crm-app/crm_components/CrmPageLoadingState.tsx`
- **Kind:** react
- **Purpose:** Wraps the shared `WorkspaceRouteLoadingState` with a large enum of CRM-specific loading "variants" (dashboard, contacts, companies, properties, offers, pipeline, documents, integrations, etc.) mapped to per-route loading copy/config.
- **Props:** `CrmPageLoadingState({ variant: CrmLoadingVariant, ... })`
- **Variants/State:** `CrmLoadingVariant` union (~30 route-specific values).
- **Uses:** `WorkspaceRouteLoadingState`, loading types from `@wa-aas/app-shell`.

### CrmProductionScopeUnavailableRoute
- **Path:** `apps/crm-app/crm_components/CrmProductionScopeUnavailableRoute.tsx`
- **Kind:** util-with-jsx (component factory)
- **Purpose:** Route placeholder/factory for CRM entities excluded from the initial production launch scope.
- **Props:** `createCrmProductionScopeUnavailableRouteComponent(routeId: string)`
- **Variants/State:** —
- **Uses:** `CrmLoadErrorState`, `crm-entity-registry`, `crmRoutes`.

### CrmPropertyBadges
- **Path:** `apps/crm-app/crm_components/CrmPropertyBadges.tsx`
- **Kind:** react (module of small components + config maps)
- **Purpose:** Badge chips for Property records: type (residential/commercial/industrial/mixed-use), status (active/vacant/pending/archived), and record source.
- **Props:** `CrmPropertyTypeBadge: { type }`; `CrmPropertyStatusBadge: { status }`; `CrmPropertyRecordSourceBadge: { source? }`
- **Variants/State:** —
- **Uses:** `crmBadgeTone`, lucide icons.

### CrmReadOnlyNotice
- **Path:** `apps/crm-app/crm_components/CrmReadOnlyNotice.tsx`
- **Kind:** react
- **Purpose:** Thin wrapper rendering a `CrmPageStatusBanner` with `status="read-only"` for pages where writes are unavailable.
- **Props:** `{ message: string; title?: string }`
- **Variants/State:** —
- **Uses:** `CrmPageStatusBanner` (CrmPageKit).

### CrmRechartsTooltip
- **Path:** `apps/crm-app/crm_components/CrmRechartsTooltip.tsx`
- **Kind:** react
- **Purpose:** CRM-styled wrapper around the shared Recharts `ChartTooltip`, applying CRM design tokens for tooltip border/background/typography.
- **Props:** `Omit<ChartTooltipProps, "contentStyle"|"itemStyle"|"labelStyle"> & { contentStyle?; itemStyle?; labelStyle? }`
- **Variants/State:** —
- **Uses:** `ChartTooltip` from ui-kit chart shell_components.

### CrmRecordDetailShell
- **Path:** `apps/crm-app/crm_components/CrmRecordDetailShell.tsx`
- **Kind:** react (generic)
- **Purpose:** Shared detail-page shell for CRM records: breadcrumbs, back button, title/media/badges header, tag/meta rows, action slot, and a tab bar with generic tab type.
- **Props:** `CrmRecordDetailShellProps<TTab extends string> = { breadcrumbs; backLabel; onBack; title; media; badges?; primaryLine?; meta?; tags?; actions?; tabs; activeTab; onTabChange; children }`
- **Variants/State:** generic over `TTab`.
- **Uses:** router `Link`, lucide icons.

### CrmRolloutUnavailableRoute
- **Path:** `apps/crm-app/crm_components/CrmRolloutUnavailableRoute.tsx`
- **Kind:** util-with-jsx (component factory)
- **Purpose:** Route placeholder/factory for CRM entities gated behind rollout stages (internal/cohort), with special-cased copy for public signing.
- **Props:** `createCrmRolloutUnavailableRouteComponent(routeId: string, stage: CrmRolloutStage)`
- **Variants/State:** rollout stage ("internal" vs other cohort).
- **Uses:** `CrmLoadErrorState`, `crm-entity-registry`, `crmRoutes`, `crm-rollout`.

### CrmStartupState
- **Path:** `apps/crm-app/crm_components/CrmStartupState.tsx`
- **Kind:** react (module, multiple exports)
- **Purpose:** CRM workspace startup/loading/error states: `CrmStartupLoadingState` (full-screen loading with stable loading gate), `CrmStartupLoadingPanel` (embedded panel variant), `CrmStartupErrorState` (bootstrap-failure panel).
- **Props:** varies; error state takes an `Error` and retry handler.
- **Variants/State:** `tone` ("danger" etc.), loading-gate phases (slow/stalled hints via `useStableLoadingGate`).
- **Uses:** `WorkspaceLoadingScreen` (app-shell).

### CrmTooltip
- **Path:** `apps/crm-app/crm_components/CrmTooltip.tsx`
- **Kind:** react
- **Purpose:** CRM-scoped tooltip wrapper around ui-kit `Tooltip`/`TooltipContent`, with an onboarding-step data attribute hook.
- **Props:** `{ children; content; side?: "top"|"right"|"bottom"|"left"; sideOffset?; onboardingStep?; className? }`
- **Variants/State:** —
- **Uses:** ui-kit `Tooltip`, `TooltipContent`, `TooltipTrigger`.

### CrmWriteActions
- **Path:** `apps/crm-app/crm_components/CrmWriteActions.tsx`
- **Kind:** react (module of small components)
- **Purpose:** Write-mode badge (`live`/`local-only`/`disabled`), a write-gated action button that disables/tooltips based on write mode, and a write-reason inline notice; re-exports `crmWriteCapabilities` types.
- **Props:** `CrmWriteModeBadge: { mode; className? }`; `CrmWriteActionButton: { mode; reason?; pending?; children; onClick? } & ButtonHTMLAttributes`; `CrmWriteReason: { mode; reason; className? }`
- **Variants/State:** `CrmWriteMode` = live | local-only | disabled.
- **Uses:** ui-kit `Button`, `cn`, `crm-entity-registry` capability types.

### Dashboard
- **Path:** `apps/crm-app/crm_components/Dashboard.tsx`
- **Kind:** react (large page-level component, 1116 lines)
- **Purpose:** CRM home dashboard: stat strip, charts (area/bar via Recharts), companies/contacts/properties/offers summaries, alerts, quick links, using live CRM data hooks.
- **Props:** `none` (reads route search params + data hooks)
- **Variants/State:** driven by `useSearchParams`; multiple `useCompaniesData`/`useContactsData`/`useCrmStatus`/`useOffersData`/`usePropertiesData` hook states.
- **Uses:** ui-kit `Badge`, `Button`, Recharts chart primitives, `crm-core` hooks, lucide icons.

### Layout
- **Path:** `apps/crm-app/crm_components/Layout.tsx`
- **Kind:** react layout
- **Purpose:** Root CRM workspace layout: renders `CrmHeader`, `Sidebar`, `MobileBottomNav`, `Outlet`, department chat panel, hotkey shortcut overlay, and lazily-loaded `CommandPalette`; wires theme sync, navigation analytics, and workspace bootstrap/degraded reporting.
- **Props:** `none`
- **Variants/State:** theme state, mobile sidebar open/close, command-palette openRequest counter.
- **Uses:** `CrmHeader`, `Sidebar`, `MobileBottomNav`, `CommandPalette` (lazy), `DepartmentChatPanel`, `ShortcutHelpOverlay`/`useHotkey` (`@wa-aas/hotkeys`), `crm-core` hooks, `sharedTheme`.

### MobileBottomNav
- **Path:** `apps/crm-app/crm_components/MobileBottomNav.tsx`
- **Kind:** react
- **Purpose:** Mobile bottom tab-bar navigation for CRM: primary workspace icons plus a "More" overflow sheet listing secondary nav items.
- **Props:** `none`
- **Variants/State:** overflow-sheet open state; active-link highlighting via `isNavItemActive`.
- **Uses:** `navigation` module (`crmMobilePrimaryWorkspaces`, `crmMobileMoreSections`, `crmMobileUtilityItems`), `useMobileNavigationOverlay` (app-shell hooks).

### NotFound
- **Path:** `apps/crm-app/crm_components/NotFound.tsx`
- **Kind:** react
- **Purpose:** 404 route page: "Page Not Found" state with a Back-to-Dashboard action.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `WorkspaceRouteDataState`, ui-kit `Button`.

### NotificationCenter
- **Path:** `apps/crm-app/crm_components/NotificationCenter.tsx`
- **Kind:** react
- **Purpose:** Bell-icon dropdown notification center; fetches live notifications, tracks locally read/dismissed state, renders typed notification rows (contact/automation/list/segment/tag/import/webhook/alert) with icons/colors per type.
- **Props:** `none`
- **Variants/State:** `open`, `readNotificationIds`, `dismissedNotificationIds` local state.
- **Uses:** `useLiveNotifications`, `CrmTooltip`, `useMobileNavigationOverlay`, lucide icons.

### PaginationControls
- **Path:** `apps/crm-app/crm_components/PaginationControls.tsx`
- **Kind:** react
- **Purpose:** Windowed pagination control (5-page sliding window with ellipses) built on ui-kit `Pagination` primitives.
- **Props:** `{ page: number; totalPages: number; onPageChange: (page: number) => void }`
- **Variants/State:** computed page-window items incl. leading/trailing ellipsis markers.
- **Uses:** ui-kit `Pagination*`, `Button`, `cn`, lucide icons.

### RouteErrorBoundary
- **Path:** `apps/crm-app/crm_components/RouteErrorBoundary.tsx`
- **Kind:** react (react-router errorElement)
- **Purpose:** Router-level error boundary reading `useRouteError`, reporting it, and rendering an error panel with Back-to-Dashboard/Reload actions.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `WorkspaceRouteDataState`, ui-kit `Button`, `reportFrontendError`.

### Sidebar
- **Path:** `apps/crm-app/crm_components/Sidebar.tsx`
- **Kind:** react
- **Purpose:** Desktop/mobile CRM navigation sidebar: collapsible desktop rail (persisted to localStorage), categorized nav sections with maturity badges, workspace switching, brand/launchpad link, mobile drawer variant.
- **Props:** `{ mobileOpen?: boolean; onMobileClose?: () => void }`
- **Variants/State:** collapsed/expanded (persisted via `crm:sidebar:collapsed`), active nav/workspace highlighting.
- **Uses:** `navigation` module, `CrmTooltip`, `LaunchpadBrand` (ui-kit primitives), `DEVICE_SURFACE_MEDIA_QUERIES`.

### UserMenu
- **Path:** `apps/crm-app/crm_components/UserMenu.tsx`
- **Kind:** react
- **Purpose:** User account dropdown (avatar/initials trigger) with profile, settings, help, dark-mode, and logout actions; supports a collapsed (icon-only) sidebar mode.
- **Props:** `{ collapsed?: boolean }`
- **Variants/State:** `open` menu state; logout mutation pending state.
- **Uses:** `useCrmCurrentUser`, `useBackendMutation`, ui-kit `Spinner`, `useMobileNavigationOverlay`.

#### apps/crm-app/src/app (shell entry points)

### App
- **Path:** `apps/crm-app/src/app/App.tsx`
- **Kind:** react (app root)
- **Purpose:** Root CRM app component: sets up theme sync listeners, error/rejection reporting, an idle-deferred toaster, and branches between the public-signing router and the authenticated `CrmAppShell` wrapped in `CrmCurrentUserProvider`/`CrmAppErrorBoundary`.
- **Props:** `none` (default export)
- **Variants/State:** `showToaster` (idle-deferred), public-signing route detection.
- **Uses:** `CrmAppErrorBoundary`, `CrmStartupLoadingPanel`/`CrmStartupErrorState`, `CrmAppShell`, `CrmCurrentUserProvider`, `MotionConfig` (motion/react), lazy `CrmToaster`.

### CrmAppShell
- **Path:** `apps/crm-app/src/app/CrmAppShell.tsx`
- **Kind:** react (app shell)
- **Purpose:** Wraps the react-router `RouterProvider` (using the app's `router`) inside `CrmDataProvider` for CRM data context.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CrmDataProvider` (`crm-core/hooks`), `router` from `./routes`.

### CrmPage (Next.js catch-all page)
- **Path:** `apps/crm-app/src/app/[[...path]]/page.next.tsx`
- **Kind:** page-level (Next.js route handler component)
- **Purpose:** Next.js server component entry for all CRM routes; redirects to the shell profile URL when the path matches a redirect rule, otherwise renders `ClientRoot` to hand off to the client-side CRM app.
- **Props:** `{ params: Promise<{ path?: string[] }> }`
- **Variants/State:** `dynamic = "force-dynamic"`.
- **Uses:** `ClientRoot` (`../../next/ClientRoot`), `resolveShellProfileRedirectUrl`, `shouldRedirectCrmPathToShellProfile`.

#### apps/crm-app/src/app/crm_components (barrel re-exports — mirror/variant copies)

- **CommandPalette** `apps/crm-app/src/app/crm_components/CommandPalette.tsx` — one-line `export *` re-export of the top-level component _(mirror/variant copy)_
- **CrmAppErrorBoundary** `apps/crm-app/src/app/crm_components/CrmAppErrorBoundary.tsx` — one-line `export *` re-export of the top-level component _(mirror/variant copy)_
- **CrmCompanyBadges** `apps/crm-app/src/app/crm_components/CrmCompanyBadges.tsx` — one-line `export *` re-export of the top-level module _(mirror/variant copy)_
- **CrmContactBadges** `apps/crm-app/src/app/crm_components/CrmContactBadges.tsx` — one-line `export *` re-export of the top-level module _(mirror/variant copy)_
- **CrmDataTable** `apps/crm-app/src/app/crm_components/CrmDataTable.tsx` — one-line `export *` re-export of the top-level component _(mirror/variant copy)_
- **CrmLiveDataUnavailableRoute** `apps/crm-app/src/app/crm_components/CrmLiveDataUnavailableRoute.tsx` — one-line `export *` re-export of the top-level component _(mirror/variant copy)_
- **CrmLoadErrorState** `apps/crm-app/src/app/crm_components/CrmLoadErrorState.tsx` — one-line `export *` re-export of the top-level component _(mirror/variant copy)_
- **CrmOperationalControlUnavailableRoute** `apps/crm-app/src/app/crm_components/CrmOperationalControlUnavailableRoute.tsx` — one-line `export *` re-export of the top-level factory _(mirror/variant copy)_
