# App Component Duplicate Report

Generated from the same app-owned component and UI roots used by `APP_COMPONENT_CHECKLISTS.md`. Generated outputs, dependencies, and the `apps/roadmap` prototype archive are excluded.

## Summary

| Metric | Count |
| --- | ---: |
| Component files scanned | 681 |
| Exact duplicate source groups | 2 |
| Files in exact duplicate groups | 4 |
| Cross-app exact duplicate groups | 0 |
| Exact duplicate groups containing UI primitives | 0 |
| Same-name groups with different implementations | 52 |

## Highest-Confidence Consolidation Targets

- apps/chat-app/chat_components + apps/chat-app/src: 1 exact duplicate source groups.

## Exact Duplicate App Pairs

| App Pair | Exact Groups |
| --- | ---: |
| None | 0 |

## Exact Duplicate Source Groups

These files have identical normalized source content. They are the safest candidates for deletion, shared import replacement, or promotion into a shared package after ownership is confirmed.

### 1. service-worker (2 files, 1 app)

- [x] App Shell: [apps/app-shell-app/src/app/components/controller/docs/source-app/public/service-worker.js](<../apps/app-shell-app/src/app/components/controller/docs/source-app/public/service-worker.js>)
- [x] App Shell: [apps/app-shell-app/src/app/components/controller/docs/standalone/public/service-worker.js](<../apps/app-shell-app/src/app/components/controller/docs/standalone/public/service-worker.js>)

### 2. crmPanelStyles (2 files, 1 app)

- [x] Chat App: [apps/chat-app/chat_components/crmPanelStyles.ts](<../apps/chat-app/chat_components/crmPanelStyles.ts>)
- [x] Chat App: [apps/chat-app/src/app/chat_components/crmPanelStyles.ts](<../apps/chat-app/src/app/chat_components/crmPanelStyles.ts>)

## Same Filename, Different Implementations

These groups share a component filename but have different source content. Treat them as manual-review candidates, not automatic duplicates.

### App (8 files, 8 variants)

- [ ] App Shell: [apps/app-shell-app/src/app/components/controller/App.tsx](<../apps/app-shell-app/src/app/components/controller/App.tsx>)
- [ ] Chat App: [apps/chat-app/chat_components/ai-voice-interaction/App.tsx](<../apps/chat-app/chat_components/ai-voice-interaction/App.tsx>)
- [ ] Chat App: [apps/chat-app/chat_components/App.tsx](<../apps/chat-app/chat_components/App.tsx>)
- [ ] Creative App: [apps/creative-app/creative_components/App.tsx](<../apps/creative-app/creative_components/App.tsx>)
- [ ] Customer Success: [apps/customer-success-app/src/app/customer_succes_components/App.tsx](<../apps/customer-success-app/src/app/customer_succes_components/App.tsx>)
- [ ] Finance App: [apps/finance-app/src/app/finance_components/App.tsx](<../apps/finance-app/src/app/finance_components/App.tsx>)
- [ ] Product App: [apps/product-app/product_components/App.tsx](<../apps/product-app/product_components/App.tsx>)
- [ ] Project Management: [apps/project-management-app/src/app/project_mangement_components/App.tsx](<../apps/project-management-app/src/app/project_mangement_components/App.tsx>)

### Layout (7 files, 7 variants)

- [ ] Creative App: [apps/creative-app/creative_components/Layout.tsx](<../apps/creative-app/creative_components/Layout.tsx>)
- [ ] CRM Tool: [apps/crm-app/crm_components/Layout.tsx](<../apps/crm-app/crm_components/Layout.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/Layout.tsx](<../apps/crm-app/src/app/crm_components/Layout.tsx>)
- [ ] Customer Success: [apps/customer-success-app/src/app/customer_succes_components/Layout.tsx](<../apps/customer-success-app/src/app/customer_succes_components/Layout.tsx>)
- [ ] Product App: [apps/product-app/product_components/Layout.tsx](<../apps/product-app/product_components/Layout.tsx>)
- [ ] Project Management: [apps/project-management-app/src/app/project_mangement_components/Layout.tsx](<../apps/project-management-app/src/app/project_mangement_components/Layout.tsx>)
- [ ] Tech App: [apps/tech-app/tech_components/Layout.tsx](<../apps/tech-app/tech_components/Layout.tsx>)

