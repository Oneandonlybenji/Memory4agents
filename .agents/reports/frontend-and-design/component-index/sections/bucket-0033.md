<!-- bucket 0033 -->

#### apps/creative-app/src/app/features/landing-page-builder/components/builder

### PageSelector
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/PageSelector.tsx`
- **Kind:** react
- **Purpose:** Dropdown page switcher for the landing-page builder — create, rename, duplicate, delete pages within a project.
- **Props:** `none`
- **Variants/State:** open/closed dropdown, inline rename editing, per-page context menu
- **Uses:** `useBuilder` (BuilderContext), lucide-react icons

### PreviewOverlay
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/PreviewOverlay.tsx`
- **Kind:** react
- **Purpose:** Full-screen preview modal for the builder canvas with a viewport switcher (wide/desktop/tablet/mobile).
- **Props:** `none`
- **Variants/State:** viewport size toggle, mobile-screen auto-simplification
- **Uses:** `useBuilder`, `ElementRenderer`, `useScreenSize`

### ProjectSeoModal
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/ProjectSeoModal.tsx`
- **Kind:** react
- **Purpose:** Modal for editing project SEO metadata (title, description, slug, OG image) with AI copy/image generation.
- **Props:** `{ isOpen: boolean; onClose: () => void }`
- **Variants/State:** loading state for AI generation, slugify helper
- **Uses:** `useBuilder`, `FocusTrap`, `useGenerateMarketingImage`, creative copy-generation API; internal `Field` subcomponent

### PropertiesPanel
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/PropertiesPanel.tsx`
- **Kind:** react
- **Purpose:** Large right-side inspector panel for editing a selected canvas element's style/content/animation properties (colors, fonts, images, AI image generation).
- **Props:** `{ isMobileDrawer?: boolean }`
- **Variants/State:** mobile drawer mode, style presets library toggle, asset library modal, color picker popovers
- **Uses:** `useBuilder`, `EnhancedColorPicker`, `StylePresetsLibrary`, `AssetLibraryModal`, `PanelSkeleton`, `useGenerateMarketingImage`; local `ColorInput` subcomponent

### PublishDropdown
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/PublishDropdown.tsx`
- **Kind:** react
- **Purpose:** Dropdown for publishing/republishing/unpublishing a landing page project and managing custom domains.
- **Props:** `{ isOpen: boolean; onClose: () => void; onExport: () => void; projectId: string | null; onBeforePublish?: () => Promise<void> }`
- **Variants/State:** publish status (Draft/Published/Changes Pending/Unpublished), domain verification flow
- **Uses:** `projectStorage` API, `ConfirmationDialog`, `FocusTrap`, `announce`, telemetry helpers

### QuickActionsDropdown
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/QuickActionsDropdown.tsx`
- **Kind:** react
- **Purpose:** Overflow-menu dropdown (command palette, duplicate page, export, grid/rulers toggle, clear canvas) for the builder toolbar.
- **Props:** `{ onExport: () => void; onOpenCommandPalette: () => void; onOpenShortcuts: () => void }`
- **Variants/State:** open/closed, clear-canvas confirmation dialog
- **Uses:** `useBuilder`, `ConfirmationDialog`

### QuickAddMenu
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/QuickAddMenu.tsx`
- **Kind:** react
- **Purpose:** Fuzzy-search command palette for quickly adding a new element type to the canvas.
- **Props:** `{ isOpen: boolean; onClose: () => void }`
- **Variants/State:** search query, keyboard-selected index
- **Uses:** `useBuilder`, `ELEMENT_CONFIGS`, `FocusTrap`, `announce`, `useHotkey`

### SaveIndicator
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/SaveIndicator.tsx`
- **Kind:** react
- **Purpose:** Small status badge showing saving/unsaved/saved-with-timestamp state for the builder.
- **Props:** `none`
- **Variants/State:** saving | unsaved | saved(timeAgo)
- **Uses:** `useBuilder`, lucide-react icons

