<!-- bucket 0035 -->

#### apps/creative-app/src/app (root)

### GlobalError
- **Path:** `apps/creative-app/src/app/global-error.tsx`
- **Kind:** react
- **Purpose:** Next.js global error boundary rendering a full HTML document with an error message and a retry button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** —

### RootLayout
- **Path:** `apps/creative-app/src/app/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root layout wiring the workspace theme bootstrap script and global/app CSS.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `WorkspaceThemeBootstrapScript` (@wa-aas/app-shell)

#### apps/creative-app/src/app/pages

### AirtableDataPage
- **Path:** `apps/creative-app/src/app/pages/AirtableDataPage.tsx`
- **Kind:** page-level
- **Purpose:** Browses Airtable-backed base tables and records, with search, paging, and column display.
- **Props:** `none`
- **Variants/State:** table selection, search query, pagination page/pageSize state
- **Uses:** `CreativeEmptyStateCard`, `CreativePageIntro`, `CreativeSearchField`, `CreativeToolbarSelect`, `CreativeToolbarSurface` (CreativePageKit), `useBackendQuery`, `motion`

### AssetsPage
- **Path:** `apps/creative-app/src/app/pages/AssetsPage.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of `AssetsPage` from the assets feature module.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@/app/features/assets/page`

### AudiencesPage
- **Path:** `apps/creative-app/src/app/pages/AudiencesPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists and manages marketing audience personas, with AI-drafted persona generation, search, and deep-link support.
- **Props:** `none`
- **Variants/State:** type-color badges (Interest/Behavioral/Lookalike/Demographic/Custom/Retargeting), draft persona local state
- **Uses:** `CreativeEmptyStateCard`, `useCreativeData`, `generateCreativeCopy`, `motion`

### BrandThemesPage
- **Path:** `apps/creative-app/src/app/pages/BrandThemesPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages brand theme collections and AI-generated taglines/blurbs for creative assets.
- **Props:** `none`
- **Variants/State:** filter chips, tagline generation loading state
- **Uses:** `Badge`, `Button` (ui-kit), CreativePageKit components, `CreativeSurfaceStatusNotice`, `generateCreativeCopy`

### CampaignsPage
- **Path:** `apps/creative-app/src/app/pages/CampaignsPage.tsx`
- **Kind:** page-level
- **Purpose:** Campaign management list with status filters, actions (play/pause/duplicate/delete), and date-range aware data.
- **Props:** `none`
- **Variants/State:** status colors (active/paused/draft/scheduled/completed/planned), `CampaignStatusFilter`
- **Uses:** CreativePageKit components, `useCreativeData`, `useCreativeDateRange`, `useCampaignActions`, `useCampaignList`, `useCreativeWriteMutations`, `motion`

### ColorLabPage
- **Path:** `apps/creative-app/src/app/pages/ColorLabPage.tsx`
- **Kind:** page-level
- **Purpose:** Interactive color exploration lab with RGB/HSV/HSL conversions, pickers, and swatches.
- **Props:** `none`
- **Variants/State:** color-space state (RgbColor/HsvColor/HslColor), pointer-drag interactions
- **Uses:** `Button`, `Card*`, `Input` (ui-kit), `CreativeMetricCard`, `CreativeMetricGrid`, `CreativePageIntro`, `CreativeToolbarSurface`

### ColorPickersPage
- **Path:** `apps/creative-app/src/app/pages/ColorPickersPage.tsx`
- **Kind:** page-level
- **Purpose:** Showcase/tool page for color picker patterns, brand palettes, accessibility contrast checks, and copy-to-clipboard swatches.
- **Props:** `none`
- **Variants/State:** `RgbColor`, `NamedColor`, `BrandPalette` data structures
- **Uses:** `Badge`, `Button`, `Card*`, `Input` (ui-kit), `toast`

### ConversionsPage
- **Path:** `apps/creative-app/src/app/pages/ConversionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages conversion tracking events (create/toggle/remove/edit attribution window) with search and status.
- **Props:** `none`
- **Variants/State:** attribution window options (1/7/14/28 days), `ConversionEvent` state
- **Uses:** `useCreativeData`, `useCreativeWriteMutations`, `toast`, `motion`/`AnimatePresence`

### CopyLabPage
- **Path:** `apps/creative-app/src/app/pages/CopyLabPage.tsx`
- **Kind:** page-level
- **Purpose:** A/B copy testing lab for emotional vs. rational ad copy variants, plus an embedded product copy generator.
- **Props:** `none`
- **Variants/State:** `CopyApproach` (emotional/rational), `CopyTestStatus` (draft/running/completed)
- **Uses:** `Badge`, `Button`, `Card*`, `Input`, `Textarea` (ui-kit), `CreativeSurfaceStatusNotice`, `ProductCopyGenerator`

