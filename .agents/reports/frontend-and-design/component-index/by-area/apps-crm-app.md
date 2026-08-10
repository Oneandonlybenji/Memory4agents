# Component index — `apps/crm-app`

_Original snapshot: 210 source files across 6 bucket(s); 181 catalogued entries._

[← master index](../INDEX.md)

> **Disposition (2026-07-24): retained historical catalogue.** A current ignored-file-aware scan (`rg --files apps/crm-app -g '*.tsx' -g '*.astro'`) finds 218 source files. This snapshot contains 173 unique explicit paths; 169 still exist and 4 no longer do. The descriptions remain useful historical context, but this file is not a current completeness claim or an actionable component backlog. Its recorded generator and assembler are absent; the current app-owned component-directory inventory is [`design_system/checklists/app-components/crm-app-components.md`](../../../../../design_system/checklists/app-components/crm-app-components.md).

---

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

<!-- bucket 0038 -->

#### apps/crm-app/src/app/crm_components (barrel re-exports)

All of the following files are one-line barrel re-exports pointing to the real implementations in `apps/crm-app/src/crm_components/<Name>.tsx` (outside this bucket).

- **CrmPageKit** `apps/crm-app/src/app/crm_components/CrmPageKit.tsx` — re-exports CrmPageKit primitives from crm_components _(barrel re-export)_
- **CrmPageLoadingState** `apps/crm-app/src/app/crm_components/CrmPageLoadingState.tsx` — re-exports the page loading-state component _(barrel re-export)_
- **CrmProductionScopeUnavailableRoute** `apps/crm-app/src/app/crm_components/CrmProductionScopeUnavailableRoute.tsx` — re-exports the production-scope-unavailable route guard _(barrel re-export)_
- **CrmPropertyBadges** `apps/crm-app/src/app/crm_components/CrmPropertyBadges.tsx` — re-exports property badge chips component _(barrel re-export)_
- **CrmReadOnlyNotice** `apps/crm-app/src/app/crm_components/CrmReadOnlyNotice.tsx` — re-exports the read-only notice banner _(barrel re-export)_
- **CrmRechartsTooltip** `apps/crm-app/src/app/crm_components/CrmRechartsTooltip.tsx` — re-exports a Recharts custom tooltip _(barrel re-export)_
- **CrmRecordDetailShell** `apps/crm-app/src/app/crm_components/CrmRecordDetailShell.tsx` — re-exports the record detail page shell _(barrel re-export)_
- **CrmRolloutUnavailableRoute** `apps/crm-app/src/app/crm_components/CrmRolloutUnavailableRoute.tsx` — re-exports the rollout-unavailable route guard _(barrel re-export)_
- **CrmStartupState** `apps/crm-app/src/app/crm_components/CrmStartupState.tsx` — re-exports the app startup/loading state _(barrel re-export)_
- **CrmWriteActions** `apps/crm-app/src/app/crm_components/CrmWriteActions.tsx` — re-exports write-action buttons component _(barrel re-export)_
- **Dashboard** `apps/crm-app/src/app/crm_components/Dashboard.tsx` — re-exports the CRM dashboard shell component _(barrel re-export)_
- **Layout** `apps/crm-app/src/app/crm_components/Layout.tsx` — re-exports the CRM app layout component _(barrel re-export)_
- **MobileBottomNav** `apps/crm-app/src/app/crm_components/MobileBottomNav.tsx` — re-exports the mobile bottom nav bar _(barrel re-export)_
- **NotFound** `apps/crm-app/src/app/crm_components/NotFound.tsx` — re-exports the not-found page component _(barrel re-export)_
- **NotificationCenter** `apps/crm-app/src/app/crm_components/NotificationCenter.tsx` — re-exports the notification center dropdown _(barrel re-export)_
- **PaginationControls** `apps/crm-app/src/app/crm_components/PaginationControls.tsx` — re-exports table pagination controls _(barrel re-export)_
- **RouteErrorBoundary** `apps/crm-app/src/app/crm_components/RouteErrorBoundary.tsx` — re-exports a per-route error boundary _(barrel re-export)_
- **Sidebar** `apps/crm-app/src/app/crm_components/Sidebar.tsx` — re-exports the CRM navigation sidebar _(barrel re-export)_
- **UserMenu** `apps/crm-app/src/app/crm_components/UserMenu.tsx` — re-exports the user account dropdown menu _(barrel re-export)_

### CrmFieldHelpTooltip
- **Path:** `apps/crm-app/src/app/crm_components/CrmTooltip.tsx`
- **Kind:** react
- **Purpose:** Re-exports `CrmTooltip` and adds an inline "?" help affordance for form field labels, using a non-labelable focusable span so it doesn't steal the implicit label association from the field.
- **Props:** `{ label: string; children: ReactNode; className?: string }`
- **Variants/State:** Wraps content in a Radix-based tooltip shown on hover/focus; keyboard-accessible via tabIndex/aria-label.
- **Uses:** `CrmTooltip` (from crm_components), `CircleHelp` icon (lucide-react)

#### apps/crm-app/src/app (Next.js route scaffolding + notifications)

### AppError
- **Path:** `apps/crm-app/src/app/error.next.tsx`
- **Kind:** react
- **Purpose:** Next.js route-level error boundary UI showing a generic failure message and a "Try again" reset button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** none
- **Uses:** —

### GlobalError
- **Path:** `apps/crm-app/src/app/global-error.tsx`
- **Kind:** react
- **Purpose:** Next.js root-level error boundary rendering a full `<html>/<body>` fallback page when the app root fails.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** none
- **Uses:** —

### RootLayout
- **Path:** `apps/crm-app/src/app/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Root Next.js layout for the CRM app; sets page metadata, imports app-shell and CRM CSS, and injects the workspace theme bootstrap script.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** none
- **Uses:** `WorkspaceThemeBootstrapScript` (@wa-aas/app-shell)

### NotFoundPage
- **Path:** `apps/crm-app/src/app/not-found.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js 404 page for the CRM app; shows a warning icon and a "Page Not Found" message referencing environment/production-slice unavailability.
- **Props:** `none`
- **Variants/State:** none
- **Uses:** `AlertTriangle` icon (lucide-react)

### crmToast / CrmToaster
- **Path:** `apps/crm-app/src/app/notifications/crm-toast.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Wraps `sonner` toast APIs with CRM-specific defaults (duration, ids for save/copy dedupe) and exports a themed `CrmToaster` component for mounting the toast viewport.
- **Props:** `CrmToaster` props: `ToasterProps` (sonner); `crmToast` methods take `(message, options)` / `(promise, options)`.
- **Variants/State:** Toast kinds: success, info, warning, error, loading, promise, dismiss, copied, saved, failed.
- **Uses:** `Toaster`, `toast` (sonner)

### SandboxCrmRouteFrame / wrapSandboxCrmRoutePage / lazySandboxCrmRoutePage
- **Path:** `apps/crm-app/src/app/pages/SandboxCrmRouteBridge.tsx`
- **Kind:** react
- **Purpose:** Bridges sandbox-catalog routes into the CRM app by wrapping pages in `SandboxRouteBridge` and resolving sandbox paths to CRM/legal destinations; also provides lazy-loading and page-wrapping helpers for sandbox routes.
- **Props:** `SandboxCrmRouteFrame`: `{ children: ReactNode }`; `wrapSandboxCrmRoutePage(Page)`; `lazySandboxCrmRoutePage(loadPage)`.
- **Variants/State:** none
- **Uses:** `SandboxRouteBridge`, `wrapSandboxRoutePage` (@wa-aas/workspace-ui)

#### apps/crm-app/src/features/admin/pages

### CustomFieldsPage
- **Path:** `apps/crm-app/src/features/admin/pages/CustomFieldsPage.tsx`
- **Kind:** page-level
- **Purpose:** Admin page for managing CRM custom field/property definitions — create, edit, deprecate, filter, and preview custom properties per entity type. Also exports pure helper functions for filtering/cloning definitions and computing change warnings.
- **Props:** `CustomFieldsPage()` takes `none`.
- **Variants/State:** Local state for search/filter, create/edit form, entity-type/status filters; mutations via `useCreateCrmCustomPropertyMutation`, `useUpdateCrmCustomPropertyMutation`, `useDeprecateCrmCustomPropertyMutation`.
- **Uses:** `Button`, `cn` (@wa-aas/ui-kit); `CrmEmptyState`, `CrmFilterBar`, `CrmPageHeader`, `CrmPageShell`, `CrmSearchField`, `CrmSectionCard`, `CrmSelectFilter`, `CrmSkeletonBlock`, `CrmStatStrip` (CrmPageKit); `crmToast`

### PermissionsPage
- **Path:** `apps/crm-app/src/features/admin/pages/PermissionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Admin page for viewing/editing team member roles and organization permissions, gated to the CRM permissions admin/super-admin. Also exports permission-check helpers (`isBenjiCrmPermissionsAdmin`, `isCrmSuperAdminSession`, `canManageCrmPermissions`) and `createRoleDrafts`.
- **Props:** `PermissionsPage()` takes `none`.
- **Variants/State:** Search/filter state, role-draft edit state, save mutation via react-query.
- **Uses:** `Badge`, `Button`, `cn` (@wa-aas/ui-kit); `CrmEmptyState`, `CrmFilterBar`, `CrmPageHeader`, `CrmPageShell`, `CrmPageStatusMeta`, `CrmSearchField`, `CrmSectionCard`, `CrmStatStrip` (CrmPageKit); `useCrmCurrentUser`

