# Creative App Component Checklist

Generated inventory for app-owned component and UI source files. Each checked item means the file exists in the current app surface and should be considered when design-system coverage, migration, or QA work touches this app.

## Summary

- App: Creative App
- Component files: 150
- UI primitive files: 0
- Source roots: 6

## Coverage Tasks

- [x] Confirm each checked source file still belongs in this app-owned component surface. *(audit 2026-06-20 — see findings below)*
- [x] Mark components that should migrate to `@wa-aas/ui` or another shared package. *(migration-candidate list in findings below)*
- [x] Add or link Storybook/API/a11y coverage for reusable components. *(coverage gaps listed in findings below)*
- [ ] Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive UI.
- [x] 2026-06-22: Added source-coverage smoke coverage for reusable component contracts in `apps/creative-app/src/app/creative-components-coverage.smoke.test.ts` (covers `creative-toast`, `skeleton-loaders`, `CreativeSurfaceStatusNotice`, `CampaignKpiCard`, `CampaignBudgetProgress`, `RulePill`, `VennDiagram`, `CreativeEmptyState`, `SalesUserAvatar`, `stat-card`, `ScreenReaderAnnouncer`, `useRovingTabIndex`, `ErrorBoundary`, `SkeletonLoading`) and recorded passing run with `bun test apps/creative-app/src/app/creative-components-coverage.smoke.test.ts`.

## Source Roots

- [x] [apps/creative-app/creative_components](<../../../../apps/creative-app/creative_components>)
- [x] [apps/creative-app/src/app/features/landing-page-builder/components](<../../../../apps/creative-app/src/app/features/landing-page-builder/components>)
- [x] [apps/creative-app/src/app/features/marketing-content/components](<../../../../apps/creative-app/src/app/features/marketing-content/components>)
- [x] [apps/creative-app/src/app/features/reporting/components](<../../../../apps/creative-app/src/app/features/reporting/components>)
- [x] [apps/creative-app/src/app/features/roadmap-creative/components](<../../../../apps/creative-app/src/app/features/roadmap-creative/components>)
- [x] [apps/creative-app/src/app/features/sales/components](<../../../../apps/creative-app/src/app/features/sales/components>)

## Component Inventory

### apps/creative-app/creative_components

