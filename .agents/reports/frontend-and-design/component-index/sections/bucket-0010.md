<!-- bucket 0010 -->

#### apps/app-shell-app/shell_pages

### ViewOptionsRedirect
- **Path:** `apps/app-shell-app/shell_pages/ViewOptionsRedirect.tsx`
- **Kind:** react
- **Purpose:** Emergency cache-bust page telling the user their browser served a stale cached module; offers hard-refresh, cache-clear, and navigation actions.
- **Props:** `none`
- **Variants/State:** none (uses `useNavigate`)
- **Uses:** `Button` from `@wa-aas/ui-kit/primitives`, lucide-react icons

### WorkflowBuilderPage
- **Path:** `apps/app-shell-app/shell_pages/WorkflowBuilderPage.tsx`
- **Kind:** react
- **Purpose:** Full drag-less workflow/automation builder: node palette (triggers/actions), canvas of ordered nodes, workflow settings (category/execution mode), persists to local automation workspace storage.
- **Props:** `none` (reads `useLocation().state` for seed navigation state)
- **Variants/State:** large local state (workflowName, nodes, category, executionMode, nodeSearch, currentAutomationId); huge static `TRIGGER_PALETTE`/`ACTION_PALETTE` catalogs
- **Uses:** `Layout` from `@wa-aas/workspace-ui/LegacyWorkspaceLayout`, `Card/Button/Input/Textarea/Select/Tabs/Badge` from `@wa-aas/ui-kit/primitives`, workflow-node-catalog + automationStorage/automationWorkspace helpers

### WorkflowLogsPage
- **Path:** `apps/app-shell-app/shell_pages/WorkflowLogsPage.tsx`
- **Kind:** react
- **Purpose:** Lists mock workflow execution log entries with search + status filter and status icon/badge per row.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `statusFilter`; status variants success/failed/pending/warning
- **Uses:** `Layout`, `Card/Input/Badge/Select` from ui-kit primitives, lucide-react icons

### WorkflowsOverviewPage
- **Path:** `apps/app-shell-app/shell_pages/WorkflowsOverviewPage.tsx`
- **Kind:** react
- **Purpose:** Dashboard of mock automation workflows: stat cards, weekly execution bar chart, category pie chart, filterable/sortable workflows table with row actions.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `statusFilter`, `categoryFilter`; workflow status active/paused/draft
- **Uses:** `Layout`, `Card/Button/Input/Badge/Select` from ui-kit primitives, `BarChart/LineChart/PieChart/...` from `@wa-aas/ui-kit/apps/app-shell-app/shell_components/chart`, lucide-react icons

#### apps/app-shell-app/shell_pages/_micro-app-kit

### MicroAppMetricCard
- **Path:** `apps/app-shell-app/shell_pages/_micro-app-kit/MicroAppMetricCard.tsx`
- **Kind:** react
- **Purpose:** Small metric card showing a label, value, optional detail, and optional tone-based status icon.
- **Props:** `{ metric: MicroAppMetric }`
- **Variants/State:** tone via `data-tone` attribute (from `metric.tone`)
- **Uses:** `MicroAppMetric` type from local `./types`

### MicroAppPanel
- **Path:** `apps/app-shell-app/shell_pages/_micro-app-kit/MicroAppPanel.tsx`
- **Kind:** react
- **Purpose:** Generic titled panel/section wrapper with optional description and body children.
- **Props:** `{ title: string; description?: string; children: ReactNode }`
- **Variants/State:** —
- **Uses:** —

### MicroAppShell
- **Path:** `apps/app-shell-app/shell_pages/_micro-app-kit/MicroAppShell.tsx`
- **Kind:** react
- **Purpose:** Top-level layout shell for a "micro app": header with eyebrow/title/problem statement/stage badges, optional action buttons, optional metrics grid, then children content.
- **Props:** `{ manifest: MicroAppManifest; eyebrow?: string; children: ReactNode; actions?: MicroAppAction[]; metrics?: MicroAppMetric[] }`
- **Variants/State:** market-ready vs validation-needed badge variant
- **Uses:** `Badge`, `Button` from `@wa-aas/ui-kit/primitives`, local `./types`

