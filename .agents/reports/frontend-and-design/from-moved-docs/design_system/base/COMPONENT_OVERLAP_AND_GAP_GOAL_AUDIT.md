# Component Overlap And Gap Goal Audit

Generated evidence for `.agents/knowledge-base/Scrolls/app/checklists/current-source/COMPONENT_OVERLAP_AND_GAP_GOAL_CHECKLIST.md`.

## Refresh Command

- `node design_system/scripts/generate-component-overlap-goal-audit.mjs`

## Duplicate Root Bridge Status

| Surface | Implementation Root | Bridge Files | Re-export Files | Status |
| --- | --- | --- | --- | --- |
| CRM src/app bridge | apps/crm-app/crm_components | 30 | 30 | bridge-only |
| Sandbox src bridge | apps/sandbox/sandbox_components | 0 | 0 | bridge-only |

### Product Shared Frame/State Bridge

| File | Status |
| --- | --- |
| apps/product-app/product_components/ProductPageFrame.tsx | bridged to src/app/product_components |
| apps/product-app/product_components/ProductRouteDataState.tsx | bridged to src/app/product_components |
| apps/product-app/product_components/ProductRouteLoadingState.tsx | bridged to src/app/product_components |

## Shared Primitive Promotion Status

| Area | Target | Status | Evidence |
| --- | --- | --- | --- |
| Workspace frame/header actions | @wa-aas/app-shell/components/workspace-app-frame | shared | libraries/platform/app-shell/src/components/workspace-app-frame.tsx; libraries/platform/app-shell/package.json |
| Sidebar/nav chrome | @wa-aas/app-shell/components/workspace-sidebar | shared | libraries/platform/app-shell/src/components/workspace-sidebar.tsx; libraries/platform/app-shell/package.json |
| Route loading/data/error states | @wa-aas/app-shell route state components | shared | libraries/platform/app-shell/src/components/route-data-state.tsx; libraries/platform/app-shell/src/components/route-loading-panels.tsx |
| Command palette shell | @wa-aas/app-shell/components/workspace-command-palette | shared | libraries/platform/app-shell/src/components/workspace-command-palette.tsx; libraries/platform/app-shell/src/commands/shellCommandContract.ts; apps/project-management-app/src/app/project_mangement_components/project-command-palette.tsx; apps/finance-app/src/app/finance_components/command-palette.tsx |
| User menu/avatar wrappers | @wa-aas/workspace-ui/UserAvatar plus WorkspaceAccountMenu | shared; BackendHeader uses shared wrapper and ProfilePage summary remains shell-specific | libraries/platform/workspace-ui/src/UserAvatar.tsx; libraries/platform/workspace-ui/src/WorkspaceAccountMenu.tsx; libraries/platform/workspace-ui/src/WorkspaceAccountMenu.fixture.tsx; apps/app-shell-app/src/app/components/backend/BackendHeader.tsx; apps/app-shell-app/src/app/components/backend/ProfilePage.tsx |
| Legal page layout, TOC, mobile TOC | @wa-aas/public-ui/legal primitives | shared; App Shell retained as shell-specific themed legal wrapper with active TOC | libraries/platform/public-ui/src/LegalPageLayout.tsx; libraries/platform/public-ui/src/LegalPageMobileToc.tsx; apps/app-shell-app/src/app/components/LegalPageLayout.tsx; apps/app-shell-app/src/app/components/LegalPageToc.tsx; apps/app-shell-app/src/app/components/LegalPageTheme.module.css |
| Public front-end header/footer/layout | @wa-aas/public-ui frontend primitives | missing shared front-end primitive | libraries/platform/public-ui/src/frontend/FrontendLayout.tsx; libraries/platform/public-ui/src/frontend/FrontendHeader.tsx; libraries/platform/public-ui/src/frontend/FrontendFooter.tsx; apps/app-shell-app/src/app/components/frontend/FrontendLayout.tsx; apps/app-shell-app/src/app/components/frontend/FrontendHeader.tsx |
| Preview fallback and checkout/auth public pages | @wa-aas/public-ui public flow primitives | missing app-local public flow evidence | libraries/platform/public-ui/src/PublicFlowPrimitives.tsx; libraries/platform/public-ui/src/PublicFlowPrimitives.fixture.tsx; apps/front-end/src/app/_components/PreviewFallbackPage.tsx; apps/front-end/src/app/_components/CheckoutPages.tsx; apps/front-end/src/app/_components/AuthPages.tsx |
| CRM record badges/tables/write controls | apps/crm-app/crm_components | app-local domain components | apps/crm-app/crm_components/CrmCompanyBadges.tsx; apps/crm-app/crm_components/CrmDataTable.tsx; apps/crm-app/crm_components/CrmWriteActions.tsx |
| Creative asset and campaign workflows | apps/creative-app/creative_components | app-local domain components | apps/creative-app/creative_components/CampaignWizard.tsx; apps/creative-app/creative_components/AudienceBuilder.tsx; apps/creative-app/creative_components/CreativeStudio.tsx |
| Project task/calendar/workload views | apps/project-management-app/src/app/project_mangement_components | app-local domain components | apps/project-management-app/src/app/project_mangement_components/TasksWorkspacePage.tsx; apps/project-management-app/src/app/project_mangement_components/CalendarView.tsx; apps/project-management-app/src/app/project_mangement_components/WorkloadWorkspacePage.tsx |
| Finance ledger/billing modals | apps/finance-app/src/app/finance_components | app-local domain components | apps/finance-app/src/app/finance_components/InvoiceModal.tsx; apps/finance-app/src/app/finance_components/BillModal.tsx; apps/finance-app/src/app/finance_components/ExpenseModal.tsx |
| Chat panels and communication flows | apps/chat-app/chat_components | app-local domain components | apps/chat-app/chat_components/ChatArea.tsx; apps/chat-app/chat_components/MessageBubble.tsx; apps/chat-app/chat_components/TechCliComposer.tsx |