### AIReviewPage
- **Path:** `apps/crm-app/src/features/admin/pages/ai-review.tsx`
- **Kind:** page-level
- **Purpose:** Mock "AI Contract Review" page that simulates scanning documents for risk (low/medium/high) and displays a mock results summary with risk badges.
- **Props:** `none`
- **Variants/State:** `reviewing`/`reviewed` local state driving a simulated 2s scan; risk color/icon maps for low/medium/high.
- **Uses:** lucide-react icons; `aiReviewResults` mock data

### CustomBarChart / AnalyticsPage
- **Path:** `apps/crm-app/src/features/admin/pages/analytics.tsx`
- **Kind:** page-level
- **Purpose:** Admin analytics dashboard for document activity, with a hand-rolled `CustomBarChart` (built to avoid Recharts internal duplicate-key warnings) plus stat cards driven by `getCrmDocumentWorkspaceQueryOptions`.
- **Props:** `CustomBarChart`: `{ data: Record<string, string|number>[]; series: {dataKey,color,name}[]; labelKey: string }`; `AnalyticsPage()` takes page title/description props.
- **Variants/State:** Chart tooltip hover state, ResizeObserver-driven responsive sizing.
- **Uses:** react-query, lucide-react icons

### BrandThemesPage
- **Path:** `apps/crm-app/src/features/admin/pages/brand-themes.tsx`
- **Kind:** page-level
- **Purpose:** Large admin surface for managing brand/design themes — color palette editing (hex/rgb/hsl conversions), font pairings, theme preview slides, create/edit/delete/favorite themes.
- **Props:** `none`
- **Variants/State:** Extensive local state: selected theme, edit mode, search/sort, preview slide index; color-conversion helper functions (`hexToRgb`, `rgbToHex`, `hexToHsl`).
- **Uses:** `Modal`, `ConfirmDialog`, `EmptyState` (@wa-aas/ui-kit/primitives); mock brand-theme data; lucide-react icons

### EntityRegistryPage
- **Path:** `apps/crm-app/src/features/admin/pages/entity-registry.tsx`
- **Kind:** page-level
- **Purpose:** Admin page listing CRM entity-registry "upgrade plans" and issues (schema/contract migration tracking), with search/filter over registry summaries.
- **Props:** `none`
- **Variants/State:** Search/filter state over upgrade plans/issues.
- **Uses:** `Badge`, `Button`, `cn` (@wa-aas/ui-kit); `CrmPageHeader`, `CrmPageShell`, `CrmSearchField`, `CrmSectionCard`, `CrmSelectFilter`, `CrmStatStrip` (CrmPageKit); `getCrmRegistryUpgradePlans`/`getCrmRegistryUpgradeSummary`

### DashboardPage
- **Path:** `apps/crm-app/src/features/admin/pages/dashboard.tsx`
- **Kind:** page-level
- **Purpose:** Admin dashboard summarizing document activity — sent/completed/needs-attention counts, completion rate, average time to sign, and renewal alerts.
- **Props:** `{ title?: string; description?: string }` (defaults provided).
- **Variants/State:** Derived stats computed from `getCrmDocumentWorkspaceQueryOptions` query data.
- **Uses:** react-query, `useLiveNotifications`, `getStatusColor`/`getStatusLabel`, lucide-react icons

### NotificationsPage
- **Path:** `apps/crm-app/src/features/admin/pages/notifications.tsx`
- **Kind:** page-level
- **Purpose:** Admin notifications inbox listing live CRM notifications with type-based icons/colors and a filter bar (all/unread/by-type).
- **Props:** `{ title?: string; description?: string }` (defaults provided).
- **Variants/State:** Filter state over notification types; per-type icon/color maps.
- **Uses:** `crmToast`, `useLiveNotifications`, `useCrmStatus`, `CrmEmptyState`/`CrmListPageSkeleton` (CrmPageKit), `CrmLoadErrorState`

#### apps/crm-app/src/features/content/pages

### GrowthToolsPage
- **Path:** `apps/crm-app/src/features/content/pages/GrowthToolsPage.tsx`
- **Kind:** page-level
- **Purpose:** Large CRM content page for managing "growth tools" (popups, inline forms, landing pages, QR codes, embed widgets) — list, create, edit, preview across frontend/backend tool categories.
- **Props:** `none`
- **Variants/State:** Type/category filters, search, create/edit modal state; typeIcons/typeLabels/typeBgColors config maps per tool type.
- **Uses:** `useContactsData` (crm-core hooks), `crmToast`, mock growth-tools data, lucide-react icons

### ScriptsPage
- **Path:** `apps/crm-app/src/features/content/pages/ScriptsPage.tsx`
- **Kind:** page-level
- **Purpose:** Sales-scripts library and practice page — browse scripts by meeting type/difficulty, track practice streaks/skill radar/weekly progress, with charts.
- **Props:** `none`
- **Variants/State:** meetingTypeConfig/difficultyConfig maps; search/filter state; practice-history/streak state.
- **Uses:** Recharts-family chart components (@wa-aas/ui-kit/apps/app-shell-app/shell_components/chart), `CrmRechartsTooltip`, `CrmPageLoadingState`, `crmToast`, `useCrmStatus`/`useOffersData`

#### apps/crm-app/src/features/crm-core

### CrmMessageComposer
- **Path:** `apps/crm-app/src/features/crm-core/components/CrmMessageComposer.tsx`
- **Kind:** react
- **Purpose:** Compact composer for sending a live email or SMS to a CRM contact via `/backend/crm/messages/send`; toggles channel based on available email/phone.
- **Props:** `{ contactRecordKey: string; contactName?: string; email?: string|null; phone?: string|null; onSent?: () => void }`
- **Variants/State:** Channel toggle (email/sms), subject/body drafts, sending state.
- **Uses:** `crmToast`, `sendCrmMessage` (outreach-api), lucide-react icons

### CrmNotesPanel
- **Path:** `apps/crm-app/src/features/crm-core/components/CrmNotesPanel.tsx`
- **Kind:** react
- **Purpose:** Live notes timeline for any CRM entity (contact/company/deal/etc.), backed by the `/backend/crm/notes` API; supports create/pin/delete of notes.
- **Props:** `{ entityType: string; entityRecordKey: string; entityName?: string }`
- **Variants/State:** notes list, loading, draft text; pin/unpin toggling.
- **Uses:** `useCrmOptimisticWrite`, `createCrmNote`/`deleteCrmNote`/`listCrmNotes`/`updateCrmNote` (records-api), lucide-react icons

### CustomFieldsFormSection
- **Path:** `apps/crm-app/src/features/crm-core/components/CustomFieldsFormSection.tsx`
- **Kind:** react
- **Purpose:** Renders a labeled grid of custom-field inputs for a CRM entity form, filtering out deprecated/form-hidden field definitions.
- **Props:** `{ title: string; description: string; definitions: CrmCustomPropertyDefinitionDTO[]; values: Record<string,string>; onChange: (values) => void; inputClassName: string }`
- **Variants/State:** none (controlled via props); returns `null` when no visible definitions.
- **Uses:** `CrmFieldHelpTooltip`, `CustomFieldInput` (local), format/normalize helpers from crm-core/custom-fields

### CrmCore context / provider
- **Path:** `apps/crm-app/src/features/crm-core/context.tsx`
- **Kind:** context/provider
- **Purpose:** Central CRM data context — fetches core CRM data via react-query (`getCrmQueryOptions`) and derives companies, lists, segments, tags, RFM/predictive insights, accounts, calendar bookings, forms/surveys, payment links, campaigns, deals, documents, and unified activity events for consumption across the CRM app.
- **Props:** Provider component wraps `children: ReactNode`; exposes derived CRM data via `useContext`.
- **Variants/State:** Wraps a single react-query result and memoizes many derived collections.
- **Uses:** `getCrmQueryOptions` (./api), numerous `derive*`/`attach*`/`merge*` mapper utilities from crm-core/mappers, surface-mappers, and cross-feature "flow" utils (growth, people)

<!-- bucket 0039 -->

#### apps/crm-app/src/features/crm-core

### CrmCurrentUserProvider / useCrmCurrentUser
- **Path:** `apps/crm-app/src/features/crm-core/current-user.tsx`
- **Kind:** context/provider
- **Purpose:** Provides the CRM-scoped current-user session (workspace current user + offline fallback), backed by react-query and offline-mode gating.
- **Props:** `{ children: ReactNode; loadingFallback?: ReactNode; errorFallback?: (props: { error: string; retry: () => Promise<void> }) => ReactNode }`
- **Variants/State:** offline fallback data, lab seed data mode, loading gate state
- **Uses:** `useWorkspaceCurrentUser`, `useStableLoadingGate`, `getCrmQueryOptions`, `fetchCrmCurrentUser`

### ActivityPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/ActivityPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Lists unified CRM activity events with search/source filters, stats strip, and pagination.
- **Props:** `none` (route page)
- **Variants/State:** search, sourceFilter, pagination
- **Uses:** `CrmDataTableCard`, `CrmPageKit` (EmptyState/FilterBar/PageHeader/StatStrip/etc.), `CrmLoadErrorState`, `usePagination`

### CampaignsPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/CampaignsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Lists CRM campaigns with search/channel filters, record-source badges, and stats.
- **Props:** `none` (route page); local `CampaignRecordSourceBadge({ source })`
- **Variants/State:** search, channelFilter, record-source badge variants (source_derived/source_hybrid)
- **Uses:** `CrmDataTableCard`, `CrmPageKit`, `CrmLoadErrorState`, `usePagination`

### DeviceDetailPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/DeviceDetailPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Detail view for a single CRM device record with tabs (overview/activity/provenance), status/channel badges.
- **Props:** `none` (route param via `useParams`)
- **Variants/State:** tab state (overview/activity/provenance), device status & record-source badge configs
- **Uses:** `CrmPageKit` (DetailPageSkeleton/StatStrip/etc.), `CrmLoadErrorState`, `deriveDeviceRecords`

### DevicesPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/DevicesPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** List of derived CRM device records with search/filters and status badges.
- **Props:** `none` (route page)
- **Variants/State:** search filter, channel labels, status/record-source badge configs, pagination
- **Uses:** `CrmDataTableCard`, `CrmPageKit`, `CrmLoadErrorState`, `usePagination`, `deriveDeviceRecords`

### PipelinePage
- **Path:** `apps/crm-app/src/features/crm-core/pages/PipelinePage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Sales pipeline board/table with drag-and-drop deal-stage transitions, forecast stats, and write-guarded mutations.
- **Props:** `none` (route page)
- **Variants/State:** board vs table view, filters, drag-drop stage transitions (react-dnd), offline write-action guard
- **Uses:** `DndProvider`/`useDrag`/`useDrop`, `ShellWriteActionNotice`, `CrmDataTableCard`, `CrmPageKit`, `useCrmFlowData`, `transitionCrmDealStage`

### SalesLeaderboardPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/SalesLeaderboardPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Ranked sales leaderboard with configurable period/ranking-mode/visibility, manager-access gating, search & pagination.
- **Props:** `none` (route page)
- **Variants/State:** period (week/month/quarter/year/all_time), ranking mode (7 modes), visibility scope, manager access check
- **Uses:** `CrmDataTableCard`, `CrmPageKit`, `useCrmCurrentUser`, `hasCrmManagerAccess`, `getCrmSalesLeaderboardQueryOptions`

### TasksPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/TasksPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** CRM task list with create/update/delete/status-change actions via optimistic writes.
- **Props:** `none` (route page)
- **Variants/State:** status labels (open/in_progress/completed/cancelled), filters, optimistic write state
- **Uses:** `CrmActionBar`, `CrmPageKit`, `CrmLoadErrorState`, `CrmWriteActionButton`, `useCrmOptimisticWrite`, records-api CRUD functions

### VehicleDetailPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/VehicleDetailPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Detail view for a derived CRM vehicle record with tabs (overview/relationships/provenance).
- **Props:** `none` (route param via `useParams`)
- **Variants/State:** tab state, vehicle class labels
- **Uses:** `CrmPageKit`, `CrmLoadErrorState`, `deriveVehicleRecords`, `deriveCrmPropertyRecords`

### VehiclesPage
- **Path:** `apps/crm-app/src/features/crm-core/pages/VehiclesPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** List of derived CRM vehicle records with search/filters and pagination.
- **Props:** `none` (route page)
- **Variants/State:** vehicle class labels, search, pagination
- **Uses:** `CrmDataTableCard`, `CrmPageKit`, `CrmLoadErrorState`, `usePagination`, `deriveVehicleRecords`, `deriveCrmPropertyRecords`

#### apps/crm-app/src/features/decks

### DeckAnalyticsPage
- **Path:** `apps/crm-app/src/features/decks/pages/deck-analytics.tsx`
- **Kind:** react (page-level)
- **Purpose:** Analytics dashboard for decks (views/shares, category pie, weekly trend) from mock deck data.
- **Props:** `none` (route page)
- **Variants/State:** —
- **Uses:** `MiniAreaChart`, `MiniDonut` (`@wa-aas/ui-kit/primitives`), mock-decks data

### DeckCategoriesPage
- **Path:** `apps/crm-app/src/features/decks/pages/deck-categories.tsx`
- **Kind:** react (page-level)
- **Purpose:** Browse/filter deck categories (grid/list view, tag filter, search).
- **Props:** `none` (route page)
- **Variants/State:** grid/list view mode, search, selected tag
- **Uses:** `ImageWithFallback` (`@wa-aas/ui-kit/primitives`), mock-deck-categories data

### DeckCreationPage
- **Path:** `apps/crm-app/src/features/decks/pages/deck-creation.tsx`
- **Kind:** react (page-level)
- **Purpose:** Slide-based deck builder/editor with block types (text/image/table/quote/chart/etc.), hotkeys, and animated transitions.
- **Props:** `none` (route page)
- **Variants/State:** slide/block editing state, drag-reorder, hotkey-driven actions
- **Uses:** `useHotkey`, `motion`/`AnimatePresence` (motion/react)

### DeckDetailPage
- **Path:** `apps/crm-app/src/features/decks/pages/deck-detail.tsx`
- **Kind:** react (page-level)
- **Purpose:** Deck detail/preview page with sharing, analytics, activity log, and status controls.
- **Props:** `none` (route param via `useParams`)
- **Variants/State:** tabs, sharing/lock state, deck status (active/paused/archived)
- **Uses:** `toast`, mock-decks data (activityLog/dailyViews/tabItems)

### DecksListPage
- **Path:** `apps/crm-app/src/features/decks/pages/decks-list.tsx`
- **Kind:** react (page-level)
- **Purpose:** Full decks list/grid with filters, bulk selection, folder/tag management, sorting, and modals for create/delete/share.
- **Props:** `none` (route page)
- **Variants/State:** grid/list view, sort direction, tag/folder filters, selection state
- **Uses:** `Modal`, `ConfirmDialog`, `EmptyState`, `MiniDonut`, `MiniAreaChart` (`@wa-aas/ui-kit/primitives`), `toast`

### MediaKitsPage
- **Path:** `apps/crm-app/src/features/decks/pages/media-kits.tsx`
- **Kind:** react (page-level)
- **Purpose:** Media-kit management (brand assets, social platform links, kit types) with inline custom area chart.
- **Props:** `none` (route page); local `MiniAreaChart({ data, width, height })`
- **Variants/State:** —
- **Uses:** `Modal`, `ConfirmDialog`, `EmptyState` (`@wa-aas/ui-kit/primitives`), mock-media-kits data

### PitchDecksPage
- **Path:** `apps/crm-app/src/features/decks/pages/pitch-decks.tsx`
- **Kind:** react (page-level)
- **Purpose:** Pitch-deck management with data room files, financial models, compliance badges, sort/filter/search.
- **Props:** `none` (route page)
- **Variants/State:** type filter, sort by name/raise/meetings, expanded deck
- **Uses:** `CrmRechartsTooltip`, `Modal`/`ConfirmDialog`/`EmptyState`, recharts `AreaChart`/`BarChart` (`@wa-aas/ui-kit/apps/app-shell-app/shell_components/chart`)

### PropertyDecksPage
- **Path:** `apps/crm-app/src/features/decks/pages/property-decks.tsx`
- **Kind:** react (page-level)
- **Purpose:** Property-deck management (real-estate listings decks) with sort/filter and deck templates.
- **Props:** `none` (route page)
- **Variants/State:** type filter, sort by address/price/views
- **Uses:** `CrmRechartsTooltip`, `Modal`/`ConfirmDialog`/`EmptyState`, recharts components

### VSLTemplatesPage
- **Path:** `apps/crm-app/src/features/decks/pages/vsl-templates.tsx`
- **Kind:** react (page-level)
- **Purpose:** VSL (video sales letter) template library with A/B tests, script blocks, analytics, sort/filter.
- **Props:** `none` (route page)
- **Variants/State:** category filter, sort by name/rating/uses/conversion
- **Uses:** `CrmRechartsTooltip`, `Modal`/`ConfirmDialog`/`EmptyState`, recharts components

### WebinarKitsPage
- **Path:** `apps/crm-app/src/features/decks/pages/webinar-kits.tsx`
- **Kind:** react (page-level)
- **Purpose:** Webinar-kit management (registrations/attendance, engagement tools, mock attendees) with pie/area charts.
- **Props:** `none` (route page)
- **Variants/State:** type filter, sort by name/registrations/attendRate, expanded kit
- **Uses:** `Modal`/`ConfirmDialog`/`EmptyState`, recharts `AreaChart`/`PieChart`

#### apps/crm-app/src/features/documents

### BulkSendPage
- **Path:** `apps/crm-app/src/features/documents/pages/bulk-send.tsx`
- **Kind:** react (page-level)
- **Purpose:** Send a document template to multiple selected/custom contacts in bulk.
- **Props:** `none` (route page)
- **Variants/State:** selected template, selected contacts set, custom recipients list
- **Uses:** `getCrmDocumentWorkspaceQueryOptions`, `toast`

### ClauseLibraryPage
- **Path:** `apps/crm-app/src/features/documents/pages/clause-library.tsx`
- **Kind:** react (page-level)
- **Purpose:** Browse/manage reusable contract clauses by category with search.
- **Props:** `none` (route page)
- **Variants/State:** category filter, search
- **Uses:** `CrmEmptyState`, `CrmLoadErrorState`, `CrmPageLoadingState`, `toast`

### ComparePage
- **Path:** `apps/crm-app/src/features/documents/pages/compare.tsx`
- **Kind:** react (page-level)
- **Purpose:** Document version diff/comparison view (unified vs side-by-side) showing additions/removals.
- **Props:** `none` (route page)
- **Variants/State:** unified vs side comparison mode
- **Uses:** `getCrmDocumentCompareQueryOptions`

