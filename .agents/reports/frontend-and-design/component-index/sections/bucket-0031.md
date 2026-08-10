<!-- bucket 0031 -->

#### apps/creative-app/creative_components/audience-builder

### VennDiagram
- **Path:** `apps/creative-app/creative_components/audience-builder/VennDiagram.tsx`
- **Kind:** react
- **Purpose:** Renders an animated SVG 3-circle Venn diagram of audience segments with gradient fills, segment labels/sizes, and an overlap estimate.
- **Props:** `{ segments: { name: string; color: string; size: number }[]; formatNumber: (value: number) => string }`
- **Variants/State:** Shows up to 3 segments; overlap text only if ≥2 segments; returns null if empty.
- **Uses:** `motion/react` (motion.circle)

#### apps/creative-app/creative_components/campaign-detail

### CampaignAbTestsTab
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignAbTestsTab.tsx`
- **Kind:** react
- **Purpose:** Displays a campaign's A/B tests with confidence bars, winner badges, and per-variant metrics; includes local `VariantMetric` subcomponent.
- **Props:** `{ campaign: CreativeCampaignRecord }`
- **Variants/State:** Confidence-based color thresholds (>=95 success, >=80 warning); winner highlight styling.
- **Uses:** lucide-react icons, motion/react, creative-toast, formatNumber util

### CampaignActivityTab
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignActivityTab.tsx`
- **Kind:** react
- **Purpose:** Renders a timeline/activity log for a campaign with icon-coded entry types and staggered fade-in animation.
- **Props:** `{ campaign: CreativeCampaignRecord }`
- **Variants/State:** Color map per activity type (audience/budget/create/creative/status).
- **Uses:** motion/react, campaign-detail-utils (activityIcons)

### CampaignAdGroupsTab
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignAdGroupsTab.tsx`
- **Kind:** react
- **Purpose:** Expandable list of a campaign's ad groups with budget/impression/CTR metrics and per-group actions (edit/pause/duplicate); local `Metric`, `Stat`, `ActionButton` subcomponents.
- **Props:** `{ campaign: CreativeCampaignRecord; expandedAdGroup: string | null; onExpandedAdGroupChange: (id: string | null) => void }`
- **Variants/State:** Expand/collapse animation via AnimatePresence; placement icon varies by CTV/Mobile/Desktop.
- **Uses:** lucide-react, motion/react (AnimatePresence), creative-toast, formatNumber, campaign-detail-utils (statusColors)

### CampaignBudgetProgress
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignBudgetProgress.tsx`
- **Kind:** react
- **Purpose:** Animated budget utilization progress bar showing spent/remaining/percent values.
- **Props:** `{ budgetPct: number; budgetValue: number; remainingValue: number; spentValue: number }`
- **Variants/State:** Bar color changes by budgetPct threshold (>80 primary, >50 warning, else success).
- **Uses:** motion/react

### CampaignDetailHeader
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignDetailHeader.tsx`
- **Kind:** react
- **Purpose:** Campaign detail page header: back button, name, status badge, live indicator, meta line, pause/activate and settings actions.
- **Props:** `{ campaign: CreativeCampaignRecord; onBack: () => void; onToggleActive: () => void }`
- **Variants/State:** Status icon/colors from campaign-detail-utils; "Live" pulse shown when active.
- **Uses:** lucide-react, campaign-detail-utils (statusColors, statusIcons)

### CampaignDetailTabs
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignDetailTabs.tsx`
- **Kind:** react
- **Purpose:** Horizontal tab bar for switching between campaign detail sub-views.
- **Props:** `{ activeTab: CampaignDetailTab; onTabChange: (tab: CampaignDetailTab) => void }`
- **Variants/State:** Active tab highlighted via `bg-muted`.
- **Uses:** campaign-detail-utils (campaignDetailTabs)