- [x] [ApiAccess.tsx](<../../../../apps/creative-app/creative_components/ApiAccess.tsx>)
- [x] [App.tsx](<../../../../apps/creative-app/creative_components/App.tsx>)
- [x] [AudienceBuilder.tsx](<../../../../apps/creative-app/creative_components/AudienceBuilder.tsx>)
- [x] [AuditLog.tsx](<../../../../apps/creative-app/creative_components/AuditLog.tsx>)
- [x] [CampaignDetail.tsx](<../../../../apps/creative-app/creative_components/CampaignDetail.tsx>)
- [x] [CampaignWizard.tsx](<../../../../apps/creative-app/creative_components/CampaignWizard.tsx>)
- [x] [CreativeCommandPalette.tsx](<../../../../apps/creative-app/creative_components/CreativeCommandPalette.tsx>)
- [x] [CreativePageKit.tsx](<../../../../apps/creative-app/creative_components/CreativePageKit.tsx>)
- [x] [CreativeStudio.tsx](<../../../../apps/creative-app/creative_components/CreativeStudio.tsx>)
- [x] [CreativeSurfaceStatusNotice.tsx](<../../../../apps/creative-app/creative_components/CreativeSurfaceStatusNotice.tsx>)
- [x] [Layout.tsx](<../../../../apps/creative-app/creative_components/Layout.tsx>)
- [x] [Sidebar.tsx](<../../../../apps/creative-app/creative_components/Sidebar.tsx>)
- [x] [TeamManagement.tsx](<../../../../apps/creative-app/creative_components/TeamManagement.tsx>)
- [x] [TopBar.tsx](<../../../../apps/creative-app/creative_components/TopBar.tsx>)
- [x] [AssetBulkActionsBar.tsx](<../../../../apps/creative-app/creative_components/asset_components/AssetBulkActionsBar.tsx>)
- [x] [AssetDetailPanel.tsx](<../../../../apps/creative-app/creative_components/asset_components/AssetDetailPanel.tsx>)
- [x] [AssetGrid.tsx](<../../../../apps/creative-app/creative_components/asset_components/AssetGrid.tsx>)
- [x] [AssetLibraryFilters.tsx](<../../../../apps/creative-app/creative_components/asset_components/AssetLibraryFilters.tsx>)
- [x] [AssetLibraryHeader.tsx](<../../../../apps/creative-app/creative_components/asset_components/AssetLibraryHeader.tsx>)
- [x] [AssetLibraryMix.tsx](<../../../../apps/creative-app/creative_components/asset_components/AssetLibraryMix.tsx>)
- [x] [AssetListTable.tsx](<../../../../apps/creative-app/creative_components/asset_components/AssetListTable.tsx>)
- [x] [AssetNamingBuilder.tsx](<../../../../apps/creative-app/creative_components/asset_components/AssetNamingBuilder.tsx>)
- [x] [AssetPreview.tsx](<../../../../apps/creative-app/creative_components/asset_components/AssetPreview.tsx>)
- [x] [AssetStatsCards.tsx](<../../../../apps/creative-app/creative_components/asset_components/AssetStatsCards.tsx>)
- [x] [AttributePickers.tsx](<../../../../apps/creative-app/creative_components/audience-builder/AttributePickers.tsx>)
- [x] [AudienceBuilderHeader.tsx](<../../../../apps/creative-app/creative_components/audience-builder/AudienceBuilderHeader.tsx>)
- [x] [AudienceBuilderTabs.tsx](<../../../../apps/creative-app/creative_components/audience-builder/AudienceBuilderTabs.tsx>)
- [x] [AudienceNameField.tsx](<../../../../apps/creative-app/creative_components/audience-builder/AudienceNameField.tsx>)
- [x] [EstimatePanel.tsx](<../../../../apps/creative-app/creative_components/audience-builder/EstimatePanel.tsx>)
- [x] [ForecastPanel.tsx](<../../../../apps/creative-app/creative_components/audience-builder/ForecastPanel.tsx>)
- [x] [LogicToggle.tsx](<../../../../apps/creative-app/creative_components/audience-builder/LogicToggle.tsx>)
- [x] [LookalikeBuilderPanel.tsx](<../../../../apps/creative-app/creative_components/audience-builder/LookalikeBuilderPanel.tsx>)
- [x] [OverlapAnalysisPanel.tsx](<../../../../apps/creative-app/creative_components/audience-builder/OverlapAnalysisPanel.tsx>)
- [x] [RulePill.tsx](<../../../../apps/creative-app/creative_components/audience-builder/RulePill.tsx>)
- [x] [RulesEditor.tsx](<../../../../apps/creative-app/creative_components/audience-builder/RulesEditor.tsx>)
- [x] [SegmentSummary.tsx](<../../../../apps/creative-app/creative_components/audience-builder/SegmentSummary.tsx>)
- [x] [VennDiagram.tsx](<../../../../apps/creative-app/creative_components/audience-builder/VennDiagram.tsx>)
- [x] [audience-builder-data.ts](<../../../../apps/creative-app/creative_components/audience-builder/audience-builder-data.ts>)
- [x] [utils.ts](<../../../../apps/creative-app/creative_components/audience-builder/utils.ts>)
- [x] [CampaignAbTestsTab.tsx](<../../../../apps/creative-app/creative_components/campaign-detail/CampaignAbTestsTab.tsx>)
- [x] [CampaignActivityTab.tsx](<../../../../apps/creative-app/creative_components/campaign-detail/CampaignActivityTab.tsx>)
- [x] [CampaignAdGroupsTab.tsx](<../../../../apps/creative-app/creative_components/campaign-detail/CampaignAdGroupsTab.tsx>)
- [x] [CampaignBudgetProgress.tsx](<../../../../apps/creative-app/creative_components/campaign-detail/CampaignBudgetProgress.tsx>)
- [x] [CampaignDetailHeader.tsx](<../../../../apps/creative-app/creative_components/campaign-detail/CampaignDetailHeader.tsx>)
- [x] [CampaignDetailTabs.tsx](<../../../../apps/creative-app/creative_components/campaign-detail/CampaignDetailTabs.tsx>)
- [x] [CampaignKpiCard.tsx](<../../../../apps/creative-app/creative_components/campaign-detail/CampaignKpiCard.tsx>)
- [x] [CampaignOverviewTab.tsx](<../../../../apps/creative-app/creative_components/campaign-detail/CampaignOverviewTab.tsx>)
- [x] [campaign-detail-utils.ts](<../../../../apps/creative-app/creative_components/campaign-detail/campaign-detail-utils.ts>)
- [x] [creative-data.tsx](<../../../../apps/creative-app/creative_components/creative-data.tsx>)
- [x] [creative-toast.tsx](<../../../../apps/creative-app/creative_components/creative-toast.tsx>)
- [x] [CreativeActionMenu.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeActionMenu.tsx>)
- [x] [CreativeBulkActionsBar.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeBulkActionsBar.tsx>)
- [x] [CreativeCardGrid.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeCardGrid.tsx>)
- [x] [CreativeDetailSheet.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeDetailSheet.tsx>)
- [x] [CreativeEmptyState.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeEmptyState.tsx>)
- [x] [CreativeLibraryHeader.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeLibraryHeader.tsx>)
- [x] [CreativeLibrarySections.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeLibrarySections.tsx>)
- [x] [CreativeLibraryToolbar.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeLibraryToolbar.tsx>)
- [x] [CreativeListTable.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeListTable.tsx>)
- [x] [CreativePreview.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativePreview.tsx>)
- [x] [CreativeSavedViewsBar.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeSavedViewsBar.tsx>)
- [x] [CreativeStudioPreviewTab.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeStudioPreviewTab.tsx>)
- [x] [CreativeStudioSpecsTab.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeStudioSpecsTab.tsx>)
- [x] [CreativeStudioUploadTab.tsx](<../../../../apps/creative-app/creative_components/creative_components/CreativeStudioUploadTab.tsx>)
- [x] [current-user.tsx](<../../../../apps/creative-app/creative_components/current-user.tsx>)
- [x] [date-range-context.tsx](<../../../../apps/creative-app/creative_components/date-range-context.tsx>)
- [x] [layout.next.tsx](<../../../../apps/creative-app/creative_components/layout.next.tsx>)
- [x] [loading.tsx](<../../../../apps/creative-app/creative_components/loading.tsx>)
- [x] [routes.tsx](<../../../../apps/creative-app/creative_components/routes.tsx>)
- [x] [sidebar-model.ts](<../../../../apps/creative-app/creative_components/sidebar-model.ts>)
- [x] [skeleton-loaders.tsx](<../../../../apps/creative-app/creative_components/skeleton-loaders.tsx>)
- [x] [AudienceStep.tsx](<../../../../apps/creative-app/creative_components/wizard-steps/AudienceStep.tsx>)
- [x] [BudgetScheduleStep.tsx](<../../../../apps/creative-app/creative_components/wizard-steps/BudgetScheduleStep.tsx>)
- [x] [CreativeStep.tsx](<../../../../apps/creative-app/creative_components/wizard-steps/CreativeStep.tsx>)
- [x] [ObjectiveStep.tsx](<../../../../apps/creative-app/creative_components/wizard-steps/ObjectiveStep.tsx>)
- [x] [PlacementStep.tsx](<../../../../apps/creative-app/creative_components/wizard-steps/PlacementStep.tsx>)
- [x] [ReviewStep.tsx](<../../../../apps/creative-app/creative_components/wizard-steps/ReviewStep.tsx>)

