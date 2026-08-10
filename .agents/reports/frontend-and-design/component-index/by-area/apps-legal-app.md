# Component index — `apps/legal-app`

_Original snapshot: 21 source files across 1 bucket(s); 21 catalogued entries._

[← master index](../INDEX.md)

> **Disposition (2026-07-24): retained historical catalogue.** A current ignored-file-aware scan (`rg --files apps/legal-app -g '*.tsx' -g '*.astro'`) finds 24 source files. This snapshot contains 21 unique explicit paths; 20 still exist and 1 no longer does. The descriptions remain useful historical context, but this file is not a current completeness claim or an actionable component backlog. Its recorded generator and assembler are absent; the current app-owned component-directory inventory is [`design_system/checklists/app-components/legal-app-components.md`](../../../../../design_system/checklists/app-components/legal-app-components.md).

---

<!-- bucket 0049 -->

#### apps/legal-app/legal_components

### LegalPageFrame (LegalPage, LegalPageHeader, LegalMetricGrid, LegalMetricCard)
- **Path:** `apps/legal-app/legal_components/LegalPageFrame.tsx`
- **Kind:** react
- **Purpose:** Shared page-shell primitives for the Legal app: page wrapper with variant classnames (default/full/document), a page header with icon/eyebrow/title/description/actions, a responsive metric grid, and a metric card.
- **Props:** `LegalPage: ComponentProps<"div"> & { variant?: "default"|"full"|"document" }`; `LegalPageHeader: { actions?, backAction?, description, eyebrow?, icon?, title }`; `LegalMetricGrid: ComponentProps<"section">`; `LegalMetricCard: { detail?, icon?, label, toneClassName?, value }`
- **Variants/State:** page `variant` controls class (`legal-page--full`, `legal-page--document`); also exports `getLegalPageClassName()` helper and `legalPageFrameClassNames` map.
- **Uses:** `@wa-aas/ui-kit/primitives` Card/CardHeader/CardContent/CardTitle, `cn`.

### legalToast / LegalToaster
- **Path:** `apps/legal-app/legal_components/legal-toast.tsx`
- **Kind:** react / util-with-jsx
- **Purpose:** Wraps `sonner` toast API with Legal-specific defaults (duration, styling via CSS vars) and helper methods (success/info/warning/error/loading/promise/dismiss/copied/saved/failed); `LegalToaster` renders the configured `Toaster`.
- **Props:** `LegalToaster: ToasterProps` (all optional, spread onto Toaster); toast helpers take `(message, options?)`.
- **Variants/State:** none (stateless wrapper).
- **Uses:** `sonner` Toaster/toast.

### loading (default export, re-export shim)
- **Path:** `apps/legal-app/legal_components/loading.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Thin re-export of the canonical Next.js route loader at `src/app/loading.next.tsx` so component-dir imports resolve to one source.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../src/app/loading.next` (default export).

#### apps/legal-app/src/app

### App (default export)
- **Path:** `apps/legal-app/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Root app component for the Legal workspace; mounts the react-router `RouterProvider`, a fixed theme-toggle button, a loading fallback while the router initializes, and the `LegalToaster`. Also defines local `LegalRootThemeToggle`.
- **Props:** `none`
- **Variants/State:** local state for `router` and `theme` (light/dark); listens to storage + custom theme-change events.
- **Uses:** `StableLoadingFallback`, `@wa-aas/app-shell/theme/sharedTheme` helpers, `lucide-react` Moon/Sun, `LegalToaster`, `createLegalRouter`.

### LegalLayout
- **Path:** `apps/legal-app/src/app/Layout.tsx`
- **Kind:** layout
- **Purpose:** Top-level route layout for `/legal`; wraps `WorkspaceAppFrame` with nav, wires route-level loading/empty/error states via `WorkspaceRouteDataState`, renders the routed `Outlet`, and mounts the department chat panel.
- **Props:** `none`
- **Variants/State:** reports navigation-viewed and workspace-bootstrapped observability events; derives page title/route data state from `useLegalWorkspaceModel`.
- **Uses:** `WorkspaceAppFrame`, `WorkspaceRouteDataState`, `DepartmentChatPanel`, `legalWorkspaceNavItems`, `legalLoadingTheme`.

### LegalRouteLoadingState / LegalWorkspaceLoadingScreen / LegalWorkspaceLoadingPanel
- **Path:** `apps/legal-app/src/app/LegalRouteLoadingState.tsx`
- **Kind:** react / util-with-jsx
- **Purpose:** Defines the Legal loading theme and per-route loading-config profiles (keyword-matched: matters, contracts, signing, clauses, compliance, renewals) and renders workspace loading state/screen/panel components from them.
- **Props:** `LegalRouteLoadingState: { title?, compact?, className? }`; others take no props.
- **Variants/State:** `getLegalLoadingConfig(title)` picks a profile by keyword match, falling back to a generic config.
- **Uses:** `WorkspaceRouteLoadingPanel/Screen/State`, `createWorkspaceRouteLoadingConfig` from `@wa-aas/app-shell`.

### SubAppPage (default export)
- **Path:** `apps/legal-app/src/app/[[...path]]/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js catch-all route entry for the Legal subapp; renders `ClientRoot` with forced dynamic rendering.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ClientRoot`.

### AppError (default export)
- **Path:** `apps/legal-app/src/app/error.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route-level error boundary UI showing an error message and a "Try again" reset button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** —

