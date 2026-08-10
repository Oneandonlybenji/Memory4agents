# App Chrome Cross-Reference - Sidebar, Headers, Page Shells

Date: 2026-07-31
Checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/f52571e0ca12f5866d0780d5b42223489121b1eee40ca363999d3ccd09ad495e`
Related strategy: `.agents/reports/frontend-and-design/app-chrome-component-strategy-2026-07-31.md`
Related checklist: `.agents/Scrolls/checklists/app-chrome-component-strategy-checklist-2026-07-31.md`

## Scope

This report cross-references sidebar, header, and page-shell ownership across the cataloged app modules in this checkout. It is source-only evidence: it records current component ownership and wiring, but it does not prove authenticated runtime behavior, visual geometry, or browser hydration.

Primary sources scanned:

- `module-catalog.yml`
- `apps/README.md`
- `apps/app-shell-app/README.md`
- `apps/app-shell-app/STRUCTURE_OWNERSHIP.md`
- `apps/app-shell-app/platform/app-shell/src/components/workspace-app-frame.tsx`
- `apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx`
- `apps/app-shell-app/platform/app-shell/src/components/workspace-chrome-contract.md`
- `apps/app-shell-app/platform/app-shell/src/components/workspace-chrome-contract.test.ts`
- `apps/app-shell-app/platform/app-shell/src/components/workspace-selector.test.ts`
- `apps/app-shell-app/platform/app-shell/src/components/workspace-frame-crm-parity.test.ts`
- `apps/creative-app/creative_components/workspace-frame-spike.tsx`
- `apps/finance-app/src/app/finance_components/workspace-frame-spike.tsx`
- Layout, sidebar, and header components under the app modules listed below.

## Executive Summary

The canonical shared workspace chrome is `WorkspaceAppFrame` plus `WorkspaceSidebar` in `apps/app-shell-app/platform/app-shell/src/components/`.

Promoted workspace apps currently on the shared frame:

- CRM
- Customer Success
- Legal
- Product
- Tech

CRM uses the shared page shell and shared sidebar owner, but still supplies a custom `CrmHeader` through `renderHeader`. Its header now reuses shared search, theme, snapshot, and notification-bell primitives while retaining CRM-owned data-source, onboarding, live-notification row, and command-palette behavior. Customer Success, Legal, Product, and Tech use the default shared header surface with app-provided `headerActions`.

App-local chrome remains live in Chat, Creative, Finance, Project Management, and Game. These are not all equivalent drift:

- Chat has a conversation and channel rail, not a simple route sidebar.
- Creative has folder/editor/status-specific chrome.
- Finance has permission, readiness, command, and runtime search behavior embedded in its shell.
- Project Management has project-specific favorites, pinned projects, task stats, sync state, and read-only gates.
- Game uses an in-page section rail rather than a router workspace shell.

Creative and Finance now also have non-live `WorkspaceAppFrame` spike components. The live local shells are intentionally untouched until parity, runtime, and browser proof exist.

App Shell host, `apps/front-end`, Desktop, and Mobile are separate shell categories. They should not be judged against authenticated workspace sidebar parity without a separate decision.

## Shared Chrome Owners

| Owner | Path | Role | Current consumers |
| --- | --- | --- | --- |
| `WorkspaceAppFrame` | `apps/app-shell-app/platform/app-shell/src/components/workspace-app-frame.tsx` | Shared app page shell. Owns skip link, optional global search, mobile sidebar overlay, shared sidebar placement, default workspace header, and main content slot. | CRM, Customer Success, Legal, Product, Tech, plus Product legacy layout. |
| `WorkspaceSidebar` | `apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx` | Shared sidebar. Owns `data-sidebar-slot="workspace"`, launchpad brand, workspace selector slot, flat or nested nav sections, optional app-shell global nav, footer nav, loading state, and collapse state. | Rendered through `WorkspaceAppFrame` consumers. |
| `WorkspaceSelector` | `apps/app-shell-app/platform/app-shell/src/components/workspace-selector.tsx` | Shared workspace switcher used by both shared-frame and local-shell apps. | CRM, Customer Success, Legal, Product, Tech, Chat, Creative, Finance, Game, Projects. |
| `WorkspaceHeaderSearchTrigger` | `apps/app-shell-app/platform/app-shell/src/components/workspace-header-search-trigger.tsx` | Shared in-header command/search trigger. | Customer Success, Legal, Product, Tech, CRM, Creative spike, Finance spike. |
| `WorkspaceThemeToggle` | `apps/app-shell-app/platform/app-shell/src/components/workspace-theme-toggle.tsx` | Shared theme action wired to the shared theme store. | Customer Success, Legal, Product, Tech, CRM, Creative spike, Finance spike. |
| `WorkspaceSnapshotBadge` | `apps/app-shell-app/platform/app-shell/src/components/workspace-snapshot-badge.tsx` | Shared snapshot/freshness indicator for frame slots and bespoke headers. | CRM, Creative, Finance, Chat, Creative spike, Finance spike. |
| `WorkspaceNotificationBell` | `apps/app-shell-app/platform/app-shell/src/components/workspace-notification-bell.tsx` | Shared notification trigger/panel shell with app-owned row escape hatch. | CRM, Finance, Finance spike. |
| Shared workspace styles | `apps/app-shell-app/platform/app-shell/src/styles/workspace-sidebar.css`, `apps/app-shell-app/platform/app-shell/src/styles/workspace-surface-enrichment.css` | Sidebar/header/surface styling hooks used by shared frame and several local shells. | Shared-frame apps and selected local-shell apps. |

## Cross-Reference Matrix

| App module | Primary page shell | Sidebar owner/type | Header owner/type | Content outlet | Status |
| --- | --- | --- | --- | --- | --- |
| App Shell host | `apps/app-shell-app/src/app/layout.tsx`; `FrontendLayout.tsx`; `BackendLayout.tsx`; `AuthLayout.tsx`; sandbox layouts | Root/frontend/backend/auth have no workspace sidebar. Sandbox uses local `AppSidebar`. | `FrontendHeader`, `BackendHeader`, auth brand/top controls, sandbox `SandboxHeader`. | Next `children` and sandbox SPA routes. | Separate host/control-plane shell category. |
| CRM | `apps/crm-app/crm_components/Layout.tsx` via `apps/crm-app/src/app/crm_components/Layout.tsx` re-export | Shared `WorkspaceSidebar` through `WorkspaceAppFrame`; nested sections built from `crm_components/navigation.ts`. | Custom `CrmHeader` passed through `renderHeader`; shared search/theme/snapshot/notification-bell primitives are used where behavior matches. | `Outlet` inside `CrmAppErrorBoundary`, plus mobile nav, command palette, department chat. | Shared frame and shared sidebar; custom header retained for CRM-owned data-source/onboarding behavior. |
| Customer Success | `apps/customer-success-app/src/app/customer_succes_components/Layout.tsx` | Shared `WorkspaceSidebar`; nested `successSidebarNavSections`. | Default shared frame header with `WorkspaceHeaderSearchTrigger` and `WorkspaceThemeToggle`. | `Outlet`, command palette, department chat. | Shared frame, shared sidebar, shared header. |
| Legal | `apps/legal-app/src/app/Layout.tsx` | Shared `WorkspaceSidebar`; filtered `visibleNavItems`. | Default shared frame header with search trigger and theme toggle. | `WorkspaceRouteDataState` plus `Outlet`, command palette, department chat. | Shared frame, shared sidebar, shared header. |
| Product | `apps/product-app/src/app/Layout.tsx` | Shared `WorkspaceSidebar`; nested sections from `productNavigationGroupDefinitions`. | Default shared frame header with search trigger and theme toggle. | `Outlet`, command palette, global search, department chat. | Shared promoted shell. Legacy/generated Product surfaces still exist. |
| Product legacy/generated | `apps/product-app/product_components/Layout.tsx`; `apps/product-app/product_components/tracking-app/layout.tsx` | Legacy layout uses shared frame; tracking app has standalone generated `Sidebar`. | Legacy layout uses default frame header; tracking app has `page-header.tsx`. | `Outlet`. | Not the primary promoted Product workspace. |
| Tech | `apps/tech-app/src/app/App.tsx` | Shared `WorkspaceSidebar`; nested `techNavSections`. | Default shared frame header with search trigger and theme toggle. | `Outlet`, command palette, department chat. | Shared promoted shell. |
| Tech sandbox/legacy | `apps/tech-app/tech_components/Layout.tsx` | Local `AppSidebar` under a `SidebarProvider`. | `SandboxHeader` and mobile header. | Sandbox route outlet. | Legacy/sandbox exception, not promoted `/tech` frame. |
| Chat | `apps/chat-app/chat_components/ChatApp.tsx` | Local `chat_components/Sidebar.tsx`; data-driven conversation/channel rail using shared `WorkspaceSelector`. | Bespoke `ChatHeader.tsx`. | Chat body panels, selected conversation/room/context panes. | App-local exception for conversation workspace behavior. |
| Creative | `apps/creative-app/creative_components/Layout.tsx`; non-live spike `workspace-frame-spike.tsx` | Live local `creative_components/Sidebar.tsx`; folders/groups using shared `WorkspaceSelector`. Spike maps groups/folders into `WorkspaceSidebarSection`. | Live bespoke `TopBar.tsx`; spike uses shared search/theme/snapshot frame slots. | `Outlet`, department chat, data providers. | App-local exception remains live; frame spike exists for parity work. |
| Finance | `apps/finance-app/src/app/finance_components/layout.tsx`; non-live spike `workspace-frame-spike.tsx` | Live inline local sidebar in layout; permission/readiness/search aware; uses shared `WorkspaceSelector`. Spike maps permission-filtered routes into `WorkspaceSidebarSection` and preserves query parameters through `renderNavLink`. | Live bespoke `FinanceHeader.tsx` using shared snapshot and notification components; spike uses frame header slots. | `Outlet`, command palette, global search, department chat. | App-local shell remains live; frame spike exists for parity work. |
| Project Management | `apps/project-management-app/src/app/project_mangement_components/Layout.tsx` | Local `Sidebar.tsx`; project favorites, pinned projects, counts, filters, and read-only gates; uses shared `WorkspaceSelector`. | Bespoke `ProjectsHeader.tsx`. | `Outlet` or `ProjectsNotFound`, sync banner, command palette, global search, department chat. | App-local exception for project-specific navigation behavior. |
| Game | `apps/game-app/src/app/App.tsx` | Local `game_components/Sidebar.tsx`; in-page section rail using shared `WorkspaceSelector`. | Static `GameHeader.tsx`. | In-page sections inside `GameStudio`. | Local in-page app shell, not router workspace frame. |
| Front-end compatibility | `apps/front-end/src/app/layout.next.tsx`; `PublicRoute.tsx` | No workspace sidebar. Public nav in `PublicRoute`. | Local public navigation/hero shell. | Public route content. | Public compatibility shell, not authenticated workspace chrome. |
| Desktop Media Organizer | `apps/desktop/src/renderer/App.tsx` | Local Electron sidebar. | Local topbar. | Local-first workspace panels. | Non-web Electron app. |
| Mobile companion | `apps/app-shell-app/mobile-app/src/app/src/App.tsx` | No sidebar. | Native mobile header/action row. | Scrollable workspace/status cards. | Expo companion app, not web workspace chrome. |

## Per-App Source Map

| App | Shell files | Sidebar files | Header files |
| --- | --- | --- | --- |
| App Shell host | `apps/app-shell-app/src/app/layout.tsx`; `apps/app-shell-app/src/app/FrontendLayout.tsx`; `apps/app-shell-app/src/app/BackendLayout.tsx`; `apps/app-shell-app/src/app/AuthLayout.tsx`; `apps/app-shell-app/src/app/sandbox/layout.tsx` | `apps/app-shell-app/src/sandbox/src/components/layout/AppSidebar.tsx` | `apps/app-shell-app/src/app/FrontendHeader.tsx`; `apps/app-shell-app/src/app/BackendHeader.tsx`; sandbox header components |
| CRM | `apps/crm-app/crm_components/Layout.tsx` | Shared `WorkspaceSidebar`; nav source `apps/crm-app/crm_components/navigation.ts` | `apps/crm-app/crm_components/CrmHeader.tsx`; `apps/crm-app/crm_components/NotificationCenter.tsx` |
| Customer Success | `apps/customer-success-app/src/app/customer_succes_components/Layout.tsx` | Shared `WorkspaceSidebar` | Default `WorkspaceAppFrame` header |
| Legal | `apps/legal-app/src/app/Layout.tsx` | Shared `WorkspaceSidebar` | Default `WorkspaceAppFrame` header |
| Product | `apps/product-app/src/app/Layout.tsx`; legacy `apps/product-app/product_components/Layout.tsx`; generated `tracking-app/layout.tsx` | Shared `WorkspaceSidebar`; generated `tracking-app/sidebar.tsx` | Default `WorkspaceAppFrame` header; generated `tracking-app/page-header.tsx` |
| Tech | `apps/tech-app/src/app/App.tsx`; legacy `apps/tech-app/tech_components/Layout.tsx` | Shared `WorkspaceSidebar`; legacy `AppSidebar` | Default `WorkspaceAppFrame` header; legacy `SandboxHeader` |
| Chat | `apps/chat-app/chat_components/App.tsx`; `apps/chat-app/chat_components/ChatApp.tsx`; `apps/chat-app/chat_components/layout.tsx` | `apps/chat-app/chat_components/Sidebar.tsx` | `apps/chat-app/chat_components/ChatHeader.tsx` |
| Creative | `apps/creative-app/creative_components/Layout.tsx`; spike `apps/creative-app/creative_components/workspace-frame-spike.tsx` | `apps/creative-app/creative_components/Sidebar.tsx`; spike `WorkspaceSidebarSection` adapter | `apps/creative-app/creative_components/TopBar.tsx`; spike shared frame slots |
| Finance | `apps/finance-app/src/app/finance_components/layout.tsx`; spike `apps/finance-app/src/app/finance_components/workspace-frame-spike.tsx` | Inline in `layout.tsx`; spike `WorkspaceSidebarSection` adapter | `apps/finance-app/src/app/finance_components/FinanceHeader.tsx`; spike shared frame slots |
| Project Management | `apps/project-management-app/src/app/project_mangement_components/Layout.tsx` | `apps/project-management-app/src/app/project_mangement_components/Sidebar.tsx` | `apps/project-management-app/src/app/project_mangement_components/ProjectsHeader.tsx` |
| Game | `apps/game-app/src/app/App.tsx` | `apps/game-app/src/app/game_components/Sidebar.tsx` | `apps/game-app/src/app/game_components/GameHeader.tsx` |
| Front-end compatibility | `apps/front-end/src/app/layout.next.tsx`; `apps/front-end/src/app/PublicRoute.tsx` | None | Public nav in `PublicRoute.tsx` |
| Desktop | `apps/desktop/src/renderer/App.tsx` | Inline local Electron sidebar | Inline local Electron topbar |
| Mobile | `apps/app-shell-app/mobile-app/src/app/src/App.tsx` | None | Native mobile header in `App.tsx` |

## Current Alignment

Shared-frame aligned:

- CRM: shared page shell and sidebar, custom header.
- CRM custom header now consumes `WorkspaceHeaderSearchTrigger`, `WorkspaceThemeToggle`, `WorkspaceSnapshotBadge`, and `WorkspaceNotificationBell`; CRM-specific data labels, onboarding tooltips, and live notification rows remain app-owned.
- Customer Success: shared page shell, sidebar, and default header.
- Legal: shared page shell, sidebar, and default header.
- Product: shared promoted shell, sidebar, and default header.
- Tech: shared promoted shell, sidebar, and default header.

Partially aligned local shells:

- Chat, Creative, Finance, Project Management, and Game use shared selector and/or shared styling primitives, but own their page shell and header.
- Finance additionally reuses shared snapshot and notification header primitives.
- Creative and Finance have source-only `WorkspaceAppFrame` spikes, but the live local shells are still the runtime owners.

Separate shell categories:

- App Shell host layouts.
- App Shell sandbox.
- `apps/front-end` public compatibility routes.
- Desktop Electron app.
- Mobile Expo companion app.

## Drift And Follow-Up

The earlier sidebar-only checklist is stale for CRM: CRM is now a shared-frame/sidebar consumer with a custom header. The remaining convergence question is not "which apps have sidebars", but which app-local shells are intended exceptions versus future `WorkspaceAppFrame` migrations.

Recommended next decisions:

- Treat Customer Success, Legal, Product, and Tech as the shared-frame baseline.
- Treat CRM as shared-frame with a documented custom-header exception for CRM-owned data/source/onboarding behavior; shared search, theme, snapshot, and notification trigger chrome are already normalized.
- Do not migrate Chat, Projects, or Game without an explicit parity design because their sidebars are not simple route lists.
- Evaluate Creative and Finance first if the goal is to reduce remaining app-local chrome, because their shells most closely resemble workspace route shells.
- If visual/runtime proof is needed, run an authenticated browser pass that checks sidebar slot placement, header placement, route outlet hydration, and mobile collapse behavior for each promoted app.

## Verification

Completed:

- Source scan of cataloged app modules and app-shell shared chrome.
- Source read of shared frame/sidebar owners.
- Source read of app layout/header/sidebar owners.
- Existing app-shell component tests read as source evidence for shared-frame and workspace-selector consumers.
- Added component-facing chrome contract doc and source guard: `apps/app-shell-app/platform/app-shell/src/components/workspace-chrome-contract.md` and `workspace-chrome-contract.test.ts`.
- Normalized CRM matching header pieces to shared primitives while retaining CRM-owned data/onboarding/live notification rows.
- Added non-live Creative and Finance `WorkspaceAppFrame` spike components while leaving live local shells intact.
- Focused source tests passed: `bun test apps/app-shell-app/platform/app-shell/src/components/workspace-chrome-contract.test.ts apps/app-shell-app/platform/app-shell/src/components/workspace-selector.test.ts apps/app-shell-app/platform/app-shell/src/components/workspace-frame-crm-parity.test.ts` with 22 tests and 0 failures.
- Spike adapter tests passed: `bun test creative-workspace-frame-spike.test.ts` in `apps/creative-app/src/app` and `bun test finance-workspace-frame-spike.test.ts` in `apps/finance-app/src/app`.
- App-local typechecks passed: `bun run --cwd apps/crm-app/src/app check-types`, `bun run --cwd apps/creative-app/src/app check-types`, and `bun run --cwd apps/finance-app/src/app check-types`.
- Checklist index refresh passed: `bun run checklists:refresh` updated `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` and `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.json`.
- Checklist updated to reference this report.

Not completed in this pass:

- `bun run --cwd apps/app-shell-app/platform/app-shell check-types` was attempted but failed on existing platform/sandbox/test-environment baseline errors, including `workspace-frame-crm-parity.test.ts` `tailwindImport`, missing Bun globals, missing `next/script`, and many sandbox dependency resolution errors.
- No root build.
- No authenticated browser proof.
- No screenshot or geometry proof.
- Report-doc index refresh was attempted with `bun run strategy:report:index` and failed on `EROFS` while writing `.agents/Scrolls/indexes/REPORT_DOC_INDEX.md`.
