<!-- bucket 0012 -->

#### apps/app-shell-app/src/app/components/controller/components

### SettingsMenu
- **Path:** `apps/app-shell-app/src/app/components/controller/components/SettingsMenu.tsx`
- **Kind:** react
- **Purpose:** In-game style settings dialog with tabs for key bindings, screen, audio, and movement options.
- **Props:** `none`
- **Variants/State:** local state for keyBindings, screenSettings, audioSettings, movementSettings, editingKey
- **Uses:** @wa-aas/ui-kit primitives (Button, Dialog, Tabs, Label, Select, Slider, Switch), lucide-react icons

### Tablet
- **Path:** `apps/app-shell-app/src/app/components/controller/components/Tablet.tsx`
- **Kind:** react
- **Purpose:** Illustrative SVG tablet device with power/volume/home controls, stylus drawing, and portrait/landscape orientation toggle.
- **Props:** `none`
- **Variants/State:** isPoweredOn, volume, orientation, homePressed, multitaskingMode, stylus/drawingPoints, activeWidgets
- **Uses:** — (pure SVG, no design-system imports)

### ThreeDGlasses
- **Path:** `apps/app-shell-app/src/app/components/controller/components/ThreeDGlasses.tsx`
- **Kind:** react
- **Purpose:** Illustrative SVG 3D-glasses device with haptic-zone toggle and intensity/pattern state.
- **Props:** `none`
- **Variants/State:** isActive, hapticZones, hapticIntensity, hapticPattern
- **Uses:** —

### VRGoggles
- **Path:** `apps/app-shell-app/src/app/components/controller/components/VRGoggles.tsx`
- **Kind:** react
- **Purpose:** Illustrative SVG VR headset with dual hand-controller thumbstick/trigger/grip/button simulation.
- **Props:** `none`
- **Variants/State:** isPoweredOn, headTracking, volume up/down, proximity, left/right trigger/grip/thumbstick/buttons, dragging state
- **Uses:** —

### XboxController
- **Path:** `apps/app-shell-app/src/app/components/controller/components/XboxController.tsx`
- **Kind:** react
- **Purpose:** Interactive SVG Xbox-style controller wired to an actual game session, sending step requests on button/stick input.
- **Props:** `none`
- **Variants/State:** activeButton, leftStickPos/rightStickPos, leftTrigger/rightTrigger, draggingStick
- **Uses:** controllerGameDefinition, controllerInput, useGameSession (local controller game modules)

#### apps/app-shell-app/src/app/components/controller/docs/standalone/app

### RootLayout (controller docs)
- **Path:** `apps/app-shell-app/src/app/components/controller/docs/standalone/app/layout.tsx`
- **Kind:** layout
- **Purpose:** Standalone HTML root layout for the controller demo docs app, loading its own CSS.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** —