## Shared Reuse Coverage Markers

Reusable shared imports used by more than one app: 62.

| Import | Importing Apps | Owner App | Shared Package Target | Story/Fixture | A11y Marker | Responsive Marker | Theme Marker | Runtime Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| @wa-aas/app-shell/bootstrap/subApp | App Shell, CRM, Chat, Creative, Customer Success, Finance, Legal, Product, Project Management, Tech, game | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/app-shell-app/src/app-shell/bootstrap/subApp.ts, apps/app-shell-app/src/sandbox/src/next/ClientRoot.tsx, apps/chat-app/chat_components/ChatClientRoot.tsx |
| @wa-aas/app-shell/components/workspace-subapp-loading | App Shell, CRM, Chat, Creative, Customer Success, Finance, Legal, Product, Project Management, Tech | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | present | apps/app-shell-app/src/app/sandbox/loading.tsx, apps/chat-app/chat_components/loading.tsx, apps/chat-app/src/app/loading.tsx |
| @wa-aas/app-shell/platform-events/runtime | App Shell, CRM, Chat, Creative, Customer Success, Finance, Legal, Product, Project Management, Tech | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/app-shell-app/src/app-shell/platform-events/runtime.ts, apps/app-shell-app/src/sandbox/src/lib/observability/platform-events.ts, apps/chat-app/src/app/observability/platform-events.ts |
| @wa-aas/app-shell/route-contracts | App Shell, CRM, Chat, Creative, Customer Success, Legal, Product, Project Management, Tech | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/app-shell-app/src/app/route-contract.test.ts, apps/app-shell-app/src/app/route-contract.ts, apps/app-shell-app/src/sandbox/src/app/route-contract.ts |
| @wa-aas/app-shell/theme/sharedTheme | App Shell, CRM, Chat, Creative, Customer Success, Finance, Legal, Product, Project Management | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | present | apps/app-shell-app/platform/public-ui/src/HomePageV2Navbar.tsx, apps/app-shell-app/platform/public-ui/src/ThemeModeToggle.tsx, apps/app-shell-app/platform/public-ui/src/frontend/FrontendHeader.tsx |
| @wa-aas/app-shell/tracking/next | App Shell, CRM, Creative, Customer Success, Finance, Legal, Product, Project Management, Tech | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/app-shell-app/src/sandbox/src/next/ClientRoot.tsx, apps/creative-app/src/next/ClientRoot.tsx, apps/crm-app/src/next/ClientRoot.tsx |
| @wa-aas/app-shell/components/route-loading-panels | App Shell, CRM, Chat, Customer Success, Finance, Product, Project Management, Tech | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | present | apps/app-shell-app/platform/workspace-ui/src/SandboxLoadingState.tsx, apps/app-shell-app/src/app/components/PageLoadingState.tsx, apps/app-shell-app/src/sandbox/sandbox_components/SandboxLoadingState.tsx |
| @wa-aas/app-shell/components/route-loading-types | App Shell, CRM, Chat, Customer Success, Finance, Product, Project Management, Tech | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/app-shell-app/platform/workspace-ui/src/SandboxLoadingState.tsx, apps/app-shell-app/src/app/components/PageLoadingState.tsx, apps/app-shell-app/src/sandbox/sandbox_components/SandboxLoadingState.tsx |
| @wa-aas/app-shell/components/workspace-loading-card | App Shell, CRM, Chat, Customer Success, Product, Project Management, Tech | @wa-aas/app-shell | libraries/platform/app-shell/src | present | present | missing | missing | apps/app-shell-app/platform/workspace-ui/src/SandboxLoadingState.tsx, apps/app-shell-app/shell_components/workspace-loading-card.tsx, apps/app-shell-app/src/app/components/PageLoadingState.tsx |
| @wa-aas/app-shell/components/workspace-shell-loading | App Shell, CRM, Chat, Customer Success, Finance, Product, Project Management | @wa-aas/app-shell | libraries/platform/app-shell/src | present | present | present | present | apps/app-shell-app/shell_components/workspace-shell-loading.tsx, apps/chat-app/chat_components/App.tsx, apps/chat-app/chat_components/ChatApp.tsx |
| @wa-aas/app-shell/device-surfaces | App Shell, CRM, Chat, Creative, Finance, Project Management, Tech | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | present | missing | apps/app-shell-app/platform/workspace-ui/src/hooks/useBreakpoint.ts, apps/app-shell-app/src/sandbox/sandbox_components/SandboxSpaLayout.tsx, apps/app-shell-app/src/sandbox/src/hooks/useBreakpoint.ts |
| @wa-aas/app-shell/offline/messaging | App Shell, CRM, Chat, Creative, Finance, Project Management | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/app-shell-app/src/app-shell/offline/messaging.ts, apps/chat-app/chat_components/current-user.tsx, apps/creative-app/creative_components/Sidebar.tsx |
| @wa-aas/app-shell/offline/preference | App Shell, CRM, Chat, Creative, Project Management, Tech | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/app-shell-app/src/app-shell/offline/preference.ts, apps/app-shell-app/src/sandbox/src/lib/operatingMode.ts, apps/chat-app/src/app/contexts/SettingsContext.tsx |
| @wa-aas/app-shell/operating-mode/shared | App Shell, CRM, Chat, Creative, Project Management, Tech | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/app-shell-app/src/app-shell/operating-mode/shared.ts, apps/app-shell-app/src/sandbox/src/lib/operatingMode.ts, apps/chat-app/src/app/operatingMode.ts |
| @wa-aas/workspace-ui/LegacyWorkspaceLayout | App Shell, Chat, Customer Success, Finance, Product, Project Management | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | present | present | present | apps/app-shell-app/shell_pages/APIDocsPage.tsx, apps/app-shell-app/shell_pages/AgentsFieldsPage.tsx, apps/app-shell-app/shell_pages/AgentsMetricsPage.tsx |
| @wa-aas/app-shell/hooks | CRM, Chat, Creative, Finance, Project Management | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | present | missing | apps/chat-app/chat_components/App.tsx, apps/chat-app/chat_components/ChatApp.tsx, apps/chat-app/chat_components/current-user.tsx |
| @wa-aas/workspace-ui/UserAvatar | App Shell, Chat, Customer Success, Finance, Project Management | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | missing | apps/app-shell-app/shell_pages/BackendHomePage.tsx, apps/app-shell-app/shell_pages/ProfilePage.tsx, apps/app-shell-app/shell_pages/SettingsPage.tsx |
| @wa-aas/app-shell/components/stable-loading-fallback | Creative, Finance, Legal, Project Management | @wa-aas/app-shell | libraries/platform/app-shell/src | present | present | present | present | apps/creative-app/creative_components/App.tsx, apps/creative-app/creative_components/routes.tsx, apps/finance-app/src/app/pages/vendors.tsx |
| @wa-aas/app-shell/components/workspace-app-frame | Customer Success, Legal, Product, Tech | @wa-aas/app-shell | libraries/platform/app-shell/src | present | present | present | present | apps/customer-success-app/src/app/customer_succes_components/Layout.tsx, apps/legal-app/src/app/Layout.tsx, apps/product-app/product_components/Layout.tsx |
| @wa-aas/app-shell/offline/routeStateBoundary | CRM, Creative, Finance, Project Management | @wa-aas/app-shell | libraries/platform/app-shell/src | present | present | missing | missing | apps/creative-app/src/app/features/sales/wave-one-resources-page.tsx, apps/creative-app/src/app/features/sales/wave-two-meeting-quality-page.tsx, apps/crm-app/src/features/crm-core/pages/PipelinePage.tsx |
| @wa-aas/app-shell/onboarding/activateOnboarding | CRM, Chat, Creative, Project Management | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/chat-app/src/app/hooks/useChatMessageActions.ts, apps/creative-app/creative_components/CampaignWizard.tsx, apps/crm-app/src/features/people/pages/list/ContactsPage.tsx |
| @wa-aas/workspace-ui/DataTableWithPagination | App Shell, Customer Success, Finance, Product | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | missing | present | apps/app-shell-app/src/sandbox/src/pages/marketing/CMSPage.tsx, apps/app-shell-app/src/sandbox/src/pages/people/AgentAvailabilityPage.tsx, apps/app-shell-app/src/sandbox/src/pages/product/ProductCatalogPage.tsx |
| @wa-aas/workspace-ui/SandboxRouteBridge | CRM, Creative, Customer Success, Product | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | missing | missing | apps/creative-app/src/app/pages/SandboxCreativeRouteBridge.tsx, apps/crm-app/src/app/pages/SandboxCrmRouteBridge.tsx, apps/customer-success-app/src/app/pages/SandboxSuccessRouteBridge.tsx |
| @wa-aas/app-shell/components/route-data-state | Customer Success, Legal, Product | @wa-aas/app-shell | libraries/platform/app-shell/src | present | present | missing | present | apps/customer-success-app/src/app/customer_succes_components/SuccessRouteDataState.tsx, apps/customer-success-app/src/app/success-route-data-state.ts, apps/legal-app/src/app/Layout.tsx |
| @wa-aas/workspace-ui/chat/chat.types | App Shell, Chat, Tech | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | missing | missing | apps/app-shell-app/shell_pages/DevPage.tsx, apps/app-shell-app/shell_pages/IDEPage.tsx, apps/app-shell-app/src/sandbox/src/hooks/useChatPreferences.ts |
| @wa-aas/workspace-ui/TemplatePreviewModal | App Shell, Customer Success, Product | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/src/sandbox/src/pages/templates/ContentTemplatesPage.tsx, apps/app-shell-app/src/sandbox/src/pages/templates/LanderTemplatesPage.tsx, apps/app-shell-app/src/sandbox/src/pages/templates/ListTemplatesPage.tsx |
| @wa-aas/app-shell/components/app-shell-tooltip | App Shell, Project Management | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/app-shell-app/shell_components/OnboardingTooltip.tsx, apps/app-shell-app/src/app-shell/onboarding/OnboardingTooltip.tsx, apps/project-management-app/src/app/project_mangement_components/Sidebar.tsx |
| @wa-aas/app-shell/components/workspace-command-palette | Finance, Project Management | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | present | apps/finance-app/src/app/finance_components/command-palette.tsx, apps/project-management-app/src/app/project_mangement_components/project-command-palette.tsx |
| @wa-aas/app-shell/components/workspace-loader-bar | App Shell, Project Management | @wa-aas/app-shell | libraries/platform/app-shell/src | present | present | missing | missing | apps/app-shell-app/shell_components/workspace-loader-bar.tsx, apps/project-management-app/src/app/project_mangement_components/admin/ProjectAdminDesignSystemPage.tsx |
| @wa-aas/app-shell/manifest | App Shell, game | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing source | missing source | missing source | apps/app-shell-app/src/app/components/frontend/publicNavigation.test.ts, apps/game-app/src/app/ClientRoot.tsx |
| @wa-aas/app-shell/offline/routePolicy | App Shell, Chat | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/app-shell-app/src/app-shell/offline/routePolicy.ts, apps/app-shell-app/src/app/api/app-route-state/route.ts, apps/chat-app/src/app/offline-continuity.test.ts |
| @wa-aas/app-shell/preferences/shader-preference | App Shell, Chat | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/app-shell-app/src/app-shell/preferences/shader-preference.ts, apps/chat-app/src/app/contexts/SettingsContext.tsx |
| @wa-aas/app-shell/routes | App Shell, Tech | @wa-aas/app-shell | libraries/platform/app-shell/src | present | missing | missing | missing | apps/app-shell-app/platform/public-ui/src/HomePageV2.tsx, apps/app-shell-app/shell_pages/ExtraPagesPage.tsx, apps/app-shell-app/src/app-shell/routes.ts |
| @wa-aas/public-ui | App Shell, Customer Success | @wa-aas/public-ui | libraries/platform/public-ui/src | present | missing | missing | missing | apps/app-shell-app/src/app/components/HomePageV2ClientEnhancements.tsx, apps/app-shell-app/src/app/components/PricingPage.tsx, apps/customer-success-app/Active/wa-aas/legacy-flat-app-routes/about/page.tsx |
| @wa-aas/public-ui/routes | App Shell, Customer Success | @wa-aas/public-ui | libraries/platform/public-ui/src | present | missing | missing | missing | apps/app-shell-app/src/app/api/app-route-state/route.ts, apps/app-shell-app/src/app/proxy.test.ts, apps/app-shell-app/src/app/proxy.ts |
| @wa-aas/workspace-ui/Benefits | App Shell, Customer Success | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/src/sandbox/src/pages/people/BenefitsPage.tsx, apps/customer-success-app/customer-success_pages/BenefitsPage.tsx |
| @wa-aas/workspace-ui/chat | App Shell, Chat | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | missing | missing | apps/app-shell-app/shell_pages/AppearancePage.tsx, apps/app-shell-app/shell_pages/DevPage.tsx, apps/app-shell-app/shell_pages/IDEPage.tsx |
| @wa-aas/workspace-ui/Conversations | App Shell, Chat | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/src/sandbox/src/pages/operations/sales/ConversationsPage.tsx, apps/chat-app/chat_pages/ConversationsPage.tsx |
| @wa-aas/workspace-ui/CRMEditModal | App Shell, Tech | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/shell_pages/DesignSystemPage.tsx, apps/app-shell-app/src/sandbox/src/lib/crmFieldConfigs.ts, apps/app-shell-app/src/sandbox/src/lib/projectManagerFieldConfigs.ts |
| @wa-aas/workspace-ui/CronTaskManager | App Shell, Project Management | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | missing | present | apps/app-shell-app/src/sandbox/src/pages/projectmanager/SchedulePage.tsx, apps/project-management-app/projects_pages/SchedulePage.tsx |
| @wa-aas/workspace-ui/EpicModal | App Shell, Project Management | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/src/sandbox/src/pages/projectmanager/TasksPage.tsx, apps/project-management-app/projects_pages/TasksPage.tsx |
| @wa-aas/workspace-ui/ErrorBoundary | App Shell, Tech | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/src/sandbox/src/app/App.tsx, apps/tech-app/src/app/App.tsx |
| @wa-aas/workspace-ui/EventModal | App Shell, Project Management | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/shell_pages/DesignSystemPage.tsx, apps/app-shell-app/src/sandbox/src/pages/marketing/DesignSystemPage.tsx, apps/app-shell-app/src/sandbox/src/pages/projectmanager/SchedulePage.tsx |
| @wa-aas/workspace-ui/Footer | App Shell, Customer Success | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | present | present | present | apps/app-shell-app/shell_pages/ApiPage.tsx, apps/app-shell-app/shell_pages/ChangelogPage.tsx, apps/app-shell-app/shell_pages/DocsPage.tsx |
| @wa-aas/workspace-ui/HomePageHeader | App Shell, Customer Success | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | present | present | present | apps/app-shell-app/src/sandbox/src/pages/core/FrontendHomePage.tsx, apps/customer-success-app/Active/wa-aas/front_end_pages/FrontendHomePage.tsx |
| @wa-aas/workspace-ui/LandingHeader | App Shell, Customer Success | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | present | present | present | apps/app-shell-app/shell_pages/ApiPage.tsx, apps/app-shell-app/shell_pages/ChangelogPage.tsx, apps/app-shell-app/shell_pages/DocsPage.tsx |
| @wa-aas/workspace-ui/LeadMagnetPopup | App Shell, Customer Success | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | present | present | present | apps/app-shell-app/src/sandbox/src/pages/blog/BlogArticlePage.tsx, apps/app-shell-app/src/sandbox/src/pages/blog/BlogCategoriesPage.tsx, apps/app-shell-app/src/sandbox/src/pages/core/BlogPage.tsx |
| @wa-aas/workspace-ui/Offboarding | App Shell, Customer Success | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/src/sandbox/src/pages/people/OffboardingPage.tsx, apps/customer-success-app/customer-success_pages/OffboardingPage.tsx |
| @wa-aas/workspace-ui/Onboarding | App Shell, Customer Success | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | present | present | present | apps/app-shell-app/src/sandbox/src/pages/people/OnboardingPage.tsx, apps/customer-success-app/customer-success_pages/OnboardingPage.tsx |
| @wa-aas/workspace-ui/PageLoader | App Shell, Tech | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | missing | missing | apps/app-shell-app/src/sandbox/src/app/App.tsx, apps/tech-app/src/app/App.tsx |
| @wa-aas/workspace-ui/PhoneDialer | App Shell, Chat | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/src/sandbox/src/pages/communication/InboxPage.tsx, apps/chat-app/chat_pages/InboxPage.tsx |
| @wa-aas/workspace-ui/PixelLoader | App Shell, Tech | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | missing | missing | apps/app-shell-app/src/sandbox/src/app/App.tsx, apps/tech-app/tech_components/PixelTrackingExample.tsx |
| @wa-aas/workspace-ui/pm | App Shell, Project Management | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | missing | missing | apps/app-shell-app/src/sandbox/src/pages/projectmanager/ProjectManagerPage.tsx, apps/project-management-app/projects_pages/ProjectManagerPage.tsx |
| @wa-aas/workspace-ui/ProjectModal | App Shell, Project Management | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/shell_pages/DesignSystemPage.tsx, apps/app-shell-app/src/sandbox/src/pages/marketing/DesignSystemPage.tsx, apps/app-shell-app/src/sandbox/src/pages/projectmanager/SchedulePage.tsx |
| @wa-aas/workspace-ui/ResourceHints | App Shell, Tech | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | missing | missing | apps/app-shell-app/src/sandbox/src/app/App.tsx, apps/tech-app/src/app/App.tsx |
| @wa-aas/workspace-ui/store/CartItem | App Shell, Customer Success | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | missing | present | apps/app-shell-app/src/sandbox/src/pages/store/CartPage.tsx, apps/customer-success-app/Active/wa-aas/front_end_pages/CartPage.tsx |
| @wa-aas/workspace-ui/store/ProductCard | App Shell, Customer Success | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | missing | present | apps/app-shell-app/src/sandbox/src/pages/store/CollectionPage.tsx, apps/app-shell-app/src/sandbox/src/pages/store/ProductPage.tsx, apps/customer-success-app/Active/wa-aas/front_end_pages/CollectionPage.tsx |
| @wa-aas/workspace-ui/store/StoreHeader | App Shell, Customer Success | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/src/sandbox/src/pages/store/CartPage.tsx, apps/app-shell-app/src/sandbox/src/pages/store/CheckoutPage.tsx, apps/app-shell-app/src/sandbox/src/pages/store/CollectionPage.tsx |
| @wa-aas/workspace-ui/TaskModal | App Shell, Project Management | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/shell_pages/DesignSystemPage.tsx, apps/app-shell-app/src/sandbox/src/pages/marketing/DesignSystemPage.tsx, apps/app-shell-app/src/sandbox/src/pages/projectmanager/SchedulePage.tsx |
| @wa-aas/workspace-ui/TeamManagement | App Shell, Project Management | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/src/sandbox/src/pages/people/TeamManagementPage.tsx, apps/project-management-app/projects_pages/TeamManagementPage.tsx |
| @wa-aas/workspace-ui/TeamMemberDialog | App Shell, Customer Success | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | present | apps/app-shell-app/shell_pages/BackendHomePage.tsx, apps/app-shell-app/shell_pages/SettingsPage.tsx, apps/app-shell-app/src/sandbox/src/pages/core/BackendHomePage.tsx |
| @wa-aas/workspace-ui/TimeLogModal | App Shell, Project Management | @wa-aas/workspace-ui | libraries/platform/workspace-ui/src | present | missing | present | missing | apps/app-shell-app/shell_pages/DesignSystemPage.tsx, apps/app-shell-app/src/sandbox/src/pages/marketing/DesignSystemPage.tsx, apps/app-shell-app/src/sandbox/src/pages/projectmanager/SchedulePage.tsx |

