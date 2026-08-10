# Component index — `apps/tech-app`

_Original snapshot: 52 source files across 2 bucket(s); 52 catalogued entries._

[← master index](../INDEX.md)

> **Disposition (2026-07-24): retained historical catalogue.** A current ignored-file-aware scan (`rg --files apps/tech-app -g '*.tsx' -g '*.astro'`) finds 54 source files. This snapshot contains 52 unique explicit paths; 50 still exist and 2 no longer do. The descriptions remain useful historical context, but this file is not a current completeness claim or an actionable component backlog. Its recorded generator and assembler are absent; the current app-owned component-directory inventory is [`design_system/checklists/app-components/tech-app-components.md`](../../../../../design_system/checklists/app-components/tech-app-components.md).

---

<!-- bucket 0057 -->

#### apps/tech-app/src/app

### App
- **Path:** `apps/tech-app/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Root tech-app shell: builds a `react-router-dom` browser router with dozens of lazy-loaded promoted sandbox pages (tech ops, agents, DB/schema tools, IDE, etc.), wraps them in theme/app-mode/Ably providers and `WorkspaceAppFrame`.
- **Props:** `none`
- **Variants/State:** theme (light/dark via `useTheme`), sidebar nav state; wraps mirrored sandbox Theme/AppMode contexts alongside workspace-ui ones for promoted routes.
- **Uses:** `WorkspaceAppFrame`, `DepartmentChatPanel`, `MobileKeyboardProvider`, `ErrorBoundary`, `ResourceHints`, `PageLoader`, `TechPromotedRouteDataBoundary`, lucide-react icons.

### TechPromotedRouteDataBoundary
- **Path:** `apps/tech-app/src/app/TechPromotedRouteDataBoundary.tsx`
- **Kind:** react
- **Purpose:** Wraps promoted tech routes; fetches Tech backend overview/status on mount and renders a status banner (backend/degraded/offline tone) above the route's children.
- **Props:** `{ children: ReactNode; routePath: string }`
- **Variants/State:** local `dataState` (loading/backend/degraded/offline) drives tone classes.
- **Uses:** `fetchTechOverview`, `fetchTechStatus`, `configureTechBackendApiFacade`.

### SubAppPage (page.next.tsx)
- **Path:** `apps/tech-app/src/app/[[...path]]/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js catch-all route entry that force-dynamically renders `ClientRoot`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ClientRoot`.

### AppError (error.next.tsx)
- **Path:** `apps/tech-app/src/app/error.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route-level error boundary showing a generic "Something went wrong" message with a retry button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** none (inline styles).

### GlobalError
- **Path:** `apps/tech-app/src/app/global-error.tsx`
- **Kind:** page-level
- **Purpose:** Next.js global error boundary rendering full `<html>/<body>` fallback with retry button when the root layout itself fails.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** none (inline styles).

### RootLayout (layout.next.tsx)
- **Path:** `apps/tech-app/src/app/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root layout for the tech app; injects theme bootstrap script and a runtime bootstrap script that sets `window.__WA_AAS_BACKEND_API_BASE_PATH__`/`__TECH_APP_BASE_PATH__`, imports global CSS.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `WorkspaceThemeBootstrapScript`, `next/script`.

#### apps/tech-app/src/contexts

### AblyProvider / useAbly
- **Path:** `apps/tech-app/src/contexts/AblyContext.tsx`
- **Kind:** context/provider
- **Purpose:** Lazily initializes an Ably realtime client (dynamic import) and exposes client/connection state via context; no-ops if API key is left as placeholder.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** connectionState (`initialized|connecting|connected|disconnected|suspended|failed|error`), `isConnected`.
- **Uses:** dynamic `ably` import.

### AppModeProvider / useAppMode
- **Path:** `apps/tech-app/src/contexts/AppModeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Tracks `frontend`/`backend` app mode, persists to localStorage, toggles a body class and dispatches a custom `appModeChanged` event.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** `mode: 'frontend' | 'backend'`.
- **Uses:** —

