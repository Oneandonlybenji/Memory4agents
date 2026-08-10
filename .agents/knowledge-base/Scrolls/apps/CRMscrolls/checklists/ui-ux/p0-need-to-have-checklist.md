# CRM UI/UX P0 Need To Have Checklist

Purpose: define the non-negotiable CRM UI/UX work needed before the app can be trusted as a daily operator workspace.

Review date: 2026-06-03

Focused loading follow-up: `apps/crm-tool/scrolls/checklists/ui-ux/crm-loading-experience-fix-checklist.md`

Loading follow-up status 2026-06-07: P0 loading fixes are implemented and focused route/UX tests plus authenticated `quality:crm-e2e` passed. Browser/type/launch closeout remains blocked by broken local dependency symlinks after `bun install` failed to restore the root `.bun` package store; see the focused checklist for exact commands and next action.

## Source Evidence Reviewed

- `apps/crm-tool/crm_components/Layout.tsx`
- `apps/crm-tool/crm_components/Dashboard.tsx`
- `apps/crm-tool/crm_components/navigation.ts`
- `apps/crm-tool/crm_components/Sidebar.tsx`
- `apps/crm-tool/crm_components/MobileBottomNav.tsx`
- `apps/crm-tool/crm_components/CrmPageKit.tsx`
- `apps/crm-tool/src/app/crm-routes.ts`
- `apps/crm-tool/src/app/crm-entity-registry.ts`
- `apps/crm-tool/src/app/crm-production-scope.ts`
- `apps/crm-tool/src/app/operatingMode.ts`
- `.agents/knowledge-base/Scrolls/app/analysis/crm-redesign-brief.md`
- `.agents/knowledge-base/Scrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md`

## Review Findings

- The CRM has a modern shell, command palette, mobile bottom nav, live/offline bootstrap handling, and a shared `CrmPageKit`.
- The app still contains a large legacy page layer: 32 CRM page files import `@wa-aas/workspace-ui/LegacyWorkspaceLayout`.
- Source scan found 103 CRM TS/TSX files with inline `style={{ ... }}` and 88 CRM TS/TSX files with hard-coded color or legacy visual classes.
- `crm-entity-registry.ts` marks 60 CRM surfaces as `live`, while `crm-production-scope.ts` still separates a smaller GA route set from many deferred routes. This creates a UX risk if navigation labels imply production readiness for mock-backed or deferred screens.
- The app has explicit lab seed, offline, and backend modes. P0 UX must make those states obvious and impossible to confuse.

## P0 Definition

P0 means the CRM is navigable, truthful, accessible, and usable for core records and daily work. This is not polish. These are the changes needed before expanding the surface area or adding advanced interactions.

## Data Truth And Runtime State

- [x] Show the active data source in the shell and dashboard: backend, lab seed, offline fallback, or unavailable.
- [x] Show last sync time and sync health in the dashboard using clear severity language.
- [ ] Make empty-state copy distinguish "no records yet" from "backend unavailable" and "permission denied".
- [x] Prevent mock or lab seed content from appearing as production data.
- [ ] Audit every route marked `live` in `crm-entity-registry.ts`; downgrade any mock-backed or incomplete page to `demo`, `read-only`, `hybrid`, or `needs-setup`.
- [x] Ensure deferred routes use the existing live-data or rollout unavailable states instead of loading placeholder experiences.
  - Evidence (2026-08-01): `bun test crm-route-manifest.test.ts crm-production-scope.test.ts crm-deferred-surface-governance.test.ts` passed 16 tests with 1,178 assertions, including exact non-empty deferred-manifest coverage proving each production-deferred child route resolves to `CrmProductionScopeUnavailableRoute(<id>)` under an injected production runtime.
- [ ] Verify `CrmLiveDataUnavailableRoute` is reachable for non-live surfaces after the status audit.
- [ ] Ensure destructive or mutating UI actions clearly say whether they write to backend data, review queue data, or local-only state.
- [ ] Add a dashboard-level warning when CRM is running without `/backend/profile`, `/backend/session/check`, or `/backend/crm`.
- [x] Link data-state warnings to the relevant recovery action: refresh, connect integration, sign in, or open settings.

## Primary Information Architecture

- [ ] Keep the top-level workspace model to a small operator set: Home, People, Pipeline, Growth, Content, Legal, Ops.
- [x] Confirm every visible nav item maps to a real route, a clear gated state, or an intentional unavailable screen.
  - Evidence (2026-08-01): navigation and route-manifest suites passed 16 tests with 488 assertions, covering exact sidebar/palette parity, every discoverable shipped destination, stale IDs, redirect aliases, intentional hidden routes, and all 41 compatibility destinations.
