<!-- bucket 0002 -->

#### apps/app-shell-app/platform/public-ui/src/frontend

### FrontendFooter
- **Path:** `apps/app-shell-app/platform/public-ui/src/frontend/FrontendFooter.tsx`
- **Kind:** react
- **Purpose:** Public marketing site footer; renders a brand block, social links, and nav columns in "default" mode, or a condensed single-row footer in "compact" mode.
- **Props:** `{ brandDescription?: string; brandLabel?: string; copyrightLabel?: string; variant?: "default" | "compact" }`
- **Variants/State:** `variant` toggles default (multi-column) vs compact (single row) layout.
- **Uses:** `PublicLink`, `PublicVisualIcon`, `publicFooterColumns` nav data.

### FrontendHeader.dropdown.test
- **Path:** `apps/app-shell-app/platform/public-ui/src/frontend/FrontendHeader.dropdown.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test asserting FrontendHeader renders grouped desktop/mobile dropdown links for service-family nav groups.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `FrontendHeader`, mocks `next/navigation`.

### FrontendHeader
- **Path:** `apps/app-shell-app/platform/public-ui/src/frontend/FrontendHeader.tsx`
- **Kind:** react
- **Purpose:** Fixed top public-site navigation bar with desktop dropdown menus, mobile slide-out menu, theme toggle, and auth-aware CTA/sign-in/logout controls.
- **Props:** `{ navLinks?: readonly NavLink[]; brandHref?: string; brandLabel?: string; authenticatedCtaHref?: string; authenticatedCtaLabel?: string; authenticatedCtaDocumentNavigation?: boolean; authenticatedNavDocumentNavigation?: boolean; unauthenticatedCtaHref?: string; unauthenticatedCtaLabel?: string; initialAuthenticated?: boolean; activePathname?: string; prefetchLinks?: boolean; showAuthenticatedLogout?: boolean; showUnauthenticatedSignIn?: boolean }`
- **Variants/State:** local state for mobile menu open, open desktop dropdown label, light/dark theme, logout idle/loading/error; active-link highlighting via pathname matching.
- **Uses:** `PublicLink`, `PublicVisualIcon`, `FrontendHeader.module.css`, `publicNavigation` data, `@wa-aas/app-shell/theme/sharedTheme`, lucide icons.

### FrontendLayout
- **Path:** `apps/app-shell-app/platform/public-ui/src/frontend/FrontendLayout.tsx`
- **Kind:** layout
- **Purpose:** Wraps public marketing page content with a skip-link, `FrontendHeader`, `<main>`, and `FrontendFooter`.
- **Props:** `{ children: ReactNode; className?: string; footerProps?: FrontendFooterProps; headerProps?: FrontendHeaderProps }`
- **Variants/State:** —
- **Uses:** `FrontendFooter`, `FrontendHeader`.

### MarketingPages (MarketingPage)
- **Path:** `apps/app-shell-app/platform/public-ui/src/frontend/MarketingPages.tsx`
- **Kind:** page-level
- **Purpose:** Large (1572-line) data-driven marketing page renderer covering features/integrations/docs/api/status/changelog/help routes — hero, signals, stats, FAQ, resource-state, and CTA sections keyed off a per-page config object.
- **Props:** `{ page: "features" | "integrations" | "docs" | "api" | "status" | "changelog" | "help" }`
- **Variants/State:** page content switches entirely on the `page` key via a `marketingPages` config map.
- **Uses:** `FrontendLayout`, `HeroBackdrop`, `PublicLink`, `publicProofStats`, `publicMarketingNavLinks`, many lucide icons.

### brandCasing.test
- **Path:** `apps/app-shell-app/platform/public-ui/src/frontend/brandCasing.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test asserting `FrontendHeader`/`FrontendFooter` render the "WA-AAS" brand casing consistently.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `FrontendFooter`, `FrontendHeader`.