### loading (7 files, 7 variants)

- [ ] Chat App: [apps/chat-app/chat_components/loading.tsx](<../apps/chat-app/chat_components/loading.tsx>)
- [ ] Creative App: [apps/creative-app/creative_components/loading.tsx](<../apps/creative-app/creative_components/loading.tsx>)
- [ ] Customer Success: [apps/customer-success-app/src/app/customer_succes_components/loading.tsx](<../apps/customer-success-app/src/app/customer_succes_components/loading.tsx>)
- [ ] Finance App: [apps/finance-app/src/app/finance_components/loading.tsx](<../apps/finance-app/src/app/finance_components/loading.tsx>)
- [ ] Legal App: [apps/legal-app/legal_components/loading.tsx](<../apps/legal-app/legal_components/loading.tsx>)
- [ ] Product App: [apps/product-app/product_components/loading.tsx](<../apps/product-app/product_components/loading.tsx>)
- [ ] Project Management: [apps/project-management-app/src/app/project_mangement_components/loading.tsx](<../apps/project-management-app/src/app/project_mangement_components/loading.tsx>)

### layout.next (5 files, 5 variants)

- [ ] Creative App: [apps/creative-app/creative_components/layout.next.tsx](<../apps/creative-app/creative_components/layout.next.tsx>)
- [ ] Customer Success: [apps/customer-success-app/src/app/customer_succes_components/layout.next.tsx](<../apps/customer-success-app/src/app/customer_succes_components/layout.next.tsx>)
- [ ] Finance App: [apps/finance-app/src/app/finance_components/layout.next.tsx](<../apps/finance-app/src/app/finance_components/layout.next.tsx>)
- [ ] Product App: [apps/product-app/product_components/layout.next.tsx](<../apps/product-app/product_components/layout.next.tsx>)
- [ ] Project Management: [apps/project-management-app/src/app/project_mangement_components/layout.next.tsx](<../apps/project-management-app/src/app/project_mangement_components/layout.next.tsx>)

### Sidebar (5 files, 5 variants)

- [ ] Chat App: [apps/chat-app/chat_components/Sidebar.tsx](<../apps/chat-app/chat_components/Sidebar.tsx>)
- [ ] Creative App: [apps/creative-app/creative_components/Sidebar.tsx](<../apps/creative-app/creative_components/Sidebar.tsx>)
- [ ] CRM Tool: [apps/crm-app/crm_components/Sidebar.tsx](<../apps/crm-app/crm_components/Sidebar.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/Sidebar.tsx](<../apps/crm-app/src/app/crm_components/Sidebar.tsx>)
- [ ] Project Management: [apps/project-management-app/src/app/project_mangement_components/Sidebar.tsx](<../apps/project-management-app/src/app/project_mangement_components/Sidebar.tsx>)

### current-user (4 files, 4 variants)

- [ ] Chat App: [apps/chat-app/chat_components/current-user.tsx](<../apps/chat-app/chat_components/current-user.tsx>)
- [ ] Creative App: [apps/creative-app/creative_components/current-user.tsx](<../apps/creative-app/creative_components/current-user.tsx>)
- [ ] Finance App: [apps/finance-app/src/app/finance_components/current-user.tsx](<../apps/finance-app/src/app/finance_components/current-user.tsx>)
- [ ] Project Management: [apps/project-management-app/src/app/project_mangement_components/current-user.tsx](<../apps/project-management-app/src/app/project_mangement_components/current-user.tsx>)

### Dashboard (4 files, 4 variants)

