# Apps And Sites Loading Animation Index

Last updated: 2026-07-17

Status: source inventory complete; runtime and browser visibility are not asserted by this index.

Standing checklist: `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_LOADING_EXPERIENCE_CHECKLIST.md`

Earlier app-entry index: `.agents/knowledge-base/Scrolls/apps/Shellscrolls/docs/APP_LOADING_EXPERIENCE_INDEX.md`

Improvement report: [`../../../reports/frontend-and-design/LOADING_EXPERIENCE_IMPROVEMENT_REPORT_2026-07-17.md`](../../../reports/frontend-and-design/LOADING_EXPERIENCE_IMPROVEMENT_REPORT_2026-07-17.md)

Improvement strategy: [`../strategies/LOADING_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-07-17.md`](../strategies/LOADING_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-07-17.md)

Improvement checklist: [`../../../Scrolls/checklists/LOADING_EXPERIENCE_IMPROVEMENT_CHECKLIST_2026-07-17.md`](../../../Scrolls/checklists/LOADING_EXPERIENCE_IMPROVEMENT_CHECKLIST_2026-07-17.md)

## Scope

This index covers loading UI in every current top-level `apps/*` package, the App Shell-owned Mobile and Tools/Sandbox surfaces, every package in the `sites/README.md` site registry, and the non-deployed `sites/_starter-template` catalog.

Included:

- Next route handoff files and React `Suspense` fallbacks.
- Full-screen and panel loading states.
- Animated spinners, shader/progress bars, skeletons, shimmers, and loading keyframes.
- Static loading text or placeholders where a surface has no animation.
- Inline action loaders shown for pending fetch, mutation, upload, publish, sync, or submit work.

Excluded:

- `node_modules`, `.next`, `.astro`, `dist`, `build`, `.turbo`, coverage, Playwright output, tests, stories, generated reports, and documentation-only examples.
- Image `loading="lazy"`, code/module loaders, data-import loaders, and other non-visual uses of the word `loading`.
- Ambient pulses, live-status dots, reveal-on-scroll effects, and business progress meters that do not communicate pending work.

Status terms used below:

- **Live**: imported or rendered by current runtime source.
- **Shim/mirror**: compatibility re-export or duplicated source; not a separate visual implementation.
- **Static**: communicates loading without motion.
- **Candidate**: source exists, but the scan found no external runtime import or found it outside the canonical runtime entry.

## Fleet Summary

| Surface family | Count | Source result |
| --- | ---: | --- |
| Top-level app packages | 13 | Twelve web/runtime packages plus the Desktop Electron app are present under `apps/*`. |
| Additional App Shell surfaces | 2 | Mobile uses React Native indicators; Tools/Sandbox uses the shared workspace loading family. |
| Deployable standalone sites | 7 | Two sites have animated loading UI, one has static loading text only, and four have no loading UI in current source. |
| Starter/template catalog | 1 | The starter checkout uses status text; two HVAC template variants add an animated `Loader2`; copied `skeleton.tsx` primitives are unimported candidates. |
| Guarded app-level loader surfaces | 13 | `bun run check:app-loaders` covers App Shell root, public frontend, ten workspace apps, and Tools/Sandbox. Its current “23 surfaces” output also includes ten `global-error.next.tsx` expectations; those error boundaries are outside this loading-animation inventory. |

## Shared Loading Stack

