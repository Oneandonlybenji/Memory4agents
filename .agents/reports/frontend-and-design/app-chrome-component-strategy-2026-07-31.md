# App Chrome Component Strategy

Date: 2026-07-31
Source report: `.agents/reports/frontend-and-design/app-chrome-cross-reference-2026-07-31.md`
Primary execution checklist: `.agents/Scrolls/checklists/app-chrome-component-strategy-checklist-2026-07-31.md`
Related historical checklist: `.agents/Scrolls/checklists/sidebar-structural-standardization-checklist-2026-07-07.md`

## Objective

Turn the sidebar/header/page-shell cross-reference into a component strategy that every app can follow. The target is not "one visual component forced onto every surface"; the target is one explicit chrome contract with shared components for workspace apps, app-owned adapters for justified exceptions, and clear source/test/runtime proof lanes.

## Component Ownership Rules

- Shared workspace runtime chrome belongs in `apps/app-shell-app/platform/app-shell/src/components/`.
- Shared primitive UI belongs in `apps/app-shell-app/shell_components/` and is consumed through generated `@wa-aas/ui-kit` exports after mirror generation.
- Apps must not import another app's local sidebar, header, or layout component directly.
- App-local shell code is acceptable only when the app needs app-specific state, route behavior, or domain navigation that the shared frame cannot model without feature loss.
- Promote by component contract, not by copying markup. Extend `WorkspaceAppFrame`, `WorkspaceSidebar`, or header slot components before adding another bespoke chrome wrapper.

## Shared Component Bundles

### Workspace Frame Bundle

This is the default bundle for authenticated route-nav workspaces.

| Component | Source | Purpose |
| --- | --- | --- |
| `WorkspaceAppFrame` | `apps/app-shell-app/platform/app-shell/src/components/workspace-app-frame.tsx` | Owns page shell, skip link, mobile sidebar overlay, sidebar placement, default workspace header, and main content slot. |
| `WorkspaceSidebar` | `apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx` | Owns workspace sidebar structure, flat or nested nav sections, workspace selector slot, footer nav, collapse state, and `data-sidebar-slot="workspace"`. |
| `WorkspaceSelector` | `apps/app-shell-app/platform/app-shell/src/components/workspace-selector.tsx` | Shared navigation selector for shared-frame and local-shell apps. |
| `GlobalSearchPalette` | `apps/app-shell-app/platform/app-shell/src/components/global-search-palette.tsx` | Federated app-shell search palette, usually mounted through the frame `globalSearch` slot or app root. |
| `WorkspaceHeaderSearchTrigger` | `apps/app-shell-app/platform/app-shell/src/components/workspace-header-search-trigger.tsx` | Header action that opens the app-owned command/search surface. |
| `WorkspaceThemeToggle` | `apps/app-shell-app/platform/app-shell/src/components/workspace-theme-toggle.tsx` | Shared header theme action for workspace apps. |
| `WorkspaceSnapshotBadge` | `apps/app-shell-app/platform/app-shell/src/components/workspace-snapshot-badge.tsx` | Shared status badge for snapshot freshness, stale, and offline states. |
| `WorkspaceNotificationBell` | `apps/app-shell-app/platform/app-shell/src/components/workspace-notification-bell.tsx` | Shared notification control for frame slots or bespoke headers. |
| `WorkspaceRouteDataState` | `apps/app-shell-app/platform/app-shell/src/components/route-data-state.tsx` | Shared empty/stale/error/degraded route state panel. |
| `WorkspaceShellLoadingLayout` | `apps/app-shell-app/platform/app-shell/src/components/workspace-shell-loading.tsx` | Shared app loading shell. |
| `LaunchpadBrand` | `apps/app-shell-app/shell_components/launchpad-brand.tsx` via `@wa-aas/ui-kit/primitives` | Brand primitive used inside shared and local chrome. |
| `DepartmentChatPanel` | `apps/app-shell-app/platform/department-chat/src/DepartmentChatPanel.tsx` | Department chat adjunct mounted beside the app shell. |

### Local Exception Bundle

This bundle is for apps whose sidebar is not a simple route-nav list. These apps should still reuse shared primitives, shared selectors, data attributes, and verification expectations.

Required shared pieces:

- `WorkspaceSelector`
- `LaunchpadBrand`
- `GlobalSearchPalette` when federated search is in scope
- `WorkspaceSnapshotBadge` and `WorkspaceNotificationBell` when the header has matching status or notification behavior
- `WorkspaceRouteDataState` for route empty/stale/error/degraded states where applicable
- `WorkspaceShellLoadingLayout` for app loading gates
- `data-sidebar-slot="workspace"` on any app-owned workspace sidebar