- [ ] Creative App: [apps/creative-app/src/app/features/roadmap-creative/components/Dashboard.tsx](<../apps/creative-app/src/app/features/roadmap-creative/components/Dashboard.tsx>)
- [ ] CRM Tool: [apps/crm-app/crm_components/Dashboard.tsx](<../apps/crm-app/crm_components/Dashboard.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/Dashboard.tsx](<../apps/crm-app/src/app/crm_components/Dashboard.tsx>)
- [ ] Project Management: [apps/project-management-app/src/app/project_mangement_components/Dashboard.tsx](<../apps/project-management-app/src/app/project_mangement_components/Dashboard.tsx>)

### layout (4 files, 4 variants)

- [ ] App Shell: [apps/app-shell-app/src/app/components/controller/docs/standalone/app/layout.tsx](<../apps/app-shell-app/src/app/components/controller/docs/standalone/app/layout.tsx>)
- [ ] Chat App: [apps/chat-app/chat_components/layout.tsx](<../apps/chat-app/chat_components/layout.tsx>)
- [ ] Finance App: [apps/finance-app/src/app/finance_components/layout.tsx](<../apps/finance-app/src/app/finance_components/layout.tsx>)
- [ ] Product App: [apps/product-app/product_components/tracking-app/layout.tsx](<../apps/product-app/product_components/tracking-app/layout.tsx>)

### types (4 files, 4 variants)

- [ ] Creative App: [apps/creative-app/creative_components/audience-builder/types.ts](<../apps/creative-app/creative_components/audience-builder/types.ts>)
- [ ] Creative App: [apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/types.ts](<../apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/types.ts>)
- [ ] Creative App: [apps/creative-app/src/app/features/landing-page-builder/components/builder/types.ts](<../apps/creative-app/src/app/features/landing-page-builder/components/builder/types.ts>)
- [ ] Creative App: [apps/creative-app/src/app/features/marketing-content/components/workflow/types.ts](<../apps/creative-app/src/app/features/marketing-content/components/workflow/types.ts>)

### CommandPalette (3 files, 3 variants)

- [ ] Creative App: [apps/creative-app/src/app/features/landing-page-builder/components/builder/CommandPalette.tsx](<../apps/creative-app/src/app/features/landing-page-builder/components/builder/CommandPalette.tsx>)
- [ ] CRM Tool: [apps/crm-app/crm_components/CommandPalette.tsx](<../apps/crm-app/crm_components/CommandPalette.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CommandPalette.tsx](<../apps/crm-app/src/app/crm_components/CommandPalette.tsx>)

### utils (3 files, 3 variants)

- [ ] App Shell: [apps/app-shell-app/shell_components/utils.ts](<../apps/app-shell-app/shell_components/utils.ts>)
- [ ] Creative App: [apps/creative-app/creative_components/audience-builder/utils.ts](<../apps/creative-app/creative_components/audience-builder/utils.ts>)
- [ ] Product App: [apps/product-app/product_components/offer-creation/ui/utils.ts](<../apps/product-app/product_components/offer-creation/ui/utils.ts>)

### ChatListPanelLoadingState (2 files, 2 variants)

- [ ] Chat App: [apps/chat-app/chat_components/ChatListPanelLoadingState.tsx](<../apps/chat-app/chat_components/ChatListPanelLoadingState.tsx>)
- [ ] Chat App: [apps/chat-app/src/app/chat_components/ChatListPanelLoadingState.tsx](<../apps/chat-app/src/app/chat_components/ChatListPanelLoadingState.tsx>)

### CrmAppErrorBoundary (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmAppErrorBoundary.tsx](<../apps/crm-app/crm_components/CrmAppErrorBoundary.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmAppErrorBoundary.tsx](<../apps/crm-app/src/app/crm_components/CrmAppErrorBoundary.tsx>)

### CrmCompanyBadges (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmCompanyBadges.tsx](<../apps/crm-app/crm_components/CrmCompanyBadges.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmCompanyBadges.tsx](<../apps/crm-app/src/app/crm_components/CrmCompanyBadges.tsx>)