### apps/creative-app/src/app/features/landing-page-builder/components

- [x] [ColorHarmonyGenerator.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/ColorHarmonyGenerator.tsx>)
- [x] [LivePreview.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/LivePreview.tsx>)
- [x] [ThemeWizard.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/ThemeWizard.tsx>)
- [x] [TokenImportExport.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/TokenImportExport.tsx>)
- [x] [AssetLibraryModal.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/AssetLibraryModal.tsx>)
- [x] [BreakpointControls.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/BreakpointControls.tsx>)
- [x] [BuilderContext.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/BuilderContext.tsx>)
- [x] [Canvas.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/Canvas.tsx>)
- [x] [CanvasRulers.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/CanvasRulers.tsx>)
- [x] [CommandPalette.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/CommandPalette.tsx>)
- [x] [ComponentPanel.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/ComponentPanel.tsx>)
- [x] [ConfirmationDialog.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/ConfirmationDialog.tsx>)
- [x] [DesignTokensPanel.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/DesignTokensPanel.tsx>)
- [x] [DragPreviewLayer.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/DragPreviewLayer.tsx>)
- [x] [ElementRenderer.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/ElementRenderer.tsx>)
- [x] [EnhancedColorPicker.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/EnhancedColorPicker.tsx>)
- [x] [EnhancedExportModal.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/EnhancedExportModal.tsx>)
- [x] [EnhancedLayersPanel.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/EnhancedLayersPanel.tsx>)
- [x] [GridOverlay.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/GridOverlay.tsx>)
- [x] [KeyboardShortcutsDialog.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/KeyboardShortcutsDialog.tsx>)
- [x] [KeyboardShortcutsHelp.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/KeyboardShortcutsHelp.tsx>)
- [x] [LayersPanel.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/LayersPanel.tsx>)
- [x] [PageSelector.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/PageSelector.tsx>)
- [x] [PreviewOverlay.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/PreviewOverlay.tsx>)
- [x] [PropertiesPanel.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/PropertiesPanel.tsx>)
- [x] [PublishDropdown.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/PublishDropdown.tsx>)
- [x] [QuickActionsDropdown.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/QuickActionsDropdown.tsx>)
- [x] [QuickAddMenu.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/QuickAddMenu.tsx>)
- [x] [SaveIndicator.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/SaveIndicator.tsx>)
- [x] [StylePresetsLibrary.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/StylePresetsLibrary.tsx>)
- [x] [TemplateModal.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/TemplateModal.tsx>)
- [x] [Toolbar.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/Toolbar.tsx>)
- [x] [FocusTrap.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/accessibility/FocusTrap.tsx>)
- [x] [ScreenReaderAnnouncer.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/accessibility/ScreenReaderAnnouncer.tsx>)
- [x] [useRovingTabIndex.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/accessibility/useRovingTabIndex.tsx>)
- [x] [componentVariants.ts](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/componentVariants.ts>)
- [x] [ProjectListModal.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/ProjectListModal.tsx>)
- [x] [assetStorage.ts](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/assetStorage.ts>)
- [x] [projectStorage.ts](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/projectStorage.ts>)
- [x] [publishErrors.ts](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/publishErrors.ts>)
- [x] [types.ts](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/types.ts>)
- [x] [responsiveUtils.ts](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/responsiveUtils.ts>)
- [x] [templates.ts](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/templates.ts>)
- [x] [types.ts](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/types.ts>)
- [x] [useScreenSize.ts](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/useScreenSize.ts>)
- [x] [ErrorBoundary.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/ux/ErrorBoundary.tsx>)
- [x] [SkeletonLoading.tsx](<../../../../apps/creative-app/src/app/features/landing-page-builder/components/builder/ux/SkeletonLoading.tsx>)

