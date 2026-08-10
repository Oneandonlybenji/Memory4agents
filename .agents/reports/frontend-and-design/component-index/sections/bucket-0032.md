<!-- bucket 0032 -->

#### apps/creative-app/src/app (root)

### SubAppPage
- **Path:** `apps/creative-app/src/app/[[...path]]/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js catch-all route entry for the creative subapp; resolves the current path, builds a passive visitor-fingerprint snapshot from headers/cookies, and renders `ClientRoot`.
- **Props:** `{ params?: Promise<{ path?: string[] }>; searchParams?: Promise<Record<string,string|string[]|undefined>> }`
- **Variants/State:** `dynamic = "force-dynamic"`; local helper `toCreativePath`.
- **Uses:** `ClientRoot`, `buildPassiveVisitorFingerprintSnapshot`, `VISITOR_FINGERPRINT_LAB_ROUTE`.

### creative-data (barrel)
- **Path:** `apps/creative-app/src/app/creative-data.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports everything from `../../creative_components/creative-data`.
- **Props:** none
- **Variants/State:** —
- **Uses:** —

### current-user (barrel)
- **Path:** `apps/creative-app/src/app/current-user.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports everything from `../../creative_components/current-user`.
- **Props:** none
- **Variants/State:** —
- **Uses:** —

### CreativeDataProvider / useCreativeData
- **Path:** `apps/creative-app/src/app/data/creative-runtime/provider.tsx`
- **Kind:** context/provider
- **Purpose:** Provides the loaded creative workspace data (via `useCreativeDataQuery`) through React context, wires an optional realtime channel to invalidate the query cache on updates, and records short-term memory on load failure.
- **Props:** `{ children: ReactNode; loadingFallback?: ReactNode; errorFallback?: (error: Error, retry: () => void) => ReactNode }`
- **Variants/State:** loading / error / ready render branches; `lastReportedLoadFailureRef` dedupes failure logging.
- **Uses:** `useCreativeDataQuery`, `useManagedRealtimeClient`, `recordCreativeShortTermMemory`, realtime channel helpers.

### date-range-context (barrel)
- **Path:** `apps/creative-app/src/app/date-range-context.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports everything from `../../creative_components/date-range-context`.
- **Props:** none
- **Variants/State:** —
- **Uses:** —

### AppError
- **Path:** `apps/creative-app/src/app/error.next.tsx`
- **Kind:** react
- **Purpose:** Next.js app-route error boundary UI showing the error message and a "Try again" reset button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** —

#### apps/creative-app/src/app/features (assets, channels, creatives, creative-builder)

### AssetsPage
- **Path:** `apps/creative-app/src/app/features/assets/page.tsx`
- **Kind:** page-level
- **Purpose:** Marketing asset library page: filters/search/grid/table views, bulk actions, naming builder, detail panel, and asset workflow status transitions (approve/archive/review) with deep-link support.
- **Props:** none (route component)
- **Variants/State:** grid vs list view, selected asset, filters, concept/variant/type/version/note form fields.
- **Uses:** `AssetBulkActionsBar`, `AssetDetailPanel`, `AssetGrid`, `AssetLibraryFilters`, `AssetLibraryHeader`, `AssetLibraryMix`, `AssetListTable`, `AssetNamingBuilder`, `AssetStatsCards`, `useCreativeData`, `useCreativeWriteMutations`, `useAssetLibrary`.

### ChannelMetricCards / CreativeChannelsHubPage / channelRouteDefinitions
- **Path:** `apps/creative-app/src/app/features/channels/pages.tsx`
- **Kind:** react
- **Purpose:** Hub page listing creative channel programs (status, metrics) and defines the route table for individual channel pages (promotions, etc.).
- **Props:** `CreativeChannelsHubPage` takes none; `ChannelMetricCards` takes `{ metrics: readonly Metric[] }`.
- **Variants/State:** status tone mapping (Live/Review/Draft/other).
- **Uses:** `Badge`, `Card`, `CardContent` (ui-kit), `CreativeSurfaceStatusNotice`, `creativeChannelPrograms`, `promotionsProgram`.