### SandboxChromeProvider / useSandboxChrome
- **Path:** `apps/tech-app/src/contexts/SandboxChromeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Simple context exposing whether the sandbox header/chrome is active.
- **Props:** `{ children: ReactNode; value: { headerActive: boolean } }`
- **Variants/State:** —
- **Uses:** —

### ThemeProvider / useTheme
- **Path:** `apps/tech-app/src/contexts/ThemeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Local light/dark theme + "glass mode" state, persisted to localStorage and reflected as document root classes; defaults to dark.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** `theme: 'light'|'dark'`, `glassMode: boolean`.
- **Uses:** —

#### apps/tech-app/src (misc)

### Distr
- **Path:** `apps/tech-app/src/imports/Distr.tsx`
- **Kind:** react
- **Purpose:** Renders a single absolutely-positioned Figma-exported background image asset.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `figma:asset` image import.

### ClientRoot
- **Path:** `apps/tech-app/src/next/ClientRoot.tsx`
- **Kind:** react
- **Purpose:** Client bootstrap entry mounted by the Next.js catch-all route; suppresses spurious CSS-rule access errors, handles a legacy `/view-options` → `/view-settings` redirect, bootstraps the sub-app runtime (tracking, lifecycle metadata), then renders `<App/>` in `StrictMode`.
- **Props:** `none`
- **Variants/State:** `bootstrappedRef`, `shouldRedirectViewOptions`.
- **Uses:** `bootstrapSubApp`, `buildNextPublicTrackingConfig`, `App`, `configureTechBackendApiFacade`.