### companyPages.test
- **Path:** `apps/app-shell-app/platform/public-ui/src/frontend/companyPages.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test rendering `CompanyPage` and `FrontendFooter` to verify company/contact page markup.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage`, `FrontendFooter`, mocks `next/navigation`.

### marketingResourcePages.test
- **Path:** `apps/app-shell-app/platform/public-ui/src/frontend/marketingResourcePages.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test asserting `MarketingPage` resource pages (e.g. "features"/"docs") include product visuals, outcomes, and proof content.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage`, mocks `next/navigation`.

### navigationAndFallback.test
- **Path:** `apps/app-shell-app/platform/public-ui/src/frontend/navigationAndFallback.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test covering `FrontendHeader` navigation/fallback behavior (active link/route handling) via static-markup rendering.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `FrontendHeader`, mocks `next/navigation`.

#### apps/app-shell-app/platform/public-ui/src (root)

### legal-page-ux.test
- **Path:** `apps/app-shell-app/platform/public-ui/src/legal-page-ux.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test asserting legal pages (Cookie/Privacy/Terms/Security) render a "back to top" link and shared `LegalPageLayout` UX.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CookiePage`, `LegalPageLayout`, `PrivacyPage`, `SecurityPage`, `TermsOfServicePage`.

### legalPolicyMetadata.test
- **Path:** `apps/app-shell-app/platform/public-ui/src/legalPolicyMetadata.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test verifying legal pages render policy metadata (effective/reviewed dates, owner, reviewer) and cookie-consent event wiring.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CookiePage`, `PrivacyPage`, `SecurityPage`, `TermsOfServicePage`, `legalPolicyMetadata`, `landerConsent`.

### pricing.test
- **Path:** `apps/app-shell-app/platform/public-ui/src/pricing.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test that reads `PricingPage.tsx` source and asserts it uses `router.push` for internal plan/checkout navigation (source-string assertions, not render-based).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### publicAccessibilityMobile.test
- **Path:** `apps/app-shell-app/platform/public-ui/src/publicAccessibilityMobile.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test covering accessibility/mobile behavior of public pages: `FrontendLayout`, `FrontendHeader`, `HomePageV2`, and a flow-primitives fixture.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `FrontendLayout`, `FrontendHeader`, `HomePageV2`, `PublicFlowPrimitivesFixture`.

#### apps/app-shell-app/platform/static-server/src

### current-user
- **Path:** `apps/app-shell-app/platform/static-server/src/current-user.tsx`
- **Kind:** context/provider
- **Purpose:** Defines the `CurrentUser` React context/types (profile, session, org/workspace memberships, entitlements) and a query-key constant for fetching the logged-in user via `@tanstack/react-query`; provider wraps children with loading/error fallbacks.
- **Props:** `CurrentUserProviderProps: { children: ReactNode; loadingFallback?: ReactNode; errorFallback?: (props: ErrorFallbackProps) => ReactNode }`
- **Variants/State:** context value includes `refreshProfile()`; error fallback receives `{ error, retry }`.
- **Uses:** `fetchBackendApi`, `BlockingLoadingState`, `@tanstack/react-query`.

### loading-state
- **Path:** `apps/app-shell-app/platform/static-server/src/loading-state.tsx`
- **Kind:** react
- **Purpose:** Two small loading-indicator components: `BlockingLoadingState` (full-block spinner + message) and `InlineLoadingState` (inline spinner + message, size-configurable).
- **Props:** `BlockingLoadingStateProps: { message?: ReactNode }`; `InlineLoadingStateProps: { message: ReactNode; className?: string; messageClassName?: string; spinnerClassName?: string; size?: "sm" | "md" | "lg" }`
- **Variants/State:** `size` prop on inline variant.
- **Uses:** `Spinner` from `@wa-aas/ui-kit/primitives`.

### workspace-current-user
- **Path:** `apps/app-shell-app/platform/static-server/src/workspace-current-user.tsx`
- **Kind:** hook
- **Purpose:** `useWorkspaceCurrentUser` hook — fetches/bootstraps the current user for workspace surfaces with offline-fallback support, minimum loader duration, timeout handling, and localStorage-persisted last-sync timestamp.
- **Props:** `UseWorkspaceCurrentUserOptions: { queryKey; timeoutErrorMessage; lastSyncStorageKey; allowOfflineFallback; shouldAllowOfflineFallback; sanitizeError; offlineUser; fetchCurrentUser?; forcedValue?; minimumLoaderMs?; currentUserTimeoutMs? }` — returns `WorkspaceCurrentUserState`
- **Variants/State:** `mode: "live" | "offline"`; pending/error state; forced value for tests.
- **Uses:** `current-user.tsx` (`fetchCurrentUser`, `CurrentUserData`).

#### apps/app-shell-app/platform/ui & workspace-ui (Storybook coverage)

### component-coverage.stories (platform/ui)
- **Path:** `apps/app-shell-app/platform/ui/component-coverage.stories.tsx`
- **Kind:** react
- **Purpose:** Storybook coverage matrix for the "Design System/Component Coverage" catalog — one generated story per primitive (Accordion, Button, Dialog, Table, Tooltip, etc.) showing required story cases, keyboard support, APG pattern, visual modes/viewports from a `component-coverage.json` manifest.
- **Props:** `none` (each story built via `makeStory(componentName)`)
- **Variants/State:** a11y test + chromatic light/dark/forced-colors modes configured in `meta`.
- **Uses:** `./component-coverage.json` data.

### component-coverage.stories (platform/workspace-ui)
- **Path:** `apps/app-shell-app/platform/workspace-ui/component-coverage.stories.tsx`
- **Kind:** react
- **Purpose:** Storybook coverage matrix for `@wa-aas/workspace-ui` — lists shared workspace chrome, dashboard primitives, and sandbox-bridge component groups in a grid of cards.
- **Props:** `none`
- **Variants/State:** chromatic light/dark modes in `meta`.
- **Uses:** static `workspaceUiCoverageGroups` data.

#### apps/app-shell-app/platform/workspace-ui/src

### AITokenCostCard
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/AITokenCostCard.tsx`
- **Kind:** react
- **Purpose:** Dashboard card summarizing AI token spend vs a monthly budget, with trend indicator and a link to detailed usage.
- **Props:** `{ showDetails?: boolean; monthlyBudget?: number }`
- **Variants/State:** —
- **Uses:** `Card`/`Badge`/`Button`/`Progress` (ui-kit primitives), `tokenTracker` lib, `react-router-dom` navigate.