### CreativeBuilderPage
- **Path:** `apps/creative-app/src/app/features/creative-builder/CreativeBuilderPage.tsx`
- **Kind:** page-level
- **Purpose:** Full node-graph based AI creative builder (React Flow canvas) supporting AI generation/variation/branch-compare requests, realtime collaboration, workflow templates, telemetry, and local-storage persistence. Very large (2080 lines).
- **Props:** none (route component); also has a default export.
- **Variants/State:** node/edge state via `useNodesState`/`useEdgesState`, realtime connection status, collaboration snapshot.
- **Uses:** `@xyflow/react` (`ReactFlow`, `Background`, `Controls`, `MiniMap`, etc.), `useManagedRealtimeClient`, `useCreativeRuntimeStatus`, creative-builder graph/telemetry/collaboration helpers.

### VideoHookTestPage
- **Path:** `apps/creative-app/src/app/features/creatives/hook-testing/hook-test-page.tsx`
- **Kind:** page-level
- **Purpose:** Video hook A/B-testing lab: manage hook variants, retention metrics, and leaderboard with animated tab transitions.
- **Props:** none (route component)
- **Variants/State:** `HookTab` ("hooks" | "retention" | "leaderboard"); variants state array; `newStyle` selection.
- **Uses:** `motion`/`AnimatePresence` (motion/react), `CreativeSurfaceStatusNotice`, hook-test-data/logic helpers, `toast`.

### CreativesPage
- **Path:** `apps/creative-app/src/app/features/creatives/page.tsx`
- **Kind:** page-level
- **Purpose:** Creative library page: card/list views, saved views, bulk actions, detail sheet, review-workflow status changes (approve/archive/duplicate/request-changes) with deep-linkable creative detail.
- **Props:** none (route component)
- **Variants/State:** view mode, filters, selected creative id (deep link), workflow status history.
- **Uses:** `CreativeDetailSheet`, `CreativeBulkActionsBar`, `CreativeCardGrid`, `CreativeEmptyState`, `CreativeLibraryHeader`, `CreativeLibraryToolbar`, `CreativeListTable`, `CreativeSavedViewsBar`, `useCreativeData`, `useCreativeDateRange`, review/library hooks.

### CreativeStudio
- **Path:** `apps/creative-app/src/app/features/creatives/studio-page.tsx`
- **Kind:** page-level
- **Purpose:** Creative Studio workspace: upload assets, manage A/B variants, generate spec-compliant creative via AI, preview/specs/upload tabs, and validate against placement rules; includes a heatmap tab.
- **Props:** none (route component)
- **Variants/State:** `StudioTab`; upload/variant workflow state via `createCreativeStudioWorkflowState`.
- **Uses:** `CreativeSurfaceStatusNotice`, `CreativeStudioPreviewTab`, `CreativeStudioSpecsTab`, `CreativeStudioUploadTab`, `useGenerateMarketingImage`, `useCampaignActions`, `useCreativeReviewActions`, `motion`/`AnimatePresence`.

#### apps/creative-app/src/app/features/email-builder

### EmailBuilder
- **Path:** `apps/creative-app/src/app/features/email-builder/EmailBuilder.tsx`
- **Kind:** react
- **Purpose:** Drag-and-drop visual email composer: block catalog, inspector, undo/redo, code preview, and save/send flow, rendering to email-safe HTML.
- **Props:** none
- **Variants/State:** desktop/mobile preview mode, block selection, undo/redo history.
- **Uses:** `@wa-aas/content-email-templates/builder` (`BLOCK_CATALOG`, `EmailBlockView`, `renderEmailDocument`), `Inspector`, `SendDialog`.

### GenerateImageField
- **Path:** `apps/creative-app/src/app/features/email-builder/GenerateImageField.tsx`
- **Kind:** react
- **Purpose:** Inline "Generate image" control for an email image block; drives the shared marketing-image generation hook with the email hero preset and patches the block's `src`/`alt` on success.
- **Props:** `{ inputs: MarketingImageInputs; hasAlt: boolean; onGenerated: (patch: { src: string; alt?: string }) => void }`
- **Variants/State:** loading/error/status from `useGenerateMarketingImage`.
- **Uses:** `useGenerateMarketingImage`, `EMAIL_HERO_PRESET`.