### CrmContactBadges (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmContactBadges.tsx](<../apps/crm-app/crm_components/CrmContactBadges.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmContactBadges.tsx](<../apps/crm-app/src/app/crm_components/CrmContactBadges.tsx>)

### CrmDataTable (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmDataTable.tsx](<../apps/crm-app/crm_components/CrmDataTable.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmDataTable.tsx](<../apps/crm-app/src/app/crm_components/CrmDataTable.tsx>)

### CrmLiveDataUnavailableRoute (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmLiveDataUnavailableRoute.tsx](<../apps/crm-app/crm_components/CrmLiveDataUnavailableRoute.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmLiveDataUnavailableRoute.tsx](<../apps/crm-app/src/app/crm_components/CrmLiveDataUnavailableRoute.tsx>)

### CrmLoadErrorState (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmLoadErrorState.tsx](<../apps/crm-app/crm_components/CrmLoadErrorState.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmLoadErrorState.tsx](<../apps/crm-app/src/app/crm_components/CrmLoadErrorState.tsx>)

### CrmOperationalControlUnavailableRoute (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmOperationalControlUnavailableRoute.tsx](<../apps/crm-app/crm_components/CrmOperationalControlUnavailableRoute.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmOperationalControlUnavailableRoute.tsx](<../apps/crm-app/src/app/crm_components/CrmOperationalControlUnavailableRoute.tsx>)

### CrmPageKit (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmPageKit.tsx](<../apps/crm-app/crm_components/CrmPageKit.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmPageKit.tsx](<../apps/crm-app/src/app/crm_components/CrmPageKit.tsx>)

### CrmPageLoadingState (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmPageLoadingState.tsx](<../apps/crm-app/crm_components/CrmPageLoadingState.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmPageLoadingState.tsx](<../apps/crm-app/src/app/crm_components/CrmPageLoadingState.tsx>)

### CrmProductionScopeUnavailableRoute (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmProductionScopeUnavailableRoute.tsx](<../apps/crm-app/crm_components/CrmProductionScopeUnavailableRoute.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmProductionScopeUnavailableRoute.tsx](<../apps/crm-app/src/app/crm_components/CrmProductionScopeUnavailableRoute.tsx>)

### CrmPropertyBadges (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmPropertyBadges.tsx](<../apps/crm-app/crm_components/CrmPropertyBadges.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmPropertyBadges.tsx](<../apps/crm-app/src/app/crm_components/CrmPropertyBadges.tsx>)

### CrmReadOnlyNotice (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmReadOnlyNotice.tsx](<../apps/crm-app/crm_components/CrmReadOnlyNotice.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmReadOnlyNotice.tsx](<../apps/crm-app/src/app/crm_components/CrmReadOnlyNotice.tsx>)

### CrmRechartsTooltip (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmRechartsTooltip.tsx](<../apps/crm-app/crm_components/CrmRechartsTooltip.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmRechartsTooltip.tsx](<../apps/crm-app/src/app/crm_components/CrmRechartsTooltip.tsx>)

### CrmRecordDetailShell (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmRecordDetailShell.tsx](<../apps/crm-app/crm_components/CrmRecordDetailShell.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmRecordDetailShell.tsx](<../apps/crm-app/src/app/crm_components/CrmRecordDetailShell.tsx>)

### CrmRolloutUnavailableRoute (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmRolloutUnavailableRoute.tsx](<../apps/crm-app/crm_components/CrmRolloutUnavailableRoute.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmRolloutUnavailableRoute.tsx](<../apps/crm-app/src/app/crm_components/CrmRolloutUnavailableRoute.tsx>)

### CrmStartupState (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmStartupState.tsx](<../apps/crm-app/crm_components/CrmStartupState.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmStartupState.tsx](<../apps/crm-app/src/app/crm_components/CrmStartupState.tsx>)

### CrmTooltip (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmTooltip.tsx](<../apps/crm-app/crm_components/CrmTooltip.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmTooltip.tsx](<../apps/crm-app/src/app/crm_components/CrmTooltip.tsx>)