### CreativesPage
- **Path:** `apps/creative-app/src/app/pages/CreativesPage.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of `CreativesPage` from the creatives feature module.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@/app/features/creatives/page`

### DashboardPage
- **Path:** `apps/creative-app/src/app/pages/DashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Creative workspace dashboard with performance charts (area/bar/pie), campaign summaries, and quick actions.
- **Props:** `none`
- **Variants/State:** chart loading skeleton state
- **Uses:** ui-kit `chart` primitives (AreaChart/BarChart/PieChart), `SkeletonChart`, `useCreativeData`, `motion`

### DataPage
- **Path:** `apps/creative-app/src/app/pages/DataPage.tsx`
- **Kind:** page-level
- **Purpose:** Overview of creative data resources/diagnostics (Airtable, routes, etc.) with readiness status cards.
- **Props:** `none`
- **Variants/State:** `ResourceStatus` (ready/watch/blocked), diagnostic severity styling
- **Uses:** `Badge`, `Button`, `cn` (ui-kit), `useCreativeData`, `CreativeSurfaceStatusNotice`, `useCreativeWorkspaceShell`

### DecksPage
- **Path:** `apps/creative-app/src/app/pages/DecksPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages presentation decks with cover image generation, sharing, and status filters.
- **Props:** `none`
- **Variants/State:** `CreativeDeckStatus` badge styles
- **Uses:** `Badge`, `Button`, `Input` (ui-kit), CreativePageKit components, `useGenerateMarketingImage`

### CreativeDesignSystemPage (DesignSystemPage.tsx)
- **Path:** `apps/creative-app/src/app/pages/DesignSystemPage.tsx`
- **Kind:** page-level
- **Purpose:** Internal design-system showcase page rendering the full ui-kit component catalog (accordion, alerts, badges, forms, tables, tabs) with theme switching.
- **Props:** `none`
- **Variants/State:** `ThemePreference` selection via query params
- **Uses:** large set of `@wa-aas/ui-kit` primitives

### GraphicsLabPage
- **Path:** `apps/creative-app/src/app/pages/GraphicsLabPage.tsx`
- **Kind:** page-level
- **Purpose:** AI-assisted graphic/image generation lab for marketing photo/illustration variants with A/B test tracking.
- **Props:** `none`
- **Variants/State:** `GraphicStyle` (photo/illustration), `GraphicTestStatus` (draft/running/completed)
- **Uses:** `Badge`, `Button`, `Card*`, `Input` (ui-kit), `useGenerateMarketingImage`, `CreativeSurfaceStatusNotice`

### HeadlineLabPage
- **Path:** `apps/creative-app/src/app/pages/HeadlineLabPage.tsx`
- **Kind:** page-level
- **Purpose:** A/B headline testing lab (direct vs. indirect) with AI copy generation and performance tracking.
- **Props:** `none`
- **Variants/State:** `HeadlineKind` (direct/indirect), `HeadlineTestStatus`
- **Uses:** `Badge`, `Button`, `Card*`, `Input` (ui-kit), `CreativeSurfaceStatusNotice`, `generateCreativeCopy`

### IconsPage
- **Path:** `apps/creative-app/src/app/pages/IconsPage.tsx`
- **Kind:** page-level
- **Purpose:** Icon library/reference browser showcasing lucide-react icons used across the creative app.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** large set of `lucide-react` icons

### LeadCaravanContentPage
- **Path:** `apps/creative-app/src/app/pages/LeadCaravanContentPage.tsx`
- **Kind:** page-level
- **Purpose:** Generic schema-driven editor for Lead Caravan marketing page content (nested JSON of string leaves), backed by a small content API.
- **Props:** `none`
- **Variants/State:** page selection via `LeadCaravanContentPageKey`, loading state
- **Uses:** ui-kit form primitives (`Button`, `Input`, `Label`, `Select*`, `Textarea`), `useBackendMutation`, `useBackendQuery`, `CreativeEmptyStateCard`, `CreativePageIntro`, `LEAD_CARAVAN_CONTENT_DEFAULTS`