### Inspector
- **Path:** `apps/creative-app/src/app/features/email-builder/Inspector.tsx`
- **Kind:** react
- **Purpose:** Property/style inspector panel for the selected email block (text, image, styles, theme), including small `Field`/`TextField` sub-components.
- **Props:** (Inspector) not fully read but takes selected block/theme/onChange-style props; `Field`/`TextField` take `{ label, children }` / `{ label, value, onChange, placeholder, multiline }`.
- **Variants/State:** —
- **Uses:** `GenerateImageField`, `@wa-aas/content-email-templates/builder` types.

### SendDialog
- **Path:** `apps/creative-app/src/app/features/email-builder/SendDialog.tsx`
- **Kind:** react
- **Purpose:** Modal to send a saved email message: pick/create an audience list, add recipients, broadcast via Mailgun-backed endpoint, show per-send result and hosted-archive link.
- **Props:** `{ messageId: string; defaultFromAddress?: string; onClose: () => void }`
- **Variants/State:** selected list, new list/subscriber form fields, error state.
- **Uses:** `useEmailLists`, `useCreateList`, `useCreateSubscriber`, `useAddListMember`, `useSendEmail`.

### EmailBuilderPage
- **Path:** `apps/creative-app/src/app/features/email-builder/page.tsx`
- **Kind:** page-level
- **Purpose:** Thin route wrapper rendering `EmailBuilder`.
- **Props:** none
- **Variants/State:** —
- **Uses:** `EmailBuilder`.

#### apps/creative-app/src/app/features/landing-page-builder/components

### ColorHarmonyGenerator
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/ColorHarmonyGenerator.tsx`
- **Kind:** react
- **Purpose:** Generates color-harmony palettes (complementary, analogous, triadic, tetradic, split-complementary, monochromatic) from a base color and lets the user copy hex values.
- **Props:** none
- **Variants/State:** `HarmonyType` selector, base color, copied-index state.
- **Uses:** `chroma-js`.

### LivePreview
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/LivePreview.tsx`
- **Kind:** react
- **Purpose:** Renders a mock UI (cards, buttons, icons) styled live from a `DesignTokens` object to preview token changes.
- **Props:** `{ tokens: DesignTokens }`
- **Variants/State:** —
- **Uses:** `DesignTokens` type from `TokenImportExport`.

### ThemeWizard
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/ThemeWizard.tsx`
- **Kind:** react
- **Purpose:** Multi-step wizard (5 steps) that generates a `DesignTokens` object from a theme name/style/primary color/spacing/border-radius selections.
- **Props:** `{ onComplete: (tokens: DesignTokens) => void }`
- **Variants/State:** `step`, theme style/spacing/border-radius enums, primary color.
- **Uses:** `chroma-js`, `DesignTokens` type.

### TokenImportExport
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/TokenImportExport.tsx`
- **Kind:** react
- **Purpose:** Import/export UI for design tokens supporting CSS/SCSS/JS/JSON export and CSS/JSON/Figma import formats; also declares the `DesignTokens` interface used across the builder.
- **Props:** `{ tokens: DesignTokens; onImport: (tokens: DesignTokens) => void }`
- **Variants/State:** `importFormat`, `exportFormat`, import text/status/error.
- **Uses:** —

#### apps/creative-app/src/app/features/landing-page-builder/components/builder

### AssetLibraryModal
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/AssetLibraryModal.tsx`
- **Kind:** react
- **Purpose:** Modal asset library: upload/search/select/delete/rename assets (file or remote URL) with usage tracking and retry-on-failure handling.
- **Props:** `{ isOpen: boolean; onClose: () => void; onSelectAsset?: (asset: Asset) => void }`
- **Variants/State:** retry-action union (`files` | `remote`), search, loading/error.
- **Uses:** `useBuilder`, `FocusTrap`, `announce` (a11y), asset storage helpers, `ConfirmationDialog`, telemetry helpers.

### BreakpointControls
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/BreakpointControls.tsx`
- **Kind:** react
- **Purpose:** Toolbar to switch between responsive breakpoints (mobile/tablet/desktop/wide), copy styles across breakpoints, and reset overrides.
- **Props:** `{ currentBreakpoint: Breakpoint; onBreakpointChange; hasBreakpointOverrides?; onCopyStyles?; onResetBreakpoint? }`
- **Variants/State:** `showCopyMenu`.
- **Uses:** `Breakpoint` type.