### AblySetupNotice
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/AblySetupNotice.tsx`
- **Kind:** react
- **Purpose:** Alert banner shown when Ably realtime isn't configured/connected, surfacing setup guidance based on `useAbly()` connection state.
- **Props:** `none`
- **Variants/State:** branches on `client` presence / `connectionState`.
- **Uses:** `Alert` primitives, `useAbly` context.

### AdvancedChartsTabEnhanced
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/AdvancedChartsTabEnhanced.tsx`
- **Kind:** react
- **Purpose:** Large analytics tab rendering advanced chart types (radar, radial bar, scatter, funnel, treemap, sankey) for a dashboard.
- **Props:** `{ handleEditChart: (chartName: string, data: any) => void }`
- **Variants/State:** local `useState` for chart interactions.
- **Uses:** Recharts-family chart components.

### AirtableConfigModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/AirtableConfigModal.tsx`
- **Kind:** react
- **Purpose:** Modal for configuring an Airtable integration connection (API key/base/table setup) with tabbed status/config UI.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void }`
- **Variants/State:** internal connection status state.
- **Uses:** `Dialog`/`Tabs`/`Card`/`Badge`/`Progress` primitives, `toSandboxRouteHref`.

### AirtableTableMapper
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/AirtableTableMapper.tsx`
- **Kind:** react
- **Purpose:** Modal that maps an app entity's fields to Airtable table columns before sync.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void; entityType: string; entityName: string; appFields: Array<{ name: string; type: string; required?: boolean }>; onMappingComplete?: (mapping: TableMapping) => void }`
- **Variants/State:** internal mapping-in-progress state.
- **Uses:** `Dialog`/`Select`/`ScrollArea`/`Badge` primitives.