## Theme Toggle Evidence

| Shell | data-theme-toggle Count | Status | Files |
| --- | --- | --- | --- |
| App Shell auth/legal/public/backend/front-end | 8 | exposes toggle | apps/app-shell-app/src/app/components/ThemeModeToggle.tsx (1); apps/app-shell-app/src/app/components/HomePageV2Navbar.tsx (2); apps/app-shell-app/src/app/components/backend/BackendHeader.tsx (3); apps/app-shell-app/src/app/components/frontend/FrontendHeader.tsx (2) |
| Chat | 1 | exposes toggle | apps/chat-app/chat_components/ChatApp.tsx (1) |
| Creative | 1 | exposes toggle | apps/creative-app/creative_components/TopBar.tsx (1) |
| CRM | 1 | exposes toggle | apps/crm-app/crm_components/Layout.tsx (1) |
| Customer Success | 1 | exposes toggle | apps/customer-success-app/src/app/customer_succes_components/App.tsx (1) |
| Finance | 1 | exposes toggle | apps/finance-app/src/app/finance_components/layout.tsx (1) |
| Legal | 1 | exposes toggle | apps/legal-app/src/app/App.tsx (1) |
| Product | 1 | exposes toggle | apps/product-app/src/app/App.tsx (1) |
| Project Management | 1 | exposes toggle | apps/project-management-app/src/app/project_mangement_components/Layout.tsx (1) |
| Sandbox | 1 | exposes toggle | apps/sandbox/sandbox_components/SandboxHeader.tsx (0); libraries/platform/workspace-ui/src/SandboxHeader.tsx (1) |
| Tech | 1 | exposes toggle | apps/tech-app/src/app/App.tsx (1) |