### Page (controller docs)
- **Path:** `apps/app-shell-app/src/app/components/controller/docs/standalone/app/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the controller demo's NextApp entry point, forced dynamic.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** NextApp (ui-kit-published controller app)

#### apps/app-shell-app/src/app/components/front-end

### NextContentSiteRenderer (ContentSiteRenderer)
- **Path:** `apps/app-shell-app/src/app/components/front-end/ContentSiteRenderer.tsx`
- **Kind:** react
- **Purpose:** Renders a published front-end site template using resolved variables/assets, with an ImageSlot helper that falls back to a placeholder.
- **Props:** `{ templateId: string; variables: FrontEndResolvedVariables; assets: FrontEndResolvedAssetSlots; mode?: "desktop" | "mobile" }`
- **Variants/State:** desktop/mobile mode
- **Uses:** @wa-aas/content-site-templates helpers, CSS module

### FrontEndWorkspaceClient
- **Path:** `apps/app-shell-app/src/app/components/front-end/FrontEndWorkspaceClient.tsx`
- **Kind:** react
- **Purpose:** Client workspace for editing/previewing/importing front-end site templates against CRM company/contact/niche records.
- **Props:** `{ initialView?: ViewMode; previewId?: string }`
- **Variants/State:** ViewMode (editor/templates/imports/preview), DeviceMode (desktop/mobile)
- **Uses:** @wa-aas/content-site-templates, NextContentSiteRenderer, fetchBackendApi

### PublicSitePreviewPage
- **Path:** `apps/app-shell-app/src/app/components/front-end/PublicSitePreviewPage.tsx`
- **Kind:** react
- **Purpose:** Public-facing page wrapper that renders a published site preview via NextContentSiteRenderer.
- **Props:** `{ preview: FrontEndPublishedPreview }`
- **Variants/State:** —
- **Uses:** NextContentSiteRenderer, CSS module

#### apps/app-shell-app/src/app/components/frontend

### CompanyPages
- **Path:** `apps/app-shell-app/src/app/components/frontend/CompanyPages.tsx`
- **Kind:** react
- **Purpose:** Marketing "company" pages (about/careers/press/community/contact) content builder rendered inside FrontendLayout.
- **Props:** (page-key driven; component builds content per `CompanyPageKey`)
- **Variants/State:** CompanyPageKey union
- **Uses:** HeroBackdrop, FrontendLayout, publicCompanyNavLinks, lucide icons

### FrontendFooter
- **Path:** `apps/app-shell-app/src/app/components/frontend/FrontendFooter.tsx`
- **Kind:** react
- **Purpose:** Public site footer with brand mark, social links, and footer navigation columns.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** publicFooterColumns, lucide icons

### FrontendHeader
- **Path:** `apps/app-shell-app/src/app/components/frontend/FrontendHeader.tsx`
- **Kind:** react
- **Purpose:** Public site header with nav links, theme toggle, mobile menu, and authenticated CTA/account switcher.
- **Props:** `{ navLinks?; authenticatedCtaHref?; authenticatedCtaLabel?; authenticatedCtaDocumentNavigation?; authenticatedNavDocumentNavigation?; unauthenticatedCtaHref?; unauthenticatedCtaLabel?; initialAuthenticated?; prefetchLinks?; showAuthenticatedLogout? }`
- **Variants/State:** theme (light/dark) state, mobile menu open state
- **Uses:** AppRouteStatusNotice, shared theme utils, publicPrimaryNavLinks, AccountSwitcherContainer

### FrontendLayout
- **Path:** `apps/app-shell-app/src/app/components/frontend/FrontendLayout.tsx`
- **Kind:** layout
- **Purpose:** Wraps public/marketing page content with FrontendHeader and FrontendFooter.
- **Props:** `{ children: ReactNode; className?: string; headerProps?: FrontendHeaderProps }`
- **Variants/State:** —
- **Uses:** FrontendFooter, FrontendHeader

### MarketingPages
- **Path:** `apps/app-shell-app/src/app/components/frontend/MarketingPages.tsx`
- **Kind:** react
- **Purpose:** Marketing page-key driven content builder (product/pricing/features style pages) rendered inside FrontendLayout.
- **Props:** (page-key driven; `MarketingPageKey`)
- **Variants/State:** MarketingPageKey union
- **Uses:** HeroBackdrop, FrontendLayout, publicMarketingNavLinks, lucide icons

#### apps/app-shell-app/src/app/components/tools

### ToolWorkbenchPage
- **Path:** `apps/app-shell-app/src/app/components/tools/ToolWorkbenchPage.tsx`
- **Kind:** react
- **Purpose:** Client page for browsing/selecting/staging tools across categories with a workbench-style stage/export flow, persisted to localStorage.
- **Props:** (page-level; reads tool catalog/model modules)
- **Variants/State:** ToolWorkbenchStage, ToolWorkbenchSurfaceFilter, selection state
- **Uses:** DeferredLaunchpadShader, local tool-catalog/toolWorkbenchModel, lucide icons

### WorkflowBuilderRuntimePage
- **Path:** `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`
- **Kind:** react
- **Purpose:** Visual workflow automation builder/editor using React Flow (nodes/edges/canvas) backed by backend API calls.
- **Props:** (page-level; likely takes workflow id/automation props)
- **Variants/State:** node/edge changes, zoom, drag/connect state
- **Uses:** @xyflow/react (Background, Controls, MiniMap, ReactFlow), zod, @wa-aas/ui-kit primitives (Button, Input, Label, Select, Textarea), fetchBackendApi

### DriverLicenseRenewalTool
- **Path:** `apps/app-shell-app/src/app/components/tools/driver-license-renewal/DriverLicenseRenewalTool.tsx`
- **Kind:** react
- **Purpose:** Multi-step wizard tool that builds a personalized PA driver's-license renewal checklist/plan from user answers.
- **Props:** (page-level component; stepId-driven wizard)
- **Variants/State:** StepId, PaLicenseType, PaChangeType, PaRealIdIntent, PaRenewalAnswers
- **Uses:** buildPaRenewalPlan (@wa-aas/driver-license-renewal), FrontendHeader, lucide icons

#### apps/app-shell-app/src/app/ (Next.js route segments)

### ConfirmEmail Loading
- **Path:** `apps/app-shell-app/src/app/confirm-email/loading.tsx`
- **Kind:** page-level
- **Purpose:** Suppresses the app-wide startup splash on /confirm-email so the real page paints directly (returns null).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### ConfirmEmail Page
- **Path:** `apps/app-shell-app/src/app/confirm-email/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry rendering ConfirmEmailPage, forced dynamic.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ConfirmEmailPage