### ContactsPage
- **Path:** `apps/crm-app/src/features/documents/pages/contacts.tsx`
- **Kind:** react (page-level)
- **Purpose:** Contacts list scoped to the documents workspace, with search and tag colors.
- **Props:** `none` (route page)
- **Variants/State:** search
- **Uses:** `CrmPageLoadingState`, `CrmLoadErrorState`, `CrmEmptyState`, `tagColors`, `toast`

### DocumentDetail
- **Path:** `apps/crm-app/src/features/documents/pages/document-detail.tsx`
- **Kind:** react (page-level)
- **Purpose:** Full document detail view: status, signing history, activity feed, export, recipient management.
- **Props:** `none` (route param via `useParams`)
- **Variants/State:** tabs/sections, status color/label mapping
- **Uses:** `fetchCrmDocumentExportHtml`, `getCrmDocumentDetailQueryOptions`, `getCrmQueryOptions`, `toast`

### DocumentEditor
- **Path:** `apps/crm-app/src/features/documents/pages/document-editor.tsx`
- **Kind:** react (page-level)
- **Purpose:** Multi-step wizard to create/edit a document (start method, details, recipients, fields, pricing).
- **Props:** `none` (route page)
- **Variants/State:** wizard step state, uploaded file, pricing items, recipients
- **Uses:** `DetailsStep`, `RecipientsStep`, `StartStep`, `DocumentEditorProgressBar` (sibling files), `toast`, `tagColors`

### DetailsStep
- **Path:** `apps/crm-app/src/features/documents/pages/document-editor/DetailsStep.tsx`
- **Kind:** react
- **Purpose:** Wizard step for entering document title, description, folder, tags, language, and expiration.
- **Props:** `{ title; description; selectedFolder; selectedTags; language; expirationDays; onTitleChange; onDescriptionChange; onSelectedFolderChange; ... }` (controlled step form)
- **Variants/State:** —
- **Uses:** `tagColors`, `languages` (constants.tsx)

### DocumentEditorProgressBar
- **Path:** `apps/crm-app/src/features/documents/pages/document-editor/DocumentEditorProgressBar.tsx`
- **Kind:** react
- **Purpose:** Horizontal step-progress indicator for the document editor wizard, clickable to jump steps.
- **Props:** `{ step: WizardStep; stepIndex: number; onStepSelect: (step: WizardStep) => void }`
- **Variants/State:** —
- **Uses:** `wizardSteps` (constants.tsx)

### RecipientsStep
- **Path:** `apps/crm-app/src/features/documents/pages/document-editor/RecipientsStep.tsx`
- **Kind:** react
- **Purpose:** Wizard step to add/order/remove document recipients and set signing order (parallel/sequential).
- **Props:** controlled recipients list + handlers (name/email/order changes)
- **Variants/State:** signing order (parallel/sequential)
- **Uses:** —

### StartStep
- **Path:** `apps/crm-app/src/features/documents/pages/document-editor/StartStep.tsx`
- **Kind:** react
- **Purpose:** Wizard first step to choose how the document is started (template/upload/blank) and set initial title.
- **Props:** `{ startMethod; selectedTemplate; uploadedFileName; title; onStartMethodChange; onSelectTemplate; onUploadedFileNameChange; onTitleChange }`
- **Variants/State:** start method variants
- **Uses:** `startMethods` (constants.tsx)

### document-editor constants
- **Path:** `apps/crm-app/src/features/documents/pages/document-editor/constants.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Shared constants for the document editor wizard: recipient colors, field types, start methods, languages, wizard step definitions.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lucide-react icons

### DocumentsPage
- **Path:** `apps/crm-app/src/features/documents/pages/documents.tsx`
- **Kind:** react (page-level)
- **Purpose:** Main documents list/grid with extensive filters (status/tag/folder), bulk actions, sorting, and pagination.
- **Props:** `none` (route page)
- **Variants/State:** grid/list view, sort key/dir, filters, selection
- **Uses:** `Modal`, `EmptyState` (`@wa-aas/ui-kit/primitives`), `tagColors`, `toast`

### documents/config
- **Path:** `apps/crm-app/src/features/documents/pages/documents/config.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Shared config/helpers for the documents list page: status filters, sort types, quick links, value/progress/expiry/status-color helpers.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lucide-react icons, `Document`/`DocumentStatus` types

### ObligationsPage
- **Path:** `apps/crm-app/src/features/documents/pages/obligations.tsx`
- **Kind:** react (page-level)
- **Purpose:** Lists contract obligations derived from documents, with status badges (pending/in_progress/completed/overdue).
- **Props:** `none` (route page)
- **Variants/State:** status color/icon maps
- **Uses:** `buildAllObligations`, `getCrmDocumentsQueryOptions`, `CrmEmptyState`, `CrmLoadErrorState`, `CrmPageLoadingState`

### RenewalsPage
- **Path:** `apps/crm-app/src/features/documents/pages/renewals.tsx`
- **Kind:** react (page-level)
- **Purpose:** Lists documents/contracts with upcoming/due/overdue renewals.
- **Props:** `none` (route page)
- **Variants/State:** status color map (upcoming/due/overdue)
- **Uses:** `getCrmDocumentWorkspaceQueryOptions`, `CrmEmptyState`, `CrmLoadErrorState`, `CrmPageLoadingState`

### SignPage
- **Path:** `apps/crm-app/src/features/documents/pages/sign.tsx`
- **Kind:** react (page-level)
- **Purpose:** Public/embedded document signing flow with field entry, verification, and completion states.
- **Props:** `none` (route param via `useParams`)
- **Variants/State:** signing verification state, step navigation
- **Uses:** `getCrmDocumentDetailQueryOptions`, `getCrmPublicSigningSessionQueryOptions`, `toast`

### TemplatesPage
- **Path:** `apps/crm-app/src/features/documents/pages/templates.tsx`
- **Kind:** react (page-level)
- **Purpose:** Document template library with grid/list view, favorites, search, and variable/field browsing.
- **Props:** `none` (route page)
- **Variants/State:** grid/list view, starred filter
- **Uses:** —

#### apps/crm-app/src/features/growth

### EmailImportModal
- **Path:** `apps/crm-app/src/features/growth/components/EmailImportModal.tsx`
- **Kind:** react
- **Purpose:** Modal dialog to import email subscribers into an email list (CSV/paste-style import).
- **Props:** `{ lists: EmailList[]; onClose: () => void }`
- **Variants/State:** import form state
- **Uses:** `Button`, `Dialog`, `DialogContent/Description/Footer/Header/Title`, `Label` (`@wa-aas/ui-kit`), `useImportEmailSubscribers`

### PublicFormPreview
- **Path:** `apps/crm-app/src/features/growth/components/PublicFormPreview.tsx`
- **Kind:** react
- **Purpose:** Renders a live, read-only-ish preview of a public niche form inside the CRM app using the shared forms-schema config.
- **Props:** `{ formKey: string; variantKey?: string }`
- **Variants/State:** —
- **Uses:** `FormRenderer` (`@wa-aas/forms-react`), `formConfigs` (`@wa-aas/forms-schema`)

### EmailTemplatePicker
- **Path:** `apps/crm-app/src/features/growth/components/WorkflowBuilder/EmailTemplatePicker.tsx`
- **Kind:** react
- **Purpose:** Dropdown linking a workflow "Send Email" step to a saved composed email message, prefilling subject on selection.
- **Props:** `{ value: string; onSelect: (messageId: string, subject: string) => void }`
- **Variants/State:** —
- **Uses:** `useEmailMessages` (growth/email-audiences-api)

<!-- bucket 0040 -->

#### apps/crm-app/src/features/growth/components/WorkflowBuilder

### SchemaStepConfigFields
- **Path:** `apps/crm-app/src/features/growth/components/WorkflowBuilder/SchemaStepConfigFields.tsx`
- **Kind:** react
- **Purpose:** Renders dynamic form fields for configuring a workflow step based on a JSON schema, with validation feedback.
- **Props:** `SchemaStepConfigFieldsProps { schema; config; onChange }`
- **Variants/State:** —
- **Uses:** `validateSchemaStepConfig`

### SolidWorkflowBuilder
- **Path:** `apps/crm-app/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx`
- **Kind:** react (Solid.js component embedded in a React app)
- **Purpose:** Full Solid.js implementation of the drag-and-drop automation/workflow builder canvas (triggers, steps, palette, templates) — a large (1300+ line) alternative engine to the React WorkflowBuilder.
- **Props:** `SolidWorkflowBuilderProps` (automation, callbacks, template/palette config)
- **Variants/State:** Uses Solid signals/memos/effects for canvas state; supports automation templates and palette sources.
- **Uses:** `automationTemplates`, `PALETTE_SOURCE_OPTIONS`, `STEP_TYPES`, `TRIGGER_TYPES`, solid-js `For`/`Show`

### SolidWorkflowBuilderBridge
- **Path:** `apps/crm-app/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilderBridge.tsx`
- **Kind:** react
- **Purpose:** React wrapper that mounts/unmounts the Solid.js `SolidWorkflowBuilder` inside a React tree (interop bridge).
- **Props:** `SolidWorkflowBuilderBridgeProps`
- **Variants/State:** —
- **Uses:** `SolidWorkflowBuilder`

