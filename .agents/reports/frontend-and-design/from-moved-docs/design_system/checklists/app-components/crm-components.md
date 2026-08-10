# CRM Tool Component Checklist

Generated inventory for app-owned component and UI source files. Each checked item means the file exists in the current app surface and should be considered when design-system coverage, migration, or QA work touches this app.

## Summary

- App: CRM Tool
- Component files: 71
- UI primitive files: 0
- Source roots: 4

## Coverage Tasks

- [ ] Confirm each checked source file still belongs in this app-owned component surface.
- [ ] Mark components that should migrate to `@wa-aas/ui` or another shared package.
- [ ] Add or link Storybook/API/a11y coverage for reusable components.
- [ ] Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive UI.

## Source Roots

- [x] [apps/crm-app/crm_components](<../../../apps/crm-app/crm_components>)
- [x] [apps/crm-app/src/app/crm_components](<../../../apps/crm-app/src/app/crm_components>)
- [x] [apps/crm-app/src/features/crm-core/components](<../../../apps/crm-app/src/features/crm-core/components>)
- [x] [apps/crm-app/src/features/growth/components](<../../../apps/crm-app/src/features/growth/components>)

## Component Inventory

### apps/crm-app/crm_components

- [x] [CommandPalette.tsx](<../../../apps/crm-app/crm_components/CommandPalette.tsx>)
- [x] [CrmAppErrorBoundary.tsx](<../../../apps/crm-app/crm_components/CrmAppErrorBoundary.tsx>)
- [x] [CrmCompanyBadges.tsx](<../../../apps/crm-app/crm_components/CrmCompanyBadges.tsx>)
- [x] [CrmContactBadges.tsx](<../../../apps/crm-app/crm_components/CrmContactBadges.tsx>)
- [x] [CrmDataTable.tsx](<../../../apps/crm-app/crm_components/CrmDataTable.tsx>)
- [x] [CrmLiveDataUnavailableRoute.tsx](<../../../apps/crm-app/crm_components/CrmLiveDataUnavailableRoute.tsx>)
- [x] [CrmLoadErrorState.tsx](<../../../apps/crm-app/crm_components/CrmLoadErrorState.tsx>)
- [x] [CrmOperationalControlUnavailableRoute.tsx](<../../../apps/crm-app/crm_components/CrmOperationalControlUnavailableRoute.tsx>)
- [x] [CrmPageKit.tsx](<../../../apps/crm-app/crm_components/CrmPageKit.tsx>)
- [x] [CrmPageLoadingState.tsx](<../../../apps/crm-app/crm_components/CrmPageLoadingState.tsx>)
- [x] [CrmProductionScopeUnavailableRoute.tsx](<../../../apps/crm-app/crm_components/CrmProductionScopeUnavailableRoute.tsx>)
- [x] [CrmPropertyBadges.tsx](<../../../apps/crm-app/crm_components/CrmPropertyBadges.tsx>)
- [x] [CrmReadOnlyNotice.tsx](<../../../apps/crm-app/crm_components/CrmReadOnlyNotice.tsx>)
- [x] [CrmRechartsTooltip.tsx](<../../../apps/crm-app/crm_components/CrmRechartsTooltip.tsx>)
- [x] [CrmRecordDetailShell.tsx](<../../../apps/crm-app/crm_components/CrmRecordDetailShell.tsx>)
- [x] [CrmRolloutUnavailableRoute.tsx](<../../../apps/crm-app/crm_components/CrmRolloutUnavailableRoute.tsx>)
- [x] [CrmStartupState.tsx](<../../../apps/crm-app/crm_components/CrmStartupState.tsx>)
- [x] [CrmTooltip.tsx](<../../../apps/crm-app/crm_components/CrmTooltip.tsx>)
- [x] [CrmWriteActions.tsx](<../../../apps/crm-app/crm_components/CrmWriteActions.tsx>)
- [x] [Dashboard.tsx](<../../../apps/crm-app/crm_components/Dashboard.tsx>)
- [x] [Layout.tsx](<../../../apps/crm-app/crm_components/Layout.tsx>)
- [x] [MobileBottomNav.tsx](<../../../apps/crm-app/crm_components/MobileBottomNav.tsx>)
- [x] [NotFound.tsx](<../../../apps/crm-app/crm_components/NotFound.tsx>)
- [x] [NotificationCenter.tsx](<../../../apps/crm-app/crm_components/NotificationCenter.tsx>)
- [x] [PaginationControls.tsx](<../../../apps/crm-app/crm_components/PaginationControls.tsx>)
- [x] [RouteErrorBoundary.tsx](<../../../apps/crm-app/crm_components/RouteErrorBoundary.tsx>)
- [x] [Sidebar.tsx](<../../../apps/crm-app/crm_components/Sidebar.tsx>)
- [x] [UserMenu.tsx](<../../../apps/crm-app/crm_components/UserMenu.tsx>)
- [x] [navigation.ts](<../../../apps/crm-app/crm_components/navigation.ts>)
- [x] [route-loading-sales-config.ts](<../../../apps/crm-app/crm_components/route-loading-sales-config.ts>)

### apps/crm-app/src/app/crm_components