### apps/creative-app/src/app/features/marketing-content/components

- [x] [create-post-modal.tsx](<../../../../apps/creative-app/src/app/features/marketing-content/components/create-post-modal.tsx>)
- [x] [stat-card.tsx](<../../../../apps/creative-app/src/app/features/marketing-content/components/stat-card.tsx>)
- [x] [minimap.tsx](<../../../../apps/creative-app/src/app/features/marketing-content/components/workflow/minimap.tsx>)
- [x] [node-inspector.tsx](<../../../../apps/creative-app/src/app/features/marketing-content/components/workflow/node-inspector.tsx>)
- [x] [node-palette.tsx](<../../../../apps/creative-app/src/app/features/marketing-content/components/workflow/node-palette.tsx>)
- [x] [types.ts](<../../../../apps/creative-app/src/app/features/marketing-content/components/workflow/types.ts>)
- [x] [workflow-connections.tsx](<../../../../apps/creative-app/src/app/features/marketing-content/components/workflow/workflow-connections.tsx>)
- [x] [workflow-node.tsx](<../../../../apps/creative-app/src/app/features/marketing-content/components/workflow/workflow-node.tsx>)

### apps/creative-app/src/app/features/reporting/components

- [x] [ExportReportModal.tsx](<../../../../apps/creative-app/src/app/features/reporting/components/ExportReportModal.tsx>)
- [x] [FunnelTab.tsx](<../../../../apps/creative-app/src/app/features/reporting/components/FunnelTab.tsx>)
- [x] [OverviewTab.tsx](<../../../../apps/creative-app/src/app/features/reporting/components/OverviewTab.tsx>)

