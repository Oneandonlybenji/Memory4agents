# Component index — `apps/app-shell-app`

_Original snapshot: 967 source files across 25 bucket(s); 966 catalogued entries._

[← master index](../INDEX.md)

> **Disposition (2026-07-24): retained historical catalogue.** A current ignored-file-aware scan (`rg --files apps/app-shell-app -g '*.tsx' -g '*.astro'`) finds 991 source files. This snapshot contains 964 unique explicit paths; 962 still exist and 2 no longer do. The descriptions remain useful historical context, but this file is not a current completeness claim or an actionable component backlog. Its recorded generator and assembler are absent; the current app-owned component-directory inventory is [`design_system/checklists/app-components/app-shell-app-components.md`](../../../../../design_system/checklists/app-components/app-shell-app-components.md).

---

<!-- bucket 0000 -->

#### apps/app-shell-app/content/email-templates/emails

### BillingReceiptEmail
- **Path:** `apps/app-shell-app/content/email-templates/emails/BillingReceiptEmail.tsx`
- **Kind:** react
- **Purpose:** React-Email template rendering a payment/billing receipt with plan, amount, invoice, and a manage-billing CTA.
- **Props:** `{ recipientName?: string; planName: string; amountLabel: string; billingCycle: string; invoiceId: string; paymentDateLabel?: string; paymentMethodLabel?: string; invoiceUrl?: string; manageBillingUrl: string; appName?: string }`
- **Variants/State:** none (stateless template)
- **Uses:** `EmailLayout`, `InfoPanel`, `DetailRow`, `PrimaryButton`, `ActionLink` from `./_components`

### ConfirmEmail
- **Path:** `apps/app-shell-app/content/email-templates/emails/ConfirmEmail.tsx`
- **Kind:** react
- **Purpose:** Standalone (non-shared-layout) React-Email template asking the recipient to confirm their email address.
- **Props:** `{ confirmationUrl: string; expirationLabel: string; appName?: string; recipientName?: string }`
- **Variants/State:** none
- **Uses:** raw `@react-email/components` (Html/Body/Container/Section/Heading/Button/Link/Hr/Text) — does not use `_components.tsx` layout helpers

#### apps/app-shell-app/content/email-templates/emails (continued)

### LoginAlertEmail
- **Path:** `apps/app-shell-app/content/email-templates/emails/LoginAlertEmail.tsx`
- **Kind:** react
- **Purpose:** Security-alert email notifying the user of a new sign-in, with device/time/location detail rows and a review-security CTA.
- **Props:** `{ recipientName?: string; deviceLabel: string; signInTimeLabel?: string; locationLabel?: string; securityUrl?: string; appName?: string }`
- **Variants/State:** none
- **Uses:** `EmailLayout`, `InfoPanel`, `DetailRow`, `PrimaryButton` from `./_components`

### ResetPasswordEmail
- **Path:** `apps/app-shell-app/content/email-templates/emails/ResetPasswordEmail.tsx`
- **Kind:** react
- **Purpose:** Password-reset email with reset CTA and fallback plain-text link.
- **Props:** `{ resetUrl: string; expirationLabel: string; recipientName?: string; appName?: string }`
- **Variants/State:** none
- **Uses:** `EmailLayout`, `PrimaryButton`, `ActionLink` from `./_components`

### TeamInviteEmail
- **Path:** `apps/app-shell-app/content/email-templates/emails/TeamInviteEmail.tsx`
- **Kind:** react
- **Purpose:** Workspace invitation email showing inviter, org/workspace roles, and an accept-invitation CTA.
- **Props:** `{ inviteUrl: string; workspaceName: string; organizationName: string; inviterName: string; organizationRole: string; workspaceRole: string; recipientEmail?: string; appName?: string }`
- **Variants/State:** none
- **Uses:** `EmailLayout`, `InfoPanel`, `PrimaryButton`, `ActionLink` from `./_components`

### TwoFactorCodeEmail
- **Path:** `apps/app-shell-app/content/email-templates/emails/TwoFactorCodeEmail.tsx`
- **Kind:** react
- **Purpose:** 2FA email displaying a large formatted verification code with expiry notice.
- **Props:** `{ code: string; expirationLabel: string; recipientName?: string; appName?: string }`
- **Variants/State:** none
- **Uses:** `EmailLayout`, `CodeBlock` from `./_components`

### WeeklyReportEmail
- **Path:** `apps/app-shell-app/content/email-templates/emails/WeeklyReportEmail.tsx`
- **Kind:** react
- **Purpose:** Digest email rendering a summary, an optional metrics table, and optional highlight bullets for a workspace's weekly report, plus an open-report CTA.
- **Props:** `{ reportUrl: string; periodLabel: string; recipientName?: string; summary?: string; highlights?: string[]; metrics?: { label: string; value: string }[]; appName?: string }`
- **Variants/State:** conditionally renders metrics/highlights panels only when non-empty after trimming
- **Uses:** `EmailLayout`, `InfoPanel`, `DetailRow`, `PrimaryButton` from `./_components`

### WelcomeOnboardingEmail
- **Path:** `apps/app-shell-app/content/email-templates/emails/WelcomeOnboardingEmail.tsx`
- **Kind:** react
- **Purpose:** Post-signup email prompting the user to finish onboarding, showing workspace/plan detail rows and a continue CTA.
- **Props:** `{ onboardingUrl: string; recipientName?: string; workspaceName: string; recommendedWorkspace?: string; planName?: string; appName?: string }`
- **Variants/State:** none
- **Uses:** `EmailLayout`, `InfoPanel`, `DetailRow`, `PrimaryButton` from `./_components`

### _components (email shared layout kit)
- **Path:** `apps/app-shell-app/content/email-templates/emails/_components.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Shared React-Email building blocks (layout wrapper, buttons, info panels, code block, detail rows, links) plus style constants used by all the transactional email templates in this directory.
- **Props:** exports several small components: `EmailLayout{preview,title,children,appName?,footerNote?}`, `PrimaryButton{href,children}`, `InfoPanel{children}`, `DetailRow{label,value}`, `CodeBlock{code}`, `ActionLink{href,children}`; plus `greeting(recipientName?)` helper and shared style constants/`defaultAppName`.
- **Variants/State:** none
- **Uses:** raw `@react-email/components` primitives (Html/Body/Container/Section/Heading/Hr/Link/Preview/Text/Button)

#### apps/app-shell-app/content/email-templates/src

### serialize (EmailBlockView / EmailDocumentView / EmailBlocksPreview)
- **Path:** `apps/app-shell-app/content/email-templates/src/builder/serialize.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Converts a drag-and-drop email "block tree" (the visual email builder's document model) into React-Email JSX for HTML export, plain-text extraction, and a DOM live-preview variant used inside the editor canvas. Handles per-block types (text, image, button, divider, columns, social row, spacer, etc.) via an internal `BlockView` renderer keyed by block styles/theme.
- **Props:** `EmailBlockView{block: EmailBlock, theme: EmailTheme}`; `EmailDocumentView{doc: EmailDocument}`; `EmailBlocksPreview{doc: EmailDocument}`; also exports `renderEmailText(doc)` and async `renderEmailDocument(doc): Promise<RenderedEmail>`.
- **Variants/State:** stateless; branches per `block.type` and per `doc.footer.enabled`
- **Uses:** `@react-email/components` (Body/Button/Column/Container/Hr/Heading/Html/Head/Img/Link/Preview/Row/Section/Text), `@react-email/render`

### renderers (transactional email render functions)
- **Path:** `apps/app-shell-app/content/email-templates/src/renderers.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Async wrapper functions (one per template: confirm, team-invite, 2FA code, login alert, reset password, welcome onboarding, billing receipt, weekly report) that render the corresponding email component to `{ html, text }` for the send service.
- **Props:** each `render<Name>Email(input: <Name>EmailProps): Promise<{html, text}>` — no JSX props of its own
- **Variants/State:** none
- **Uses:** all templates in `../emails/*`, `@react-email/render`

#### apps/app-shell-app/mobile-app

### App (mobile command center)
- **Path:** `apps/app-shell-app/mobile-app/src/app/src/App.tsx`
- **Kind:** react
- **Purpose:** Root Expo/React Native screen for the WA-AAS mobile app; shows a header with sync/sign-out actions, a workspace launch grid (`mobileWorkspaces`) that deep-links into the web shell via `Linking.openURL`, and pull-to-refresh registry sync.
- **Props:** `none` (default-exported root component, no props)
- **Variants/State:** local `launchError` state; derives light/dark `theme`/`styles` from `useColorScheme`; auth state via `useAuth()` (signed-in/out branches); registry connection state via `useShellRegistry`; ready-vs-watch workspace counts computed from `mobileWorkspaces`.
- **Uses:** React Native primitives (`ActivityIndicator`, `Pressable`, `RefreshControl`, `ScrollView`, `SafeAreaView`), `expo-status-bar`, local `useAuth`/`useShellRegistry` hooks, `mobileWorkspaces`/`mobileActions` data, `buildLaunchUrl`/`getWebOrigin` config helpers

#### apps/app-shell-app/platform/app-shell (top level)

### component-coverage stories (CoverageMatrix / SharedRuntimeAndChrome)
- **Path:** `apps/app-shell-app/platform/app-shell/component-coverage.stories.tsx`
- **Kind:** react
- **Purpose:** Storybook meta file that renders a static coverage matrix (grouped lists of app-shell component/contract names) documenting which shared shell pieces are covered, for Chromatic snapshotting in light/dark modes.
- **Props:** `none`
- **Variants/State:** none; static `appShellCoverageGroups` data
- **Uses:** plain inline-styled `<main>`/`<section>` — no design-system imports

#### apps/app-shell-app/platform/app-shell/src/components

### AppShellTooltip
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/app-shell-tooltip.tsx`
- **Kind:** react
- **Purpose:** Thin wrapper around the ui-kit Tooltip primitives that renders children plain when `content`/`disabled` is falsy, otherwise wraps them in a positioned tooltip.
- **Props:** `{ content: ReactNode; side?; align?; disabled?: boolean; children: ReactNode }`
- **Variants/State:** `side`/`align` positioning variants (default top/center)
- **Uses:** `Tooltip`, `TooltipContent`, `TooltipTrigger` from `@wa-aas/ui-kit/primitives`

### GlobalSearchPalette
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/global-search-palette.tsx`
- **Kind:** react
- **Purpose:** Shell-wide `mod+k` command palette wired to federated search providers (chat/CRM/projects); groups results by app, tracks recents in storage, records non-PII selection analytics, and navigates cross-app via absolute hrefs.
- **Props:** `{ providers?: readonly SearchProvider[]; onNavigate?: (href) => void; title?: string; description?: string; placeholder?: string; emptyLabel?: string }`
- **Variants/State:** `open` boolean, `recents` list loaded lazily on open; registers a shell-scope hotkey via `useHotkey`
- **Uses:** `WorkspaceCommandPalette`, `SHELL_SEARCH_PROVIDERS`, `useHotkey` (`@wa-aas/hotkeys/react`), recents helpers, `@wa-aas/search-contract`

### route-data-state (WorkspaceRouteDataState + helpers)
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/route-data-state.tsx`
- **Kind:** react
- **Purpose:** Generic per-route data-state panel (loading/slow-loading/stale/empty/error/degraded) with icon, retry button, and status-derivation helpers used by route components to render consistent empty/error states.
- **Props:** `WorkspaceRouteDataStateProps` — `{ title: string; description?; status?; children?; className?; compact?; loadingConfig?; loadingTheme?; retryLabel?; onRetry?; emptyState?; staleState?; errorState?; degradedState?; loading?; slowLoading?; stale?; empty?; degraded?; error?: unknown }`
- **Variants/State:** `WorkspaceRouteDataStatus` = ready | loading | slow-loading | stale | empty | error | degraded; exports `resolveWorkspaceRouteDataStatus`, `hasRouteDataError`, `getRouteDataErrorMessage` as pure helpers
- **Uses:** `WorkspaceRouteLoadingState` (route-loading-panels), lucide icons (AlertTriangle/ArchiveX/Info/RefreshCw/WifiOff)

### route-loading-panels (WorkspaceRouteLoadingPanel / -State / -Screen / Creative* variants)
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/route-loading-panels.tsx`
- **Kind:** react
- **Purpose:** Family of route-level loading/error panel components (generic workspace variants and creative-app-specific variants) built on the shared `WorkspaceLoadingScreen`/`Card` primitives, with ASCII-pattern accents.
- **Props:** multiple; e.g. `WorkspaceRouteLoadingPanel`, `WorkspaceRouteLoadingState`, `WorkspaceRouteLoadingScreen`, `CreativeWorkspaceLoadingPanel`, `CreativeWorkspaceErrorPanel`, `CreativeRouteLoadingState`, `CreativeWorkspaceLoadingScreen`
- **Variants/State:** generic vs "Creative" themed variants
- **Uses:** `WorkspaceLoadingScreen`, `Card`/`CardContent` (ui-kit), `route-loading-config`, `CreativeLoadingSupport`

### route-loading-state (barrel re-export)
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/route-loading-state.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Pure re-export barrel exposing the Creative route-loading components/types from `route-loading-panels.tsx` under a stable import path.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `route-loading-panels`

### route-loading-support (WorkspaceRouteLoadingSupport + card bodies)
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/route-loading-support.tsx`
- **Kind:** react
- **Purpose:** Staged/animated loading-support panel (progress items, palette resolution) plus generic and Creative-specific "loading card body" renderers, used inside the route loading screens.
- **Props:** `WorkspaceRouteLoadingSupport`, `WorkspaceRouteLoadingCardBody`, `CreativeWorkspaceLoadingCardBody`, `CreativeLoadingSupport` — each takes staged item/config props (not fully enumerated)
- **Variants/State:** uses `useEffect`/`useState` to progress through stages over time
- **Uses:** `WorkspaceLoadingCard`

### StableLoadingFallback
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/stable-loading-fallback.tsx`
- **Kind:** react
- **Purpose:** Wraps children with a "stable loading gate" hook so a brief route-loading flash doesn't render, falling back to `WorkspaceRouteLoadingState` only once loading is confirmed stable.
- **Props:** `{ children: ReactNode, ...gate options }`
- **Variants/State:** delegates to `useStableLoadingGate`
- **Uses:** `useStableLoadingGate`, `WorkspaceRouteLoadingState`

### WorkspaceAppFrame
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/workspace-app-frame.tsx`
- **Kind:** layout
- **Purpose:** Shared per-subapp shell layout (sidebar + collapsible nav + header) used by success/legal/product/tech and other workspace surfaces; persists sidebar-collapsed state to storage and adapts to mobile via `useMobileNavigationOverlay`.
- **Props:** `WorkspaceAppFrameProps` (nav items, brand, storageKey, render-link/collapsed-tooltip callbacks, children, etc.)
- **Variants/State:** collapsed/expanded sidebar (persisted), mobile overlay nav vs desktop rail
- **Uses:** `LaunchpadBrand` (ui-kit), `WorkspaceSidebar`, `useMobileNavigationOverlay`, `DEVICE_SURFACE_MEDIA_QUERIES`, lucide `ChevronRight`/`Menu`

### WorkspaceCommandPaletteFixture
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/workspace-command-palette.fixture.tsx`
- **Kind:** react
- **Purpose:** Storybook/test fixture wrapping `WorkspaceCommandPalette` with sample items (file/search/settings) for isolated rendering.
- **Props:** fixture-specific wrapper props around `WorkspaceCommandPalette`
- **Variants/State:** static fixture items (`workspaceCommandPaletteFixtureItems`)
- **Uses:** `WorkspaceCommandPalette`, lucide (`FileText`, `Search`, `Settings`)

### WorkspaceCommandPalette
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/workspace-command-palette.tsx`
- **Kind:** react
- **Purpose:** Generic command-palette dialog (search input, grouped results, empty state) that backs both the global search palette and other command menus in the shell.
- **Props:** `WorkspaceCommandPaletteProps` — `{ open, onClose, title?, description?, placeholder?, emptyLabel?, items: WorkspaceCommandPaletteItem[], providers?, onResultSelect? }`; item shape `WorkspaceCommandPaletteItem{ id, label, description?, section?, keywords?, onSelect }`
- **Variants/State:** grouped-by-section rendering via internal `groupItems`/`normalizeQuery`
- **Uses:** `CommandDialog`, `CommandEmpty`, `CommandGroup`, `CommandInput`, `CommandItem` (ui-kit command primitives)

### WorkspaceLoaderBar
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/workspace-loader-bar.tsx`
- **Kind:** react
- **Purpose:** WebGL shader-driven animated loading bar (custom vertex/fragment shaders) with a "default" and "creative" tone, respecting a shaders-disabled user preference.
- **Props:** `{ tone?: "default" | "creative"; ... }` (exact prop list not fully enumerated; large file)
- **Variants/State:** `default` | `creative` tone; falls back when `useShadersDisabledPreference` is true
- **Uses:** raw WebGL (`createShader`/`createProgram`), `useShadersDisabledPreference`

### WorkspaceLoadingAsciiPattern
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/workspace-loading-ascii-pattern.tsx`
- **Kind:** react
- **Purpose:** Deterministic, seeded ASCII-art decorative pattern generator rendered behind loading screens, themed per app context (chat/creative/crm/finance/game/etc.) via a seeded RNG.
- **Props:** `WorkspaceLoadingAsciiPatternProps` — includes a `tone`/context input
- **Variants/State:** `WorkspaceAsciiPatternTone` union (chat, creative, crm, finance, game, …); marks/seed derived via `hashString`/`createRandom`
- **Uses:** — (pure canvas/DOM pattern, no design-system imports)

### WorkspaceLoadingCard / WorkspaceLoadingScreen
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/workspace-loading-card.tsx`
- **Kind:** react
- **Purpose:** Card-shaped loading indicator combining a progress bar (default or "creative" shader variant), an ASCII pattern backdrop, and a list of loading "items" (label/value pairs), with configurable heading level and ARIA live-region mode.
- **Props:** `WorkspaceLoadingCardProps` — `{ items?: WorkspaceLoadingItem[]; headingLevel?: 1|2|3; liveRegionMode?: "off"|"polite"|"assertive"; ... }`; `WorkspaceLoadingScreenProps extends WorkspaceLoadingCardProps`
- **Variants/State:** `WorkspaceLoadingBarVariant` = default | creative
- **Uses:** `Card`, `CardContent` (ui-kit), `WorkspaceLoadingAsciiPattern`, `WorkspaceLoaderBar`

### WorkspaceShellLoadingLayout
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/workspace-shell-loading.tsx`
- **Kind:** layout
- **Purpose:** Minimal top-level loading shell (brand + menu icon header + offline status notice) shown while the full app shell boots.
- **Props:** `WorkspaceShellLoadingLayoutProps` — `{ children: ReactNode; ... }`
- **Variants/State:** —
- **Uses:** `LaunchpadBrand` (ui-kit), `AppRouteStatusNotice`, lucide `Menu`

### WorkspaceSidebar
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx`
- **Kind:** react
- **Purpose:** The main collapsible left-nav sidebar shared across workspace app frames: groups nav items into sections, tracks active route/section, renders collapsed-state tooltips and initials avatars.
- **Props:** `WorkspaceSidebarProps` — nav items (`WorkspaceSidebarNavItem[]`), `sections?: WorkspaceSidebarSection[]`, custom render-link/collapsed-tooltip callbacks, collapsed state, etc.
- **Variants/State:** collapsed vs expanded; active-item/section detection (`isItemActive`/`isSectionActive`/`getActiveSectionId`)
- **Uses:** — (uses local icon-component typing `WorkspaceSidebarIcon`)

### WorkspaceSubAppLoading
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/workspace-subapp-loading.tsx`
- **Kind:** react
- **Purpose:** Per-subapp loading screen that builds default staged items/labels from a workspace/route name and renders them via `WorkspaceRouteLoadingPanel` inside the shell loading layout.
- **Props:** `WorkspaceSubAppLoadingProps`
- **Variants/State:** default stage/item generation via `getDefaultItems`/`getDefaultStages`
- **Uses:** `WorkspaceRouteLoadingPanel`, `WorkspaceShellLoadingLayout`, `WorkspaceLoadingItem` type

### WorkspaceThemeBootstrapScript
- **Path:** `apps/app-shell-app/platform/app-shell/src/components/workspace-theme-bootstrap.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Renders a Next.js `<Script>` tag injecting the inline theme-bootstrap JS (`WORKSPACE_THEME_BOOTSTRAP_SCRIPT`) to set dark/light mode before hydration and avoid FOUC.
- **Props:** `{ id?: string }`
- **Variants/State:** —
- **Uses:** `next/script`, `WORKSPACE_THEME_BOOTSTRAP_SCRIPT`

#### apps/app-shell-app/platform/app-shell/src/hooks & src/next & src/offline

### useShellRouteState / ShellRouteStateProvider
- **Path:** `apps/app-shell-app/platform/app-shell/src/hooks/useShellRouteState.tsx`
- **Kind:** hook / context-provider
- **Purpose:** Fetches and provides the shell's current route/session state (idle/loading/ready/error) over context, backing offline/route-gate logic across subapps.
- **Props:** `ShellRouteStateHookOptions` for the hook; `ShellRouteStateProvider{children}` for the context provider
- **Variants/State:** `ShellRouteStateStatus` = idle | loading | ready | error; `DEFAULT_ROUTE_STATE` fallback value
- **Uses:** React context (`createContext`/`useContext`)

### BuiltinAppError
- **Path:** `apps/app-shell-app/platform/app-shell/src/next/builtin-app-error.tsx`
- **Kind:** page-level
- **Purpose:** Next.js built-in `error.tsx`-style fallback page shown for unhandled app errors (force-dynamic), minimal inline-styled markup.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** — (no imports)

### BuiltinGlobalError
- **Path:** `apps/app-shell-app/platform/app-shell/src/next/builtin-global-error.tsx`
- **Kind:** page-level
- **Purpose:** Next.js `global-error.tsx` root boundary rendering a full `<html>/<body>` fallback with a reset action when a top-level render error occurs.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** — (no imports beyond React runtime)

### AppRouteStatusNotice
- **Path:** `apps/app-shell-app/platform/app-shell/src/offline/AppRouteStatusNotice.tsx`
- **Kind:** react
- **Purpose:** Reads an app-route-state cookie and offline-mode preference to render a dismissible notice banner (e.g. "offline mode enabled") in the shell chrome.
- **Props:** `none` (self-contained; reads cookie/state internally)
- **Variants/State:** derives `AppRouteState` from cookie via `resolveAppRouteStatusNotice`; internal hook `useAppRouteStatusNotice`
- **Uses:** lucide `AlertTriangle`, `routePolicy`/`preference` offline helpers

### routeStateBoundary (ShellRouteStateBoundary / ShellWriteActionGuard / RequireLiveSession / ReadOnlyOfflineBoundary)
- **Path:** `apps/app-shell-app/platform/app-shell/src/offline/routeStateBoundary.tsx`
- **Kind:** react / context-provider
- **Purpose:** Family of guard/boundary components gating write actions and requiring a live session when the shell is offline or degraded, including a write-action notice and a read-only offline boundary wrapper.
- **Props:** several: `ShellRouteStateBoundaryProps`, `ShellWriteActionGuardOptions`, `ShellWriteActionGuardProps`, plus components `ShellWriteActionNotice`, `ShellWriteActionGuard`, `RequireLiveSession`, `ReadOnlyOfflineBoundary`
- **Variants/State:** `ShellWriteActionGuardReason` union; `resolveShellWriteActionGuardState` pure helper
- **Uses:** lucide `AlertTriangle`/`Lock`/`WifiOff`

#### apps/app-shell-app/platform/department-chat/src

### Composer
- **Path:** `apps/app-shell-app/platform/department-chat/src/Composer.tsx`
- **Kind:** react
- **Purpose:** Text input + send button for composing a department-chat message.
- **Props:** `{ disabled?: boolean; placeholder?: string; onSend: (text: string) => void }`
- **Variants/State:** local input-value state via `useState`
- **Uses:** lucide `Send`

### DepartmentChatPanel
- **Path:** `apps/app-shell-app/platform/department-chat/src/DepartmentChatPanel.tsx`
- **Kind:** react
- **Purpose:** Embeddable floating team-chat panel scoped to a department (e.g. finance), connecting to the managed realtime client, listing messages, and toggling open/closed via a chat bubble button.
- **Props:** `DepartmentChatPanelProps` — `{ department: DepartmentDescriptor | DepartmentId }`
- **Variants/State:** `LoadState` = idle | loading | ready | error; open/closed panel toggle
- **Uses:** `useManagedRealtimeClient` (`@wa-aas/realtime/react`), `RealtimeMessage`, `CHAT_REALTIME_EVENTS` (`@wa-aas/contracts/chat-events`), lucide `MessageCircle`/`X`, local `Composer`/`MessageRow`

### MessageRow
- **Path:** `apps/app-shell-app/platform/department-chat/src/MessageRow.tsx`
- **Kind:** react
- **Purpose:** Renders a single department-chat message row with a formatted timestamp.
- **Props:** `{ message: DepartmentChatMessage }`
- **Variants/State:** —
- **Uses:** local `types.DepartmentChatMessage`

#### apps/app-shell-app/platform/hotkeys/src

### HotkeyScope / useHotkey / useHotkeyDirectory / ShortcutHelpOverlay
- **Path:** `apps/app-shell-app/platform/hotkeys/src/react.tsx`
- **Kind:** react / hook / context-provider
- **Purpose:** React bindings for the shared hotkeys system: a scope-provider component, a `useHotkey` registration hook, a `useHotkeyDirectory` hook listing all registered shortcuts, and a `ShortcutHelpOverlay` component (always mounted per app Layout) that displays them.
- **Props:** `HotkeyScopeProps{scope, children}`; `UseHotkeyOptions` (hotkey combo/handler/scope/etc.); `ShortcutHelpOverlayProps`
- **Variants/State:** grouped directory entries (`HotkeyDirectoryGroup`/`HotkeyDirectoryEntry`)
- **Uses:** React context

#### apps/app-shell-app/platform/public-ui/browser-smoke

### CreativeLandingPageRenderer.browser.test
- **Path:** `apps/app-shell-app/platform/public-ui/browser-smoke/CreativeLandingPageRenderer.browser.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Playwright/bun-test browser smoke test that server-renders a `FrontEndPublishedPreview` document to static HTML and loads it in a real Chromium page to assert it renders correctly, rather than a reusable UI component.
- **Props:** `none` (test file)
- **Variants/State:** — (test fixtures / `documentHtml` helper)
- **Uses:** `chromium` (`@playwright/test`), `renderToStaticMarkup`, `FrontEndPublishedPreview` type (`@wa-aas/content-site-templates`)

<!-- bucket 0001 -->

#### apps/app-shell-app/platform/public-ui/browser-smoke

### CreativeLeadFormEnhancer (browser entry)
- **Path:** `apps/app-shell-app/platform/public-ui/browser-smoke/CreativeLeadFormEnhancer.browser-entry.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Browser-test bundling entry point that mounts `CreativeLeadFormEnhancer` into a DOM root and flags a global once mounted, for headless smoke testing.
- **Props:** `none` (script, not a component)
- **Variants/State:** —
- **Uses:** `CreativeLeadFormEnhancer`

### CreativeLeadFormEnhancer browser smoke test
- **Path:** `apps/app-shell-app/platform/public-ui/browser-smoke/CreativeLeadFormEnhancer.browser.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test that bundles the browser entry with esbuild-style `Bun.build` and drives it with Playwright/chromium to verify lead-form pixel submission behavior in a real browser.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** Playwright `chromium`, the bundled `CreativeLeadFormEnhancer` entry

#### apps/app-shell-app/platform/public-ui (root)

### component-coverage.stories (CoverageMatrix)
- **Path:** `apps/app-shell-app/platform/public-ui/component-coverage.stories.tsx`
- **Kind:** react
- **Purpose:** Storybook coverage-matrix page listing `@wa-aas/public-ui` marketing/legal/public-flow component groups for visual/a11y coverage tracking.
- **Props:** `none`
- **Variants/State:** Static grouped list (Marketing Pages, Legal Pages, Public Flow) rendered as inline-styled cards.
- **Uses:** —

#### apps/app-shell-app/platform/public-ui/src — content/renderer components

### NextContentSiteRenderer (ContentSiteRenderer)
- **Path:** `apps/app-shell-app/platform/public-ui/src/ContentSiteRenderer.tsx`
- **Kind:** react
- **Purpose:** Renders a published content-site template by id, filling in resolved variables/assets/CSS module styles; includes helper `ImageSlot`/`LogoSlot` sub-renderers and a `ctaHref` helper.
- **Props:** `{ templateId: string; variables: FrontEndResolvedVariables; assets: FrontEndResolvedAssetSlots; mode?: "desktop" | "mobile" }`
- **Variants/State:** desktop/mobile mode; image-vs-placeholder fallback slots.
- **Uses:** `@wa-aas/content-site-templates` helpers, `ContentSiteRenderer.module.css`

### CookiePage
- **Path:** `apps/app-shell-app/platform/public-ui/src/CookiePage.tsx`
- **Kind:** react
- **Purpose:** Full legal "Cookie Policy" marketing page built from a static `Section[]` data list, rendered inside `LegalPageLayout`; includes local `CheckItem`/`ChevronItem` list-row helpers.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LegalPageLayout`, `legalPolicyMetadata`, `PublicLink`, lucide icons

### CreativeLanderAnalytics
- **Path:** `apps/app-shell-app/platform/public-ui/src/CreativeLanderAnalytics.tsx`
- **Kind:** react
- **Purpose:** Consent-gated wrapper that mounts the lander tracking pixel and cookie-consent banner for a published creative landing page, re-mounting on consent change.
- **Props:** `{ landerId: string; landerSlug: string }`
- **Variants/State:** `analyticsEnabled` boolean state driven by consent event.
- **Uses:** `LanderCookieConsentBanner`, `LanderTrackingPixel`, `landerConsent` helpers

### CreativeLandingPageRenderer test
- **Path:** `apps/app-shell-app/platform/public-ui/src/CreativeLandingPageRenderer.test.tsx`
- **Kind:** react
- **Purpose:** Bun/SSR test asserting `CreativeLandingPageRenderer` renders builder payload values, assets, responsive styles, and production sections correctly.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `CreativeLandingPageRenderer`, `PublicSitePreviewPage`

### CreativeLandingPageRenderer
- **Path:** `apps/app-shell-app/platform/public-ui/src/CreativeLandingPageRenderer.tsx`
- **Kind:** react
- **Purpose:** Renders a Creative-builder landing-page JSON payload (pages/elements/design tokens/responsive styles/animations) into live markup for published creative landers.
- **Props:** `{ payload: <builder payload type: currentPageId, customValues, assets, designTokens, pages, ...> }`
- **Variants/State:** Element-type driven rendering (navbar, sections, etc.), responsive style breakpoints (mobile/tablet/desktop/wide), per-element animation config.
- **Uses:** lucide icons, `CreativeLandingPageRenderer.module.css`

### CreativeLeadFormEnhancer
- **Path:** `apps/app-shell-app/platform/public-ui/src/CreativeLeadFormEnhancer.tsx`
- **Kind:** react
- **Purpose:** Client-only enhancer that instruments a creative lander's lead form to emit pixel tracking events (visitor/session ids, UTM, submission metadata) to the tracking endpoint.
- **Props:** `{ landerId: string; landerSlug: string }`
- **Variants/State:** —
- **Uses:** `useEffect`; talks to `/backend/tracking/pixel/events` indirectly via shared payload shape

### HeroBackdrop
- **Path:** `apps/app-shell-app/platform/public-ui/src/HeroBackdrop.tsx`
- **Kind:** react
- **Purpose:** Absolute-positioned decorative hero background image + gradient overlay, driven by CSS custom properties for theming.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** local `lander-backdrop.jpeg` asset

### HomePageHeroParallax
- **Path:** `apps/app-shell-app/platform/public-ui/src/HomePageHeroParallax.tsx`
- **Kind:** react
- **Purpose:** Scroll-driven parallax hero stage for the marketing home page, computing scroll progress (respecting reduced-motion) and forwarding it to a Three.js scene.
- **Props:** `none`
- **Variants/State:** `progress` (0-1 scroll-derived state), reduced-motion short-circuit.
- **Uses:** `HomePageThreeScene`, `HomePageV2Landing.module.css`

### HomePageThreeScene
- **Path:** `apps/app-shell-app/platform/public-ui/src/HomePageThreeScene.tsx`
- **Kind:** react
- **Purpose:** react-three-fiber `Canvas` scene rendering animated app nodes/particles representing Chat/CRM/Projects/Finance/Creative for the home hero; includes local `useReducedMotion` hook.
- **Props:** (component further down file — likely takes scroll `progress`; not shown in excerpt) `{ progress?: number }` (inferred)
- **Variants/State:** Reduced-motion detection via `matchMedia`.
- **Uses:** `@react-three/fiber`, `three`

### HomePageV2
- **Path:** `apps/app-shell-app/platform/public-ui/src/HomePageV2.tsx`
- **Kind:** react
- **Purpose:** Main marketing home page (v2): hero, per-app graphic tiles, proof stats, activity feed, header/nav, CTAs.
- **Props:** `none`
- **Variants/State:** Per-shell-app graphic mapping (chat/crm/success/projects/finance/creative/product/legal/sandbox/tech/game); activity tone variants (success/info/etc.).
- **Uses:** `FrontendHeader`, `HomePageHeroParallax`, `HomePageV2ClientEnhancements`, `PublicLink`, `PublicVisualIcon`, `publicProofStats`

### HomePageV2ClientEnhancements
- **Path:** `apps/app-shell-app/platform/public-ui/src/HomePageV2ClientEnhancements.tsx`
- **Kind:** react
- **Purpose:** Consent-gated client wrapper mounting the home page's tracking pixel and cookie-consent banner (same pattern as `CreativeLanderAnalytics`, scoped to `wa-aas-home`).
- **Props:** `none`
- **Variants/State:** `analyticsEnabled` boolean.
- **Uses:** `LanderCookieConsentBanner`, `LanderTrackingPixel`

### HomePageV2Navbar
- **Path:** `apps/app-shell-app/platform/public-ui/src/HomePageV2Navbar.tsx`
- **Kind:** react
- **Purpose:** Sticky marketing navbar with theme toggle (light/dark), dropdown nav groups, and mobile menu.
- **Props:** `none`
- **Variants/State:** `theme` (light/dark), `mobileMenuOpen` boolean.
- **Uses:** `@wa-aas/app-shell/theme/sharedTheme`, `publicNavigation`, `PublicLink`, lucide icons

### HvacPage test
- **Path:** `apps/app-shell-app/platform/public-ui/src/HvacPage.test.tsx`
- **Kind:** react
- **Purpose:** SSR test asserting HVAC lander page content/CTAs/links render correctly.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `HvacPage`

### HvacPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/HvacPage.tsx`
- **Kind:** react
- **Purpose:** Lead Caravan HVAC vertical landing page: hero, services nav, feature cards, visual tiles, lead CTA.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `FrontendLayout`, `HeroBackdrop`, `LeadCaravanHeroParallax`, lucide icons

### LanderCookieConsentBanner
- **Path:** `apps/app-shell-app/platform/public-ui/src/LanderCookieConsentBanner.tsx`
- **Kind:** react
- **Purpose:** Bottom-fixed cookie-consent banner for landers; on accept/decline saves consent and dispatches a consent-accepted custom event.
- **Props:** `none`
- **Variants/State:** `visible` boolean; consent `action` (accepted_all/etc.).
- **Uses:** `PublicLink`, `landerConsent` helpers, lucide `Cookie`/`X`

### LanderTrackingPixel
- **Path:** `apps/app-shell-app/platform/public-ui/src/LanderTrackingPixel.tsx`
- **Kind:** react
- **Purpose:** Client-only component that fires a pixel tracking event (visitor/session/UTM/page metadata) to `/backend/tracking/pixel/events` on mount for a given lander.
- **Props:** `{ landerId: string; landerSlug: string }`
- **Variants/State:** —
- **Uses:** `landerConsent` helpers

### LeadCaravanHeroParallax
- **Path:** `apps/app-shell-app/platform/public-ui/src/LeadCaravanHeroParallax.tsx`
- **Kind:** react
- **Purpose:** Scroll-driven parallax hero stage specific to Lead Caravan pages (mirrors `HomePageHeroParallax` but without the Three.js scene).
- **Props:** `none`
- **Variants/State:** `progress` scroll-derived state, reduced-motion short-circuit.
- **Uses:** `LeadCaravanPage.module.css`

### LeadCaravanPage test
- **Path:** `apps/app-shell-app/platform/public-ui/src/LeadCaravanPage.test.tsx`
- **Kind:** react
- **Purpose:** SSR test asserting Lead Caravan marketing page content, CTAs, inquiry form fields, and nav links render.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `LeadCaravanPage`

### LeadCaravanPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/LeadCaravanPage.tsx`
- **Kind:** react
- **Purpose:** Main Lead Caravan marketing/product page: hero, process steps, feature cards, and an inquiry lead-capture form with local form state.
- **Props:** `none`
- **Variants/State:** Form state via `useState`/`FormEvent` for inquiry submission fields (serviceNeed, currentLeadVolume, timeline, crmStack).
- **Uses:** `FrontendLayout`, `HeroBackdrop`, `LeadCaravanHeroParallax`, lucide icons

### LegalPageLayout
- **Path:** `apps/app-shell-app/platform/public-ui/src/LegalPageLayout.tsx`
- **Kind:** react
- **Purpose:** Shared chrome for legal pages (Privacy/Terms/Cookie/Security): back link, TOC rendering (desktop + mobile), theme toggle; includes `renderTocMarker`/`metaItemKey` helpers.
- **Props:** `{ backHref?: string; backLabel?: string; children: React.ReactNode; ... }` (additional TOC/meta props per `LegalPageLayoutProps`)
- **Variants/State:** TOC marker styles (number/check/chevron).
- **Uses:** `LegalPageMobileToc`, `PublicLink`, `ThemeModeToggle`

### LegalPageMobileToc
- **Path:** `apps/app-shell-app/platform/public-ui/src/LegalPageMobileToc.tsx`
- **Kind:** react
- **Purpose:** Collapsible mobile table-of-contents drawer for legal pages.
- **Props:** `{ items: LegalTocItem[]; marker?: LegalTocMarker; title?: string }`
- **Variants/State:** `tocOpen` boolean; marker style (number/check/chevron).
- **Uses:** `ThemeModeToggle`, lucide `Menu`/`X`

### PublicLink test
- **Path:** `apps/app-shell-app/platform/public-ui/src/Link.test.tsx`
- **Kind:** react
- **Purpose:** Verifies `PublicLink` renders a plain framework-neutral anchor and strips routing-only props (`prefetch`).
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `PublicLink`

### PublicLink / navigatePublicPath
- **Path:** `apps/app-shell-app/platform/public-ui/src/Link.tsx`
- **Kind:** react
- **Purpose:** Framework-neutral `<a>` wrapper that swallows Next-router-only props (`prefetch`/`replace`/`scroll`); plus a `navigatePublicPath` helper for programmatic navigation.
- **Props:** `{ href: string; prefetch?: boolean; replace?: boolean; scroll?: boolean } & AnchorHTMLAttributes`
- **Variants/State:** —
- **Uses:** —

### PricingPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/PricingPage.tsx`
- **Kind:** react
- **Purpose:** Marketing pricing page listing plans (name/price/features/CTA), with consent-gated analytics.
- **Props:** `none`
- **Variants/State:** Plan `popular` flag; monthly/yearly billing per plan definition.
- **Uses:** `LanderCookieConsentBanner`, `LanderTrackingPixel`, `PublicLink`, `publicProofStats`, lucide icons

### PrivacyPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/PrivacyPage.tsx`
- **Kind:** react
- **Purpose:** Full legal "Privacy Policy" page rendered from a static `Section[]` data list inside `LegalPageLayout`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LegalPageLayout`, `legalPolicyMetadata`, `PublicLink`, lucide icons

### PublicFlowPrimitivesFixture
- **Path:** `apps/app-shell-app/platform/public-ui/src/PublicFlowPrimitives.fixture.tsx`
- **Kind:** react
- **Purpose:** Storybook/dev fixture demonstrating `PublicFlowPage`/`PublicFlowCard` usage with sample copy and CTA button.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicFlowCard`, `PublicFlowPage`, lucide `ArrowRight`

### PublicFlowPage / PublicFlowCard
- **Path:** `apps/app-shell-app/platform/public-ui/src/PublicFlowPrimitives.tsx`
- **Kind:** react
- **Purpose:** Shared presentation-chrome primitives for public preview/auth/checkout flows: a page shell (`PublicFlowPage`) and a bordered card (`PublicFlowCard`).
- **Props:** `PublicFlowPageProps { children; className?; footerProps?; headerProps?; variant?: "centered" | "standard" }`; `PublicFlowCardProps { as?: "aside"|"div"|"section"; children; className? }`
- **Variants/State:** Page `variant` (centered/standard); card `as` polymorphic element.
- **Uses:** `FrontendLayout`

### PublicSitePreviewPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/PublicSitePreviewPage.tsx`
- **Kind:** react
- **Purpose:** Renders a published site preview by dispatching to either the Creative landing-page renderer or the generic content-site template renderer, with optional analytics suppression for internal preview routes; includes `resolveCreativeLanderIdentity` helper.
- **Props:** `{ preview: FrontEndPublishedPreview; suppressAnalytics?: boolean }`
- **Variants/State:** Renderer selection based on `preview.templateId`.
- **Uses:** `NextContentSiteRenderer`, `CreativeLanderAnalytics`, `CreativeLeadFormEnhancer`, `CreativeLandingPageRenderer`

### PublicVisualIcon
- **Path:** `apps/app-shell-app/platform/public-ui/src/PublicVisualIcon.tsx`
- **Kind:** react
- **Purpose:** Renders a themed decorative/semantic icon from a CSS custom-property-driven background image, with optional accessible label.
- **Props:** `{ variable: string; className?: string; size?: CSSProperties["width"]; label?: string }`
- **Variants/State:** Decorative (`aria-hidden`) vs labeled (`role="img"`) mode.
- **Uses:** `PublicVisualIcon.module.css`

### RoofingPage test
- **Path:** `apps/app-shell-app/platform/public-ui/src/RoofingPage.test.tsx`
- **Kind:** react
- **Purpose:** SSR test asserting the roofing vertical lander page content/CTAs/links render.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `RoofingPage`

### RoofingPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/RoofingPage.tsx`
- **Kind:** react
- **Purpose:** Lead Caravan roofing vertical landing page: hero, services nav, feature cards, visual tiles, lead CTA.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `FrontendLayout`, `HeroBackdrop`, `LeadCaravanHeroParallax`, lucide icons

### SecurityPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/SecurityPage.tsx`
- **Kind:** react
- **Purpose:** Legal/trust "Security" page describing practices, rendered from a static `Section[]` list inside `LegalPageLayout`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LegalPageLayout`, `legalPolicyMetadata`, `PublicLink`, lucide icons

### SolarPage test
- **Path:** `apps/app-shell-app/platform/public-ui/src/SolarPage.test.tsx`
- **Kind:** react
- **Purpose:** SSR test asserting the solar vertical lander page content/CTAs/links render.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `SolarPage`

### SolarPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/SolarPage.tsx`
- **Kind:** react
- **Purpose:** Lead Caravan solar vertical landing page: hero, services nav, feature cards, visual tiles, lead CTA.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `FrontendLayout`, `HeroBackdrop`, `LeadCaravanHeroParallax`, lucide icons

### TermsOfServicePage
- **Path:** `apps/app-shell-app/platform/public-ui/src/TermsOfServicePage.tsx`
- **Kind:** react
- **Purpose:** Full legal "Terms of Service" page rendered from a static `Section[]` data list inside `LegalPageLayout`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LegalPageLayout`, `legalPolicyMetadata`, `PublicLink`, lucide icons

### ThemeModeToggle
- **Path:** `apps/app-shell-app/platform/public-ui/src/ThemeModeToggle.tsx`
- **Kind:** react
- **Purpose:** Light/dark theme toggle button syncing with shared app-shell theme state across tabs (storage events) and custom theme-change events.
- **Props:** `{ className?: string }`
- **Variants/State:** `theme` (light/dark).
- **Uses:** `@wa-aas/app-shell/theme/sharedTheme`, lucide `Moon`/`Sun`

#### apps/app-shell-app/platform/public-ui/src/frontend

### CompanyPage (CompanyPages)
- **Path:** `apps/app-shell-app/platform/public-ui/src/frontend/CompanyPages.tsx`
- **Kind:** react
- **Purpose:** Multi-variant company/marketing page (about/careers/press/community/contact) selected by a `page` key, including a contact form with local submit state.
- **Props:** `{ page: "about" | "careers" | "press" | "community" | "contact" }`
- **Variants/State:** Five `CompanyPageKey` variants; contact form `useState`/`FormEvent` handling.
- **Uses:** `HeroBackdrop`, `PublicLink`, `publicProofStats`, `FrontendLayout`, `publicCompanyNavLinks`, lucide icons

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

<!-- bucket 0003 -->

#### apps/app-shell-app/platform/workspace-ui/src

### Conversations
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Conversations.tsx`
- **Kind:** react
- **Purpose:** Analytics dashboard for team conversations — KPI cards, channel breakdown, timeline/response-time charts, and pod leaderboard, all from local mock data.
- **Props:** `none`
- **Variants/State:** `selectedPeriod`, `selectedChannel` local filters
- **Uses:** ui-kit Card/Badge/Button/Tabs/Progress/Input/Select, shell_components chart (Line/Bar/Pie), `UserAvatar`, `getAllUsers`, `CallLog`

### CookiesBanner
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CookiesBanner.tsx`
- **Kind:** react
- **Purpose:** Bottom-of-page cookie consent banner with accept-all/reject/customize actions, persisted via localStorage; opens `CookiesModal` for granular choices.
- **Props:** `none`
- **Variants/State:** `showBanner`, `showModal`; animated in/out via motion
- **Uses:** `Button` (ui-kit), `CookiesModal`, `motion/react`

### CookiesModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CookiesModal.tsx`
- **Kind:** react
- **Purpose:** Dialog-like modal for detailed cookie preference management (necessary/analytics/marketing/personalization toggles).
- **Props:** `{ isOpen: boolean; onClose: () => void }`
- **Variants/State:** `showSettings`, `preferences` (loaded/saved to localStorage)
- **Uses:** ui-kit Card/Switch/Separator/Badge/Tabs, `toast` from sandbox-toast

### CouponModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CouponModal.tsx`
- **Kind:** react
- **Purpose:** Detail dialog for a marketing coupon showing usage stats, revenue charts, and edit/delete/duplicate/status actions.
- **Props:** `{ coupon: Coupon | null; open: boolean; onOpenChange: (open) => void; onEdit?; onDelete?; onDuplicate?; onStatusChange? }`
- **Variants/State:** exports `Coupon` interface; tabs for detail sections
- **Uses:** ui-kit Dialog/Badge/Separator/Tabs/Progress, shell_components chart (Line/Area), `copyToClipboard`, `toast`

### CronTaskManager
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CronTaskManager.tsx`
- **Kind:** react
- **Purpose:** Dialog-triggered manager for scheduled ("cron") tasks — create/edit/delete/toggle recurring meetings/tasks/deadlines.
- **Props:** `{ trigger?: React.ReactNode }`
- **Variants/State:** `isOpen`, `cronTasks`, `editingTask`, `formData`; listens for a `cron-tasks-updated` window event
- **Uses:** ui-kit Dialog/Input/Label/Textarea/Switch/Badge/Card/ScrollArea/Select, `lib/cronScheduler` helpers, `toast`

### CustomTabEnhanced
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/CustomTabEnhanced.tsx`
- **Kind:** react
- **Purpose:** Custom analytics tab with a live-updating gauge metric, goal slider, and campaign ROI sparkline charts.
- **Props:** `{ campaignROI: Array<{ campaign: string; roi: number; spend: number; revenue: number }> }`
- **Variants/State:** `selectedMetric`, `goalValue`, `refreshKey`, `liveMetric` (interval-updated)
- **Uses:** shell_components chart (RadialBar/Line/Area), ui-kit Card/Badge/Button/Slider/Input/Label/Select, `toast`

### DataEventModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/DataEventModal.tsx`
- **Kind:** react
- **Purpose:** Detail dialog for a single tracked analytics/data event (conversion, pageview, click, etc.) showing device/location/campaign metadata.
- **Props:** `{ event: DataEvent | null; open: boolean; onOpenChange: (open) => void }`
- **Variants/State:** exports `DataEvent` interface; icon/color varies by `eventType`
- **Uses:** ui-kit Dialog/Badge/Separator/Tabs/ScrollArea, `copyToClipboard`, `toast`

### DataTableWithPagination
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/DataTableWithPagination.tsx`
- **Kind:** react
- **Purpose:** Generic paginated data table — renders columns/rows with optional custom cell renderers and page controls.
- **Props:** `{ data: T[]; columns: Column<T>[]; itemsPerPage?: number }` (also exports `Column<T>` type)
- **Variants/State:** `currentPage`, `itemsPerPage`
- **Uses:** ui-kit Table primitives, `PaginationControls`

### Deals
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Deals.tsx`
- **Kind:** react
- **Purpose:** Sales-deals analytics dashboard — KPIs, pipeline stage breakdown, timeline chart, deal-size distribution, pod leaderboard, from mock data.
- **Props:** `none`
- **Variants/State:** `selectedPeriod`, `selectedStage`
- **Uses:** ui-kit Card/Badge/Button/Tabs/Progress/Input/Select, shell_components chart (Line/Bar/Pie), `UserAvatar`, `getAllUsers`

### DeviceInfoModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/DeviceInfoModal.tsx`
- **Kind:** react
- **Purpose:** Dialog trigger button showing detailed device/network/browser/viewport/battery/orientation diagnostics.
- **Props:** `none`
- **Variants/State:** none local; reads several device hooks
- **Uses:** hooks `useDeviceDetect`/`useNetworkState`/`useBattery`/`useViewport`/`useOrientation`/`useBreakpoint`, ui-kit Dialog/Card/Badge/Separator

### DistributionTabEnhanced
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/DistributionTabEnhanced.tsx`
- **Kind:** react
- **Purpose:** Analytics tab showing channel-distribution pie, conversion funnel, performance-score radial, and audience-metrics radar charts with summary stat cards.
- **Props:** `{ channelDistribution; conversionFunnel; performanceScore; audienceMetrics; handleEditChart: (chartName, data) => void }`
- **Variants/State:** `—`
- **Uses:** shell_components chart (Pie/Funnel/Treemap/RadialBar/Radar), ui-kit Card/Badge/Button

### EditorSetupNotice
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/EditorSetupNotice.tsx`
- **Kind:** react
- **Purpose:** Alert banner instructing the user how to enable a licensed image/video editor (Pintura or IMG.LY) that is currently disabled.
- **Props:** `{ editorName: 'Pintura' | 'IMG.LY'; setupUrl: string; licenseUrl: string }`
- **Variants/State:** `—`
- **Uses:** ui-kit Alert, Button

### EpicModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/EpicModal.tsx`
- **Kind:** react
- **Purpose:** Detail dialog for a project "epic" showing progress charts, task breakdown, and edit/delete/status actions.
- **Props:** `{ epic: Epic | null; open: boolean; onOpenChange; onEdit?; onDelete? }` (also exports `Epic` interface)
- **Variants/State:** tab sections
- **Uses:** ui-kit Dialog/Badge/Separator/Tabs/Progress/ScrollArea, shell_components chart (Bar/Pie), `toast`

### ErrorBoundary
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ErrorBoundary.tsx`
- **Kind:** react (class component)
- **Purpose:** App-wide error boundary catching render errors; includes special-cased auto-reload/cache-clear logic for a known `ViewOptionsPage` cache bug, plus a fallback error UI.
- **Props:** `{ children: ReactNode; fallback?: ReactNode }`
- **Variants/State:** class state `{ hasError, error, errorInfo }`
- **Uses:** ui-kit Button/Card, `toSandboxRouteHref`

### EventModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/EventModal.tsx`
- **Kind:** react
- **Purpose:** Detail dialog for a marketing/company event (webinar, workshop, etc.) with attendee list, notes, and edit/delete/status actions.
- **Props:** `{ event: Event | null; open: boolean; onOpenChange; onEdit?; onDelete?; onStatusChange? }` (exports `Event`, local `Note` interfaces)
- **Variants/State:** tabs; uses `UserAvatar`
- **Uses:** ui-kit Dialog/Badge/Separator/Tabs/Textarea/Progress, `UserAvatar`, `getUserByName`/`getAllUsers`, `TaskQuickView`, `toast`

### ExpenseModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ExpenseModal.tsx`
- **Kind:** react
- **Purpose:** Create/edit form dialog for a business expense (vendor, amount, category, recurrence, receipts, tax-deductible flag, etc.).
- **Props:** likely `{ expense?/open/onOpenChange/onSave }` (exports `Expense` interface; props interface truncated but same modal-form pattern)
- **Variants/State:** form state via multiple fields; tabs
- **Uses:** ui-kit Dialog/Input/Label/Textarea/Switch/Select/Tabs/Badge, `toast`

### FilterBar
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/FilterBar.tsx`
- **Kind:** react
- **Purpose:** Reusable search + multi-field filter bar with active-filter badges and a popover for filter options.
- **Props:** `{ searchQuery; onSearchChange; filterOptions: FilterOption[]; activeFilters; onFilterChange; onClearFilters; activeFilterCount?; placeholder? }` (also exports `FilterOption` type)
- **Variants/State:** `filterPopoverOpen`
- **Uses:** ui-kit Input/Button/Select/Badge/Popover/Label

### Footer
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Footer.tsx`
- **Kind:** react
- **Purpose:** Full site footer with grouped link columns (product/auth/store/resources/legal) and social icons.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `react-router-dom` Link, lucide-react icons

### GrowthMetrics
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/GrowthMetrics.tsx`
- **Kind:** react
- **Purpose:** Large collapsible growth-metrics panel covering many metric types (sources, contacts, leads, companies, channels, posts, etc.) with multiple chart types.
- **Props:** likely takes metric data (file is 2017 lines; exports `MetricType` union)
- **Variants/State:** `useMemo`/`useState` driven per-metric views
- **Uses:** ui-kit Card/Collapsible/Button, shell_components chart (Line/Area/Bar/Pie/Composed)

### Header
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Header.tsx`
- **Kind:** react
- **Purpose:** Authenticated-app top header with logo/launchpad link, system status bar, device info modal, and theme toggle.
- **Props:** `none`
- **Variants/State:** hides on auth pages; uses `useTheme`/`useAppMode` contexts
- **Uses:** ui-kit Button/DropdownMenu, `UserAvatar`, `PhoneDialer`, `NotificationDrawer`, `SystemStatusBar`, `DeviceInfoModal`

### HomeDashboardCard
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/HomeDashboardCard.tsx`
- **Kind:** react
- **Purpose:** Animated launchpad card linking to a page/app, with a gradient thumbnail and quick-view dialogs for analytics/team/work.
- **Props:** `{ page: PageItem }`
- **Variants/State:** `showAnalytics`, `showTeam`, `showWork`
- **Uses:** ui-kit Card/Badge/Button/Dialog, `motion/react`

### HomePageHeader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/HomePageHeader.tsx`
- **Kind:** react
- **Purpose:** Marketing/frontend-mode site header with scroll-aware styling, expandable nav sections, theme toggle, and mobile menu; hidden in backend mode.
- **Props:** `none`
- **Variants/State:** `mobileMenuOpen`, `scrolled`, `expandedSection`; gated by `useAppMode`/`useSandboxChrome`
- **Uses:** ui-kit Button, `ModeToggle`, `useTheme`, `useAppMode`, `useSandboxChrome`

### IdleTracker
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/IdleTracker.tsx`
- **Kind:** react
- **Purpose:** Detects user inactivity and shows a warning dialog before triggering idle/active callbacks (e.g. for auto-logout).
- **Props:** `{ idleTimeout?: number; warningTimeout?: number; onIdle?: () => void; onActive?: () => void }`
- **Variants/State:** `isIdle` (via `useIdle`), `showWarning`
- **Uses:** hooks `useIdle`/`useToggle`, ui-kit Dialog/Button, `isDevelopmentBuild`

### IncomeModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/IncomeModal.tsx`
- **Kind:** react
- **Purpose:** Create/edit form dialog for recording business income (client, amount, category, payment method, recurrence, tax fields).
- **Props:** form-dialog props (exports `Income` interface)
- **Variants/State:** tabs; multi-field form state
- **Uses:** ui-kit Dialog/Input/Label/Textarea/Switch/Select/Tabs/Badge, `toast`

### InvoiceModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/InvoiceModal.tsx`
- **Kind:** react
- **Purpose:** Create/edit dialog for an invoice with dynamic line items, tax/total calculation, and status.
- **Props:** `{ open; onOpenChange; invoice?: Invoice; onSave: (invoice) => void }` (exports `Invoice`, `InvoiceLineItem`)
- **Variants/State:** line-item add/remove; default invoice template
- **Uses:** ui-kit Dialog/Input/Label/Textarea/Select/Badge/ScrollArea, `toast`

### KeyboardShortcuts
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/KeyboardShortcuts.tsx`
- **Kind:** react
- **Purpose:** Global keyboard-shortcut handler and help dialog (opened via `?`), including a "g then d/c/p/s" navigation chord sequence.
- **Props:** `none`
- **Variants/State:** `isOpen` toggled via `useToggle`/`useKeyPress`
- **Uses:** hooks `useKeyPress`/`useToggle`, ui-kit Dialog/Badge/Card, `react-router-dom` navigate

### KeypadModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/KeypadModal.tsx`
- **Kind:** react
- **Purpose:** Animated phone dialer/keypad modal with recents/contacts/search tabs and call initiation.
- **Props:** `{ isOpen: boolean; onClose: () => void; onCall?: (phoneNumber) => void }`
- **Variants/State:** `phoneNumber`, `activeTab`
- **Uses:** ui-kit Button, `motion/react`, `toast`

### KpiDashboard
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/KpiDashboard.tsx`
- **Kind:** react
- **Purpose:** Home dashboard section showing a welcome header and a horizontally-scrolling quick-access strip of team members with status indicators, opening a member dialog on click.
- **Props:** `none`
- **Variants/State:** `selectedMember`, `memberDialogOpen`
- **Uses:** ui-kit Card/Badge, `UserAvatar`, `TeamMemberDialog`, `currentUser`/`getAllUsers`

### LandingFooter
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LandingFooter.tsx`
- **Kind:** react
- **Purpose:** Marketing-landing-page footer with brand block, quick links, and a cookies-preferences trigger/mode switcher.
- **Props:** `none`
- **Variants/State:** `showCookiesModal`; uses `useAppMode`
- **Uses:** `CookiesModal`, ui-kit Button, `react-router-dom` Link

### LandingHeader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LandingHeader.tsx`
- **Kind:** react
- **Purpose:** Scroll-aware marketing landing header with theme toggle, mode toggle, and cart-count badge; hidden in backend mode.
- **Props:** `none`
- **Variants/State:** `scrolled`, `cartCount` (listens for `cartUpdated` event)
- **Uses:** ui-kit Button/Badge, `ModeToggle`, `useTheme`, `useAppMode`, `useSandboxChrome`, `getCartItemCount`

### LandingPagesManager
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LandingPagesManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager for marketing landing pages backed by an Airtable-like data layer (list, create, delete) with a create dialog form.
- **Props:** `none`
- **Variants/State:** `pages`, `loading`, `dialogOpen`, `formData`
- **Uses:** `lib/airtable` (getLandingPages/createLandingPage/etc.), ui-kit Button/Card/Input/Select/Label/Dialog/Badge, `toast`, `SandboxRouteLoadingState`

### LeadMagnetPopup
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LeadMagnetPopup.tsx`
- **Kind:** react
- **Purpose:** Scroll/time-triggered popup offering a downloadable lead magnet with email capture, dismissible and remembers state via localStorage.
- **Props:** `{ title?; description?; offerText?; ctaText?; scrollTrigger?: number; timeTrigger?: number }`
- **Variants/State:** `isVisible`, `email`, `isSubmitted`, `scrollPercentage`, `timeElapsed`
- **Uses:** ui-kit Button/Input/Card, `motion/react`

### LegacyWorkspaceLayout
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LegacyWorkspaceLayout.tsx`
- **Kind:** layout
- **Purpose:** Minimal legacy page shell with a skip-link, simple branded header, and a content-width-constrained main area.
- **Props:** `{ children: ReactNode; contentClassName?: string; workspaceName?: string }` (also exports as `Layout` and default)
- **Variants/State:** `—`
- **Uses:** none external (pure div/anchor markup)

### LineChartsTabEnhanced
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LineChartsTabEnhanced.tsx`
- **Kind:** react
- **Purpose:** Analytics tab with revenue-trend line/area/composed charts, forecasting, comparison mode, and metric/period selectors.
- **Props:** `{ campaignPerformance: any[]; handleEditChart: (chartName, data) => void }`
- **Variants/State:** `selectedMetric`, `selectedPeriod`, `comparisonMode`
- **Uses:** shell_components chart (Line/Area/Composed/Brush), ui-kit Card/Badge/Button/Select

### ListManager
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ListManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager for email-list contacts backed by Airtable-like data layer, with a table view and create dialog.
- **Props:** `none`
- **Variants/State:** `contacts`, `loading`, `dialogOpen`, `formData`
- **Uses:** `lib/airtable` (getEmailLists/createEmailList/etc.), ui-kit Button/Card/Input/Select/Label/Dialog/Badge/Table, `toast`, `SandboxRouteLoadingState`

### Cursor / LiveCursors
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LiveCursors.tsx`
- **Kind:** react
- **Purpose:** Renders a single fading-in colored cursor SVG with initials label (`Cursor`) and, per the file's continuation, a container (`LiveCursors`) that positions multiple collaborators' cursors for real-time presence.
- **Props:** `Cursor: { clientId; x; y; color?; name? }`; `LiveCursorsProps` (truncated, presumably a members/cursors list)
- **Variants/State:** `isVisible` fade-in
- **Uses:** none external besides React

### LivePresenceBar
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LivePresenceBar.tsx`
- **Kind:** react
- **Purpose:** Horizontal bar of avatar badges showing currently-present collaborators with hover cards revealing name/location/status.
- **Props:** `{ members: Member[]; locations?: Map<string, {...}>; className?: string }`
- **Variants/State:** deterministic gradient-per-client via hash
- **Uses:** ui-kit Badge/Avatar/HoverCard

### LocationModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/LocationModal.tsx`
- **Kind:** react
- **Purpose:** Create/edit form dialog for a physical location (project site, warehouse, factory, filming set, etc.) with address, contact, and facility fields.
- **Props:** `{ open: boolean; onOpenChange: (open) => void; location?: any }`
- **Variants/State:** `formData` object; `locationTypes` list drives icon/type selection
- **Uses:** ui-kit Dialog/Input/Label/Select/Textarea/Tabs/Badge

### MainDashboardCard
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/MainDashboardCard.tsx`
- **Kind:** react
- **Purpose:** Animated launchpad card variant (secondary/accent gradient) linking to a page, with an analytics quick-view dialog.
- **Props:** `{ page: PageItem }`
- **Variants/State:** `showAnalytics`
- **Uses:** ui-kit Card/Badge/Button/Dialog, `motion/react`

### MapsTabEnhanced
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/MapsTabEnhanced.tsx`
- **Kind:** react
- **Purpose:** Geographic/maps analytics tab with scatter/composed charts for location-based metrics (traffic, devices, industries) and filter/export controls.
- **Props:** `{ handleEditChart?: (chartName, data) => void }`
- **Variants/State:** local selection state (tabs, filters)
- **Uses:** shell_components chart (Composed/Scatter/Bar/Line), ui-kit Card/Badge/Button/Select/Tabs

<!-- bucket 0004 -->

#### apps/app-shell-app/platform/workspace-ui/src

### MessageList
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/MessageList.tsx`
- **Kind:** react
- **Purpose:** Renders a scrollable list of realtime transport messages/events with color-coded badges, timestamps, and formatted payloads; shows an empty state when there are none.
- **Props:** `{ messages: Message[]; maxHeight?: string; showClientId?: boolean }`
- **Variants/State:** color mapping per event name; empty-state card
- **Uses:** ScrollArea, Badge, Card (ui-kit)

### MobileHeader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/MobileHeader.tsx`
- **Kind:** react
- **Purpose:** Thin wrapper rendering `SandboxHeader` with `mobile` fixed to true.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** SandboxHeader

### ModeToggle
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ModeToggle.tsx`
- **Kind:** react
- **Purpose:** Two-button segmented control to switch app mode between "backend" and "frontend" via AppModeContext.
- **Props:** `none`
- **Variants/State:** active mode styling driven by `useAppMode()`
- **Uses:** contexts/AppModeContext, lucide-react icons

### NotificationDrawer
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/NotificationDrawer.tsx`
- **Kind:** react
- **Purpose:** Drawer listing seeded notifications (task/payment/team/client/system/approval) with mark-read, mark-all-read, dismiss, and navigate-to-action actions.
- **Props:** `{ open?: boolean; onOpenChange?: (open: boolean) => void; notificationCount?: number }`
- **Variants/State:** local `notifications` state; unread count badge; per-type icon/bg
- **Uses:** Drawer/Button/Badge/ScrollArea/Separator (ui-kit), react-router-dom, sandbox-toast

### OGImage
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/OGImage.tsx`
- **Kind:** react (util-with-jsx)
- **Purpose:** Static 1200x630 Open Graph marketing image markup (gradient background, stats grid) meant for screenshotting/SSR. Also exports `SearchResultPreview`, a mock Google search-result preview with SEO metrics.
- **Props:** `none` (both exports)
- **Variants/State:** —
- **Uses:** lucide-react icons only

### Offboarding
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Offboarding.tsx`
- **Kind:** page-level
- **Purpose:** Full HR offboarding dashboard: KPI cards, tabs for active departures list, by-stage view, offboarding checklist template, and analytics (exit reasons, dept breakdown, timeline, risk indicators).
- **Props:** `none`
- **Variants/State:** search query, selected stage; loading fallback when mock users unavailable
- **Uses:** Card/Badge/Button/Tabs/Progress/Input (ui-kit), SandboxRouteLoadingState, UserAvatar, lib/users

### Onboarding
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Onboarding.tsx`
- **Kind:** page-level
- **Purpose:** HR onboarding dashboard mirroring Offboarding's structure: KPI cards, stage pipeline, checklist, analytics tabs for new-hire tracking.
- **Props:** `none`
- **Variants/State:** selected stage; loading fallback when mock users unavailable
- **Uses:** Card/Badge/Button/Tabs/Progress (ui-kit), SandboxRouteLoadingState, UserAvatar, lib/users

### OptimizedImage
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/OptimizedImage.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper implementing lazy loading via IntersectionObserver, blur-in load state, and data-slot attributes for asset tracking.
- **Props:** `OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> { src: string; alt: string; className?: string; lazy?: boolean; quality?: number }`
- **Variants/State:** `isLoaded`, `isInView` local state
- **Uses:** cn (ui-kit)

### OptimizedSuspense
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/OptimizedSuspense.tsx`
- **Kind:** react
- **Purpose:** Wraps React Suspense with a default `PageLoader` fallback and a `minLoadTime` guard to prevent loading flashes; also exports `withOptimizedSuspense` HOC for lazy components.
- **Props:** `{ children: ReactNode; fallback?: ReactNode; minLoadTime?: number }`
- **Variants/State:** —
- **Uses:** PageLoader

### PageItemCard
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PageItemCard.tsx`
- **Kind:** react
- **Purpose:** Card representing a sandbox "page" entry with status (filtering/pushed/active/archive), a dropdown to change status, and link-out actions.
- **Props:** `{ page: PageItem; statusConfig: Record<PageStatus,{label;color;bgColor;icon}>; currentStatus: PageStatus; updatePageStatus: (path,status)=>void }`
- **Variants/State:** PageStatus variants (filtering/pushed/active/archive)
- **Uses:** Card, Badge, Button, DropdownMenu (ui-kit), motion/react, react-router-dom Link

### PageLoader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PageLoader.tsx`
- **Kind:** react
- **Purpose:** Route-aware loading placeholders; exports `PageLoader` (router-context aware) and `SpinnerLoader` (compact variant), plus an internal fallback for non-router contexts.
- **Props:** `none` for exported components
- **Variants/State:** compact/full, headingLevel
- **Uses:** SandboxRouteLoadingState, react-router-dom

### PaginationControls
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PaginationControls.tsx`
- **Kind:** react
- **Purpose:** Pagination UI with page-number buttons (ellipsis truncation), prev/next/first/last controls, and items-per-page selector.
- **Props:** `{ currentPage; totalPages; onPageChange; startIndex; endIndex; totalItems; itemsPerPage?; onItemsPerPageChange? }`
- **Variants/State:** computed visible page-number window
- **Uses:** Button, Select (ui-kit), lucide-react

### PaidAdsManager
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PaidAdsManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager for paid ad campaigns backed by Airtable (create/update/delete/list), with a form dialog and stat cards.
- **Props:** `none`
- **Variants/State:** ads list, loading, dialog open, form data (Platform/Status/Budget/Spent/etc.)
- **Uses:** lib/airtable, Card/Input/Select/Dialog/Badge/Progress/Tabs (ui-kit), sandbox-toast, SandboxRouteLoadingState

### PerformanceMonitor
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PerformanceMonitor.tsx`
- **Kind:** react (util-with-jsx)
- **Purpose:** Headless component that initializes `performanceMonitor` and logs a summary after 5s in dev; renders nothing.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lib/performance-monitor

### PhoneDialer
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PhoneDialer.tsx`
- **Kind:** react
- **Purpose:** In-app phone dialer popover: contact search, dial pad, call history (inbound/outbound/missed), and Twilio call integration.
- **Props:** `PhoneDialerProps` (`onCall` handler, per grep at line 62)
- **Variants/State:** call history tabs, search results, active call state
- **Uses:** Popover/Input/Badge/ScrollArea/Tabs/Avatar/DropdownMenu/Select (ui-kit), lib/airtable, lib/calls (Twilio)

### PixelLoader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PixelLoader.tsx`
- **Kind:** react (util-with-jsx) + hook
- **Purpose:** Bootstraps configured tracking pixels from localStorage on app init; renders nothing. Also exports `usePixelTracking` hook.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lib/pixelTracking

### PixelTrackingDetailsModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PixelTrackingDetailsModal.tsx`
- **Kind:** react
- **Purpose:** Modal detailing a lander's pixel-tracking config: enabled platforms, tracked events, and optimization target.
- **Props:** `PixelTrackingDetailsModalProps` (lander data, open state — see interfaces `PixelTrackingData`, `LanderData`)
- **Variants/State:** —
- **Uses:** Dialog/Badge/Card/ScrollArea/Separator (ui-kit), react-router-dom

### PriorityDropdown
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/PriorityDropdown.tsx`
- **Kind:** react
- **Purpose:** Dropdown to select a task/item priority level with color-coded options.
- **Props:** `{ value: PriorityType; onChange: (p)=>void; variant?: 'default'|'badge'|'button'; disabled?: boolean; className?: string }`
- **Variants/State:** `default | badge | button` variant; open state
- **Uses:** DropdownMenu, Button, Badge (ui-kit), ./status-priority

### ProcessorComparisonModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ProcessorComparisonModal.tsx`
- **Kind:** react
- **Purpose:** Modal comparing payment processors (fees, features, ratings) side by side.
- **Props:** `ProcessorComparisonModalProps` (see exported `PaymentProcessor` interface for data shape)
- **Variants/State:** —
- **Uses:** Dialog/Badge/Button/Separator/ScrollArea (ui-kit)

### ProductModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ProductModal.tsx`
- **Kind:** react
- **Purpose:** Create/edit modal for a `Product` (name, price, images, dimensions, barcode, etc.) with tabbed sections.
- **Props:** `{ open; onOpenChange; product: Product; onSave }`
- **Variants/State:** form fields; tabs
- **Uses:** Dialog/Input/Label/Textarea/Select/Tabs/Badge/ScrollArea/ImageWithFallback (ui-kit), sandbox-toast

### ProgressiveFeatures
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ProgressiveFeatures.tsx`
- **Kind:** react (util-with-jsx)
- **Purpose:** Defers loading of non-critical features (IdleTracker, PerformanceMonitor, KeyboardShortcuts) until the page is idle/interactive, via lazy + requestIdleCallback.
- **Props:** `{ enablePerformanceMonitor?: boolean; enableIdleTracker?: boolean; enableKeyboardShortcuts?: boolean }`
- **Variants/State:** `isReady` gate
- **Uses:** lazy-loaded IdleTracker/PerformanceMonitor/KeyboardShortcuts, app/runtime-env

### ProjectModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ProjectModal.tsx`
- **Kind:** react
- **Purpose:** Detail/edit modal for a `Project` (budget, timeline, team, status) with tabs and progress display.
- **Props:** `ProjectModalProps` (see exported `Project` interface)
- **Variants/State:** tabs
- **Uses:** Dialog/Badge/Separator/Tabs/Progress/ScrollArea (ui-kit)

### Promotions
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Promotions.tsx`
- **Kind:** page-level
- **Purpose:** Dashboard tracking employee promotion candidates: KPIs, candidate list with approve/reject actions, and stage-based views.
- **Props:** `none`
- **Variants/State:** selected stage
- **Uses:** Card/Badge/Button/Tabs/Progress/Input/DropdownMenu (ui-kit), SandboxRouteLoadingState, UserAvatar, lib/users

### Recruiting
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Recruiting.tsx`
- **Kind:** page-level
- **Purpose:** Recruiting/hiring dashboard: KPIs (open positions, candidates, interviews), pipeline stages, candidate details.
- **Props:** `none`
- **Variants/State:** selected stage
- **Uses:** Card/Badge/Button/Tabs/Progress (ui-kit), UserAvatar, lib/users

### ResourceHints
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ResourceHints.tsx`
- **Kind:** react (util-with-jsx)
- **Purpose:** Injects `dns-prefetch`/`preconnect` link tags into `<head>` for external font/CDN domains to improve load performance; renders nothing.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### SOPModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SOPModal.tsx`
- **Kind:** react
- **Purpose:** Modal for viewing/editing a Standard Operating Procedure attached to a task: ordered steps, links/media, accordion sections.
- **Props:** `{ taskId; taskTitle; open; onOpenChange }`
- **Variants/State:** step edit/save state (see `SOPStep`/`SOP` interfaces)
- **Uses:** Dialog/Input/Label/Textarea/Badge/Separator/Checkbox/ScrollArea/Accordion (ui-kit), sandbox-toast

### Sales
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/Sales.tsx`
- **Kind:** page-level
- **Purpose:** Sales dashboard: pipeline KPIs, charts (line/bar/pie/area via recharts wrapper), deal stages, rep performance.
- **Props:** `none`
- **Variants/State:** selected stage; mobile-responsive chart layout via `useIsMobile`
- **Uses:** Card/Badge/Button/Tabs/Progress (ui-kit), chart primitives (ui-kit apps/app-shell-app/shell_components/chart), UserAvatar, lib/users

### SandboxHeader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SandboxHeader.tsx`
- **Kind:** react (layout)
- **Purpose:** Shared top header for sandbox-hosted workspaces: brand link, route title/breadcrumb, theme toggle, mode toggle, user summary; shared by app-shell sandbox and app-local layouts (e.g. tech-app) via `@wa-aas/workspace-ui`.
- **Props:** `SandboxHeaderProps { mobile?: boolean; showSidebarTrigger?: boolean }`
- **Variants/State:** mobile vs desktop layout
- **Uses:** Button, SidebarTrigger (ui-kit), contexts/AppModeContext, contexts/ThemeContext, ModeToggle, UserAvatar, lib/prefetch-tools-experience, lib/routeMeta

### SandboxLoadingState
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SandboxLoadingState.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Builds route-aware loading config/items (section/route/status labels) and renders `WorkspaceRouteLoadingState` themed as "Tools"; exports `SandboxRouteLoadingState`.
- **Props:** pathname/title/description/items/compact/headingLevel (per `buildSandboxRouteLoadingConfig`)
- **Variants/State:** —
- **Uses:** @wa-aas/app-shell workspace-loading-card, route-loading-panels/-types, lib/routeMeta

### SandboxRouteBridge
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SandboxRouteBridge.tsx`
- **Kind:** react (layout/util)
- **Purpose:** Wraps sandbox route trees with AppMode/Theme providers and a toaster, and intercepts in-content `<a>` clicks to route them through `resolveDestination`/router navigation. Also exports `wrapSandboxRoutePage` helper.
- **Props:** `SandboxRouteBridgeProps { children; className; resolveDestination: SandboxDestinationResolver; toaster?: ReactElement }`
- **Variants/State:** —
- **Uses:** contexts/AppModeContext, contexts/ThemeContext, notifications/sandbox-toast

### SkipToContent
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SkipToContent.tsx`
- **Kind:** react
- **Purpose:** Accessibility skip-link that jumps keyboard/screen-reader users to `#main-content`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### SocialPostsManager
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SocialPostsManager.tsx`
- **Kind:** react
- **Purpose:** CRUD manager for social media posts backed by Airtable (platform, status, scheduled date, engagement).
- **Props:** `none`
- **Variants/State:** posts list, loading, dialog open, form data
- **Uses:** lib/airtable, Card/Input/Textarea/Select/Dialog/Badge (ui-kit), sandbox-toast, SandboxRouteLoadingState

### SoftwareComparisonModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SoftwareComparisonModal.tsx`
- **Kind:** react
- **Purpose:** Modal comparing software tools (pricing model, ratings, features) side by side, analogous to ProcessorComparisonModal.
- **Props:** `SoftwareComparisonModalProps` (see exported `Software` interface)
- **Variants/State:** —
- **Uses:** Dialog/Badge/Button/Separator/ScrollArea (ui-kit)

### SpaceMembers
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SpaceMembers.tsx`
- **Kind:** react
- **Purpose:** Displays realtime collaborators in a shared "space" (presence list) with location and lock indicators.
- **Props:** `{ members: SpaceMember[]; currentMember?; locations?: Map; locks?: Map; showLocations?: boolean; showLocks?: boolean }`
- **Variants/State:** —
- **Uses:** Card/Avatar/Badge/ScrollArea (ui-kit)

### StatusDropdown
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/StatusDropdown.tsx`
- **Kind:** react
- **Purpose:** Dropdown to select a status value scoped by context (marketing/sales/project/approval/all), color-coded.
- **Props:** `{ value: StatusType; onChange: (s)=>void; context?; variant?: 'default'|'badge'|'button'; disabled?: boolean; className?: string }`
- **Variants/State:** context-filtered options; `default | badge | button` variant
- **Uses:** DropdownMenu, Button, Badge (ui-kit), ./status-priority

### SuspenseFallback
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SuspenseFallback.tsx`
- **Kind:** react
- **Purpose:** Simple Suspense fallback that renders `SpinnerLoader`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** PageLoader (SpinnerLoader)

### SystemStatusBar
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/SystemStatusBar.tsx`
- **Kind:** react
- **Purpose:** Compact status bar showing online/offline, network quality, battery level, and device type icons with tooltips.
- **Props:** `none`
- **Variants/State:** derived from hooks (online, network, battery, device)
- **Uses:** hooks/useOnline, useNetworkState, useBattery, useDeviceDetect, Badge/Tooltip (ui-kit)

### TableWithPagination
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TableWithPagination.tsx`
- **Kind:** react
- **Purpose:** Generic paginated table wrapper combining column rendering with `PaginationControls`, plus optional per-row edit/delete actions.
- **Props:** `TableWithPaginationProps<T> { children?; currentPage; totalPages; onPageChange; startIndex?; endIndex?; totalItems; itemsPerPage; onItemsPerPageChange; data?: T[]; columns?: TableColumn<T>[]; onEdit?; onDelete? }`
- **Variants/State:** generic over row type `T`
- **Uses:** PaginationControls, Button (ui-kit)

### TaskCompletionTimeline
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TaskCompletionTimeline.tsx`
- **Kind:** react
- **Purpose:** Timeline/board of tasks with completion status, assignees, add/edit/delete dialog.
- **Props:** `none` (self-contained state)
- **Variants/State:** task CRUD dialog state (see `Task`/`TeamMember` interfaces)
- **Uses:** Avatar/Button/Card/Badge/Dialog/Input/Label/Select/DropdownMenu (ui-kit), sandbox-toast

### TaskModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TaskModal.tsx`
- **Kind:** react
- **Purpose:** Detail/edit modal for a single task: assignee, comments, time log entries, tags, SOP link, status/priority tabs.
- **Props:** `TaskModalProps` (see `Task`, `Comment`, `TimeLogEntry` interfaces)
- **Variants/State:** tabs (details/comments/time log)
- **Uses:** Dialog/Badge/Separator/Tabs/Textarea/Input (ui-kit), UserAvatar, lib/users, date-fns

<!-- bucket 0005 -->

#### apps/app-shell-app/platform/workspace-ui/src (top-level)

### TaskQuickView
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TaskQuickView.tsx`
- **Kind:** react
- **Purpose:** Compact task/meeting quick-view panel with an inline task creation form (title, priority, status, sprint/epic).
- **Props:** `{ contactId?: string; contactName?: string; meetingId?: string; meetingTitle?: string; showHeader?: boolean; maxHeight?: string; compact?: boolean; showSprintAndEpics?: boolean }`
- **Variants/State:** compact vs full, optional header, sprint/epic fields togglable; local form state.
- **Uses:** ui-kit Button/Badge/Card/Separator/Dialog/Input/Label/Textarea/Select.

### TaskRequiredAssetsModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TaskRequiredAssetsModal.tsx`
- **Kind:** react
- **Purpose:** Dialog listing required assets for a task with mock upload/checklist state.
- **Props:** `{ taskId: string; taskTitle: string; open: boolean; onOpenChange: (open: boolean) => void }`
- **Variants/State:** local `assets` list state.
- **Uses:** ui-kit Dialog/Button/Input/Label/Badge/Separator/Textarea, `./notifications/sandbox-toast`.

### TeamManagement
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TeamManagement.tsx`
- **Kind:** react
- **Purpose:** Team roster/management page with tabbed views (members, roles, etc.) and progress indicators.
- **Props:** `none`
- **Variants/State:** tab state via Tabs.
- **Uses:** ui-kit Card/Badge/Button/Tabs/Progress, `UserAvatar`, `./lib/users`, `react-router-dom` Link.

### TeamMemberDialog
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TeamMemberDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog showing a team member's profile with a mock direct-message conversation thread.
- **Props:** `{ member: User | null; open: boolean; onOpenChange: (open: boolean) => void }`
- **Variants/State:** local messages, messageText, isSending state; scroll ref.
- **Uses:** ui-kit Dialog family/Button/Input/Badge/ScrollArea/Separator/Tabs, `UserAvatar`.

### TemplatePreviewModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TemplatePreviewModal.tsx`
- **Kind:** react
- **Purpose:** Modal previewing a template's details with a "use template" action that navigates and sets app mode.
- **Props:** `{ template: TemplateData | null; open: boolean; onOpenChange: (open: boolean) => void; onUseTemplate?: (template: TemplateData) => void }`
- **Variants/State:** —
- **Uses:** ui-kit Dialog/Button/Badge/Card/ScrollArea/Separator, `useNavigate`, `useAppMode`.

### ThemePreview
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ThemePreview.tsx`
- **Kind:** react
- **Purpose:** Wraps children in a themed preview frame with light/dark and "glass" toggle controls.
- **Props:** `{ children: ReactNode; className?: string; defaultTheme?: 'light'|'dark'; defaultGlass?: boolean; showControls?: boolean; compact?: boolean }`
- **Variants/State:** theme + glass toggle local state; compact/showControls variants.
- **Uses:** ui-kit Button, `cn`, lucide Sun/Moon/Sparkles icons.

### TimeLogModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TimeLogModal.tsx`
- **Kind:** react
- **Purpose:** Dialog form for logging time against a project/task (date, project, task, hours/minutes, notes, billable).
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void }`
- **Variants/State:** local form state (date, project, task, hours, minutes, notes, billable).
- **Uses:** ui-kit Dialog/Button/Input/Label/Textarea/Select/Calendar/Popover, lucide CalendarIcon/Clock.

### ToolsCatalogLoader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ToolsCatalogLoader.tsx`
- **Kind:** react
- **Purpose:** Small loading-state placeholder shown while the tools catalog route loads.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SandboxRouteLoadingState`.

### UserAvatar
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/UserAvatar.tsx`
- **Kind:** react
- **Purpose:** Renders a user's avatar (image or initials fallback) at a configurable size, with optional tooltip.
- **Props:** `{ user?: AvatarUser | null; size?: 'xs'|'sm'|'md'|'default'|'lg'|'xl'; className?: string; showTooltip?: boolean }`
- **Variants/State:** size variants via `sizeClasses` map.
- **Uses:** ui-kit Avatar/AvatarFallback/AvatarImage, `cn`.

### VirtualList
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/VirtualList.tsx`
- **Kind:** react (util-with-jsx, generic)
- **Purpose:** Generic windowed/virtualized list renderer for large item arrays.
- **Props:** `{ items: T[]; height: number; itemHeight: number; renderItem: (item: T, index: number) => ReactNode; className?: string; overscan?: number }`
- **Variants/State:** internal scroll offset state.
- **Uses:** —

### VoiceBot
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/VoiceBot.tsx`
- **Kind:** react
- **Purpose:** Voice-command assistant widget using the Web Speech API (listen/speak, command routing, navigation).
- **Props:** `{ onClose?: () => void }`
- **Variants/State:** listening/speaking/supported flags, transcript, confidence, showCommands, lastCommand.
- **Uses:** ui-kit Button/Card/Badge, `useTheme`, `sandbox-toast`, `useNavigate`, lucide mic/volume icons.

### WorkspaceAccountMenuFixture / workspaceAccountMenuFixtureItems
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/WorkspaceAccountMenu.fixture.tsx`
- **Kind:** react
- **Purpose:** Storybook/dev fixture wrapping `WorkspaceAccountMenu` with sample menu items for local preview.
- **Props:** `none` (uses exported fixture data)
- **Variants/State:** —
- **Uses:** `WorkspaceAccountMenu`, lucide icons.

### WorkspaceAccountMenu
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/WorkspaceAccountMenu.tsx`
- **Kind:** react
- **Purpose:** User account dropdown menu (avatar trigger + menu items with custom link rendering) shared across shell surfaces.
- **Props:** `{ user: WorkspaceAccountMenuUser; items: readonly WorkspaceAccountMenuItem[]; open: boolean; onOpenChange: (open: boolean) => void; renderLink?: (args) => ReactNode; className?: string; triggerClassName?: string; menuClassName?: string }`
- **Variants/State:** open/closed controlled externally.
- **Uses:** `cn`, `UserAvatar`, lucide ChevronDown.

#### apps/app-shell-app/platform/workspace-ui/src/chat

### ChatPreferenceControls
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/ChatPreferenceControls.tsx`
- **Kind:** react
- **Purpose:** Settings form for chat preferences (density, bubble style, animations, etc.) with error/disabled states.
- **Props:** `{ settings: ChatPreferenceSettings; onSettingChange: <K>(key: K, value) => void; disabled?: boolean; error?: string | null }`
- **Variants/State:** —
- **Uses:** ui-kit Alert/Label/Select/Separator/Switch, lucide AlertCircle.

### ChatShell
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/ChatShell.tsx`
- **Kind:** react (layout)
- **Purpose:** Three-column responsive layout shell for chat (rail / timeline+composer / context panel) with collapsible side panels.
- **Props:** `{ rail?: ReactNode; header?: ReactNode; timeline: ReactNode; composer?: ReactNode; contextPanel?: ReactNode; className?: string }`
- **Variants/State:** grid layout adapts to which panels are present (`getGridClass`); local open/collapse state for side panels.
- **Uses:** ui-kit Button/Sheet-like primitives, `cn`, lucide PanelLeftOpen/PanelRightOpen.

### ContextPanel
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/ContextPanel.tsx`
- **Kind:** react
- **Purpose:** Side panel showing contextual info sections and quick actions for the active chat thread.
- **Props:** `{ title: string; description?: string; sections?: ChatContextSection[]; actions?: ChatAction[]; className?: string }`
- **Variants/State:** —
- **Uses:** ui-kit Button/Card/Separator, `cn`, `chat.types`.

### ConversationRail
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/ConversationRail.tsx`
- **Kind:** react
- **Purpose:** Left-hand conversation/thread list with search and filter controls.
- **Props:** `{ threads: ChatThread[]; activeThreadId?: string|null; onSelectThread?: (id) => void; headerTitle?: string; headerDescription?: string; searchQuery?: string; onSearchQueryChange?: (v) => void; filter?: ChatThreadFilter; onFilterChange?: (v) => void; className?: string; emptyState?: ReactNode }`
- **Variants/State:** empty-state slot.
- **Uses:** ui-kit Avatar/Badge/Button/Card/Input/ScrollArea, `cn`, lucide Search.

### MessageBubble
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/MessageBubble.tsx`
- **Kind:** react
- **Purpose:** Single chat message bubble with avatar, timestamp, delivery status, and grouping styles.
- **Props:** `{ message: ChatMessage; bubbleStyle?: ChatBubbleStyle; density?: ChatDensity; enableAnimations?: boolean; showAvatar?: boolean; showTimestamp?: boolean; showStatus?: boolean; showSender?: boolean; grouped?: boolean; className?: string }`
- **Variants/State:** bubbleStyle/density variants.
- **Uses:** ui-kit Avatar/Badge, `cn`, lucide status icons (Check, CheckCheck, Clock3, Paperclip, AlertCircle).

### MessageComposer
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/MessageComposer.tsx`
- **Kind:** react
- **Purpose:** Chat message input composer with send button, attachment/emoji/voice affordances and IME composition handling.
- **Props:** `{ value: string; onValueChange; onSend; onKeyDown?; onCompositionStart?; onCompositionEnd?; placeholder?: string; disabled?: boolean; isSending?: boolean; showAttachments?: boolean; showEmoji?: boolean; showVoice?: boolean; ... }`
- **Variants/State:** —
- **Uses:** ui-kit Button/Textarea, `cn`, `chat.types`.

### MessageTimeline
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/MessageTimeline.tsx`
- **Kind:** react
- **Purpose:** Scrollable timeline of chat messages with auto-scroll, empty state, and typing indicator.
- **Props:** `{ messages: ChatMessage[]; typingParticipants?: ChatParticipant[]; emptyTitle?: string; emptyDescription?: string; preferences?: ChatViewPreferences; className?: string; contentClassName?: string; autoScroll?: boolean }`
- **Variants/State:** auto-scroll ref/effect.
- **Uses:** ui-kit ScrollArea, `cn`, `MessageBubble`, `TypingIndicator`, lucide MessageSquare.

### ThreadHeader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/ThreadHeader.tsx`
- **Kind:** react
- **Purpose:** Header bar for an active chat thread (avatar, title, status, actions).
- **Props:** `{ title: string; description?: string; icon?: ReactNode; avatarUrl?: string; avatarFallback?: string; statusLabel?: string; meta?: ReactNode; actions?: ChatAction[]; className?: string }`
- **Variants/State:** —
- **Uses:** ui-kit Avatar/Badge/Button, `cn`.

### TypingIndicator
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/TypingIndicator.tsx`
- **Kind:** react
- **Purpose:** Shows "X is typing…" indicator with avatars for active participants.
- **Props:** `{ participants?: ChatParticipant[]; density?: ChatDensity; showAvatar?: boolean; align?: 'left'|'right'; label?: string; className?: string }`
- **Variants/State:** —
- **Uses:** ui-kit Avatar, `cn`, `chat.types`.

#### apps/app-shell-app/platform/workspace-ui/src/contexts

### AblyProvider / useAbly
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/contexts/AblyContext.tsx`
- **Kind:** context/provider
- **Purpose:** Provides an Ably realtime client/channel context to descendants for chat/notifications.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** internal client/channel memo/state.
- **Uses:** React context APIs only.

### AppModeProvider / useAppMode
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/contexts/AppModeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Tracks and exposes the current app mode ('frontend' | 'backend') across the workspace UI.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** mode state persisted via effect.
- **Uses:** React context APIs only.

### SandboxChromeProvider / useSandboxChrome
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/contexts/SandboxChromeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Exposes sandbox chrome (header/nav visibility) state to nested sandbox routes.
- **Props:** provider props include `children` plus chrome state fields
- **Variants/State:** —
- **Uses:** React context APIs only.

### ThemeProvider / useTheme
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/contexts/ThemeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Provides light/dark theme state and toggling to the workspace UI tree.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** theme state with memoized value.
- **Uses:** React context APIs only.

#### apps/app-shell-app/platform/workspace-ui/src/notifications, pages, pm, store

### toast / SandboxToaster
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/notifications/sandbox-toast.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Thin wrapper around `sonner` toast library exposing a `toast` API and a `SandboxToaster` render component.
- **Props:** `SandboxToaster(props: ToasterProps)`
- **Variants/State:** —
- **Uses:** `sonner`.

### Tools (default export)
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/pages/tools/Tools.tsx`
- **Kind:** page-level
- **Purpose:** Tools catalog page: searchable/collapsible groups of migrated sandbox routes with navigation and haptics.
- **Props:** `none` (page component)
- **Variants/State:** search query (deferred value), expanded-group state.
- **Uses:** `ToolsCatalogLoader`, ui-kit Badge/Collapsible/Input, `useHaptics`, `sandbox-route-catalog`.

### MilestonesTab
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/pm/MilestonesTab.tsx`
- **Kind:** react (memoized)
- **Purpose:** Project-management tab listing milestones with filters and a table.
- **Props:** `{ onEditClick: (...) => void }`
- **Variants/State:** filters via `useFilters`; expand/collapse state.
- **Uses:** ui-kit Card/Badge/Button, `TableWithPagination`, `FilterBar`, `GrowthMetrics`.

### ProjectsTab
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/pm/ProjectsTab.tsx`
- **Kind:** react (memoized)
- **Purpose:** Project-management tab listing/editing projects with inline create/edit form fields.
- **Props:** `{ onEditClick: (...) => void }`
- **Variants/State:** create/edit form local state, expand/collapse.
- **Uses:** ui-kit Card/Badge/Button/Input/Label/Textarea/Select/Collapsible.

### TasksTab
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/pm/TasksTab.tsx`
- **Kind:** react (memoized)
- **Purpose:** Project-management tab listing tasks with filters, edit/delete actions, table view.
- **Props:** `{ onEditClick: (...) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** ui-kit Card/Badge/Button, `TableWithPagination`, `FilterBar`, `GrowthMetrics`.

### TeamMembersTab
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/pm/TeamMembersTab.tsx`
- **Kind:** react (memoized)
- **Purpose:** Project-management tab listing team members with filters and invite/edit actions.
- **Props:** `{ onEditClick: (...) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** ui-kit Card/Badge/Button, `TableWithPagination`, `FilterBar`, `GrowthMetrics`.

### ToolsCatalogLoader (sandbox_components re-export)
- **ToolsCatalogLoader** `apps/app-shell-app/platform/workspace-ui/src/sandbox_components/ToolsCatalogLoader.tsx` — barrel re-export of `../ToolsCatalogLoader` for the sandbox_components namespace _(mirror/variant copy)_

### CartItem
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/store/CartItem.tsx`
- **Kind:** react
- **Purpose:** Renders a single shopping-cart line item with quantity controls and remove action.
- **Props:** `{ product: Product; quantity: number }`
- **Variants/State:** —
- **Uses:** ui-kit Card/Button/Input, lucide Minus/Plus/Trash2, `store-data` cart helpers.

### ProductCard
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/store/ProductCard.tsx`
- **Kind:** react
- **Purpose:** Product tile card with add-to-cart action and rating/badge display for the sandbox store demo.
- **Props:** `{ product: Product }`
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button, lucide ShoppingCart/Star/Sparkles, `store-data`, `sandbox-toast`.

### StoreHeader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/store/StoreHeader.tsx`
- **Kind:** react
- **Purpose:** Store demo header with nav, cart badge, and a cart preview/checkout dropdown.
- **Props:** `none`
- **Variants/State:** cart dropdown open state.
- **Uses:** ui-kit Button/Badge/Card, lucide ShoppingCart/Sparkles/Trash2/X, `store-data` cart helpers.

#### apps/app-shell-app/shell_components

### AccessibilityGuide
- **Path:** `apps/app-shell-app/shell_components/AccessibilityGuide.tsx`
- **Kind:** react
- **Purpose:** Documentation/demo page listing accessibility features/guidelines with expandable sections.
- **Props:** `none`
- **Variants/State:** expanded-feature local state.
- **Uses:** ui-kit Button.

### AccountSwitcher
- **Path:** `apps/app-shell-app/shell_components/AccountSwitcher.tsx`
- **Kind:** react
- **Purpose:** Dropdown to switch between multiple accounts/workspaces (org switcher) with loading/check states.
- **Props:** `AccountSwitcherProps` — `{ accounts, activeAccountId, onSelect, loading?, ... }` (interfaces `AccountSwitcherAccount`, `AccountSwitcherProps` exported)
- **Variants/State:** open/loading state.
- **Uses:** `cn`, lucide Building2/Check/ChevronsUpDown/Loader2, ui-kit dropdown primitives.

### AppRouteStatusNotice
- **Path:** `apps/app-shell-app/shell_components/AppRouteStatusNotice.tsx`
- **Kind:** react
- **Purpose:** Barrel re-export of the shared `AppRouteStatusNotice` from `@wa-aas/app-shell/offline`.
- **Props:** `none` (re-export)
- **Variants/State:** —
- **Uses:** `@wa-aas/app-shell/offline/AppRouteStatusNotice`.

### AvatarLibrary / Avatar
- **Path:** `apps/app-shell-app/shell_components/AvatarLibrary.tsx`
- **Kind:** react
- **Purpose:** Demo/library page showcasing avatar variants (role, size, status badge) via an internal `Avatar` component and an exported `AvatarLibrary` gallery.
- **Props:** internal `Avatar({ role?, size?, status?, showBadge?, className? })`; `AvatarLibrary()` takes none.
- **Variants/State:** role/size/status/badge variants; local UI state for demo controls.
- **Uses:** lucide icon set (User, Shield, Star, Crown, etc.).

<!-- bucket 0006 -->

#### apps/app-shell-app/shell_components — design-system showcase / kitchen-sink components

### ColorPalette
- **Path:** `apps/app-shell-app/shell_components/ColorPalette.tsx`
- **Kind:** react
- **Purpose:** Renders the full brand color system (11 scales, ~110 swatches) as a click-to-copy grid.
- **Props:** `none`
- **Variants/State:** local `copiedColor` state for the "Copied!" toast.
- **Uses:** none (self-contained, inline tokens).

### ComponentShowcase
- **Path:** `apps/app-shell-app/shell_components/ComponentShowcase.tsx`
- **Kind:** react
- **Purpose:** Top-level design-system demo shell with a sticky nav switching between Buttons/Colors/Typography/Spacing/Viewports/Themes/A11y/Icons/Avatars/Full-Library views.
- **Props:** `none`
- **Variants/State:** `theme` (light/glass), `appTheme` (light/dark/system), `showSettings`, `currentView`.
- **Uses:** `Button`, `ThemeSettings`, `ColorPalette`, `AccessibilityGuide`, `TypographySystem`, `SpacingSystem`, `ThemeConfiguration`, `ViewportsGuide`, `IconLibrary`, `AvatarLibrary`, `FullLibrary`.

### FullLibrary
- **Path:** `apps/app-shell-app/shell_components/FullLibrary.tsx`
- **Kind:** react
- **Purpose:** Single-page "everything" design-system doc: hero + search + scrollspy sidebar over a canonical UI component checklist, buttons demo, and every showcase sub-section.
- **Props:** `none`
- **Variants/State:** scroll-tracked `activeSection`, `visitedSections`, `searchQuery`/`searchFocused`, Cmd/Ctrl+K focus shortcut, back-to-top visibility.
- **Uses:** `Button`, `ColorPalette`, `AccessibilityGuide`, `TypographySystem`, `SpacingSystem`, `ThemeConfiguration`, `ViewportsGuide`, `IconLibrary`, `AvatarLibrary`; internal `SectionCard`, `ComponentChecklistContent`, `ButtonsContent`.

### IconLibrary
- **Path:** `apps/app-shell-app/shell_components/IconLibrary.tsx`
- **Kind:** react
- **Purpose:** Browsable/searchable grid of all Lucide icons, auto-categorized by keyword regex, with click-to-copy JSX snippet.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `selectedCategory` (20 categories), `copiedIcon`.
- **Uses:** `lucide-react` (entire icon set via `* as LucideIcons`).

### ImageWithFallback
- **Path:** `apps/app-shell-app/shell_components/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps in a built-in broken-image SVG placeholder on load error.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>`
- **Variants/State:** `didError` local state.
- **Uses:** none.

### OnboardingMilestoneLink
- **Path:** `apps/app-shell-app/shell_components/OnboardingMilestoneLink.tsx`
- **Kind:** react
- **Purpose:** Link wrapper that reports an app onboarding milestone event on navigation.
- **Props:** `{ href: string; children: ReactNode; className?: string; style?: CSSProperties; documentNavigation?: boolean; operatingModePreference?: OperatingMode; userCohortPreference?: UserCohort; appId: ShellAppId; milestone: AppOnboardingMilestone; enabled?: boolean; primaryGoal?: string|null; task?: string|null; source: string; "aria-label"?: string }`
- **Variants/State:** `—`
- **Uses:** `SubAppTransitionLink`, `reportAppOnboardingMilestone`.

### OnboardingTooltip
- **Path:** `apps/app-shell-app/shell_components/OnboardingTooltip.tsx`
- **Kind:** react
- **Purpose:** Tooltip wrapper for onboarding hints that reports viewed/dismissed telemetry events and supports manual dismissal.
- **Props:** `{ target: OnboardingTooltipTarget; appId?: ShellAppId|null; primaryGoal?: string|null; children: ReactNode; className?: string; content?: ReactNode; side?: "top"|"right"|"bottom"|"left"; align?: "start"|"center"|"end"; disabled?: boolean }`
- **Variants/State:** `dismissed`, `viewedRef` (view-once guard).
- **Uses:** `AppShellTooltip`.

### SpacingSystem
- **Path:** `apps/app-shell-app/shell_components/SpacingSystem.tsx`
- **Kind:** react
- **Purpose:** Interactive border-radius editor (slider + presets + live preview) plus static spacing-scale table and padding/gap usage examples.
- **Props:** `none`
- **Variants/State:** `customRadius`/`selectedRadius`.
- **Uses:** none (inline tokens).

### ThemeConfiguration
- **Path:** `apps/app-shell-app/shell_components/ThemeConfiguration.tsx`
- **Kind:** react
- **Purpose:** Demonstrates base theme (light/dark) + glass-mode enhancement toggle with preview swatches and implementation code snippets.
- **Props:** `none`
- **Variants/State:** `baseTheme` (light/dark), `glassMode`.
- **Uses:** none.

### ThemeSettings
- **Path:** `apps/app-shell-app/shell_components/ThemeSettings.tsx`
- **Kind:** react
- **Purpose:** Appearance/branding settings panel: light/dark/system theme picker cards, display density select, show-avatars toggle.
- **Props:** `{ theme: "light"|"dark"|"system"; onThemeChange: (theme) => void }`
- **Variants/State:** `showAvatars`, `displayDensity`, `mobilePlatform` (declared, unused in render).
- **Uses:** none (inline SVGs).

### TypographySystem
- **Path:** `apps/app-shell-app/shell_components/TypographySystem.tsx`
- **Kind:** react
- **Purpose:** Static reference doc for the responsive type scale (H1–Body across 8 viewports), font weights, guidelines, and CSS clamp() implementation examples.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `lucide-react` (`Type`).

### ViewportsGuide
- **Path:** `apps/app-shell-app/shell_components/ViewportsGuide.tsx`
- **Kind:** react
- **Purpose:** Static reference doc for the 8-device responsive breakpoint system (watch→TV) with comparison bars, device list, and CSS/Tailwind config snippets.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `lucide-react` device icons.

### WorkspaceWelcomeCard
- **Path:** `apps/app-shell-app/shell_components/WorkspaceWelcomeCard.tsx`
- **Kind:** react
- **Purpose:** Dismissible fixed-position "setup complete" onboarding toast shown after `?onboarding=1`, linking into the target workspace.
- **Props:** `{ workspaceId?: string; onboardingGoal?: string|null }`
- **Variants/State:** `isVisible`; strips the `onboarding` query param on mount via `history.replaceState`.
- **Uses:** `getShellAppById` (routes).

#### apps/app-shell-app/shell_components — shadcn/Radix-style UI primitives

### Accordion
- **Path:** `apps/app-shell-app/shell_components/accordion.tsx`
- **Kind:** react
- **Purpose:** Radix Accordion wrapper (Root/Item/Trigger/Content) with chevron rotation animation.
- **Props:** passthrough of `@radix-ui/react-accordion` props per part.
- **Variants/State:** open/closed via Radix data-state.
- **Uses:** `@radix-ui/react-accordion`, `cn`.

### AlertDialog
- **Path:** `apps/app-shell-app/shell_components/alert-dialog.tsx`
- **Kind:** react
- **Purpose:** Radix AlertDialog wrapper (Trigger/Portal/Overlay/Content/Header/Footer/Title/Description/Action/Cancel) styled with modal design tokens.
- **Props:** passthrough of `@radix-ui/react-alert-dialog` props per part.
- **Variants/State:** open/closed animations via data-state.
- **Uses:** `@radix-ui/react-alert-dialog`, `buttonVariants`, `cn`.

### Alert
- **Path:** `apps/app-shell-app/shell_components/alert.tsx`
- **Kind:** react
- **Purpose:** Alert box (root + Title + Description) with icon-aware grid layout.
- **Props:** `React.ComponentProps<"div"> & VariantProps<typeof alertVariants>`
- **Variants/State:** `variant`: default | destructive | success | warning | info.
- **Uses:** `class-variance-authority`, `cn`.

### AspectRatio
- **Path:** `apps/app-shell-app/shell_components/aspect-ratio.tsx`
- **Kind:** react
- **Purpose:** Thin wrapper around Radix `AspectRatio.Root`.
- **Props:** passthrough of `@radix-ui/react-aspect-ratio` Root props.
- **Variants/State:** `—`
- **Uses:** `@radix-ui/react-aspect-ratio`.

### AssetSlot (+ AssetAnimationSlot, AssetIconSlot, AssetLottieSlot, AssetPhotoSlot, AssetPreviewSlot, AssetVideoSlot)
- **Path:** `apps/app-shell-app/shell_components/asset-slots.tsx`
- **Kind:** react
- **Purpose:** Generic polymorphic "asset slot" marker element (`data-asset-slot`) with typed convenience wrappers per asset kind (icon/photo/video/lottie/animation/preview).
- **Props:** `AssetSlotProps<T> = { as?: T; assetSlot: AssetSlotKind; className?: string } & rest`
- **Variants/State:** `assetSlot` kind union.
- **Uses:** `cn`.

### Avatar (+ AvatarImage, AvatarFallback)
- **Path:** `apps/app-shell-app/shell_components/avatar.tsx`
- **Kind:** react
- **Purpose:** Radix Avatar wrapper with circular image/fallback slots.
- **Props:** passthrough of `@radix-ui/react-avatar` props per part.
- **Variants/State:** `—`
- **Uses:** `@radix-ui/react-avatar`, `cn`.

### Badge
- **Path:** `apps/app-shell-app/shell_components/badge.tsx`
- **Kind:** react
- **Purpose:** Inline tag/badge component built on CVA with token-driven color variants.
- **Props:** `React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }`
- **Variants/State:** `variant`: default|secondary|destructive|outline|success|warning|info; `size`: sm|default|lg; `shape`: default|pill.
- **Uses:** `@radix-ui/react-slot`, `class-variance-authority`, `cn`.

### Breadcrumb (+ List, Item, Link, Page, Separator, Ellipsis)
- **Path:** `apps/app-shell-app/shell_components/breadcrumb.tsx`
- **Kind:** react
- **Purpose:** Semantic breadcrumb nav parts (`nav`/`ol`/`li`/`a`/`span`) with chevron separator and ellipsis overflow marker.
- **Props:** passthrough of native element props per part.
- **Variants/State:** `—`
- **Uses:** `@radix-ui/react-slot`, `lucide-react` (ChevronRight, MoreHorizontal), `cn`.

### Button (+ CloseButton, buttonVariants)
- **Path:** `apps/app-shell-app/shell_components/button.tsx`
- **Kind:** react
- **Purpose:** Core button component with CVA variants/sizes, optional `asChild` polymorphism, and a `loading` state that shows a spinner and sets aria-busy.
- **Props:** `React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean; loading?: boolean }`
- **Variants/State:** `variant`: default|destructive|outline|secondary|ghost|link|success|warning|info; `size`: xs|default|sm|lg|icon|icon-sm|icon-lg.
- **Uses:** `@radix-ui/react-slot`, `class-variance-authority`, `lucide-react` (Loader2Icon, XIcon), `cn`. `CloseButton` is an icon-only ghost Button preset.

### Calendar
- **Path:** `apps/app-shell-app/shell_components/calendar.tsx`
- **Kind:** react
- **Purpose:** Styled wrapper around `react-day-picker`'s `DayPicker` with token-driven classNames for nav/day/selection states.
- **Props:** `React.ComponentProps<typeof DayPicker>`
- **Variants/State:** single/range mode support via `props.mode`; today/selected/outside/disabled day states.
- **Uses:** `react-day-picker`, `buttonVariants`, `lucide-react` (ChevronLeft/Right), `cn`.

### Card (+ CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter)
- **Path:** `apps/app-shell-app/shell_components/card.tsx`
- **Kind:** react
- **Purpose:** Composable card container parts with token-driven surface/border styling.
- **Props:** `React.ComponentProps<"div">` per part.
- **Variants/State:** `—`
- **Uses:** `cn`.

### Carousel (+ CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, useCarousel)
- **Path:** `apps/app-shell-app/shell_components/carousel.tsx`
- **Kind:** react
- **Purpose:** Embla-powered carousel with keyboard arrow support and prev/next controls, exposing an `api` via context and optional `setApi` callback.
- **Props:** `{ opts?; plugins?; orientation?: "horizontal"|"vertical"; setApi?: (api) => void } & React.ComponentProps<"div">`
- **Variants/State:** `canScrollPrev`/`canScrollNext`; horizontal/vertical orientation.
- **Uses:** `embla-carousel-react`, `Button`, `lucide-react` (ArrowLeft/Right), `cn`.

### CartSummary
- **Path:** `apps/app-shell-app/shell_components/cart-summary.tsx`
- **Kind:** react
- **Purpose:** Presentational order-summary card that lists cart line items, derives the subtotal, and renders an optional footer (e.g. checkout button).
- **Props:** `{ items: CartItem[]; currency?: string; title?: string; formatPrice?: (cents, currency?) => string; onRemoveItem?: (item) => void; footer?: ReactNode } & React.ComponentProps<"div">`
- **Variants/State:** derives `totalCents` from items; empty-cart message.
- **Uses:** `Button`, `Card`/`CardHeader`/`CardContent`/`CardFooter`/`CardTitle`, `@wa-aas/checkout-core` `CartItem`, `cn`.

### Chart primitives (ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle, + re-exported Recharts chart types)
- **Path:** `apps/app-shell-app/shell_components/chart.tsx`
- **Kind:** react
- **Purpose:** Recharts wrapper layer: theming via injected `<style>` CSS vars per series color, token-styled tooltip/legend content renderers, and an accessibility-layer HOC applied to all chart type exports (AreaChart, BarChart, PieChart, etc.).
- **Props:** `ChartContainerProps = { config: ChartConfig } & React.ComponentProps<"div">`; `ChartTooltipProps` extends Recharts Tooltip props.
- **Variants/State:** `indicator`: line|dot|dashed on `ChartTooltipContent`.
- **Uses:** `recharts`, `cn`.

### Checkbox
- **Path:** `apps/app-shell-app/shell_components/checkbox.tsx`
- **Kind:** react
- **Purpose:** Radix Checkbox wrapper with check-icon indicator and field validation state styling.
- **Props:** `React.ComponentProps<typeof CheckboxPrimitive.Root> & { validationState?: FieldValidationState }`
- **Variants/State:** checked/unchecked/indeterminate via Radix; `validationState`.
- **Uses:** `@radix-ui/react-checkbox`, `lucide-react` (CheckIcon), `cn`, `fieldValidationClasses`.

### CheckoutForm
- **Path:** `apps/app-shell-app/shell_components/checkout-form.tsx`
- **Kind:** react
- **Purpose:** Presentational controlled checkout form (name/email/optional note) with error/status live regions and a submit button; payment fields are slotted via `children`.
- **Props:** `CheckoutFormProps = { values: CheckoutFormValues; onValuesChange?; onSubmit?; submitting?: boolean; submitLabel?: string; error?: string|null; status?: ReactNode; showNote?: boolean; children?: ReactNode } & form props`
- **Variants/State:** `submitting` disables/labels the submit button.
- **Uses:** `Button`, `Input`, `Label`, `@wa-aas/checkout-core` `CheckoutFormValues`, `cn`.

### Collapsible (+ CollapsibleTrigger, CollapsibleContent)
- **Path:** `apps/app-shell-app/shell_components/collapsible.tsx`
- **Kind:** react
- **Purpose:** Thin Radix Collapsible wrapper.
- **Props:** passthrough of `@radix-ui/react-collapsible` props per part.
- **Variants/State:** `—`
- **Uses:** `@radix-ui/react-collapsible`.

### Command (+ CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, CommandSeparator)
- **Path:** `apps/app-shell-app/shell_components/command.tsx`
- **Kind:** react
- **Purpose:** `cmdk`-based command palette, with `CommandDialog` wrapping it in a `Dialog` for a searchable modal palette.
- **Props:** passthrough of `cmdk` `Command` primitive props per part; `CommandDialog` adds `title`/`description`.
- **Variants/State:** selected item highlighting via `data-selected`.
- **Uses:** `cmdk`, `Dialog`/`DialogContent`/`DialogHeader`/`DialogTitle`/`DialogDescription`, `lucide-react` (SearchIcon), `cn`.

### ContextMenu (+ Trigger, Group, Portal, Sub, RadioGroup, SubTrigger, SubContent, Content, Item, CheckboxItem, RadioItem, Label, Separator, Shortcut)
- **Path:** `apps/app-shell-app/shell_components/context-menu.tsx`
- **Kind:** react
- **Purpose:** Full Radix ContextMenu wrapper set mirroring DropdownMenu's structure/styling for right-click menus.
- **Props:** passthrough of `@radix-ui/react-context-menu` props per part.
- **Variants/State:** `ContextMenuItem` `variant`: default|destructive; `inset` layout flag.
- **Uses:** `@radix-ui/react-context-menu`, `lucide-react` (CheckIcon, ChevronRightIcon, CircleIcon), `cn`.

### CustomModal
- **Path:** `apps/app-shell-app/shell_components/custom-modal.tsx`
- **Kind:** react
- **Purpose:** Hand-built Radix Dialog-based modal with configurable size, optional header (title/subtitle/close button), used as an alternative to the standard `Dialog` for custom layouts.
- **Props:** `{ open: boolean; onClose: () => void; children: ReactNode; title?; subtitle?; size?: "sm"|"md"|"lg"|"xl"; showHeader?; showCloseButton?; className?; overlayClassName?; headerClassName?; bodyClassName?; closeButtonClassName? }`
- **Variants/State:** `size` controls max-width; conditional header rendering.
- **Uses:** `@radix-ui/react-dialog`, `lucide-react` (X), `cn`.

### DatePicker / DateRangePicker
- **Path:** `apps/app-shell-app/shell_components/date-picker.tsx`
- **Kind:** react
- **Purpose:** Popover-triggered single-date and date-range pickers built on `Calendar` + `Popover`, with clear button and customizable formatting.
- **Props:** `DatePickerProps = { date?; onSelect?; placeholder?; disabled?; className?; disabledDates?; clearable?; clearLabel?; formatDate?; triggerProps?; calendarProps?; popoverContentProps? }`; `DateRangePickerProps` analogous with `from`/`to`/`numberOfMonths`.
- **Variants/State:** `open` popover state; clearable action visibility.
- **Uses:** `Calendar`, `Popover`/`PopoverTrigger`/`PopoverContent`, `Button`, `date-fns`, `lucide-react` (CalendarIcon, X), `cn`.

### Dialog (+ Trigger, Portal, Close, Overlay, Content, Header, Footer, Title, Description)
- **Path:** `apps/app-shell-app/shell_components/dialog.tsx`
- **Kind:** react
- **Purpose:** Radix Dialog wrapper set with token-driven modal surface styling and an optional built-in close button.
- **Props:** passthrough of `@radix-ui/react-dialog` props per part; `DialogContent` adds `showCloseButton?: boolean`.
- **Variants/State:** open/closed animations.
- **Uses:** `@radix-ui/react-dialog`, `lucide-react` (XIcon), `cn`.

### Drawer (+ Trigger, Portal, Close, Overlay, Content, Header, Footer, Title, Description)
- **Path:** `apps/app-shell-app/shell_components/drawer.tsx`
- **Kind:** react
- **Purpose:** `vaul`-based drawer wrapper supporting top/bottom/left/right directions with a drag handle.
- **Props:** passthrough of `vaul` `Drawer` primitive props per part.
- **Variants/State:** `data-vaul-drawer-direction` driven layout (top/bottom/left/right).
- **Uses:** `vaul`, `cn`.

### DropdownMenu (+ Portal, Trigger, Content, Group, Item, CheckboxItem, RadioGroup, RadioItem, Label, Separator, Shortcut, Sub, SubTrigger, SubContent)
- **Path:** `apps/app-shell-app/shell_components/dropdown-menu.tsx`
- **Kind:** react
- **Purpose:** Full Radix DropdownMenu wrapper set with token-driven menu styling.
- **Props:** passthrough of `@radix-ui/react-dropdown-menu` props per part.
- **Variants/State:** `DropdownMenuItem` `variant`: default|destructive; `inset` flag.
- **Uses:** `@radix-ui/react-dropdown-menu`, `lucide-react` (CheckIcon, ChevronRightIcon, CircleIcon), `cn`.

### Form (+ FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage, useFormField)
- **Path:** `apps/app-shell-app/shell_components/form.tsx`
- **Kind:** react
- **Purpose:** `react-hook-form` integration layer providing field context, accessible label/description/message wiring, and validation-state-aware error messaging with tone icons.
- **Props:** `FormField` takes `ControllerProps`; `FormMessage` takes `{ variant?: FieldValidationState } & <p> props`.
- **Variants/State:** `FormMessage` tone: error|warning|success (RHF error always wins).
- **Uses:** `react-hook-form`, `@radix-ui/react-label`, `@radix-ui/react-slot`, `lucide-react` (CircleAlert, CircleCheck, TriangleAlert), `Label`, `cn`.

### HoverCard (+ HoverCardTrigger, HoverCardContent)
- **Path:** `apps/app-shell-app/shell_components/hover-card.tsx`
- **Kind:** react
- **Purpose:** Radix HoverCard wrapper for popover-on-hover content.
- **Props:** passthrough of `@radix-ui/react-hover-card` props per part.
- **Variants/State:** `—`
- **Uses:** `@radix-ui/react-hover-card`, `cn`.

### ImageTooltipHotspot / ImageTooltipOverlay / BeforeAfterTooltipSlider
- **Path:** `apps/app-shell-app/shell_components/image-tooltips.tsx`
- **Kind:** react
- **Purpose:** Image annotation system: positioned tooltip "hotspot" markers over an image (`ImageTooltipOverlay`), plus a draggable/keyboard-accessible before/after comparison slider (`BeforeAfterTooltipSlider`) with its own hotspot layer.
- **Props:** `ImageTooltipOverlayProps = { src; alt; hotspots?; children?; imageClassName?; overlayClassName?; imageProps?; renderHotspot? }`; `BeforeAfterTooltipSliderProps = { before; after; hotspots?; value?; defaultValue?; onValueChange?; label?; step?; showLabels?; ...classNames }`.
- **Variants/State:** hotspot `side`/`align`/`disabled`/`delayDuration`; slider drag state (`isDragging`), controlled/uncontrolled `value`, keyboard stepping (Arrow/Home/End/PageUp/PageDown).
- **Uses:** `ImageWithFallback`, `Tooltip`/`TooltipContent`/`TooltipTrigger`, `lucide-react` (ChevronLeft/Right, Plus), `cn`.

<!-- bucket 0007 -->

#### apps/app-shell-app/shell_components

### ImageWithFallback
- **Path:** `apps/app-shell-app/shell_components/image-with-fallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps to an inline base64 broken-image placeholder graphic on `onError`.
- **Props:** `ImgHTMLAttributes<HTMLImageElement>` (plus `data-slot`/`data-asset-slot` passthrough)
- **Variants/State:** local `didError` boolean state
- **Uses:** —

### InputOTP / InputOTPGroup / InputOTPSlot / InputOTPSeparator
- **Path:** `apps/app-shell-app/shell_components/input-otp.tsx`
- **Kind:** react
- **Purpose:** One-time-passcode input built on `input-otp`'s `OTPInput`, with per-slot active/caret rendering and group-level validation styling.
- **Props:** `InputOTP: ComponentProps<typeof OTPInput> & { containerClassName? }`; `InputOTPGroup: ComponentProps<"div"> & { validationState? }`; `InputOTPSlot: { index: number } & ComponentProps<"div">`; `InputOTPSeparator: ComponentProps<"div">`
- **Variants/State:** `validationState` (warning/success/error) on group; active/caret state per slot via `OTPInputContext`
- **Uses:** `input-otp`, lucide `MinusIcon`, shell `cn`/`FieldValidationState` util

### Input
- **Path:** `apps/app-shell-app/shell_components/input.tsx`
- **Kind:** react
- **Purpose:** Styled base `<input>` field with token-driven surface/border/focus styling and validation state.
- **Props:** `ComponentProps<"input"> & { validationState?: FieldValidationState }`
- **Variants/State:** `validationState` (warning/success/error)
- **Uses:** shell `cn`, `fieldValidationClasses`

### Label
- **Path:** `apps/app-shell-app/shell_components/label.tsx`
- **Kind:** react
- **Purpose:** Radix `Label` wrapper with disabled/peer-disabled styling.
- **Props:** `ComponentProps<typeof LabelPrimitive.Root>`
- **Variants/State:** —
- **Uses:** `@radix-ui/react-label`

### LaunchpadBrand (+ resolveLaunchpadHref)
- **Path:** `apps/app-shell-app/shell_components/launchpad-brand.tsx`
- **Kind:** react
- **Purpose:** Brand logo/link to `/launchpad`, animating label visibility and rewriting the href to the dev shell port (3000) when on a local non-shell port.
- **Props:** `{ href?: string; label?: string; showLabel?: boolean; theme?: "light"|"dark"; textColor?: string; style?: CSSProperties }`
- **Variants/State:** `showLabel` toggle drives width/opacity transition; local `resolvedHref` state via effect
- **Uses:** lucide `Layers`

### ChartLoadingShell / LazyChartContainer / createLazyChart
- **Path:** `apps/app-shell-app/shell_components/lazy-chart.tsx`
- **Kind:** react
- **Purpose:** Skeleton placeholder plus `next/dynamic`-based lazy loader for the shared `ChartContainer` (and a generic lazy-chart factory), avoiding SSR for chart libs.
- **Props:** `ChartLoadingShell: ComponentProps<"div">`; `LazyChartContainer: ChartContainerProps`; `createLazyChart<TProps>(loader)`
- **Variants/State:** —
- **Uses:** `next/dynamic`, shell `chart` module's `ChartContainer`

### Menubar family
- **Path:** `apps/app-shell-app/shell_components/menubar.tsx`
- **Kind:** react
- **Purpose:** Full Radix Menubar primitive wrapper set (menu, trigger, content, items, checkbox/radio items, submenu, separators, shortcuts) with design-token styling.
- **Props:** each sub-component forwards its Radix primitive's props; `MenubarItem` adds `{ inset?: boolean; variant?: "default"|"destructive" }`
- **Variants/State:** item `variant` destructive styling; open/closed data-state animations
- **Uses:** `@radix-ui/react-menubar`, lucide `CheckIcon`/`ChevronRightIcon`/`CircleIcon`

### MiniAreaChart
- **Path:** `apps/app-shell-app/shell_components/mini-area-chart.tsx`
- **Kind:** react
- **Purpose:** Hand-rolled responsive SVG multi-series area/line chart with hover tooltip and resize-observed width.
- **Props:** `{ data: DataPoint[]; series: SeriesConfig[]; labelKey: string; height?: number }`
- **Variants/State:** hover `tooltip` state, `svgWidth` via ResizeObserver
- **Uses:** —

### MiniDonut
- **Path:** `apps/app-shell-app/shell_components/mini-donut.tsx`
- **Kind:** react
- **Purpose:** Hand-rolled SVG donut chart with per-segment hover highlighting and a floating value tooltip.
- **Props:** `{ data: DonutSegment[]; width?: number; height?: number; innerRadius?: number; outerRadius?: number; paddingAngle?: number }`
- **Variants/State:** `hovered` segment index state
- **Uses:** —

### MobileKeyboardProvider / useMobileKeyboardContext
- **Path:** `apps/app-shell-app/shell_components/mobile-keyboard-provider.tsx`
- **Kind:** context/provider
- **Purpose:** Detects mobile devices/on-screen keyboard via `visualViewport`, prevents input-zoom, and scrolls focused inputs into view; exposes state/actions via context.
- **Props:** `{ children: ReactNode; adjustViewport?: boolean; scrollToInput?: boolean; preventZoom?: boolean; inputSelector?: string }`
- **Variants/State:** `isVisible`, `height`, `isMobile`, `isSupported` state; adds `platform-ios`/`platform-android`/`platform-browser` body classes
- **Uses:** —

### Modal / ConfirmDialog / EmptyState
- **Path:** `apps/app-shell-app/shell_components/modal.tsx`
- **Kind:** react
- **Purpose:** Radix-Dialog-based generic modal with title/subtitle/close button; a confirm dialog variant (danger/default); and an empty-state block (icon, title, description, optional CTA).
- **Props:** `Modal: { open; onClose; title; subtitle?; children; size?: "sm"|"md"|"lg"|"xl" }`; `ConfirmDialog: { open; onClose; onConfirm; title; message; confirmLabel?; variant?: "danger"|"default" }`; `EmptyState: { icon: ReactNode|LucideIcon; title; description; action?: {label; onClick} }`
- **Variants/State:** `Modal.size`, `ConfirmDialog.variant`
- **Uses:** `@radix-ui/react-dialog`, lucide `X`

### NavigationMenu family
- **Path:** `apps/app-shell-app/shell_components/navigation-menu.tsx`
- **Kind:** react
- **Purpose:** Radix NavigationMenu wrapper set (root/list/item/trigger/content/link/indicator/viewport) with cva trigger styling.
- **Props:** `NavigationMenu` adds `{ viewport?: boolean }`; others forward their Radix props
- **Variants/State:** open/closed motion data-states
- **Uses:** `@radix-ui/react-navigation-menu`, `class-variance-authority`, lucide `ChevronDownIcon`

### Pagination family
- **Path:** `apps/app-shell-app/shell_components/pagination.tsx`
- **Kind:** react
- **Purpose:** Pagination nav (`Pagination`, `PaginationContent/Item/Link/Previous/Next/Ellipsis`) built on the shared `Button` variants.
- **Props:** `PaginationLink: { isActive? } & Pick<ButtonProps,"size"> & ComponentProps<"a">`
- **Variants/State:** `isActive` toggles outline/ghost button variant
- **Uses:** shell `Button`/`buttonVariants`, lucide chevrons/ellipsis icons

### Popover / PopoverTrigger / PopoverContent / PopoverAnchor
- **Path:** `apps/app-shell-app/shell_components/popover.tsx`
- **Kind:** react
- **Purpose:** Thin Radix Popover wrapper set with token-styled content panel.
- **Props:** forwards Radix Popover primitive props
- **Variants/State:** —
- **Uses:** `@radix-ui/react-popover`

### PricingTable
- **Path:** `apps/app-shell-app/shell_components/pricing-table.tsx`
- **Kind:** react
- **Purpose:** Stateless responsive pricing-plan grid (cards with badge, price, feature list, CTA) driven by a `PricingPlan[]` view-model.
- **Props:** `{ plans: PricingPlan[]; selectedId?; onSelectPlan?; formatPrice?; currency?; ctaLabel? } & Omit<ComponentProps<"div">,"onSelect">`
- **Variants/State:** controlled `selectedId` selection; `plan.featured` styling
- **Uses:** shell `Badge`, `Button`, `Card*`, `@wa-aas/checkout-core/view-models` `PricingPlan` type

### Progress
- **Path:** `apps/app-shell-app/shell_components/progress.tsx`
- **Kind:** react
- **Purpose:** Radix Progress bar wrapper translating `value` into an indicator transform.
- **Props:** `ComponentProps<typeof ProgressPrimitive.Root>`
- **Variants/State:** —
- **Uses:** `@radix-ui/react-progress`

### RadioGroup / RadioGroupItem
- **Path:** `apps/app-shell-app/shell_components/radio-group.tsx`
- **Kind:** react
- **Purpose:** Radix RadioGroup wrapper with group-level validation state bridged from `aria-invalid` to `data-validation`, styled per item.
- **Props:** `RadioGroup: ComponentProps<typeof RadioGroupPrimitive.Root> & { validationState? }`
- **Variants/State:** `validationState` (warning/success/error)
- **Uses:** `@radix-ui/react-radio-group`, lucide `CircleIcon`

### ResizablePanelGroup / ResizablePanel / ResizableHandle
- **Path:** `apps/app-shell-app/shell_components/resizable.tsx`
- **Kind:** react
- **Purpose:** `react-resizable-panels` wrapper with an optional grip-handle affordance.
- **Props:** `ResizableHandle` adds `{ withHandle? }`; others forward library props
- **Variants/State:** —
- **Uses:** `react-resizable-panels`, lucide `GripVerticalIcon`

### ScrollArea / ScrollBar
- **Path:** `apps/app-shell-app/shell_components/scroll-area.tsx`
- **Kind:** react
- **Purpose:** Radix ScrollArea wrapper with a custom scrollbar/thumb.
- **Props:** `ScrollBar` adds `orientation` ("vertical"|"horizontal")
- **Variants/State:** —
- **Uses:** `@radix-ui/react-scroll-area`

### Select family
- **Path:** `apps/app-shell-app/shell_components/select.tsx`
- **Kind:** react
- **Purpose:** Radix Select wrapper set (trigger/content/item/label/separator/scroll buttons) with size and field-validation styling.
- **Props:** `SelectTrigger: { size?: "sm"|"default"; validationState? }`
- **Variants/State:** `size`, `validationState`
- **Uses:** `@radix-ui/react-select`, lucide check/chevron icons

### Separator
- **Path:** `apps/app-shell-app/shell_components/separator.tsx`
- **Kind:** react
- **Purpose:** Radix Separator wrapper (horizontal/vertical divider line).
- **Props:** `ComponentProps<typeof SeparatorPrimitive.Root>`
- **Variants/State:** `orientation`
- **Uses:** `@radix-ui/react-separator`

### Sheet family
- **Path:** `apps/app-shell-app/shell_components/sheet.tsx`
- **Kind:** react
- **Purpose:** Radix Dialog-based slide-in "sheet" panel (from any of 4 sides) with header/footer/title/description slots and optional close button.
- **Props:** `SheetContent: { showCloseButton?: boolean; side?: "top"|"right"|"bottom"|"left" } & ComponentProps<typeof SheetPrimitive.Content>`
- **Variants/State:** `side`
- **Uses:** `@radix-ui/react-dialog`, lucide `XIcon`

### Skeleton
- **Path:** `apps/app-shell-app/shell_components/skeleton.tsx`
- **Kind:** react
- **Purpose:** Generic loading-placeholder `<div>` (`.wa-skeleton` class).
- **Props:** `ComponentProps<"div">`
- **Variants/State:** —
- **Uses:** —

### Slider
- **Path:** `apps/app-shell-app/shell_components/slider.tsx`
- **Kind:** react
- **Purpose:** Radix Slider wrapper supporting single/range thumbs with validation-state coloring.
- **Props:** `ComponentProps<typeof SliderPrimitive.Root> & { validationState? }`
- **Variants/State:** `validationState`, thumb count derived from `value`/`defaultValue`
- **Uses:** `@radix-ui/react-slider`

### Toaster
- **Path:** `apps/app-shell-app/shell_components/sonner.tsx`
- **Kind:** react
- **Purpose:** `sonner` toast renderer wired to `next-themes` and token-based colors.
- **Props:** `ToasterProps`
- **Variants/State:** theme-driven (light/dark/system)
- **Uses:** `sonner`, `next-themes`

### Spinner
- **Path:** `apps/app-shell-app/shell_components/spinner.tsx`
- **Kind:** react
- **Purpose:** Loading spinner `<div role="status">` with size variants.
- **Props:** `ComponentProps<"div"> & { size?: "sm"|"md"|"lg" }`
- **Variants/State:** `size`
- **Uses:** —

### Switch
- **Path:** `apps/app-shell-app/shell_components/switch.tsx`
- **Kind:** react
- **Purpose:** Radix Switch (toggle) wrapper with validation-state styling.
- **Props:** `ComponentProps<typeof SwitchPrimitive.Root> & { validationState? }`
- **Variants/State:** `validationState`, checked/unchecked
- **Uses:** `@radix-ui/react-switch`

### Table family
- **Path:** `apps/app-shell-app/shell_components/table.tsx`
- **Kind:** react
- **Purpose:** Plain HTML `<table>` primitive set (container, header, body, footer, row, head, cell, caption) with token styling and horizontal scroll wrapper.
- **Props:** each forwards its native element's `ComponentProps`
- **Variants/State:** —
- **Uses:** —

### Tabs family
- **Path:** `apps/app-shell-app/shell_components/tabs.tsx`
- **Kind:** react
- **Purpose:** Radix Tabs wrapper (root/list/trigger/content) with token-styled pill tab list.
- **Props:** forwards Radix Tabs primitive props
- **Variants/State:** active/inactive tab data-state
- **Uses:** `@radix-ui/react-tabs`

### Textarea
- **Path:** `apps/app-shell-app/shell_components/textarea.tsx`
- **Kind:** react
- **Purpose:** Styled multi-line text field with validation state.
- **Props:** `ComponentProps<"textarea"> & { validationState? }`
- **Variants/State:** `validationState`
- **Uses:** —

### ToggleGroup / ToggleGroupItem
- **Path:** `apps/app-shell-app/shell_components/toggle-group.tsx`
- **Kind:** react
- **Purpose:** Radix ToggleGroup wrapper propagating variant/size from the group root down to items via context.
- **Props:** `VariantProps<typeof toggleVariants>` on both root and items
- **Variants/State:** `variant` ("default"|"outline"), `size`
- **Uses:** `@radix-ui/react-toggle-group`, local `toggleVariants` from `toggle.tsx`

### Toggle (+ toggleVariants)
- **Path:** `apps/app-shell-app/shell_components/toggle.tsx`
- **Kind:** react
- **Purpose:** Radix Toggle (pressed button) wrapper with cva variant/size styling.
- **Props:** `ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>`
- **Variants/State:** `variant` ("default"|"outline"), `size` ("default"|"sm"|"lg")
- **Uses:** `@radix-ui/react-toggle`, `class-variance-authority`

### Tooltip family
- **Path:** `apps/app-shell-app/shell_components/tooltip.tsx`
- **Kind:** react
- **Purpose:** Radix Tooltip wrapper set (provider auto-wrapped into `Tooltip`, trigger, content with arrow).
- **Props:** forwards Radix Tooltip primitive props
- **Variants/State:** —
- **Uses:** `@radix-ui/react-tooltip`

### workspace-loader-bar / workspace-loading-card / workspace-shell-loading
- **Path:** `apps/app-shell-app/shell_components/workspace-loader-bar.tsx`, `workspace-loading-card.tsx`, `workspace-shell-loading.tsx`
- **Kind:** react (barrel re-export)
- **Purpose:** Each file is a one-line `export * from "@wa-aas/app-shell/components/<name>"` re-export; the real implementation lives in `@wa-aas/app-shell`, not in `shell_components`.
- **Props:** n/a (barrel)
- **Variants/State:** —
- **Uses:** —

### Sidebar system (useSidebar, SidebarProvider, Sidebar, SidebarTrigger/Rail/Inset/Input/Header/Footer/Separator/Content/Group*/Menu*)
- **Path:** `apps/app-shell-app/shell_components/sidebar.tsx`
- **Kind:** react (large composite component set, ~726 lines)
- **Purpose:** Full collapsible application-sidebar system: context/provider for open/collapsed/mobile state, the sidebar shell itself (offcanvas/icon/none collapsible modes, left/right side), plus menu/group/submenu building blocks and a loading skeleton menu item.
- **Props:** `SidebarProvider: { defaultOpen?; open?; onOpenChange?; ...ComponentProps<"div"> }`; `Sidebar: { side?: "left"|"right"; variant?: "sidebar"|"floating"|"inset"; collapsible?: "offcanvas"|"icon"|"none" }`; `SidebarMenuButton`/`SidebarMenuAction` add `asChild`/`isActive`/tooltip-related props
- **Variants/State:** open/collapsed (desktop) + openMobile (via `useIsMobile`), keyboard shortcut toggle, `data-state`/`data-collapsible`/`data-variant`/`data-side` attributes throughout
- **Uses:** shell `Sheet`, `Tooltip`, `Input`, `Separator`, `Skeleton`, `Button`, internal `useIsMobile` hook

### DesignSystemMotionProvider / MotionBox / FadeIn / ScaleIn / SlideIn / Stagger / StaggerItem / RevealOnScroll / PressableMotion / LottiePrimitive / RivePrimitive (+ motion hooks/loaders)
- **Path:** `apps/app-shell-app/shell_components/motion.tsx`
- **Kind:** util-with-jsx (large motion/animation utility module, ~1397 lines)
- **Purpose:** Central design-system animation layer: wraps `motion/react` primitives with token-driven durations/easings, exposes declarative building blocks (`FadeIn`, `ScaleIn`, `SlideIn`, `Stagger`/`StaggerItem`, `RevealOnScroll`, `PressableMotion`), a `DesignSystemMotionProvider` for reduced-motion/global config, lazy loaders for optional animation libs (gsap, anime, auto-animate, lenis, react-spring, rive, use-gesture), and hooks (`useGsapAnimation`, `useGsapScrollTrigger`, `useAnimeAnimation`, `useAutoAnimate`, `useLenisScroll`).
- **Props:** varies per component/hook — declarative wrappers take `variants`/`transition`/direction/duration-key style props layered over `HTMLMotionProps`
- **Variants/State:** motion presets (fade/scale/slide-*), duration keys (instant/fast/normal/slow/scroll/reduced), easing keys (standard/in/out/emphasized), reduced-motion behavior (pause/stop/poster/hide)
- **Uses:** `motion/react` (`AnimatePresence`, `MotionConfig`, `motion`, `useInView`, `useReducedMotion`), optional dynamic imports of `gsap`, `gsap/ScrollTrigger`, and other animation libs

#### apps/app-shell-app/shell_pages

### APIDocsPage
- **Path:** `apps/app-shell-app/shell_pages/APIDocsPage.tsx`
- **Kind:** page-level
- **Purpose:** Full API-reference documentation page: searchable/categorized endpoint catalog (auth, etc.) rendered as cards/tabs with copy-to-clipboard code samples.
- **Props:** none (uses internal `useEndpointCatalog` hook + local `./api-docs-catalog` data)
- **Variants/State:** search query, selected category/tab, copied-code state
- **Uses:** `@wa-aas/ui-kit/primitives` (`Card*`, `Tabs*`, `Badge`, `Button`, `Input`, `Separator`, `Alert*`, `ScrollArea`), `@wa-aas/workspace-ui/LegacyWorkspaceLayout` `Layout`, local `appDomainApiEndpoints`/`APIEndpoint` from `./api-docs-catalog`

### AgenticWorkflowBuilderPage
- **Path:** `apps/app-shell-app/shell_pages/AgenticWorkflowBuilderPage.tsx`
- **Kind:** page-level
- **Purpose:** Visual workflow/automation builder page: node palette (triggers/actions/agents/integrations), canvas with draggable nodes and connections, per-node config sheet.
- **Props:** default export, no external props (internal `WorkflowNode`/`WorkflowConnection` state)
- **Variants/State:** node/connection arrays, selected node, drag position state, category/tab filters
- **Uses:** `@wa-aas/ui-kit/primitives` (`Card*`, `Button`, `Input`, `Label`, `Tabs*`, `Sheet*`, `Select*`, `Textarea`, `Badge`, `Switch`), many lucide icons

<!-- bucket 0008 -->

#### apps/app-shell-app/shell_pages

### AgentsDataMap
- **Path:** `apps/app-shell-app/shell_pages/AgentsDataMap.tsx`
- **Kind:** react
- **Purpose:** Sandbox page listing the Agents module's data categories/entities as linked cards for exploration.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Card`/`Badge`/`Separator` from `@wa-aas/ui-kit/primitives`, `react-router-dom` `Link`, lucide icons

### AgentsFieldsPage
- **Path:** `apps/app-shell-app/shell_pages/AgentsFieldsPage.tsx`
- **Kind:** react
- **Purpose:** Tabbed sandbox page listing Agents entities (directory, performance, etc.) with navigation to sub-routes.
- **Props:** `none`
- **Variants/State:** `activeTab` state
- **Uses:** `LegacyWorkspaceLayout`, `Tabs`, `Card`, `Button`, `Badge`

### AgentsMetricsPage
- **Path:** `apps/app-shell-app/shell_pages/AgentsMetricsPage.tsx`
- **Kind:** react
- **Purpose:** Memoized dashboard of agent performance charts (calls/satisfaction over time, department distribution).
- **Props:** `none`
- **Variants/State:** `memo`-wrapped component
- **Uses:** recharts wrappers from shell chart component, `Tabs`, `Card`, `LegacyWorkspaceLayout`

### AgentsPage
- **Path:** `apps/app-shell-app/shell_pages/AgentsPage.tsx`
- **Kind:** react
- **Purpose:** Main AI agents management page — list/create/manage automated agents with status controls.
- **Props:** `none`
- **Variants/State:** local `useState`, agent status (play/pause/delete)
- **Uses:** `LegacyWorkspaceLayout`, `Card`, `Button`, `Badge`, `Tabs`

### AgentsPage2
- **Path:** `apps/app-shell-app/shell_pages/AgentsPage2.tsx`
- **Kind:** react
- **Purpose:** Alternate/variant build of the agents management page (near-duplicate of AgentsPage with extra icons).
- **Props:** `none`
- **Variants/State:** local `useState`
- **Uses:** `Card`, `Button`, `Badge`, `Tabs`

### AgentsSchemaPage
- **Path:** `apps/app-shell-app/shell_pages/AgentsSchemaPage.tsx`
- **Kind:** react
- **Purpose:** Displays the Agents module's data entity schema (fields, relationships) with a selector.
- **Props:** `none`
- **Variants/State:** `useState`/`useMemo` for selected entity
- **Uses:** `Card`, `Badge`, `Button`, `Select`, `Progress`, `LegacyWorkspaceLayout`

### AirtableIntegrationManagerPage
- **Path:** `apps/app-shell-app/shell_pages/AirtableIntegrationManagerPage.tsx`
- **Kind:** react
- **Purpose:** Manages Airtable table-mapping configuration (connect/disconnect, map tables) for the integration.
- **Props:** `none`
- **Variants/State:** connection status, `useState`/`useEffect`
- **Uses:** `AirtableConfigModal`, `airtableIntegration` lib, `Card`, `Badge`, `Alert`, toast notifications

### AirtableIntegrationPage
- **Path:** `apps/app-shell-app/shell_pages/AirtableIntegrationPage.tsx`
- **Kind:** react
- **Purpose:** Simpler Airtable connection/test page with a config modal and connect/test-connection flow.
- **Props:** `none`
- **Variants/State:** `showConfig`, `isConnected`
- **Uses:** `AirtableConfigModal`, `Card`, `Button`, `Badge`, toast

### AnalyticsOverviewPage
- **Path:** `apps/app-shell-app/shell_pages/AnalyticsOverviewPage.tsx`
- **Kind:** react
- **Purpose:** Overview analytics dashboard with revenue/traffic metrics, charts, and a time-range/tab selector.
- **Props:** `React.FC`, `none`
- **Variants/State:** `timeRange`, `activeTab`
- **Uses:** recharts wrappers, `Select`, `Badge`, `Card`, `Tabs`

### AnimatedNotFoundPage
- **Path:** `apps/app-shell-app/shell_pages/AnimatedNotFoundPage.tsx`
- **Kind:** react
- **Purpose:** 404 page with a GSAP-animated canvas particle/shader background and glitch title effect.
- **Props:** `none`
- **Variants/State:** canvas refs, shader token config
- **Uses:** `gsap`, `Button`, `Badge`, `react-router-dom` `Link`

### ApiPage
- **Path:** `apps/app-shell-app/shell_pages/ApiPage.tsx`
- **Kind:** page-level
- **Purpose:** Public-facing marketing/docs page describing the API (endpoints list, copy-to-clipboard).
- **Props:** `none`
- **Variants/State:** `copiedEndpoint`
- **Uses:** `LandingHeader`, `Footer`, `Card`, `Badge`, `Button`

### AppSpeedPage
- **Path:** `apps/app-shell-app/shell_pages/AppSpeedPage.tsx`
- **Kind:** react
- **Purpose:** App performance dashboard showing speed/health metrics, alerts, and route-level stats.
- **Props:** `none`
- **Variants/State:** `useState`/`useEffect` for live metrics
- **Uses:** `Card`, `Tabs`, `Badge`, `Progress`, `Alert`, `Separator`

### AppearancePage
- **Path:** `apps/app-shell-app/shell_pages/AppearancePage.tsx`
- **Kind:** react
- **Purpose:** User appearance/preferences settings page (theme, chat prefs, locale, currency).
- **Props:** `none`
- **Variants/State:** `useState`/`useEffect` for theme/settings
- **Uses:** `LegacyWorkspaceLayout`, `ChatPreferenceControls`, `Switch`, `Select`, `Alert`, `Card`

### AutomationRulesPage
- **Path:** `apps/app-shell-app/shell_pages/AutomationRulesPage.tsx`
- **Kind:** react
- **Purpose:** Rules list/management UI for automations (search, edit, toggle enabled, delete).
- **Props:** `React.FC`, `none`
- **Variants/State:** `useState`/`useMemo` search & filter
- **Uses:** `LegacyWorkspaceLayout`, `Card`, `Button`, `Input`, `Badge`

### AutomationsManagerPage
- **Path:** `apps/app-shell-app/shell_pages/AutomationsManagerPage.tsx`
- **Kind:** react
- **Purpose:** Larger automations dashboard: list/grid views, workflow-builder navigation, step summaries, id/token helpers.
- **Props:** `none`
- **Variants/State:** grid vs list view, search
- **Uses:** `LegacyWorkspaceLayout`, `Card`, `Button`, `Input`, `Badge`; local helpers `createAutomationIds`, `humanizeToken`, `getStepSummary`, `toBuilderNodeType`, `createWorkflowBuilderState`

### BackendHomePage
- **Path:** `apps/app-shell-app/shell_pages/BackendHomePage.tsx`
- **Kind:** react
- **Purpose:** Internal backend/team home dashboard with quick actions, team member dialog, and stats.
- **Props:** `none`
- **Variants/State:** `useState`
- **Uses:** `Card`, `Button`, `Badge`, `UserAvatar`, `TeamMemberDialog`

### BizDashboardPage
- **Path:** `apps/app-shell-app/shell_pages/BizDashboardPage.tsx`
- **Kind:** react
- **Purpose:** Simple business dashboard with a static grid of revenue/client/growth metric cards.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Card`, lucide icons

### Browse
- **Path:** `apps/app-shell-app/shell_pages/Browse.tsx`
- **Kind:** react
- **Purpose:** "Discover"/browse page for features, onboarding items, or announcements with cards and dismissible entries.
- **Props:** `none`
- **Variants/State:** `useState`
- **Uses:** `Card`, `Badge`, lucide icons

### CICDPage
- **Path:** `apps/app-shell-app/shell_pages/CICDPage.tsx`
- **Kind:** react
- **Purpose:** Large CI/CD dashboard: pipelines, build/deploy status, logs, filters/search (very large file, 2500+ lines).
- **Props:** `none`
- **Variants/State:** `useState`, `CSSProperties` typed inline styles
- **Uses:** many lucide icons; likely local table/card/button primitives

### CacheBustRedirect
- **Path:** `apps/app-shell-app/shell_pages/CacheBustRedirect.tsx`
- **Kind:** react
- **Purpose:** Utility redirect page that force-reloads to clear cached modules, then navigates to /view-settings.
- **Props:** `none`
- **Variants/State:** timed `useEffect` redirect
- **Uses:** `route-loader` `toSandboxRouteHref`, lucide `RefreshCw`

### ChangelogPage
- **Path:** `apps/app-shell-app/shell_pages/ChangelogPage.tsx`
- **Kind:** page-level
- **Purpose:** Public changelog/release-notes marketing page listing version updates.
- **Props:** `none`
- **Variants/State:** scroll-to-top `useEffect`
- **Uses:** `LandingHeader`, `Footer`, `Card`, `Badge`

### ChartsPage
- **Path:** `apps/app-shell-app/shell_pages/ChartsPage.tsx`
- **Kind:** react
- **Purpose:** Very large charts showcase/dashboard page composing many enhanced chart tab components (scorecards, distribution, comparison, line/bar/advanced charts).
- **Props:** `none`
- **Variants/State:** tab-based (`Tabs`)
- **Uses:** `ScoreCardsTab`, `TaskCompletionTimeline`, `DistributionTabEnhanced`, `CustomTabEnhanced`, `ComparisonTabEnhanced`, `LineChartsTabEnhanced`, `BarChartsTabEnhanced`, `AdvancedChartsTabEnhanced`, `Card`, `Badge`

### ContentSchemaExplorerPage
- **Path:** `apps/app-shell-app/shell_pages/ContentSchemaExplorerPage.tsx`
- **Kind:** react
- **Purpose:** Explorer/editor for the generated content schema registry — browse schemas/fields, edit field values, save.
- **Props:** `none`
- **Variants/State:** `useState`/`useEffect`/`useMemo`; local helpers `getFieldTone`, `getPackageName`, `getSchemaSummary`, `getInitialFieldValue`
- **Uses:** `contentSchemaRegistryConfigs` (generated), `LegacyWorkspaceLayout`, `Card`, `Checkbox`, `Select`, `ScrollArea`

### CustomTabPage
- **Path:** `apps/app-shell-app/shell_pages/CustomTabPage.tsx`
- **Kind:** react
- **Purpose:** Sandbox page demoing a custom configurable tab/metric widget (sliders, selects) for chart tab customization.
- **Props:** `none`
- **Variants/State:** `useState`
- **Uses:** `Card`, `Tabs`, `Select`, `Slider`, `Label`, `Badge`

### DNSHandlerPage
- **Path:** `apps/app-shell-app/shell_pages/DNSHandlerPage.tsx`
- **Kind:** react
- **Purpose:** DNS management page — lists Cloudflare DNS records/hostnames, add/edit/delete via dialogs, calls a backend API.
- **Props:** `none`
- **Variants/State:** `useState`/`useMemo`/`useEffect`; typed `ApiResponse<T>`, `CoreHostname`, `CloudflareRecord`
- **Uses:** `Alert`, `Dialog`, `Table`, `Tabs`, `Switch`, `Card`

### DashboardPage
- **Path:** `apps/app-shell-app/shell_pages/DashboardPage.tsx`
- **Kind:** react
- **Purpose:** Main workspace dashboard shell composing global search, idle tracker, and the KPI dashboard, responsive to breakpoint.
- **Props:** `none`
- **Variants/State:** `useBreakpoint` responsive layout
- **Uses:** `Layout`, `KpiDashboard`, `GlobalSearch`, `IdleTracker`

### DataPipelinePage
- **Path:** `apps/app-shell-app/shell_pages/DataPipelinePage.tsx`
- **Kind:** react
- **Purpose:** Large data-pipeline configuration page (sources, jobs, schedules, run status) — 1600+ lines.
- **Props:** `none`
- **Variants/State:** `useState`; both named (`DataPipelinePage`) and default export
- **Uses:** `Layout`, `Card`, `Tabs`, `Switch`, `ScrollArea`, `Progress`

### DatabaseManagementPage
- **Path:** `apps/app-shell-app/shell_pages/DatabaseManagementPage.tsx`
- **Kind:** react
- **Purpose:** Database admin page — manage connections/tables, toggle settings, dialogs for CRUD-style actions.
- **Props:** `none`
- **Variants/State:** `useState`/`useEffect`
- **Uses:** `Dialog`, `Select`, `Switch`, `ScrollArea`, `Separator`, `Card`

### DatasetsPage
- **Path:** `apps/app-shell-app/shell_pages/DatasetsPage.tsx`
- **Kind:** react
- **Purpose:** Browse/search a catalog of datasets with download/preview actions and dialogs.
- **Props:** `none`
- **Variants/State:** `useState`
- **Uses:** `Card`, `Input`, `Badge`, `ScrollArea`, `Dialog`

### DesignSystemPage
- **Path:** `apps/app-shell-app/shell_pages/DesignSystemPage.tsx`
- **Kind:** react
- **Purpose:** Enormous (11,398-line) design-system showcase/reference page rendering component demos and lazily-loaded modals (Task/Event/Project/Contact/Coupon).
- **Props:** `none`
- **Variants/State:** many lazy-loaded modal components
- **Uses:** `@wa-aas/workspace-ui` `TaskModal`, `EventModal`, `ProjectModal`, `ContactModal`, `CouponModal` (all lazy)

### DevPage
- **Path:** `apps/app-shell-app/shell_pages/DevPage.tsx`
- **Kind:** react
- **Purpose:** Internal dev/chat sandbox page demoing message composer/timeline/thread-header chat components.
- **Props:** `none`
- **Variants/State:** `useState`
- **Uses:** `MessageComposer`, `MessageTimeline`, `ThreadHeader` from `@wa-aas/workspace-ui/chat`, `Sheet`, `Select`, `Tabs`

### DocsPage
- **Path:** `apps/app-shell-app/shell_pages/DocsPage.tsx`
- **Kind:** page-level
- **Purpose:** Public documentation landing page listing doc sections/categories.
- **Props:** `none`
- **Variants/State:** scroll-to-top `useEffect`
- **Uses:** `LandingHeader`, `Footer`, `Card`, `Badge`, `Button`

### EventsManager
- **Path:** `apps/app-shell-app/shell_pages/EventsManager.tsx`
- **Kind:** react
- **Purpose:** Large events/analytics log manager — search/filter tracked events, view details, export.
- **Props:** `none`
- **Variants/State:** `useState`/`useEffect`
- **Uses:** many lucide icons; likely local table/card components

### ExtraPagesPage
- **Path:** `apps/app-shell-app/shell_pages/ExtraPagesPage.tsx`
- **Kind:** react
- **Purpose:** Migration-tracking page listing "extra"/legacy sandbox pages as migration candidates, with batch grouping and search.
- **Props:** `none`
- **Variants/State:** `useState`/`useMemo`; local helpers `getOwnerLabel`, `matchesSearch`, `getBatchBadgeClass`, subcomponent `MigrationCandidateCard`
- **Uses:** `getShellAppById` from `@wa-aas/app-shell/routes`, `EXTRA_PAGE_*` migration-candidate config, `Layout`, `Card`, `Tabs`

### ExtraSectionsPage
- **Path:** `apps/app-shell-app/shell_pages/ExtraSectionsPage.tsx`
- **Kind:** react
- **Purpose:** Documentation/reference page cataloguing UI sections duplicated across pages, to aid refactoring.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Card`, `Badge`, `Layout`

### ForgotPasswordPage
- **Path:** `apps/app-shell-app/shell_pages/ForgotPasswordPage.tsx`
- **Kind:** react
- **Purpose:** Password-reset request form with email input, loading/error/sent states.
- **Props:** `none`
- **Variants/State:** `email`, `isLoading`, `error`, `emailSent`
- **Uses:** `Card`, `Button`, `Input`, `Label`, `Alert`, toast

### GiantStatBaseDataMap
- **Path:** `apps/app-shell-app/shell_pages/GiantStatBaseDataMap.tsx`
- **Kind:** react
- **Purpose:** Data-map/entity overview page for the "GiantStatBase" sandbox module, linking to its sub-pages.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `react-router-dom` `Link`, many lucide icons

### GiantStatBaseMetricsPage
- **Path:** `apps/app-shell-app/shell_pages/GiantStatBaseMetricsPage.tsx`
- **Kind:** react
- **Purpose:** Metrics dashboard for GiantStatBase module with bar/line/area charts across tabs.
- **Props:** `none`
- **Variants/State:** tab-based
- **Uses:** recharts wrappers, `Layout`, `Card`, `Tabs`, `Badge`

### GiantStatBasePage
- **Path:** `apps/app-shell-app/shell_pages/GiantStatBasePage.tsx`
- **Kind:** react
- **Purpose:** Main GiantStatBase module page with tabbed sections (performance metrics, user analytics, etc.) seeded from lab data.
- **Props:** `none`
- **Variants/State:** `activeTab` state
- **Uses:** `getToolsLabSeedRecords`, `Layout`, `Tabs`, `Card`, `Badge`

### GiantStatBaseSchemaPage
- **Path:** `apps/app-shell-app/shell_pages/GiantStatBaseSchemaPage.tsx`
- **Kind:** react
- **Purpose:** Entity schema browser for the GiantStatBase module (fields, relations) with entity selector.
- **Props:** `none`
- **Variants/State:** `useState`/`useMemo`
- **Uses:** `Layout`, `Card`, `Badge`, `Button`, `Select`, `Progress`

<!-- bucket 0009 -->

#### apps/app-shell-app/shell_pages

### HelpPage
- **Path:** `apps/app-shell-app/shell_pages/HelpPage.tsx`
- **Kind:** page-level
- **Purpose:** Public help/support landing page with FAQ search and contact options.
- **Props:** `none`
- **Variants/State:** search query state, FAQ expand/collapse.
- **Uses:** `Card`, `Badge`, `Button` (ui-kit), `LandingHeader`, `Footer` (workspace-ui), lucide icons.

### HooksManagementPage
- **Path:** `apps/app-shell-app/shell_pages/HooksManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Large admin page for managing/browsing shell hooks (list, filter, tabs) inside the legacy workspace layout.
- **Props:** `none`
- **Variants/State:** search debounce, local-storage-persisted filters, tabbed views.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Badge`/`Button`/`Input`/`Tabs`, local `useDebounce`/`useLocalStorage` hooks.

### IDEPage
- **Path:** `apps/app-shell-app/shell_pages/IDEPage.tsx`
- **Kind:** page-level
- **Purpose:** In-app mock IDE demo: file tree, code editor pane, and an embedded chat assistant panel.
- **Props:** `none`
- **Variants/State:** `FileNode`/`OpenFile`/`ChatMessage` state, open-files tabs, chat composer.
- **Uses:** `MessageComposer`/`MessageTimeline`/`ThreadHeader` (workspace-ui chat), ui-kit `Card`/`Button`/`Input`/`Badge`/`Tabs`.

### IconsPage
- **Path:** `apps/app-shell-app/shell_pages/IconsPage.tsx`
- **Kind:** page-level
- **Purpose:** Icon library browser/reference page for the shell's icon set.
- **Props:** `none`
- **Variants/State:** search/filter state.
- **Uses:** lucide-react icon set, ui-kit primitives.

### InfoOverviewPage
- **Path:** `apps/app-shell-app/shell_pages/InfoOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Overview/summary dashboard page linking out to detail sections with progress indicators.
- **Props:** `none`
- **Variants/State:** tabbed sections, navigation links.
- **Uses:** ui-kit `Card`/`Badge`/`Button`/`Progress`/`Tabs`, `react-router-dom` Link/useNavigate.

### IntegrationManagerPage
- **Path:** `apps/app-shell-app/shell_pages/IntegrationManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** Admin console for managing third-party integrations: search, filter, status/category icons, grid/list views.
- **Props:** `none`
- **Variants/State:** grid vs list view, filters by status/category/need/difficulty.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Button`/`Input`/`Badge`/`Tabs`/`ImageWithFallback`, `mockIntegrations` data, sandbox toast.

### IntegrationsMarketplacePage
- **Path:** `apps/app-shell-app/shell_pages/IntegrationsMarketplacePage.tsx`
- **Kind:** page-level
- **Purpose:** Public-facing marketplace listing of available integrations with header/footer chrome.
- **Props:** `none`
- **Variants/State:** local fetch/loading state (useEffect).
- **Uses:** ui-kit `Card`/`Badge`/`Button`, `LandingHeader`, `Footer`.

### IntegrationsPage
- **Path:** `apps/app-shell-app/shell_pages/IntegrationsPage.tsx`
- **Kind:** page-level
- **Purpose:** In-app (authenticated) integrations management page with tabs and an `Integration` data model.
- **Props:** `none`
- **Variants/State:** tab state, integration list filters.
- **Uses:** ui-kit `Card`/`Button`/`Input`/`Badge`/`Tabs`.

### LiveDataDashboardPage
- **Path:** `apps/app-shell-app/shell_pages/LiveDataDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Small realtime-metrics dashboard card grid (active users, sessions, events/min, API calls/sec).
- **Props:** `none`
- **Variants/State:** static mock metrics array.
- **Uses:** ui-kit `Card`/`Badge`, lucide icons (`Activity`, `Users`, `Zap`, `Radio`, `TrendingUp`, `Eye`).

### LoginPage
- **Path:** `apps/app-shell-app/shell_pages/LoginPage.tsx`
- **Kind:** page-level
- **Purpose:** Email/password + OAuth (Google/GitHub/etc.) sign-in form with validation and toast feedback.
- **Props:** `none`
- **Variants/State:** password visibility toggle, loading/error state, `AppModeContext`.
- **Uses:** ui-kit `Button`/`Input`/`Label`/`Card`/`Separator`/`Alert`, lucide icons, `useAppMode` context, sandbox toast.

### MasterSchemaPage
- **Path:** `apps/app-shell-app/shell_pages/MasterSchemaPage.tsx`
- **Kind:** page-level
- **Purpose:** Displays the master data schema (fields, entities, systems) in a tabbed reference view.
- **Props:** `none`
- **Variants/State:** tabbed navigation across schema sections.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Tabs`/`Badge`/`Button`/`Input`/`Separator`/`Alert`.

### MicroAppTemplatePage
- **Path:** `apps/app-shell-app/shell_pages/MicroAppTemplatePage.tsx`
- **Kind:** page-level
- **Purpose:** Scaffolding/template page for generating a new micro-app, includes a `TemplateBlock` sub-component and embeds generated code text.
- **Props:** `none`
- **Variants/State:** query-param driven config, template preview.
- **Uses:** ui-kit `Button`/`Badge`/`Card`/`Input`/`Tabs`, `react-router-dom`.

### ModalsPage
- **Path:** `apps/app-shell-app/shell_pages/ModalsPage.tsx`
- **Kind:** page-level
- **Purpose:** Demo/reference page showcasing the ui-kit's dialog, table, select, and form primitives.
- **Props:** `none`
- **Variants/State:** open/close state per demo dialog.
- **Uses:** ui-kit `Dialog`/`Tabs`/`Select`/`Calendar`/`Table`/`Textarea`/`Label`/`Input`/`Badge`/`Card`/`Button`.

### ModelsPage
- **Path:** `apps/app-shell-app/shell_pages/ModelsPage.tsx`
- **Kind:** page-level
- **Purpose:** Browses/manages AI model configurations with search and detail dialog.
- **Props:** `none`
- **Variants/State:** selected model dialog, tab state.
- **Uses:** ui-kit `Card`/`Button`/`Input`/`Badge`/`ScrollArea`/`Dialog`/`Tabs`, sandbox toast.

### NodeManager
- **Path:** `apps/app-shell-app/shell_pages/NodeManager.tsx`
- **Kind:** page-level
- **Purpose:** Manages `Node` entities (likely workflow/automation nodes) in a list/detail UI.
- **Props:** `none`
- **Variants/State:** node selection state.
- **Uses:** local `Node` interface, ui-kit primitives.

### NotFoundPage
- **Path:** `apps/app-shell-app/shell_pages/NotFoundPage.tsx`
- **Kind:** page-level
- **Purpose:** Standard 404 error page with home/back navigation and search.
- **Props:** `none`
- **Variants/State:** scrolls to top on mount.
- **Uses:** ui-kit `Button`/`Card`, lucide icons (`Home`, `ArrowLeft`, `Search`), `useNavigate`.

### OAuthCallbackPage
- **Path:** `apps/app-shell-app/shell_pages/OAuthCallbackPage.tsx`
- **Kind:** page-level
- **Purpose:** Handles the OAuth redirect callback, exchanges code/state, and shows loading/success/error states.
- **Props:** `none`
- **Variants/State:** loading / success / error phases via `useState`, reads `useSearchParams`.
- **Uses:** ui-kit `Card`/`Alert`/`Button`, lucide icons (`Loader2`, `AlertCircle`, `CheckCircle`), `useAppMode` context, sandbox toast.

### ObjectsPage
- **Path:** `apps/app-shell-app/shell_pages/ObjectsPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages generic "objects" (e.g. avatars/entities) with tabs and an avatar-icon picker.
- **Props:** `none`
- **Variants/State:** selected avatar, tab state.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Badge`/`Button`/`Tabs`/`Input`/`Label`/`Separator`.

### PageIndexPage
- **Path:** `apps/app-shell-app/shell_pages/PageIndexPage.tsx`
- **Kind:** page-level
- **Purpose:** Index/directory of all pages in the shell (`PageInfo` list) with navigation links.
- **Props:** `none`
- **Variants/State:** navigation via `useNavigate`.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Badge`/`Button`.

### PermissionsPage
- **Path:** `apps/app-shell-app/shell_pages/PermissionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages permission tuples/namespaces (RBAC-style admin UI) with search and tabs.
- **Props:** `none`
- **Variants/State:** namespace icon resolution, tab state.
- **Uses:** ui-kit `Card`/`Button`/`Input`/`Badge`/`Tabs`/`Label`.

### ProfilePage
- **Path:** `apps/app-shell-app/shell_pages/ProfilePage.tsx`
- **Kind:** page-level
- **Purpose:** User profile edit page (avatar, bio, contact info) across tabbed sections.
- **Props:** `none`
- **Variants/State:** tab state, form field edits.
- **Uses:** ui-kit `Card`/`Button`/`Input`/`Label`/`Textarea`/`Tabs`/`Badge`/`Separator`/`ScrollArea`, `UserAvatar` (workspace-ui).

### ResetPasswordPage
- **Path:** `apps/app-shell-app/shell_pages/ResetPasswordPage.tsx`
- **Kind:** page-level
- **Purpose:** Password-reset form (token from URL params) with success/error states.
- **Props:** `none`
- **Variants/State:** password visibility toggle, submit loading state.
- **Uses:** ui-kit `Button`/`Input`/`Label`/`Card`/`Alert`, lucide icons, sandbox toast.

### ResponsiveDemoPage
- **Path:** `apps/app-shell-app/shell_pages/ResponsiveDemoPage.tsx`
- **Kind:** page-level
- **Purpose:** Demo page for responsive-design hooks/utilities (breakpoint, orientation, viewport, clipboard, toggle) plus a `ResponsiveDataTable`.
- **Props:** `none`
- **Variants/State:** exercises `useBreakpoint`/`useOrientation`/`useViewport`/`useClipboard`/`useLocalStorage`/`useToggle`.
- **Uses:** `LegacyWorkspaceLayout`, local `ResponsiveDataTable`, ui-kit `Card`/`Badge`/`Button`/`Tabs`, sandbox toast.

### RolesPage
- **Path:** `apps/app-shell-app/shell_pages/RolesPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages `Role`/`Department`/`JobRole` org-structure entities with a large set of related interfaces (Tool, Integration, User, Company, ProjectTask).
- **Props:** `none`
- **Variants/State:** search/filter memoized lists.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Button`/`Input`/`Badge`/`Label`/`Textarea`/`Separator`.

### SecurityPage
- **Path:** `apps/app-shell-app/shell_pages/SecurityPage.tsx`
- **Kind:** page-level
- **Purpose:** Security settings/overview page (sessions, alerts, status badges).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit `Card`/`Badge`/`Button`, lucide icons.

### SettingsPage
- **Path:** `apps/app-shell-app/shell_pages/SettingsPage.tsx`
- **Kind:** page-level
- **Purpose:** Very large (5500+ line) app settings hub covering profile, team members, chat preferences, notifications, appearance, etc., wrapped in `memo`.
- **Props:** `none`
- **Variants/State:** many tabs/sections, mobile sheet variant via `useIsMobile`.
- **Uses:** `LegacyWorkspaceLayout`, `TeamMemberDialog`, `ChatPreferenceControls` (workspace-ui), extensive ui-kit primitives (`Switch`/`Select`/`Sheet`/`Tabs`/etc.), `toSandboxRouteHref`.

### ShortKeyPage
- **Path:** `apps/app-shell-app/shell_pages/ShortKeyPage.tsx`
- **Kind:** page-level
- **Purpose:** Keyboard-shortcut management/reference page: list, edit, and record custom `Shortcut`s.
- **Props:** `none`
- **Variants/State:** shortcut recording via refs/callbacks, dialog for editing.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Button`/`Badge`/`Switch`/`Input`/`Textarea`/`Tabs`/`Select`/`Dialog`/`Alert`/`ScrollArea`.

### SignupPage
- **Path:** `apps/app-shell-app/shell_pages/SignupPage.tsx`
- **Kind:** page-level
- **Purpose:** Account-creation form with OAuth options, password strength, and terms checkbox.
- **Props:** `none`
- **Variants/State:** password visibility, loading/error state, `AppModeContext`.
- **Uses:** ui-kit `Button`/`Input`/`Label`/`Card`/`Separator`/`Alert`/`Checkbox`, lucide icons, sandbox toast.

### SitemapPage
- **Path:** `apps/app-shell-app/shell_pages/SitemapPage.tsx`
- **Kind:** page-level
- **Purpose:** Renders a full sitemap of the shell's routes (`PageItem`/`PageSection`) as animated cards, cross-referenced against the live route catalog.
- **Props:** `none`
- **Variants/State:** search filter, route-match highlighting via `matchPath`.
- **Uses:** `PageItemCard`, `HomeDashboardCard`, `MainDashboardCard` (workspace-ui), `motion/react`, `sandboxRouteCatalog`.

### StatsOverviewPage
- **Path:** `apps/app-shell-app/shell_pages/StatsOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Stats/metrics summary page with progress bars and links into detail views.
- **Props:** `none`
- **Variants/State:** tab state.
- **Uses:** ui-kit `Card`/`Badge`/`Button`/`Progress`/`Tabs`, `react-router-dom`.

### StatusDropdownExample
- **Path:** `apps/app-shell-app/shell_pages/StatusDropdownExample.tsx`
- **Kind:** page-level
- **Purpose:** Demo page showing `StatusDropdown`/`PriorityDropdown` usage across multiple example contexts (marketing, sales, project, approval, general).
- **Props:** `none`
- **Variants/State:** five independent status/priority state slots.
- **Uses:** `StatusDropdown`, `PriorityDropdown` (workspace-ui), ui-kit `Card`/`Badge`, `getStatusColors`/`getPriorityColors`.

### StatusPage
- **Path:** `apps/app-shell-app/shell_pages/StatusPage.tsx`
- **Kind:** page-level
- **Purpose:** Public system-status page (uptime/incidents) with header/footer chrome.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit `Card`/`Badge`, `LandingHeader`, `Footer`, lucide icons.

### TokenEyesYouPage
- **Path:** `apps/app-shell-app/shell_pages/TokenEyesYouPage.tsx`
- **Kind:** page-level
- **Purpose:** Design-token audit/findings queue viewer (`FindingQueueRow`), likely surfacing token-gap scan results.
- **Props:** `none`
- **Variants/State:** memoized filtered findings list.
- **Uses:** ui-kit `Badge`/`Input`/`Label`/`Progress`/`Tabs`, `toAppHref`.

### TokenManagementPage
- **Path:** `apps/app-shell-app/shell_pages/TokenManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages API/auth tokens (create, view, revoke) with tabs and progress indicators.
- **Props:** `none`
- **Variants/State:** tab state, token visibility.
- **Uses:** ui-kit `Card`/`Button`/`Badge`/`Input`/`Label`/`Tabs`/`Alert`/`Switch`/`Progress`.

### Tools
- **Path:** `apps/app-shell-app/shell_pages/Tools.tsx`
- **Kind:** page-level
- **Purpose:** Tools catalog/browser page grouping sandbox routes into migration groups, with search and collapsible sections.
- **Props:** `none`
- **Variants/State:** deferred search value, local-storage view prefs, haptics on interaction.
- **Uses:** `ToolsCatalogLoader` (workspace-ui), ui-kit `Badge`/`Collapsible`/`Input`, `sandboxRouteCatalog`, `useHaptics`/`useLocalStorage` hooks.

### UbuntuServerAccessPage
- **Path:** `apps/app-shell-app/shell_pages/UbuntuServerAccessPage.tsx`
- **Kind:** page-level
- **Purpose:** Admin page for remote Ubuntu server access/monitoring (connection status, resource usage).
- **Props:** `none`
- **Variants/State:** tab state, memoized connection data.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Alert`/`Badge`/`Button`/`Card`/`Input`/`Progress`/`ScrollArea`/`Separator`/`Tabs`.

### UnlinkedPagesPage
- **Path:** `apps/app-shell-app/shell_pages/UnlinkedPagesPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists pages/routes not linked from any nav (orphan-page audit) with status icons.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Badge`/`Button`, `useNavigate`.

### UtilitiesStatusDemoPage
- **Path:** `apps/app-shell-app/shell_pages/UtilitiesStatusDemoPage.tsx`
- **Kind:** react
- **Purpose:** Demo page listing `UtilityTool`s with status/priority dropdown controls; supports a `noLayout` mode for embedding.
- **Props:** `{ noLayout?: boolean }`
- **Variants/State:** per-tool status/priority state.
- **Uses:** `LegacyWorkspaceLayout` (conditional), `StatusDropdown`, `PriorityDropdown` (workspace-ui), ui-kit `Card`/`Button`/`Badge`.

### ViewOptionsPage
- **Path:** `apps/app-shell-app/shell_pages/ViewOptionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Deliberately-stubbed "emergency cache-busting redirect" — old component kept only to catch stale cached imports and force a hard-refresh/redirect to the new ViewSettingsPage.
- **Props:** `none`
- **Variants/State:** sets a sessionStorage error flag, logs cache errors, redirects.
- **Uses:** `APP_BASE_PATH` from `runtime-env`.

### ViewOptionsPageNew
- **Path:** `apps/app-shell-app/shell_pages/ViewOptionsPageNew.tsx`
- **Kind:** page-level
- **Purpose:** Current replacement for ViewOptionsPage: manages `ViewOption`/`ViewCategory` display-preference settings.
- **Props:** `none`
- **Variants/State:** memoized option/category grouping.
- **Uses:** ui-kit primitives (imports truncated but consistent with sibling pages).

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

<!-- bucket 0014 -->

#### apps/app-shell-app/src/sandbox/sandbox_components

### GrowthMetrics
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/GrowthMetrics.tsx`
- **Kind:** react
- **Purpose:** Barrel re-export of `GrowthMetrics` (and `MetricType`/`SimpleMetric` types) from `@wa-aas/workspace-ui`.
- **Props:** `none` (re-export only)
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/GrowthMetrics`

### IdleTracker
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/IdleTracker.tsx`
- **Kind:** react
- **Purpose:** Detects user idle/active state and shows a "Are you still there?" warning dialog before logging out; shows a small dev-only idle/active indicator badge.
- **Props:** `{ idleTimeout?: number; warningTimeout?: number; onIdle?: () => void; onActive?: () => void }`
- **Variants/State:** local `showWarning` toggle; dev-only debug indicator gated by `isDevelopmentBuild()`
- **Uses:** `useIdle`, `useToggle` hooks; ui-kit `Dialog`, `Button`; lucide `Clock`/`Activity`

### IncomeTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/IncomeTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Income Log" tab — filterable/paginated table of mock income records with a collapsible add/edit fields form and a GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit `Card/Badge/Button/Input/Select/Collapsible`

### InternalTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/InternalTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Internal Accounts" tab — filterable/paginated team-member table with add/edit form and GrowthMetrics summary. Same structural pattern as IncomeTab.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### IssuesTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/IssuesTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Payment Issues" tab — filterable/paginated table of failed-payment/chargeback/refund/dispute records with add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### LeadsTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/LeadsTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Leads" tab — filterable/paginated leads table with contact fields, lead score, status badges, add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### MatrixTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/MatrixTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Communication Matrix" tab — filterable/paginated table of campaign/contact communications (channel + status) with add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### MeetingsTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/MeetingsTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Meetings & Appointments" tab — filterable/paginated meetings table (title/date/duration/attendees/status) with add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### MobileHeader
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/MobileHeader.tsx`
- **Kind:** react
- **Purpose:** Barrel re-export of `MobileHeader` from `@wa-aas/workspace-ui`.
- **Props:** `none` (re-export only)
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/MobileHeader`

### MobileNav
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/MobileNav.tsx`
- **Kind:** react
- **Purpose:** Full mobile navigation shell — bottom nav bar (6 quick items) plus a swipe-up/menu-triggered full-screen Sheet with searchable, collapsible hierarchical navigation sections (Sales, Finance, Projects, Tools, Legal, etc.) and edge-swipe gestures to open/close.
- **Props:** `none` (reads route/mode from hooks/context)
- **Variants/State:** menuOpen, searchQuery, expandedSections, touch-swipe tracking state
- **Uses:** ui-kit `Sheet/Button/ScrollArea/Separator/Badge/Collapsible`, `useHaptics`, `useAppMode`, `prefetchToolsExperience`, many lucide icons

### OrdersTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/OrdersTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Orders & Commissions" tab — filterable/paginated orders table (amount/commission/status) with add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### PostsTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/PostsTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Social Media Posts" tab — filterable/paginated posts table (channel/status/engagement) with add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### PreloadResources
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/PreloadResources.tsx`
- **Kind:** react
- **Purpose:** Headless component (renders null) that prefetches likely-next route documents via `requestIdleCallback` based on current path, and preconnects to font CDN domains.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `toSandboxRouteHref`, `react-router-dom` `useLocation`

### PropertiesTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/PropertiesTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Custom Properties" tab — filterable/paginated table of custom field definitions (name/type/value/status) with add/edit form and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### ResponsiveDataTable
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/ResponsiveDataTable.tsx`
- **Kind:** react (generic)
- **Purpose:** Generic breakpoint-aware data table: renders swipeable cards on mobile and a full sortable/searchable/paginated table with CSV export on desktop.
- **Props:** `{ data: T[]; columns: Column<T>[]; title?: string; searchable?: boolean; filterable?: boolean; exportable?: boolean; onRowClick?; onEdit?; onDelete?; renderMobileCard? }`
- **Variants/State:** breakpoint-based mobile/desktop render branch; search/sort/pagination local state persisted via `useLocalStorage`
- **Uses:** `useBreakpoint`, `useDebounce`, `useLocalStorage`, `SwipeableCard`, ui-kit `Table/Input/Button/Badge/Card/Select`

### SandboxHeader
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/SandboxHeader.tsx`
- **Kind:** react
- **Purpose:** Top app header for sandbox/tools workspace — logo/home link, route breadcrumb/title, theme toggle, mode toggle (frontend/backend), and user avatar block.
- **Props:** `{ mobile?: boolean; showSidebarTrigger?: boolean }`
- **Variants/State:** derives title/section from `getSandboxRouteMeta`; theme/mode via context hooks
- **Uses:** `useAppMode`, `useTheme`, `getSandboxRouteMeta`, `UserAvatar`, ui-kit `Button/SidebarTrigger`

### SandboxLoadingState (SandboxRouteLoadingState)
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/SandboxLoadingState.tsx`
- **Kind:** react
- **Purpose:** Wraps the shared `WorkspaceRouteLoadingState` with sandbox-specific theme/copy, building loading stage items (Section/Route/Status) from the current pathname's route metadata.
- **Props:** `{ pathname: string; title?: string; description?: string; items?: WorkspaceLoadingItem[]; compact?: boolean; headingLevel?: 1|2|3 }`
- **Variants/State:** —
- **Uses:** `@wa-aas/app-shell` `WorkspaceRouteLoadingState`, `getSandboxRouteMeta`

### Layout (SandboxSpaLayout)
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/SandboxSpaLayout.tsx`
- **Kind:** layout
- **Purpose:** Root SPA layout switching between Mobile (bottom nav), Desktop-with-sidebar, and bare Auth layouts based on breakpoint/auth route; wires platform body classes and records navigation/mode-change telemetry to short-term memory and observability events.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** nested-layout guard via context; sidebar open/collapsed via `useLocalStorage`; mobile vs desktop vs auth branch
- **Uses:** lazy `AppSidebar`/`MobileNav`, `MobileHeader`, `SandboxHeader`, `SandboxChromeProvider`, `useAppMode`, ui-kit `SidebarProvider`, `useIsMobile`

### SourcesTab
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/SourcesTab.tsx`
- **Kind:** react
- **Purpose:** Sandbox "Lead & Contact Sources" tab — filterable/paginated table of marketing/lead sources with a large add/edit fields form (UTM, tracking, owner, cost/lead) and GrowthMetrics summary.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** page/perPage/detailsOpen/activeFilters local state
- **Uses:** `TableWithPagination`, `FilterBar`, `useFilters`, `GrowthMetrics`, ui-kit primitives

### SwipeableCard
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/SwipeableCard.tsx`
- **Kind:** react
- **Purpose:** Card wrapper enabling swipe-left (delete) / swipe-right (favorite) gestures with background action indicators and desktop hover action buttons (favorite/edit/archive/delete).
- **Props:** `{ children: ReactNode; onEdit?; onDelete?; onArchive?; onFavorite?; className? }`
- **Variants/State:** swipe direction/distance via `useSwipe`
- **Uses:** `useSwipe`, ui-kit `Card`, `cn`, lucide `Trash2/Edit/Archive/Star`

### TableWithPagination
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/TableWithPagination.tsx`
- **Kind:** react
- **Purpose:** Barrel re-export of `TableWithPagination` from `@wa-aas/workspace-ui`.
- **Props:** `none` (re-export only)
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/TableWithPagination`

### UserAvatar
- **Path:** `apps/app-shell-app/src/sandbox/sandbox_components/UserAvatar.tsx`
- **Kind:** react
- **Purpose:** Barrel re-export of `UserAvatar` from `@wa-aas/workspace-ui`.
- **Props:** `none` (re-export only)
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/UserAvatar`

#### apps/app-shell-app/src/sandbox/src/app, contexts, notifications, next

### App (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/app/App.tsx`
- **Kind:** page-level
- **Purpose:** Root sandbox SPA router — defines ~200+ lazy-loaded page routes (auth, core, sales, dashboards, marketing, account-management, HR, product, agents, tools, tech, legal-lander, store, etc.), including many `CrossAppRedirect` routes that forward legacy sandbox paths to the new per-app shells (`/creative`, `/finance`, `/crm`, `/projects`, `/success`).
- **Props:** `none`
- **Variants/State:** isClient/showToaster bootstrap state; route table + legacy-redirect table
- **Uses:** `react-router-dom` Routes/Route, `ThemeProvider`, `AblyProvider`, `AppModeProvider`, `Layout`, `PreloadResources`, `PageLoader`, `PixelLoader`, `ToolsCatalogLoader`, `SandboxToaster`, dozens of lazy page imports

### AblyProvider / useAbly
- **Path:** `apps/app-shell-app/src/sandbox/src/contexts/AblyContext.tsx`
- **Kind:** context/provider
- **Purpose:** Provides a lazily-initialized Ably realtime client (connection state tracking) to descendants; currently gated behind a placeholder API key so it stays disconnected unless configured.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** client/isConnected/connectionState
- **Uses:** dynamic `import('ably')`

### AppModeProvider / useAppMode
- **Path:** `apps/app-shell-app/src/sandbox/src/contexts/AppModeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Tracks and persists a "frontend" vs "backend" app mode in localStorage, toggling a body class and dispatching a custom `appModeChanged` event.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** mode ('frontend' | 'backend')
- **Uses:** localStorage, CustomEvent

### SandboxChromeProvider / useSandboxChrome
- **Path:** `apps/app-shell-app/src/sandbox/src/contexts/SandboxChromeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Simple context exposing whether the header chrome is active (used to suppress chrome on auth pages).
- **Props:** `{ children: ReactNode; value: { headerActive: boolean } }`
- **Variants/State:** —
- **Uses:** —

### ThemeProvider / useTheme
- **Path:** `apps/app-shell-app/src/sandbox/src/contexts/ThemeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Manages light/dark theme and a "glass mode" toggle, persisting both to localStorage and syncing document root classes.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** theme ('light'|'dark'), glassMode boolean
- **Uses:** localStorage, document.documentElement classList

### AgentWorkflowBuilderPage (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/features/agent-workflows/AgentWorkflowBuilderPage.tsx`
- **Kind:** page-level
- **Purpose:** Visual drag/connect workflow builder (React Flow canvas) for composing agent/prompt nodes into an exportable workflow script, with an agent/scroll palette, node inspector, and export/run actions calling `/tech/api/agent-workflows*`.
- **Props:** `none`
- **Variants/State:** nodes/edges (React Flow state), selectedId, meta (name/description/whenToUse), status message
- **Uses:** `@xyflow/react` ReactFlow/Background/Controls/MiniMap, ui-kit `Badge/Button/Input/Label`, local `Field`/`ScrollPicker`/`WorkflowNodeView` subcomponents, `graphToWorkflowScript`

### automation-workspace-components (multi-export module)
- **Path:** `apps/app-shell-app/src/sandbox/src/features/automation/components/automation-workspace-components.tsx`
- **Kind:** react (component bundle)
- **Purpose:** Large collection of automation-workspace UI pieces: `MiniFlowPreview`, `ConversionFunnel`, `MiniSparkline`, `HealthBadge`, `PerformanceChart`, `ThroughputTimeline`, `StatCardWithTrend`, `HealthSummaryPanel`, `StepTypeDistribution`, `TriggerDistribution`, `AutomationDetail` (slide-over detail panel), `TemplateGallery` (template picker modal) — plus icon/label/status lookup tables for automation step and trigger types.
- **Props:** each export has its own props (see file); e.g. `AutomationDetail({ automation, onClose, onToggleStatus, onEditFlow })`, `TemplateGallery({ templates, onUseTemplate, onStartBlank, onClose })`
- **Variants/State:** `HealthBadge` health variants (excellent/good/baseline/warning/critical); `TemplateGallery` category filter state
- **Uses:** recharts-style chart primitives from `@wa-aas/ui-kit/apps/app-shell-app/shell_components/chart`, many lucide icons, `analyzeWorkflow`/`countAutomationSteps`, `createAutomationTrendData`

### MicroAppMetricCard
- **Path:** `apps/app-shell-app/src/sandbox/src/micro-apps/_micro-app-kit/MicroAppMetricCard.tsx`
- **Kind:** react
- **Purpose:** Small metric tile (label/value/detail + optional toned status icon) used inside micro-app shells.
- **Props:** `{ metric: MicroAppMetric }`
- **Variants/State:** `data-tone` from `metric.tone`
- **Uses:** —

### MicroAppPanel
- **Path:** `apps/app-shell-app/src/sandbox/src/micro-apps/_micro-app-kit/MicroAppPanel.tsx`
- **Kind:** react
- **Purpose:** Titled section wrapper (title + optional description + body) for micro-app content blocks.
- **Props:** `{ title: string; description?: string; children: ReactNode }`
- **Variants/State:** —
- **Uses:** —

### MicroAppShell
- **Path:** `apps/app-shell-app/src/sandbox/src/micro-apps/_micro-app-kit/MicroAppShell.tsx`
- **Kind:** react (layout)
- **Purpose:** Full-page micro-app scaffold: header (eyebrow/title/problem statement + stage/market-ready badges + action buttons) and a metrics grid, wrapping arbitrary children content.
- **Props:** `{ manifest: MicroAppManifest; eyebrow?: string; children: ReactNode; actions?: MicroAppAction[]; metrics?: MicroAppMetric[] }`
- **Variants/State:** —
- **Uses:** ui-kit `Badge`, `Button`

### MicroAppToolbar
- **Path:** `apps/app-shell-app/src/sandbox/src/micro-apps/_micro-app-kit/MicroAppToolbar.tsx`
- **Kind:** react
- **Purpose:** Simple two-slot toolbar (primary content + trailing actions) for micro-app pages.
- **Props:** `{ primary?: ReactNode; actions?: ReactNode }`
- **Variants/State:** —
- **Uses:** —

### ClientRoot (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/next/ClientRoot.tsx`
- **Kind:** react (Next.js client boot)
- **Purpose:** Client-side bootstrap for the sandbox subapp under Next.js — suppresses spurious CSSStyleSheet access errors, redirects legacy `/view-options` to `/view-settings`, and calls `bootstrapSubApp` (tracking/lifecycle wiring) before mounting `<App />` in StrictMode.
- **Props:** `none`
- **Variants/State:** shouldRedirectViewOptions, bootstrappedRef
- **Uses:** `@wa-aas/app-shell` `bootstrapSubApp`, `buildNextPublicTrackingConfig`, `App`, `getToolsLabRuntimeConfig`

### toast / SandboxToaster
- **Path:** `apps/app-shell-app/src/sandbox/src/notifications/sandbox-toast.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Thin wrapper around `sonner` toast — applies default durations per toast type (success/info/warning/error/loading) and exports a themed `<SandboxToaster>` using CSS-variable-driven colors.
- **Props (SandboxToaster):** `ToasterProps` (sonner) with sandbox default styling
- **Variants/State:** —
- **Uses:** `sonner` Toaster/toast

#### apps/app-shell-app/src/sandbox/src/pages/account-management

### BrandManagementPage (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/BrandManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Brand-management dashboard — brand health/awareness/sentiment/reach metric cards, timeframe selector, tabs for deeper brand analytics.
- **Props:** `none`
- **Variants/State:** timeframe local state
- **Uses:** ui-kit `Card/Button/Input/Badge/Tabs/Avatar/Progress`, many lucide icons

### BrandPage (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/BrandPage.tsx`
- **Kind:** page-level
- **Purpose:** Brand identity reference page — color palette (with copy-to-clipboard), brand assets list, brand values, tabbed sections.
- **Props:** `none`
- **Variants/State:** copied (clipboard feedback) state
- **Uses:** ui-kit `Card/Button/Input/Badge/Tabs/Avatar`, lucide icons

### CompanyManagementPage (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/CompanyManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Company/account CRUD-style management page — search, filter, add/edit dialogs, dropdown row actions, tabbed views over company records.
- **Props:** `none`
- **Variants/State:** (dialog open/search/filter state, not fully read)
- **Uses:** ui-kit `Card/Button/Input/Label/Badge/Tabs/Dialog/DropdownMenu/Select`, many lucide icons

### CompanyPage (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/CompanyPage.tsx`
- **Kind:** page-level
- **Purpose:** Company profile/about page — company info block, departments list, milestones timeline, certifications, tabs.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit `Card/Button/Input/Badge/Tabs/Avatar`, lucide icons

### LocationManagementPage (default export)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/LocationManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Location/site CRUD-style management page — search, filter, add/edit dialogs, dropdown row actions, tabbed views over location records (warehouse/store/home icon variants).
- **Props:** `none`
- **Variants/State:** (dialog open/search/filter state, not fully read)
- **Uses:** ui-kit `Card/Button/Input/Label/Badge/Tabs/Dialog/DropdownMenu/Select`, many lucide icons

<!-- bucket 0015 -->

All files below live under `apps/app-shell-app/src/sandbox/src/pages/` (React Router sandbox app pages, none from mirrored-components/_starter-template).

#### account-management

### LocationsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/LocationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists/manages business locations with stats (leads, revenue, growth) via cards and tabs.
- **Props:** none
- **Variants/State:** local mock `locations` array; tabbed views
- **Uses:** Card, Button, Input, Badge, Tabs, Progress, Avatar (ui-kit/primitives)

### NicheManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/NicheManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Admin UI for managing business niches — create/edit/delete via dialog, filter/search, stats.
- **Props:** none
- **Variants/State:** dialog open state, filters, tabs
- **Uses:** Card, Dialog, Tabs, Badge, Label, Input, Button (ui-kit/primitives)

### NichesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/NichesPage.tsx`
- **Kind:** page-level
- **Purpose:** Displays niche catalog with performance metrics and selection state.
- **Props:** none
- **Variants/State:** `selectedNiche` local state
- **Uses:** Card, Tabs, Progress, Badge (ui-kit/primitives)

### RouteManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/RouteManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages delivery/sales "routes" (territories) with CRUD-style controls, filters, and stats.
- **Props:** none
- **Variants/State:** search/filter state, dialogs
- **Uses:** Card, Button, Input, Badge, Table-like layout (ui-kit/primitives)

### RoutesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account-management/RoutesPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists routes with metrics (revenue, growth) and quick actions similar to RouteManagementPage but simpler listing view.
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Card, Tabs, Badge, Input (ui-kit/primitives)

#### account

### AccountOnboardingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/account/AccountOnboardingPage.tsx`
- **Kind:** page-level
- **Purpose:** Multi-step onboarding progress screen (account setup, team config, integrations, first campaign) with a step indicator.
- **Props:** none
- **Variants/State:** static `steps` array with complete/current/pending status styling
- **Uses:** Button, Input, Card (ui-kit/primitives), CheckCircle/ArrowRight icons

#### activity

### ToDoPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/activity/ToDoPage.tsx`
- **Kind:** page-level
- **Purpose:** Full task-management UI: list/create/edit tasks, due dates via calendar popover, filters, dialogs.
- **Props:** none
- **Variants/State:** heavy local state (dialogs, dropdowns, tabs, popover calendar, search)
- **Uses:** Dialog, DropdownMenu, Calendar, Popover, Progress, Tabs, Select (ui-kit/primitives), date-fns

#### analytics

### AnalyticsOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/analytics/AnalyticsOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Overview dashboard with KPI cards and multiple chart types (bar/line/pie/area) for marketing metrics.
- **Props:** none
- **Variants/State:** `timeRange`, `activeTab` state; memoized mock metrics
- **Uses:** Card, Tabs, Select, Badge (ui-kit/primitives); chart primitives from shell_components/chart

### CampaignAnalyticsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/analytics/CampaignAnalyticsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table/chart view of campaign performance (impressions, clicks, ROAS) with filters and search.
- **Props:** none
- **Variants/State:** search/status/channel filters, `selectedCampaign`
- **Uses:** Card, Button, Input, Badge, Select, Tabs; LineChart/BarChart/AreaChart

### ContentAnalyticsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/analytics/ContentAnalyticsPage.tsx`
- **Kind:** page-level
- **Purpose:** Content performance analytics (engagement, reach, likes/comments/shares) with charts including a radar chart.
- **Props:** none
- **Variants/State:** search, contentType, timeRange filters
- **Uses:** Card, Select, Tabs; Bar/Line/Pie/Radar charts from shell_components/chart

### ROIAnalyticsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/analytics/ROIAnalyticsPage.tsx`
- **Kind:** page-level
- **Purpose:** ROI-by-channel dashboard (spend, revenue, ROI%, ROAS, profit) with composed charts.
- **Props:** none
- **Variants/State:** timeRange, channel filters
- **Uses:** Card, Select, Tabs; Line/Bar/Area/ComposedChart

#### assets

### CompaniesAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/assets/CompaniesAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table listing owned company assets (ownership %, value, status) with search and edit/delete actions.
- **Props:** none (also exported as named `CompaniesAssetsPage` and default)
- **Variants/State:** local useState list filters
- **Uses:** Layout (@sandbox/sandbox_components), Card, Table, Badge, Input (ui-kit/primitives)

### DevicesAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/assets/DevicesAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of company device assets (laptops/phones/monitors) with purchase/value/status tracking.
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

### MaterialsAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/assets/MaterialsAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Inventory table of material assets (quantity, reorder level, stock status).
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

### RealEstateAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/assets/RealEstateAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of owned real-estate assets (purchase price, current value, monthly income, status).
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

### ToolsAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/assets/ToolsAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of physical tool assets (condition, assigned-to, status).
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

### VehiclesAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/assets/VehiclesAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of company vehicle assets (mileage, VIN, maintenance/sold status).
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

#### auth

### ForgotPasswordPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/auth/ForgotPasswordPage.tsx`
- **Kind:** page-level
- **Purpose:** Password-reset request form with mock async submit and success/error states.
- **Props:** none
- **Variants/State:** email, isLoading, error, emailSent state
- **Uses:** Card, Alert, Button, Input, Label (ui-kit/primitives); sandbox-toast

### LoginPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/auth/LoginPage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox login form with email/password + mock OAuth provider buttons (Google/GitHub/Facebook/Twitter/Apple).
- **Props:** none
- **Variants/State:** password visibility toggle, loading/error state; consumes AppModeContext
- **Uses:** Card, Alert, Separator, Button, Input, Label; lib/auth mock-auth helpers

### OAuthCallbackPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/auth/OAuthCallbackPage.tsx`
- **Kind:** page-level
- **Purpose:** Handles mock OAuth redirect callback, shows loading/success/error status, then redirects to launchpad.
- **Props:** none
- **Variants/State:** `status` loading|success|error; consumes AppModeContext
- **Uses:** Card, Alert, Button; lib/auth (getOAuthProvider, validateOAuthState)

### ResetPasswordPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/auth/ResetPasswordPage.tsx`
- **Kind:** page-level
- **Purpose:** Password reset form reading token/email from query params, with validation and mock submit.
- **Props:** none
- **Variants/State:** password/confirm visibility toggles, loading/error/success
- **Uses:** Card, Alert, Button, Input, Label; sandbox-toast

### SignupPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/auth/SignupPage.tsx`
- **Kind:** page-level
- **Purpose:** Signup form with mock OAuth options, terms checkbox, and account creation flow.
- **Props:** none
- **Variants/State:** password visibility, loading/error; consumes AppModeContext
- **Uses:** Card, Alert, Checkbox, Separator, Button, Input, Label; lib/auth mock helpers

#### automation

### AgenticWorkflowBuilderPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/automation/AgenticWorkflowBuilderPage.tsx`
- **Kind:** page-level
- **Purpose:** Visual builder for AI-agent workflows — draggable node palette (triggers/actions/agents/integrations) and canvas.
- **Props:** none
- **Variants/State:** node/connection graph state via useState/useRef/useCallback
- **Uses:** Card, Sheet, Tabs, Select, Switch, Textarea (ui-kit/primitives)

### AutomationsManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/automation/AutomationsManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** Grid/list manager for automations with play/pause, duplicate, delete, and status/category filters.
- **Props:** none
- **Variants/State:** view mode (grid/list), search/filter state, dropdown menus
- **Uses:** Layout, Card, DropdownMenu, Select, Badge; sandbox-toast

### WorkflowBuilderPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/automation/WorkflowBuilderPage.tsx`
- **Kind:** page-level
- **Purpose:** Detailed workflow builder/editor screen with steps, triggers, conditions, and stats (largest file in bucket, 1245 lines).
- **Props:** none
- **Variants/State:** extensive local state via useMemo/useState; reads route location
- **Uses:** Layout, Card, Badge, Textarea, Button, Input

### WorkflowLogsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/automation/WorkflowLogsPage.tsx`
- **Kind:** page-level
- **Purpose:** Log table of workflow execution runs with status (success/failed/pending/warning), search, and status filter.
- **Props:** none
- **Variants/State:** searchQuery, statusFilter
- **Uses:** Layout, Card, Input, Badge, Select

### WorkflowsOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/automation/WorkflowsOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Overview list of workflows (active/paused/draft) with success-rate charts and CRUD-style actions.
- **Props:** none
- **Variants/State:** search/status/category filters
- **Uses:** Layout, Card, Select; Bar/Line/Pie charts from shell_components/chart

#### blog

### BlogArticlePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/blog/BlogArticlePage.tsx`
- **Kind:** page-level
- **Purpose:** Marketing blog article detail page with lead-magnet popup and article header/meta.
- **Props:** none
- **Variants/State:** —
- **Uses:** Card, Badge, ImageWithFallback (ui-kit/primitives); LeadMagnetPopup (workspace-ui)

### BlogCategoriesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/blog/BlogCategoriesPage.tsx`
- **Kind:** page-level
- **Purpose:** Grid of blog categories with post counts, icons, and links; includes lead-magnet popup.
- **Props:** none
- **Variants/State:** —
- **Uses:** Card, Badge (ui-kit/primitives); LeadMagnetPopup (workspace-ui); react-router Link

#### board-management

### BoardMeetingsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/board-management/BoardMeetingsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table/list of board meetings (date, type, attendees, status, agenda) with search and CRUD actions.
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

### EquityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/board-management/EquityPage.tsx`
- **Kind:** page-level
- **Purpose:** Cap-table/equity-grants table with a pie chart breakdown by recipient type.
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge; PieChart (shell_components/chart)

### InvestorUpdatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/board-management/InvestorUpdatesPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of investor update emails/reports (quarter, recipients, open rate, status).
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

### LiabilitiesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/board-management/LiabilitiesPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of company liabilities (loans, credit lines, leases) with a bar chart summary.
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge; BarChart (shell_components/chart)

### ShareholdersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/board-management/ShareholdersPage.tsx`
- **Kind:** page-level
- **Purpose:** Table of shareholders (shares owned, ownership %, investment amount, share class).
- **Props:** none
- **Variants/State:** search/filter state
- **Uses:** Layout, Card, Table, Badge, Input

#### booking

### ServicePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/booking/ServicePage.tsx`
- **Kind:** page-level
- **Purpose:** Pricing/service-package marketing page (Marketing Audit / Strategy Session / Done-For-You tiers).
- **Props:** none
- **Variants/State:** static `packages` array with a "popular" flag
- **Uses:** Card, Badge, Button (ui-kit/primitives)

#### communication

### InboxPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/communication/InboxPage.tsx`
- **Kind:** page-level
- **Purpose:** Unified messaging inbox; renders mobile vs desktop shells with thread list, meeting/research/phone dialogs, driven by `useInboxController`.
- **Props:** none
- **Variants/State:** researchOpen/meetingOpen/phoneOpen dialogs; responsive via `useIsMobile`
- **Uses:** InboxDesktopShell/InboxMobileShell/InboxMeetingDialog/InboxResearchDialog (local), PhoneDialer (workspace-ui), MobileNav (sandbox_components)

#### core

### AboutPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/AboutPage.tsx`
- **Kind:** page-level
- **Purpose:** Marketing "About" page with animated (motion/react) stats, company values, and team section.
- **Props:** none
- **Variants/State:** hoveredValue/hoveredTeam hover state; scroll-to-top on mount
- **Uses:** LandingHeader, Footer (workspace-ui); Card, Badge, Avatar (ui-kit/primitives); motion/react

### AnimatedNotFoundPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/AnimatedNotFoundPage.tsx`
- **Path note:** default-exports as `NotFoundPage`
- **Kind:** page-level
- **Purpose:** Animated 404 page with GSAP-driven glitch text effect and particle canvas config, respects reduced-motion.
- **Props:** none
- **Variants/State:** gsap timeline refs (canvas/title/subtitle/buttons/glitch)
- **Uses:** Button, Badge (ui-kit/primitives); gsap; react-router Link

### ApiPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/ApiPage.tsx`
- **Kind:** page-level
- **Purpose:** Public API documentation/marketing page listing REST endpoints with copy-to-clipboard.
- **Props:** none
- **Variants/State:** copiedEndpoint state; scroll-to-top on mount
- **Uses:** LandingHeader, Footer (workspace-ui); Card, Badge, Button (ui-kit/primitives)

### BackendHomePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/BackendHomePage.tsx`
- **Kind:** page-level
- **Purpose:** Authenticated home/dashboard landing page with quick-action tiles and team member dialog.
- **Props:** none
- **Variants/State:** selectedMember/memberDialogOpen state; uses haptics hook
- **Uses:** UserAvatar, TeamMemberDialog (workspace-ui); Card, Badge, Button (ui-kit/primitives)

<!-- bucket 0016 -->

#### apps/app-shell-app/src/sandbox/src/pages/core

### BlogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/BlogPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Marketing blog index page listing categorized blog post cards with filter tabs.
- **Props:** `none`
- **Variants/State:** `selectedCategory` local filter state; scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer, LeadMagnetPopup, lucide-react icons.

### BlogPostPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/BlogPostPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Full blog article detail page with multiple template types (listicle, case study, story, etc.), like/bookmark, share links; also exports a local `PlainTextContent` helper subcomponent.
- **Props:** `none` (reads `id` via `useParams`)
- **Variants/State:** `liked`, `bookmarked` state; large hardcoded `blogPosts` lookup keyed by slug.
- **Uses:** ui-kit Card/Badge/Button/Avatar/Separator, LandingHeader, Footer, LeadMagnetPopup, motion/react, react-router-dom.

### CareersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/CareersPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Careers landing page with benefits grid and job openings list/search/filter tabs.
- **Props:** `none`
- **Variants/State:** search/filter via Tabs; scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button/Input/Tabs, LandingHeader, Footer, motion/react.

### ChangelogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/ChangelogPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Product changelog page listing versioned release notes grouped by type (feature/fix/improvement).
- **Props:** `none`
- **Variants/State:** scroll-to-section helper; no other local state.
- **Uses:** ui-kit Card/Badge, LandingHeader, Footer.

### CommunityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/CommunityPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Community hub page listing external channels (Slack, GitHub, Twitter, forum) and upcoming events.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### ContactPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/ContactPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Contact page with email/phone/address/hours info cards and (below fold) a contact form.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit Button/Input/Card, sandbox route-loader helper, lucide-react icons.

### CookiesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/CookiesPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Long-form Cookie Policy legal page with a table of contents and expandable sections.
- **Props:** `none`
- **Variants/State:** `activeSection` toggled state; scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### DashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/DashboardPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Authenticated app dashboard shell rendering global search, KPI dashboard, and an idle-timeout tracker inside the sandbox Layout.
- **Props:** `none`
- **Variants/State:** responsive layout via `useBreakpoint` (mobile vs desktop header).
- **Uses:** sandbox Layout, workspace-ui KpiDashboard, sandbox GlobalSearch/IdleTracker.

### DeliveriesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/DeliveriesPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Legal/informational "Service Delivery" policy page with table of contents and expandable sections.
- **Props:** `none`
- **Variants/State:** `activeSection` state; scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### DocsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/DocsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Documentation landing page with hero and categorized doc-section cards (Getting Started, API Reference, etc.).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### FeaturesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/FeaturesPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Marketing "Features" page covering pain points and product feature highlights.
- **Props:** `none`
- **Variants/State:** scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### FrontendHomePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/FrontendHomePage.tsx`
- **Kind:** react | page-level
- **Purpose:** Main marketing homepage (hero, social proof, features) with manual SEO meta-tag injection via `useEffect`.
- **Props:** `none`
- **Variants/State:** scroll/meta-tag effects.
- **Uses:** workspace-ui HomePageHeader/Footer, ui-kit Card/Button/Badge/Avatar, motion/react.

### GetStartedPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/GetStartedPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Signup page with a form (name/email/company/password) and side content listing features/use cases; submits and navigates to `/home`.
- **Props:** `none`
- **Variants/State:** `formData` controlled form state.
- **Uses:** ui-kit Button/Input/Label/Card/Badge/Separator, react-router-dom.

### HelpPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/HelpPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Help center page with FAQ accordion and resource links (docs, videos, etc.).
- **Props:** `none`
- **Variants/State:** `expandedFaq` toggle state.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### HomePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/HomePage.tsx`
- **Kind:** react | page-level
- **Purpose:** Internal sandbox "home" dashboard: tabbed navigation across migration status, workspace links, dashboards, and an overview, including a Projects-app route catalog.
- **Props:** `none`
- **Variants/State:** `HomeTab` union (`migration|workspace|dashboards|overview`) via tabs; uses `useLocalStorage`, `useAppMode`, `useIsMobile`.
- **Uses:** ui-kit Card/Button/Badge/Tabs/Switch/Label, workspace-ui UserAvatar/TeamMemberDialog, sandbox route catalog.

### IntegrationsMarketplacePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/IntegrationsMarketplacePage.tsx`
- **Kind:** react | page-level
- **Purpose:** Marketplace page listing third-party integrations with search and category filter.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `selectedCategory` state.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### JobApplicationExpectationsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/JobApplicationExpectationsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Post-application page walking candidates through the hiring process timeline (review → screening → assessment → interviews).
- **Props:** `none`
- **Variants/State:** scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer, motion/react, react-router-dom.

### JobDescriptionPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/JobDescriptionPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Individual job posting detail page with an inline application form.
- **Props:** `none` (reads `id` via `useParams`)
- **Variants/State:** `showApplicationForm` toggle; hardcoded `jobsData` lookup by slug.
- **Uses:** ui-kit Card/Badge/Button/Input/Textarea/Label, LandingHeader, Footer, motion/react.

### LandingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/LandingPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Alternate product landing/marketing page with feature-highlight cards.
- **Props:** `none`
- **Variants/State:** `hoveredFeature` index state.
- **Uses:** ui-kit Button/Card/Badge, LandingHeader, Footer, react-router-dom.

### LeadCaravanInteractivePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/LeadCaravanInteractivePage.tsx`
- **Kind:** react | page-level
- **Purpose:** Inventory/launch page cataloging every interactive surface (forms, quizzes, schedulers, checkout) that the standalone `sites/leadcarvan` site ships, each linking out to the live site.
- **Props:** `none`
- **Variants/State:** static `groups`/`Surface` data, no interactivity beyond links.
- **Uses:** ui-kit Badge, LandingHeader, Footer, motion/react, lucide-react.

### LeadCaravanStylePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/LeadCaravanStylePage.tsx`
- **Kind:** react | page-level
- **Purpose:** Live style guide reproducing `sites/leadcarvan`'s design tokens and Astro components as faithful React replicas (fonts/colors/type scale/component gallery) for reference, since Astro can't be imported directly.
- **Props:** `none`
- **Variants/State:** `PreviewMode` (`dark|light`) toggle.
- **Uses:** ui-kit Badge, LandingHeader, Footer, motion/react, sandbox runtime-env asset helper.

### NotFoundPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/NotFoundPage.tsx`
- **Kind:** react | page-level
- **Purpose:** 404 error page with "Go to Dashboard" / "Go Back" actions.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit Button/Card, react-router-dom.

### PressPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/PressPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Press/media kit page with press releases, media coverage list, and downloadable brand assets.
- **Props:** `none`
- **Variants/State:** scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button.

### PricingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/PricingPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Pricing page with plan tiers (Starter/Professional/…), monthly/annual toggle, FAQ accordion, testimonials.
- **Props:** `none`
- **Variants/State:** `billingCycle` (`monthly|annual`) toggle.
- **Uses:** ui-kit Card/Badge/Button/Accordion, LandingHeader, Footer.

### PrivacyPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/PrivacyPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Long-form Privacy Policy legal page with table of contents and expandable sections.
- **Props:** `none`
- **Variants/State:** `activeSection` state.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### ProfilePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/ProfilePage.tsx`
- **Kind:** react | page-level
- **Purpose:** User account profile settings page (personal info, notification prefs, RBAC-driven permission display) across tabbed sections.
- **Props:** `none`
- **Variants/State:** editable `UserInfoProfile`/`NotificationPreferences` local state; permission data from `rbacCatalog`.
- **Uses:** ui-kit Card/Button/Input/Label/Textarea/Tabs/Badge/Separator/ScrollArea/Checkbox, workspace-ui UserAvatar, sandbox toast.

### RefundsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/RefundsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Refund policy legal page with table of contents and expandable sections.
- **Props:** `none`
- **Variants/State:** `activeSection` state.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### SecurityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/SecurityPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Security/compliance overview legal page with table of contents and expandable sections.
- **Props:** `none`
- **Variants/State:** `activeSection` state.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### SitemapPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/SitemapPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Internal sandbox sitemap listing every sandbox route grouped by section/status (filtering/pushed/active/archive) with search.
- **Props:** `none`
- **Variants/State:** search/filter state; status badge config map.
- **Uses:** ui-kit Card/Badge/Button/Input, workspace-ui PageItemCard/HomeDashboardCard/MainDashboardCard, sandbox route catalog, motion/react, react-router-dom.

### StatusPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/StatusPage.tsx`
- **Kind:** react | page-level
- **Purpose:** System-status page showing service uptime, historical incidents, and top-line metrics.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge, LandingHeader, Footer.

### TermsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/TermsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Long-form Terms of Service legal page with table of contents and expandable sections.
- **Props:** `none`
- **Variants/State:** `activeSection` state.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

#### apps/app-shell-app/src/sandbox/src/pages/crm

### CRMFieldsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/CRMFieldsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** CRM data-fields explorer page composing many sandbox tab components (Sources/Contacts/Leads/Companies/Properties/Channels/Posts/etc.) inside a tabbed view.
- **Props:** `none`
- **Variants/State:** `activeTab` state.
- **Uses:** sandbox Layout, ui-kit Tabs/Badge, ~19 sandbox `*Tab` components.

### CRMMetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/CRMMetricsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** CRM analytics overview page with metric cards (contacts, leads, companies, properties, etc.) and trend indicators.
- **Props:** `none`
- **Variants/State:** static `overviewMetrics` data.
- **Uses:** sandbox Layout, ui-kit Card/Badge.

### CRMSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/CRMSchemaPage.tsx`
- **Kind:** react | page-level
- **Purpose:** CRM entity/schema visualization page showing field completeness and relationships per entity, plus Airtable table mapping.
- **Props:** `none`
- **Variants/State:** entity selection/filter via `useState`/`useMemo`.
- **Uses:** sandbox Layout, ui-kit Card/Badge/Button/Select/Progress, workspace-ui AirtableTableMapper, sandbox airtableIntegration lib.

#### apps/app-shell-app/src/sandbox/src/pages/crm/matrices

### AppointmentMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/matrices/AppointmentMatrixPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Salesperson appointment-performance matrix/leaderboard page with filters and a data table.
- **Props:** `none`
- **Variants/State:** mock salespeople data; tabs/select filters.
- **Uses:** sandbox Layout, ui-kit Button/Card/Badge/Input/Label/Separator/Tabs/Switch/Select/Table.

### LeadMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/matrices/LeadMatrixPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Lead detail/edit page with contact info, tags, tabs, and mock lead data.
- **Props:** `none`
- **Variants/State:** form/tab state via mock `mockLead`.
- **Uses:** sandbox Layout, ui-kit Button/Card/Badge/Input/Label/Textarea/Separator/Tabs/RadioGroup/Select.

### MeetingsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/matrices/MeetingsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Meetings analytics/list page with charts (bar/line/pie/radar/area) and filterable meeting cards.
- **Props:** `none`
- **Variants/State:** `Meeting` interface; search/filter/tab state.
- **Uses:** ui-kit Card/Button/Input/Badge/Tabs/Select/Avatar, shell_components chart primitives (Recharts wrappers).

### ProjectsMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/matrices/ProjectsMatrixPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Projects portfolio matrix page with list/matrix/kanban/analytics view switcher over mock `Project` data.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `selectedView` (`list|matrix|kanban|analytics`).
- **Uses:** sandbox Layout, ui-kit Card/Button/Input/Badge/Tabs.

#### apps/app-shell-app/src/sandbox/src/pages/crm/records

### CompaniesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/CompaniesPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Companies record-list page with search/filter, table view, add/edit dialog, and charts.
- **Props:** `none`
- **Variants/State:** `Company` interface; search/select/dialog state.
- **Uses:** sandbox Layout, ui-kit Card/Button/Input/Select/Badge/Tabs/Table/DropdownMenu/Dialog/Label/Textarea, sandbox toast, shell_components chart primitives.

### CompanyInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/CompanyInformationPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Single company detail/edit page with tabbed sections (contact info, socials, activity, etc.).
- **Props:** `none` (reads company id via `useParams`)
- **Variants/State:** edit-mode local state via `useState`.
- **Uses:** ui-kit Button/Card/Badge/Input/Label/Textarea/Separator/Tabs/ScrollArea/Avatar/Select/Dialog/DropdownMenu, react-router-dom.

<!-- bucket 0017 -->

#### apps/app-shell-app/src/sandbox/src/pages/crm/records

### ContactInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/ContactInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single CRM contact record — profile header, tabs for details, activity, notes, social links.
- **Props:** `none` (route params via `useParams`)
- **Variants/State:** local `useState` for edit mode/tab; reads `id` from route params.
- **Uses:** sandbox `Layout`, ui-kit `Card`, `Badge`, `Input`, `Label`, `Separator`, `Tabs`, `Avatar`, lucide icons.

### ContactsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/ContactsPage.tsx`
- **Kind:** page-level
- **Purpose:** CRM contacts list/table page with search, filters, CRUD modal, and summary charts backed by an Airtable data layer.
- **Props:** `none`
- **Variants/State:** `contacts`, filter/search state, loading state; opens `ContactModal` for create/edit.
- **Uses:** sandbox `Layout`, ui-kit `Card`/`Table`/`Select`/`Dialog`/`DropdownMenu`/`Avatar`, `@wa-aas/workspace-ui/ContactModal`, Recharts via shell chart wrapper, `lib/airtable` data functions, sandbox toast.

### DealInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/DealInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single CRM deal — stage, value, contacts, activity tabs.
- **Props:** `none`
- **Variants/State:** `deal` state seeded from `mockDeal`; tab/dialog state.
- **Uses:** ui-kit `Card`/`Badge`/`Tabs`/`ScrollArea`/`Avatar`/`Select`/`Dialog`/`DropdownMenu`, lucide icons.

### LocationInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/LocationInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a CRM location/site record (address, contacts, tabs).
- **Props:** `none`
- **Variants/State:** `location` state seeded from `mockLocation`.
- **Uses:** ui-kit `Card`/`Badge`/`Tabs`/`ScrollArea`/`Avatar`/`Select`/`Dialog`/`DropdownMenu`, lucide icons.

### ManagerInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/ManagerInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a CRM manager record.
- **Props:** `none`
- **Variants/State:** `manager` state seeded from `mockManager`.
- **Uses:** ui-kit `Card`/`Badge`/`Tabs`/`ScrollArea`/`Avatar`/`Select`/`Dialog`/`DropdownMenu`, lucide icons.

### PropertiesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/PropertiesPage.tsx`
- **Kind:** page-level
- **Purpose:** CRM real-estate "properties" list/table with search/filter, CRUD dialogs, and summary charts.
- **Props:** `none`
- **Variants/State:** `properties` state seeded from `mockProperties`; filter state.
- **Uses:** ui-kit `Card`/`Table`/`DropdownMenu`/`Dialog`/`Select`/`Badge`/`Tabs`, Recharts via shell chart wrapper, sandbox toast.

### PropertyInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/PropertyInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single property record.
- **Props:** `none`
- **Variants/State:** `property` state seeded from `mockProperty`.
- **Uses:** ui-kit `Card`/`Badge`/`Tabs`/`ScrollArea`/`Avatar`/`Select`/`Dialog`/`DropdownMenu`, lucide icons.

### RegionInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/RegionInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single CRM region record (coverage, stats, contacts).
- **Props:** `none`
- **Variants/State:** local `useState`; `id` from route params.
- **Uses:** ui-kit `Card`/`Badge`/`Tabs`/`ScrollArea`/`Switch`/`Progress`/`Select`/`Dialog`/`DropdownMenu`, lucide icons.

### RegionsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/RegionsPage.tsx`
- **Kind:** page-level
- **Purpose:** CRM regions list/table with search/filter, CRUD dialogs and pie/bar chart summaries.
- **Props:** `none`
- **Variants/State:** `regions` state seeded from `mockRegions`.
- **Uses:** ui-kit `Card`/`Table`/`DropdownMenu`/`Dialog`/`Select`/`Badge`, Recharts via shell chart wrapper, sandbox toast.

### SalespersonInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/SalespersonInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail/edit page for a single CRM salesperson record.
- **Props:** `none`
- **Variants/State:** `salesperson` state seeded from `mockSalesperson`.
- **Uses:** ui-kit `Card`/`Badge`/`Tabs`/`ScrollArea`/`Avatar`/`Select`/`Dialog`/`DropdownMenu`, lucide icons.

#### apps/app-shell-app/src/sandbox/src/pages/dashboard

### BizDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/BizDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Business-overview dashboard showing revenue/clients/growth/market-share metric cards.
- **Props:** `none`
- **Variants/State:** static local `bizMetrics` array; no runtime state.
- **Uses:** ui-kit `Card`, lucide icons.

### ClientDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/ClientDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Client-facing account dashboard with an 8-tab layout (overview, offers, product, service, campaigns, sales, billing, etc.).
- **Props:** `none`
- **Variants/State:** `Tabs` default `overview`.
- **Uses:** ui-kit `Card`/`Tabs`, lucide icons.

### ClientSuccessDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/ClientSuccessDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Client success metrics dashboard (satisfaction, retention, tickets).
- **Props:** `none`
- **Variants/State:** static local `clientMetrics` array.
- **Uses:** ui-kit `Card`, lucide icons.

### CounterSurveillanceDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/CounterSurveillanceDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Competitive-intelligence dashboard (competitors, threats, pricing/market-share) across multiple tabs and charts.
- **Props:** `none`
- **Variants/State:** `selectedTab` state; large mock `competitorsData`.
- **Uses:** ui-kit `Card`/`Tabs`/`Badge`/`Progress`/`Avatar`/`Button`, Recharts (line/bar/pie/radar) via shell chart wrapper, lucide icons.

### DeviceMonitoringPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/DeviceMonitoringPage.tsx`
- **Kind:** page-level
- **Purpose:** IoT/fleet device monitoring dashboard (status, location, health) with simulated async loading.
- **Props:** `none`
- **Variants/State:** `selectedTab`, `loading` (simulated timeout), `selectedLocation`.
- **Uses:** ui-kit `Card`/`Tabs`/`Badge`/`Progress`/`Button`, Recharts (line/bar/area/pie/radar/composed) via shell chart wrapper, lucide icons.

### LiveDataDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/LiveDataDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Real-time activity dashboard showing live-session/event metric cards with a pulsing "Live" badge.
- **Props:** `none`
- **Variants/State:** static local `realtimeMetrics` array.
- **Uses:** ui-kit `Card`/`Badge`, lucide icons.

### MarketingDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/MarketingDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Marketing analytics dashboard with 8 tabs (overview, campaigns, channels, partnerships, lead-gen, per-platform ad channels).
- **Props:** `none`
- **Variants/State:** `Tabs` default `overview`.
- **Uses:** ui-kit `Card`/`Tabs`, lucide icons.

### OffersDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/OffersDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Offer/product revenue dashboard with trend line, product-mix pie, and expense bar charts.
- **Props:** `none`
- **Variants/State:** static local mock datasets (`trendData`, `productServiceData`, expense data).
- **Uses:** ui-kit `Card`/`Tabs`, Recharts (line/bar/pie) via shell chart wrapper, lucide icons.

### ProductDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/ProductDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Product performance dashboard (rating, units sold, views) metric cards.
- **Props:** `none`
- **Variants/State:** static local `productMetrics` array.
- **Uses:** ui-kit `Card`, lucide icons.

### SalesDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/SalesDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Sales team dashboard across 7 tabs (overview, setters, closers, lead gen, KPIs, manager, team).
- **Props:** `none`
- **Variants/State:** `Tabs` default `overview`.
- **Uses:** ui-kit `Card`/`Tabs`, lucide icons.

### TeamDashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dashboard/TeamDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Team engagement dashboard (members, hours, team score) metric cards.
- **Props:** `none`
- **Variants/State:** static local `teamMetrics` array.
- **Uses:** ui-kit `Card`, lucide icons.

#### apps/app-shell-app/src/sandbox/src/pages/dataroom

### DataRoomDataMap
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomDataMap.tsx`
- **Kind:** page-level
- **Purpose:** Reference/documentation page mapping the data room's entities/fields as a browsable map of links.
- **Props:** `none`
- **Uses:** `react-router-dom` `Link`, lucide icons.

### DataRoomMetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomMetricsPage.tsx`
- **Kind:** page-level
- **Purpose:** Data-room metrics dashboard (documents/legal/finance) with tabs and charts.
- **Props:** `none`
- **Uses:** sandbox `Layout`, ui-kit `Card`/`Tabs`/`Badge`, Recharts (bar/line/pie) via shell chart wrapper, lucide icons.

### DataRoomPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomPage.tsx`
- **Kind:** page-level
- **Purpose:** Main data room page with tabbed document categories (documents, contracts, legal, etc.) seeded from tools-lab seed data.
- **Props:** `none`
- **Variants/State:** `activeTab` state, defaults to `documents`.
- **Uses:** sandbox `Layout`, ui-kit `Tabs`/`Card`/`Badge`, `lib/tools-lab-seed-data`.

### DataRoomSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomSchemaPage.tsx`
- **Kind:** page-level
- **Purpose:** Visualizes the data room's entity schema (documents/contracts/legal types) with filtering and navigation.
- **Props:** `none`
- **Variants/State:** filter/select state, `useMemo`-derived entity list.
- **Uses:** ui-kit `Card`/`Badge`/`Button`/`Select`/`Progress`, lucide icons, `react-router-dom` navigate.

### new-file
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/dataroom/new-file.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Empty placeholder file (0 bytes) — no exports or content.
- **Props:** `none`
- **Uses:** —

#### apps/app-shell-app/src/sandbox/src/pages/development

### CacheBustRedirect
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/development/CacheBustRedirect.tsx`
- **Kind:** page-level
- **Purpose:** Utility redirect page that shows a "Clearing Cache..." message then hard-navigates to the view-settings route after a delay.
- **Props:** `none`
- **Variants/State:** `useEffect` timer that triggers `window.location.href` navigation.
- **Uses:** `lib/route-loader` `toSandboxRouteHref`, lucide `RefreshCw`.

### ExtraPagesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/development/ExtraPagesPage.tsx`
- **Kind:** page-level
- **Purpose:** Dev-only catalog page listing "extra"/unmigrated sandbox pages with search and migration-status badges, linking to shell app routes.
- **Props:** `none`
- **Variants/State:** search/filter state via `useState`/`useMemo`.
- **Uses:** `@wa-aas/app-shell/routes` `getShellAppById`, sandbox `Layout`, ui-kit `Badge`/`Button`/`Card`/`Input`/`Tabs`, lucide icons.

### ExtraSectionsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/development/ExtraSectionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Dev reference page documenting duplicated UI section patterns across the app for refactoring reference.
- **Props:** `none`
- **Uses:** sandbox `Layout`, ui-kit `Card`/`Badge`, lucide icons.

#### apps/app-shell-app/src/sandbox/src/pages/editor

### AdsEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/AdsEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Thin wrapper rendering `LowProfileEditorPage` with the `ads` preset.
- **Props:** `none`
- **Uses:** `LowProfileEditorPage`, `lowProfileEditorPresets.ads`.

### AssetsOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/AssetsOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Media/asset library page with grid view, search/filter, and per-asset actions (download/view/edit/delete).
- **Props:** `none`
- **Variants/State:** search/filter `useState`.
- **Uses:** sandbox `Layout`, ui-kit `Button`/`Card`/`Badge`/`Input`/`Select`, lucide icons.

### CommunicationMatrixEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/CommunicationMatrixEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Editor for a channel/audience "communication matrix" (message templates by segment/channel).
- **Props:** `none`
- **Variants/State:** editor form state via `useState`.
- **Uses:** ui-kit `Button`/`Card`/`Badge`/`Input`/`Textarea`/`ScrollArea`/`Separator`/`Tabs`/`Select`/`Dialog`.

### KnowledgeBaseEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/KnowledgeBaseEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Editor for knowledge-base articles/entries (create/edit content with categorization).
- **Props:** `none`
- **Variants/State:** editor form state via `useState`.
- **Uses:** ui-kit `Button`/`Card`/`Badge`/`Input`/`Textarea`/`ScrollArea`/`Separator`/`Tabs`/`Select`/`Dialog`.

### LanderEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/LanderEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Thin wrapper rendering `LowProfileEditorPage` with the `lander` preset.
- **Props:** `none`
- **Uses:** `LowProfileEditorPage`, `lowProfileEditorPresets.lander`.

### ListEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/ListEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Thin wrapper rendering `LowProfileEditorPage` with the `list` preset.
- **Props:** `none`
- **Uses:** `LowProfileEditorPage`, `lowProfileEditorPresets.list`.

### LowProfileEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/LowProfileEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Shared low-code/no-frills section-based editor (used by ads/lander/list/post presets) with device preview (desktop/tablet/mobile/email), section reordering, undo/redo.
- **Props:** `{ preset: LowProfileEditorPreset }`
- **Variants/State:** device id, section list with tone/order, undo/redo history via `useState`/`useMemo`.
- **Uses:** sandbox `Layout`, ui-kit `Button`, lucide icons (ArrowUp/Down, Code2, Copy, Undo/Redo, etc.).

### PostEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/editor/PostEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Thin wrapper rendering `LowProfileEditorPage` with the `post` preset.
- **Props:** `none`
- **Uses:** `LowProfileEditorPage`, `lowProfileEditorPresets.post`.

#### apps/app-shell-app/src/sandbox/src/pages/examples

### StatusDropdownExample
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/examples/StatusDropdownExample.tsx`
- **Kind:** page-level
- **Purpose:** Demo/showcase page for `StatusDropdown` and `PriorityDropdown` components across several mock contexts (marketing, sales, project, approval, general).
- **Props:** `none`
- **Variants/State:** several independent `StatusType`/`PriorityType` `useState` pairs.
- **Uses:** `@wa-aas/workspace-ui/StatusDropdown`, `@wa-aas/workspace-ui/PriorityDropdown`, `status-priority` color helpers, ui-kit `Card`/`Badge`.

#### apps/app-shell-app/src/sandbox/src/pages/giantstatbase

### GiantStatBaseDataMap
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/giantstatbase/GiantStatBaseDataMap.tsx`
- **Kind:** page-level
- **Purpose:** Reference/documentation page mapping "giant stat base" entities/metrics as a browsable link map.
- **Props:** `none`
- **Uses:** `react-router-dom` `Link`, lucide icons.

### GiantStatBaseMetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/giantstatbase/GiantStatBaseMetricsPage.tsx`
- **Kind:** page-level
- **Purpose:** Metrics dashboard for the "giant stat base" data source with tabs and trend charts.
- **Props:** `none`
- **Uses:** sandbox `Layout`, ui-kit `Card`/`Tabs`/`Badge`, Recharts (bar/line/area) via shell chart wrapper, lucide icons.

<!-- bucket 0018 -->

#### apps/app-shell-app/src/sandbox/src/pages/giantstatbase

### GiantStatBasePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/giantstatbase/GiantStatBasePage.tsx`
- **Kind:** react
- **Purpose:** Sandbox demo page with a tabbed dashboard over 10 "Giant Stat Base" entity categories (performance metrics, analytics, revenue, traffic, etc.).
- **Props:** `none`
- **Variants/State:** local `activeTab` state via useState.
- **Uses:** Layout, Tabs, Card, Badge (ui-kit); getToolsLabSeedRecords.

### GiantStatBaseSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/giantstatbase/GiantStatBaseSchemaPage.tsx`
- **Kind:** react
- **Purpose:** Displays entity schema definitions (fields, types, required/completed flags, relationships) for the Giant Stat Base data model, with entity selection and completion progress.
- **Props:** `none`
- **Variants/State:** `EntitySchema[]` static data; selection + useMemo derived stats.
- **Uses:** Layout, Card, Badge, Button, Select, Progress (ui-kit); react-router-dom useNavigate.

#### apps/app-shell-app/src/sandbox/src/pages/inbox

### InboxActionsPanel
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxActionsPanel.tsx`
- **Kind:** react
- **Purpose:** Side panel rendering contextual action sections (overview, research, meeting, phone triggers) based on the active inbox thread/team member/channel/integration.
- **Props:** `{ activeThread: ChatThread | null; activeTeamMember: InboxTeamMember | null; activeChannel: InboxChannel | null; activeIntegration: InboxIntegration | null; isConnected: boolean; onOpenResearch: () => void; onOpenMeeting: () => void; onOpenPhone: () => void }`
- **Variants/State:** —
- **Uses:** ContextPanel, Badge (workspace-ui/ui-kit); InboxChannel/InboxIntegration/InboxTeamMember types.

### InboxDesktopShell
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxDesktopShell.tsx`
- **Kind:** react
- **Purpose:** Desktop layout shell for the sandbox inbox: composes conversation rail, message timeline/composer, thread header, and the actions panel.
- **Props:** `{ threads; activeThread; messages; typingParticipants; preferences; searchQuery; onSearchQueryChange; filter; onFilterChange; onSelectThread; composerValue; onComposerValueChange; onComposerSend; onComposerKeyDown; onComposerCompositionStart; onComposerCompositionEnd; isSending; isConnected; threadStatusLabel; activeTeamMember; activeChannel; activeIntegration; onOpenResearch; onOpenMeeting; onOpenPhone }` (chat + inbox types)
- **Variants/State:** —
- **Uses:** ChatShell, ConversationRail, MessageComposer, MessageTimeline, ThreadHeader (workspace-ui/chat); InboxActionsPanel; Badge.

### InboxMeetingDialog
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxMeetingDialog.tsx`
- **Kind:** react
- **Purpose:** Modal dialog to schedule a meeting (title, date, time, duration, type, location, notes, attendees) from an inbox thread.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void; suggestedAttendees?: string[] }`
- **Variants/State:** meetingType `"video" | "phone" | "in-person"`; multiple local form-field states; reset() helper.
- **Uses:** Dialog, Button, Calendar, Input, Label, ScrollArea, Select, Textarea (ui-kit); sandbox-toast.

### InboxMobileShell
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxMobileShell.tsx`
- **Kind:** react
- **Purpose:** Mobile-responsive layout shell for the sandbox inbox using a Sheet-based drawer nav plus timeline/composer.
- **Props:** same shape as `InboxDesktopShell` (threads, activeThread, messages, preferences, search/filter, composer handlers, connection status, active thread/member/channel/integration, dialog openers).
- **Variants/State:** local sheet-open state (useState).
- **Uses:** ConversationRail, MessageComposer, MessageTimeline, ThreadHeader (workspace-ui/chat); Sheet, Tabs, Badge, Button, Input (ui-kit); InboxActionsPanel.

### InboxResearchDialog
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxResearchDialog.tsx`
- **Kind:** react
- **Purpose:** Modal with a search box over quick links and mock search results (KB, CRM, analytics) navigable within the inbox.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void }`
- **Variants/State:** `query` search state; filtered results via Array.filter.
- **Uses:** Dialog, Button, Input, ScrollArea (ui-kit); react-router-dom useNavigate.

### inbox.mock-data (module)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/inbox/inbox.mock-data.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Seed/mock data module for the sandbox inbox: thread-id helpers, participants, team members, channel folders, integrations, and seed messages.
- **Props:** `none` (exports functions/consts: channelThreadId, directThreadId, integrationThreadId, parseInboxThreadId, currentUserParticipant, teamMembers, channelFolders, integrations, seedMessages, getInboxParticipantById)
- **Variants/State:** —
- **Uses:** ChatMessage/ChatParticipant/ChatThread types; lucide-react icons; local users lib.

#### apps/app-shell-app/src/sandbox/src/pages/info

### InfoOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/info/InfoOverviewPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Overview dashboard page linking out to People/Company/CRM data-map areas, with charts (bar/pie/line/area/radar) summarizing stats.
- **Props:** `none`
- **Variants/State:** local useState for tab/section selection.
- **Uses:** Card, Badge, Button, Progress, Tabs (ui-kit); recharts (BarChart, PieChart, LineChart, AreaChart, RadarChart, etc.); react-router-dom Link/useNavigate.

#### apps/app-shell-app/src/sandbox/src/pages/landers

### AffiliatePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/landers/AffiliatePage.tsx`
- **Kind:** react, page-level
- **Purpose:** Marketing landing page promoting an affiliate program (hero, stats grid, benefits) with a signup CTA.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Button, Input, Card, Badge (ui-kit); toSandboxRouteHref; lucide-react icons.

### BrandPartnershipPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/landers/BrandPartnershipPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Marketing landing page for brand/technology/reseller partnership types with hero and category cards.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Button, Input, Card, Badge (ui-kit); lucide-react icons.

### LeadMagnetPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/landers/LeadMagnetPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Lead-gen landing page offering a downloadable marketing guide via a signup form.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Button, Input, Card, ImageWithFallback (ui-kit); lucide-react icons.

### MarketingAutomationLander
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/landers/MarketingAutomationLander.tsx`
- **Kind:** react, page-level
- **Purpose:** Full marketing landing page for a "marketing automation" product pitch with feature list, header/footer, and email capture.
- **Props:** `none`
- **Variants/State:** `email` input state; scroll-to-top on mount effect.
- **Uses:** LandingHeader, Footer (workspace-ui); Card, Button, Badge (ui-kit); react-router-dom useNavigate.

### WaitlistPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/landers/WaitlistPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Early-access waitlist signup landing page with a multi-field form (name, email, company size).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Button, Input, Card, Badge (ui-kit); lucide-react icons.

### WaitlistThankYouPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/landers/WaitlistThankYouPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Post-signup confirmation page showing waitlist position, next steps, and social-share CTAs.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Button, Card (ui-kit); react-router-dom Link; lucide-react icons.

#### apps/app-shell-app/src/sandbox/src/pages/legal

### CompliancePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/legal/CompliancePage.tsx`
- **Kind:** react, page-level
- **Purpose:** Compliance-tracking dashboard: table/list of compliance items and frameworks with status, priority, due dates, and completion progress.
- **Props:** `none`
- **Variants/State:** ComplianceItem status `'compliant'|'non-compliant'|'in-progress'|'pending'`; Framework status `'certified'|'in-progress'|'not-started'`.
- **Uses:** Layout, Button, Input, Card, Badge, Progress, Table, Select, Tabs (ui-kit).

### ContractBuilderPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/legal/ContractBuilderPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Contract authoring tool: builds/edits contract clauses and metadata with tabs, save/send/preview/export actions.
- **Props:** `none`
- **Variants/State:** ContractClause interface; large local form state.
- **Uses:** Card, Button, Input, Label, Textarea, Badge, Tabs, Select (ui-kit); react-router-dom; sandbox-toast.

### ContractPreviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/legal/ContractPreviewPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Renders a contract preview with engagement analytics (views, activity, signature status) and send/download/share actions plus a confirmation dialog.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Card, Button, Badge, Tabs, AlertDialog, Textarea, Label (ui-kit); react-router-dom; sandbox-toast.

### IntellectualPropertyPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/legal/IntellectualPropertyPage.tsx`
- **Kind:** react, page-level
- **Purpose:** IP asset tracker (patents, trademarks, copyrights, trade secrets) with search/filter by type and status.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `filterType`, `filterStatus` local state; IPAsset status/type unions.
- **Uses:** Layout, Button, Input, Card, Badge, Progress, Table, Select, Tabs (ui-kit).

### LitigationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/legal/LitigationPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Litigation case management dashboard listing cases and hearings with status/priority/court metadata.
- **Props:** `none`
- **Variants/State:** LitigationCase status/priority unions; Hearing type union.
- **Uses:** Layout, Button, Input, Card, Badge, Progress, Table, Select, Tabs (ui-kit).

#### apps/app-shell-app/src/sandbox/src/pages/logs

### CommentLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/logs/CommentLogPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Activity-log viewer for comment events (created/updated/approved/flagged/replied/liked) with filter/search and severity styling.
- **Props:** `none`
- **Variants/State:** CommentLog status/severity unions; theme-aware via useTheme.
- **Uses:** Layout, Card, Badge, Button, Input, Select, ScrollArea, Separator, UserAvatar (workspace-ui).

### ConversationLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/logs/ConversationLogPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Activity-log viewer for conversation/call events (created/replied/closed/called/missed) with icon/severity mapping.
- **Props:** `none`
- **Variants/State:** `actionIcons`/`severityConfig` lookup maps; loading via Skeleton.
- **Uses:** Layout, Card, Badge, Button, Input, Select, ScrollArea, Separator, Skeleton, UserAvatar; listConversationLogEntries lib.

### ExpenseLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/logs/ExpenseLogPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Activity-log viewer for expense events (created/paid/approved/rejected) grouped by vendor/category with amount display.
- **Props:** `none`
- **Variants/State:** ExpenseLog action/status/severity unions.
- **Uses:** Layout, Card, Badge, Button, Input, Select, ScrollArea, Separator, UserAvatar.

### IncomeLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/logs/IncomeLogPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Activity-log viewer for income/payment events (received/refunded/pending) by client/category.
- **Props:** `none`
- **Variants/State:** IncomeLog action/status/severity unions.
- **Uses:** Layout, Card, Badge, Button, Input, Select, ScrollArea, Separator, UserAvatar.

### PostsLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/logs/PostsLogPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Activity-log viewer for social-post events (created/published/scheduled/archived) across platforms (FB/Twitter/IG/LinkedIn/blog/TikTok).
- **Props:** `none`
- **Variants/State:** PostLog action/status/severity unions.
- **Uses:** Layout, Card, Badge, Button, Input, Select, ScrollArea, Separator, UserAvatar.

#### apps/app-shell-app/src/sandbox/src/pages/management

### CRMDataMap
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/management/CRMDataMap.tsx`
- **Kind:** react, page-level
- **Purpose:** Visual index/hub page linking to CRM-related sandbox routes, grouped into categories (People & Teams, CRM Core, etc.) with icon cards.
- **Props:** `none`
- **Variants/State:** static `dataCategories` array.
- **Uses:** Card, Badge, Separator (ui-kit); react-router-dom Link.

#### apps/app-shell-app/src/sandbox/src/pages/manager

### AdsManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/manager/AdsManagerPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Table-based manager for ad campaigns (mock data) with budget/spend/impressions/CTR/CPC columns and search/filter.
- **Props:** `none`
- **Variants/State:** static `mockAds` seed array.
- **Uses:** Layout, Button, Input, Badge, Card, Table, Select (ui-kit).

### LanderManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/manager/LanderManagerPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Manager UI for landing pages with cards/table, create/edit dialog, tabs, and status badges.
- **Props:** `none`
- **Variants/State:** local dialog/tab state.
- **Uses:** Card, Button, Input, Label, Badge, Tabs, Dialog, DropdownMenu, Select (ui-kit).

### ListManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/manager/ListManagerPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Table manager for contact/subscriber lists (mock data) with contact counts, active rate, tags.
- **Props:** `none`
- **Variants/State:** static `mockLists` seed array.
- **Uses:** Layout, Button, Input, Badge, Card, Table, Select (ui-kit).

### PostManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/manager/PostManagerPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Table manager for social posts (mock data) with engagement metrics (likes/comments/shares/reach).
- **Props:** `none`
- **Variants/State:** static `mockPosts` seed array.
- **Uses:** Layout, Button, Input, Badge, Card, Table, Select (ui-kit).

#### apps/app-shell-app/src/sandbox/src/pages/marketing

### AppearancePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/AppearancePage.tsx`
- **Kind:** react, page-level
- **Purpose:** Settings page for theme (light/dark/system), platform mode, chat preferences, and general appearance toggles.
- **Props:** `none`
- **Variants/State:** theme via `useTheme`; chat prefs via `useChatPreferences`; platform mode via `getPlatformMode/setPlatformMode`.
- **Uses:** Layout, ChatPreferenceControls (workspace-ui/chat); Card, Label, Switch, Separator, Badge, Select, Alert (ui-kit); sandbox-toast.

### CMSPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/CMSPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Content-management page for articles/media/pages: listing, editing, publishing workflow with tabs and status badges.
- **Props:** `none`
- **Variants/State:** large local state (content items, filters, editor fields).
- **Uses:** Layout, Card, Tabs, Button, Input, Label, Textarea, Badge, Select, Switch, Separator, Progress, ScrollArea, Alert (ui-kit).

### CampaignsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/CampaignsPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Marketing campaigns manager: campaign cards/table with budget, status, channel, and a create/edit dialog.
- **Props:** `none`
- **Variants/State:** local dialog/filter/tab state.
- **Uses:** Layout, Card, Input, Button, Badge, Tabs, Dialog, Label, Textarea, Select, Progress, Avatar, Separator (ui-kit).

### ChartsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/ChartsPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Large analytics/charts showcase page composing several enhanced chart tab components (score cards, distribution, comparison, line/bar/advanced charts).
- **Props:** `none`
- **Variants/State:** tabbed navigation across chart categories.
- **Uses:** ScoreCardsTab (local), TaskCompletionTimeline, DistributionTabEnhanced, CustomTabEnhanced, ComparisonTabEnhanced, LineChartsTabEnhanced, BarChartsTabEnhanced, AdvancedChartsTabEnhanced (workspace-ui); Card, Tabs, Badge, Button, Separator (ui-kit); recharts.

### CustomTabPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/CustomTabPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Custom/experimental analytics tab demoing radial-bar and line charts with adjustable sliders/controls.
- **Props:** `none`
- **Variants/State:** local slider/select-driven chart config state.
- **Uses:** Card, Tabs, Badge, Button, Select, Slider, Label (ui-kit); recharts RadialBarChart/LineChart.

### DesignSystemPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/DesignSystemPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Very large (11k+ line) kitchen-sink showcase of nearly every ui-kit primitive (buttons, forms, dialogs, menus, tables, carousels, etc.) plus the ThemePreview, used as a living design-system reference/playground.
- **Props:** `none`
- **Variants/State:** extensive local demo state across many primitive sections.
- **Uses:** ThemePreview (workspace-ui); virtually the entire `@wa-aas/ui-kit/primitives` catalog (Accordion, Tabs, Dialog, Sheet, Drawer, Command, Carousel, NavigationMenu, Menubar, InputOTP, Resizable, AspectRatio, etc.); sandbox-toast.

### EmailListsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/EmailListsPage.tsx`
- **Kind:** react, page-level
- **Purpose:** CRUD manager for email/contact lists backed by Airtable (`getEmailLists`/`createEmailList`/etc.), with a create/edit dialog, search/filter, and a subscriber-trend chart.
- **Props:** `none`
- **Variants/State:** `contacts`, `loading`, `dialogOpen`, `editingContact`, `searchQuery`, `filterStatus`, `formData` local state.
- **Uses:** Layout, Badge, Button, Card, Dialog, Input, Label, Select, Table, Tabs (ui-kit); LineChart/AreaChart (shell_components/chart); airtable lib; sandbox-toast.

### EmailManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/EmailManagerPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Email campaign manager: list/table of campaigns with send stats, open/click rates, status controls (play/pause), and a create dialog.
- **Props:** `none`
- **Variants/State:** local state for filters, dialog, and campaign list.
- **Uses:** Card, Button, Input, Textarea, Badge, Tabs, Dialog (ui-kit); react-router-dom useNavigate.

### IconsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/IconsPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Reference/browser page for the lucide-react icon set, grouped by category (navigation, communication, users, files, business, dev, media, office, tools, location, objects) with search.
- **Props:** `none`
- **Variants/State:** `searchQuery` filter state.
- **Uses:** lucide-react (very large icon import list).

### LandingPagesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/LandingPagesPage.tsx`
- **Kind:** react, page-level
- **Purpose:** CRUD manager for landing pages backed by Airtable, with GSAP-driven animated stats/chart/cards preview and animation controls (speed, toggles, reset).
- **Props:** `none`
- **Variants/State:** `pages`, `loading`, `dialogOpen`, `editingPage`, `filterStatus`, animation state (`isAnimating`, `animationSpeed`, `showControls`, `enableStats/Chart/Cards`, `animationResetKey`), `formData`.
- **Uses:** Layout, Button, Card, Input, Select, Label, Dialog, Badge, Progress, Slider, Switch (ui-kit); LineChart/AreaChart (shell_components/chart); gsap + ScrollTrigger; airtable lib; sandbox-toast.

<!-- bucket 0019 -->

All files in this bucket are page-level React components under `apps/app-shell-app/src/sandbox/src/pages/` — sandbox prototype screens for a marketing/ops/people/product admin surface.

#### pages/marketing

### LinkManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/LinkManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** "Link Manager" screen for creating/tracking shortened/tracked marketing links; heavy local state (15 useState hooks) for list/filter/edit.
- **Props:** `none`
- **Variants/State:** list vs. edit/create modal state, filters
- **Uses:** —

### MapsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/MapsPage.tsx`
- **Kind:** page-level
- **Purpose:** Small static "Maps" overview page (124 lines, no local state).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### MarketingAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/MarketingAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Large asset-library management page (1002 lines) for browsing/organizing marketing assets.
- **Props:** `none`
- **Variants/State:** 5 useState hooks (filters/selection/modal)
- **Uses:** —

### MarketingWorkspacePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/MarketingWorkspacePage.tsx`
- **Kind:** page-level
- **Purpose:** Landing/overview workspace page summarizing marketing sub-tools.
- **Props:** `none`
- **Variants/State:** stateless (no useState)
- **Uses:** —

### MediaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/MediaPage.tsx`
- **Kind:** page-level
- **Purpose:** "Media Overview" page displaying media library summary (stateless).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### MetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/MetricsPage.tsx`
- **Kind:** page-level
- **Purpose:** "Growth Product Metrics" dashboard page rendering charts/metrics (stateless, data likely static/mocked).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### ObjectsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/ObjectsPage.tsx`
- **Kind:** page-level
- **Purpose:** "Objects Library" page for browsing/managing marketing objects/entities.
- **Props:** `none`
- **Variants/State:** 5 useState hooks
- **Uses:** —

### PaidAdsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/PaidAdsPage.tsx`
- **Kind:** page-level
- **Purpose:** "Ad Manager" — large CRUD page (1414 lines) for paid ads, backed by an Airtable data layer.
- **Props:** `none`
- **Variants/State:** 15 useState hooks (list/create/edit/delete flows)
- **Uses:** `getPaidAds/createPaidAd/updatePaidAd/deletePaidAd` from `../../lib/airtable`

### PromotionsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/PromotionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Stub page showing "Feature Not Available in Frontend Mode" placeholder for Promotions.
- **Props:** `none`
- **Variants/State:** theme-aware via `useTheme`
- **Uses:** `useTheme` from `../../contexts/ThemeContext`

### SMSManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/SMSManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** "SMS Manager" — large page (1045 lines) for composing/tracking SMS marketing campaigns.
- **Props:** `none`
- **Variants/State:** 15 useState hooks
- **Uses:** —

### ScoreCardsTab
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/ScoreCardsTab.tsx`
- **Kind:** react
- **Purpose:** Tab-content component rendering scorecard charts (line/step/bar) from injected data props.
- **Props:** `{ simpleLineData; stepLineData; simpleBarData }` (ScoreCardsTabProps)
- **Variants/State:** stateless
- **Uses:** —

### SocialPostsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/SocialPostsPage.tsx`
- **Kind:** page-level
- **Purpose:** "Posts" — social post CRUD page (565 lines) backed by Airtable data layer.
- **Props:** `none`
- **Variants/State:** 10 useState hooks
- **Uses:** `getSocialPosts/createSocialPost/updateSocialPost/deleteSocialPost` from `../../lib/airtable`

### SourcesInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/SourcesInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail page for a single marketing "source" record.
- **Props:** `none`
- **Variants/State:** 6 useState hooks
- **Uses:** —

### SourcesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/SourcesPage.tsx`
- **Kind:** page-level
- **Purpose:** List/manage page for marketing "sources" with a gradient-styled heading.
- **Props:** `none`
- **Variants/State:** 8 useState hooks
- **Uses:** —

### SwipeFilePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/SwipeFilePage.tsx`
- **Kind:** page-level
- **Purpose:** "Swipe File" page for browsing saved ad/creative swipe examples.
- **Props:** `none`
- **Variants/State:** 5 useState hooks
- **Uses:** —

### UTMManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/UTMManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** "UTM Manager" page for creating/tracking UTM-tagged campaign links.
- **Props:** `none`
- **Variants/State:** 15 useState hooks
- **Uses:** —

### WordOfMouth
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/WordOfMouth.tsx`
- **Kind:** page-level
- **Purpose:** "Word of Mouth" referral/tracking overview page.
- **Props:** `none`
- **Variants/State:** 2 useState hooks
- **Uses:** —

### WritersRoom
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/WritersRoom.tsx`
- **Kind:** page-level
- **Purpose:** "Writers Room" page for content/copy drafting workflow, gradient-styled heading.
- **Props:** `none`
- **Variants/State:** 8 useState hooks
- **Uses:** —

#### pages/operations

### AgentsPage (operations/people)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/operations/people/AgentsPage.tsx`
- **Kind:** page-level
- **Purpose:** Operations-scoped agents roster/management page.
- **Props:** `none`
- **Variants/State:** 6 useState hooks
- **Uses:** —

### TimeLogPage (operations/people)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/operations/people/TimeLogPage.tsx`
- **Kind:** page-level
- **Purpose:** "Time Log" page for tracking agent/employee time entries.
- **Props:** `none`
- **Variants/State:** 8 useState hooks
- **Uses:** —

### ConversationAnalyticsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/operations/sales/ConversationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Minimal stub page (12 lines) for sales conversation analytics; no JSX heading detected, likely placeholder content.
- **Props:** `none`
- **Variants/State:** stateless
- **Uses:** —

### DealsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/operations/sales/DealsPage.tsx`
- **Kind:** page-level
- **Purpose:** Minimal stub page (12 lines) for sales deals; likely placeholder content.
- **Props:** `none`
- **Variants/State:** stateless
- **Uses:** —

#### pages/people

### ActivityLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/ActivityLogPage.tsx`
- **Kind:** page-level
- **Purpose:** "Activity Log" page listing user/system activity events.
- **Props:** `none`
- **Variants/State:** 6 useState hooks
- **Uses:** —

### AgentAvailabilityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/AgentAvailabilityPage.tsx`
- **Kind:** page-level
- **Purpose:** "Agent Availability" page showing agent schedule/status.
- **Props:** `none`
- **Variants/State:** 2 useState hooks
- **Uses:** —

### AgentsPage (people)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/AgentsPage.tsx`
- **Kind:** page-level
- **Purpose:** People-scoped agents roster/management page (near-duplicate of operations/people/AgentsPage).
- **Props:** `none`
- **Variants/State:** 6 useState hooks
- **Uses:** —

### BenefitsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/BenefitsPage.tsx`
- **Kind:** page-level
- **Purpose:** Stub page showing "Feature Not Available in Frontend Mode" placeholder for Benefits.
- **Props:** `none`
- **Variants/State:** theme-aware via `useTheme`
- **Uses:** `useTheme` from `../../contexts/ThemeContext`

### LaborPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/LaborPage.tsx`
- **Kind:** page-level
- **Purpose:** "Labor Management" page listing users/labor allocations, links to sandbox routes.
- **Props:** `none`
- **Variants/State:** 3 useState hooks
- **Uses:** `toSandboxRouteHref` from `../../lib/route-loader`; `getAllUsers` from `../../lib/users`

### MentorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/MentorPage.tsx`
- **Kind:** page-level
- **Purpose:** Minimal "Mentor" page (stateless placeholder-style content).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### OffboardingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/OffboardingPage.tsx`
- **Kind:** page-level
- **Purpose:** Stub page showing "Feature Not Available in Frontend Mode" placeholder for Offboarding.
- **Props:** `none`
- **Variants/State:** theme-aware via `useTheme`
- **Uses:** `useTheme` from `../../contexts/ThemeContext`

### OnboardingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/OnboardingPage.tsx`
- **Kind:** page-level
- **Purpose:** Stub page showing "Feature Not Available in Frontend Mode" placeholder for Onboarding.
- **Props:** `none`
- **Variants/State:** theme-aware via `useTheme`
- **Uses:** `useTheme` from `../../contexts/ThemeContext`

### RecruitingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/RecruitingPage.tsx`
- **Kind:** page-level
- **Purpose:** Stub page showing "Feature Not Available in Frontend Mode" placeholder for Recruiting.
- **Props:** `none`
- **Variants/State:** theme-aware via `useTheme`
- **Uses:** `useTheme` from `../../contexts/ThemeContext`

### RolesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/RolesPage.tsx`
- **Kind:** page-level
- **Purpose:** "Access Management" — very large page (5695 lines) for managing roles/permissions matrix.
- **Props:** `none`
- **Variants/State:** 36 useState hooks (extensive editable-matrix state)
- **Uses:** —

### TaskMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/TaskMatrixPage.tsx`
- **Kind:** page-level
- **Purpose:** Page displaying a task/responsibility matrix across roles.
- **Props:** `none`
- **Variants/State:** 3 useState hooks
- **Uses:** —

### TeamManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/TeamManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Minimal stub page (7 lines) for team management; likely placeholder content.
- **Props:** `none`
- **Variants/State:** stateless
- **Uses:** —

#### pages/product

### BizModel
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/BizModel.tsx`
- **Kind:** page-level
- **Purpose:** "Business Model" overview page (stateless, static content).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### Offers
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/Offers.tsx`
- **Kind:** page-level
- **Purpose:** "Offers" page listing product offers (stateless, static content).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### ProductCatalogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductCatalogPage.tsx`
- **Kind:** page-level
- **Purpose:** "Product Catalog" page listing seeded product records.
- **Props:** `none`
- **Variants/State:** 2 useState hooks
- **Uses:** `getToolsLabSeedRecords` from `../../lib/tools-lab-seed-data`

### ProductCategoriesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductCategoriesPage.tsx`
- **Kind:** page-level
- **Purpose:** "Product Categories" page listing/managing category taxonomy from seed data.
- **Props:** `none`
- **Variants/State:** 2 useState hooks
- **Uses:** `getToolsLabSeedRecords` from `../../lib/tools-lab-seed-data`

### ProductDataMap
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductDataMap.tsx`
- **Kind:** page-level
- **Purpose:** "Product System Data Map" — static diagram/overview page of product data relationships.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### ProductFieldsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductFieldsPage.tsx`
- **Kind:** page-level
- **Purpose:** "Product - Fields" page for managing product schema fields.
- **Props:** `none`
- **Variants/State:** 2 useState hooks
- **Uses:** —

<!-- bucket 0020 -->

All files in this bucket are sandbox demo/prototype page components under `apps/app-shell-app/src/sandbox/src/pages/`. They are page-level React components, typically wrapped in the sandbox `Layout` component, driven by mock/seed data (`getToolsLabSeedRecords` or hardcoded fixtures), built from `@wa-aas/ui-kit/primitives` (Card, Button, Input, Badge, etc.), `@wa-aas/ui-kit/.../shell_components/chart` for charts, and `@wa-aas/workspace-ui` widgets (DataTableWithPagination, modals, UserAvatar, CronTaskManager, pm). None take external props (each is a self-contained route-level page); state is local `useState`/`useMemo`.

#### product/

### ProductInventoryPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductInventoryPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Inventory management dashboard: searchable, paginated table of mock product stock (product id/name/type/quantity/location/status) with an "Add Stock" action.
- **Props:** `none`
- **Variants/State:** local `searchQuery` filter state; badge variants by item type/status.
- **Uses:** Card/Button/Input/Badge (ui-kit primitives), DataTableWithPagination (workspace-ui), Layout (sandbox_components), getToolsLabSeedRecords.

### ProductLendingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductLendingPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Large "Product Lending" dashboard page (charts + tables) for a product/equipment lending workflow demo.
- **Props:** `none`
- **Variants/State:** multiple local view/filter states (not fully enumerated — 1331-line file).
- **Uses:** ui-kit primitives, ui-kit chart component.

### ProductManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductManagementPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Product management overview dashboard showing performance metrics (e.g. totalProducts) with charts/cards.
- **Props:** `none`
- **Variants/State:** multiple local metric/filter states (1135-line file).
- **Uses:** ui-kit primitives, ui-kit chart component.

### ProductMetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductMetricsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Product - Metrics" analytics page with charts summarizing product KPIs.
- **Props:** `none`
- **Variants/State:** local chart/time-range state.
- **Uses:** ui-kit primitives, ui-kit chart component, Layout (sandbox_components).

### ProductOrdersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductOrdersPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Product Orders" page listing mock orders in a paginated data table.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, DataTableWithPagination (workspace-ui), Layout (sandbox_components).

### ProductOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductOverviewPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Engineering Performance" overview dashboard (product-team engineering metrics) with charts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, ui-kit chart component, Layout (sandbox_components).

### ProductPricingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductPricingPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Pricing Management" page: paginated table of mock product pricing data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, DataTableWithPagination (workspace-ui), Layout (sandbox_components).

### ProductReviewsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductReviewsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Product Reviews" page: paginated table of mock customer reviews.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, DataTableWithPagination (workspace-ui), Layout (sandbox_components).

### ProductSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductSchemaPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Product - Schema" documentation-style page describing the product data schema/entities.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### ProductSuppliersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductSuppliersPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Suppliers" page: paginated table of mock supplier records.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, DataTableWithPagination (workspace-ui), Layout (sandbox_components).

### ProductSystemDataMap
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductSystemDataMap.tsx`
- **Kind:** react (page-level)
- **Purpose:** Data-map/entity-relationship visualization page listing product data categories and counts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### ReviewManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ReviewManagementPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Larger "Review Management" dashboard (1017 lines) with charts and review-moderation workflow UI.
- **Props:** `none`
- **Variants/State:** multiple local filter/moderation states.
- **Uses:** ui-kit primitives, ui-kit chart component.

#### product/records/

### FactoryInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/records/FactoryInformationPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Record-detail page for a factory entity showing metrics like active POs, likely a directory/detail view of mock factory records.
- **Props:** `none`
- **Variants/State:** large file (1259 lines) with multiple local detail/filter states.
- **Uses:** ui-kit primitives.

### ProductCatalogInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/records/ProductCatalogInformationPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Record-detail page for the product catalog entity (totalProducts metric etc.).
- **Props:** `none`
- **Variants/State:** large file (935 lines) with local detail/filter states.
- **Uses:** ui-kit primitives.

### ProductSKUInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/records/ProductSKUInformationPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Record-detail page for SKU entities showing retail price and related SKU metadata.
- **Props:** `none`
- **Variants/State:** large file (1216 lines) with local detail/filter states.
- **Uses:** ui-kit primitives.

### RetailLocationInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/records/RetailLocationInformationPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Record-detail page for retail location entities (monthly sales metric etc.).
- **Props:** `none`
- **Variants/State:** large file (996 lines) with local detail/filter states.
- **Uses:** ui-kit primitives.

### ShipmentInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/records/ShipmentInformationPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Record-detail page for shipment entities (total value metric etc.).
- **Props:** `none`
- **Variants/State:** large file (829 lines) with local detail/filter states.
- **Uses:** ui-kit primitives.

### WarehouseInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/records/WarehouseInformationPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Record-detail page for warehouse entities (inventory value metric etc.).
- **Props:** `none`
- **Variants/State:** large file (1070 lines) with local detail/filter states.
- **Uses:** ui-kit primitives.

#### project/ & projectmanager/

### ProjectManagerDataMap (project/)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/project/ProjectManagerDataMap.tsx`
- **Kind:** react (page-level)
- **Purpose:** Data-map/entity-relationship visualization page for project-manager data categories.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### LibraryPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/LibraryPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** File/asset library page for the project manager sandbox (shows storage usage, e.g. "45.2 GB"), large file (947 lines) with browse/manage UI.
- **Props:** `none`
- **Variants/State:** local storage/browse state.
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### ObjectLibraryPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ObjectLibraryPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Very large (1957-line) object/asset library page with stat cards and browsing UI for the project manager sandbox.
- **Props:** `none`
- **Variants/State:** multiple local view/filter states.
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### ProjectManagerDataMap (projectmanager/)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerDataMap.tsx`
- **Kind:** react (page-level)
- **Purpose:** Data-map/entity-relationship visualization page listing project-manager data categories and counts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### ProjectManagerMetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerMetricsPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Project Manager - Metrics" analytics page with charts summarizing project KPIs.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, ui-kit chart component, Layout (sandbox_components).

### ProjectManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Main project-manager dashboard page composed from the shared `@wa-aas/workspace-ui/pm` widget set.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, workspace-ui/pm, Layout (sandbox_components).

### ProjectManagerSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerSchemaPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Project Manager - Schema" documentation-style page describing the project manager data schema/entities.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### Projects
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/Projects.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Projects" listing page (project cards/grid) in the project manager sandbox.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** — (no ui-kit/sandbox aliased imports detected in header scan).

### SchedulePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/SchedulePage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Large (1265-line) scheduling/calendar page integrating cron tasks, events, projects, tasks, and time logs with modal editors and toast notifications.
- **Props:** `none`
- **Variants/State:** multiple modal-open states (event/project/task/time-log), calendar view state.
- **Uses:** ui-kit primitives, workspace-ui CronTaskManager/EventModal/ProjectModal/TaskModal/TimeLogModal/UserAvatar, sandbox-toast, Layout (sandbox_components).

### TaskLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/TaskLogPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Task activity/time log page (463 lines) listing logged task entries with user avatars.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, workspace-ui UserAvatar, Layout (sandbox_components).

### TasksPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/projectmanager/TasksPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Very large (6426-line) full task-management page: board/list views, epics, task detail modals, charts, and toast notifications.
- **Props:** `none`
- **Variants/State:** extensive local state for views/filters/modals (epic modal, task modal); not individually enumerated given file size.
- **Uses:** ui-kit primitives, ui-kit chart component, workspace-ui EpicModal/TaskModal/UserAvatar, sandbox-toast, Layout (sandbox_components).

#### research/

### ResearchOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/research/ResearchOverviewPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Research Overview" dashboard (642 lines) with charts summarizing research activity/metrics.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, ui-kit chart component.

#### sales/

### ColdOutreachPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/ColdOutreachPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Cold-outreach campaign page (850 lines) showing campaigns and open-rate metrics.
- **Props:** `none`
- **Variants/State:** local campaign-list/detail state.
- **Uses:** ui-kit primitives.

### CompanyResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/CompanyResearchPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Company research page (1172 lines) for sales prospecting, showing company-level research data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### CompetitiveResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/CompetitiveResearchPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Competitive research page (666 lines) for sales, comparing competitor data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### ContactResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/ContactResearchPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Contact research page (527 lines) for sales prospecting, showing contact-level research data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### ConversationMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/ConversationMatrixPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Sales conversation matrix page (1263 lines) showing active conversations count and conversation-tracking grid.
- **Props:** `none`
- **Variants/State:** local active-conversations state and matrix filters.
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### CustomerResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/CustomerResearchPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Customer research page (653 lines) for sales, showing customer-level research data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### DataPipelinePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/DataPipelinePage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Large (1632-line) sales data-pipeline page, likely visualizing a lead/deal pipeline with stages and stats.
- **Props:** `none`
- **Variants/State:** multiple local pipeline-stage/filter states.
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### DealMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/DealMatrixPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** Deal matrix page (909 lines) showing total deal value (e.g. "$X.XXM") and a deal-tracking grid.
- **Props:** `none`
- **Variants/State:** local totalValue aggregation, matrix filters.
- **Uses:** ui-kit primitives, Layout (sandbox_components).

### FarmPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/FarmPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Farm" (account-farming/nurture campaigns) page (802 lines) showing campaign engagement rates.
- **Props:** `none`
- **Variants/State:** local campaign-list state.
- **Uses:** ui-kit primitives.

### HuntPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/HuntPage.tsx`
- **Kind:** react (page-level)
- **Purpose:** "Hunt" (prospecting/qualification) page (774 lines) showing campaign qualification rates.
- **Props:** `none`
- **Variants/State:** local campaign-list state.
- **Uses:** ui-kit primitives.

<!-- bucket 0021 -->

All files below live under `apps/app-shell-app/src/sandbox/src/pages/` (Vite sandbox prototype pages, not the real app-shell routes).

#### sales/

### ManagementOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/ManagementOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Sales management overview dashboard with tabs, KPI cards, and charts summarizing team/pipeline performance.
- **Props:** `none`
- **Variants/State:** local `useState` tab state; `Tabs` variants.
- **Uses:** ui-kit Card/Badge/Button/Progress/Tabs, recharts (Bar/Pie/Area), lucide-react icons, react-router `Link`/`useNavigate`.

### MapPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/MapPage.tsx`
- **Kind:** page-level
- **Purpose:** Sales deal/territory map view with mock location data, filters, and search.
- **Props:** `none`
- **Variants/State:** filter/search state, tab state (`useState`/`useEffect`/`useRef`).
- **Uses:** ui-kit Card/Badge/Button/Tabs/Input/Select, lucide-react icons.

### MarketResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/MarketResearchPage.tsx`
- **Kind:** page-level
- **Purpose:** Market research form/dashboard (notes, tabs, file upload UI) inside sandbox Layout.
- **Props:** `none`
- **Variants/State:** local tab/form state.
- **Uses:** `@sandbox/sandbox_components/Layout`, ui-kit Card/Badge/Button/Input/Label/Textarea/Tabs/Separator, lucide-react icons.

### MeetingMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/MeetingMatrixPage.tsx`
- **Kind:** page-level
- **Purpose:** Grid/matrix view of scheduled meetings with `MeetingData` records, filters and tabs.
- **Props:** `none`
- **Variants/State:** `MeetingData` interface; search/filter state.
- **Uses:** Layout, `toSandboxRouteHref`, ui-kit Card/Badge/Button/Input/Tabs/ScrollArea, lucide-react icons.

### PropertyResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/PropertyResearchPage.tsx`
- **Kind:** page-level
- **Purpose:** Real-estate/property research form and detail dashboard with tabs.
- **Props:** `none`
- **Variants/State:** form/tab state.
- **Uses:** Layout, ui-kit Card/Badge/Button/Input/Label/Textarea/Tabs/Separator, lucide-react icons.

### RegionResearchPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/RegionResearchPage.tsx`
- **Kind:** page-level
- **Purpose:** Regional market/demographic research page with tabs and data cards.
- **Props:** `none`
- **Variants/State:** form/tab state.
- **Uses:** Layout, ui-kit Card/Badge/Button/Input/Label/Textarea/Tabs/Separator, lucide-react icons.

### ResearchOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/ResearchOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Overview dashboard aggregating research activity (property/region/market) with charts.
- **Props:** `none`
- **Variants/State:** tab state.
- **Uses:** Layout, ui-kit Card/Badge/Button/Progress/Tabs, recharts, lucide-react icons, react-router `Link`/`useNavigate`.

### RouteMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/RouteMatrixPage.tsx`
- **Kind:** page-level
- **Purpose:** Matrix/grid of sales routes/territories (`RouteData`) with search and filters.
- **Props:** `none`
- **Variants/State:** `RouteData` interface; filter/search state.
- **Uses:** Layout, `toSandboxRouteHref`, ui-kit Card/Badge/Button/Input/Tabs/ScrollArea, lucide-react icons.

### SalesManagementOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/SalesManagementOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Manager-facing sales team overview with tabs for accountability/coaching KPIs.
- **Props:** `none`
- **Variants/State:** `selectedTab` state.
- **Uses:** Layout, ui-kit Card/Badge/Button/Tabs/ScrollArea/Separator/Progress, lucide-react icons.

### SalesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/SalesPage.tsx`
- **Kind:** page-level
- **Purpose:** Thin wrapper that renders the shared `Sales` workspace-ui component inside the sandbox Layout.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@sandbox/sandbox_components/Layout`, `@wa-aas/workspace-ui/Sales`.

### SalesPipelinePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/SalesPipelinePage.tsx`
- **Kind:** page-level
- **Purpose:** Kanban/list pipeline view of deals with stage columns, search/filter, and stats.
- **Props:** `none` (default export function)
- **Variants/State:** extensive local state (filters, sort, view mode).
- **Uses:** ui-kit Card/Button/Input/Badge/Tabs/Progress/Avatar/ScrollArea, lucide-react icons.

### SalesResourcesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/SalesResourcesPage.tsx`
- **Kind:** page-level
- **Purpose:** Resource/scheduling hub listing calendar slots, docs, and shareable links for sales reps.
- **Props:** `none`
- **Variants/State:** `selectedDate` state; mock `calendarSlots` data.
- **Uses:** Layout, ui-kit Card/Tabs/Badge/Button/Calendar, lucide-react icons.

### TagMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/TagMatrixPage.tsx`
- **Kind:** page-level
- **Purpose:** Matrix of CRM tags (`TagData`) with usage/revenue stats and filters.
- **Props:** `none`
- **Variants/State:** `TagData` interface; search/filter state.
- **Uses:** Layout, ui-kit Card/Badge/Button/Input/Tabs/ScrollArea, lucide-react icons.

### TeamAccountabilityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/TeamAccountabilityPage.tsx`
- **Kind:** page-level
- **Purpose:** Team accountability tracker (daily activity checklist/streaks) with tabs and progress bars.
- **Props:** `none`
- **Variants/State:** tab/checklist state.
- **Uses:** Layout, ui-kit Card/Badge/Button/Tabs/ScrollArea/Progress/Separator, lucide-react icons.

### TeamMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/TeamMatrixPage.tsx`
- **Kind:** page-level
- **Purpose:** Grid of team members (`TeamMemberData`) with performance stats, search/filter.
- **Props:** `none`
- **Variants/State:** `TeamMemberData` interface; filter state.
- **Uses:** Layout, `toSandboxRouteHref`, ui-kit Card/Badge/Button/Input/Tabs/ScrollArea, lucide-react icons.

#### sales/display-pages/

### ContactsPage (re-export)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/display-pages/ContactsPage.tsx`
- **Kind:** util-with-jsx
- **Purpose:** One-line barrel re-exporting `ContactsPage` from `../../crm/records/ContactsPage` as the default export.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../../crm/records/ContactsPage`.

### SocialPostsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/display-pages/SocialPostsPage.tsx`
- **Kind:** page-level
- **Purpose:** CRUD UI for social media posts backed by Airtable (list, create/edit dialog, calendar scheduling, analytics chart).
- **Props:** `none`
- **Variants/State:** posts/loading/dialog/editing state; platform icon/color maps for Facebook/Instagram/Twitter/LinkedIn/TikTok.
- **Uses:** Layout, `lib/airtable` CRUD helpers, ui-kit Button/Card/Input/Textarea/Select/Label/Dialog/Badge/Tabs/Calendar/Popover, recharts LineChart, `sandbox-toast`.

### SourcesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/sales/display-pages/SourcesPage.tsx`
- **Kind:** page-level
- **Purpose:** Lead-source management table/grid (CRM sources) with filters, search, and animated rows.
- **Props:** `none` (default export function)
- **Variants/State:** search/filter/pagination state.
- **Uses:** ui-kit Card/Button/Badge/Input/Select/Table, `motion/react` (`useReducedMotion`), lucide-react icons.

#### settings/

### Browse
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/Browse.tsx`
- **Kind:** page-level
- **Purpose:** Onboarding/discovery feed of tasks/announcements/tips (`Task` items) with completion tracking.
- **Props:** `none` (default export function)
- **Variants/State:** `Task` interface with category union; completion state; haptics on interaction.
- **Uses:** ui-kit Card/Badge/Button/Progress/ScrollArea/Separator, `useHaptics` hook, lucide-react icons.

### IntegrationsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/IntegrationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Catalog of third-party integrations (`Integration`) with connect/status badges and category tabs.
- **Props:** `none` (default export function)
- **Variants/State:** `IntegrationStatus` union (connected/available/coming-soon); category filter.
- **Uses:** ui-kit Card/Button/Input/Badge/Tabs, lucide-react icons.

### PermissionsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/PermissionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Zanzibar-style permissions/roles admin UI — table of tuples, create/edit dialogs, namespace definitions.
- **Props:** `none` (default export function)
- **Variants/State:** loaded tuples/roles state.
- **Uses:** ui-kit Card/Button/Input/Badge/Tabs/Label/Select/Dialog/Table, `lib/zanzibar` (`getZanzibarService`, `AuthTuple`, `NAMESPACE_DEFINITIONS`), `sandbox-toast`, lucide-react icons.

### SettingsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/SettingsPage.tsx`
- **Kind:** page-level
- **Purpose:** Large tabbed account/workspace settings page (profile, notifications, billing, theme, team) — 5500+ lines.
- **Props:** `none` (memoized default export)
- **Variants/State:** many tab sections; theme via `useTheme` context.
- **Uses:** Layout, ui-kit Card/Label/Input/Button/Switch/Separator/Tabs/Badge/Select/Textarea/Sheet, `useIsMobile`, `TeamMemberDialog`, `ChatPreferenceControls` (workspace-ui), `toSandboxRouteHref`, `ThemeContext`, lucide-react icons.

### ViewOptionsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/ViewOptionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Emergency cache-busting stub that logs an error and force-redirects stale browsers to `/view-settings`.
- **Props:** `none` (default export function)
- **Variants/State:** none beyond redirect `useEffect`.
- **Uses:** `APP_BASE_PATH` from `app/runtime-env`.

### ViewOptionsPageNew
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/ViewOptionsPageNew.tsx`
- **Kind:** page-level
- **Purpose:** Rebuilt "view options" settings page (toggle feature visibility across app areas) with cards and icons.
- **Props:** `none` (default export function)
- **Variants/State:** toggle state per feature/category via `useState`/`useMemo`.
- **Uses:** ui-kit Card/Button/Switch/Label/Badge, react-router `useNavigate`, lucide-react icons.

### ViewOptionsRedirect
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/settings/ViewOptionsRedirect.tsx`
- **Kind:** page-level
- **Purpose:** Emergency cache-bust warning screen instructing users to hard-refresh, with a redirect button.
- **Props:** `none` (default export function)
- **Variants/State:** —
- **Uses:** react-router `useNavigate`, ui-kit Button, lucide-react (`Settings`, `RefreshCw`).

#### stats/

### LocationsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/stats/LocationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Stats dashboard breaking down activity/leads by physical location with charts and tabs.
- **Props:** `none`
- **Variants/State:** tab state.
- **Uses:** ui-kit Card/Badge/Button/Progress/Tabs, recharts (BarChart etc.), lucide-react icons, react-router `Link`/`useNavigate`.

### StatsOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/stats/StatsOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Top-level stats/analytics overview dashboard (messages, contacts, deals) with charts and tabs.
- **Props:** `none`
- **Variants/State:** tab state.
- **Uses:** ui-kit Card/Badge/Button/Progress/Tabs, recharts (Bar/Pie/Line), lucide-react icons, react-router `Link`/`useNavigate`.

#### store/

### CartPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/store/CartPage.tsx`
- **Kind:** page-level
- **Purpose:** Shopping cart page with line items, promo code, subtotal/shipping/tax summary.
- **Props:** `none` (default export function)
- **Variants/State:** `cartItems`/`promoCode`/`discount` state; listens for `cartUpdated` window event.
- **Uses:** ui-kit Button/Card/Input/Badge, `workspace-ui` `CartItem`/`StoreHeader`/`Footer`, `lib/store-data` helpers, lucide-react icons.

### CheckoutPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/store/CheckoutPage.tsx`
- **Kind:** page-level
- **Purpose:** Storefront checkout form (shipping/billing/card fields) that creates an order and clears the cart.
- **Props:** `none` (default export function)
- **Variants/State:** `formData` object state, `isProcessing` flag.
- **Uses:** ui-kit Input/Button/Card/Label/Badge/Tabs, `workspace-ui` `StoreHeader`/`Footer`, `lib/store-data`, `sandbox-toast`, lucide-react icons.

### CollectionPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/store/CollectionPage.tsx`
- **Kind:** page-level
- **Purpose:** Product collection/browse page with search, category filter, sort, and grid/list view toggle.
- **Props:** `none` (default export function)
- **Variants/State:** `viewMode` (grid|list), `sortBy`, `selectedCategory`, `searchQuery`.
- **Uses:** ui-kit Input/Button/Badge/Card, `workspace-ui` `ProductCard`/`StoreHeader`/`Footer`, `lib/store-data`, lucide-react icons.

### OrderConfirmationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/store/OrderConfirmationPage.tsx`
- **Kind:** page-level
- **Purpose:** Post-purchase confirmation page showing order summary, shipping/tracking steps, copy-to-clipboard fields.
- **Props:** `none` (default export function)
- **Variants/State:** `order`, `selectedStep`, `copiedField` state.
- **Uses:** ui-kit Button/Badge/Card, `workspace-ui` `StoreHeader`/`Footer`, `lib/store-data`, lucide-react icons.

### ProductPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/store/ProductPage.tsx`
- **Kind:** page-level
- **Purpose:** Product detail page (images, quantity selector, add-to-cart, related products) with not-found fallback.
- **Props:** `none` (default export function, reads `id` via `useParams`)
- **Variants/State:** `quantity`, `selectedImage`, `isFavorite` state.
- **Uses:** ui-kit Button/Badge/Card/Input/Tabs, `workspace-ui` `StoreHeader`/`Footer`/`ProductCard`, `lib/store-data`, `sandbox-toast`, lucide-react icons.

#### team/

### DealsPageTeam
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/team/DealsPageTeam.tsx`
- **Kind:** page-level
- **Purpose:** Team-scoped deals table with create/edit dialog, filters, and pie/bar/line charts (`Deal` records).
- **Props:** `none` (default export function)
- **Variants/State:** `Deal` interface; table filter/sort state.
- **Uses:** Layout, ui-kit Card/Button/Input/Select/Badge/Table/DropdownMenu/Dialog/Label/Textarea, recharts, `sandbox-toast`, lucide-react icons.

### ManagersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/team/ManagersPage.tsx`
- **Kind:** page-level
- **Purpose:** Roster/table of sales managers (`Manager`) with performance radar/pie/bar charts and CRUD dialogs.
- **Props:** `none` (default export function)
- **Variants/State:** `Manager` interface; filter/sort state.
- **Uses:** Layout, ui-kit Card/Button/Input/Select/Badge/Table/DropdownMenu/Dialog/Label/Textarea, recharts (incl. RadarChart), `sandbox-toast`, lucide-react icons.

### SalesPeoplePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/team/SalesPeoplePage.tsx`
- **Kind:** page-level
- **Purpose:** Roster/table of salespeople (`Salesperson`) with performance charts and CRUD dialogs.
- **Props:** `none` (default export function)
- **Variants/State:** `Salesperson` interface; filter/sort state.
- **Uses:** Layout, ui-kit Card/Button/Input/Select/Badge/Table/DropdownMenu/Dialog/Label/Textarea, recharts, `sandbox-toast`, lucide-react icons.

#### tech/

### APIDocsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/APIDocsPage.tsx`
- **Kind:** page-level
- **Purpose:** Internal API reference/docs browser listing endpoints (`APIEndpoint`) with search and copy-to-clipboard code samples.
- **Props:** `none`
- **Variants/State:** `useEndpointCatalog()` local hook builds endpoint list; search state.
- **Uses:** Layout, ui-kit Card/Tabs/Badge/Button/Input/Separator/Alert/ScrollArea, lucide-react icons.

### AirtableIntegrationManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/AirtableIntegrationManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** Manager view for configured Airtable table mappings — stats, list, config modal launcher.
- **Props:** `none` (default export function, named `AirtableIntegrationPage` internally)
- **Variants/State:** `configModalOpen`, `isConfigured`, `mappings`, `stats` state.
- **Uses:** Layout, `toSandboxRouteHref`, ui-kit Card/Button/Badge/Alert, `AirtableConfigModal` (workspace-ui), `lib/airtableIntegration`, `sandbox-toast`.

### AirtableIntegrationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/AirtableIntegrationPage.tsx`
- **Kind:** page-level
- **Purpose:** Simpler Airtable connect/test-connection page with a config modal trigger.
- **Props:** `none` (default export function)
- **Variants/State:** `showConfig`, `isConnected` state.
- **Uses:** Layout, ui-kit Card/Button/Badge, `AirtableConfigModal` (workspace-ui), `sandbox-toast`.

### AppSpeedPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/AppSpeedPage.tsx`
- **Kind:** page-level
- **Purpose:** App performance dashboard (load times, bundle size, network) with tabs, gauges, and alerts.
- **Props:** `none` (default export function)
- **Variants/State:** tab state; simulated metrics via `useEffect`.
- **Uses:** ui-kit Card/Tabs/Badge/Button/Progress/Separator/Alert/ScrollArea, lucide-react icons.

### AutomationRulesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/AutomationRulesPage.tsx`
- **Kind:** page-level
- **Purpose:** Automation-rule builder/list (`AutomationRule`) for entities like creative/asset/project with trigger/metric types.
- **Props:** `none` (default export `AutomationRulesPage`)
- **Variants/State:** `EntityType`, `TriggerType`, `MetricType` unions; rule list/search/filter state.
- **Uses:** Layout, ui-kit Card/Button/Input/Badge, lucide-react icons.

<!-- bucket 0022 -->

All files in this bucket live under `apps/app-shell-app/src/sandbox/src/pages/` (sandbox prototype pages, not the real app). Most are page-level React components rendering mock admin/dashboard tools inside the sandbox `Layout` shell.

#### tech/ (top-level tools)

### CICDPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/CICDPage.tsx`
- **Kind:** page-level
- **Purpose:** Mock CI/CD pipeline management dashboard — pipelines list, run history, build status, deployment controls.
- **Props:** `none`
- **Variants/State:** Heavy local state (search/filter, dialogs, selected pipeline); tabbed views.
- **Uses:** Card, Button, Input, Badge, Tabs, Progress, Avatar, DropdownMenu, Select (all `@wa-aas/ui-kit/primitives`); many lucide icons.

### ContentSchemaExplorerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/ContentSchemaExplorerPage.tsx`
- **Kind:** page-level
- **Purpose:** Explorer/editor for content schema registry configs (`contentSchemaRegistryConfigs`) — browse schemas/objects/fields, save edits.
- **Props:** `none`
- **Variants/State:** search/filter state, selected schema/object; field table.
- **Uses:** Layout, Card, Checkbox, Select, Table, Textarea (`@wa-aas/ui-kit/primitives`), `@wa-aas/content-templates`.

### DNSHandlerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/DNSHandlerPage.tsx`
- **Kind:** page-level
- **Purpose:** Mock DNS provider/record management tool (godaddy/bluehost/cloudflare/etc.) — provider accounts, record types (A/CNAME/MX/...), sync/verify flows.
- **Props:** `none`
- **Variants/State:** provider accounts, record CRUD dialogs, tabs.
- **Uses:** Card, Dialog, Table, Alert, Switch, Tabs, Select (`@wa-aas/ui-kit/primitives`).

### DatabaseManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/DatabaseManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** RAID-style multi-backend database admin (local/xano/airtable) — health checks, mode selection, sync dialog.
- **Props:** `none`
- **Variants/State:** `backendHealth`, `selectedMode` (RAIDMode), `enabledBackends`, sync dialog state.
- **Uses:** Dialog, Select, Switch, Separator, ScrollArea (`@wa-aas/ui-kit/primitives`); `raid-backend-manager`, `xano-todo-service`, `airtable-todo-service`, sandbox toast.

### DatasetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/DatasetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Mock dataset browser (HuggingFace-style) — search, tabs, dataset detail dialog, mocked dataset catalog.
- **Props:** `none`
- **Variants/State:** search query, selected tab, selected dataset(s), details dialog.
- **Uses:** Card, Dialog, ScrollArea, Badge (`@wa-aas/ui-kit/primitives`); sandbox toast.

### EventsManager
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/EventsManager.tsx`
- **Kind:** page-level
- **Purpose:** Event/webhook management dashboard (gradient-styled header) for tracking system events.
- **Props:** `none`
- **Variants/State:** large local state block (~380 lines before render).
- **Uses:** ui-kit primitives, lucide icons.

### FeaturesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/FeaturesPage.tsx`
- **Kind:** page-level
- **Purpose:** Marketing-style features/landing showcase page (large hero heading) inside the sandbox tech section.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### HooksManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/HooksManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Management UI for build/CI "hooks" (named export, not default) — list/create/edit hooks.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### IDEPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/IDEPage.tsx`
- **Kind:** page-level
- **Purpose:** Mock in-browser code IDE/file tree with sample file contents (e.g. `Header.tsx`) for a code-editor demo.
- **Props:** `none`
- **Variants/State:** file tree/content mock data.
- **Uses:** ui-kit primitives.

### IntegrationManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/IntegrationManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** "Integration Manager" — manage third-party integrations (connect/configure/status).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### MasterSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/MasterSchemaPage.tsx`
- **Kind:** page-level
- **Purpose:** Named-export page displaying the "Master Schema" — an overview/aggregate schema view.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### ModalsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/ModalsPage.tsx`
- **Kind:** page-level
- **Purpose:** Demo/catalog page showcasing various modal/dialog patterns (gradient header).
- **Props:** `none`
- **Variants/State:** multiple modal open/close states.
- **Uses:** ui-kit primitives (Dialog family).

### ModelsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/ModelsPage.tsx`
- **Kind:** page-level
- **Purpose:** "AI Models" browser/catalog page (mock data of AI models).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### NodeManager
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/NodeManager.tsx`
- **Kind:** page-level
- **Purpose:** "Node Manager" — manage compute/worker nodes (mock infra admin UI).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### PageIndexPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/PageIndexPage.tsx`
- **Kind:** page-level
- **Purpose:** Very large (2300+ line) index/directory of all sandbox pages, likely with search/nav to each route.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### ResponsiveDemoPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/ResponsiveDemoPage.tsx`
- **Kind:** page-level
- **Purpose:** Demo page for responsive layout hooks (named export "Responsive Hooks Demo").
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### ServersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/ServersPage.tsx`
- **Kind:** page-level
- **Purpose:** "Servers" admin page — lists/manages backend servers; includes helper functions `backendBase()` and `formatGb()`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### TechDebtPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/TechDebtPage.tsx`
- **Kind:** page-level
- **Purpose:** "Tech Debt Management" dashboard (named export) tracking technical debt items.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### TechWorkspacePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/TechWorkspacePage.tsx`
- **Kind:** page-level
- **Purpose:** Landing/workspace hub page for the tech sandbox section.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### TokenManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/TokenManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Design/API token management admin page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

### UnlinkedPagesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/UnlinkedPagesPage.tsx`
- **Kind:** page-level
- **Purpose:** "Unlinked Pages Directory" — lists sandbox pages not linked from any nav, for QA/cleanup.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit primitives.

#### tech/objects/ (Agent object mock CRUD pages)

Each of these is a small, near-identical `memo()`-wrapped page: fetches mock rows via `getToolsLabSeedRecords('agents', <kind>)`, renders a search box and a `DataTableWithPagination` inside a `Layout` + `Card`.

### AgentAvailabilityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentAvailabilityPage.tsx`
- **Kind:** react
- **Purpose:** Table of agent real-time availability/queue status, filterable by agent name.
- **Props:** `none`
- **Variants/State:** `searchQuery` (useState), memoized filtered data.
- **Uses:** Card, Input, Badge, `DataTableWithPagination` (`@wa-aas/workspace-ui`), sandbox `Layout`, `getToolsLabSeedRecords`.

### AgentCommissionsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentCommissionsPage.tsx`
- **Kind:** react
- **Purpose:** Table of agent commission records (period, sales, commission $, paid status), filterable by agent name.
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Input, Badge, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

### AgentDirectoryPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentDirectoryPage.tsx`
- **Kind:** react
- **Purpose:** Agent directory table (id, name, email, department, status) with "Add Agent" button, searchable by name/email.
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Button, Input, Badge, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

### AgentPerformancePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentPerformancePage.tsx`
- **Kind:** react
- **Purpose:** Table of agent performance metrics (calls handled, avg handle time, satisfaction, quality score).
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Input, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

### AgentQualityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentQualityPage.tsx`
- **Kind:** react
- **Purpose:** Quality-assurance review table (review id, agent, call id, reviewer, score, date).
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Input, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

### AgentSchedulesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentSchedulesPage.tsx`
- **Kind:** react
- **Purpose:** Agent shift-schedule table (shift, start/end time, status) with "Add Schedule" button.
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Button, Input, Badge, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

### AgentTeamsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentTeamsPage.tsx`
- **Kind:** react
- **Purpose:** Team roster table (team id/name/lead/department/members/active) with "Add Team" button.
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Button, Input, Badge, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

### AgentTrainingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/AgentTrainingPage.tsx`
- **Kind:** react
- **Purpose:** Training-course completion table (agent, course, category, score, status), searchable by agent/course.
- **Props:** `none`
- **Variants/State:** `searchQuery`.
- **Uses:** Card, Input, Badge, `DataTableWithPagination`, `Layout`, `getToolsLabSeedRecords`.

#### tech/objects/agents/ (Agents entity hub)

### AgentsDataMap
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsDataMap.tsx`
- **Kind:** page-level
- **Purpose:** "Agents System Data Map" — visual/textual map of how the agent entities relate, with links to each sub-page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Card, Badge, Separator (`@wa-aas/ui-kit/primitives`), `react-router-dom` Link.

### AgentsFieldsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsFieldsPage.tsx`
- **Kind:** page-level
- **Purpose:** Tabbed hub linking to the 8 agent entity pages (directory/performance/teams/schedules/commissions/training/quality/availability), each tab showing a summary card with a "View Full Page" nav button.
- **Props:** `none`
- **Variants/State:** `activeTab`.
- **Uses:** Layout, Tabs, Card, Button, Badge (`@wa-aas/ui-kit/primitives`), `useNavigate`.

### AgentsMetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsMetricsPage.tsx`
- **Kind:** react
- **Purpose:** Agents analytics dashboard — KPI cards (total agents, avg performance, satisfaction, commissions) plus line/pie/bar charts (overview/performance/departments tabs) from mocked data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Card, Tabs, chart primitives (`BarChart`/`LineChart`/`PieChart`/`ResponsiveContainer` from `@wa-aas/ui-kit/apps/app-shell-app/shell_components/chart`), `Layout`.

### AgentsSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsSchemaPage.tsx`
- **Kind:** page-level
- **Purpose:** "Agents - Schema" page — view field schema/config per agent entity, with entity selector.
- **Props:** `none`
- **Variants/State:** `selectedEntity`.
- **Uses:** Layout, Card, Select, Progress, Badge, Button (`@wa-aas/ui-kit/primitives`), `useNavigate`.

#### templates/ (marketing/content template catalogs)

### AdTemplatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/AdTemplatesPage.tsx`
- **Kind:** react
- **Purpose:** Grid catalog of ad templates (Facebook/Instagram/Google/LinkedIn/Twitter/TikTok) with "Use Template"/preview/edit actions on mock data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Card, Button, Badge (`@wa-aas/ui-kit/primitives`).

### ContentTemplatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/ContentTemplatesPage.tsx`
- **Kind:** react
- **Purpose:** Grid catalog of content templates (blogs/emails/social) from `@wa-aas/content-posts`; "Use Template" switches app mode and navigates to the post manager with template params; preview modal.
- **Props:** `none`
- **Variants/State:** `selectedTemplate`, `showPreview`.
- **Uses:** Card, Button, Badge, `TemplatePreviewModal` (`@wa-aas/workspace-ui`), `useAppMode` context, `contentPostTemplates`.

### LanderTemplatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/LanderTemplatesPage.tsx`
- **Kind:** react
- **Purpose:** "Landing Page Templates" catalog with search + category/funnel/package filters, preview modal, "Use Template" flow.
- **Props:** `none`
- **Variants/State:** `selectedTemplate`, `showPreview`, `searchQuery`, `categoryFilter`, `funnelFilter`, `packageFilter`.
- **Uses:** Card, Button, Badge, Input, Select, `TemplatePreviewModal`, `useAppMode`.

### ListTemplatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/ListTemplatesPage.tsx`
- **Kind:** react
- **Purpose:** "Email List Templates" catalog with preview modal and "Use Template" action.
- **Props:** `none`
- **Variants/State:** `selectedTemplate`, `showPreview`.
- **Uses:** Card, Button, Badge, `TemplatePreviewModal`, `useAppMode`.

### ProductTemplatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/ProductTemplatesPage.tsx`
- **Kind:** react
- **Purpose:** "Product Templates" catalog with preview modal and "Use Template" action.
- **Props:** `none`
- **Variants/State:** `selectedTemplate`, `showPreview`.
- **Uses:** Card, Button, Badge, `TemplatePreviewModal`, `useAppMode`.

### SocialTemplatesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/SocialTemplatesPage.tsx`
- **Kind:** react
- **Purpose:** "Social Post Templates" catalog (from `@wa-aas/content-posts`) with search-less grid, preview modal, "Use Template" navigates to post manager.
- **Props:** `none`
- **Variants/State:** `selectedTemplate`, `showPreview`.
- **Uses:** Card, Button, Badge, `TemplatePreviewModal`, `useAppMode`, `socialPostTemplates`.

### TemplatesLibraryPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/templates/TemplatesLibraryPage.tsx`
- **Kind:** react
- **Purpose:** "Templates Library" — unified catalog across template types with search, type filter, and grid/list view toggle, tabbed by category.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `typeFilter`, `viewMode` (grid|list).
- **Uses:** Card, Button, Input, Badge, Select, Tabs (`@wa-aas/ui-kit/primitives`).

<!-- bucket 0023 -->

#### apps/app-shell-app/src/sandbox/src/pages/tools

### AIStudioPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/AIStudioPage.tsx`
- **Kind:** react
- **Purpose:** Sandbox micro-app for an "AI Studio" prompt/model playground — lets a user pick from a list of AI models (GPT-4, Claude, Gemini, DALL-E, etc.) and generate content from a prompt.
- **Props:** `{ noLayout?: boolean }`
- **Variants/State:** `prompt`, `selectedModel`, `generatedContent` local state; wraps content in `Layout` unless `noLayout`.
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `Tabs`, `Textarea`, `Input`, `Label`, `Select` (ui-kit primitives), lucide icons.

### AirtableCrmSyncPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/AirtableCrmSyncPage.tsx`
- **Kind:** react
- **Purpose:** Micro-app that reviews entity/field mapping between a legacy Airtable base and the CRM schema prior to a one-way sync.
- **Props:** `none` (page component, no props)
- **Variants/State:** static `manifest` (MicroAppManifest, stage "idea"); `entityMappings`/`FieldMapping` local data; uses `useMemo`/`useState`.
- **Uses:** `MicroAppPanel`, `MicroAppShell`, `MicroAppToolbar` (`_micro-app-kit`), `Badge`, react-router `Link`.

### AirtableIntakePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/AirtableIntakePage.tsx`
- **Kind:** react
- **Purpose:** Micro-app visualizing the Airtable intake pipeline (base → tables → metadata → agent artifacts) as staged status.
- **Props:** `none`
- **Variants/State:** `StageStatus` ('done'|'planned'); `IntakeRun`/`PipelineStage` local data; `useMemo`/`useState`.
- **Uses:** `_micro-app-kit` shell components, `Badge`, react-router `Link`.

### CameraPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/CameraPage.tsx`
- **Kind:** react
- **Purpose:** Large sandbox camera/recording tool page with capture controls, settings tabs, mobile adaptation, and gallery-style output.
- **Props:** likely `{ noLayout?: boolean }` (follows page convention); large file (1527 lines).
- **Variants/State:** uses `useState`/`useRef`/`useEffect`, `useIsMobile` hook for responsive variant.
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `Slider`, `Switch`, `Tabs`, `ScrollArea`, `Select`, many lucide icons (Camera, Video, Aperture, etc.).

### CharactersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/CharactersPage.tsx`
- **Kind:** react
- **Purpose:** Digital-human/avatar character picker tool for creating photorealistic characters for video/presentations.
- **Props:** `{ noLayout?: boolean }`
- **Variants/State:** `selectedModel` state; static `models` list (professional/casual/custom avatars).
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `Tabs`, `Input`, `Label`, `Select`, lucide icons (User, Users, Sparkles…).

### CreativeBuilderPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/CreativeBuilderPage.tsx`
- **Kind:** react
- **Purpose:** Node-based creative/visual pipeline builder (nodes + connections graph) for compositing media assets.
- **Props:** none evident from head (page-level component).
- **Variants/State:** `Node`/`Connection` graph state via `useState`/`useRef`/`useCallback`.
- **Uses:** `Card`, `Button`, `Input`, `Label`, `Select`, `Tabs`, many lucide icons (Layers, Palette, Blend, Move, Zoom…).

### CurrencyCommoditiesDeskPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/CurrencyCommoditiesDeskPage.tsx`
- **Kind:** react
- **Purpose:** Finance-operator micro-app tracking FX/crypto/commodity watchlist entries with triage status in one dashboard.
- **Props:** `none`
- **Variants/State:** `WatchlistType`/`TypeFilter`/`TriageStatus` unions; `manifest` (stage "prototype"); `useMemo`/`useState`.
- **Uses:** `_micro-app-kit` shell, `Badge`, `Input`, `Label`, `Tabs`, `Textarea`, lucide icons.

### DevPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/DevPage.tsx`
- **Kind:** react
- **Purpose:** Developer-tool sandbox page embedding a chat composer/timeline (AI-assisted dev chat) alongside code/settings panels.
- **Props:** page-level, no explicit props shown in head.
- **Variants/State:** uses `useChatComposer`/`useChatPreferences` local hooks; `useState`.
- **Uses:** `MessageComposer`, `MessageTimeline`, `ThreadHeader` (`@wa-aas/workspace-ui/chat`), `Button`, `Card`, `Input`, `Badge`, `ScrollArea`, `Tabs`, `Select`, `Sheet`, `Label`, `Separator`.

### DirectMailPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/DirectMailPage.tsx`
- **Kind:** react
- **Purpose:** Direct-mail campaign management tool — create/track mail pieces, recipients, spend, and delivery status.
- **Props:** page-level, `noLayout` convention likely.
- **Variants/State:** `useState`; heavy use of Dialog/Progress for campaign workflow.
- **Uses:** `Layout`, `Card` family, `Button`, `Badge`, `Input`, `Label`, `Textarea`, `Tabs`, `Select`, `Dialog`, `Progress`, `Separator`, `Switch`, `ScrollArea`, lucide icons (Mail, Package, Truck, Printer…).

### EventManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/EventManagementPage.tsx`
- **Kind:** react
- **Purpose:** Micro-app describing/launching the standalone local Event Management tool (tasks/vendors/venues/budgets/attendees) via a serve command.
- **Props:** `none`
- **Variants/State:** `manifest` (stage "pilot"); `eventTables` local data; `useState`.
- **Uses:** `_micro-app-kit` shell, `Badge`, lucide icons (Database, Server, Terminal…).

### HiringSignalMonitorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/HiringSignalMonitorPage.tsx`
- **Kind:** react
- **Purpose:** Monitoring dashboard for company hiring signals (job postings, alerts) to surface prospecting opportunities.
- **Props:** page-level.
- **Variants/State:** `useMemo`/`useState`; uses `toPublicAssetPath` for sandbox asset resolution.
- **Uses:** `Badge`, `Button`, `Card`, `Input`, `Label`, `Progress`, `Select`, `Tabs`, many lucide icons (Radar, ShieldCheck, Bell…).

### LeadScoring
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/LeadScoring.tsx`
- **Kind:** react
- **Purpose:** Lead-scoring rules engine tool — define scoring rules (demographic/behavioral/engagement/firmographic) and view scored leads.
- **Props:** page-level, default export.
- **Variants/State:** `ScoringRule`/`Lead` interfaces; `useState`.
- **Uses:** `Card` family, `Button`, `Badge`, `Progress`, `Input`, `Label`, `Textarea`, `Switch`, `Select`, `Dialog`, lucide icons.

### MacroRecorderPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/MacroRecorderPage.tsx`
- **Kind:** react
- **Purpose:** UI-automation macro recorder tool — record/play/edit mouse+keyboard macros.
- **Props:** page-level.
- **Variants/State:** `useState`; record/play/pause/stop controls.
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `Input`, `Label`, `Textarea`, `Tabs`, `Select`, `Dialog`, `Progress`, `Switch`, `ScrollArea`, `Separator`, `Slider`, lucide icons (Bot, MousePointer, Keyboard, Repeat…).

### MetaHumanStudioPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/MetaHumanStudioPage.tsx`
- **Kind:** react
- **Purpose:** Near-duplicate of CharactersPage — avatar customization studio ("Characters" heading), likely an earlier/alt naming for the same feature.
- **Props:** `{ noLayout?: boolean }`
- **Variants/State:** `selectedModel` state; same `models` list as CharactersPage.
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `Tabs`, `Input`, `Label`, `Select`, lucide icons.

### MicroAppTemplatePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/MicroAppTemplatePage.tsx`
- **Kind:** react | util-with-jsx
- **Purpose:** Meta-tool that scaffolds a new micro-app: generates PascalCase/kebab-case/route names from user input and previews the resulting code.
- **Props:** page-level; uses `useSearchParams`.
- **Variants/State:** `useEffect`/`useMemo`/`useState`; helper functions `toPascalCase`, `toKebabCase`, `toRoutePath`.
- **Uses:** `Button`, `Badge`, `Card`, `Input`, `Tabs`, lucide icons (LayoutTemplate, Wrench, Code2…).

### PrototypeLibraryPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/PrototypeLibraryPage.tsx`
- **Kind:** react
- **Purpose:** Browsable index of archived Figma/community prototype buckets, with search/filter to find promotion candidates.
- **Props:** `none`
- **Variants/State:** `KindFilter` ('all'|'prototype'|'app'); `manifest` (stage "prototype"); `useMemo`/`useState`; `matchesQuery` filter helper.
- **Uses:** `_micro-app-kit` shell, `Badge`, `Input`, `Label`, `Select`, `Tabs`, local `prototype-library-index` data.

### ResponsiveQaLabPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/ResponsiveQaLabPage.tsx`
- **Kind:** react
- **Purpose:** QA checklist tool for tracking responsive-breakpoint checks across devices/orientations.
- **Props:** `none`
- **Variants/State:** `CheckStatus` ('draft'|'next'|'ready'), `Orientation`; `manifest` (stage "prototype"); `useMemo`/`useState`.
- **Uses:** `_micro-app-kit` shell, `Badge`, `Input`, `Label`, lucide icons (Monitor, Smartphone, Tablet…).

### ScreenRecordingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/ScreenRecordingPage.tsx`
- **Kind:** react
- **Purpose:** Screen/webcam recording tool with device selection, mic/camera toggles, and recording controls.
- **Props:** page-level.
- **Variants/State:** `useState`/`useRef`/`useCallback`.
- **Uses:** `Layout`, `Card` family, `Button`, `Badge`, `Progress`, `Separator`, `Switch`, `Label`, `Tabs`, `Select`, `Alert`, lucide icons (Mic, Chrome, Share2…).

### ShortKeyPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/ShortKeyPage.tsx`
- **Kind:** react
- **Purpose:** Keyboard-shortcut manager/recorder tool — define, edit, and test custom hotkeys.
- **Props:** page-level.
- **Variants/State:** `useState`/`useCallback`/`useEffect`/`useRef`.
- **Uses:** `Layout`, `Card` family, `Button`, `Badge`, `Switch`, `Label`, `Input`, `Textarea`, `Tabs`, `Select`, `Dialog`, `Alert`, `ScrollArea`, lucide icons (Keyboard, Command, Workflow…).

### SocialAccountsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/SocialAccountsPage.tsx`
- **Kind:** react
- **Purpose:** Social-media account manager tool — connect/monitor accounts across platforms (Facebook, Instagram, Twitter, LinkedIn, YouTube).
- **Props:** page-level.
- **Variants/State:** `useState`.
- **Uses:** `Layout`, `Card` family, `Button`, `Badge`, `Input`, `Label`, `Textarea`, `Tabs`, `Select`, `Dialog`, `Progress`, `Switch`, `ScrollArea`, `Separator`, lucide icons (Chrome, Shield, Network, Lock…).

### TokenEyesYouPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/TokenEyesYouPage.tsx`
- **Kind:** react
- **Purpose:** Accessibility/design-token audit viewer — shows WCAG findings from the latest report against a target route/project size.
- **Props:** `none` evident.
- **Variants/State:** `ProjectSize` union; `useEffect`/`useMemo`/`useState`.
- **Uses:** `_micro-app-kit` shell, `Badge`, `Input`, `Label`, `Progress`, `Tabs`, `toAppHref`, `wcag-latest-report-summary` types/data.

### Tools
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/Tools.tsx`
- **Kind:** react
- **Purpose:** Top-level tools catalog/index page — lists and filters migration groups of sandbox tools with search and collapsible sections.
- **Props:** page-level (route component).
- **Variants/State:** `MigrationMode`/`MigrationFilterMode`; `useDeferredValue`/`useEffect`/`useMemo`/`useState`; `useHaptics`, `useLocalStorage` hooks.
- **Uses:** `ToolsCatalogLoader` (`@wa-aas/workspace-ui`), `Badge`, `Collapsible`, `Input`, `sandbox-route-catalog` data, lucide icons.

### TriggerLinks
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/TriggerLinks.tsx`
- **Kind:** react
- **Purpose:** Short-link / trigger-link manager — create trackable short URLs that fire triggers, with click analytics.
- **Props:** `none` (default export function component)
- **Variants/State:** `links` state (`TriggerLink[]`, status active/paused/expired).
- **Uses:** `Card` family, `Button`, `Badge`, `Input`, `Label`, `Checkbox`, `Select`, `Dialog`, sandbox `toast`, lucide icons (Link2, BarChart3…).

### UbuntuServerAccessPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/UbuntuServerAccessPage.tsx`
- **Kind:** react
- **Purpose:** Server-fleet dashboard tool showing Ubuntu server nodes (region, IP, status, uptime) with remote-access actions.
- **Props:** page-level.
- **Variants/State:** `ServerNode` type ('Live'|'Busy'|'Standby'); `useMemo`/`useState`.
- **Uses:** `Layout`, `Alert`, `Badge`, `Button`, `Card` family, `Input`, `Progress`, `ScrollArea`, `Separator`, `Tabs`, sandbox `toast`, lucide icons (Server, Cloud, Cpu, Wifi…).

### UtilitiesStatusDemoPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/UtilitiesStatusDemoPage.tsx`
- **Kind:** react
- **Purpose:** Demo page listing utility tools with status/priority dropdowns to showcase the shared status/priority UI components.
- **Props:** `{ noLayout?: boolean }`
- **Variants/State:** `tools` state (`UtilityTool[]`) driving `StatusDropdown`/`PriorityDropdown`.
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `StatusDropdown`, `PriorityDropdown` (`@wa-aas/workspace-ui`), lucide icons.

### VideoEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/VideoEditorPage.tsx`
- **Kind:** react
- **Purpose:** Video editing tool with timeline, trim/scissors controls, effects, and export options.
- **Props:** page-level.
- **Variants/State:** `useState`/`useRef`/`useEffect`.
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `Slider`, `Switch`, `Label`, `Tabs`, `ScrollArea`, `Input`, `Select`, lucide icons (Scissors, Film, Music, Wand2…).

### VoiceAssistantPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/VoiceAssistantPage.tsx`
- **Kind:** react
- **Purpose:** AI voice-assistant demo page showing stat cards (voice commands count etc.) and a voice bot widget.
- **Props:** `{ noLayout?: boolean }`
- **Variants/State:** none beyond static content.
- **Uses:** `Layout`, `VoiceBot` (`@wa-aas/workspace-ui`), `Card`, lucide icons (Mic, Sparkles, MessageSquare, Activity).

### WorldBuilderPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/WorldBuilderPage.tsx`
- **Kind:** react
- **Purpose:** Fictional-world/story-building tool — manage characters, locations, and lore entries for creative writing.
- **Props:** page-level.
- **Variants/State:** `Character` interface; `useState`.
- **Uses:** `Card` family, `Button`, `Input`, `Label`, `Textarea`, `Badge`, `Tabs`, `ScrollArea`, `Select`, lucide icons (Globe, Map, BookOpen, Building, Trees…).

#### apps/app-shell-app/src/sandbox/src/pages/tools/_micro-app-kit

### MicroAppMetricCard
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/_micro-app-kit/MicroAppMetricCard.tsx`
- **Kind:** react
- **Purpose:** Renders a single metric tile (label/value/detail/icon with tone) used across micro-app dashboards.
- **Props:** `{ metric: MicroAppMetric }`
- **Variants/State:** tone via `metric.tone` (`data-tone` attribute), optional icon/detail.
- **Uses:** `MicroAppMetric` type from `./types`.

### MicroAppPanel
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/_micro-app-kit/MicroAppPanel.tsx`
- **Kind:** react
- **Purpose:** Generic titled panel section wrapper for micro-app content areas.
- **Props:** `{ title: string; description?: string; children: ReactNode }`
- **Variants/State:** —
- **Uses:** —

### MicroAppShell
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/_micro-app-kit/MicroAppShell.tsx`
- **Kind:** react | layout
- **Purpose:** Standard page shell for every micro-app: renders manifest name/problem, stage/market-ready badges, optional actions and metrics row, and wraps children.
- **Props:** `{ manifest: MicroAppManifest; eyebrow?: string; children: ReactNode; actions?: MicroAppAction[]; metrics?: MicroAppMetric[] }`
- **Variants/State:** `eyebrow` default `'Micro app'`; badge variant depends on `manifest.marketReady`.
- **Uses:** `Badge`, `Button` (ui-kit), local `MicroAppAction`/`MicroAppManifest`/`MicroAppMetric` types.

### MicroAppToolbar
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/_micro-app-kit/MicroAppToolbar.tsx`
- **Kind:** react
- **Purpose:** Toolbar row layout splitting a primary slot and an actions slot for micro-app pages.
- **Props:** `{ primary?: ReactNode; actions?: ReactNode }`
- **Variants/State:** —
- **Uses:** —

#### apps/app-shell-app/src/sandbox/src/pages/traffic

### CollectionPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/traffic/CollectionPage.tsx`
- **Kind:** react
- **Purpose:** Marketing "resource collection"/lead-magnet landing page listing downloadable resources (ebooks, videos, templates) with a header/footer.
- **Props:** page-level (default export presumed from file naming).
- **Variants/State:** `useState`/`useEffect`.
- **Uses:** `Button`, `Card` family, `Badge`, `ImageWithFallback`, `LandingHeader`, `Footer` (`@wa-aas/workspace-ui`), many lucide icons.

### ProductsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/traffic/ProductsPage.tsx`
- **Kind:** react
- **Purpose:** Marketing product-listing landing page with testimonials, pricing/accordion FAQ, and animated sections.
- **Props:** page-level.
- **Variants/State:** `useState`/`useEffect`; `motion/react` for animation.
- **Uses:** `Button`, `Card`, `Badge`, `ImageWithFallback`, `LandingHeader`, `Footer`, `Avatar`, `Input`, `Accordion`, `toPublicAssetPath`, lucide icons.

### VSLPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/traffic/VSLPage.tsx`
- **Kind:** react
- **Purpose:** Video Sales Letter landing page — hero video player, headline, and social-proof stat cards.
- **Props:** `none` (default export function component)
- **Variants/State:** static stats array mapped to `Card`s.
- **Uses:** `Button`, `Card`, lucide icons (Play, CheckCircle, Clock, Users).

### WebinarPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/traffic/WebinarPage.tsx`
- **Kind:** react
- **Purpose:** Webinar registration landing page with upcoming session list and a registration form.
- **Props:** `none`
- **Variants/State:** static `upcomingSessions` array.
- **Uses:** `Button`, `Input`, `Card`, `Badge`, lucide icons (Calendar, Video, CheckCircle…).

#### apps/app-shell-app/src/sandbox/src/pages/workload

### WorkloadAgentsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/workload/WorkloadAgentsPage.tsx`
- **Kind:** react
- **Purpose:** Dashboard listing automation/AI agents with status, success rate, and processing stats, with search.
- **Props:** none (`const WorkloadAgentsPage = () => ...`).
- **Variants/State:** `searchTerm` state; `Agent` type with type/status unions.
- **Uses:** `Card` family, `Button`, `Input`, `Badge`, `Progress`, lucide icons (Bot, Zap, Activity…).

### WorkloadMeetingsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/workload/WorkloadMeetingsPage.tsx`
- **Kind:** react
- **Purpose:** Meetings list/dashboard tool showing scheduled meetings with type/status and search.
- **Props:** none.
- **Variants/State:** `searchTerm` state; `Meeting` type (virtual/in-person/hybrid, upcoming/in-progress/completed/cancelled).
- **Uses:** `Card` family, `Button`, `Input`, `Badge`, lucide icons (Calendar, Video, MapPin…).

### WorkloadProjectsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/workload/WorkloadProjectsPage.tsx`
- **Kind:** react
- **Purpose:** Projects dashboard tool listing projects with progress, priority, and due dates.
- **Props:** none.
- **Variants/State:** `searchTerm` state; `Project` type (status active/on-hold/completed, priority low/medium/high).
- **Uses:** `Card` family, `Button`, `Input`, `Badge`, `Progress`, lucide icons (Briefcase, Target…).

### WorkloadTeamPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/workload/WorkloadTeamPage.tsx`
- **Kind:** react
- **Purpose:** Team roster dashboard tool showing members with workload, tasks completed, and active projects, with entity-filter search.
- **Props:** none.
- **Variants/State:** uses `useEntityFilter` hook (`@wa-aas/app-shell`); `TeamMember` type (available/busy/away/offline).
- **Uses:** `Card` family, `Button`, `Input`, `Badge`, `Avatar`, `Progress`, lucide icons (Users, Mail, Phone, Briefcase…).

<!-- bucket 0024 -->

#### apps/app-shell-app/src/sandbox/src/sandbox_components

### GlobalSearch (barrel)
- **Path:** `apps/app-shell-app/src/sandbox/src/sandbox_components/GlobalSearch.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export: `export * from "../../sandbox_components/GlobalSearch"`, forwarding the sibling GlobalSearch module.
- **Props:** none
- **Variants/State:** —
- **Uses:** —

### IdleTracker (barrel)
- **Path:** `apps/app-shell-app/src/sandbox/src/sandbox_components/IdleTracker.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export: `export * from "../../sandbox_components/IdleTracker"`, forwarding the sibling IdleTracker module.
- **Props:** none
- **Variants/State:** —
- **Uses:** —

### Layout
- **Path:** `apps/app-shell-app/src/sandbox/src/sandbox_components/Layout.tsx`
- **Kind:** layout
- **Purpose:** Sandbox page shell wrapping children in the shared workspace layout, fixed to the "Creative" workspace name, with a centered max-width content column.
- **Props:** `{ children?: ReactNode }`
- **Variants/State:** —
- **Uses:** `Layout as WorkspaceLayout` from `@wa-aas/workspace-ui/LegacyWorkspaceLayout`

### MobileNav (barrel)
- **Path:** `apps/app-shell-app/src/sandbox/src/sandbox_components/MobileNav.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export: `export * from "../../sandbox_components/MobileNav"`, forwarding the sibling MobileNav module.
- **Props:** none
- **Variants/State:** —
- **Uses:** —

### ResponsiveDataTable (barrel)
- **Path:** `apps/app-shell-app/src/sandbox/src/sandbox_components/ResponsiveDataTable.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export: `export * from "../../sandbox_components/ResponsiveDataTable"`, forwarding the sibling ResponsiveDataTable module.
- **Props:** none
- **Variants/State:** —
- **Uses:** —

### Sales (barrel)
- **Path:** `apps/app-shell-app/src/sandbox/src/sandbox_components/Sales.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export: `export * from "@wa-aas/workspace-ui/Sales"`, forwarding the shared workspace-ui Sales module.
- **Props:** none
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/Sales`

### ToolsCatalogLoader (barrel)
- **Path:** `apps/app-shell-app/src/sandbox/src/sandbox_components/ToolsCatalogLoader.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export: `export * from "@wa-aas/workspace-ui/ToolsCatalogLoader"`, forwarding the shared workspace-ui ToolsCatalogLoader module.
- **Props:** none
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/ToolsCatalogLoader`