### WorkflowBuilder
- **Path:** `apps/crm-app/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx`
- **Kind:** react
- **Purpose:** The primary (very large, ~5800 line) React automation/workflow builder: visual canvas for triggers/steps, step config panels, analytics charts, publish/lifecycle flows.
- **Props:** `WorkflowBuilderProps { automation; onSave; onClose }`
- **Variants/State:** Extensive local state for canvas nodes, step editing, validation, chart previews.
- **Uses:** `SchemaStepConfigFields`, `validateSchemaStepConfig`, `EmailTemplatePicker`, `buildPublishReadiness`, `CrmRechartsTooltip`, ui-kit `AreaChart`/`Area`/`ResponsiveContainer`, `useContactsData`, `crm-toast`

### WorkflowLifecyclePanel
- **Path:** `apps/crm-app/src/features/growth/components/WorkflowBuilder/WorkflowLifecyclePanel.tsx`
- **Kind:** react
- **Purpose:** Panel showing/managing an automation's lifecycle state (publish/pause/restore history) with restore action.
- **Props:** `WorkflowLifecyclePanelProps { automationId; onRestored }`
- **Variants/State:** —
- **Uses:** `crm-toast`

### CalendarShared
- **Path:** `apps/crm-app/src/features/growth/components/calendar/CalendarShared.tsx`
- **Kind:** react (util-with-jsx / shared component module)
- **Purpose:** Shared calendar building blocks: booking type/status/provider config maps, a `CalendarDetailPanel` for a selected booking, a `ToggleSwitch`, wizard step/preset constants.
- **Props:** `CalendarDetailPanel({ item: CalendarBooking; onClose })`; `ToggleSwitch({ checked; onChange; label; description? })`
- **Variants/State:** Exports `typeConfig`, `statusConfig`, `calendarProviders`, `WIZARD_STEPS`, `DURATION_PRESETS`, `BUFFER_PRESETS`, `DAYS_OF_WEEK`, `TEAM_MEMBERS`, `TIMEZONES`, `CALENDAR_COLORS`, `REMINDER_INTERVALS`.
- **Uses:** `crm-toast`, `CrmRechartsTooltip`, `crmRoutes`, `useContactsData`

#### apps/crm-app/src/features/growth/pages

### AutomationsPage
- **Path:** `apps/crm-app/src/features/growth/pages/AutomationsPage.tsx`
- **Kind:** page-level
- **Purpose:** CRM Growth automations list/dashboard page — automation cards, trend charts, launches the `WorkflowBuilder` editor.
- **Props:** `none`
- **Variants/State:** Local state for filters, selected automation, editor open/closed.
- **Uses:** `WorkflowBuilder`, `STEP_TYPES`/`TRIGGER_TYPES`, ui-kit chart components, `CrmRechartsTooltip`, `useCrmStatus`/`useGrowthData`, `useCrmAutomationMutations`, `crm-toast`

### AutomationsSolidPage
- **Path:** `apps/crm-app/src/features/growth/pages/AutomationsSolidPage.tsx`
- **Kind:** page-level
- **Purpose:** Alternate automations page that hosts the Solid.js workflow builder via `SolidWorkflowBuilderBridge` (feature-flagged Solid studio route).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SolidWorkflowBuilderBridge`, `useCrmAutomationMutations`, `useCrmStatus`/`useGrowthData`, `crm-toast`

### CalendarPage
- **Path:** `apps/crm-app/src/features/growth/pages/CalendarPage.tsx`
- **Kind:** page-level
- **Purpose:** Large (1600+ line) CRM calendar/scheduling page — bookings list/detail, availability, CRM contact linking, read-only/write-gated actions.
- **Props:** `none`
- **Variants/State:** Owner scope filter, view mode, modal state for booking create/edit.
- **Uses:** `CrmRechartsTooltip`, `CrmReadOnlyNotice`, `CrmWriteActionButton`/`crmWriteCapabilities`, `useCrmOptimisticWrite`, `useCrmCurrentUser`, `attachCalendarCrmFlow`, `useCompaniesData`/`useContactsData`/`useCrmStatus`/`useGrowthData`/`useLocationsData`

### ConversationOptimizerPage
- **Path:** `apps/crm-app/src/features/growth/pages/ConversationOptimizerPage.tsx`
- **Kind:** page-level
- **Purpose:** Growth page for reviewing/optimizing conversation flows/scripts with status metadata display.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CrmPageStatusMeta`, `crmQueryKeys`, `useCrmStatus`

### EmailAudiencesPage
- **Path:** `apps/crm-app/src/features/growth/pages/EmailAudiencesPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists/manages email audiences with an import flow.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CrmDataTableCard`/`CrmDataTableColumn`, `EmailImportModal`

### FormsAndSurveysPage
- **Path:** `apps/crm-app/src/features/growth/pages/FormsAndSurveysPage.tsx`
- **Kind:** page-level
- **Purpose:** Large (1100+ line) page for building/managing forms and surveys, including field-type editing and response charts.
- **Props:** `none`
- **Variants/State:** Field definition editor state, submission analytics.
- **Uses:** `CrmRechartsTooltip`, `useCompaniesData`/`useContactsData`/`useCrmStatus`/`useGrowthData`, `useCrmFormMutations`, `crm-toast`, dedicated `FormsAndSurveysPage.css`

### ListsPage
- **Path:** `apps/crm-app/src/features/growth/pages/ListsPage.tsx`
- **Kind:** page-level
- **Purpose:** CRM contact-lists management page (create/edit/delete lists) with pagination and read-only/write gating.
- **Props:** `none`
- **Variants/State:** Pagination state.
- **Uses:** `CrmDataTableCard`, `CrmLoadErrorState`, `CrmPageLoadingState`, `CrmReadOnlyNotice`, `CrmWriteActionButton`, `useCrmOptimisticWrite`, `usePagination`, `createCrmList`/`deleteCrmList`/`updateCrmList`

### PaymentLinksPage
- **Path:** `apps/crm-app/src/features/growth/pages/PaymentLinksPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages payment links (create/edit/status toggle) with revenue trend chart and CRM flow attachment.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CrmRechartsTooltip`, `useCrmStatus`/`useGrowthData`/`useOffersData`, `buildPaymentLinksRevenueTrend`, `CrmReadOnlyNotice`, `CrmWriteActionButton`, `createCrmPaymentLink`/`deleteCrmPaymentLink`/`updateCrmPaymentLink`/`updateCrmPaymentLinkStatus`, `attachPaymentLinkCrmFlow`

### SegmentsPage
- **Path:** `apps/crm-app/src/features/growth/pages/SegmentsPage.tsx`
- **Kind:** page-level
- **Purpose:** Large (1200+ line) segment builder/list page with rule-group editor, overlap and trend charts.
- **Props:** `none`
- **Variants/State:** Segment rule editor state (rule vs rule-group).
- **Uses:** `CrmReadOnlyNotice`, `CrmWriteActionButton`, `useCrmOptimisticWrite`, `createCrmSegment`/`deleteCrmSegment`/`updateCrmSegment`, `createSegmentOverlaps`/`createSegmentTrend`, `CrmRechartsTooltip`

### SuppressionPage
- **Path:** `apps/crm-app/src/features/growth/pages/SuppressionPage.tsx`
- **Kind:** page-level
- **Purpose:** Large (1100+ line) suppression-list management page (add/remove suppressed contacts) with pagination.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PaginationControls`, `CrmReadOnlyNotice`, `CrmWriteActionButton`, `useCrmOptimisticWrite`, `addCrmSuppressionEntry`/`deleteCrmSuppressionEntry`, `CrmRechartsTooltip`

### TagsPage
- **Path:** `apps/crm-app/src/features/growth/pages/TagsPage.tsx`
- **Kind:** page-level
- **Purpose:** CRM tag management page (create/edit/delete tags) with entity filtering.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `useEntityFilter`, `CrmReadOnlyNotice`, `CrmWriteActionButton`, `useCrmOptimisticWrite`, `createCrmTag`/`deleteCrmTag`/`updateCrmTag`

### automations/components (shared automation widgets)
- **Path:** `apps/crm-app/src/features/growth/pages/automations/components.tsx`
- **Kind:** react (util-with-jsx / shared component module)
- **Purpose:** Bundle of automation-page presentational components: `MiniFlowPreview`, `ConversionFunnel`, `MiniSparkline`, `HealthBadge`, `PerformanceChart`, `ThroughputTimeline`, `StatCardWithTrend`, `HealthSummaryPanel`, `StepTypeDistribution`, `TriggerDistribution`, `AutomationDetail`, `TemplateGallery`, plus `statusConfig`/`triggerIcons`/`triggerLabels` maps.
- **Props:** Each component takes its own props (e.g. `MiniFlowPreview({ steps })`, `ConversionFunnel({ entered, completed })`, `PerformanceChart({ automations })`).
- **Variants/State:** —
- **Uses:** `WorkflowBuilder`, `WorkflowLifecyclePanel`, `CrmRechartsTooltip`, ui-kit chart primitives, `aggregateAutomationThroughput`/`createAutomationTrendData`

### calendar/components (shared calendar widgets)
- **Path:** `apps/crm-app/src/features/growth/pages/calendar/components.tsx`
- **Kind:** react (util-with-jsx / shared component module)
- **Purpose:** Calendar-page support module: `toCalendarMeetingLog` mapper and `CreateCalendarModal` (create/edit booking modal), plus `calendarViewOptions` and related scope/log types.
- **Props:** `CreateCalendarModal({ item; defaultOwnerScope; scopeTargets; onSave; onClose })`
- **Variants/State:** `CalendarScopeFilter`, `CalendarMeetingLogStatus` variants.
- **Uses:** `useContactsData`, `crm-toast`

#### apps/crm-app/src/features/invoicing

### InvoiceEditorModal
- **Path:** `apps/crm-app/src/features/invoicing/components/InvoiceEditorModal.tsx`
- **Kind:** react
- **Purpose:** Modal for creating/editing a customer invoice (line items, totals, status).
- **Props:** `InvoiceEditorModalProps` (invoice data + save/close callbacks)
- **Variants/State:** —
- **Uses:** `@wa-aas/crm-contracts` invoice types

### InvoiceStatusBadge
- **Path:** `apps/crm-app/src/features/invoicing/components/InvoiceStatusBadge.tsx`
- **Kind:** react
- **Purpose:** Small badge rendering a colored label for a `CustomerInvoiceStatus`.
- **Props:** `{ status: CustomerInvoiceStatus }`
- **Variants/State:** One variant per invoice status value.
- **Uses:** `@wa-aas/crm-contracts`

### InvoiceDetailPage
- **Path:** `apps/crm-app/src/features/invoicing/pages/InvoiceDetailPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail view for a single customer invoice — events timeline, edit/status actions.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `InvoiceStatusBadge`, `InvoiceEditorModal`, `CrmDetailPageSkeleton`, `crmRoutes`