### ApiDocs
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ApiDocs.tsx`
- **Kind:** react
- **Purpose:** Static reference page documenting the Airtable integration API and available methods, using tabs/cards/alerts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Card`/`Tabs`/`Alert`/`Badge`/`Separator` primitives.

### AssetEditorModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/AssetEditorModal.tsx`
- **Kind:** react
- **Purpose:** Modal for editing an asset's path/URL (upload or link), with copy-to-clipboard support.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void; assetName: string; initialPath: string; onPathChange: (path: string) => void }`
- **Variants/State:** copy/uploaded state.
- **Uses:** `Dialog`/`Input`/`Label` primitives, `sandbox-toast`, `APP_BASE_URL`.

### AssetsModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/AssetsModal.tsx`
- **Kind:** react
- **Purpose:** Modal for uploading or linking assets (image/file), with tabbed upload-vs-URL entry.
- **Props:** `{ open: boolean; onClose: () => void }`
- **Variants/State:** tab selection state.
- **Uses:** `Dialog`/`Tabs`/`Input` primitives.

### BankAccountModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/BankAccountModal.tsx`
- **Kind:** react
- **Purpose:** Large modal form for creating/editing a bank account record (finance surface), including account details and switches.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void; account?: BankAccount; onSave: (account: Partial<BankAccount>) => void }`
- **Variants/State:** form field state via `useState`/`useEffect` sync from `account` prop.
- **Uses:** `Dialog`/`Input`/`Textarea`/`Switch` primitives.

### BarChartsTabEnhanced
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/BarChartsTabEnhanced.tsx`
- **Kind:** react
- **Purpose:** Dashboard tab rendering bar/composed charts for demographic data with per-chart edit callback.
- **Props:** `{ demographicData: any[]; handleEditChart: (chartName: string, data: any) => void }`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/apps/app-shell-app/shell_components/chart` (Bar/ComposedChart/etc).

### Benefits
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Benefits.tsx`
- **Kind:** react
- **Purpose:** Large (1079-line) HR/benefits management surface — cards, tabs, search/filter, and enrollment-status UI for employee benefits.
- **Props:** `none`
- **Variants/State:** search/filter/tab state via `useState`.
- **Uses:** `Card`/`Badge`/`Button`/`Tabs` primitives, many lucide icons.

### BillModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/BillModal.tsx`
- **Kind:** react
- **Purpose:** Modal form for creating/editing a bill record (finance surface).
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void; bill?: Bill; onSave: (bill: Partial<Bill>) => void }`
- **Variants/State:** form state seeded from `bill` prop.
- **Uses:** `Dialog`/`Select`/`Textarea`/`Input` primitives.

### CRMEditModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CRMEditModal.tsx`
- **Kind:** react
- **Purpose:** Generic configurable edit modal for CRM records — renders a form from a `FieldConfig[]` schema and calls `onSave` with the collected data.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void; title: string; description?: string; fields: FieldConfig[]; initialData?: Record<string, any>; onSave: (data: Record<string, any>) => Promise<void> | void; saveButtonText?: string; cancelButtonText?: string; isLoading?: boolean }`
- **Variants/State:** loading state during save; generic field-driven form state.
- **Uses:** `Dialog`/`Select`/`Input`/`Textarea` primitives.

### CallLog
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CallLog.tsx`
- **Kind:** react
- **Purpose:** Table/list surface for call history with search, filter, and skeleton loading state.
- **Props:** `none`
- **Variants/State:** search/filter state, loading skeleton.
- **Uses:** `Table`/`Card`/`Select`/`Input`/`ScrollArea`/`Skeleton` primitives.

### CardModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CardModal.tsx`
- **Kind:** react
- **Purpose:** Modal form for creating/editing a payment card record (finance surface).
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void; card?: CardData; onSave: (card: Partial<CardData>) => void }`
- **Variants/State:** form state seeded from `card` prop.
- **Uses:** `Dialog`/`Select`/`Input` primitives.

### ChannelPresence
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ChannelPresence.tsx`
- **Kind:** react
- **Purpose:** Displays realtime presence members (enter/leave/update) for an Ably channel as avatars/badges.
- **Props:** `{ members: PresenceMember[]; channelName: string }`
- **Variants/State:** —
- **Uses:** `Card`/`Badge`/`Avatar` primitives.

### ClientModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ClientModal.tsx`
- **Kind:** react
- **Purpose:** Tabbed detail modal for viewing a client record — overview, progress, and related info.
- **Props:** `{ client: Client | null; isOpen: boolean; onClose: () => void }`
- **Variants/State:** active tab state.
- **Uses:** `Dialog`/`Badge`/`Progress`/`Tabs`/`Card` primitives.

### ClientPortal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ClientPortal.tsx`
- **Kind:** react
- **Purpose:** Client-facing portal page surfacing project/billing/messaging tabs for an external client.
- **Props:** `none`
- **Variants/State:** tab state via `useState`.
- **Uses:** `Card`/`Badge`/`Button`/`Tabs` primitives, `react-router-dom` `Link`.

### ColorPickerModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ColorPickerModal.tsx`
- **Kind:** react
- **Purpose:** Modal for editing a named color token/value with tabbed input and copy-to-clipboard.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void; colorName: string; initialColor: string; onColorChange: (color: string) => void }`
- **Variants/State:** copy-confirmation state.
- **Uses:** `Dialog`/`Tabs`/`Input` primitives, `sandbox-toast`.

### ComparisonTabEnhanced
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ComparisonTabEnhanced.tsx`
- **Kind:** react
- **Purpose:** Dashboard tab comparing demographic/campaign/content performance data across multiple chart types (area, bar, line, radar).
- **Props:** `{ demographicData: any[]; campaignPerformance: any[]; contentPerformance: any[]; handleEditChart: (chartName: string, data: any) => void }`
- **Variants/State:** —
- **Uses:** Recharts-family chart components.

### ComponentLock
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ComponentLock.tsx`
- **Kind:** react
- **Purpose:** Wraps children with a collaborative lock/unlock affordance (e.g. for a shared editor), showing lock owner and controls; also exports a `LockStatusDisplay` sub-component listing active locks by member.
- **Props:** `{ lockId: string; componentName: string; lockStatus: "locked" | "unlocked" | "pending"; lockedBy?: { name?: string; clientId: string; color?: string }; onAcquire: (lockId: string) => Promise<boolean>; onRelease: (lockId: string) => Promise<void>; children: React.ReactNode; showControls?: boolean }`; `LockStatusDisplayProps: { locks; members }`
- **Variants/State:** `lockStatus` variant (locked/unlocked/pending).
- **Uses:** `Button`/`Card`/`Badge`/`Alert` primitives.

### ContactModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ContactModal.tsx`
- **Kind:** react
- **Purpose:** Large (1637-line) CRM contact detail modal supporting view/create/edit modes, favoriting, deletion, and tabbed detail sections.
- **Props:** `{ contact: Contact | null; open: boolean; onOpenChange: (open: boolean) => void; onEdit?: (contact: Contact) => void; onDelete?: (contactId: string) => void; onToggleFavorite?: (contactId: string) => void; onSave?: (contactData: Partial<Contact>) => void; mode?: "view" | "create" | "edit" }`
- **Variants/State:** `mode` variant (view/create/edit); internal form/tab state.
- **Uses:** `Dialog`/`Badge`/`Separator`/`Tabs`/`ScrollArea` primitives, `UserAvatar`.