### CampaignKpiCard
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignKpiCard.tsx`
- **Kind:** react
- **Purpose:** Single KPI stat card with icon, label, value, optional trend delta and "LIVE" pulse indicator.
- **Props:** `{ icon: LucideIcon; label: string; value: string; change?: string; positive?: boolean; live?: boolean }`
- **Variants/State:** positive/negative trend coloring (TrendingUp/TrendingDown); optional live badge.
- **Uses:** lucide-react, motion/react

### CampaignOverviewTab
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignOverviewTab.tsx`
- **Kind:** react
- **Purpose:** Campaign overview dashboard: KPI card row, brief/team/deliverables/assets cards, relationship groups, and two Recharts (area + bar) performance charts. Composes several local subcomponents (`CampaignBriefCard`, `CampaignTeamCard`, `CampaignDeliverablesCard`, `CampaignAssetsCard`, `CampaignRelationshipCard`, `CampaignPerformanceChart`, `CampaignSpendChart`).
- **Props:** `{ campaign: CreativeCampaignRecord; liveClicks: number; liveImpressions: number; relationshipContext?: CreativeCampaignContext }`
- **Variants/State:** Relationship card renders only if context present; charts have animation disabled.
- **Uses:** `@wa-aas/ui-kit` chart components (Area/Bar/ResponsiveContainer/Tooltip/XAxis/YAxis), CampaignKpiCard, creative-data selectors, lucide-react, motion/react

#### apps/creative-app/creative_components (top-level)

### creative-data (barrel)
- **Path:** `apps/creative-app/creative_components/creative-data.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export module exposing creative-runtime provider/hooks, query options, diagnostics, context-pack builders, content-model selectors, and data selectors/types.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@/app/data/creative-runtime/*` modules

### CreativeToaster / toast
- **Path:** `apps/creative-app/creative_components/creative-toast.tsx`
- **Kind:** react
- **Purpose:** Wraps sonner's `Toaster` with themed styling and a `toast` helper object (success/info/warning/error/loading/promise) applying default durations.
- **Props:** `ToasterProps` (passthrough) for `CreativeToaster`; `toast` export takes no props.
- **Variants/State:** —
- **Uses:** sonner (Toaster, toast)

### CreativeCurrentUserProvider / useCreativeCurrentUser
- **Path:** `apps/creative-app/creative_components/current-user.tsx`
- **Kind:** context/provider
- **Purpose:** React Query-backed current-user provider for the creative app with offline/seed-data fallback and "not yet implemented" handling for the profile API; exposes `useCreativeCurrentUser` hook.
- **Props:** `{ children: ReactNode; loadingFallback?: ReactNode }`
- **Variants/State:** live vs offline bootstrap mode; localStorage-persisted last-sync timestamp.
- **Uses:** `@tanstack/react-query`, `@wa-aas/static-server` (fetchCurrentUser), `@wa-aas/app-shell/offline/messaging`

### CreativeDateRangeProvider / useCreativeDateRange
- **Path:** `apps/creative-app/creative_components/date-range-context.tsx`
- **Kind:** context/provider
- **Purpose:** Provides a selectable date-range (today/7d/30d/quarter) context plus date-window/parsing helper functions used across the creative app.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** Default range "7d"; exposes label/shortLabel/setDateRange.
- **Uses:** React context/useState/useMemo

### RootLayout
- **Path:** `apps/creative-app/creative_components/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root layout for the creative app; imports design-system/app CSS and renders `<html><body>{children}</body></html>`.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** app-shell creative CSS, app.css, sandbox-design-tokens.css, creative-animation-examples.css

### loading (re-export shim)
- **Path:** `apps/creative-app/creative_components/loading.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Thin re-export shim pointing to the canonical `src/app/loading.next` route loader so component-dir imports resolve to one source.
- **Props:** none (re-export)
- **Variants/State:** —
- **Uses:** `../src/app/loading.next`

