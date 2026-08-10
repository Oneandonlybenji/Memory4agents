<!-- bucket 0030 -->

#### apps/creative-app/browser-smoke

### PaletteDragHarness (BuilderPaletteDrag.browser-entry)
- **Path:** `apps/creative-app/browser-smoke/BuilderPaletteDrag.browser-entry.tsx`
- **Kind:** react
- **Purpose:** Standalone browser-smoke entry that mounts a real BuilderProvider/ComponentPanel/Canvas pair inside a DnD/QueryClient harness and dumps builder state to a `<pre>` for a Playwright test to read.
- **Props:** `none` (mounts to `#palette-drag-root`)
- **Variants/State:** Sets `window.__creativePaletteDragMounted` after mount; renders live `builder.elements`/history JSON for assertions.
- **Uses:** `BuilderProvider`/`useBuilder`, `Canvas`, `ComponentPanel` (landing-page-builder), `DndProvider`/`HTML5Backend`, `QueryClientProvider`.

### BuilderPaletteDrag browser test
- **Path:** `apps/creative-app/browser-smoke/BuilderPaletteDrag.browser.test.tsx`
- **Kind:** util-with-jsx (test harness, not a UI component)
- **Purpose:** Bun-build-bundles the palette-drag entry, serves it via Playwright-intercepted route, and asserts a drag-drop of a Hero palette item onto the canvas updates builder state/history.
- **Props:** `none`
- **Variants/State:** Builds an in-memory esm bundle with stubs for telemetry/project/asset storage; drives `chromium` headless.
- **Uses:** `bun:test`, `@playwright/test`, `Bun.build`.

### ParityHarness (BuilderPublicParity.browser-entry)
- **Path:** `apps/creative-app/browser-smoke/BuilderPublicParity.browser-entry.tsx`
- **Kind:** react
- **Purpose:** Mounts the builder's `ElementRenderer` next to the public `CreativeLandingPageRenderer` with a fixed set of sample elements (heading/text/image/button) to visually/DOM-compare editor output vs public rendering parity across viewport widths.
- **Props:** `none` (mounts to `#parity-root`)
- **Variants/State:** `viewportForWidth` helper picks responsive breakpoints; toggles rendering mode/viewport via internal state; sets `window.__creativeParityMounted`.
- **Uses:** `BuilderProvider`/`useBuilder`, `ElementRenderer`, `CreativeLandingPageRenderer` (app-shell-app public-ui), `QueryClientProvider`.

### BuilderPublicParity browser test
- **Path:** `apps/creative-app/browser-smoke/BuilderPublicParity.browser.test.tsx`
- **Kind:** util-with-jsx (test harness)
- **Purpose:** Bundles the parity entry and runs Playwright assertions comparing builder-editor rendering to public landing-page rendering for parity regressions.
- **Props:** `none`
- **Variants/State:** Similar bundling/stub pattern to the palette-drag test.
- **Uses:** `bun:test`, `@playwright/test`, `Bun.build`.

#### apps/creative-app/creative_components (top level)

### ApiAccess
- **Path:** `apps/creative-app/creative_components/ApiAccess.tsx`
- **Kind:** react
- **Purpose:** Full API-key management page: usage stat cards, hourly usage bar chart, create-key panel with permission toggles, key list with reveal/copy/revoke/delete, and a quick API reference table.
- **Props:** `none` (self-contained, reads `useCreativeData()`)
- **Variants/State:** Local state for keys, visible key, create-panel open, new key name/permissions; animated via `motion`/`AnimatePresence`.
- **Uses:** `useCreativeData`, `creative-toast`, lucide icons, `creativeFieldMutedClass`.