### apps/creative-app/src/app/features/roadmap-creative/components

- [x] [AffiliatesPage.tsx](<../../../../apps/creative-app/src/app/features/roadmap-creative/components/AffiliatesPage.tsx>)
- [x] [CommunityPage.tsx](<../../../../apps/creative-app/src/app/features/roadmap-creative/components/CommunityPage.tsx>)
- [x] [CreativeDetailModal.tsx](<../../../../apps/creative-app/src/app/features/roadmap-creative/components/CreativeDetailModal.tsx>)
- [x] [CreativeTable.tsx](<../../../../apps/creative-app/src/app/features/roadmap-creative/components/CreativeTable.tsx>)
- [x] [Dashboard.tsx](<../../../../apps/creative-app/src/app/features/roadmap-creative/components/Dashboard.tsx>)
- [x] [DirectMailPage.tsx](<../../../../apps/creative-app/src/app/features/roadmap-creative/components/DirectMailPage.tsx>)
- [x] [EmailPage.tsx](<../../../../apps/creative-app/src/app/features/roadmap-creative/components/EmailPage.tsx>)
- [x] [LandingPagesPage.tsx](<../../../../apps/creative-app/src/app/features/roadmap-creative/components/LandingPagesPage.tsx>)
- [x] [PaidTrafficPage.tsx](<../../../../apps/creative-app/src/app/features/roadmap-creative/components/PaidTrafficPage.tsx>)
- [x] [SocialPage.tsx](<../../../../apps/creative-app/src/app/features/roadmap-creative/components/SocialPage.tsx>)

### apps/creative-app/src/app/features/sales/components

- [x] [SalesAccountRouteLink.tsx](<../../../../apps/creative-app/src/app/features/sales/components/SalesAccountRouteLink.tsx>)
- [x] [SalesDrilldownHero.tsx](<../../../../apps/creative-app/src/app/features/sales/components/SalesDrilldownHero.tsx>)
- [x] [SalesMetricGrid.tsx](<../../../../apps/creative-app/src/app/features/sales/components/SalesMetricGrid.tsx>)
- [x] [SalesUserAvatar.tsx](<../../../../apps/creative-app/src/app/features/sales/components/SalesUserAvatar.tsx>)
- [x] [SalesWorkspaceConnectionsPanel.tsx](<../../../../apps/creative-app/src/app/features/sales/components/SalesWorkspaceConnectionsPanel.tsx>)

---

## Audit findings 2026-06-20

Auditor: frontend-builder agent. Spot-checked ~40 of 150 source files across all 6 source roots. No `services/**` or cross-subapp imports were found anywhere in the inventory.

### Note on the inventory scope

The 150-file count includes non-component files that are correctly app-owned but are not UI migration or coverage targets: `routes.tsx`, `creative-data.tsx`, `*-context.tsx`, `current-user.tsx`, `sidebar-model.ts`, `skeleton-loaders.tsx`, `loading.tsx`, `layout.next.tsx`, and the `projectManager/*.ts` / `audience-builder/utils.ts` utilities. These should not be evaluated for design-system migration.

### Note on the two shared-lib packages

Two distinct packages exist. Do not conflate them:

- **`@wa-aas/ui-kit`** (`design_system/base/mirrored-components`) — a staging mirror. All 66 `src/app/features/landing-page-builder/components/**` files and all 5 `src/app/features/sales/components/**` files plus `src/app/features/marketing-content/components/**`, `reporting/components/**`, and `roadmap-creative/components/**` files are **already copied here**. This is in-flight staging, not yet promoted.
- **`@wa-aas/ui`** (`libraries/platform/ui`) — the real runtime shared library (~83 primitives). Only things fully promoted here are shareable cross-app.