| Layer | Canonical source | Motion and behavior | Consumers |
| --- | --- | --- | --- |
| Workspace handoff | `apps/app-shell-app/platform/app-shell/src/components/workspace-subapp-loading.tsx` | Builds app-specific copy/config and renders shell chrome plus the route loading panel. | Chat, Creative, CRM, Customer Success, Finance, Game, Legal, Product, Projects, Tech, Tools/Sandbox. |
| Workspace shell skeleton | `apps/app-shell-app/platform/app-shell/src/components/workspace-shell-loading.tsx` | Sidebar/header/content placeholders use the shared loader skin. | All protected workspace handoffs and client auth/router gates. |
| Route loading state | `apps/app-shell-app/platform/app-shell/src/components/route-loading-panels.tsx`, `route-loading-support.tsx`, `route-data-state.tsx`, `stable-loading-fallback.tsx` | Full-screen, panel, compact, slow, stalled, retry, and data-state variants. | App-local route profiles listed below. |
| Loading card and accessibility | `apps/app-shell-app/platform/app-shell/src/components/workspace-loading-card.tsx` | `role="status"`, live-region labeling, `aria-busy`, loading items/stages, ASCII layer, and bar slot. | Shared route and workspace loaders. |
| Shader/progress bar | `apps/app-shell-app/platform/app-shell/src/components/workspace-loader-bar.tsx` | WebGL flow canvas plus CSS shimmer, ember, and glitter tracks. The RAF loop is suppressed for reduced motion; shader preference can disable the canvas. | Shared workspace loading cards. |
| Shared loader CSS | `apps/app-shell-app/platform/app-shell/src/style/loader-slots.css`, `workspace-loading.css` | App-tone tokens, shell pulses, ASCII drift, bar keyframes, forced-colors rules, and reduced-motion shutdown. | Shared App Shell family. |
| Spinner/skeleton primitives | `apps/app-shell-app/shell_components/spinner.tsx`, `skeleton.tsx`, `apps/app-shell-app/src/style/style/tokens.css` | `wa-loader-spin`, `wa-loader-pulse`, and `wa-loader-skeleton-sheen`; shared reduced-motion rule disables all three. | App Shell, shared static-server states, and feature-local actions across apps. |
| Blocking/inline loader | `apps/app-shell-app/platform/static-server/src/loading-state.tsx` | Wraps the shared `Spinner` with blocking or inline copy. | Chat CRM panels and other shared workspace consumers. |
| App Shell public startup | `apps/app-shell-app/src/app/components/PublicStartupLoading.tsx`, `PublicStartupLoading.module.css` | Branded full-screen loading state with accessible text; currently static, not animated. | `apps/app-shell-app/src/app/loading.tsx`. |
| Public frontend handoff | `apps/front-end/src/app/loading.next.tsx`, `globals.css` | Lightweight animated sweep bar; reduced-motion rule makes it static. | Public frontend only. |

## App Inventory