Allowed app-owned pieces:

- App-specific sidebar data models.
- App-specific header composition.
- App-specific route outlet wrappers.
- App-specific command palette wiring.
- App-specific mobile/collapse state when it is coupled to local behavior.

## App Target Matrix

| App | Current chrome bundle | Target component bundle | Strategy |
| --- | --- | --- | --- |
| CRM | Shared frame/sidebar plus custom `CrmHeader`. | Workspace Frame Bundle plus CRM header adapter. | Keep `WorkspaceAppFrame` and `WorkspaceSidebar`. Move header-only pieces toward shared header slots where they match `WorkspaceSnapshotBadge`, `WorkspaceNotificationBell`, search, and theme behavior. Keep CRM-specific data-source and onboarding behavior app-owned. |
| Customer Success | Shared frame/sidebar/default header. | Workspace Frame Bundle. | Treat as a baseline consumer. Keep nav sections, header actions, command palette, and department chat on shared frame primitives. |
| Legal | Shared frame/sidebar/default header. | Workspace Frame Bundle. | Treat as a baseline consumer. Preserve filtered nav, route data state, search trigger, and theme toggle. |
| Product | Shared promoted frame/sidebar/default header; legacy/generated surfaces exist. | Workspace Frame Bundle for promoted Product only. | Keep promoted `src/app/Layout.tsx` as the source of truth. Document Product legacy and tracking app shells as non-primary generated or legacy surfaces before any migration. |
| Tech | Shared promoted frame/sidebar/default header; sandbox/legacy `AppSidebar` exists. | Workspace Frame Bundle for promoted `/tech`; Local Exception Bundle for sandbox/legacy. | Keep promoted `src/app/App.tsx` on shared frame. Do not rewrite `tech_components/AppSidebar.tsx` unless sandbox shell migration is separately scoped. |
| Chat | Local `ChatApp`, local `Sidebar`, bespoke `ChatHeader`. | Local Exception Bundle. | Keep conversation/channel rail app-owned. Require shared selector, brand primitive, loading shell, snapshot badge where used, and stable sidebar data attributes. Do not force `WorkspaceAppFrame` until a conversation-rail slot exists. |
| Creative | Local `Layout`, `Sidebar`, `TopBar`. | Candidate Workspace Frame Bundle migration. | First migration candidate. Build `navSections` from Creative groups/folders, move shell-level search/theme/status actions into frame slots, and keep folder/editor data transforms app-owned. |
| Finance | Local `layout.tsx` sidebar and `FinanceHeader`; already uses shared snapshot/notification components. | Candidate Workspace Frame Bundle migration. | Second migration candidate. Extract nav model from inline layout, preserve `withFinanceRuntimeSearch`, permission filtering, readiness filtering, and header runtime badges. Use `renderNavLink` and header slots instead of duplicating frame structure. |
| Project Management | Local `Layout`, `Sidebar`, `ProjectsHeader`. | Local Exception Bundle. | Keep project rail app-owned because favorites, pinned projects, task stats, search, sync state, and read-only gates are domain behavior. Reuse shared selector, brand, route state, loading shell, and header primitives when behavior matches. |
| Game | Local in-page `GameStudio`, `Sidebar`, `GameHeader`. | Local Exception Bundle. | Keep as an in-page app shell. Use shared selector and brand primitive, but do not migrate to route workspace frame unless Game becomes a routed workspace. |
| App Shell host | Root, frontend, backend, auth, and sandbox shells. | Host shell category. | Keep separate. Apply this strategy only to authenticated workspace subapps, not public/backend/auth host chrome. |
| Front-end compatibility | Public route shell with no workspace sidebar. | Public shell category. | Keep outside workspace-frame parity. Cross-reference only for inventory. |
| Desktop | Electron renderer shell. | Native client shell category. | Keep outside web workspace-frame parity. Cross-reference only for inventory. |
| Mobile | Expo companion shell. | Native mobile shell category. | Keep outside web workspace-frame parity. Cross-reference only for inventory. |

## Implementation Phases

### Phase 0 - Freeze The Contract

- Keep the cross-reference report as the current source-derived inventory.
- Add a small chrome contract section to shared component docs or tests that names the component bundles above.
- Ensure the component test surface continues to assert shared-frame consumers and local-selector consumers.
- Do not start migrations until the app target matrix is accepted as the boundary.

### Phase 1 - Baseline Shared Consumers