- [ ] Remove duplicate or confusing paths from primary navigation when they represent the same job.
- [x] Keep legacy admin routes out of primary navigation unless they are required for daily operator work.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: PROOF LANE: source/test (executed). Shipped previously; a source-only reader gets this wrong because the authored legacyAdminItems array (legacy-metrics, legacy-schema, legacy-data-map) is still present in navigation.ts. It never renders: all three are merge-retire aliases, so filterCrmOwnedWorkspaceEntries drops them from both sidebar and palette, and because the resulting group has zero items the whole 'Legacy Admi
    Verifier: Substance holds, but the BUCKET IS WRONG — record it as implemented-this-session/uncommitted, not ALREADY-DONE. Independent live artifact: I executed a probe against the rendered crmWorkspaceNavSections (the array Layout.tsx:75/102 consumes) and got `legacy-metrics in rendered nav: false`, `legacy-schema: false`, `legacy-data-map: false`, and the admin section's group labels are exactly "Manager, Research" — no "Legacy Admin" group. I also reproduced their suite verbatim: 60 pass / 0 fail / 2358 expect() / exit=0, including the new `keeps legacy admin routes out of primary navigation` test. All three ids are genuine merge-retire aliases (crm-merge-retire-redirects.ts lines 23/28/33) so they 
- [ ] Make active workspace and active child route visible in desktop sidebar, collapsed sidebar, mobile bottom nav, and mobile More.
- [ ] Add breadcrumbs to all core list/detail/editor flows.
- [x] Make command palette search the same route set that the user can reach through navigation.
- [x] Verify keyboard shortcuts never conflict with focused inputs, editors, or textareas.
  - Evidence (2026-08-01): `CommandPalette.shortcuts.test.ts` passed 3 tests covering inputs, textareas, selects, contenteditable descendants, default-prevented editor events, and Cmd/Ctrl+K on non-editable targets.
- [ ] Ensure mobile More remains complete but not overwhelming: group links by operator job and keep controls reachable with one hand.
- [ ] Add route labels for all detail screens so the shell header does not fall back to unclear generic labels.

## Dashboard As Operator Workspace