| App or surface | Entry / route loader | App-local loading animation and fallback sources | Source status and notable gaps |
| --- | --- | --- | --- |
| App Shell web | `apps/app-shell-app/src/app/loading.tsx` -> `PublicStartupLoading`; `src/app/dashboards/loading.tsx`; `src/app/sandbox/loading.tsx` | Shared workspace shader/bar/skeleton stack; shared spinner/skeleton primitives; numerous action spinners in backend, tools, and compatibility pages. | Root startup is intentionally static. Seven auth segment `loading.tsx` files return `null` so the forms paint directly. Dashboard and Tools/Sandbox use live shared route states. |
| App Shell Mobile | No route handoff file | `apps/app-shell-app/mobile-app/src/app/src/App.tsx` uses React Native `ActivityIndicator` for sign-in and registry sync plus `RefreshControl` for pull-to-refresh. | Live native indicators; no separate branded startup loader. |
| Tools / Sandbox | `apps/app-shell-app/src/app/sandbox/loading.tsx` | `platform/workspace-ui/src/{PageLoader,SandboxLoadingState,ToolsCatalogLoader}.tsx`, mirrored `src/sandbox/**` loaders, shared `wa-loader-icon` action spinners, and feature skeletons. | Live, but the tree contains deliberate workspace-ui and shell-owned mirror paths. Index them as one visual family, not separate designs. |
| Chat | `apps/chat-app/src/app/loading.next.tsx` | `chat_components/ChatAppLoadingState.tsx`, `ChatListPanelLoadingState.tsx`, `ChatApp.tsx` conversation fallbacks, shared spinner actions in chat panels. | Live. `chat_components/loading.tsx` is a duplicate compatibility implementation rather than a re-export and omits the explicit `chat` namespace. `chat_components/Skeletons.tsx` is an unimported pulse-skeleton candidate. The current-user gate still enforces `CHAT_MINIMUM_LOADER_MS = 2_400`. |
| Creative | `apps/creative-app/src/app/loading.next.tsx` | `src/app/route-components/CreativeRouteLoadingState.tsx`; `creative_components/skeleton-loaders.tsx`; builder `components/builder/ux/SkeletonLoading.tsx`; shared `Spinner`/`wa-loader-icon` action indicators across builders and pages. | Live and broad route coverage. `creative_components/loading.tsx` is a thin re-export shim. Both CSS chart skeletons and builder content-shaped skeletons are actively imported. |
| CRM | `apps/crm-app/src/app/loading.next.tsx` | `crm_components/{CrmPageLoadingState,CrmStartupState}.tsx`; route-manifest hydration fallbacks; shared workspace shell; `src/style/app.css` skeleton shimmer; inline spinners in people, workflows, offers, and admin. | Live. `src/app/crm_components/*` are re-export shims to the root implementation. `src/app/index.html` contains a large WebGL/CSS boot loader but is not referenced by the canonical Next configuration, so it is a non-canonical candidate, not current route proof. |
| Customer Success | `apps/customer-success-app/src/app/loading.next.tsx` | `customer_succes_components/{SuccessRouteLoadingState,SuccessRouteDataState}.tsx`; route `Suspense`; `SuccessPageFrame.tsx` refresh spinner. | Live. Component-directory `loading.tsx` is a thin re-export shim. |
| Desktop media organizer | No route handoff file | `apps/desktop/src/renderer/App.tsx` renders a static `EmptyState` for “Loading library” and disables mutation buttons while pending. | Static only; no spinner, skeleton, shimmer, progress animation, or `aria-busy` loading region found in current renderer source. |
| Finance | `apps/finance-app/src/app/loading.next.tsx` | `finance_components/FinanceRouteLoadingState.tsx`, `finance_components/route-data-state.tsx`, shell loading screen in `App.tsx`, and page/panel data fallbacks. | Live, but two separate `FinanceRouteLoadingState` implementations are both consumed: router fallbacks use the first; page/data states use the second. This is the clearest live duplicate in the fleet. |
| Public frontend | `apps/front-end/src/app/loading.next.tsx` | `apps/front-end/src/app/globals.css` `publicLoadingSweep` bar. | Live and reduced-motion aware; no feature-level action loader found. |
| Game | `apps/game-app/src/app/loading.next.tsx` | Shared workspace handoff; `src/app/game_components/GameRouteLoadingState.tsx` defines route screen/panel variants. | Entry handoff is live. `GameRouteLoadingState` has no external runtime import and is a candidate until wired. No app-local action spinner or skeleton found. |
| Legal | `apps/legal-app/src/app/loading.next.tsx` | `src/app/LegalRouteLoadingState.tsx`, route `Suspense`, and `Layout.tsx` shared route-data state. | Live shared-family route loading. `legal_components/loading.tsx` is a thin entry-loader re-export shim. No app-local action spinner found. |
| Product | `apps/product-app/src/app/loading.next.tsx` | `src/app/product_components/ProductRouteLoadingState.tsx` plus `ProductRouteLoadingSkeleton`; route and route-data fallbacks. | Live. Root `product_components/ProductRouteLoadingState.tsx` is a re-export mirror. The content-shaped route skeleton is actively rendered beside the live-region loading state. |
| Projects | `apps/project-management-app/src/app/loading.next.tsx` | `project_mangement_components/route-loading-state.tsx`; router, project-view, and context fallbacks; shared spinners for sync, calendar, workload, and design-system data. | Live. Component-directory `loading.tsx` is a thin entry-loader re-export shim. Several `Suspense fallback={null}` paths remain intentionally blank and are not counted as loaders. |
| Tech | `apps/tech-app/src/app/loading.next.tsx` | `tech_components/PageLoader.tsx` -> local `SandboxLoadingState.tsx`; `src/style/sandbox.css` `wa-loader-spin`/pulse; Docker inventory refresh spinner. | Live and Tech-toned. Local `PageLoader` is used for router-null, React `Suspense`, and router fallback states. |

## Canonical App Entry And Segment Files

The following are route boundary files, including deliberately static/null boundaries:

- App Shell: `apps/app-shell-app/src/app/loading.tsx`, `dashboards/loading.tsx`, `sandbox/loading.tsx`.
- App Shell auth boundaries returning `null`: `confirm-email/loading.tsx`, `create-account/loading.tsx`, `forgot-password/loading.tsx`, `login/loading.tsx`, `reset-password/loading.tsx`, `sign-in/loading.tsx`, `verify-email/loading.tsx`.
- Public frontend: `apps/front-end/src/app/loading.next.tsx`.
- Workspaces: `apps/{chat,creative,crm,customer-success,finance,game,legal,product,project-management,tech}-app/src/app/loading.next.tsx`.
- Compatibility entry shims: `apps/creative-app/creative_components/loading.tsx`, `apps/customer-success-app/src/app/customer_succes_components/loading.tsx`, `apps/finance-app/src/app/finance_components/loading.tsx`, `apps/legal-app/legal_components/loading.tsx`, `apps/product-app/product_components/loading.tsx`, `apps/project-management-app/src/app/project_mangement_components/loading.tsx`.
- Chat exception: `apps/chat-app/chat_components/loading.tsx` duplicates the entry component instead of re-exporting the canonical file.