### createCreativeRouter
- **Path:** `apps/creative-app/creative_components/routes.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Builds the creative app's React Router `createBrowserRouter` config: lazy-loads ~60 page components (dashboard, campaigns, audiences, studio, sales workspace pages, roadmap pages, templates, analytics, settings redirects, etc.) and wires them under the creative base path with Suspense fallbacks.
- **Props:** function `createCreativeRouter(initialPassiveSnapshot: PassiveVisitorFingerprintSnapshot)` — not component props.
- **Variants/State:** Includes a `CreativeBillingRedirect` inline component that reports checkout status and redirects to profile billing.
- **Uses:** react-router, StableLoadingFallback, CreativeRouteLoadingState, dozens of lazily-imported page modules

### SkeletonChart
- **Path:** `apps/creative-app/creative_components/skeleton-loaders.tsx`
- **Kind:** react
- **Purpose:** Simple aria-hidden skeleton placeholder for a chart (title/action/plot blocks).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

#### apps/creative-app/creative_components/creative_components (creative library UI kit)

### CreativeActionMenu
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeActionMenu.tsx`
- **Kind:** react
- **Purpose:** Dropdown menu of per-creative actions (preview/edit/duplicate/send to review/approve/request changes/archive).
- **Props:** `{ creative: CreativeRecord; openMenuId: number | null; onMenuOpenChange: (creativeId: number, open: boolean) => void; actions: CreativeLibraryActions }`
- **Variants/State:** Controlled open state keyed by creative id.
- **Uses:** `@wa-aas/ui-kit` DropdownMenu*, lucide-react

### CreativeBulkActionsBar
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeBulkActionsBar.tsx`
- **Kind:** react
- **Purpose:** Bulk-action toolbar shown when creatives are selected (send to review, duplicate, archive, clear selection).
- **Props:** `{ selectedCount: number; onSendToReview: () => void; onDuplicate: () => void; onArchive: () => void; onClear: () => void }`
- **Variants/State:** Renders null when `selectedCount <= 0`.
- **Uses:** lucide-react

### CreativeCardGrid
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeCardGrid.tsx`
- **Kind:** react
- **Purpose:** Grid of creative cards (preview, type badge, selection toggle, action menu, name/status/metrics) with staggered entrance animation.
- **Props:** `{ creatives: CreativeRecord[]; selectedSet: Set<number>; openMenuId: number | null; onToggleSelection; onMenuOpenChange; actions: CreativeLibraryActions }`
- **Variants/State:** Selected vs unselected checkbox icon; hover reveal of action menu.
- **Uses:** motion/react, CreativePreview, CreativeActionMenu, list-logic (statusColors/typeColors)

### CreativeDetailSheet
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeDetailSheet.tsx`
- **Kind:** react
- **Purpose:** Slide-over sheet showing full creative detail: preview, KPI stats, next-actions, details, placements, campaigns, note, reviewer comments (with add-comment form), and approval history, plus footer action buttons.
- **Props:** `{ creative: CreativeRecord | null; comments: CreativeReviewComment[]; approvalHistory: CreativeApprovalHistoryEntry[]; commentDraft: string; onCommentDraftChange; onAddComment: () => void; onClose: () => void; actions: CreativeLibraryActions }`
- **Variants/State:** Sheet open bound to `creative !== null`; empty states for comments.
- **Uses:** `@wa-aas/ui-kit` Sheet*, CreativePreview, list-logic (statusColors), fieldTokens

### CreativeEmptyState
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeEmptyState.tsx`
- **Kind:** react
- **Purpose:** Empty-state panel shown when no creatives match search/filters, with a "Clear filters" action.
- **Props:** `{ onClearFilters: () => void }`
- **Variants/State:** —
- **Uses:** lucide-react (Sparkles)

### CreativeLibraryHeader
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeLibraryHeader.tsx`
- **Kind:** react
- **Purpose:** Page header for the creative library: title, filtered/total count summary, and Upload/Loader Lab/Create Creative actions.
- **Props:** `{ filteredCount: number; totalCount: number; dateRangeLabel: string; onUpload; onOpenLoaderLab; onCreate }`
- **Variants/State:** —
- **Uses:** lucide-react, motion/react

### CreativeLibrarySections (barrel)
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeLibrarySections.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of the creative library UI pieces (bulk actions bar, card grid, empty state, header, toolbar, list table, saved views bar) and shared types.
- **Props:** none (re-export)
- **Variants/State:** —
- **Uses:** sibling components in this directory

### CreativeLibraryToolbar
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeLibraryToolbar.tsx`
- **Kind:** react
- **Purpose:** Search/filter/sort toolbar for the creative library: search field, grid/list view toggle, select-all toggle, status/type/performance filters, sort select, clear filters.
- **Props:** Large controlled-props object covering searchQuery, view, filters (status/type/performance), sortBy, and their change handlers plus `onClearFilters`.
- **Variants/State:** —
- **Uses:** CreativePageKit primitives (CreativeSearchField, CreativeViewToggle, CreativeToolbarSelect, etc.), lucide-react