### BuilderProvider / useBuilder
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/BuilderContext.tsx`
- **Kind:** context/provider
- **Purpose:** Central state/context for the landing-page builder: elements, pages, design tokens, growth features, launch operations, SEO metadata, project persistence (save/load). Very large (1597 lines).
- **Props:** `BuilderProvider` takes `{ children: React.ReactNode }`.
- **Variants/State:** full builder state tree (elements, breakpoints, tokens, growth features, launch ops).
- **Uses:** `@wa-aas/content-templates` types, `useInvalidateCreativeData`, project storage/launch-operations/responsive-utils/growth-features helpers.

### Canvas
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/Canvas.tsx`
- **Kind:** react
- **Purpose:** Main drag-and-drop editing canvas rendering builder elements, drop indicators, grid/ruler overlays, zoom controls, and skeleton/error states.
- **Props:** none
- **Variants/State:** zoom, grid/ruler visibility, drag-over drop-indicator position.
- **Uses:** `react-dnd`, `useBuilder`, `ElementRenderer`, `GridOverlay`, `CanvasRulers`, `CanvasSkeleton`, `ErrorState`, `useScreenSize`.

### CanvasRulers
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/CanvasRulers.tsx`
- **Kind:** react
- **Purpose:** Renders horizontal/vertical pixel rulers over the canvas at a given zoom level.
- **Props:** `{ enabled: boolean; canvasWidth: number; zoom: number }`
- **Variants/State:** —
- **Uses:** —

### CommandPalette
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/CommandPalette.tsx`
- **Kind:** react
- **Purpose:** Keyboard-driven command palette (search/add/edit/view/export/template actions) for the builder.
- **Props:** `{ isOpen: boolean; onClose: () => void; onExport?: () => void }`
- **Variants/State:** search query, filtered commands by category.
- **Uses:** `useHotkey`, `useBuilder`, `ELEMENT_CONFIGS`, `FocusTrap`, `announce`, `ConfirmationDialog`.

### ComponentPanel
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/ComponentPanel.tsx`
- **Kind:** react
- **Purpose:** Sidebar panel with tabs for draggable component palette, layers, design tokens, growth features, and asset library access. Large (1221 lines).
- **Props:** none
- **Variants/State:** active tab, search, drag sources per element type.
- **Uses:** `react-dnd`, `useBuilder`, `EnhancedLayersPanel`, `DesignTokensPanel`, `AssetLibraryModal`, `GrowthPanel`, `PageSelector`, hotkeys.

### ConfirmationDialog
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/ConfirmationDialog.tsx`
- **Kind:** react
- **Purpose:** Generic confirm/cancel modal dialog with default vs danger tone and busy state.
- **Props:** `{ isOpen; title; description; confirmLabel; cancelLabel?; tone?; isBusy?; onConfirm; onClose }`
- **Variants/State:** `tone` ("default" | "danger").
- **Uses:** —

### DesignTokensPanel
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/DesignTokensPanel.tsx`
- **Kind:** react
- **Purpose:** Panel for editing the builder's design tokens (colors, typography, spacing, radius, shadows) with collapsible sections; includes local `Section` helper.
- **Props:** none
- **Variants/State:** per-section open/closed.
- **Uses:** `useBuilder`, `DEFAULT_DESIGN_TOKENS`, `cloneDesignTokens`, `FONT_OPTIONS`.

### DragPreviewLayer
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/DragPreviewLayer.tsx`
- **Kind:** react
- **Purpose:** Custom drag preview layer showing an icon/label ghost while dragging a new element type onto the canvas.
- **Props:** none
- **Variants/State:** derived from `useDragLayer` (isDragging/item/offset).
- **Uses:** `react-dnd`, `ELEMENT_CONFIGS`.

