<!-- bucket 0011 -->

#### apps/app-shell-app/src/app/components (top-level)

### ScrollToTopOnLoad
- **Path:** `apps/app-shell-app/src/app/components/ScrollToTopOnLoad.tsx`
- **Kind:** react
- **Purpose:** Client component that patches history push/replaceState to track pathname, resets scroll restoration to manual on the home page and scrolls to top on load.
- **Props:** `none`
- **Variants/State:** local `location` state via internal `useBrowserLocation` hook
- **Uses:** —

### SecurityPage
- **Path:** `apps/app-shell-app/src/app/components/SecurityPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Renders the marketing "Security" legal page — hero, table-of-contents, and ~10 sections (infrastructure, encryption, access control, monitoring, incident response, disclosure, contact) built from a static `sections` array.
- **Props:** `none`
- **Variants/State:** local helper components `CheckList`, `PolicyCard` (soft variant)
- **Uses:** `LegalPageLayout` (ui-kit), `LegalPageTheme.module.css`, lucide icons

### ShellRouteTelemetry
- **Path:** `apps/app-shell-app/src/app/components/ShellRouteTelemetry.tsx`
- **Kind:** react (util-with-jsx)
- **Purpose:** Two headless telemetry components (`ShellRouteLoadFailureTelemetry`, `ShellRouteAccessDeniedTelemetry`) that fire shell route observability events on mount; render nothing.
- **Props:** `ShellRouteLoadFailureTelemetry: { pathname?; reason; errorName; errorMessage; digest }`; `ShellRouteAccessDeniedTelemetry: { pathname?; reason; surface; status; targetAppId; requiredPermissions }`
- **Variants/State:** resolves pathname via `usePathname()` when not passed
- **Uses:** `@/app/observability/platform-events`

### SubAppTransitionLink
- **Path:** `apps/app-shell-app/src/app/components/SubAppTransitionLink.tsx`
- **Kind:** react
- **Purpose:** Anchor/Link wrapper for cross-subapp navigation that writes operating-mode/user-cohort cookies, fires access-denied telemetry, and shows a page-transition overlay class on click.
- **Props:** `{ href: string; className?; style?; children; "aria-label"?; onNavigate?; documentNavigation?: boolean; operatingModePreference?; userCohortPreference?; routeAccessDeniedTelemetry?; "data-testid"? }`
- **Variants/State:** `documentNavigation` toggles plain `<a>` vs Next `<Link prefetch={false}>`
- **Uses:** Next `Link`, `@/app-shell/operating-mode/preference`, platform-events

### TermsOfServicePage
- **Path:** `apps/app-shell-app/src/app/components/TermsOfServicePage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Full Terms of Service legal page (definitions, billing, account, termination, etc.) built from a large static `sections` array with several presentational sub-components.
- **Props:** `none`
- **Variants/State:** local helpers `CheckItem`, `XItem`, `SubCard`, `DefinitionItem`, `WarningCard`, `TerminationCard`
- **Uses:** `LegalPageLayout` (ui-kit), `LegalPageTheme.module.css`, lucide icons

### ThemeModeToggle
- **Path:** `apps/app-shell-app/src/app/components/ThemeModeToggle.tsx`
- **Kind:** react
- **Purpose:** Light/dark theme toggle button; reads/writes stored theme preference and applies it to the document.
- **Props:** `{ className?: string }`
- **Variants/State:** `theme` state (`AppTheme`)
- **Uses:** —

### ToolsPage
- **Path:** `apps/app-shell-app/src/app/components/ToolsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Renders the in-app "Tools" catalog/launcher page; gates a tools-navigation unlock flag via effect.
- **Props:** `ToolsPageProps` (interface at line 392, exact fields not enumerated — page-level props object)
- **Variants/State:** `toolsNavigationUnlocked` boolean state
- **Uses:** —

#### apps/app-shell-app/src/app/components/auth

### AuthCriticalStyles
- **Path:** `apps/app-shell-app/src/app/components/auth/AuthCriticalStyles.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Emits an inline `<style>` block of critical CSS for auth pages to avoid FOUC.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### AuthInput
- **Path:** `apps/app-shell-app/src/app/components/auth/AuthInput.tsx`
- **Kind:** react
- **Purpose:** Styled forwardRef text input for auth forms with optional password-visibility toggle.
- **Props:** `AuthInputProps extends InputHTMLAttributes<HTMLInputElement>`
- **Variants/State:** `showPassword` local state for password fields
- **Uses:** —