### App / CreativeAppShell
- **Path:** `apps/creative-app/creative_components/App.tsx`
- **Kind:** react (top-level app shell / provider)
- **Purpose:** Root Creative app component: wraps workspace-preferences provider, builds the router lazily from an initial visitor-fingerprint snapshot, and lazily mounts the toaster after idle/timeout.
- **Props:** `{ initialPassiveSnapshot: PassiveVisitorFingerprintSnapshot }`
- **Variants/State:** `router` state populated via effect from `createCreativeRouter`; `showToaster` gated by `requestIdleCallback` or timeout fallback.
- **Uses:** `CreativeWorkspacePreferencesProvider`, `RouterProvider`, `createCreativeRouter`, `CreativeRouteLoadingState`, `StableLoadingFallback`, `CreativeToaster` (lazy), `MotionConfig`.

### AudienceBuilder
- **Path:** `apps/creative-app/creative_components/AudienceBuilder.tsx`
- **Kind:** react (page-level container)
- **Purpose:** Orchestrates the audience-builder workflow (rules/overlap/lookalike/forecast tabs), computing reach/impression/CPM estimates client-side and saving via `useCreativeWriteMutations`.
- **Props:** `none`
- **Variants/State:** Tab state, rule groups (with AND/OR group logic), drag-reorder of conditions via refs, lookalike slider/source, overlap selection.
- **Uses:** `AudienceBuilderHeader`, `AudienceBuilderTabs`, `AudienceNameField`, `RulesEditor`, `OverlapAnalysisPanel`, `LookalikeBuilderPanel`, `ForecastPanel`, `EstimatePanel`, `useCreativeWriteMutations`.

### AuditLog
- **Path:** `apps/creative-app/creative_components/AuditLog.tsx`
- **Kind:** react (page-level)
- **Purpose:** Renders a filterable/searchable audit trail of workspace activity with category icons, severity badges, and tone-coded action labels.
- **Props:** `none` (reads `useCreativeData()`)
- **Variants/State:** Search query, category filter, severity filter local state; per-entry animated list via `motion`.
- **Uses:** `useCreativeData`, `creative-toast`, `creativeFieldClass`, lucide icons, `cn` from `@wa-aas/ui-kit`.

### CampaignDetail
- **Path:** `apps/creative-app/creative_components/CampaignDetail.tsx`
- **Kind:** react (page-level container)
- **Purpose:** Campaign detail workspace with tabbed sub-views (overview, ad groups, activity, A/B tests), live impression/click simulation, and campaign relationship context.
- **Props:** `none` (route param `id` via `useParams`)
- **Variants/State:** `tab` state, live campaign metrics ticking, expanded ad-group id; tabs animate with `AnimatePresence`.
- **Uses:** `CampaignOverviewTab`, `CampaignAdGroupsTab`, `CampaignActivityTab`, `CampaignAbTestsTab`, `CampaignDetailHeader`, `CampaignDetailTabs`, `CampaignBudgetProgress`, `useCampaignActions`, `useCampaignById`, `useCreativeWriteMutations`.

### CampaignWizard
- **Path:** `apps/creative-app/creative_components/CampaignWizard.tsx`
- **Kind:** react (page-level multi-step wizard)
- **Purpose:** Multi-step campaign creation wizard (objective → budget/schedule → audience → placement → creative → review) that assembles `CampaignData` and launches/creates a campaign, reporting platform events and onboarding activation.
- **Props:** `none`
- **Variants/State:** Step index/state machine driving `ObjectiveStep`/`BudgetScheduleStep`/`AudienceStep`/`PlacementStep`/`CreativeStep`/`ReviewStep`; loading state while launching.
- **Uses:** wizard-steps components, `CreativeSurfaceStatusNotice`, `createCampaignFromWizardData`, `useCreativeWriteMutations`, `activateOnboarding`, `motion`/`AnimatePresence`.

### CreativeCommandPalette
- **Path:** `apps/creative-app/creative_components/CreativeCommandPalette.tsx`
- **Kind:** react
- **Purpose:** Cmd-K style global command palette for the Creative app — searches pages/campaigns/creatives/audiences/assets and actions, with a mobile trigger button and hotkey binding.
- **Props:** `{ menusReady?: boolean }`
- **Variants/State:** `open` state, `useHotkey` binding to toggle; builds `items` via `useMemo` from route catalog + query data.
- **Uses:** `WorkspaceCommandPalette` (`@wa-aas/app-shell`), `useHotkey`, `getCreativeDataQueryOptions`, asset/audience/creative deep-link helpers, `getCreativeCatalogRoutes`.