- [x] [CommandPalette.tsx](<../../../apps/crm-app/src/app/crm_components/CommandPalette.tsx>)
- [x] [CrmAppErrorBoundary.tsx](<../../../apps/crm-app/src/app/crm_components/CrmAppErrorBoundary.tsx>)
- [x] [CrmCompanyBadges.tsx](<../../../apps/crm-app/src/app/crm_components/CrmCompanyBadges.tsx>)
- [x] [CrmContactBadges.tsx](<../../../apps/crm-app/src/app/crm_components/CrmContactBadges.tsx>)
- [x] [CrmDataTable.tsx](<../../../apps/crm-app/src/app/crm_components/CrmDataTable.tsx>)
- [x] [CrmLiveDataUnavailableRoute.tsx](<../../../apps/crm-app/src/app/crm_components/CrmLiveDataUnavailableRoute.tsx>)
- [x] [CrmLoadErrorState.tsx](<../../../apps/crm-app/src/app/crm_components/CrmLoadErrorState.tsx>)
- [x] [CrmOperationalControlUnavailableRoute.tsx](<../../../apps/crm-app/src/app/crm_components/CrmOperationalControlUnavailableRoute.tsx>)
- [x] [CrmPageKit.tsx](<../../../apps/crm-app/src/app/crm_components/CrmPageKit.tsx>)
- [x] [CrmPageLoadingState.tsx](<../../../apps/crm-app/src/app/crm_components/CrmPageLoadingState.tsx>)
- [x] [CrmProductionScopeUnavailableRoute.tsx](<../../../apps/crm-app/src/app/crm_components/CrmProductionScopeUnavailableRoute.tsx>)
- [x] [CrmPropertyBadges.tsx](<../../../apps/crm-app/src/app/crm_components/CrmPropertyBadges.tsx>)
- [x] [CrmReadOnlyNotice.tsx](<../../../apps/crm-app/src/app/crm_components/CrmReadOnlyNotice.tsx>)
- [x] [CrmRechartsTooltip.tsx](<../../../apps/crm-app/src/app/crm_components/CrmRechartsTooltip.tsx>)
- [x] [CrmRecordDetailShell.tsx](<../../../apps/crm-app/src/app/crm_components/CrmRecordDetailShell.tsx>)
- [x] [CrmRolloutUnavailableRoute.tsx](<../../../apps/crm-app/src/app/crm_components/CrmRolloutUnavailableRoute.tsx>)
- [x] [CrmStartupState.tsx](<../../../apps/crm-app/src/app/crm_components/CrmStartupState.tsx>)
- [x] [CrmTooltip.tsx](<../../../apps/crm-app/src/app/crm_components/CrmTooltip.tsx>)
- [x] [CrmWriteActions.tsx](<../../../apps/crm-app/src/app/crm_components/CrmWriteActions.tsx>)
- [x] [Dashboard.tsx](<../../../apps/crm-app/src/app/crm_components/Dashboard.tsx>)
- [x] [Layout.tsx](<../../../apps/crm-app/src/app/crm_components/Layout.tsx>)
- [x] [MobileBottomNav.tsx](<../../../apps/crm-app/src/app/crm_components/MobileBottomNav.tsx>)
- [x] [NotFound.tsx](<../../../apps/crm-app/src/app/crm_components/NotFound.tsx>)
- [x] [NotificationCenter.tsx](<../../../apps/crm-app/src/app/crm_components/NotificationCenter.tsx>)
- [x] [PaginationControls.tsx](<../../../apps/crm-app/src/app/crm_components/PaginationControls.tsx>)
- [x] [RouteErrorBoundary.tsx](<../../../apps/crm-app/src/app/crm_components/RouteErrorBoundary.tsx>)
- [x] [Sidebar.tsx](<../../../apps/crm-app/src/app/crm_components/Sidebar.tsx>)
- [x] [UserMenu.tsx](<../../../apps/crm-app/src/app/crm_components/UserMenu.tsx>)
- [x] [navigation.ts](<../../../apps/crm-app/src/app/crm_components/navigation.ts>)
- [x] [route-loading-sales-config.ts](<../../../apps/crm-app/src/app/crm_components/route-loading-sales-config.ts>)

### apps/crm-app/src/features/crm-core/components

- [x] [CrmMessageComposer.tsx](<../../../apps/crm-app/src/features/crm-core/components/CrmMessageComposer.tsx>)
- [x] [CrmNotesPanel.tsx](<../../../apps/crm-app/src/features/crm-core/components/CrmNotesPanel.tsx>)

### apps/crm-app/src/features/growth/components

- [x] [SchemaStepConfigFields.tsx](<../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/SchemaStepConfigFields.tsx>)
- [x] [SolidWorkflowBuilder.solid.tsx](<../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx>)
- [x] [SolidWorkflowBuilderBridge.tsx](<../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilderBridge.tsx>)
- [x] [WorkflowBuilder.tsx](<../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx>)
- [x] [WorkflowLifecyclePanel.tsx](<../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/WorkflowLifecyclePanel.tsx>)
- [x] [config.ts](<../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/config.ts>)
- [x] [schema-step-validation.ts](<../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/schema-step-validation.ts>)
- [x] [solid-workflow-builder-logic.ts](<../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/solid-workflow-builder-logic.ts>)
- [x] [CalendarShared.tsx](<../../../apps/crm-app/src/features/growth/components/calendar/CalendarShared.tsx>)