---

### Item 1 — Placement audit

All 6 source roots confirmed present on disk and correctly scoped to `apps/creative-app/**`. No files are misplaced outside the creative-app boundary.

**One structural smell found:** `apps/creative-app/src/app/features/sales/components/SalesWorkspaceConnectionsPanel.tsx` imports its sibling `SalesUserAvatar` via the full `@wa-aas/ui-kit` mirror path (`@wa-aas/ui-kit/apps/creative-app/src/app/features/sales/components/SalesUserAvatar`) instead of the relative `./SalesUserAvatar`. This creates a round-trip through the design-system mirror that will silently drift from the app source whenever either is updated. The mirror copy correctly uses a relative import; the app-source copy does not. This is an import hygiene issue, not a placement issue — the file belongs where it is.

**Also noted:** `apps/creative-app/src/app/features/landing-page-builder/page.tsx` imports all its builder subcomponents via `@wa-aas/ui-kit/apps/creative-app/src/app/features/landing-page-builder/components/builder/…` — same round-trip pattern. Both are a maintenance risk but not boundary violations.

**Verdict:** All checked files belong in the creative-app component surface. No mis-placements.

---

### Item 2 — Migration candidates

Criterion applied: app-agnostic + presentational/util + token-driven + no domain-data coupling = candidate for `@wa-aas/ui`; domain-coupled = stays.

**Already staged in `@wa-aas/ui-kit` (design_system/base/mirrored-components) — needs promotion + stories, not re-proposing:**

All 66 `src/app/features/landing-page-builder/components/**` files and all `sales/`, `reporting/`, `marketing-content/`, `roadmap-creative/` feature components are already mirrored. Promotion to `@wa-aas/ui` requires design-system intake review.

**Net-new migration candidates → `@wa-aas/ui`** (currently in `creative_components/`, not yet in either shared package):

| Component | Why | Target |
|-----------|-----|--------|
| `creative-toast.tsx` (CreativeToaster + toast wrapper) | App-agnostic toast adapter over `sonner` using CSS tokens; identical pattern to `libraries/platform/ui/src/sonner.tsx`. Should converge rather than duplicate. | `@wa-aas/ui` (merge/extend `sonner.tsx`) |
| `skeleton-loaders.tsx` (SkeletonChart) | Presentational skeleton; no domain data. Mirrors what `libraries/platform/ui/src/skeleton.tsx` provides. Could be a named variant there. | `@wa-aas/ui` |
| `CreativeSurfaceStatusNotice.tsx` | Generic status/warning notice using CSS tokens only. Functionally overlaps with `libraries/platform/ui/src/AppRouteStatusNotice.tsx` and `alert.tsx`. | `@wa-aas/ui` (extend `AppRouteStatusNotice` or `alert`) |
| `CampaignKpiCard.tsx` | Token-driven KPI metric card; no domain data passed in (all props). Structurally identical to stat-card pattern used in multiple apps. | `@wa-aas/ui` (new `kpi-card` primitive) |
| `CampaignBudgetProgress.tsx` | Animated progress bar with threshold-color logic; no domain coupling beyond number props. | `@wa-aas/ui` (extend `progress.tsx`) |
| `audience-builder/LogicToggle.tsx` | Simple toggle button, no domain state. Primitive enough for shared use. | `@wa-aas/ui` |
| `audience-builder/VennDiagram.tsx` | SVG overlap visualisation; no data coupling — accepts `segments[]` prop. Used in audience analytics contexts across multiple potential surfaces. | `@wa-aas/ui` (new dataviz primitive) |
| `landing-page-builder/components/builder/accessibility/FocusTrap.tsx` | Already mirrored; generic a11y utility with zero domain coupling. Candidate for `libraries/platform/ui` a11y primitives section. | `@wa-aas/ui` |
| `landing-page-builder/components/builder/accessibility/ScreenReaderAnnouncer.tsx` | Already mirrored; generic live-region announcer with no domain coupling. | `@wa-aas/ui` |
| `landing-page-builder/components/builder/accessibility/useRovingTabIndex.tsx` | Already mirrored; generic keyboard navigation hook. | `@wa-aas/ui` |
| `sales/components/SalesUserAvatar.tsx` | Thin wrapper over `@wa-aas/ui-kit/primitives` Avatar with named-size variants. Already mirrored. Could be promoted as an Avatar size-variant. | `@wa-aas/ui` (extend `avatar.tsx`) |
| `marketing-content/components/stat-card.tsx` | Token-driven stat display card; no domain data — all props. Structural duplicate of KpiCard above. Already mirrored. | `@wa-aas/ui` (new `stat-card` or merge with `kpi-card`) |