- [ ] Make the dashboard answer: what needs attention, what changed, and what should be done next.
- [ ] Keep the first viewport focused on queues, sync health, and next actions, not a broad metric gallery.
- [x] Turn each dashboard card into a clear action path with a concrete destination.
- [x] Make first-run onboarding disappear or become secondary once real data exists.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: PROOF LANE: source + executed unit test (no browser). The defect was real and reproducible in source: Dashboard.tsx previously had `const shouldShowFirstRunPanel = isOnboardingEntry || contacts.length === 0;` so `?onboarding=1` kept the full-width brand-gradient onboarding hero at the TOP of the page even for a workspace full of real records. Replaced with resolveCrmFirstRunPanelPresentation({isOnboardingEntry, hasPr
    Verifier: Verified by direct read of the wiring, not by trusting the implementer's string-match test. `Dashboard.tsx:741-745` computes `resolveCrmFirstRunPanelPresentation({isOnboardingEntry, hasPrimaryData, contactCount: contacts.length})`; `hasPrimaryData` at :518 is `contacts.length > 0 || companies.length > 0 || offers.length > 0 || properties.length > 0`. Both halves of the row's disjunct hold once real data exists: normal entry + data -> `hidden` (panel not rendered at all), onboarding entry + data -> `secondary`, rendered at Dashboard.tsx:1000, i.e. AFTER the operating queue (:889) and the prospect-queue / manager-visibility grid (:917-998), with the brand-gradient hero classes swapped for `bor
- [ ] Keep dashboard metrics tied to visible source records so users can inspect the underlying list.
- [x] Add a "stale data" action when sync health is aging or stale.
- [x] Show priority queues for hot contacts, due follow-ups, new leads, and stalled records with accessible labels.
- [ ] Confirm dashboard charts have readable axes, tooltips, and fallback states on mobile.
- [ ] Avoid oversized decorative panels that push operator actions below the fold.
- [ ] Validate dashboard behavior for zero data, backend error, slow load, and populated backend data.

## Core Record Workflows

- [ ] Standardize Contacts, Companies, Accounts, Properties, and Offers list pages on one table/list pattern.
- [ ] Standardize detail pages on one record shell with owner, status, last activity, related records, and next action.
- [ ] Add consistent filters, search, sorting, pagination, and saved view affordances for core lists.
- [ ] Ensure table columns do not overflow or collapse into unreadable cells on tablet and mobile.
- [ ] Keep row actions visually stable and keyboard reachable.
- [ ] Make record write actions explicit: create, edit, assign owner, add note, add task, and review change.
- [ ] Show validation errors next to the field that needs correction.
- [ ] Preserve user context when moving from list to detail and back.
- [ ] Add consistent loading, error, read-only, and empty states to every core list/detail route.
- [ ] Verify core record routes work with real backend payloads, not only offline or mock data.

## Visual And Interaction Baseline

- [x] Stop adding new legacy `LegacyWorkspaceLayout` pages.
- [ ] Move the highest-traffic legacy pages onto `CrmPageKit` shell sections first.
- [ ] Replace inline styles on core shell, dashboard, and core record pages with tokens or shared classes.
- [ ] Replace literal colors and single-page visual inventions with design-system tokens.
- [ ] Keep cards, panels, tables, forms, buttons, tabs, badges, and toolbars visually consistent across core flows.
- [ ] Use icon-only buttons only when an accessible label and tooltip are present.
- [ ] Keep dense CRM screens work-focused: compact headers, scan-friendly tables, and restrained visual hierarchy.
- [ ] Do not place cards inside cards or style whole page sections as floating cards.
- [ ] Remove decorative gradients, oversized cards, or visual noise that competes with operator actions.
- [ ] Keep text from truncating critical business values unless the full value is available by tooltip or detail view.

## Accessibility And Responsive Gates

- [ ] Verify focus order through shell header, sidebar, command palette, dashboard, tables, and modals.
- [ ] Ensure every icon button has an accessible name.
- [ ] Ensure mobile overlay, sidebar, command palette, menus, and modals trap and restore focus correctly.
- [ ] Confirm route changes move focus or scroll state predictably.
- [ ] Test keyboard-only navigation for the dashboard, command palette, sidebar, and one core list/detail pair.
- [ ] Check color contrast for status badges, chips, nav active states, chart labels, and disabled controls.
- [ ] Verify mobile layout at 320px, 375px, 430px, and landscape short-height viewports.
- [ ] Verify desktop layout at 1280px and 1440px without content overlap.
- [ ] Confirm sticky headers, bottom nav, modals, and dropdowns do not hide form fields or action buttons.
- [ ] Ensure loading states do not shift layout after data arrives.

## Verification

- [x] Run CRM typecheck or the closest app-local type gate.
- [x] Run existing CRM readiness tests.
- [ ] Run a desktop and mobile Playwright smoke for dashboard, contacts, contact detail, companies, and offers.
- [ ] Capture screenshots for empty, loading, error, offline, lab seed, and populated backend states.
- [x] Run a route/nav link audit against `crmRoutes`, `crmWorkspaceSections`, and `crmCommandNavItems`.
- [x] Run a source audit that fails new `LegacyWorkspaceLayout` imports in CRM.
- [ ] Run a source audit that reports inline styles and hard-coded color usage for CRM.
- [ ] Update this checklist with links to screenshots, commands, and runtime evidence after each pass.

## 2026-08-01 Evidence Update

- Shell/dashboard data-source and sync-health rows: `crm_components/Layout.tsx` renders the active source label in persistent chrome; `crm_components/Dashboard.tsx` renders the source badge, last-sync age, severity, and retry action.
- Production seed isolation: `bun test operatingMode.test.ts` passed all 7 cases, including explicit lab opt-in and production backend-only behavior.
- Recovery actions: `crm_components/CrmStartupState.tsx` exposes sign-in recovery and retry actions; dashboard degraded/stale states expose retry sync.
- Navigation/action rows: `crm_components/navigation.ts` derives the command-palette set from the annotated sidebar set; dashboard cards and the accessible operating queue link to concrete `crmRoutes` destinations. The route/nav audit passed 6/6 and workspace parity passed 7/7 (70 assertions).
- Legacy-layout ratchet: `bun test crm-source-audit.test.ts` passed 2/2, including the guard against retired `LegacyWorkspaceLayout` imports.
- Type gate: `bun run --cwd apps/crm-app check-types` exited `0` on 2026-08-01.
- Readiness gate: `bun run --cwd apps/crm-app test:readiness` passed 100/100 tests (3,874 assertions) on 2026-08-01.
- Focused test batch limitation: navigation coverage, source audit, and operating-mode tests passed, but the earlier broader route-manifest/readiness subset could not resolve `react/jsx-dev-runtime` and `lucide-react` from the split workspace. Browser, responsive, and focus rows remain open.