### InvoicesListPage
- **Path:** `apps/crm-app/src/features/invoicing/pages/InvoicesListPage.tsx`
- **Kind:** page-level
- **Purpose:** List of customer invoices with status badges and quick edit via modal.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `getInvoiceListQueryOptions`/`formatInvoiceCents`, `InvoiceEditorModal`, `InvoiceStatusBadge`, `CrmTableSkeleton`

#### apps/crm-app/src/features/lead-magnets

### LeadMagnetAnalyticsPage
- **Path:** `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-analytics.tsx`
- **Kind:** page-level
- **Purpose:** Analytics dashboard for lead magnets (weekly trend area chart, category donut).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MiniAreaChart`, `MiniDonut` (ui-kit primitives), mock lead-magnet data

### LeadMagnetCategoriesPage
- **Path:** `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-categories.tsx`
- **Kind:** page-level
- **Purpose:** Browse/manage lead-magnet categories/folders with image cards.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ImageWithFallback` (ui-kit primitives)

### LeadMagnetDetail
- **Path:** `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-detail.tsx`
- **Kind:** page-level
- **Purpose:** Large detail page for a single lead magnet — milestones, A/B tests, leads, daily analytics, source breakdown.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MiniAreaChart`, mock lead-magnet-detail data, `crm-toast`

### LeadMagnetEditorPage
- **Path:** `apps/crm-app/src/features/lead-magnets/pages/lead-magnet-editor.tsx`
- **Kind:** page-level
- **Purpose:** Very large (1270+ line) block-based content editor for building lead magnets (sections, content blocks by type).
- **Props:** `none`
- **Variants/State:** Block type/content editing state.
- **Uses:** `crm-toast`, lead-magnet-editor models

### LeadMagnetsPage
- **Path:** `apps/crm-app/src/features/lead-magnets/pages/lead-magnets.tsx`
- **Kind:** page-level
- **Purpose:** Main lead magnets list/dashboard (status/tag filters, folders, analytics widgets); also exports status color/label helpers.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Modal`/`ConfirmDialog`/`EmptyState`, `MiniDonut`, `MiniAreaChart`, `crm-toast`

#### apps/crm-app/src/features/lead-magnets/pages/subtypes

- **LMChecklistsPage** `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-checklists.tsx` — page-level; manage checklist-template lead magnets with analytics charts. Uses `CrmRechartsTooltip`, ui-kit chart/primitive components, `crm-toast`.
- **LMEbooksPage** `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-ebooks.tsx` — page-level; manage ebook-template lead magnets with analytics charts. Same shared pattern as LMChecklistsPage.
- **LMTemplatesPage** `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-templates.tsx` — page-level; manage template-pack lead magnets with analytics charts. Same shared pattern.
- **LMToolkitsPage** `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-toolkits.tsx` — page-level; manage toolkit-template lead magnets with analytics charts. Same shared pattern.
- **LMWebinarsPage** `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-webinars.tsx` — page-level; manage webinar-template lead magnets with analytics charts. Same shared pattern.
- **LMWhitepapersPage** `apps/crm-app/src/features/lead-magnets/pages/subtypes/lm-whitepapers.tsx` — page-level; manage whitepaper-template lead magnets with analytics charts. Same shared pattern.

(All six subtype pages: `Kind: page-level`, `Props: none`, `Uses: CrmRechartsTooltip, Modal/ConfirmDialog/EmptyState, ui-kit AreaChart/BarChart primitives, crm-toast`, each backed by its own subtype model + mock data module.)

#### apps/crm-app/src/features/legal/pages

### CompliancePage
- **Path:** `apps/crm-app/src/features/legal/pages/compliance.tsx`
- **Kind:** page-level
- **Purpose:** Legal compliance dashboard — tracks compliance items/tasks via tabs, cards, and progress bars.
- **Props:** `none` (default export)
- **Variants/State:** Tab selection state.
- **Uses:** ui-kit `Button`/`Input`/`Card`/`Badge`/`Progress`/`Tabs`

### ContractBuilderPage
- **Path:** `apps/crm-app/src/features/legal/pages/contract-builder.tsx`
- **Kind:** page-level
- **Purpose:** Large (1147-line) contract builder — form fields, clause library, tabbed sections for drafting a legal contract.
- **Props:** `none` (default export)
- **Variants/State:** Draft form state, active tab.
- **Uses:** ui-kit `Card`/`Button`/`Input`/`Label`/`Textarea`/`Badge`/`Tabs`, `crmRoutes`, `crm-toast`

### ContractPreviewPage
- **Path:** `apps/crm-app/src/features/legal/pages/contract-preview.tsx`
- **Kind:** page-level
- **Purpose:** Read/preview view of a generated contract with editable notes and status tabs.
- **Props:** `none` (default export)
- **Variants/State:** —
- **Uses:** ui-kit `Card`/`Button`/`Badge`/`Tabs`/`Textarea`/`Label`, `crmRoutes`, `crm-toast`

### ContractsPage
- **Path:** `apps/crm-app/src/features/legal/pages/contracts.tsx`
- **Kind:** page-level
- **Purpose:** List of legal contracts with status badges, search, and progress indicators.
- **Props:** `none` (default export)
- **Variants/State:** —
- **Uses:** ui-kit `Card`/`Button`/`Input`/`Badge`/`Tabs`/`Progress`, `crmRoutes`

### IntellectualPropertyPage
- **Path:** `apps/crm-app/src/features/legal/pages/intellectual-property.tsx`
- **Kind:** page-level
- **Purpose:** Tracks IP assets (patents/trademarks/etc.) with progress and tabbed views.
- **Props:** `none` (default export)
- **Variants/State:** —
- **Uses:** ui-kit `Button`/`Input`/`Card`/`Badge`/`Progress`/`Tabs`

### LitigationPage
- **Path:** `apps/crm-app/src/features/legal/pages/litigation.tsx`
- **Kind:** page-level
- **Purpose:** Tracks litigation cases with status, progress, and tabbed detail sections.
- **Props:** `none` (default export)
- **Variants/State:** —
- **Uses:** ui-kit `Button`/`Input`/`Card`/`Badge`/`Progress`/`Tabs`

<!-- bucket 0041 -->

#### apps/crm-app/src/features/manager/pages

### ManagerRouteGate
- **Path:** `apps/crm-app/src/features/manager/pages/ManagerRouteGate.tsx`
- **Kind:** react
- **Purpose:** Gates its children behind manager/admin/owner access; renders an "access required" card with a link to the Team page when the current user lacks manager access.
- **Props:** `{ children: ReactNode; surface: string }`
- **Variants/State:** — (reads session via hook)
- **Uses:** `useCrmCurrentUser`, `hasCrmManagerAccess`, lucide icons, react-router `Link`

### ManagerAnalyticsPage
- **Path:** `apps/crm-app/src/features/manager/pages/analytics.tsx`
- **Kind:** page-level
- **Purpose:** Wraps the admin AnalyticsPage with the ManagerRouteGate and manager-specific title/description.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AnalyticsPage` (admin), `ManagerRouteGate`

### ManagerDashboardPage
- **Path:** `apps/crm-app/src/features/manager/pages/dashboard.tsx`
- **Kind:** page-level
- **Purpose:** Wraps the admin DashboardPage with the ManagerRouteGate and manager-specific title/description.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `DashboardPage` (admin), `ManagerRouteGate`

### ManagerNotificationsPage
- **Path:** `apps/crm-app/src/features/manager/pages/notifications.tsx`
- **Kind:** page-level
- **Purpose:** Wraps the admin NotificationsPage with the ManagerRouteGate and manager-specific title/description.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `NotificationsPage` (admin), `ManagerRouteGate`

#### apps/crm-app/src/features/offers/pages

### NicheDetailModal (+ RefList)
- **Path:** `apps/crm-app/src/features/offers/pages/NicheDetailModal.tsx`
- **Kind:** react
- **Purpose:** Modal showing a niche's linked companies/research/offers, with an inline document preview pane (loads/truncates document content) and links to open offers for the niche.
- **Props:** `{ niche: Niche | null; rawNiche: CrmNicheDTO | null; companies: Company[]; research: CrmResearchDTO[]; onClose: () => void; onOpenOffers: (nicheId: string) => void }`
- **Variants/State:** local state for selected document path/content/loading
- **Uses:** `Button` (ui-kit), `Link`, niche/research derive utils, lucide icons

### NicheEstimatorPage
- **Path:** `apps/crm-app/src/features/offers/pages/NicheEstimatorPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists/edits estimator fields grouped by category (estimate/contact/etc.) for niche pricing estimation flags.
- **Props:** `none`
- **Variants/State:** grouped display via `GROUP_LABELS`
- **Uses:** `Button`, `CrmPageHeader/CrmPageShell/CrmSectionCard`, niche-estimator-flags utils