### Theme Toggle Shortcut Wiring

| Shell | Shortcut Selector | data-theme-toggle Count | Status | Evidence |
| --- | --- | --- | --- | --- |
| App Shell | present | 8 | source-wired | apps/app-shell-app/shell_pages/ShortKeyPage.tsx; apps/app-shell-app/src/app/components/ThemeModeToggle.tsx; apps/app-shell-app/src/app/components/HomePageV2Navbar.tsx; apps/app-shell-app/src/app/components/backend/BackendHeader.tsx; apps/app-shell-app/src/app/components/frontend/FrontendHeader.tsx |
| Sandbox | missing | 1 | missing shortcut or toggle provider | apps/sandbox/src/pages/tools/ShortKeyPage.tsx; libraries/platform/workspace-ui/src/SandboxHeader.tsx |

## Shared Public UI Legacy Token Scan

Legacy light/dark token matches in `libraries/platform/public-ui/src`: 0 across 0 files.

| File | Matches | Tokens |
| --- | --- | --- |

## Hard-Coded Color Scan

Scope excludes token/style definition files, test assertions, and scoped `sandbox-dark-*` token preview labels.

Scoped matches outside token/style definition files: 6381 across 557 files.

| App | File | Matches | Tokens |
| --- | --- | --- | --- |
| App Shell | apps/app-shell-app/sandbox-apps/03-platform-runtime/69. OS/src/app/components/apps/Settings.tsx | 237 | bg-white, text-white |
| game | apps/game-app/game/Game - game/src/components/SettingsScreen.tsx | 170 | bg-white, text-white |
| game | apps/game-app/game/Game - game/src/components/GuildOverlayNew.tsx | 130 | bg-white, text-white |
| Game | apps/game-app/game/game-interactive/Viro Particles (Community)/src/app/components/VirusParticleDesign.tsx | 117 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/MeetApp.tsx | 107 | bg-white, text-white |
| game | apps/game-app/game/Game - game/src/components/StatsScreen.tsx | 100 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/DocsApp.tsx | 81 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SlidesApp.tsx | 78 | bg-white, text-white |
| game | apps/game-app/game/Game - game/src/components/PartyScreen.tsx | 78 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/03-platform-runtime/69. OS/src/app/components/apps/FileExplorer.tsx | 75 | bg-white, text-white |
| game | apps/game-app/game/Game - game/src/components/AuctionHouse.tsx | 75 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SheetsApp.tsx | 72 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/PhotosApp.tsx | 65 | bg-white, text-white |
| Game | apps/game-app/game/game-interactive/Viro Particles (Community)/src/app/components/ScientificDataPanel.tsx | 63 | bg-white, text-white |
| game | apps/game-app/game/Game - game/src/components/GameWorld.tsx | 58 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/GlassButtons.tsx | 52 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/03-platform-runtime/69. OS/src/app/components/apps/CloudStorageManager.tsx | 48 | bg-white, text-black, text-white |
| game | apps/game-app/game/Game - game/src/App.tsx | 47 | bg-white, text-white |
| game | apps/game-app/game/Game - Map_ Inventory_ Guild/src/components/GuildInfo.tsx | 45 | bg-white, text-white |
| Customer Success | apps/customer-success-app/Active/wa-aas/templates/Template - Solar/src/app/components/Estimator.tsx | 44 | text-white |
| game | apps/game-app/game/Game - game/src/components/CharacterInfo.tsx | 44 | bg-white, text-white |
| Product | apps/product-app/templates/Template - Solar/src/app/components/Estimator.tsx | 44 | text-white |
| game | apps/game-app/game/Game - game/src/components/SkillTreeScreen.tsx | 41 | bg-white, text-white |
| Game | apps/game-app/game/game-interactive/dot matrix background (Community)/src/components/DotPatternControlPanel.tsx | 40 | bg-white, text-black, text-white |
| game | apps/game-app/game/Game - game/src/components/InventoryScreen.tsx | 40 | bg-white, text-white |
| Customer Success | apps/customer-success-app/Active/wa-aas/templates/Template - Suppliment/src/app/pages/landing.tsx | 39 | bg-white, text-black, text-white |
| Product | apps/product-app/templates/Template - Suppliment/src/app/pages/landing.tsx | 39 | bg-white, text-black, text-white |
| game | apps/game-app/game/Game - Map_ Inventory_ Guild/src/components/ServerSelection.tsx | 38 | bg-white, text-black, text-white |
| game | apps/game-app/game/Game - Map_ Inventory_ Guild/src/components/ItemCustomization.tsx | 37 | bg-white, text-black, text-white |
| game | apps/game-app/game/Game - Vehicle/src/app/components/CustomizationScreen.tsx | 37 | bg-white, text-black, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/AdvancedGlassSection.tsx | 36 | bg-white, text-white |
| Customer Success | apps/customer-success-app/Active/wa-aas/templates/Template - HVAC/src/app/pages/Portal.tsx | 36 | bg-white, text-white |
| game | apps/game-app/game/Game - Map_ Inventory_ Guild/src/components/GuildVault.tsx | 36 | bg-white, text-white |
| game | apps/game-app/game/Game - Map_ Inventory_ Guild/src/components/WorldMap.tsx | 36 | bg-white, text-black, text-white |
| Product | apps/product-app/templates/Template - HVAC/src/app/pages/Portal.tsx | 36 | bg-white, text-white |
| game | apps/game-app/game/Game - game/src/components/LeaderboardScreen.tsx | 35 | bg-white, text-white |
| Tech | apps/tech-app/sandbox-apps/data-tools/IoT Water Level Monitoring Flowchart (Copy) (Community)/src/components/Login.tsx | 33 | bg-white, text-white |
| game | apps/game-app/game/Game - game/src/components/QuestsScreen.tsx | 33 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/CalendarApp.tsx | 31 | bg-white, text-white |
| game | apps/game-app/game/Game - game/src/components/CharacterCustomization.tsx | 31 | bg-white, text-white |
| game | apps/game-app/game/Game - Vehicle/src/app/components/CourseSelectionScreen.tsx | 31 | bg-white, text-black, text-white |
| Creative | apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/FairlightPage.tsx | 30 | bg-white, text-black, text-white |
| Customer Success | apps/customer-success-app/Active/wa-aas/templates/Template - HVAC/src/app/pages/Booking.tsx | 30 | bg-white, text-white |
| Customer Success | apps/customer-success-app/Active/wa-aas/templates/Template - HVAC/src/app/pages/Estimator.tsx | 30 | bg-white, text-white |
| game | apps/game-app/game/Game - Auction/src/components/BidDialog.tsx | 30 | bg-white, text-black, text-white |
| Product | apps/product-app/templates/Template - HVAC/src/app/pages/Booking.tsx | 30 | bg-white, text-white |
| Product | apps/product-app/templates/Template - HVAC/src/app/pages/Estimator.tsx | 30 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/GlassSidebar.tsx | 29 | bg-white, text-white |
| Customer Success | apps/customer-success-app/Active/wa-aas/templates/Template - Digital Product/src/app/components/landing-page.tsx | 29 | bg-white, text-black, text-white |
| Product | apps/product-app/templates/Template - Digital Product/src/app/components/landing-page.tsx | 29 | bg-white, text-black, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/ImageOverlays.tsx | 28 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/PricingCards.tsx | 28 | bg-white, text-white |
| game | apps/game-app/game/Game - Auction/src/components/FilterPanel.tsx | 28 | bg-white, text-black, text-white |
| game | apps/game-app/game/Game - Map_ Inventory_ Guild/src/components/GuildChat.tsx | 28 | bg-white, text-black, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/03-platform-runtime/69. OS/src/app/components/modals/LinkDeviceModal.tsx | 27 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ChatApp.tsx | 27 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/public-frontend/Draincore Youth Website Homepage (Community)/src/App.tsx | 27 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/GlassModal.tsx | 27 | bg-white, text-white |
| Customer Success | apps/customer-success-app/Active/wa-aas/templates/Template - Landscaping/src/app/components/Footer.tsx | 27 | bg-white, text-white |
| Product | apps/product-app/templates/Template - Landscaping/src/app/components/Footer.tsx | 27 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ContactsApp.tsx | 26 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/GlassFooter.tsx | 26 | bg-white, text-white |
| game | apps/game-app/game/Game - Loadout/src/components/StatsPanel.tsx | 26 | bg-white, text-white |
| Creative | apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/ColorPage.tsx | 25 | bg-white, text-white |
| Customer Success | apps/customer-success-app/Active/wa-aas/templates/Template - Solar/src/app/components/Home.tsx | 25 | bg-white, text-white |
| Product | apps/product-app/templates/Template - Solar/src/app/components/Home.tsx | 25 | bg-white, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/KeepApp.tsx | 24 | bg-white, text-white |
| Game | apps/game-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/components/ui/CameraConfigOverlay.jsx | 24 | text-white |
| game | apps/game-app/game/Game - game/src/components/MapOverlay.tsx | 24 | bg-white, text-white |
| game | apps/game-app/game/Game - Map_ Inventory_ Guild/src/components/EquipmentOverview.tsx | 24 | bg-white, text-black, text-white |
| game | apps/game-app/game/Game - Map_ Inventory_ Guild/src/components/GuildMembersList.tsx | 23 | bg-white, text-black, text-white |
| App Shell | apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/DriveApp.tsx | 22 | bg-white, text-white |
| Creative | apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/CutPage.tsx | 22 | bg-white, text-white |
| Customer Success | apps/customer-success-app/Active/wa-aas/templates/Template - HVAC/src/app/pages/Home.tsx | 22 | bg-white, text-white |
| Customer Success | apps/customer-success-app/Active/wa-aas/templates/Template - HVAC/src/app/pages/Services.tsx | 22 | bg-white, text-white |
| Customer Success | apps/customer-success-app/Active/wa-aas/templates/Template - Suppliment/src/app/components/layout.tsx | 22 | bg-white, text-black, text-white |
| game | apps/game-app/game/Game - Auction/src/App.tsx | 22 | bg-white, text-white |
| game | apps/game-app/game/Game - game/src/components/ServerSelect.tsx | 22 | bg-white, text-white |
| Product | apps/product-app/templates/Template - HVAC/src/app/pages/Home.tsx | 22 | bg-white, text-white |
| Product | apps/product-app/templates/Template - HVAC/src/app/pages/Services.tsx | 22 | bg-white, text-white |
