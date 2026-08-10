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