### LeadMagnetsPage
- **Path:** `apps/creative-app/src/app/pages/LeadMagnetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages lead magnet assets (ebooks/downloads) with status tracking and filtering.
- **Props:** `none`
- **Variants/State:** `CreativeLeadMagnetStatus` filters
- **Uses:** `Badge`, `Button`, `Card*`, `Input`, `Textarea` (ui-kit), CreativePageKit components, `toast`

### MediaPage
- **Path:** `apps/creative-app/src/app/pages/MediaPage.tsx`
- **Kind:** page-level
- **Purpose:** Overview page for media initiatives (channels, quick actions) linking to campaigns/assets/swipe-file/lead-magnets.
- **Props:** `none`
- **Variants/State:** channel accent color cycling, quick-action icon map
- **Uses:** `Button`, `Card*` (ui-kit), `CreativeMetricCard`, `CreativeMetricGrid`, `CreativePageIntro`, `useCreativeData`

### MemoryHubPage
- **Path:** `apps/creative-app/src/app/pages/MemoryHubPage.tsx`
- **Kind:** page-level
- **Purpose:** Displays short-term and long-term "creative memory" event logs (agent/user activity feed) with search and filtering.
- **Props:** `none`
- **Variants/State:** `MemoryTab` (short-term/long-term)
- **Uses:** `useCreativeShortTermMemory`, `useCreativeLongTermMemory`, `recordCreativeShortTermMemory`, `Badge` (ui-kit), `CreativeSurfaceStatusNotice`, `motion`

### MotionLabPage
- **Path:** `apps/creative-app/src/app/pages/MotionLabPage.tsx`
- **Kind:** page-level
- **Purpose:** Large interactive motion/animation lab — easing/entrance presets, WebGL capability detection, animation preview playground.
- **Props:** `none`
- **Variants/State:** `EasingPreset`, `EntrancePreset`, `MotionPreset`, `WebGlReport` capability state
- **Uses:** `Badge`, `Button` (ui-kit), `CreativeMetricCard`, `CreativeMetricGrid`, `CreativePageIntro`, `CreativeToolbarSurface`, `motion`

### ObjectsPage
- **Path:** `apps/creative-app/src/app/pages/ObjectsPage.tsx`
- **Kind:** page-level
- **Purpose:** Library/catalog page for reusable creative "objects" (badges/awards/shapes) with tabs and search.
- **Props:** `none`
- **Variants/State:** tab state via `Tabs`/`TabsContent`
- **Uses:** `Badge`, `Button`, `Card*`, `Input`, `Tabs*` (ui-kit), CreativePageKit components, `toast`

### PixelSetupPage
- **Path:** `apps/creative-app/src/app/pages/PixelSetupPage.tsx`
- **Kind:** page-level
- **Purpose:** Multi-step pixel/tracking setup wizard (web/iOS/Android/CTV) with UTM performance reporting.
- **Props:** `none`
- **Variants/State:** `Platform` (web/ios/android/ctv), `SetupStep` (1-4)
- **Uses:** `fetchBackendData`, `useCreativeData`, `toast`, `motion`/`AnimatePresence`

### ReportingPage
- **Path:** `apps/creative-app/src/app/pages/ReportingPage.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of `ReportingPage` from the reporting feature module.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@/app/features/reporting/page`

### RoutesCatalogPage
- **Path:** `apps/creative-app/src/app/pages/RoutesCatalogPage.tsx`
- **Kind:** page-level
- **Purpose:** Searchable catalog of all creative app routes with section/readiness filters and access summary.
- **Props:** `none`
- **Variants/State:** `CreativeRouteCatalogReadinessFilter`, `CreativeRouteCatalogSectionFilter`
- **Uses:** `CreativeMetricCard`, `CreativeMetricGrid`, `CreativePageIntro`, `CreativeToolbarSurface`, route catalog helpers

### SandboxCreativeRouteBridge (SandboxRouteBridge, wrapSandboxRoutePage, SandboxCreativeRouteFrame)
- **Path:** `apps/creative-app/src/app/pages/SandboxCreativeRouteBridge.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bridges legacy sandbox marketing routes to the new `/creative/*` route namespace, remapping paths and wrapping sandbox page components in a frame.
- **Props:** `sandboxPathToCreativePath: Record<string,string>`; `SandboxCreativeRouteFrame({ children: ReactNode })`
- **Variants/State:** —
- **Uses:** `SandboxRouteBridge`, `wrapSandboxRoutePage` (@wa-aas/workspace-ui)