### CreativePageKit
- **Path:** `apps/creative-app/creative_components/CreativePageKit.tsx`
- **Kind:** react (shared local UI-kit / primitives file, multiple exports)
- **Purpose:** Local building-block library for Creative pages: page intro header, metric grid, toolbar surface, filter chips/pill groups, search field, view toggle, selection toggle, clear-filters button, and empty state — used across asset/audience/campaign pages.
- **Props:** Each export has its own prop shape, e.g. `CreativePageIntro({ eyebrow?, eyebrowIcon?, title, description, actions?, className? })`; others similar with `children`/callback props — see file for the full set (`CreativeMetricGrid`, `CreativeToolbarSurface`, `CreativeFilterChip`, `CreativeFilterPillGroup`, `CreativeSearchField`, `CreativeViewToggle`, `CreativeSelectionToggleButton`, `CreativeClearFiltersButton`, `CreativeToolbarInfoChip`, empty-state component).
- **Variants/State:** Stateless presentational components.
- **Uses:** `Input`, `cn` (`@wa-aas/ui-kit`), `creativeFieldMutedClass`, lucide icons (`CheckSquare`, `Search`, `Square`).

### CreativeStudio (re-export)
- **Path:** `apps/creative-app/creative_components/CreativeStudio.tsx`
- **Kind:** util (barrel re-export)
- **Purpose:** One-line re-export of `CreativeStudio` from `@/app/features/creatives/studio-page`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@/app/features/creatives/studio-page`.

### CreativeSurfaceStatusNotice
- **Path:** `apps/creative-app/creative_components/CreativeSurfaceStatusNotice.tsx`
- **Kind:** react
- **Purpose:** Currently a no-op stub component (always returns `null`) despite accepting title/description props — placeholder for a surface status banner.
- **Props:** `{ title?: string; description: string }`
- **Variants/State:** None; always renders nothing.
- **Uses:** —

### Layout (Creative)
- **Path:** `apps/creative-app/creative_components/Layout.tsx`
- **Kind:** layout
- **Purpose:** Top-level Creative app shell layout: theme application, responsive sidebar/topbar composition, mobile nav overlay, department chat panel, workspace bootstrap/reconnect event reporting, and `<Outlet/>` for routed pages.
- **Props:** likely `none` (route layout, uses hooks internally) — consumes context/hooks rather than explicit props.
- **Variants/State:** Tracks theme, responsive breakpoints (tablet/desktop-large media queries), mobile nav open/close, workspace connectivity mode.
- **Uses:** `Sidebar`, `TopBar`, `CreativeCurrentUserProvider`, `CreativeDateRangeProvider`, `CreativeDataProvider`, `DepartmentChatPanel`, `CreativeWorkspaceErrorPanel`/`CreativeWorkspaceLoadingPanel`, `useCreativeWorkspaceShell`, `useMobileNavigationOverlay`.

### Sidebar (Creative)
- **Path:** `apps/creative-app/creative_components/Sidebar.tsx`
- **Kind:** react (navigation component)
- **Purpose:** Collapsible/foldered Creative app sidebar nav with active-state accent rail styling, grouped nav sections, and mobile close button.
- **Props:** `{ collapsed?: boolean; menusReady?: boolean; workspaceMode?: "live"|"offline"; onToggle?: () => void; onClose?: () => void; closeButtonRef?: Ref<HTMLButtonElement> }`
- **Variants/State:** Open/closed folder & group ids (persisted via `sidebar-model` helpers); active-item highlighting via `useLocation`.
- **Uses:** `LaunchpadBrand`, `getCreativeNavigationSections`, `sidebar-model` helpers, `getCreativeLabRuntimeConfig`, lucide icons.

### TeamManagement
- **Path:** `apps/creative-app/creative_components/TeamManagement.tsx`
- **Kind:** react (page-level)
- **Purpose:** Team roster management: role tiles (admin/editor/viewer) with descriptions, invite flow, per-member edit/delete, search/filter via `useEntityFilter`.
- **Props:** `none` (reads `useCreativeData()`)
- **Variants/State:** members list, invite panel open/email/role, editing member id; role config table drives icon/tone per role.
- **Uses:** `useCreativeData`, `useEntityFilter`, `creative-toast`, `creativeFieldClass`/`creativeFieldMutedClass`, lucide icons, `motion`/`AnimatePresence`.

### TopBar (Creative)
- **Path:** `apps/creative-app/creative_components/TopBar.tsx`
- **Kind:** react (header component)
- **Purpose:** Workspace top header: mobile menu trigger, page title with status chips, `CreativeCommandPalette`, primary action button, theme toggle, date-range control.
- **Props:** `{ menusReady?: boolean; workspaceMode?: "live"|"offline"; onMenuClick?: () => void; theme: AppTheme; nextTheme: AppTheme; onThemeToggle: () => void }`
- **Variants/State:** Header-local date range via `useCreativeDateRange`.
- **Uses:** `CreativeCommandPalette`, `LaunchpadBrand`, `getCreativeShellPrimaryAction`, `getCreativeDataQueryOptions`, `getCreativePageLabel`, `date-range-context`.

#### apps/creative-app/creative_components/asset_components

### AssetBulkActionsBar
- **Path:** `apps/creative-app/creative_components/asset_components/AssetBulkActionsBar.tsx`
- **Kind:** react
- **Purpose:** Sticky action bar shown when assets are selected, offering queue-for-testing, approve, archive, and clear-selection actions.
- **Props:** `{ selectedCount: number; onApprove: () => void; onArchive: () => void; onClear: () => void; onQueueForTesting: () => void }`
- **Variants/State:** Renders `null` when `selectedCount <= 0`.
- **Uses:** `Button` (`@wa-aas/ui-kit`), lucide icons.

### AssetDetailPanel
- **Path:** `apps/creative-app/creative_components/asset_components/AssetDetailPanel.tsx`
- **Kind:** react
- **Purpose:** Slide-over detail sheet for a single marketing asset: preview, metadata grid, performance block, placement chips, and status transition actions.
- **Props:** `{ asset: MarketingAssetRecord | null; onClose: () => void; onOpenBrief: (asset) => void; onSetStatus: (assetId, status) => void; onUpdateAssetStatus: (assetId) => void }`
- **Variants/State:** Sheet open/closed driven by `asset !== null`.
- **Uses:** `Sheet`/`SheetContent`/etc (`@wa-aas/ui-kit`), `AssetMetaGrid`/`PerformanceBlock`/`PlacementChips` (from `AssetGrid`), `AssetPreview`, `asset-library` helpers.

### AssetGrid (+ AssetMetaGrid, PerformanceBlock, PlacementChips)
- **Path:** `apps/creative-app/creative_components/asset_components/AssetGrid.tsx`
- **Kind:** react
- **Purpose:** Grid-card layout of marketing assets with per-card selection toggle, quick-open, and status update action; also exports shared sub-pieces (`AssetMetaGrid`, `PerformanceBlock`, `PlacementChips`) reused by the detail panel.
- **Props:** `{ assets: MarketingAssetRecord[]; selectedSet: Set<number>; onOpenAsset, onToggleSelection, onUpdateAssetStatus }`
- **Variants/State:** Stateless; driven by parent-owned selection set.
- **Uses:** `AssetPreview`, `asset-library` (`getStatusActionLabel`), `formatNumber`, `Button`.

### AssetLibraryFilters
- **Path:** `apps/creative-app/creative_components/asset_components/AssetLibraryFilters.tsx`
- **Kind:** react (toolbar)
- **Purpose:** Asset library toolbar: search field, status/type filter chips, grid/list view toggle, select-all, and clear-filters, plus concept/placement coverage indicators.
- **Props:** `{ activeConcepts, allFilteredSelected, placementCoverage, searchQuery, selectedStatus, selectedType, view, onClearFilters, onSearchQueryChange, ... }` (full callback set for filter/view state changes)
- **Variants/State:** `view: "grid" | "list"` type; all state lifted to parent.
- **Uses:** `CreativePageKit` primitives (`CreativeClearFiltersButton`, `CreativeFilterChip`, `CreativeFilterPillGroup`, `CreativeSearchField`, `CreativeSelectionToggleButton`, `CreativeToolbarInfoChip`, `CreativeToolbarSurface`, `CreativeViewToggle`), `asset-library` `typeConfig`.

### AssetLibraryHeader
- **Path:** `apps/creative-app/creative_components/asset_components/AssetLibraryHeader.tsx`
- **Kind:** react
- **Purpose:** Page header for the Assets library with eyebrow label, title/description, and "Naming Rules"/create-asset action buttons.
- **Props:** `{ onCreateAsset: () => void; onOpenNamingRules: () => void }`
- **Variants/State:** —
- **Uses:** `Button` (`@wa-aas/ui-kit`), lucide icons (`FolderOpen`, `Plus`, `Tag`).

### AssetLibraryMix
- **Path:** `apps/creative-app/creative_components/asset_components/AssetLibraryMix.tsx`
- **Kind:** react
- **Purpose:** Coverage/mix summary cards showing per-type asset counts alongside approved/testing/CTR stats.
- **Props:** `{ assets: MarketingAssetRecord[]; approvedAssets: number; averageCtr: number; placementCoverage: number; testingAssets: number }`
- **Variants/State:** Derives per-type coverage cards via `Object.entries(typeConfig)`.
- **Uses:** `Card`/`CardContent`/`CardHeader`/`CardTitle` (`@wa-aas/ui-kit`), `formatNumber`, `asset-library` (`defaultPlacements`, `typeConfig`).

### AssetListTable
- **Path:** `apps/creative-app/creative_components/asset_components/AssetListTable.tsx`
- **Kind:** react
- **Purpose:** Table/list view (with mobile card fallback) of marketing assets with select-all, per-row selection, open, and status-update actions.
- **Props:** `{ allFilteredSelected, assets, selectedSet, onOpenAsset, onToggleSelectAllFiltered, onToggleSelection, onUpdateAssetStatus }`
- **Variants/State:** Responsive: card list on mobile (`md:hidden`), table otherwise.
- **Uses:** `AssetPreview`, `asset-library` (`getStatusActionLabel`, `statusStyles`, `typeConfig`), `formatNumber`, `Button`.

### AssetNamingBuilder
- **Path:** `apps/creative-app/creative_components/asset_components/AssetNamingBuilder.tsx`
- **Kind:** react (form)
- **Purpose:** Form for building a standardized asset name from type/concept/variant/version fields plus a note, with save-pattern and create-asset actions.
- **Props:** `{ assetType, concept, generatedAssetName, note, variant, version, onAssetTypeChange, onConceptChange, onCreateAsset, onNoteChange, onSaveNamingPattern, onVariantChange, onVersionChange }`
- **Variants/State:** Fully controlled by parent.
- **Uses:** `Button`, `Card`/`CardContent`/`CardHeader`/`CardTitle`, `Input`, `Textarea` (`@wa-aas/ui-kit`), `marketingAssetNamingTemplate`, `asset-library` helpers.

### AssetPreview
- **Path:** `apps/creative-app/creative_components/asset_components/AssetPreview.tsx`
- **Kind:** react
- **Purpose:** Renders a type-aware visual preview tile for a marketing asset (image/video/sound waveform/etc.) with gradient background keyed off asset type accent color.
- **Props:** `{ asset: MarketingAssetRecord }`
- **Variants/State:** Type-specific rendering branch (e.g. sound waveform bars for audio assets).
- **Uses:** `asset-library` (`statusStyles`, `typeConfig`), lucide icons (`ArrowUpRight`, `Video`, `Volume2`).

### AssetStatsCards
- **Path:** `apps/creative-app/creative_components/asset_components/AssetStatsCards.tsx`
- **Kind:** react
- **Purpose:** KPI card row summarizing total/approved/testing asset counts and average CTR.
- **Props:** `{ totalAssets: number; approvedAssets: number; testingAssets: number; averageCtr: number }`
- **Variants/State:** Stateless.
- **Uses:** `formatNumber`, lucide icons (`Activity`, `BarChart3`, `CheckCircle2`, `FolderOpen`).

#### apps/creative-app/creative_components/audience-builder

### AttributePickers
- **Path:** `apps/creative-app/creative_components/audience-builder/AttributePickers.tsx`
- **Kind:** react
- **Purpose:** Expandable "Netflix 1P Data Layers" catalog picker letting users add targeting rule conditions from categorized attribute lists.
- **Props:** `{ expandedCatalog: string | null; ruleGroups: RuleGroup[]; onAddCondition, onSetExpandedCatalog }`
- **Variants/State:** Category expand/collapse driven by `expandedCatalog`; `AnimatePresence` for expand transitions.
- **Uses:** `dataCatalog` (`audience-builder-data`), `creative-toast`, lucide icons.

### AudienceBuilderHeader
- **Path:** `apps/creative-app/creative_components/audience-builder/AudienceBuilderHeader.tsx`
- **Kind:** react
- **Purpose:** Header for the Audience Builder page with back button, title/subtitle, and Save action.
- **Props:** `{ onBack: () => void; onSave: () => void }`
- **Variants/State:** —
- **Uses:** lucide icons (`ArrowLeft`, `CheckCircle`).

### AudienceBuilderTabs
- **Path:** `apps/creative-app/creative_components/audience-builder/AudienceBuilderTabs.tsx`
- **Kind:** react
- **Purpose:** Horizontal tab strip (rules/overlap/lookalike/forecast) for switching Audience Builder views.
- **Props:** `{ tabs: BuilderTabConfig[]; activeTab: BuilderTab; onTabChange: (tab) => void }`
- **Variants/State:** Active-tab styling.
- **Uses:** `BuilderTab`/`BuilderTabConfig` types.

### AudienceNameField
- **Path:** `apps/creative-app/creative_components/audience-builder/AudienceNameField.tsx`
- **Kind:** react
- **Purpose:** Labeled text input for naming the audience being built.
- **Props:** `{ audienceName: string; onAudienceNameChange: Dispatch<SetStateAction<string>> }`
- **Variants/State:** Controlled input.
- **Uses:** `creativeFieldMutedClass`.

### EstimatePanel
- **Path:** `apps/creative-app/creative_components/audience-builder/EstimatePanel.tsx`
- **Kind:** react (sidebar panel)
- **Purpose:** Sticky "Live Estimate" sidebar showing reach/impressions/CPM figures and the active-rules summary while building an audience.
- **Props:** `{ ruleGroups, totalConditions, estimatedReach, estimatedImpressions, estimatedCPM, reachMultiplier, formatNumber }`
- **Variants/State:** —
- **Uses:** `SegmentSummary`, `motion`, lucide `Target`.

### ForecastPanel
- **Path:** `apps/creative-app/creative_components/audience-builder/ForecastPanel.tsx`
- **Kind:** react
- **Purpose:** "Audience Forecast" tab content visualizing projected reach/impressions/CPM/rule-group impact, with an empty state when no conditions exist.
- **Props:** `{ totalConditions, estimatedReach, estimatedImpressions, estimatedCPM, reachMultiplier, ruleGroupCount, formatNumber }`
- **Variants/State:** Empty-state branch when `totalConditions === 0`.
- **Uses:** `motion`, lucide icons (`BarChart3`, `DollarSign`, `Eye`, `GitBranch`, `Info`, `SlidersHorizontal`, `Target`).

### LogicToggle
- **Path:** `apps/creative-app/creative_components/audience-builder/LogicToggle.tsx`
- **Kind:** react
- **Purpose:** Small pill toggle button switching a rule group's logic between AND/OR.
- **Props:** `{ logic: LogicOp; onChange: (logic: LogicOp) => void }`
- **Variants/State:** Two visual states (AND vs OR coloring).
- **Uses:** `LogicOp` type only.

### LookalikeBuilderPanel
- **Path:** `apps/creative-app/creative_components/audience-builder/LookalikeBuilderPanel.tsx`
- **Kind:** react
- **Purpose:** "Lookalike Audience Builder" tab: source-segment selector and similarity slider producing reach/match-rate estimates.
- **Props:** `{ lookalikeSource, lookalikeSlider, lookalikeReach, lookalikeMatch, onLookalikeSourceChange, onLookalikeSliderChange }`
- **Variants/State:** Slider-driven.
- **Uses:** `overlapSegments` (mock data), `creativeFieldMutedClass`/`creativeRangeClass`, `formatNum`, `motion`, lucide icons.

### OverlapAnalysisPanel
- **Path:** `apps/creative-app/creative_components/audience-builder/OverlapAnalysisPanel.tsx`
- **Kind:** react
- **Purpose:** "Overlap" tab: lets users select 2+ segments and computes combined reach/overlap size/overlap rate, rendering a Venn diagram.
- **Props:** `{ selectedOverlap: string[]; onSelectedOverlapChange: Dispatch<SetStateAction<string[]>> }`
- **Variants/State:** Overlap stats computed only when ≥2 segments selected.
- **Uses:** `VennDiagram`, `overlapSegments`, `formatNum`, `creative-toast`, `motion`.

### RulePill
- **Path:** `apps/creative-app/creative_components/audience-builder/RulePill.tsx`
- **Kind:** react
- **Purpose:** Draggable pill representing one targeting rule condition, with category icon, remove button, and drag-start handoff for reordering.
- **Props:** `{ condition: RuleCondition; onRemove: () => void; onDragStart: (event) => void }`
- **Variants/State:** Draggable (`draggable`, `onDragStartCapture`); animated mount/unmount via `motion`.
- **Uses:** `dataCatalog`, lucide icons (`GripVertical`, `Target`, `X`).

### RulesEditor
- **Path:** `apps/creative-app/creative_components/audience-builder/RulesEditor.tsx`
- **Kind:** react
- **Purpose:** "Rules" tab: renders rule groups with AND/OR logic toggles, drag-and-drop condition pills, add-condition catalog picker, and add/remove group controls.
- **Props:** `{ expandedCatalog, groupLogic, ruleGroups, onAddCondition, onAddGroup, onDrop, onDragStart, onRemoveCondition, onRemoveGroup, onSetExpandedCatalog, onSetGroupLogic, onToggleGroupLogic }`
- **Variants/State:** Delegates most local UI state to parent; animates additions via `AnimatePresence`.
- **Uses:** `AttributePickers`, `LogicToggle`, `RulePill`, lucide icons (`Plus`, `Trash2`).

### SegmentSummary
- **Path:** `apps/creative-app/creative_components/audience-builder/SegmentSummary.tsx`
- **Kind:** react
- **Purpose:** Compact scrollable list of all active rule conditions across groups, shown in the estimate sidebar.
- **Props:** `{ ruleGroups: RuleGroup[] }`
- **Variants/State:** Stateless.
- **Uses:** `RuleGroup` type only.

### VennDiagram
- **Path:** `apps/creative-app/creative_components/audience-builder/VennDiagram.tsx`
- **Kind:** react
- **Purpose:** SVG-based 2–3-circle Venn diagram visualizing selected audience segment overlap, with gradient fills per segment.
- **Props:** `{ segments: { name: string; color: string; size: number }[]; formatNumber: (value: number) => string }`
- **Variants/State:** Renders `null` for zero segments; supports up to 3 displayed circles.
- **Uses:** `motion` (`motion/react`).