### CreativeListTable
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeListTable.tsx`
- **Kind:** react
- **Purpose:** Responsive creative list: card layout on mobile, full data table (checkbox, preview, type, format, status, impressions, CTR, actions) on desktop.
- **Props:** `{ creatives: CreativeRecord[]; selectedSet: Set<number>; allFilteredSelected: boolean; openMenuId: number | null; onToggleSelection; onToggleSelectAllFiltered; onMenuOpenChange; actions: CreativeLibraryActions }`
- **Variants/State:** Mobile card view vs desktop table view (Tailwind responsive classes).
- **Uses:** motion/react, CreativePreview, CreativeActionMenu, list-logic (statusColors/typeColors)

### CreativePreview
- **Path:** `apps/creative-app/creative_components/creative_components/CreativePreview.tsx`
- **Kind:** react
- **Purpose:** Mock ad-preview renderer showing video/display/interactive layout mockups (headline, body, CTA, QR-style grid) with gradient background keyed by index.
- **Props:** `{ creative: CreativeRecord; previewIndex: number; compact?: boolean }`
- **Variants/State:** Three layout variants (video/display/interactive); compact sizing mode.
- **Uses:** lucide-react (Play)

### CreativeSavedViewsBar
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeSavedViewsBar.tsx`
- **Kind:** react
- **Purpose:** Row of saved-view selector cards (label, count, description) for quickly applying a saved creative library filter.
- **Props:** `{ savedViews: SavedViewOption[]; activeSavedView: SavedViewId; onApplySavedView: (savedView: SavedViewId) => void }`
- **Variants/State:** Active-view highlighted styling.
- **Uses:** —

### CreativeStudioPreviewTab
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeStudioPreviewTab.tsx`
- **Kind:** react
- **Purpose:** Studio "preview" tab simulating how a creative appears on CTV, mobile, and desktop placements with mocked player/browser chrome.
- **Props:** `{ previewPlacement: "ctv" | "desktop" | "mobile"; onPreviewPlacementChange: (value) => void }`
- **Variants/State:** Three placement-specific mock layouts.
- **Uses:** motion/react, lucide-react, studio-config (browserPreviewTiles, formatPreviewPlacementLabel)

### CreativeStudioSpecsTab
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeStudioSpecsTab.tsx`
- **Kind:** react
- **Purpose:** Expandable accordion of placement creative specs (resolution, aspect ratio, size, codec, fps, bitrate, audio) linking out to design-system spec pages.
- **Props:** `{ expandedSpec: string | null; onExpandedSpecChange: (value: string | null) => void }`
- **Variants/State:** Expand/collapse per placement via AnimatePresence.
- **Uses:** motion/react, react-router Link, studio-config (placementSpecs, getPlacementSpecDesignSystemHref)