### SandboxDesignPages
- **Path:** `apps/creative-app/src/app/pages/SandboxDesignPages.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Defines lazy-loaded route definitions bridging sandbox design/marketing/tools pages (charts, maps, CMS, camera, AI studio, world builder, etc.) into the creative app.
- **Props:** `none` (exports `sandboxDesignRouteDefinitions` array)
- **Variants/State:** —
- **Uses:** `lazySandboxRoutePage`, `CreativeBuilderPage`, `CreativeVideoEditorPage`

### CreativeDesignSystemPage (SandboxDesignSystemBridge.tsx)
- **Path:** `apps/creative-app/src/app/pages/SandboxDesignSystemBridge.tsx`
- **Kind:** react
- **Purpose:** Wraps the sandbox design-system page in a `MemoryRouter` and route frame, computing the correct initial in-memory route from the current URL/base path.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SandboxDesignSystemPage` (@sandbox), `MemoryRouter`, `SandboxCreativeRouteFrame`

### SwipeFilePage
- **Path:** `apps/creative-app/src/app/pages/SwipeFilePage.tsx`
- **Kind:** page-level
- **Purpose:** Browses/manages the swipe-file library of ad/marketing inspiration examples with a detail sheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Badge`, `Button`, `Card*`, `Input`, `Sheet*`, `Textarea` (ui-kit), `toast`

### TemplatesPage
- **Path:** `apps/creative-app/src/app/pages/TemplatesPage.tsx`
- **Kind:** page-level
- **Purpose:** Catalog of creative templates (ad/social/email/lander/content) with family filters and preview.
- **Props:** `none`
- **Variants/State:** `TemplateFamily` filter order
- **Uses:** `Badge`, `Button`, `Card*` (ui-kit), CreativePageKit components

### WritersRoomPage
- **Path:** `apps/creative-app/src/app/pages/WritersRoomPage.tsx`
- **Kind:** page-level
- **Purpose:** Content-concept ideation board (entertainment/education/news/advertising) with AI blog-concept drafting.
- **Props:** `none`
- **Variants/State:** `ConceptCategory` lanes
- **Uses:** `Badge`, `Button`, `Card*`, `Input`, `Textarea` (ui-kit), `CreativeSurfaceStatusNotice`, `generateCreativeCopy`

#### apps/creative-app/src/app/preferences and route-components

### CreativeWorkspacePreferencesProvider (provider.tsx)
- **Path:** `apps/creative-app/src/app/preferences/provider.tsx`
- **Kind:** context/provider
- **Purpose:** React context provider managing creative workspace preferences (theme, density, motion, quality-gate) synced to storage and shared theme events.
- **Props:** `{ children: ReactNode }` (provider component); context value includes `preferences`, `resolvedTheme`, `setThemePreference`, `setDensity`, `setMotionEnabled`, `setQualityGateEnabled`, `updatePreferences`
- **Variants/State:** `AppTheme`/`ThemePreference` resolution, `CreativeDensityPreference`
- **Uses:** `@wa-aas/app-shell/theme/sharedTheme` helpers, local `./runtime` preference storage helpers

### CreativeRouteLoadingState (WorkspaceRouteLoadingPanel/Screen/State config)
- **Path:** `apps/creative-app/src/app/route-components/CreativeRouteLoadingState.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Defines the creative workspace's route-loading theme/config (eyebrow text, retry/slow/stalled messages, loading steps) consumed by shared workspace loading panels.
- **Props:** `none` (exports config objects `creativeLoadingTheme`, `creativeWorkspaceLoadingConfig`)
- **Variants/State:** —
- **Uses:** `WorkspaceRouteLoadingPanel`, `WorkspaceRouteLoadingScreen`, `WorkspaceRouteLoadingState`, `createWorkspaceRouteLoadingConfig` (@wa-aas/app-shell)

#### apps/creative-app/src/app/recreate

### RecreateLibraryRoutePage
- **Path:** `apps/creative-app/src/app/recreate/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route rendering the `RecreateLibraryPage` — a report/demo library for pulled site and template references.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `RecreateLibraryPage` (../features/recreate)

- **ShopifyReportAdvancedDupeRecreatePage** `apps/creative-app/src/app/recreate/2026-05-27T20-39-29-857Z_advanced_dupe/page.next.tsx` — iframes a captured Shopify Editions landing-page snapshot for recreation reference _(mirror/variant copy)_
- **ShopifyReportAdvancedDupeRecreatePage** `apps/creative-app/src/app/recreate/2026-05-27T23-31-32-468Z_advanced_dupe/page.next.tsx` — iframes a captured Shopify Editions landing-page snapshot for recreation reference _(mirror/variant copy)_
- **ShopifyReportAdvancedDupeRecreatePage** `apps/creative-app/src/app/recreate/2026-05-28T00-04-07-764Z_advanced_dupe/page.next.tsx` — iframes a captured Shopify Editions landing-page snapshot for recreation reference _(mirror/variant copy)_