### AuthLayout
- **Path:** `apps/app-shell-app/src/app/components/auth/AuthLayout.tsx`
- **Kind:** layout
- **Purpose:** Shared chrome/wrapper for authentication pages (sign-in, create account, etc.).
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** —

### ConfirmEmailPage
- **Path:** `apps/app-shell-app/src/app/components/auth/ConfirmEmailPage.tsx`
- **Kind:** page-level
- **Purpose:** Post-signup "confirm your email" screen with masked-email display and resend flow with cooldown.
- **Props:** `none`
- **Variants/State:** `emailForResend`, `resendState` (idle/…), `resendMessage`, `cooldownSeconds`
- **Uses:** —

### CreateAccountPage
- **Path:** `apps/app-shell-app/src/app/components/auth/CreateAccountPage.tsx`
- **Kind:** page-level
- **Purpose:** Multi-step account-creation form (account → setup), including invite-token resolution and Turnstile captcha token handling.
- **Props:** `none`
- **Variants/State:** `password`, `confirmPassword`, `setupStep`, `loading`, `errors`, `turnstileToken`, `inviteState`, `inviteSummary`
- **Uses:** —

### ForgotPasswordPage
- **Path:** `apps/app-shell-app/src/app/components/auth/ForgotPasswordPage.tsx`
- **Kind:** page-level
- **Purpose:** Password-reset request form with submit/sent/error states.
- **Props:** `none`
- **Variants/State:** `email`, `loading`, `sent`, `error`
- **Uses:** —

### OAuthCallbackPage
- **Path:** `apps/app-shell-app/src/app/components/auth/OAuthCallbackPage.tsx`
- **Kind:** page-level
- **Purpose:** Handles OAuth redirect callback — shows a stepped loading/error UI while the callback completes.
- **Props:** `none`
- **Variants/State:** `state` (`CallbackState`: loading/error/etc.), `currentStep`, `errorMessage`
- **Uses:** —

### ResetPasswordPage
- **Path:** `apps/app-shell-app/src/app/components/auth/ResetPasswordPage.tsx`
- **Kind:** page-level
- **Purpose:** Password-reset completion form validated by a URL token; shows ready/missing/invalid token states.
- **Props:** `none`
- **Variants/State:** `token`, `newPassword`, `confirmPassword`, `loading`, `complete`, `errors`, `tokenState`
- **Uses:** —

### SignInPage
- **Path:** `apps/app-shell-app/src/app/components/auth/SignInPage.tsx`
- **Kind:** page-level
- **Purpose:** Main sign-in form supporting password login, 2FA challenge, proxy/login error banners, and session bootstrap.
- **Props:** page props (component accepts an options object, e.g. return-to handling)
- **Variants/State:** `authenticated`, `sessionLoaded`, `password`, `twoFactorCode`, `twoFactorChallengeId`, `twoFactorMessage`
- **Uses:** —

### SocialButton
- **Path:** `apps/app-shell-app/src/app/components/auth/SocialButton.tsx`
- **Kind:** react
- **Purpose:** Generic OAuth provider button; also exports `GoogleIcon` and `GitHubIcon` SVG icon components.
- **Props:** `{ icon; label; onClick }`
- **Variants/State:** —
- **Uses:** —

### VerifyEmailResultPage
- **Path:** `apps/app-shell-app/src/app/components/auth/VerifyEmailResultPage.tsx`
- **Kind:** page-level
- **Purpose:** Shows the outcome of an email-verification link click (success/error/expired) with a countdown redirect; exports `ResultIcon` helper and `VerifyEmailStatus` type.
- **Props:** props include verification status (see `VerifyEmailResultPage(...)` signature)
- **Variants/State:** `countdown`
- **Uses:** —

#### apps/app-shell-app/src/app/components/backend

### AccountSwitcherContainer
- **Path:** `apps/app-shell-app/src/app/components/backend/AccountSwitcherContainer.tsx`
- **Kind:** react
- **Purpose:** Loads and renders the agency parent/child account switcher, handling switch-account requests and reloading the window on success.
- **Props:** `AccountSwitcherContainerProps` (includes `initialChildAccounts`)
- **Variants/State:** `children` (accounts list), `loading`, `switching`, `error`
- **Uses:** —

### AgencyConsolePanel
- **Path:** `apps/app-shell-app/src/app/components/backend/AgencyConsolePanel.tsx`
- **Kind:** react
- **Purpose:** Agency console settings panel — shows agency overview, lets admins create child accounts and invite child admins.
- **Props:** `AgencyConsolePanelProps`
- **Variants/State:** `overview`, `loading`, `error`, `newChildName`, `creatingChild`, `inviteEmail`, `invitingAdmin`
- **Uses:** —