- Treat Customer Success, Legal, Product, and Tech as the reference implementations.
- Add or extend source tests that verify each reference app passes through `WorkspaceAppFrame`.
- Verify each app mounts `GlobalSearchPalette`, app command trigger, theme action, route outlet, and department chat consistently.
- Keep Product legacy and Tech sandbox out of this baseline unless explicitly promoted.

### Phase 2 - Normalize CRM Header Without Reverting Its Migration

- Keep CRM on `WorkspaceAppFrame`.
- Inventory `CrmHeader` responsibilities into shared header slots, CRM-only slots, and domain-only data.
- Move only behavior that matches existing shared components to shared header primitives.
- Preserve CRM data-source labels, onboarding state, command palette, and mobile bottom nav as CRM-owned.

### Phase 3 - Migrate Creative And Finance First

Creative:

- Convert Creative sidebar groups/folders into `WorkspaceSidebarSection` data.
- Preserve folder open state, loading skeletons, live/offline labels, badges, and editor workflow context.
- Replace local shell placement with `WorkspaceAppFrame` only after parity tests prove nav behavior.
- Move `TopBar` pieces into `globalSearch`, `headerActions`, `headerSnapshot`, and app-owned command palette slots.

Finance:

- Extract the inline sidebar model from `finance_components/layout.tsx`.
- Preserve `withFinanceRuntimeSearch`, permission filtering, production-readiness filtering, app theme handling, and runtime status.
- Use `renderNavLink` for React Router search-param preservation.
- Replace local shell placement with `WorkspaceAppFrame` only after route/query/active-state tests pass.

### Phase 4 - Codify Exceptions

- Keep Chat, Project Management, and Game app-owned unless a new shared rail slot is designed.
- Require these local sidebars to keep `data-sidebar-slot="workspace"` and shared selector wiring.
- Move only generic header pieces to shared primitives when behavior matches.
- Add explicit exception comments or tests that prevent future agents from mistaking them for forgotten migrations.

### Phase 5 - Runtime And Visual Proof

For each app touched by implementation, collect proof in separate lanes:

- Source proof: exact component paths, imports, and app consumer tests.
- Type/test proof: app-local typecheck or focused component tests.
- Runtime proof: current checkout process, port, and mounted source provenance.
- Browser proof: authenticated route, visible sidebar, visible header, hydrated outlet, mobile collapse, console/network status.
- Visual proof: desktop and mobile screenshots only after runtime provenance is established.

## Component Promotion Decisions

Promote to shared app-shell components when:

- Two or more workspace apps need the same behavior.
- The API can stay app-agnostic.
- The component does not import app-local state, service code, or route contracts.
- The behavior can be covered by shared component tests.

Keep app-local when:

- The sidebar is a domain data rail rather than route navigation.
- The header is tightly coupled to app-specific data or command state.
- The component would need many app-specific boolean props.
- A local adapter can consume a shared primitive with less risk.

Likely shared promotions:

- Header action grouping around search, theme, snapshot, and notifications.
- Sidebar section adapter helpers for nested route navigation.
- Workspace shell route-state and loading variants.

Likely app-local adapters:

- CRM header data-source and onboarding controls.
- Chat conversation/channel rail.
- Creative folder/editor navigation transforms.
- Finance permission/readiness/query preservation.
- Projects favorites, pinned projects, task stats, and sync footer.
- Game in-page section selection.

## Acceptance Criteria

- Every cataloged app has one current chrome bundle and one target chrome bundle in this strategy.
- Every workspace route app either uses `WorkspaceAppFrame` or has a documented Local Exception Bundle reason.
- No app imports another app's local chrome components.
- Shared components stay in app-shell platform or generated UI-kit lanes according to ownership.
- Creative and Finance migrations are gated by parity tests before deleting local shell code.
- Chat, Projects, and Game exceptions keep shared selector/brand/data-attribute conventions.
- Runtime/browser claims are not marked complete from source inspection alone.

## First Execution Checklist

- [ ] Add a source guard that fails when promoted shared-frame apps stop rendering `WorkspaceAppFrame`.
- [ ] Add or update a guard that ensures local exception sidebars retain `WorkspaceSelector` and `data-sidebar-slot="workspace"`.
- [ ] Normalize CRM header pieces that already have shared primitives.
- [ ] Create a Creative migration spike using `WorkspaceAppFrame` without deleting the current local shell.
- [ ] Create a Finance migration spike using `WorkspaceAppFrame` without deleting the current local shell.
- [ ] Write exception notes/tests for Chat, Projects, Game, Product tracking, and Tech sandbox.
- [ ] Run focused tests and only then consider browser/runtime proof.

## Proof Status

This strategy is source-derived and planning-only. It does not implement migrations, run builds, or prove rendered app chrome.