### GlobalError (default export)
- **Path:** `apps/legal-app/src/app/global-error.tsx`
- **Kind:** page-level
- **Purpose:** Next.js global error boundary rendering a full `<html>/<body>` fallback with error message and reset button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** —

### RootLayout (default export)
- **Path:** `apps/legal-app/src/app/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root HTML layout for the Legal subapp; injects theme bootstrap script and app/legal design-system CSS.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `WorkspaceThemeBootstrapScript`.

### legal-component-coverage.test
- **Path:** `apps/legal-app/src/app/legal-component-coverage.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test suite asserting stable markup/props for `LegalPageFrame` (page/header/metric) components, `LegalToaster`, and `loading` — not a rendered component itself.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LegalPageFrame` exports, `loading`, `legal-toast`.

### notifications/legal-toast (barrel re-export)
- **Path:** `apps/legal-app/src/app/notifications/legal-toast.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports `LegalToaster`, `legalToast`, `toast` from the canonical `legal_components/legal-toast` module.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../../../legal_components/legal-toast`.

### createLegalRouter / legalRouteElement / RedirectTo
- **Path:** `apps/legal-app/src/app/routes.tsx`
- **Kind:** react
- **Purpose:** Builds the react-router `createBrowserRouter` tree for `/legal` — lazy-loaded pages (dashboard, contracts, contract-builder, contract-preview, compliance, IP, litigation) under `LegalLayout`, Suspense-wrapped loading states, compat redirects, and a catch-all redirect to contracts.
- **Props:** `RedirectTo: { to: string }`; others take no props.
- **Variants/State:** local `useEffect` in `RedirectTo` performs `window.location.replace`.
- **Uses:** `LegalLayout`, `LegalRouteLoadingState`, `StableLoadingFallback`, `route-contract` (`legalCanonicalPathById`, `legalCompatRedirects`).

#### apps/legal-app/src/features/legal/pages

### CompliancePage (default export)
- **Path:** `apps/legal-app/src/features/legal/pages/compliance.tsx`
- **Kind:** page-level
- **Purpose:** Full compliance-tracking screen: searchable/filterable table of compliance items with status/priority badges, completion progress, control-write mutation via alert dialog, and metric cards summarizing compliance state.
- **Props:** `none` (default export page component)
- **Variants/State:** local `useState`/`useMemo` for search/filter/dialog state; status ('compliant'|'non-compliant'|'in-progress'|'pending') and priority ('high'|'medium'|'low') typed unions drive badge tone.
- **Uses:** `@wa-aas/ui-kit` Button/Input/Card/Badge/Progress/Label/AlertDialog/Table/Select/Tabs, `LegalPageFrame` (LegalMetricCard/Grid/Page/PageHeader), `useLegalWorkspaceModel`, `submitLegalComplianceControlWrite`, `toast`.

### ContractBuilderPage (default export)
- **Path:** `apps/legal-app/src/features/legal/pages/contract-builder.tsx`
- **Kind:** page-level
- **Purpose:** Contract drafting/editing UI with clause management, tabs (details/clauses/preview/etc.), save/send/download actions, and mutation writes for contract drafts.
- **Props:** `none`
- **Variants/State:** local `ContractClause` model; heavy local state for editing, plus `useSearchParams`/`useNavigate`/`useLocation`.
- **Uses:** `@wa-aas/ui-kit` Card/Button/Input/Label/Textarea/Badge/Tabs/Select, `LEGAL_CONTRACT_ACTIONS`, `legalRoutes`, `toast`, `submitLegalRuntimeMutation`, `submitLegalContractDraftWrite`, `LegalPageFrame`.

### ContractPreviewPage (default export)
- **Path:** `apps/legal-app/src/features/legal/pages/contract-preview.tsx`
- **Kind:** page-level
- **Purpose:** Contract preview/analytics screen showing view metrics, signer status, activity, and actions (send, download, print, share) for a contract.
- **Props:** `none`
- **Variants/State:** local `ViewMetric` type and various view/dialog state.
- **Uses:** `@wa-aas/ui-kit` Card/Button/Badge/Tabs/AlertDialog/Textarea/Label, `LEGAL_CONTRACT_ACTIONS`, `legalRoutes`, `toast`, `submitLegalRuntimeMutation`, `useLegalWorkspaceModel`, `LegalPageFrame`.

### ContractsPage (default export)
- **Path:** `apps/legal-app/src/features/legal/pages/contracts.tsx`
- **Kind:** page-level
- **Purpose:** Contracts list/dashboard: searchable/filterable table of contracts with signature/handoff/audit status, metric cards, and navigation to builder/preview.
- **Props:** `none`
- **Variants/State:** local `Contract` interface with status union ('active'|'pending'|'expired'|'draft'); search/filter state.
- **Uses:** `@wa-aas/ui-kit` Button/Input/Card/Badge/Table/Select/Tabs/Progress, `useLegalWorkspaceModel`, `LegalPageFrame`.

### dashboard (default export)
- **Path:** `apps/legal-app/src/features/legal/pages/dashboard.tsx`
- **Kind:** page-level
- **Purpose:** Legal workspace home dashboard: matter/status tables, badges by status/priority, formatted money/date helpers, search.
- **Props:** `none`
- **Variants/State:** helper functions `statusVariant`, `priorityVariant`, `formatOptionalDate`, `formatMoney`, `categoryLabel` map values to badge variants.
- **Uses:** `@wa-aas/ui-kit` Badge/Card/Input/Table, `LegalPageFrame`, `useLegalWorkspaceModel`, `lucide-react` icons.

### IntellectualPropertyPage (default export)
- **Path:** `apps/legal-app/src/features/legal/pages/intellectual-property.tsx`
- **Kind:** page-level
- **Purpose:** IP asset tracker (patents/trademarks/copyrights/trade secrets): searchable table with status/expiration, CRUD-style dialogs, metric cards.
- **Props:** `none`
- **Variants/State:** local `IPAsset` interface with `type`/`status` unions; search/filter/dialog state.
- **Uses:** `@wa-aas/ui-kit` Button/Input/Card/Badge/Progress/Label/AlertDialog/Table/Select/Tabs, `LegalPageFrame`, `useLegalWorkspaceModel`, `submitLegalIpAssetWrite`, `toast`.

### LitigationPage (default export)
- **Path:** `apps/legal-app/src/features/legal/pages/litigation.tsx`
- **Kind:** page-level
- **Purpose:** Litigation case management screen: case list/detail with hearings, documents, settlements; multiple mutation writes (matter/hearing/document/settlement) and metric cards.
- **Props:** `none`
- **Variants/State:** local `LitigationCase` interface with `type`/`status`/`priority` unions.
- **Uses:** `@wa-aas/ui-kit` Button/Input/Card/Badge/Progress/Label/AlertDialog/Table/Select/Tabs, `LegalPageFrame`, `useLegalWorkspaceModel`, `submitLegalLitigation*Write` functions, `toast`.

#### apps/legal-app/src/next

### ClientRoot (default export)
- **Path:** `apps/legal-app/src/next/ClientRoot.tsx`
- **Kind:** react
- **Purpose:** Client-side bootstrap wrapper mounted by the Next.js catch-all route; bootstraps the Legal subapp (`bootstrapSubApp`) once on mount and wraps `App` in a `QueryClientProvider`.
- **Props:** `none`
- **Variants/State:** `bootstrappedRef` guards single bootstrap call.
- **Uses:** `bootstrapSubApp`, `buildNextPublicTrackingConfig`, `App`, `queryClient`.