### CreativeStudioUploadTab
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeStudioUploadTab.tsx`
- **Kind:** react
- **Purpose:** Asset upload tab: placement/format/campaign selectors, drag-and-drop upload zone, per-asset validation status/progress/checks list, and attach/remove actions. Includes local `StatusBadge` subcomponent.
- **Props:** Large controlled-props object: `assetValidationResults`, `assets`, `campaigns`, `fileInputRef`, `handleDrop`, `handleFileSelect`, `isDraggingOver`, selection/placement/format state + setters, `validationSummary`, `linkedAssetCount`.
- **Variants/State:** Per-asset status (uploading/transcoding/validating/ready/error); drag-over highlight.
- **Uses:** motion/react (AnimatePresence), react-router Link, lucide-react, studio-config (placementSpecs, validFormats, formatSizeLimit)

#### apps/creative-app/creative_components/wizard-steps

### AudienceStep
- **Path:** `apps/creative-app/creative_components/wizard-steps/AudienceStep.tsx`
- **Kind:** react
- **Purpose:** Campaign wizard step for defining an audience: choose existing vs new, demographics (age range/gender), searchable location/interest pickers, and an estimated-size summary.
- **Props:** `{ data: CampaignData; updateData: (data: Partial<CampaignData>) => void }`
- **Variants/State:** create vs existing audience mode; local search state for locations/interests.
- **Uses:** lucide-react, motion/react, mock-audience-steps data, fieldTokens

### BudgetScheduleStep
- **Path:** `apps/creative-app/creative_components/wizard-steps/BudgetScheduleStep.tsx`
- **Kind:** react
- **Purpose:** Campaign wizard step for budget type/amount, start/end date scheduling, bid strategy choice, and a live campaign summary with reach estimate.
- **Props:** `{ data: CampaignData; updateData: (data: Partial<CampaignData>) => void }`
- **Variants/State:** daily vs lifetime budget; auto vs manual bidding.
- **Uses:** lucide-react, motion/react, fieldTokens

### CreativeStep
- **Path:** `apps/creative-app/creative_components/wizard-steps/CreativeStep.tsx`
- **Kind:** react
- **Purpose:** Campaign wizard step for selecting creatives from a mock library (grid with select-all/clear), plus an upload-new placeholder tile and recommendations list.
- **Props:** `{ data: CampaignData; updateData: (data: Partial<CampaignData>) => void }`
- **Variants/State:** Video vs image thumbnail icon; selected-count summary.
- **Uses:** lucide-react, motion/react, mock-creative-steps data

### ObjectiveStep
- **Path:** `apps/creative-app/creative_components/wizard-steps/ObjectiveStep.tsx`
- **Kind:** react
- **Purpose:** Campaign wizard step for naming the campaign and picking one of six objectives (awareness/traffic/engagement/conversions/app installs/reach) via gradient cards.
- **Props:** `{ data: CampaignData; updateData: (data: Partial<CampaignData>) => void }`
- **Variants/State:** Selected-objective highlight/shadow.
- **Uses:** lucide-react, motion/react, fieldTokens

### PlacementStep
- **Path:** `apps/creative-app/creative_components/wizard-steps/PlacementStep.tsx`
- **Kind:** react
- **Purpose:** Campaign wizard step for choosing ad placements (CTV/Mobile/Desktop/Tablet) with reach/CPM info, device-type targeting, and a placement summary.
- **Props:** `{ data: CampaignData; updateData: (data: Partial<CampaignData>) => void }`
- **Variants/State:** Multi-select placements; single-select device type.
- **Uses:** lucide-react, motion/react

### ReviewStep
- **Path:** `apps/creative-app/creative_components/wizard-steps/ReviewStep.tsx`
- **Kind:** react
- **Purpose:** Final campaign wizard review step: warning banner, estimated daily spend/reach/status summary cards, per-section detail review (objective, budget, audience, placements, creatives), expanded audience details, and a static pre-launch checklist.
- **Props:** `{ data: CampaignData }`
- **Variants/State:** Section list varies content based on audienceType (existing vs create).
- **Uses:** lucide-react, motion/react

#### apps/creative-app/src/app (dated Next.js snapshot-clone pages)

### ShopifyReportAdvancedDupePage
- **Path:** `apps/creative-app/src/app/2026-05-27T20-39-29-857Z_advanced_dupe/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js page that reads a captured Shopify Editions Winter '26 HTML snapshot from disk (with fallback HTML) and renders it in a full-viewport iframe.
- **Props:** none (Next.js page component, no props)
- **Variants/State:** Falls back to inline HTML if the snapshot file can't be read.
- **Uses:** node:fs, next Metadata

### IglooReportAdvancedDupePage
- **Path:** `apps/creative-app/src/app/2026-05-27T23-31-32-468Z_advanced_dupe/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js page that renders a hardcoded Igloo Inc. HTML snapshot (with full meta/OG tags) inside a full-viewport iframe.
- **Props:** none (Next.js page component, no props)
- **Variants/State:** —
- **Uses:** next Metadata

### LandoNorrisReportAdvancedDupePage
- **Path:** `apps/creative-app/src/app/2026-05-28T00-04-07-764Z_advanced_dupe/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js page that reads a captured landonorris.com HTML snapshot from disk (with fallback HTML) and renders it in a full-viewport iframe.
- **Props:** none (Next.js page component, no props)
- **Variants/State:** Falls back to inline HTML if the snapshot file can't be read.
- **Uses:** node:fs, next Metadata