### CrmWriteActions (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/CrmWriteActions.tsx](<../apps/crm-app/crm_components/CrmWriteActions.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/CrmWriteActions.tsx](<../apps/crm-app/src/app/crm_components/CrmWriteActions.tsx>)

### date-range-context (2 files, 2 variants)

- [ ] Creative App: [apps/creative-app/creative_components/date-range-context.tsx](<../apps/creative-app/creative_components/date-range-context.tsx>)
- [ ] Finance App: [apps/finance-app/src/app/finance_components/date-range-context.tsx](<../apps/finance-app/src/app/finance_components/date-range-context.tsx>)

### FilteringIndicator (2 files, 2 variants)

- [ ] Chat App: [apps/chat-app/chat_components/FilteringIndicator.tsx](<../apps/chat-app/chat_components/FilteringIndicator.tsx>)
- [ ] Chat App: [apps/chat-app/src/app/chat_components/FilteringIndicator.tsx](<../apps/chat-app/src/app/chat_components/FilteringIndicator.tsx>)

### MobileBottomNav (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/MobileBottomNav.tsx](<../apps/crm-app/crm_components/MobileBottomNav.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/MobileBottomNav.tsx](<../apps/crm-app/src/app/crm_components/MobileBottomNav.tsx>)

### navigation (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/navigation.ts](<../apps/crm-app/crm_components/navigation.ts>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/navigation.ts](<../apps/crm-app/src/app/crm_components/navigation.ts>)

### NextApp (2 files, 2 variants)

- [ ] App Shell: [apps/app-shell-app/src/app/components/controller/NextApp.tsx](<../apps/app-shell-app/src/app/components/controller/NextApp.tsx>)
- [ ] Chat App: [apps/chat-app/chat_components/ai-voice-interaction/NextApp.tsx](<../apps/chat-app/chat_components/ai-voice-interaction/NextApp.tsx>)

### NotFound (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/NotFound.tsx](<../apps/crm-app/crm_components/NotFound.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/NotFound.tsx](<../apps/crm-app/src/app/crm_components/NotFound.tsx>)

### NotificationCenter (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/NotificationCenter.tsx](<../apps/crm-app/crm_components/NotificationCenter.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/NotificationCenter.tsx](<../apps/crm-app/src/app/crm_components/NotificationCenter.tsx>)

### page (2 files, 2 variants)

- [ ] App Shell: [apps/app-shell-app/src/app/components/controller/docs/standalone/app/page.tsx](<../apps/app-shell-app/src/app/components/controller/docs/standalone/app/page.tsx>)
- [ ] Chat App: [apps/chat-app/chat_components/page.tsx](<../apps/chat-app/chat_components/page.tsx>)

### PaginationControls (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/PaginationControls.tsx](<../apps/crm-app/crm_components/PaginationControls.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/PaginationControls.tsx](<../apps/crm-app/src/app/crm_components/PaginationControls.tsx>)

### ProductPageFrame (2 files, 2 variants)

- [ ] Product App: [apps/product-app/product_components/ProductPageFrame.tsx](<../apps/product-app/product_components/ProductPageFrame.tsx>)
- [ ] Product App: [apps/product-app/src/app/product_components/ProductPageFrame.tsx](<../apps/product-app/src/app/product_components/ProductPageFrame.tsx>)

### ProductRouteDataState (2 files, 2 variants)

- [ ] Product App: [apps/product-app/product_components/ProductRouteDataState.tsx](<../apps/product-app/product_components/ProductRouteDataState.tsx>)
- [ ] Product App: [apps/product-app/src/app/product_components/ProductRouteDataState.tsx](<../apps/product-app/src/app/product_components/ProductRouteDataState.tsx>)

### ProductRouteLoadingState (2 files, 2 variants)

- [ ] Product App: [apps/product-app/product_components/ProductRouteLoadingState.tsx](<../apps/product-app/product_components/ProductRouteLoadingState.tsx>)
- [ ] Product App: [apps/product-app/src/app/product_components/ProductRouteLoadingState.tsx](<../apps/product-app/src/app/product_components/ProductRouteLoadingState.tsx>)