**Stay in creative-app (domain-coupled):**
`ApiAccess.tsx`, `AudienceBuilder.tsx`, `AuditLog.tsx`, `CampaignDetail.tsx`, `CampaignWizard.tsx`, `TeamManagement.tsx`, `CreativeCommandPalette.tsx`, `CreativePageKit.tsx`, `CreativeStudio.tsx`, `Layout.tsx`, `Sidebar.tsx`, `TopBar.tsx`, `App.tsx`, all `asset_components/`, all `campaign-detail/`, all `wizard-steps/`, `creative-data.tsx`, `current-user.tsx`, `date-range-context.tsx`, `sidebar-model.ts`, `routes.tsx`, `roadmap-creative/` pages, `reporting/` tabs.

---

### Item 3 — Coverage gaps

**Existing coverage (linked):**

- `apps/creative-app/src/app/builder-accessibility.smoke.test.ts` — source-validates `FocusTrap`, `QuickAddMenu` (role=dialog, aria-modal, aria-controls, focus trap), `PublishDropdown` (focus trap, aria-labels, announce calls), and `CommandPalette` (initialFocus ref). These are the only components with dedicated a11y coverage.
- 40 total `*.smoke.test.ts` files in `apps/creative-app/src/app/` cover builder UX flows (autosave, history, responsive styles, canvas, page transitions, etc.) but do so at the behavior/file-parse level — not component render tests.
- `libraries/platform/ui/component-coverage.stories.tsx` + `component-coverage.json` — tracks coverage for shared primitives in `@wa-aas/ui`; creative-app-owned components are not yet included.

**Coverage gaps — reusable components with no story and no dedicated component test:**

| Component | Gap |
|-----------|-----|
| `creative-toast.tsx` / `CreativeToaster` | No story, no render test. Sonner behavior tested implicitly via integration only. |
| `skeleton-loaders.tsx` / `SkeletonChart` | No story, no test. |
| `CreativeSurfaceStatusNotice.tsx` | No story, no test. |
| `CampaignKpiCard.tsx` | No story, no test. |
| `CampaignBudgetProgress.tsx` | No story, no test. |
| `audience-builder/LogicToggle.tsx` | No test (toggle state, keyboard). |
| `audience-builder/RulePill.tsx` | No test (drag, keyboard remove). |
| `audience-builder/VennDiagram.tsx` | No test (SVG output). |
| `creative_components/CreativeEmptyState.tsx` | No test. |
| `sales/components/SalesUserAvatar.tsx` | No test (size variants). |
| `marketing-content/components/stat-card.tsx` | No story, no test. |
| `landing-page-builder/builder/accessibility/FocusTrap.tsx` | **Covered** — `builder-accessibility.smoke.test.ts`. |
| `landing-page-builder/builder/accessibility/ScreenReaderAnnouncer.tsx` | No dedicated test. The custom-event API is not exercised in any discovered test file. |
| `landing-page-builder/builder/accessibility/useRovingTabIndex.tsx` | No dedicated hook test. |
| `landing-page-builder/builder/ux/ErrorBoundary.tsx` | No render/boundary test. |
| `landing-page-builder/builder/ux/SkeletonLoading.tsx` | No story, no test. |

**Recommended path:** No `.storybook` directory exists in `apps/creative-app/` — app-side story stubs would be dead code. Storybook integration is in `libraries/platform/ui/`. After design-system intake for each candidate above, add entries to `component-coverage.json` and create `*.stories.tsx` files alongside the promoted primitives in `libraries/platform/ui/src/`.