### ElementRenderer / resolveAnimationElementSources
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/ElementRenderer.tsx`
- **Kind:** react
- **Purpose:** Renders an individual builder element (text, image, buttons, animated elements, etc.) on canvas or in preview mode; resolves animation asset sources. Large (1258 lines).
- **Props:** `{ element: BuilderElement; isPreview?: boolean }`
- **Variants/State:** per-element-type rendering branches.
- **Uses:** `useBuilder`, `motion` (motion/react), `resolveBuilderAssetUrl`, many lucide icons.

### EnhancedColorPicker
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/EnhancedColorPicker.tsx`
- **Kind:** react
- **Purpose:** Color picker with hex/rgb/hsl formats, opacity, and localStorage-backed recent-color history.
- **Props:** `{ value: string; onChange: (color: string) => void; onClose: () => void }`
- **Variants/State:** `format`, `opacity`, `history`, `copied`, `errorMessage`.
- **Uses:** `chroma-js`, `announce` (a11y).

### EnhancedExportModal
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/EnhancedExportModal.tsx`
- **Kind:** react
- **Purpose:** Modal to export the current landing page as HTML/React/JSON with minify and copy-to-clipboard/preview options.
- **Props:** `{ isOpen: boolean; onClose: () => void }`
- **Variants/State:** `format`, `minify`, `showPreview`, `exportError`.
- **Uses:** `useBuilder`, `FocusTrap`, `announce`, `resolveBuilderAssetUrl`, telemetry helpers.

### EnhancedLayersPanel
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/EnhancedLayersPanel.tsx`
- **Kind:** react
- **Purpose:** Advanced layer tree panel with drag-reorder, folders, visibility/lock toggles, rename, search, and category color coding.
- **Props:** none
- **Variants/State:** search, expanded folders, editing layer name.
- **Uses:** `useBuilder`, `react-dnd`, `useHotkey`, `LayersSkeleton`, `ConfirmationDialog`.

### GridOverlay
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/GridOverlay.tsx`
- **Kind:** react
- **Purpose:** Renders a configurable pixel-grid overlay on the canvas with a size indicator.
- **Props:** `{ enabled: boolean; gridSize: number; opacity: number }`
- **Variants/State:** —
- **Uses:** —

### GrowthPanel
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/GrowthPanel.tsx`
- **Kind:** react
- **Purpose:** Panel for landing-page growth features: A/B experiments, AI page suggestions, P2-readiness summary, adding growth-related elements (popups, countdown, forms, etc.).
- **Props:** none
- **Variants/State:** experiment traffic split, selected experiment.
- **Uses:** `useBuilder`, `createDefaultElement`, growth-features helpers (`createAiPageSuggestion`, `pickExperimentWinner`, etc.).

### HotkeyShortcutsDialog
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/HotkeyShortcutsDialog.tsx`
- **Kind:** react
- **Purpose:** Registry-generated keyboard-shortcuts cheat sheet dialog for the landing-page builder, sourced live from `@wa-aas/hotkeys`.
- **Props:** `{ open: boolean; onClose: () => void }`
- **Variants/State:** —
- **Uses:** `Dialog`/`DialogContent`/`DialogHeader`/`DialogTitle` (ui-kit), `useHotkeyDirectory`.

### LaunchOperationsModal
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/LaunchOperationsModal.tsx`
- **Kind:** react
- **Purpose:** Modal covering pre-launch operations: analytics config, first-run setup, review workflow, template quality, tracking integrations, lifecycle state.
- **Props:** `{ isOpen: boolean; onClose: () => void; onOpenProjects: ... }` (plus launch-ops types).
- **Variants/State:** active section/tab derived from launch-operations state.
- **Uses:** `useBuilder`, `LandingPage*` operations types.

### LayersPanel
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/LayersPanel.tsx`
- **Kind:** react
- **Purpose:** Simpler (non-enhanced) layer list panel with drag-reorder, visibility/lock, rename, and category color coding; supports standalone mode.
- **Props:** `{ standalone?: boolean }`
- **Variants/State:** editing name, drag state.
- **Uses:** `useBuilder`, `react-dnd`, `ELEMENT_CONFIGS`.