### BackendHeader
- **Path:** `apps/app-shell-app/src/app/components/backend/BackendHeader.tsx`
- **Kind:** react
- **Purpose:** Authenticated app-shell top header/nav bar with mobile menu, user menu, notifications, payments dropdown, and theme toggle.
- **Props:** `BackendHeaderProps`
- **Variants/State:** `mobileMenuOpen`, `userMenuOpen`, `notificationsOpen`, `paymentsMenuOpen`, `mobilePaymentsExpanded`, `theme`
- **Uses:** —

### BackendLayout
- **Path:** `apps/app-shell-app/src/app/components/backend/BackendLayout.tsx`
- **Kind:** layout
- **Purpose:** Wraps authenticated backend pages with the shared header/shell chrome.
- **Props:** `BackendLayoutProps`
- **Variants/State:** —
- **Uses:** —

### CompanySettingsPanel
- **Path:** `apps/app-shell-app/src/app/components/backend/CompanySettingsPanel.tsx`
- **Kind:** react (large, 2168 lines)
- **Purpose:** Company/organization settings workspace — custom domain setup, DNS readiness/status, managed-site DNS records, front-end preview management, and general field editing.
- **Props:** component-local (field/panel props); several helper prop types (`FieldElementProps`)
- **Variants/State:** many local states across domain readiness, DNS status tone (success/error/pending), preview data
- **Uses:** local `Field` helper

### ProfileIntegrationsWorkspace
- **Path:** `apps/app-shell-app/src/app/components/backend/ProfileIntegrationsWorkspace.tsx`
- **Kind:** react (large, 1659 lines)
- **Purpose:** Profile-level integrations workspace — connect/manage third-party integrations, sync settings, connection-method and permission-scope badges, catalog browsing.
- **Props:** `ProfileIntegrationsWorkspaceProps`
- **Variants/State:** `SyncSettingsState`, `IntegrationCatalogUrlState`; local `SectionCard`, `Toggle`, `SettingRow`, `ConnectionMethodBadge`, `PermissionScopeBadge` helpers
- **Uses:** —

### ProfilePage
- **Path:** `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`
- **Kind:** react (very large, 5938 lines, page-level)
- **Purpose:** Full user profile/account settings page — account form, preferences, theme, sectioned navigation (`SectionId`), local-storage preference persistence.
- **Props:** `ProfilePageProps`
- **Variants/State:** `ProfileData`, `AccountFormValues`; section-id routing via URL
- **Uses:** —