## App-Local Feature Indicator Map

This map groups source files that render animated pending-work indicators beyond the canonical route loaders. Shared components and their mirrored copies are listed once by family.

### App Shell, Mobile, And Tools/Sandbox

- Native indicators: `apps/app-shell-app/mobile-app/src/app/src/App.tsx`.
- Shared primitives: `shell_components/{button,spinner,skeleton,lazy-chart,sidebar}.tsx`, `platform/static-server/src/loading-state.tsx`.
- Shell actions: `shell_components/AccountSwitcher.tsx`, `shell_pages/{AppSpeedPage,CICDPage,CacheBustRedirect,DNSHandlerPage,DataPipelinePage,DatabaseManagementPage,DevPage,DesignSystemPage,ForgotPasswordPage,LoginPage,OAuthCallbackPage,ResetPasswordPage,SettingsPage,SignupPage,ViewOptionsRedirect}.tsx`.
- App Shell backend/tools: `src/app/components/backend/{AgencyConsolePanel,ProfileIntegrationsWorkspace,ProfilePage}.tsx`, `src/app/components/tools/WorkflowBuilderRuntimePage.tsx`.
- Tools/Sandbox mirrors and feature indicators: `src/sandbox/src/pages/{auth,crm,development,marketing,product,sales,settings,tech,tools}/**/*.tsx` using `Spinner`, `Loader2`, `RefreshCw`, or `wa-loader-icon`.
- Tools/Sandbox feature skeletons: `src/sandbox/src/pages/account-management/{CompanyManagementPage,LocationManagementPage,NicheManagementPage,RouteManagementPage,RoutesPage}.tsx`, `pages/logs/ConversationLogPage.tsx`, `pages/manager/LanderManagerPage.tsx`, and marketing manager pages using the shared `Skeleton` primitive.

### Chat

- `chat_components/{ChatArea,FilteringIndicator,PhoneDialerPanel,ScheduleMeetingPanel,TechCliComposer,VoiceMessagePanel}.tsx`.
- `chat_components/ChatListPanelLoadingState.tsx` is live through CRM research/entity panels.
- `chat_components/Skeletons.tsx` defines `SidebarSkeleton`, `ChatAreaSkeleton`, `MessageSkeleton`, `ContactPanelSkeleton`, and `InboxConversationSkeleton`, but the scan found no import outside that file.

### Creative

- Page actions: `src/app/pages/{AudiencesPage,BrandThemesPage,CampaignsPage,DecksPage,GraphicsLabPage,HeadlineLabPage,LeadCaravanContentPage,LeadMagnetsPage,ObjectsPage,PixelSetupPage,SwipeFilePage,WritersRoomPage}.tsx`.
- Email/content/video: `src/app/features/email-builder/{EmailBuilder,GenerateImageField,SendDialog}.tsx`, `marketing-content/components/create-post-modal.tsx`, `product-copy/ProductCopyGenerator.tsx`, `video-editor/AiVideoClipGenerator.tsx`.
- Landing-page builder: `src/app/features/landing-page-builder/page.tsx`, `components/builder/{AssetLibraryModal,ProjectSeoModal,PropertiesPanel,PublishDropdown,TemplateModal}.tsx`, and `components/builder/projectManager/ProjectListModal.tsx`.
- Projects and roadmap: `src/app/features/projects-directory/{diff-preview,edit-panel,page,publish-controls}.tsx`, `roadmap-creative/components/LandingPagesPage.tsx`.
- Other live actions: `features/creatives/studio-page.tsx`, `features/sales/{wave-one-resources-page,wave-two-meeting-quality-page}.tsx`, `features/visitor-fingerprint-lab/page.tsx`, and `creative_components/{CampaignWizard,creative_components/CreativeStudioUploadTab}.tsx`.
- Content skeletons: `creative_components/skeleton-loaders.tsx` and `features/landing-page-builder/components/builder/ux/SkeletonLoading.tsx` with imports from Canvas, ComponentPanel, EnhancedLayersPanel, PropertiesPanel, and Toolbar.

### CRM