### StylePresetsLibrary
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/StylePresetsLibrary.tsx`
- **Kind:** react
- **Purpose:** Gallery of predefined visual style presets (glass card, gradient button, neon button, gradient background, etc.) that can be applied to a selected element.
- **Props:** `{ onApplyPreset: (preset: StylePreset) => void; onClose: () => void }` (also exports `StylePreset` type)
- **Variants/State:** category filter (cards/buttons/backgrounds/effects), search
- **Uses:** lucide-react icons only

### TemplateModal
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/TemplateModal.tsx`
- **Kind:** react
- **Purpose:** Full template picker modal for starting a new landing page from a category-tagged template gallery with mini previews.
- **Props:** `none`
- **Variants/State:** category filter, search, difficulty labels, screen-size responsive layout
- **Uses:** `useBuilder`, `useCreativeData`/`useCreativeDataQuery`, `getRuntimeBuilderTemplates`, `useScreenSize`

### Toolbar
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/Toolbar.tsx`
- **Kind:** react
- **Purpose:** Top toolbar for the builder — undo/redo, viewport switch, preview, save, publish, templates, asset library, project list, command palette, SEO modal triggers.
- **Props:** `{ onToggleLeft?: () => void; onToggleRight?: () => void; onOpenShortcuts?: () => void }`
- **Variants/State:** many modal/dropdown open states (command palette, export, quick actions, project list, publish, asset library, launch ops, SEO)
- **Uses:** `useBuilder`, `useHotkey`, `useScreenSize`, `CommandPalette`, `EnhancedExportModal`, `QuickActionsDropdown`, `ToolbarSkeleton`, `SaveIndicator`, `ProjectListModal`, `PublishDropdown`, `AssetLibraryModal`, `ConfirmationDialog`, `LaunchOperationsModal`, `ProjectSeoModal`

### ProjectListModal
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/ProjectListModal.tsx`
- **Kind:** react
- **Purpose:** Modal listing saved landing-page projects (including Client Success site imports) with load/rename/duplicate/delete/import/export.
- **Props:** `{ isOpen: boolean; onClose: () => void; onLoadProject: (projectId: string) => Promise<void>; onCreateNew: () => void; currentProjectId: string | null }`
- **Variants/State:** search filter, per-project loading/renaming
- **Uses:** `projectStorage` API, `FocusTrap`, `announce`, `ConfirmationDialog`, `CLIENT_SUCCESS_SITES` registry, `Badge` (ui-kit)

#### apps/creative-app/.../builder/accessibility

### FocusTrap
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/accessibility/FocusTrap.tsx`
- **Kind:** react
- **Purpose:** Traps keyboard focus within its children (for modals/dropdowns), restores previously-focused element, supports Escape callback.
- **Props:** `{ children: ReactNode; active?: boolean; initialFocus?: HTMLElement | null | RefObject<HTMLElement | null>; onEscape?: () => void }`
- **Variants/State:** active/inactive
- **Uses:** —

### ScreenReaderAnnouncer
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/accessibility/ScreenReaderAnnouncer.tsx`
- **Kind:** react + util (also exports `announce()` helper)
- **Purpose:** Renders ARIA live regions (polite/assertive) and listens for a custom `screen-reader-announce` window event to surface transient a11y announcements.
- **Props:** `none`
- **Variants/State:** queued announcements auto-removed after 1s
- **Uses:** —

### useRovingTabIndex
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/accessibility/useRovingTabIndex.tsx`
- **Kind:** hook
- **Purpose:** Implements roving-tabindex keyboard navigation (arrow keys/home/end) across a list of focusable items.
- **Props:** `(itemCount: number, { orientation?, loop?, onSelect? })`
- **Variants/State:** orientation horizontal/vertical/both, loop toggle
- **Uses:** —

#### apps/creative-app/.../builder/ux

### ErrorBoundary
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/ux/ErrorBoundary.tsx`
- **Kind:** react (class component) + util
- **Purpose:** Catches render errors in the builder, shows a fallback UI with expandable error details and a "copy error report" action; also exports an `ErrorState` presentational component.
- **Props:** `{ children: ReactNode; fallback?: ReactNode; onError?: (error, errorInfo) => void }`
- **Variants/State:** hasError, showDetails, reportStatus (idle/copied/failed)
- **Uses:** lucide-react icons