### PropertiesPanel (2 files, 2 variants)

- [ ] Chat App: [apps/chat-app/chat_components/PropertiesPanel.tsx](<../apps/chat-app/chat_components/PropertiesPanel.tsx>)
- [ ] Creative App: [apps/creative-app/src/app/features/landing-page-builder/components/builder/PropertiesPanel.tsx](<../apps/creative-app/src/app/features/landing-page-builder/components/builder/PropertiesPanel.tsx>)

### route-loading-sales-config (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/route-loading-sales-config.ts](<../apps/crm-app/crm_components/route-loading-sales-config.ts>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/route-loading-sales-config.ts](<../apps/crm-app/src/app/crm_components/route-loading-sales-config.ts>)

### RouteErrorBoundary (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/RouteErrorBoundary.tsx](<../apps/crm-app/crm_components/RouteErrorBoundary.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/RouteErrorBoundary.tsx](<../apps/crm-app/src/app/crm_components/RouteErrorBoundary.tsx>)

### routes (2 files, 2 variants)

- [ ] Creative App: [apps/creative-app/creative_components/routes.tsx](<../apps/creative-app/creative_components/routes.tsx>)
- [ ] Customer Success: [apps/customer-success-app/src/app/customer_succes_components/routes.tsx](<../apps/customer-success-app/src/app/customer_succes_components/routes.tsx>)

### sidebar (2 files, 2 variants)

- [ ] App Shell: [apps/app-shell-app/shell_components/sidebar.tsx](<../apps/app-shell-app/shell_components/sidebar.tsx>)
- [ ] Product App: [apps/product-app/product_components/tracking-app/sidebar.tsx](<../apps/product-app/product_components/tracking-app/sidebar.tsx>)

### TeamPage (2 files, 2 variants)

- [ ] App Shell: [apps/app-shell-app/src/app/components/backend/TeamPage.tsx](<../apps/app-shell-app/src/app/components/backend/TeamPage.tsx>)
- [ ] Project Management: [apps/project-management-app/src/app/project_mangement_components/TeamPage.tsx](<../apps/project-management-app/src/app/project_mangement_components/TeamPage.tsx>)

### TopBar (2 files, 2 variants)

- [ ] Chat App: [apps/chat-app/chat_components/ai-voice-interaction/components/TopBar.tsx](<../apps/chat-app/chat_components/ai-voice-interaction/components/TopBar.tsx>)
- [ ] Creative App: [apps/creative-app/creative_components/TopBar.tsx](<../apps/creative-app/creative_components/TopBar.tsx>)

### UserMenu (2 files, 2 variants)

- [ ] CRM Tool: [apps/crm-app/crm_components/UserMenu.tsx](<../apps/crm-app/crm_components/UserMenu.tsx>)
- [ ] CRM Tool: [apps/crm-app/src/app/crm_components/UserMenu.tsx](<../apps/crm-app/src/app/crm_components/UserMenu.tsx>)

### VirtualizedFilterList (2 files, 2 variants)

- [ ] Chat App: [apps/chat-app/chat_components/VirtualizedFilterList.tsx](<../apps/chat-app/chat_components/VirtualizedFilterList.tsx>)
- [ ] Chat App: [apps/chat-app/src/app/chat_components/VirtualizedFilterList.tsx](<../apps/chat-app/src/app/chat_components/VirtualizedFilterList.tsx>)

### VoiceInteractionApp (2 files, 2 variants)

- [ ] Chat App: [apps/chat-app/chat_components/VoiceInteractionApp.tsx](<../apps/chat-app/chat_components/VoiceInteractionApp.tsx>)
- [ ] Chat App: [apps/chat-app/src/app/chat_components/VoiceInteractionApp.tsx](<../apps/chat-app/src/app/chat_components/VoiceInteractionApp.tsx>)