### TeamDnsManagementPage
- **Path:** `apps/app-shell-app/src/app/components/backend/TeamDnsManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Thin page wrapper for team DNS management (39 lines).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### TeamPage
- **Path:** `apps/app-shell-app/src/app/components/backend/TeamPage.tsx`
- **Kind:** react (large, 2202 lines, page-level)
- **Purpose:** Team management page — member list, roles, invites, credential providers, stats; includes `StatCard`, `SummaryCard`, `RolePill` presentational helpers.
- **Props:** `TeamPageProps`
- **Variants/State:** `TeamTab` parsed from URL, role-privilege checks, pending-invite detection
- **Uses:** —

### TeamSecurityPanel
- **Path:** `apps/app-shell-app/src/app/components/backend/TeamSecurityPanel.tsx`
- **Kind:** react
- **Purpose:** Organization security dashboard panel — compliance programs, security/telemetry overview, platform event health/recent feed.
- **Props:** `none`
- **Variants/State:** `securityOverview`, `organizationAdmin`, `securityInsights`, `organizationTelemetry`, `platformEventHealth`, `platformEventRecent`
- **Uses:** —

#### apps/app-shell-app/src/app/components/checkout

### AuthorizeNetCheckoutPanel
- **Path:** `apps/app-shell-app/src/app/components/checkout/AuthorizeNetCheckoutPanel.tsx`
- **Kind:** react
- **Purpose:** Checkout panel for the Authorize.Net payment provider; loads a checkout session and submits payment.
- **Props:** `{ productSlug: string }`
- **Variants/State:** `loading`, `submitting`, `error`, `checkout`
- **Uses:** —

### CheckoutProviderPanel
- **Path:** `apps/app-shell-app/src/app/components/checkout/CheckoutProviderPanel.tsx`
- **Kind:** react
- **Purpose:** Router/wrapper component that selects and renders the active payment provider's checkout panel.
- **Props:** provider-selection props (`Props` type, incl. product slug and provider)
- **Variants/State:** —
- **Uses:** the other checkout panels in this directory

### PaddleCheckoutPanel
- **Path:** `apps/app-shell-app/src/app/components/checkout/PaddleCheckoutPanel.tsx`
- **Kind:** react
- **Purpose:** Checkout panel for Paddle; dynamically loads the Paddle script and opens its overlay checkout.
- **Props:** `{ productSlug: string }`
- **Variants/State:** `loading`, `opening`, `error`, `checkout`
- **Uses:** —

### SezzleCheckoutPanel
- **Path:** `apps/app-shell-app/src/app/components/checkout/SezzleCheckoutPanel.tsx`
- **Kind:** react
- **Purpose:** Checkout panel for Sezzle BNPL; loads checkout session and redirects to Sezzle.
- **Props:** `{ productSlug: string }`
- **Variants/State:** `loading`, `redirecting`, `error`, `checkout`
- **Uses:** —

### SquareCheckoutPanel
- **Path:** `apps/app-shell-app/src/app/components/checkout/SquareCheckoutPanel.tsx`
- **Kind:** react
- **Purpose:** Checkout panel for Square; loads checkout session and redirects to Square-hosted checkout.
- **Props:** `{ productSlug: string }`
- **Variants/State:** `loading`, `redirecting`, `error`, `checkout`
- **Uses:** —

### WhopCheckoutPanel
- **Path:** `apps/app-shell-app/src/app/components/checkout/WhopCheckoutPanel.tsx`
- **Kind:** react
- **Purpose:** Checkout panel for Whop; loads checkout session and handles payment redirect/flow.
- **Props:** `Props` incl. product slug
- **Variants/State:** `loading`, `error`, `checkout`
- **Uses:** —

#### apps/app-shell-app/src/app/components/controller

### App (controller)
- **Path:** `apps/app-shell-app/src/app/components/controller/App.tsx`
- **Kind:** react (page-level, default export)
- **Purpose:** Root of a standalone "controller" demo app that composes the car cockpit / keyboard / PS5 controller / phone widgets.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CarCockpit`, `KeyboardKeys`, `PS5Controller`, `Phone`

### NextApp (controller)
- **Path:** `apps/app-shell-app/src/app/components/controller/NextApp.tsx`
- **Kind:** react (default export, thin wrapper)
- **Purpose:** Client-only Next.js entry that renders the controller `App`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `App`

### CarCockpit
- **Path:** `apps/app-shell-app/src/app/components/controller/components/CarCockpit.tsx`
- **Kind:** react
- **Purpose:** Interactive simulated car cockpit UI — steering wheel, pedals, gear shifter, buttons — driven entirely by local state.
- **Props:** `none`
- **Variants/State:** `wheelRotation`, `gasPedal`, `brakePedal`, `clutchPedal`, `isDraggingWheel`, `activeButton`, `shiftGear`
- **Uses:** —

### KeyboardKeys
- **Path:** `apps/app-shell-app/src/app/components/controller/components/KeyboardKeys.tsx`
- **Kind:** react
- **Purpose:** Simulated keyboard/mouse input visualizer; also exports a local `Key` helper for individual key rendering.
- **Props:** `none` (root); `Key` takes `KeyProps` (`label`, `pressed`, `onPress`, `width`, `height`)
- **Variants/State:** `pressedKeys`, `mouseButtons`, `scrolling`, `macroKeys`
- **Uses:** —

### PS5Controller
- **Path:** `apps/app-shell-app/src/app/components/controller/components/PS5Controller.tsx`
- **Kind:** react
- **Purpose:** Simulated PS5 gamepad UI with draggable analog sticks, triggers, and touchpad.
- **Props:** `none`
- **Variants/State:** `activeButton`, `leftStickPos`, `rightStickPos`, `leftTrigger`, `rightTrigger`, `draggingStick`, `touchpadActive`
- **Uses:** —

### Phone
- **Path:** `apps/app-shell-app/src/app/components/controller/components/Phone.tsx`
- **Kind:** react
- **Purpose:** Simulated phone UI (power, volume, brightness, home button, touch, app screen) for the controller demo.
- **Props:** `none`
- **Variants/State:** `isPoweredOn`, `volume`, `brightness`, `homePressed`, `touchPosition`, `activeApp`
- **Uses:** —