### Skeleton / PanelSkeleton / LayersSkeleton / ComponentsSkeleton / CanvasSkeleton / ToolbarSkeleton
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/ux/SkeletonLoading.tsx`
- **Kind:** react (multiple named exports)
- **Purpose:** Animated shimmer skeleton placeholders for the builder's panels/canvas/toolbar while loading.
- **Props:** `Skeleton: { className?: string; animate?: boolean }`; other exports take no props
- **Variants/State:** shimmer animation via `motion/react`
- **Uses:** `motion` from motion/react

### LandingPageBuilderPage
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/page.tsx`
- **Kind:** page-level
- **Purpose:** Top-level landing-page-builder route composing canvas, toolbar, panels, drag-and-drop providers, hotkeys, and mobile drawers.
- **Props:** `none` (route component)
- **Variants/State:** left/right mobile drawer open state, DnD backend (HTML5 vs Touch)
- **Uses:** `BuilderProvider`, `Canvas`, `ComponentPanel`, `DragPreviewLayer`, `HotkeyShortcutsDialog`, `PreviewOverlay`, `PropertiesPanel`, `QuickAddMenu`, `TemplateModal`, `Toolbar`, `ScreenReaderAnnouncer`, `ErrorBoundary`, `useScreenSize`, react-dnd

#### apps/creative-app/src/app/features/live-streaming

### LiveStreamingPage
- **Path:** `apps/creative-app/src/app/features/live-streaming/live-streaming-page.tsx`
- **Kind:** page-level
- **Purpose:** Preview-stage `/creative/live-streaming` surface for managing live stream events/ingest across platforms; masks stream keys for security and gates publishing on provider connections.
- **Props:** `none` (route component)
- **Variants/State:** capability/status-driven UI per `CreativeLiveEventStatus`
- **Uses:** `Badge`, `Card`, `CardContent` (ui-kit), `CREATIVE_LIVE_PLATFORMS` contract types

#### apps/creative-app/src/app/features/marketing-content

### CreatePostModal / NewPost
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/create-post-modal.tsx`
- **Kind:** react
- **Purpose:** Modal to compose and schedule a new social media post (caption, images, platforms, date/time) with AI copy generation.
- **Props:** `{ isOpen: boolean; onClose: () => void; onSubmit: (post: NewPost) => void }`
- **Variants/State:** per-platform character-limit config, image upload
- **Uses:** `motion`/`AnimatePresence`, creative copy-generation API

### StatCard
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/stat-card.tsx`
- **Kind:** react
- **Purpose:** Small metric tile showing a title, value, and up/down percentage change with an icon.
- **Props:** `{ title: string; value: string; change: number; icon: LucideIcon; iconColor?: string; iconBg?: string }`
- **Variants/State:** positive vs negative change styling
- **Uses:** lucide-react icons

### Minimap
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/workflow/minimap.tsx`
- **Kind:** react (memoized)
- **Purpose:** Small overview map of the workflow canvas nodes/viewport, click-to-navigate.
- **Props:** `{ nodes: WorkflowNode[]; connections: Connection[]; viewport: {x,y,width,height}; canvasOffset: {x,y}; zoom: number; onNavigate: (x,y) => void }`
- **Variants/State:** —
- **Uses:** workflow `types` module

### NodeInspector
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/workflow/node-inspector.tsx`
- **Kind:** react
- **Purpose:** Side panel for editing the configurable fields of a selected workflow node (booleans/numbers/other), plus delete/close actions.
- **Props:** `{ node: WorkflowNode | null; onClose: () => void; onUpdate: (id, data) => void; onDelete: (id) => void }`
- **Variants/State:** field type–driven rendering (toggle/number/etc.)
- **Uses:** `NODE_TYPES`, `PORT_COLORS` workflow types, lucide-react icons

### NodePalette
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/workflow/node-palette.tsx`
- **Kind:** react
- **Purpose:** Searchable, category-grouped side palette of node types to add to the marketing-content workflow canvas.
- **Props:** `{ onAddNode: (typeId: string) => void; isOpen: boolean; onClose: () => void }`
- **Variants/State:** search filter, expanded/collapsed categories
- **Uses:** `NODE_TYPES`, `CATEGORIES` workflow types

### WorkflowConnections / BezierConnection / getPortPosition
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/workflow/workflow-connections.tsx`
- **Kind:** react (memoized) + util
- **Purpose:** Renders SVG bezier-curve connections between workflow nodes, including an in-progress "temp" connection while dragging.
- **Props:** `{ connections: Connection[]; nodes: WorkflowNode[]; tempConnection: {...} | null }`
- **Variants/State:** animated dashed line for temp connection
- **Uses:** workflow `types` module; exports `getPortPosition` helper