- Navigation/admin: `crm_components/UserMenu.tsx`, `src/features/admin/pages/PermissionsPage.tsx`.
- Workflows: `src/features/growth/components/WorkflowBuilder/{WorkflowBuilder,WorkflowLifecyclePanel}.tsx`, `src/features/growth/pages/{AutomationsSolidPage,CalendarPage}.tsx`.
- People and enrichment: `src/features/people/pages/{CompanyDetailPage,ContactDetailPage,PropertyDetailPage}.tsx`, `pages/list/{CompaniesPage,ContactsPage,ContactsPageV2,PropertiesPage}.tsx`.
- Offers: `src/features/offers/pages/NicheDetailModal.tsx`.
- Page skeleton implementation: `crm_components/CrmPageKit.tsx` plus `src/style/app.css` `crm-skeleton-shimmer`.
- Canonical loading profiles: `crm_components/{CrmPageLoadingState,CrmStartupState}.tsx`; `src/app/crm_components/*` are re-export shims.

### Customer Success, Finance, Product, Projects, And Tech

- Customer Success: `customer_succes_components/SuccessPageFrame.tsx` adds a motion-safe fetch spinner to the shared route family.
- Finance: no independent spinner keyframe was found; `App.tsx`, route files, pages, and merchant panels use the two shared-family `FinanceRouteLoadingState` implementations.
- Product: `product_components/ProductRouteLoadingState.tsx` owns both the animated shared route card and the content-shaped skeleton; `product_pages/ShipmentInformationPage.tsx` has a compatibility `wa-loader-icon` action indicator.
- Projects: `project_mangement_components/{ProjectsDataPage,ScheduleWorkspacePage,WorkloadWorkspacePage}.tsx`, `admin/DesignSystemManager.tsx`, and `src/features/projects-github/GitHubProjectsDashboardPage.tsx` render shared spinners or conditional refresh rotation.
- Tech: `src/features/docker-inventory/DockerInventoryPage.tsx` renders a conditional refresh spinner; route loading stays in `tech_components/{PageLoader,SandboxLoadingState}.tsx`.

## Standalone Site Inventory

| Site | Loading UI source | Animation | Source status and gap |
| --- | --- | --- | --- |
| `_starter-template` | `src/lib/checkout/boot.ts` status text; HVAC template `src/app/pages/Booking.tsx` in Astro and raw-Vite variants | Two `Loader2 animate-spin` booking indicators. Starter checkout itself only updates loading text. | Non-deployed source catalog. The copied `components/ui/skeleton.tsx` files across template variants have no runtime imports and are candidates, not live skeleton proof. |
| `bookwithbenji` | `src/components/BookingScheduler.astro`, `public/booking-engine.js`, `public/styles.css` | None; `booking-loading` is static text inside an `aria-busy` calendar region. | Live static loading state for availability and reservation work. |
| `keystroke-lock` | None | None | No loading UI found; the only `loading` source hit was image lazy-loading and is excluded. |
| `leadcarvan` | `public/styles.css`; `src/lib/checkout/leadcarvan-checkout.ts`; `public/{booking-engine,form-engine,estimate-engine,quiz-engine,webinar-register}.js`; `src/components/BookingScheduler.astro`; `src/pages/forgot-password.astro` | Live hosted-card `checkout-skeleton` shimmer; reduced-motion rule disables it. Other form/booking/payment loading states are static text/status changes with `aria-busy` where implemented. | The `/animations` page demonstrates the same checkout skeleton but is documentation/demo usage, not a second implementation. |
| `oneandonlybenji` | None | None | No loading UI found. `public/motion.css` contains reveal animation only, which is outside this index. |
| `wa-aas` | `src/app/_components/PageLoadingFallback.tsx`; `src/app/_components/AuthPages.tsx`; cart `Suspense` fallback | `LoaderCircle` spin for cart route fallback and auth submits/resend. Route spinner has `motion-reduce:animate-none`; auth spinner uses the local CSS-module spin class. | Live. No root `loading.tsx`/`loading.next.tsx` exists in this site package. `src/app/fe_components/PageLoadingFallback.tsx` is a re-export; `front_end_*` and `legacy-flat-app-routes` are compatibility trees, not separate canonical implementations. |
| `yourhvacinfo` | None | None | No loading UI found. |
| `yoursolarinfo` | None | None | No loading UI found; `loading` hits are image loading attributes and analytics-loader terminology, both excluded. |

## Duplicate, Dead, Or Non-Canonical Candidates