### NichesPage
- **Path:** `apps/crm-app/src/features/offers/pages/NichesPage.tsx`
- **Kind:** page-level
- **Purpose:** List/dashboard view of niches with stats, chart, and a detail modal for drilling into a selected niche.
- **Props:** `none`
- **Variants/State:** search-param driven modal open state
- **Uses:** `CrmPageKit` set, `CrmRechartsTooltip`, `NicheDetailModal`, `shared.tsx` chart helpers, recharts (via ui-kit wrapper)

### OfferDetailPage
- **Path:** `apps/crm-app/src/features/offers/pages/OfferDetailPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail view for a single offer: performance charts, status config, notes, and metadata.
- **Props:** `none`
- **Variants/State:** `statusConfig` per offer status (active/paused/draft); local notes state
- **Uses:** recharts (Area/Bar/Pie via ui-kit chart wrapper), `CrmRechartsTooltip`, `CrmDetailPageSkeleton`, `toast`

### OffersPage
- **Path:** `apps/crm-app/src/features/offers/pages/OffersPage.tsx`
- **Kind:** page-level
- **Purpose:** List/dashboard of offers with filters, stat strip, and charts.
- **Props:** `none`
- **Variants/State:** search-param filters
- **Uses:** `CrmDataTableCard`, `CrmPageKit` set, `shared.tsx` chart/badge helpers, recharts

### SectionHeader / MiniPieChart / chartTooltip / offer helpers
- **Path:** `apps/crm-app/src/features/offers/pages/shared.tsx`
- **Kind:** react + util
- **Purpose:** Shared presentational helpers for offers pages — a section title bar, a small pie chart, a recharts tooltip renderer, and offer status/type badge/color/label maps.
- **Props:** `SectionHeader: { title; actionLabel?; onAction? }`; `MiniPieChart: { data; ... }`
- **Variants/State:** —
- **Uses:** recharts `Cell/Pie/PieChart` (via ui-kit)

#### apps/crm-app/src/features/ops/pages

### DataEnrichmentPage
- **Path:** `apps/crm-app/src/features/ops/pages/DataEnrichmentPage.tsx`
- **Kind:** page-level
- **Purpose:** Large ops dashboard for data-enrichment jobs — search/browse enrichment records, charts of coverage, and per-record detail drill-in.
- **Props:** `none`
- **Variants/State:** react-query mutation/query state for enrichment jobs
- **Uses:** `@tanstack/react-query`, recharts (Bar/CartesianGrid), lucide icons

### DockerInventoryPage
- **Path:** `apps/crm-app/src/features/ops/pages/DockerInventoryPage.tsx`
- **Kind:** page-level
- **Purpose:** Ops view listing Docker container inventory with start/stop/restart/remove actions per container.
- **Props:** `none`
- **Variants/State:** react-query for inventory + mutation for container actions
- **Uses:** `getDockerInventoryQueryOptions`, `runDockerContainerAction`, `toast`

### IntegrationsPage
- **Path:** `apps/crm-app/src/features/ops/pages/IntegrationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Manage third-party integrations and API keys — connect/disconnect, view permission scopes, webhook status, and usage charts.
- **Props:** `none`
- **Variants/State:** react-query state, key visibility toggle
- **Uses:** `CrmPageStatusBanner/Meta`, `CrmRechartsTooltip`, integrations models, `useCrmEventCatalog`/`useCrmWebhookRuntimeStatus`

### SettingsPage
- **Path:** `apps/crm-app/src/features/ops/pages/SettingsPage.tsx`
- **Kind:** page-level
- **Purpose:** Deprecated route stub that redirects to `/profile` on mount.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

#### apps/crm-app/src/features/people/pages

### CompanyDetailPage
- **Path:** `apps/crm-app/src/features/people/pages/CompanyDetailPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail view of a company record — associated contacts, pie chart breakdowns, and edit/write actions.
- **Props:** `none`
- **Variants/State:** local edit state
- **Uses:** `CrmLoadErrorState`, `CrmDetailPageSkeleton`, `CrmReadOnlyNotice`, `CrmWriteActionButton`, recharts Pie

### ContactDetailPage
- **Path:** `apps/crm-app/src/features/people/pages/ContactDetailPage.tsx`
- **Kind:** page-level
- **Purpose:** Very large detail view of a contact — invoices, Twilio call/SMS actions, activity timeline, custom fields, tags, and edit modals.
- **Props:** `none`
- **Variants/State:** many local states (form, modal open, invoice editor)
- **Uses:** `InvoiceStatusBadge`, `InvoiceEditorModal`, `useTwilioOutreachMutations`, `getTwilioPhoneNumbersQueryOptions`

### PropertyDetailPage
- **Path:** `apps/crm-app/src/features/people/pages/PropertyDetailPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail view of a property record with status/pie breakdown and record-detail tab shell.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CrmRecordDetailShell`, `CrmWriteActionButton`, recharts Pie

### contact-detail/components (StatusBadge, ChurnBadge, ChannelBadge, TagBadge, InfoCard, utils)
- **Path:** `apps/crm-app/src/features/people/pages/contact-detail/components.tsx`
- **Kind:** react + util
- **Purpose:** Shared small badge/info-card components and formatting utilities for the contact detail page (status/churn/channel/tag badges, custom-field formatting, clipboard copy).
- **Props:** `StatusBadge: { status }`; `ChurnBadge: { risk }`; `ChannelBadge: { channel }`; `TagBadge: { name; color? }`; `InfoCard: { label; value; icon? }`
- **Variants/State:** color/label config maps per status/churn/channel
- **Uses:** lucide icons, Twilio api, `toast`

### ContactRecordEditModal / CompanyRecordEditModal / PropertyRecordEditModal
- **Path:** `apps/crm-app/src/features/people/pages/detail-workspace/CrmRecordEditModals.tsx`
- **Kind:** react
- **Purpose:** Three modal forms for editing a contact/company/property record including custom-property fields.
- **Props:** each takes the record plus write-request/save/close handlers (exact shape from `CrmContactWriteRequest`/`CrmCompanyWriteRequest`/`CrmPropertyWriteRequest`)
- **Variants/State:** local form drafts, custom-field draft merging
- **Uses:** `CrmFieldHelpTooltip`, `CustomFieldsFormSection`, `useCrmCustomProperties`, `Button`

### CrmRecordWorkspacePanel
- **Path:** `apps/crm-app/src/features/people/pages/detail-workspace/CrmRecordWorkspacePanel.tsx`
- **Kind:** react
- **Purpose:** Panel for adding/viewing notes, tasks, and activity items ("workspace") on a record detail page.
- **Props:** includes record id/type and workspace items (see `RecordWorkspaceItem`/`RecordWorkspaceType`)
- **Variants/State:** local list of workspace items, note/task/activity type toggle
- **Uses:** `Button`, `toast`, lucide icons

#### apps/crm-app/src/features/people/pages/list

### AccountsPage
- **Path:** `apps/crm-app/src/features/people/pages/list/AccountsPage.tsx`
- **Kind:** page-level
- **Purpose:** List/dashboard of billing accounts with charts (bar/pie/area), stats, and CRUD/write actions.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CrmDataTableCard`, `CrmActionBar/CrmChartFrame/CrmEmptyState/CrmFilterBar`, `CrmWriteActionButton`, `toast`

### CompaniesPage
- **Path:** `apps/crm-app/src/features/people/pages/list/CompaniesPage.tsx`
- **Kind:** page-level
- **Purpose:** List view of companies with column config, search, and edit/create flows.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lucide icons, likely `CrmDataTableCard`

### ContactsPage
- **Path:** `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx`
- **Kind:** page-level
- **Purpose:** List view of contacts (legacy/v1) with search, columns, and edit/create flows.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** likely `CrmDataTableCard`, lucide icons

### ContactsPageV2
- **Path:** `apps/crm-app/src/features/people/pages/list/ContactsPageV2.tsx`
- **Kind:** page-level
- **Purpose:** Newer contacts list page with saved views, pagination, custom properties, and chat quick-links.
- **Props:** `none`
- **Variants/State:** saved-view selection, pagination
- **Uses:** `useCrmSavedViews`/`useCreateCrmSavedViewMutation`, `usePagination`, `useCrmCustomProperties`, chat-routes helpers

### PropertiesPage
- **Path:** `apps/crm-app/src/features/people/pages/list/PropertiesPage.tsx`
- **Kind:** page-level
- **Purpose:** List view of properties with search/filter and create/edit flows.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lucide icons

### createCondition / SmartListFilterBuilder
- **Path:** `apps/crm-app/src/features/people/pages/list/SmartListFilterBuilder.tsx`
- **Kind:** react + util
- **Purpose:** UI for building smart-list filter conditions (field/operator/value pickers) plus a `createCondition` factory helper.
- **Props:** `SmartListFilterBuilder` takes `filters`/`onChange`-style props built from `SmartListFilters`/`SmartListCondition` types
- **Variants/State:** per-condition operator/value editors
- **Uses:** `Button`, smart-list-filters descriptor/operator utilities