### WorkflowNodeComponent / getPortId / getNodeType
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/workflow/workflow-node.tsx`
- **Kind:** react (memoized)
- **Purpose:** Renders a single draggable workflow node box with input/output ports, icon, and selection state.
- **Props:** `{ node: WNode; selected: boolean; onSelect; onDragStart; onPortMouseDown; onPortMouseUp; zoom: number }`
- **Variants/State:** selected highlighting, port count-driven height
- **Uses:** workflow `types` module, lucide-react icons

### MarketingContentFrame / MarketingContentPage / MarketingContentCreatorsPage / MarketingContentInfluencersPage / MarketingContentAffiliatesPage / MarketingContentWorkflowsPage / (SettingsPage route wrapper)
- **Path:** `apps/creative-app/src/app/features/marketing-content/page.tsx`
- **Kind:** page-level (multiple route-wrapper exports)
- **Purpose:** Shell frame + tab navigation for the Marketing Content feature (Seeding/Creators/Influencers/Affiliates/Workflows/Settings) and one wrapper export per tab route.
- **Props:** `MarketingContentFrame: { children: React.ReactNode }`; others take none
- **Variants/State:** active-tab highlighting via `NavLink`
- **Uses:** `Affiliates`, `Creators`, `Influencers`, `Seeding`, `SettingsPage`, `Workflows` sub-pages

### Affiliates
- **Path:** `apps/creative-app/src/app/features/marketing-content/pages/affiliates.tsx`
- **Kind:** react (page-level)
- **Purpose:** Affiliate program dashboard — overview stats, affiliate links table, and payouts, with sorting/search.
- **Props:** `none`
- **Variants/State:** tab (overview/links/payouts), sortable columns, search
- **Uses:** mock-data module, `ImageWithFallback` (ui-kit/primitives)

### Creators
- **Path:** `apps/creative-app/src/app/features/marketing-content/pages/creators.tsx`
- **Kind:** react (page-level)
- **Purpose:** Creator roster dashboard — overview, roster list, and collaborations, with status/platform badges.
- **Props:** `none`
- **Variants/State:** tab (overview/roster/collaborations), sortable columns, search
- **Uses:** mock-data module, `ImageWithFallback`

### Influencers
- **Path:** `apps/creative-app/src/app/features/marketing-content/pages/influencers.tsx`
- **Kind:** react (page-level)
- **Purpose:** Influencer roster dashboard mirroring Creators — overview, roster, collaborations.
- **Props:** `none`
- **Variants/State:** tab (overview/roster/collaborations), sortable columns, search
- **Uses:** mock-data module, `ImageWithFallback`

### Seeding
- **Path:** `apps/creative-app/src/app/features/marketing-content/pages/seeding.tsx`
- **Kind:** react (page-level)
- **Purpose:** Product-seeding dashboard — campaigns, products, and shipments tracking with status configs and trend data.
- **Props:** `none`
- **Variants/State:** tab (overview/campaigns/products/shipments)
- **Uses:** mock-data module, `ImageWithFallback`

### SettingsPage
- **Path:** `apps/creative-app/src/app/features/marketing-content/pages/settings.tsx`
- **Kind:** react (page-level)
- **Purpose:** Account/brand settings form (brand name, email, timezone, notification toggles) for the marketing-content feature.
- **Props:** `none`
- **Variants/State:** local form state only, not persisted
- **Uses:** lucide-react icons

### Workflows
- **Path:** `apps/creative-app/src/app/features/marketing-content/pages/workflows.tsx`
- **Kind:** react (page-level)
- **Purpose:** Node-based visual workflow editor/canvas for marketing automation (triggers, content, processing, actions), with pan/zoom, a default demo workflow, palette, inspector, and minimap.
- **Props:** `none`
- **Variants/State:** zoom/pan, selected node, dragging connection state
- **Uses:** `WorkflowNodeComponent`, `WorkflowConnections`, `NodePalette`, `NodeInspector`, `Minimap`, `useHotkey`, `sonner` toast

#### apps/creative-app/src/app/features/product-copy

### ProductCopyGenerator
- **Path:** `apps/creative-app/src/app/features/product-copy/ProductCopyGenerator.tsx`
- **Kind:** react
- **Purpose:** Form-driven tool to generate AI product copy (title, description, bullets) and an accompanying product photo.
- **Props:** `none`
- **Variants/State:** bullet list drafts, loading state during generation
- **Uses:** creative copy-generation API, `useGenerateMarketingImage`; local `TextField` subcomponent

#### apps/creative-app/src/app/features/projects-directory

### FieldDiffRow / DiffReviewGate / DiffPreviewPanel / ChangeSetStatusBadge
- **Path:** `apps/creative-app/src/app/features/projects-directory/diff-preview.tsx`
- **Kind:** react (multiple exports)
- **Purpose:** Change-set diff review UI — shows before/after field diffs, requires an explicit reviewed-confirmation checkbox before allowing "Apply changes".
- **Props:** `FieldDiffRowProps: { field, index }`; `DiffReviewGateProps: { checked, onChange, changeSetId }`; `DiffPreviewPanelProps: {...}` (see file); `ChangeSetStatusBadge` props per lifecycle status
- **Variants/State:** expanded/collapsed diff rows, review-gate checked, applying state
- **Uses:** `@wa-aas/creative-contracts/api-contract` types, lucide-react icons

### PermissionDeniedBanner / EditPanel
- **Path:** `apps/creative-app/src/app/features/projects-directory/edit-panel.tsx`
- **Kind:** react (multiple exports)
- **Purpose:** Permission-gated drawer panel for proposing change-sets (copy/link/style/config) on a projects-directory entry; shows a denial banner when the user lacks the edit permission.
- **Props:** `PermissionDeniedBannerProps: { requiredPermission, reason? }`; `EditPanelProps: {...}` (see file)
- **Variants/State:** locked (no permission) vs editable form state
- **Uses:** `PROJECTS_DIRECTORY_EDIT_PERMISSION` contract constant, `@wa-aas/creative-contracts/api-contract` types, lucide-react icons

### ProjectsDirectoryTable / ProjectsDirectoryDetailPanel / ProjectsDirectoryPage
- **Path:** `apps/creative-app/src/app/features/projects-directory/page.tsx`
- **Kind:** react + page-level
- **Purpose:** Lists all client-success / creative site projects and shows a detail panel (kind, promotion state, domain) for a selected entry.
- **Props:** `ProjectsDirectoryTableProps`, `ProjectsDirectoryDetailPanelProps` (see file); `ProjectsDirectoryPage` takes none
- **Variants/State:** loading/query states via `useQuery`
- **Uses:** `@tanstack/react-query`, `@wa-aas/creative-contracts/api-contract` types, local `fetchProjectsDirectory`/`fetchProjectsDirectoryEntry` API, internal `KindBadge`/`PromotionBadge` helpers

### projects-directory-wave2.test
- **Path:** `apps/creative-app/src/app/features/projects-directory/projects-directory-wave2.test.tsx`
- **Kind:** util-with-jsx (SSR render test suite)
- **Purpose:** Bun-test suite using `renderToString` to verify DiffPreviewPanel, ChangeSetStatusBadge, FieldDiffRow, DiffReviewGate, PermissionDeniedBanner, EditPanel, DeploymentEvidencePanel, and PublishControlsPanel render correctly under various permission/lifecycle states, without a DOM or backend calls.
- **Props:** n/a (test file)
- **Variants/State:** —
- **Uses:** `@wa-aas/creative-contracts/api-contract` fixtures

### projects-directory.render.test
- **Path:** `apps/creative-app/src/app/features/projects-directory/projects-directory.render.test.tsx`
- **Kind:** util-with-jsx (SSR render test suite)
- **Purpose:** SSR render tests for `ProjectsDirectoryTable` and `ProjectsDirectoryDetailPanel` against fixture summary/detail data.
- **Props:** n/a (test file)
- **Variants/State:** —
- **Uses:** `@wa-aas/creative-contracts/api-contract` fixtures

### DeploymentEvidencePanel / PublishControlsPanel
- **Path:** `apps/creative-app/src/app/features/projects-directory/publish-controls.tsx`
- **Kind:** react (multiple exports)
- **Purpose:** Permission-gated publish/republish/unpublish controls plus a deployment-history evidence panel for a projects-directory entry (reuses PublishDropdown's visual/status patterns).
- **Props:** `DeploymentEvidencePanelProps: { history }`; `PublishControlsPanelProps: {...}` (see file)
- **Variants/State:** job status (ARIA live), permission-denied state via `PermissionDeniedBanner`
- **Uses:** `@wa-aas/creative-contracts/api-contract` types, `PermissionDeniedBanner` (from edit-panel.tsx), lucide-react icons