### toast / SandboxToaster
- **Path:** `apps/tech-app/src/notifications/sandbox-toast.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Wraps `sonner`'s toast API with token-driven default styling/durations per severity, and exports a themed `<Toaster>` component.
- **Props:** `SandboxToaster: ToasterProps`
- **Variants/State:** success/info/warning/error/loading/promise toast variants.
- **Uses:** `sonner`.

#### apps/tech-app/tech_components (CRM-style tab table components)

### AppSidebar (default export AppSidebarComponent)
- **Path:** `apps/tech-app/tech_components/AppSidebar.tsx`
- **Kind:** react
- **Purpose:** Very large (6477-line) main navigation sidebar for the tech app, rendering a deep categorized nav tree (CRM/finance/agents/creative/dev-tools sections) with icons, plus a `SidebarLaunchpadBrand` sub-component.
- **Props:** `none` (internal `AppSidebarComponent()`)
- **Variants/State:** expand/collapse per section, active route highlighting.
- **Uses:** dozens of lucide-react icons; extensive internal nav config.

### ActivityTab
- **Path:** `apps/tech-app/tech_components/ActivityTab.tsx`
- **Kind:** react
- **Purpose:** Renders a filterable/paginated table of mock activity-log entries (created/updated/deleted/viewed) with growth metrics.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filter state via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit `Card`/`Badge`/`Button`/`Select`/`Collapsible`.

### ChannelsTab
- **Path:** `apps/tech-app/tech_components/ChannelsTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock marketing channel records (social/email/SMS/push) with follower counts.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### CommLogTab
- **Path:** `apps/tech-app/tech_components/CommLogTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock communication-log entries (email/call/meeting/chat).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### CompaniesTab
- **Path:** `apps/tech-app/tech_components/CompaniesTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock company records (industry, size, revenue, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### ContactsTab
- **Path:** `apps/tech-app/tech_components/ContactsTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock contact records (name, email, company, status, phone).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### CreativesTab
- **Path:** `apps/tech-app/tech_components/CreativesTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock creative asset records (image/video/gif, format, approval status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### DeviceInfoModal
- **Path:** `apps/tech-app/tech_components/DeviceInfoModal.tsx`
- **Kind:** react
- **Purpose:** Dialog showing live device/network/battery/viewport/orientation/breakpoint diagnostics for debugging responsive behavior.
- **Props:** `none`
- **Variants/State:** derived from multiple device-detection hooks.
- **Uses:** `useDeviceDetect`, `useNetworkState`, `useBattery`, `useViewport`, `useOrientation`, `useBreakpoint`, ui-kit `Dialog`/`Card`/`Badge`/`Separator`.

### DocumentsTab
- **Path:** `apps/tech-app/tech_components/DocumentsTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock document records (contract/proposal/invoice/agreement, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### EnhancedModal
- **Path:** `apps/tech-app/tech_components/EnhancedModal.tsx`
- **Kind:** react
- **Purpose:** Wraps ui-kit `Dialog` with pinch-to-fullscreen and haptic-feedback support for mobile-friendly modals.
- **Props:** `{ open: boolean; onOpenChange: (open:boolean)=>void; title?: string; description?: string; children: React.ReactNode; footer?: React.ReactNode; className?: string; contentClassName?: string; enablePinch?: boolean; size?: 'sm'|'md'|'lg'|'xl'|'full' }`
- **Variants/State:** `size` variant; pinch-to-fullscreen toggling.
- **Uses:** `usePinchToFullscreen`, `useHaptics`, ui-kit `Dialog`/`Button`.

### ExpenseTab
- **Path:** `apps/tech-app/tech_components/ExpenseTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock expense records (amount, category, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### ExternalTab
- **Path:** `apps/tech-app/tech_components/ExternalTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock external client accounts (company, account type, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### IdleTracker
- **Path:** `apps/tech-app/tech_components/IdleTracker.tsx`
- **Kind:** react
- **Purpose:** Monitors user idle time and shows a warning dialog before firing `onIdle`/`onActive` callbacks (skips in dev builds).
- **Props:** `{ idleTimeout?: number; warningTimeout?: number; onIdle?: () => void; onActive?: () => void }`
- **Variants/State:** `isIdle`, `showWarning` toggle.
- **Uses:** `useIdle`, `useToggle`, ui-kit `Dialog`/`Button`, `isDevelopmentBuild`.

### IncomeTab
- **Path:** `apps/tech-app/tech_components/IncomeTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock income records (amount, source, category, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### InternalTab
- **Path:** `apps/tech-app/tech_components/InternalTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock internal team-member records (role, status, last active).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### IssuesTab
- **Path:** `apps/tech-app/tech_components/IssuesTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock billing issue records (failed payment, chargeback, refund, dispute).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### Layout
- **Path:** `apps/tech-app/tech_components/Layout.tsx`
- **Kind:** layout
- **Purpose:** Tech app page layout/chrome: resolves app mode, reports observability events (mode change/resolved, nav viewed, workspace bootstrapped), records short-term tools memory, and wraps children with `SandboxChromeProvider` and device-surface-aware chrome.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** app mode context, platform class from `getPlatformClassName`.
- **Uses:** `useAppMode`, `SandboxChromeProvider`, `recordToolsShortTermMemory`, `reportTech*` observability helpers, `getToolsLabRuntimeConfig`, `DEVICE_SURFACE_MEDIA_QUERIES`.

### LeadsTab
- **Path:** `apps/tech-app/tech_components/LeadsTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock sales-lead records (source, score, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### MatrixTab
- **Path:** `apps/tech-app/tech_components/MatrixTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock campaign-touch matrix records (channel, delivery status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### MeetingsTab
- **Path:** `apps/tech-app/tech_components/MeetingsTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock meeting records (attendees, duration, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### MiscModal
- **Path:** `apps/tech-app/tech_components/MiscModal.tsx`
- **Kind:** react
- **Purpose:** Dialog with tabs hosting cross-app tool pages: MetaHuman Studio (from creative-app) and Workflow Builder (from app-shell-app).
- **Props:** `{ open: boolean; onClose: () => void }`
- **Variants/State:** tab selection.
- **Uses:** `Dialog`, `Tabs`, `MetaHumanStudioPage`, `WorkflowBuilderPage`.

### MobileChatDemo
- **Path:** `apps/tech-app/tech_components/MobileChatDemo.tsx`
- **Kind:** react
- **Purpose:** Demo/test surface for mobile chat UX, simulating device frames (phone/tablet/desktop) and keyboard-aware input behavior with mock messages.
- **Props:** likely `none` (demo page)
- **Variants/State:** `Message[]` list, device-frame selection, keyboard visibility.
- **Uses:** `MobileChatInput`, `useMobileKeyboard`, `toast`, ui-kit `Card`/`Button`/`Badge`/`ScrollArea`.

### MobileChatInput
- **Path:** `apps/tech-app/tech_components/MobileChatInput.tsx`
- **Kind:** react
- **Purpose:** Mobile-optimized chat text input with send/attachment/emoji/voice affordances and keyboard-aware behavior.
- **Props:** `{ value: string; onChange: (value:string)=>void; onSend: () => void; placeholder?: string; disabled?: boolean; className?: string; showAttachments?: boolean; showEmoji?: boolean; showVoice?: boolean; autoFocus?: boolean }`
- **Variants/State:** keyboard open/closed via `useMobileKeyboard`.
- **Uses:** ui-kit `Input`/`Button`, `useMobileKeyboard`.

### MobileNav
- **Path:** `apps/tech-app/tech_components/MobileNav.tsx`
- **Kind:** react
- **Purpose:** Large (711-line) mobile navigation drawer mirroring the desktop sidebar's categorized nav sections for small screens.
- **Props:** `none`
- **Variants/State:** open/collapsed sections, active-route highlighting via `useLocation`/`useNavigate`.
- **Uses:** many lucide-react icons, `react-router-dom`.

### OrdersTab
- **Path:** `apps/tech-app/tech_components/OrdersTab.tsx`
- **Kind:** react
- **Purpose:** Filterable/paginated table of mock order records (amount, commission, status).
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, ui-kit primitives.

### PageLoader / RoutedPageLoader / FallbackPageLoader
- **Path:** `apps/tech-app/tech_components/PageLoader.tsx`
- **Kind:** react
- **Purpose:** Tech-toned loading-state component used in place of `@wa-aas/workspace-ui/PageLoader`; renders route-aware loading UI, with a fallback for when no router context is present.
- **Props:** `FallbackPageLoader: { compact?: boolean; headingLevel?: 1|2|3 }`
- **Variants/State:** compact mode, current pathname.
- **Uses:** `SandboxRouteLoadingState`, `useInRouterContext`/`useLocation`.

### PartnerAgentChat
- **Path:** `apps/tech-app/tech_components/PartnerAgentChat.tsx`
- **Kind:** react
- **Purpose:** Floating chat dialog for messaging a "Partner Agent" persona, with maximize/minimize toggle and mock initial message thread.
- **Props:** `none` (self-contained)
- **Variants/State:** open/minimized via `useToggle`, message composer/preferences via chat hooks.
- **Uses:** `useChatComposer`, `useChatPreferences`, `useAbly`, `MessageComposer`, `MessageTimeline`, `ThreadHeader`, ui-kit `Dialog`.

<!-- bucket 0058 -->

#### apps/tech-app/tech_components

### PixelTrackingExample
- **Path:** `apps/tech-app/tech_components/PixelTrackingExample.tsx`
- **Kind:** react
- **Purpose:** Demo/reference component with buttons that fire example pixel-tracking events (add to cart, purchase, lead, signup, video view, app download) via `usePixelTracking`, plus a code-usage snippet.
- **Props:** `none`
- **Variants/State:** — (no local state; wires button onClicks to tracking hook callbacks)
- **Uses:** `usePixelTracking` (./PixelLoader), `Button`, `Card`/`CardContent`/`CardDescription`/`CardHeader`/`CardTitle` (@wa-aas/ui-kit/primitives)

### PostsTab
- **Path:** `apps/tech-app/tech_components/PostsTab.tsx`
- **Kind:** react
- **Purpose:** Social-media posts management tab: searchable/filterable, paginated table of mock posts with a collapsible "add post" field form and growth metrics.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** local state for page, perPage, detailsOpen (collapsible), activeFilters; memoized via `memo`
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters` hook, ui-kit `Card`/`Badge`/`Button`/`Input`/`Label`/`Textarea`/`Select`/`Collapsible`

### PreloadResources
- **Path:** `apps/tech-app/tech_components/PreloadResources.tsx`
- **Kind:** react (utility, renders null)
- **Purpose:** Route-prefetching/preconnect side-effect component; prefetches likely next routes based on current pathname via `requestIdleCallback` and preconnects to font domains. Renders nothing.
- **Props:** `none`
- **Variants/State:** none (effect-only, keyed off `location.pathname`)
- **Uses:** `useLocation` (react-router-dom), `toSandboxRouteHref` (../src/lib/route-loader)

### PropertiesTab
- **Path:** `apps/tech-app/tech_components/PropertiesTab.tsx`
- **Kind:** react
- **Purpose:** Custom-field-properties management tab: searchable/filterable paginated table of mock properties with a collapsible add-property form and growth metrics.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** local state for page, perPage, detailsOpen, activeFilters; memoized via `memo`
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters` hook, ui-kit `Card`/`Badge`/`Button`/`Input`/`Label`/`Select`/`Collapsible`

### ResponsiveDataTable
- **Path:** `apps/tech-app/tech_components/ResponsiveDataTable.tsx`
- **Kind:** react (generic)
- **Purpose:** Generic responsive data table: renders swipeable cards on mobile and a full sortable/searchable/paginated table with CSV export on desktop/tablet.
- **Props:** `{ data: T[]; columns: Column<T>[]; title?: string; searchable?: boolean; filterable?: boolean; exportable?: boolean; onRowClick?: (item: T) => void; onEdit?: (item: T) => void; onDelete?: (item: T) => void; renderMobileCard?: (item: T) => ReactNode }`
- **Variants/State:** mobile vs desktop layout via `useBreakpoint`; search term (debounced), sort key/order (persisted to localStorage), pagination state
- **Uses:** `SwipeableCard`, ui-kit `Table*`, `Input`, `Button`, `Badge`, `Card*`, `Select*`; hooks `useBreakpoint`, `useDebounce`, `useLocalStorage`

### SandboxLoadingState (exports `SandboxRouteLoadingState`)
- **Path:** `apps/tech-app/tech_components/SandboxLoadingState.tsx`
- **Kind:** react
- **Purpose:** Tech-app-themed wrapper around the shared `WorkspaceRouteLoadingState` shell component; builds route-loading config/items (section, route, status) from the current pathname's sandbox route metadata.
- **Props:** `{ pathname: string; title?: string; description?: string; items?: WorkspaceLoadingItem[]; compact?: boolean; headingLevel?: 1 | 2 | 3 }`
- **Variants/State:** `compact` display mode; `headingLevel` for heading semantics
- **Uses:** `WorkspaceRouteLoadingState` (@wa-aas/app-shell/components/route-loading-panels), `getSandboxRouteMeta` (../src/lib/routeMeta)

### SwipeableCard
- **Path:** `apps/tech-app/tech_components/SwipeableCard.tsx`
- **Kind:** react
- **Purpose:** Card wrapper supporting swipe gestures (left = delete, right = favorite) with visual swipe-direction indicators, plus desktop hover action buttons (favorite/edit/archive/delete).
- **Props:** `{ children: ReactNode; onEdit?: () => void; onDelete?: () => void; onArchive?: () => void; onFavorite?: () => void; className?: string }`
- **Variants/State:** uses `useSwipe` hook for drag direction/distance; transform-based swipe animation
- **Uses:** `Card`, `cn` (@wa-aas/ui-kit/primitives), `useSwipe` hook, lucide icons (Trash2, Edit, Archive, Star)

### SystemStatusBar
- **Path:** `apps/tech-app/tech_components/SystemStatusBar.tsx`
- **Kind:** react
- **Purpose:** Compact status bar showing online/offline network state, battery level (mobile/tablet only), and device type, each with a detail tooltip.
- **Props:** `none`
- **Variants/State:** derives online/network/battery/device state from `useOnline`, `useNetworkState`, `useBattery`, `useDeviceDetect` hooks
- **Uses:** ui-kit `Badge`, `Tooltip`/`TooltipContent`/`TooltipProvider`/`TooltipTrigger`, lucide icons (Wifi, Battery, Smartphone, etc.)

### TokenUsageCard
- **Path:** `apps/tech-app/tech_components/TokenUsageCard.tsx`
- **Kind:** react
- **Purpose:** Displays AI token usage/cost stats for a given integration or provider (total cost, tokens, success rate) with a compact summary mode and empty-state fallback; links to token management page.
- **Props:** `{ integration?: string; provider?: string; compact?: boolean }`
- **Variants/State:** three render modes — empty/no-data, compact, and full detail — driven by `useTokenTracking` stats
- **Uses:** ui-kit `Card*`, `Button`, `Progress`, `useTokenTracking` hook, `useNavigate` (react-router-dom)

### SourcesTab
- **Path:** `apps/tech-app/tech_components/SourcesTab.tsx`
- **Kind:** react
- **Purpose:** Lead-sources management tab: searchable/filterable paginated table of mock marketing sources (type, platform, leads, cost-per-lead) with a collapsible add-source form and growth metrics.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** local state for page, perPage, detailsOpen, activeFilters; memoized via `memo`
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters` hook, ui-kit `Card`/`Badge`/`Button`/`Input`/`Label`/`Textarea`/`Select`/`Collapsible`

### automation-workspace-components (multi-export module)
- **Path:** `apps/tech-app/tech_components/automation-workspace-components.tsx`
- **Kind:** react (barrel of related components/constants)
- **Purpose:** Shared building blocks for the automations/workflow builder UI: status/trigger icon-label maps, mini flow previews, charts (performance, throughput, step-type/trigger distribution), health badges/summary, stat cards with trend, an automation detail panel, and a template gallery.
- **Props:** varies per export — key ones: `MiniFlowPreview({ steps })`, `ConversionFunnel({ entered, completed })`, `MiniSparkline({...})`, `HealthBadge({ health })`, `PerformanceChart({ automations })`, `ThroughputTimeline({ automations })`, `StatCardWithTrend({...})`, `HealthSummaryPanel({...})`, `StepTypeDistribution({ automations })`, `TriggerDistribution({ automations })`, `AutomationDetail({...})`, `TemplateGallery({...})`
- **Variants/State:** `AutomationDetail`/`TemplateGallery` hold local UI state (e.g. selection/expansion); charts driven by Recharts primitives
- **Uses:** Recharts (`Area`, `Bar`, `CartesianGrid`, `Cell`, `ResponsiveContainer`, `ChartTooltip`, `XAxis`, `YAxis` via @wa-aas/ui-kit chart wrapper), lucide icons, `analyzeWorkflow`/`countAutomationSteps` (../logic/automationWorkspace), `createAutomationTrendData` (../utils/mock-helpers-automations), `Automation`/`AutomationStep`/`AutomationTemplate`/`WorkflowInsight` types (../models/automations)

#### apps/tech-app/tech_components/chat

### ChatPreferenceControls
- **Path:** `apps/tech-app/tech_components/chat/ChatPreferenceControls.tsx`
- **Kind:** react
- **Purpose:** Settings form for chat display/behavior preferences — message density, bubble style, avatars, timestamps, typing indicators, read receipts, grouping, threading, enter-to-send, animations, spell check.
- **Props:** `{ settings: ChatPreferenceSettings; onSettingChange: <K extends keyof ChatPreferenceSettings>(key: K, value: ChatPreferenceSettings[K]) => void; disabled?: boolean; error?: string | null }`
- **Variants/State:** controlled entirely by parent-provided `settings`/`onSettingChange`; shows an inline error alert when `error` is set
- **Uses:** ui-kit `Alert`/`AlertDescription`, `Label`, `Select*`, `Separator`, `Switch`, `ChatPreferenceSettings` type (../../src/lib/userPreferences)