#### apps/crm-app/src/features/research/pages

### CompanyResearchDetail
- **Path:** `apps/crm-app/src/features/research/pages/company-research-detail.tsx`
- **Kind:** page-level
- **Purpose:** Detail page for an M&A-style company research target (due diligence status, deal terms, timeline).
- **Props:** `none`
- **Variants/State:** local tab/section state
- **Uses:** `toast`, lucide icons, `CompanyTarget`/`DDStatus` types

### CompanyResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/company-research.tsx`
- **Kind:** page-level
- **Purpose:** List/browse page for company research targets with filters and export.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ConfirmDialog`, `EmptyState` (ui-kit primitives)

### CompetitorResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/competitor-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "competitor research" collection, with its own tag color map.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`, `CrmLoadErrorState`, `CrmPageLoadingState`

### CounterSurveillancePage
- **Path:** `apps/crm-app/src/features/research/pages/counter-surveillance.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "counter-surveillance" research collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

### CustomerResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/customer-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "customer research" collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

### InvestorResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/investor-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "investor research" collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

### MarketResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/market-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "market research" collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

### PropertyResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/property-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "property research" collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

### ResearchPageTemplate
- **Path:** `apps/crm-app/src/features/research/pages/research-template.tsx`
- **Kind:** react
- **Purpose:** Generic, config-driven list/grid page template shared by all research sub-types (search, sort, tag filters, mini charts, CRUD via modal/confirm dialog).
- **Props:** `{ config: ResearchPageConfig }`
- **Variants/State:** grid/list layout toggle, sort direction, search/filter state
- **Uses:** `Modal`, `ConfirmDialog`, `EmptyState`, `MiniDonut`, `MiniAreaChart` (ui-kit primitives), `toast`

### TeamResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/team-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "team research" collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

### UserResearchDetail
- **Path:** `apps/crm-app/src/features/research/pages/user-research-detail.tsx`
- **Kind:** page-level
- **Purpose:** Detail page for a single user-research entry (persona insights) backed by mock data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** mock-user-research data, `crmRoutes`

### UserResearchPage
- **Path:** `apps/crm-app/src/features/research/pages/user-research.tsx`
- **Kind:** page-level
- **Purpose:** Thin config wrapper rendering `ResearchPageTemplate` for the "user research" collection.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ResearchPageTemplate`, `useResearchCollection`

#### apps/crm-app/src/features/sales-outreach

### SalesColdOutreachPage
- **Path:** `apps/crm-app/src/features/sales-outreach/SalesColdOutreachPage.tsx`
- **Kind:** page-level
- **Purpose:** Cold-outreach campaign management page — sending config, AI-assist controls, compliance checks.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Button`, `CrmPageHeader` family, lucide icons

### SendingDomainsPage
- **Path:** `apps/crm-app/src/features/sales-outreach/SendingDomainsPage.tsx`
- **Kind:** page-level
- **Purpose:** Manage sending domains for outreach — verification status, add/edit/delete via dialog.
- **Props:** `none`
- **Variants/State:** dialog open state
- **Uses:** `Badge`, `Button`, `Dialog`/`DialogContent`/`DialogDescription` (ui-kit)

<!-- bucket 0042 -->

#### apps/crm-app/src/features/sales-records/pages

### LiveDealDetailPage (and thin re-export wrappers)
- **Path:** `apps/crm-app/src/features/sales-records/pages/deal-detail.tsx`
- **Kind:** react
- **Purpose:** Re-exports `LiveDealDetailPage` from `live-sales-records.tsx` as this route module's default export.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LiveDealDetailPage` from `./live-sales-records`

- **manager-detail** `apps/crm-app/src/features/sales-records/pages/manager-detail.tsx` — re-exports `LiveManagerDetailPage` as default
- **region-detail** `apps/crm-app/src/features/sales-records/pages/region-detail.tsx` — re-exports `LiveRegionDetailPage` as default
- **regions** `apps/crm-app/src/features/sales-records/pages/regions.tsx` — re-exports `LiveRegionsPage` as default
- **salesperson-detail** `apps/crm-app/src/features/sales-records/pages/salesperson-detail.tsx` — re-exports `LiveSalespersonDetailPage` as default

### LiveDealDetailPage / LiveSalespersonDetailPage / LiveManagerDetailPage / LiveRegionsPage / LiveRegionDetailPage
- **Path:** `apps/crm-app/src/features/sales-records/pages/live-sales-records.tsx`
- **Kind:** react
- **Purpose:** Five live CRM detail/rollup page components (deal detail, salesperson rollup, manager rollup, regions list, region detail) all derived client-side from the shared CRM data hooks — no dedicated backend endpoints for these entities yet. Includes local helper components `InfoCard`, `RefList`, `NotFoundState`, and `DealInvoicesSection`.
- **Props:** each exported page component takes `none` (reads route params via `useParams`)
- **Variants/State:** loading/error/not-found states per page via `useCrmStatus`; `DealInvoicesSection` filters invoices client-side by `dealId`; `useRegionRecords` groups locations into synthetic "region" records via address parsing
- **Uses:** `CrmPageShell`, `CrmPageHeader`, `CrmPageStatusBanner`, `CrmPageStatusMeta`, `CrmStatStrip`, `CrmLoadErrorState`, `CrmPageLoadingState` (crm_components), `InvoiceStatusBadge`, `crmRoutes`, `useContactsData`/`useCrmFlowData`/`useCrmStatus`/`useLocationsData`, lucide-react icons

### LocationDetailPage
- **Path:** `apps/crm-app/src/features/sales-records/pages/location-detail.tsx`
- **Kind:** react (page-level, default export)
- **Purpose:** Live CRM location detail page showing address/status info, related properties/companies/contacts, and a "live relationship check" resolving ref counts against loaded data.
- **Props:** `none` (reads `locationId` via `useParams`)
- **Variants/State:** loading / error / not-found states; local `LocationStatusBadge` (active/inactive/pending tone variants) and `RefList` (companies/contacts/properties link targets)
- **Uses:** `CrmPageShell`, `CrmPageHeader`, `CrmPageStatusBanner`, `CrmPageStatusMeta`, `CrmStatStrip`, `CrmLoadErrorState`, `CrmPageLoadingState`, `crmRoutes`, `useCrmStatus`/`useLocationsData`, lucide-react icons

#### apps/crm-app/src/features/sandbox-crm

### Sandbox CRM route page bridges
- **Path:** `apps/crm-app/src/features/sandbox-crm/pages.tsx`
- **Kind:** react (barrel of wrapped page exports)
- **Purpose:** Re-exports ~28 sandbox-app-shell pages (account management, sales, research) wrapped via `wrapSandboxCrmRoutePage` so they can be mounted as CRM routes (Brand, Company, Location, Niche, Route management; Sales workspace/pipeline/matrices; Research overview/contact/region).
- **Props:** `none` (module has no local component definitions, only wrapped re-exports)
- **Variants/State:** —
- **Uses:** `wrapSandboxCrmRoutePage` (`@crm/app/pages/SandboxCrmRouteBridge`), ~28 page components from `@wa-aas/app-shell/sandbox/src/pages/*`

#### apps/crm-app/src/next-routing & src/next

### CrmNextRouterProvider / Link / NavLink / Outlet + router hooks
- **Path:** `apps/crm-app/src/next-routing/react-router.tsx`
- **Kind:** react (context/provider + hook/util module)
- **Purpose:** React-Router-compatible adapter layer built on Next.js App Router (`next/navigation`, `next/link`) so CRM feature code written against react-router APIs (`Link`, `NavLink`, `useNavigate`, `useLocation`, `useParams`, `useSearchParams`, `Outlet`) works unmodified inside Next; handles CRM `/crm` basePath stripping/adding.
- **Props:** `CrmNextRouterProvider({ children, outlet, params })`; `Link({ to?, href?, prefetch?, ...anchorProps })`; `NavLink` same plus `className`/`style` as functions of active state, `end?: boolean`
- **Variants/State:** `NavLink` active-state matching via `isActiveHref`; internal `CrmNextRouterContext` carries `{ outlet, params }`
- **Uses:** `next/link`, `next/navigation` (`usePathname`, `useRouter`, `useSearchParams`)

### ClientRoot
- **Path:** `apps/crm-app/src/next/ClientRoot.tsx`
- **Kind:** react (default export, top-level app shell/page-level)
- **Purpose:** Root client component for the CRM Next.js subapp — resolves the current route via a custom matcher, lazy-loads the matched route's component, bootstraps the subapp (analytics/lab runtime), syncs theme across tabs, wires global error/rejection reporting, and wraps everything in query/user/data providers plus the CRM `Layout` shell.
- **Props:** `none` (default-exported page-root component)
- **Variants/State:** `LoadedRouteState` union (`loading`/`ready`/`error`) via `useCrmRouteComponent`; `publicSigning` mode bypasses auth providers and `Layout`; deferred toaster mount after 300ms
- **Uses:** `WorkspaceShellLoadingLayout`, `CrmNextRouterProvider`, `CrmAppErrorBoundary`, `CrmPageLoadingState`, `CrmStartupErrorState`/`CrmStartupLoadingPanel`, `Layout`, `CrmCurrentUserProvider`, `CrmDataProvider`, `queryClient`, `bootstrapSubApp`, theme sync helpers from `@wa-aas/app-shell`
