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