### CreateAccount Loading
- **Path:** `apps/app-shell-app/src/app/create-account/loading.tsx`
- **Kind:** page-level
- **Purpose:** Suppresses app-wide splash on /create-account (returns null).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### CreateAccount Page
- **Path:** `apps/app-shell-app/src/app/create-account/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry rendering CreateAccountPage, forced dynamic.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** CreateAccountPage

### DashboardDrilldownLink
- **Path:** `apps/app-shell-app/src/app/dashboards/dashboard-drilldown-link.tsx`
- **Kind:** react
- **Purpose:** Client link that fires a `dashboard.drilldown_opened` analytics beacon on click before navigating.
- **Props:** `{ appId: string; drilldownId: string; href: \`/${string}\`; readiness: string; dataPolicy: string; className?: string; style?: CSSProperties; children: ReactNode }`
- **Variants/State:** —
- **Uses:** next/link, navigator.sendBeacon

### DashboardRouteDataStatePanel / dashboardDataStateCopy
- **Path:** `apps/app-shell-app/src/app/dashboards/dashboard-state-panels.tsx`
- **Kind:** react
- **Purpose:** Renders loading/stale/empty/error/degraded state panels for the dashboards hub route, backed by a shared copy map.
- **Props:** `{ status: WorkspaceRouteDataStatus; children?; description?; error? }`
- **Variants/State:** loading, stale, empty, error, degraded
- **Uses:** WorkspaceRouteDataState (ui-kit route-data-state)

### DashboardsError
- **Path:** `apps/app-shell-app/src/app/dashboards/error.tsx`
- **Kind:** page-level
- **Purpose:** Next.js error boundary for /dashboards rendering the error state panel.
- **Props:** `{ error: Error }`
- **Variants/State:** —
- **Uses:** DashboardRouteDataStatePanel

### DashboardsLoading
- **Path:** `apps/app-shell-app/src/app/dashboards/loading.tsx`
- **Kind:** page-level
- **Purpose:** Next.js loading boundary for /dashboards rendering the loading state panel.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** DashboardRouteDataStatePanel

### dashboards page.test
- **Path:** `apps/app-shell-app/src/app/dashboards/page.test.tsx`
- **Kind:** util-with-jsx (test)
- **Purpose:** Source-content assertions (not render tests) verifying the dashboards page keeps required auth/registry/filters/telemetry/state-panel wiring present.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** bun:test

### Dashboards Page
- **Path:** `apps/app-shell-app/src/app/dashboards/page.tsx`
- **Kind:** page-level
- **Purpose:** Server-rendered dashboard hub: resolves workspace access/registry, builds dashboard hub data with freshness rules, and renders cards/drilldowns; redirects to login if unauthenticated.
- **Props:** `{ searchParams: SearchParamsInput }` (implicit Next.js page props)
- **Variants/State:** dashboard filters, degraded/stale/empty states
- **Uses:** @wa-aas/analytics, DashboardDrilldownLink, DashboardRouteDataStatePanel, workspaceAccess/workspaceRegistry libs

### AppShellError
- **Path:** `apps/app-shell-app/src/app/error.tsx`
- **Kind:** page-level
- **Purpose:** Root Next.js error boundary that classifies the failure reason (chunk load vs render vs unknown), logs telemetry, and shows a recovery UI.
- **Props:** `{ error: Error & { digest?: string }; reset: () => void }`
- **Variants/State:** chunk_load_error | render_error | unknown
- **Uses:** ShellRouteLoadFailureTelemetry, lucide icons

### ForgotPassword Loading
- **Path:** `apps/app-shell-app/src/app/forgot-password/loading.tsx`
- **Kind:** page-level
- **Purpose:** Suppresses app-wide splash on /forgot-password (returns null).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### ForgotPassword Page
- **Path:** `apps/app-shell-app/src/app/forgot-password/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry rendering ForgotPasswordPage, forced dynamic.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ForgotPasswordPage

### Launchpad Page
- **Path:** `apps/app-shell-app/src/app/launchpad/page.tsx`
- **Kind:** page-level
- **Purpose:** Authenticated home/launchpad server page resolving session, workspace registry, onboarding gating, recommended app, and checklist completion state; redirects unauthenticated users.
- **Props:** `{ searchParams: SearchParamsInput }`
- **Variants/State:** onboarding/workspace query params, UserCohort
- **Uses:** LaunchpadPage, WorkspaceWelcomeCard, micronautSession/auth libs, app-shell routes

### RootLayout (app shell)
- **Path:** `apps/app-shell-app/src/app/layout.tsx`
- **Kind:** layout
- **Purpose:** Root HTML layout for the whole app shell: sets background styles, injects theme-bootstrap script, wraps children in Suspense with RootClientEffects.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** RootClientEffects (ui-kit)

### App Loading
- **Path:** `apps/app-shell-app/src/app/loading.tsx`
- **Kind:** page-level
- **Purpose:** Root Next.js loading boundary rendering the PublicStartupLoading splash.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** PublicStartupLoading (ui-kit)

### Login Loading
- **Path:** `apps/app-shell-app/src/app/login/loading.tsx`
- **Kind:** page-level
- **Purpose:** Suppresses app-wide splash on /login so the server-rendered sign-in form paints directly (returns null).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### Login Page
- **Path:** `apps/app-shell-app/src/app/login/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry rendering SignInPage, forced dynamic.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** SignInPage

### NotFound
- **Path:** `apps/app-shell-app/src/app/not-found.tsx`
- **Kind:** page-level
- **Purpose:** Global 404 page with telemetry and a "Go Home" CTA.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ShellRouteLoadFailureTelemetry

### Onboarding Page
- **Path:** `apps/app-shell-app/src/app/onboarding/page.tsx`
- **Kind:** page-level
- **Purpose:** Server page gating access to onboarding based on session/payment/order validation, then renders OnboardingPage; redirects for unpaid/invalid orders.
- **Props:** `{ searchParams: SearchParamsInput }`
- **Variants/State:** OnboardingPaymentGate (ready | blocked)
- **Uses:** OnboardingPage (ui-kit), AppShellPageLoadingState, orders lib, essentials onboarding step resolver

### App Root Page
- **Path:** `apps/app-shell-app/src/app/page.tsx`
- **Kind:** page-level
- **Purpose:** Re-exports the launchpad page as the app's root `/` route.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ./launchpad/page

### Profile Page
- **Path:** `apps/app-shell-app/src/app/profile/page.tsx`
- **Kind:** page-level
- **Purpose:** Authenticated profile page resolving session/operating-mode cookie and initial profile section (account/apps/notifications/etc.), redirecting unauthenticated users.
- **Props:** `{ searchParams?: Promise<Record<string,string|string[]|undefined>> }`
- **Variants/State:** ProfileSection union (account, apps, notifications, appearance, privacy, integrations, communications, contacts, billing)
- **Uses:** ProfilePage, micronautSession auth lib