| Candidate | Classification | Evidence |
| --- | --- | --- |
| `apps/chat-app/chat_components/loading.tsx` | Duplicate compatibility implementation | Repeats the canonical entry JSX instead of re-exporting `src/app/loading.next.tsx` and omits the explicit namespace. |
| `apps/chat-app/chat_components/Skeletons.tsx` | Unimported candidate | Exports five pulse-skeleton families; no external runtime import was found. |
| `apps/game-app/src/app/game_components/GameRouteLoadingState.tsx` | Unimported candidate | Defines route screen/panel variants; no external runtime import was found. |
| `apps/finance-app/src/app/finance_components/FinanceRouteLoadingState.tsx` and `route-data-state.tsx` | Live duplicate family | Router fallbacks import the first; finance pages and merchant panels import the second. |
| `apps/crm-app/src/app/index.html` | Non-canonical boot-loader candidate | Contains a full WebGL/CSS boot loader, but current Next package/config source does not reference this document. |
| `sites/_starter-template/**/components/ui/skeleton.tsx` | Copied unimported candidates | Present across template variants; no runtime import was found in the template catalog. |
| App-local `loading.tsx` shim files | Compatibility shims | Creative, Customer Success, Finance, Legal, Product, and Projects re-export their canonical `loading.next.tsx`; they do not define separate animation families. |

## Accessibility And Reduced-Motion Notes

- The shared workspace family exposes status/live-region semantics through `WorkspaceLoadingCard` and disables CSS tracks and shell pulses under `prefers-reduced-motion: reduce`.
- `WorkspaceLoaderBar` checks the reduced-motion media query before starting its RAF loop and also respects the shader-disabled preference.
- The shared `Spinner`, `wa-loader-icon`, and `Skeleton` styles are disabled under reduced motion in `apps/app-shell-app/src/style/style/tokens.css`.
- The public frontend sweep and Lead Caravan checkout shimmer have explicit reduced-motion fallbacks.
- Raw app-local `animate-spin` markers are inconsistent: some use `motion-safe:` or `motion-reduce:animate-none`, while others rely on Tailwind animation directly. This index records their locations but does not claim all are reduced-motion compliant.
- Static loading text in Book With Benji and most Lead Caravan form flows avoids motion but should retain `aria-busy`/live-region semantics consistently.

## Reproducible Source Scan

Start with runtime source only:

```bash
rg --files apps sites \
  -g '!**/node_modules/**' -g '!**/.next/**' -g '!**/.astro/**' \
  -g '!**/dist/**' -g '!**/build/**' -g '!**/.turbo/**' \
  -g '!**/coverage/**' -g '!**/test-results/**' -g '!**/playwright-report/**'
```

Find named loader implementations and route files:

```bash
rg --files apps sites \
  -g '!**/node_modules/**' -g '!**/.next/**' -g '!**/.astro/**' \
  -g '!**/dist/**' -g '!**/build/**' \
  | rg -i '(^|/)[^/]*(loading|loader|spinner|skeleton|shimmer)[^/]*\.(tsx?|jsx?|css|scss|astro|html)$'
```

Find rendered animation/status markers:

```bash
rg -n '<Spinner\b|<Loader2\b|<LoaderCircle\b|ActivityIndicator|wa-loader-icon|animate-spin|aria-busy|chat-skeleton-pulse|creative-skeleton|crm-skeleton|checkout-skeleton|@keyframes[^\{]*(loader|loading|spin|shimmer|skeleton)' \
  apps sites \
  -g '*.{ts,tsx,js,jsx,mjs,cjs,css,scss,astro,html}' \
  -g '!**/node_modules/**' -g '!**/.next/**' -g '!**/.astro/**' \
  -g '!**/dist/**' -g '!**/build/**' -g '!**/*.test.*' -g '!**/*.spec.*'
```

Trace whether candidates are live:

```bash
rg -n 'WorkspaceSubAppLoading|RouteLoadingState|PageLoader|ChatAppLoadingState|CrmPageLoadingState|FinanceRouteLoadingState|ProductRouteLoadingState|SkeletonLoading|SkeletonChart' \
  apps sites \
  -g '*.{ts,tsx,js,jsx,astro}' \
  -g '!**/node_modules/**' -g '!**/.next/**' -g '!**/.astro/**' \
  -g '!**/dist/**' -g '!**/build/**' -g '!**/*.test.*'
```

## Verification Boundary

This index proves current source presence, import relationships, and the absence of matching runtime-source markers in listed “none found” surfaces. It does not prove that a loader becomes visible under real latency, that every loader resolves to a terminal state, or that a deployed/public host is serving this checkout. Those remain browser/runtime proof lanes in the standing App Loading Experience checklist.