### MicroAppToolbar
- **Path:** `apps/app-shell-app/shell_pages/_micro-app-kit/MicroAppToolbar.tsx`
- **Kind:** react
- **Purpose:** Toolbar layout slot rendering a primary content area plus an optional actions area.
- **Props:** `{ primary?: ReactNode; actions?: ReactNode }`
- **Variants/State:** —
- **Uses:** —

#### apps/app-shell-app/src/app-shell (offline/onboarding)

### AppRouteStatusNotice
- **Path:** `apps/app-shell-app/src/app-shell/offline/AppRouteStatusNotice.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** Re-exports `AppRouteStatusNotice` from `@wa-aas/app-shell/offline/AppRouteStatusNotice`.
- **Props:** n/a (re-export)
- **Variants/State:** —
- **Uses:** `@wa-aas/app-shell/offline/AppRouteStatusNotice`

### OnboardingMilestoneLink
- **Path:** `apps/app-shell-app/src/app-shell/onboarding/OnboardingMilestoneLink.tsx`
- **Kind:** react
- **Purpose:** Wraps `SubAppTransitionLink` to fire onboarding-milestone telemetry (and activate onboarding on first-action completion) when the link is navigated.
- **Props:** `{ href; children; className?; style?; documentNavigation?; operatingModePreference?; userCohortPreference?; appId; milestone; enabled?; primaryGoal?; task?; source; "aria-label"?; "data-testid"? }`
- **Variants/State:** —
- **Uses:** `SubAppTransitionLink`, platform-events reporters, `activateOnboarding`

### OnboardingTooltip
- **Path:** `apps/app-shell-app/src/app-shell/onboarding/OnboardingTooltip.tsx`
- **Kind:** react
- **Purpose:** Tooltip wrapper that shows onboarding contextual copy on hover/focus, reports viewed/dismissed telemetry, and can be dismissed via an inline button.
- **Props:** `{ target; appId?; primaryGoal?; children; className?; content?; side?; align?; disabled? }`
- **Variants/State:** local `dismissed` state, `viewedRef` guard
- **Uses:** `AppShellTooltip` from `@wa-aas/app-shell/components/app-shell-tooltip`, onboarding essentials copy, platform-events reporters

### WorkspaceWelcomeCard
- **Path:** `apps/app-shell-app/src/app-shell/onboarding/WorkspaceWelcomeCard.tsx`
- **Kind:** react
- **Purpose:** Fixed-position "setup complete" toast card shown when `?onboarding=1` is in the URL, linking into the selected workspace or Launchpad and dismissible.
- **Props:** `{ workspaceId?: string; onboardingGoal?: string | null }`
- **Variants/State:** `isVisible` local state; reads/clears the `onboarding` query param
- **Uses:** `getShellAppById` from `../routes`; all styling via inline `CSSProperties` objects (uses design tokens like `--dt-color-*`)

#### apps/app-shell-app/src/app/[locale]

### LocaleSwitcher
- **Path:** `apps/app-shell-app/src/app/[locale]/i18n-example/LocaleSwitcher.tsx`
- **Kind:** react
- **Purpose:** Nav listing each supported locale as a link to the localized `/i18n-example` route, highlighting the active locale.
- **Props:** `none`
- **Variants/State:** active locale via `useLocale()`
- **Uses:** `next-intl`, `next/link`, `@/i18n/routing`

### I18nExamplePage (default export)
- **Path:** `apps/app-shell-app/src/app/[locale]/i18n-example/page.tsx`
- **Kind:** page-level
- **Purpose:** Reference page proving the next-intl localization wiring end to end: shows translated title/greeting plus a region-based locale suggestion read from a request header.
- **Props:** none (Next.js page)
- **Variants/State:** `dynamic = "force-dynamic"`
- **Uses:** `LocaleSwitcher`, `next-intl/server`, `@/i18n/regionLocaleHint`

### LocaleLayout (default export)
- **Path:** `apps/app-shell-app/src/app/[locale]/layout.tsx`
- **Kind:** layout
- **Purpose:** Locale-scoped layout nesting inside the root layout; wraps children in `NextIntlClientProvider` and validates the locale param.
- **Props:** `{ children: React.ReactNode; params: Promise<{ locale: string }> }`
- **Variants/State:** —
- **Uses:** `next-intl`, `@/i18n/routing`

#### apps/app-shell-app/src/app/api/admin/view-as

### ViewAsBanner
- **Path:** `apps/app-shell-app/src/app/api/admin/view-as/ViewAsBanner.tsx`
- **Kind:** react (server component, async)
- **Purpose:** Persistent "you are viewing as X" banner rendered only when the `wa_aas_view_as` cookie is set; shows segment summary and an exit form.
- **Props:** `none` (async server component reading cookies)
- **Variants/State:** —
- **Uses:** `ViewAsExitForm`, CSS module `view-as-banner.module.css`, cookie/preference resolvers from `./shared`

### ViewAsExitForm
- **Path:** `apps/app-shell-app/src/app/api/admin/view-as/ViewAsExitForm.tsx`
- **Kind:** react
- **Purpose:** Small POST form (client component) to exit "view as" mode, submitting current pathname as `returnTo`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `usePathname`, CSS module `view-as-banner.module.css`

### Page (auth callback, default export)
- **Path:** `apps/app-shell-app/src/app/auth/callback/page.tsx`
- **Kind:** page-level
- **Purpose:** OAuth callback route; renders `OAuthCallbackPage`.
- **Props:** none
- **Variants/State:** `dynamic = "force-dynamic"`
- **Uses:** `OAuthCallbackPage` from `@/app/components/auth/OAuthCallbackPage`

#### apps/app-shell-app/src/app/components

### CartPage
- **Path:** `apps/app-shell-app/src/app/components/CartPage.tsx`
- **Kind:** react
- **Purpose:** Two-step (cart review → payment) checkout page for WA-AAS subscription plans; checks session state, builds checkout URLs, and reports cart telemetry events.
- **Props:** `none` (reads `useSearchParams`)
- **Variants/State:** `CheckoutStep` (cart/payment), `SessionState` (loading/authenticated/guest), payment error state
- **Uses:** `@/lib/lucide-react` icons, `@/lib/api/micronaut`, `@/lib/checkoutProvider`, `@/lib/orders`, `@/lib/products`, platform-events reporters

### ControllerApp (default export)
- **Path:** `apps/app-shell-app/src/app/components/ControllerApp.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** Re-exports default `App` component from `@wa-aas/ui-kit/apps/app-shell-app/src/app/components/controller/App`.
- **Props:** n/a
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` controller App

### CookiePage
- **Path:** `apps/app-shell-app/src/app/components/CookiePage.tsx`
- **Kind:** react
- **Purpose:** Full cookie-policy legal page: many content sections (types of cookies, essential/analytics/functional cookie tables, preference toggles, contact info) rendered inside `LegalPageLayout`.
- **Props:** `none`
- **Variants/State:** static `sections` data array drives TOC + content
- **Uses:** `LegalPageLayout`, local `CheckItem`/`ChevronItem` helper components, `LegalPageTheme.module.css`

### DeferredLaunchpadShader
- **Path:** `apps/app-shell-app/src/app/components/DeferredLaunchpadShader.tsx`
- **Kind:** react
- **Purpose:** Defers loading/mounting the WebGL `LaunchpadShader` until idle time (via `requestIdleCallback`/timeout fallback) to avoid blocking initial render.
- **Props:** `none`
- **Variants/State:** `shouldRenderShader` local state
- **Uses:** dynamically imported `LaunchpadShader`

### HeroBackdrop
- **Path:** `apps/app-shell-app/src/app/components/HeroBackdrop.tsx`
- **Kind:** react
- **Purpose:** Absolutely-positioned decorative hero background image (with blur placeholder) plus a gradient overlay, marked `aria-hidden`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `next/image`, local hero asset, `homeHeroBackdropBlurDataUrl`

### HomePageV2
- **Path:** `apps/app-shell-app/src/app/components/HomePageV2.tsx`
- **Kind:** react (composed of several local sub-components: `Hero`, `ProductAreas`, `PlatformSection`, `AppGrid`, `RepoSection`, `Footer`)
- **Purpose:** Full marketing landing page for the WA-AAS shell: hero with workspace snapshot panel, product-area cards, platform-behavior cards, app entry-point grid, repo-coverage highlights, footer.
- **Props:** `none`
- **Variants/State:** static data arrays (`heroSignals`, `productAreas`, `systemCapabilities`, `repoHighlights`, `appCards`)
- **Uses:** `HomePageV2ClientEnhancements`, `HomePageV2Navbar`, `getPrimaryCustomerShellApps`, CSS modules

### HomePageV2ClientEnhancements
- **Path:** `apps/app-shell-app/src/app/components/HomePageV2ClientEnhancements.tsx`
- **Kind:** react
- **Purpose:** Client-only mount point for dynamically-loaded landing tracking pixel and cookie-consent banner.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** dynamically-imported `LanderCookieConsentBanner`, `LanderTrackingPixel` from `@wa-aas/public-ui`

### HomePageV2Navbar
- **Path:** `apps/app-shell-app/src/app/components/HomePageV2Navbar.tsx`
- **Kind:** react
- **Purpose:** Landing-page top nav: brand mark, section links, public nav dropdown groups, theme toggle, sign-in CTA, and a mobile menu panel.
- **Props:** `none`
- **Variants/State:** `theme` (light/dark), `mobileMenuOpen`
- **Uses:** `@wa-aas/app-shell/theme/sharedTheme`, `publicHomeDropdownGroups`, `@/lib/lucide-react`

### LaunchpadOnboardingSurvey
- **Path:** `apps/app-shell-app/src/app/components/LaunchpadOnboardingSurvey.tsx`
- **Kind:** react
- **Purpose:** Dismissible post-onboarding survey panel capturing "first job to be done", data readiness, team involvement, and next setup task; POSTs to backend and reports view/dismiss telemetry.
- **Props:** `{ show: boolean; recommendedWorkspaceId?; primaryGoal?; firstTaskLabel: string }`
- **Variants/State:** `visible`, form `state`, `status` (idle/submitting/submitted/error)
- **Uses:** `@wa-aas` onboarding essentials types, `fetchBackendApi`, platform-events reporters, `LaunchpadPage.module.css`

### LaunchpadPage
- **Path:** `apps/app-shell-app/src/app/components/LaunchpadPage.tsx`
- **Kind:** react
- **Purpose:** Large post-login home/launchpad screen: header, hero greeting, workspace owner watchlist, onboarding survey/resume/checklist cards, and grouped (healthy/degraded/planned) workspace app cards with recommended/preferred badges and launch links.
- **Props:** `LaunchpadPageProps` — `{ displayName; initialAuthenticated?; userCohort?; preferredWorkspaceId?; recommendedWorkspaceId?; profileDataStatus?; workspaceApps; onboardingPrimaryGoal?; showPostOnboardingSurvey?; showOnboardingResume?; onboardingResumeHref?; onboardingChecklist? }`
- **Variants/State:** extensive derived data (grouped cards by runtime status, ownerWatchlist, checklist progress); no local useState (pure derivation from props)
- **Uses:** `DeferredLaunchpadShader`, `FrontendHeader`, `LaunchpadOnboardingSurvey`, `SubAppTransitionLink`, `OnboardingMilestoneLink`, `OnboardingTooltip`, `@/app-shell/routes`, `@wa-aas/platform-contracts`

### LaunchpadShader
- **Path:** `apps/app-shell-app/src/app/components/LaunchpadShader.tsx`
- **Kind:** react
- **Purpose:** Animated WebGL canvas background shader (custom vertex/fragment GLSL) driving the launchpad's decorative ribbon/glow effect, reading colors/params from CSS custom properties and respecting reduced-motion and a shaders-disabled preference.
- **Props:** `none`
- **Variants/State:** returns `null` when `useShadersDisabledPreference()` is true; otherwise animates via `requestAnimationFrame`
- **Uses:** raw WebGL API, `useShadersDisabledPreference`, `LaunchpadShader.module.css`

### LegalPageLayout
- **Path:** `apps/app-shell-app/src/app/components/LegalPageLayout.tsx`
- **Kind:** layout
- **Purpose:** Shared shell for legal pages (privacy/terms/cookies/security): hero with back link/icon/title/meta pills, sticky TOC sidebar + mobile TOC, theme toggle, and content slot.
- **Props:** `LegalPageLayoutProps` — `{ backHref?; backLabel?; children; contentAfterSections?; description; heroCardStyle?; heroGlowStyle; heroIcon; metaItems; pageBackgroundStyle; title; tocItems; tocMarker?; tocTitle?; themeVariant? }`
- **Variants/State:** `themeVariant`: privacy | terms | cookies | security
- **Uses:** `LegalPageMobileToc`, `LegalPageToc`, `ThemeModeToggle`, `LegalPageTheme.module.css`

### LegalPageMobileToc
- **Path:** `apps/app-shell-app/src/app/components/LegalPageMobileToc.tsx`
- **Kind:** react
- **Purpose:** Collapsible mobile table-of-contents panel with toggle button and theme toggle, wrapping `LegalPageToc`.
- **Props:** `{ items: LegalTocItem[]; marker?: LegalTocMarker; title?: string }`
- **Variants/State:** `tocOpen` local state
- **Uses:** `LegalPageToc`, `ThemeModeToggle`

### LegalPageToc
- **Path:** `apps/app-shell-app/src/app/components/LegalPageToc.tsx`
- **Kind:** react
- **Purpose:** Table-of-contents nav for legal pages; highlights the active section via `IntersectionObserver` and syncs with the URL hash.
- **Props:** `{ items: LegalTocItem[]; marker?: LegalTocMarker; onNavigate?: () => void }`
- **Variants/State:** marker styles (`number` | `check` | chevron default); `activeId` via `useActiveLegalSection` hook
- **Uses:** `LegalPageTheme.module.css`

### OnboardingPage
- **Path:** `apps/app-shell-app/src/app/components/OnboardingPage.tsx`
- **Kind:** react
- **Purpose:** Very large multi-step (role/goals/workspace/security) post-signup onboarding wizard with autosave draft (local storage + backend), TOTP setup, recovery codes, workspace recommendation, and completion/skip flows.
- **Props:** `OnboardingPageProps` — `{ initialProfile?; initialStepTarget?; membershipContext?; securityContext }`
- **Variants/State:** many: `currentStep`, `formData`, `draftSaveState`, `mfaStatus`, `totpSetup`, `securityActionState`, `recoveryCodes`, etc.
- **Uses:** `@/app-shell/routes`, `@/app-shell/onboarding/essentials`, `@/app-shell/settings/features/account/api`, `Select` primitives, `DeferredLaunchpadShader`, `ThemeModeToggle`, platform-events reporters

### AppShellPageLoadingState / AppShellPanelLoadingState / CheckoutPanelLoadingState / CheckoutEmbedLoadingState / CheckoutPanelErrorState
- **Path:** `apps/app-shell-app/src/app/components/PageLoadingState.tsx`
- **Kind:** react (5 named exports, no default)
- **Purpose:** Family of loading/error state presets for shell routes (cart, auth callback, sign-in, reset-password, create-account, confirm-email, onboarding, checkout-success) plus generic panel loading and checkout embed/error states.
- **Props:** `AppShellPageLoadingState({ preset })`; `AppShellPanelLoadingState({ eyebrow, title, description, items, headingLevel? })`; `CheckoutPanelLoadingState({ title, description })`; `CheckoutEmbedLoadingState()` (`none`); `CheckoutPanelErrorState({ description, onRetry? })`
- **Variants/State:** `AppShellLoadingPreset` union of 8 presets
- **Uses:** `Card/CardContent` from ui-kit primitives, `@wa-aas/app-shell/components/workspace-loading-card` + `route-loading-panels`/`route-loading-types`

### PlatformEventsBootstrap
- **Path:** `apps/app-shell-app/src/app/components/PlatformEventsBootstrap.tsx`
- **Kind:** react
- **Purpose:** Invisible bootstrap component that lazily initializes tracking/platform-event/offline-support runtimes on idle, and reports shell bootstrap + navigation-viewed telemetry on pathname changes (patches `history.pushState`/`replaceState` to track SPA navigation).
- **Props:** `none`
- **Variants/State:** internal refs for bootstrap/navigation dedupe; `useBrowserPathname` custom hook
- **Uses:** dynamic imports of `@/app-shell/tracking/runtime`, `@/app-shell/platform-events/runtime`, `@/app-shell/offline/register`, `@/app/observability/platform-events`, `@/app/memory/shell-memory`

### PricingPage
- **Path:** `apps/app-shell-app/src/app/components/PricingPage.tsx`
- **Kind:** react
- **Purpose:** Full pricing page: monthly/yearly toggle, three plan cards (Starter/Professional/Enterprise) with feature lists, plan comparison table, trust badges, FAQ, and CTA section; routes to cart or sales contact on plan selection.
- **Props:** `none`
- **Variants/State:** `billingCycle` (monthly/yearly), `selectedPlan`
- **Uses:** `LanderCookieConsentBanner`, `LanderTrackingPixel` from `@wa-aas/public-ui`, `Badge` from ui-kit primitives, `@/lib/lucide-react`, platform-events reporters

### PrivacyPage
- **Path:** `apps/app-shell-app/src/app/components/PrivacyPage.tsx`
- **Kind:** react
- **Purpose:** Full privacy-policy legal page with many detailed sections (data collected, usage, sharing, security, retention, cookies, rights, international transfers, compliance) rendered via `LegalPageLayout`, using several local card sub-components.
- **Props:** `none`
- **Variants/State:** static `sections` data array
- **Uses:** `LegalPageLayout`, local `SubCard`/`HowWeUseCard`/`PrivacyRightCard`/`ComplianceCard`/`CheckItem`/`ChevronItem` helpers, `@/lib/lucide-react`

### PublicStartupLoading
- **Path:** `apps/app-shell-app/src/app/components/PublicStartupLoading.tsx`
- **Kind:** react
- **Purpose:** Full-screen branded loading state shown while resolving public page vs secure sign-in flow at startup.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicStartupLoading.module.css`

### RootClientEffects
- **Path:** `apps/app-shell-app/src/app/components/RootClientEffects.tsx`
- **Kind:** react
- **Purpose:** Root-level client-only wrapper that mounts `PlatformEventsBootstrap` and (in a Suspense boundary) `ScrollToTopOnLoad`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PlatformEventsBootstrap`, `ScrollToTopOnLoad` from `@wa-aas/ui-kit`

### ScrollReveal
- **Path:** `apps/app-shell-app/src/app/components/ScrollReveal.tsx`
- **Kind:** react
- **Purpose:** Generic scroll-triggered reveal wrapper using `IntersectionObserver` to set a `data-visible` attribute (with configurable direction/delay) for CSS-driven reveal animations.
- **Props:** `{ children: ReactNode; className?: string; delayMs?: number; direction?: RevealDirection }`
- **Variants/State:** exported `RevealDirection` enum (Left/Up/Right); `isVisible` local state
- **Uses:** —
