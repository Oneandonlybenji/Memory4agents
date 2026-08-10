> **Disposition (2026-07-24): retired raw assembly input.** The catalogue payload below is already embedded byte-for-byte in [`by-area/apps-app-shell-app.md`](../by-area/apps-app-shell-app.md), and all 40 explicit source paths still exist. Preserve this file only as historical fan-out provenance; it is not an independent report, current completeness claim, or implementation backlog. The original scratchpad assembler is absent, and current app-owned component-directory inventory is generated separately under [`design_system/checklists/app-components/`](../../../../../design_system/checklists/app-components/).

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
