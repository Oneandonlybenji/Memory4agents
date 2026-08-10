# Project Admin Design System Duplication Checklist

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **61/61 (100%), 0 open.** State: **CLOSED**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Last reviewed: 2026-06-06

Scope: duplicate the useful Design System page coverage from Sandbox and Creative into the Project Management admin design-system page at `apps/project-management-app/src/app/project_mangement_components/admin/ProjectAdminDesignSystemPage.tsx`.

Do not copy Sandbox or Creative ownership wholesale. Promote only patterns that make the Projects admin design-system page better at proving the Project Management UI system: tokens, components, route frames, accessibility, density, workflow states, and app-owned source links.

Completion evidence:

- Implemented page: `apps/project-management-app/src/app/project_mangement_components/admin/ProjectAdminDesignSystemPage.tsx`.
- App-owned catalog: `apps/project-management-app/src/app/project_mangement_components/admin/project-admin-design-system-catalog.ts`.
- Styling: `design_system/tokens/CSS/surfaces/project-admin-design-system.css`.
- Browser proof spec: `apps/project-management-app/src/app/project-admin-design-system-smoke.spec.ts`.
- Type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed on 2026-06-06.
- Build proof: `bun run --cwd apps/project-management-app/src/app build` passed on 2026-06-06.
- Browser proof: `PROJECTS_E2E_BASE_URL=http://127.0.0.1:3018 node_modules/.bin/playwright test apps/project-management-app/src/app/project-admin-design-system-smoke.spec.ts --reporter=list` passed 3/3 on 2026-06-06.
- Screenshot proof: `test-results/apps-project-management-sr-b35dc-ible-design-system-coverage/project-admin-design-system-desktop.png`, `test-results/apps-project-management-sr-bbb65-le-tabs-and-labels-readable/project-admin-design-system-mobile.png`, and `test-results/apps-project-management-sr-1d2f8-duced-motion-state-coverage/project-admin-design-system-dark.png`.

## Source Pages Reviewed

- [x] Project Management current page reviewed: `apps/project-management-app/src/app/project_mangement_components/admin/ProjectAdminDesignSystemPage.tsx`.
- [x] Sandbox design-system page reviewed: `apps/sandbox/src/pages/marketing/DesignSystemPage.tsx`.
- [x] Creative local design-system page reviewed: `apps/creative-app/src/app/pages/DesignSystemPage.tsx`.
- [x] Creative design-system catalog reviewed: `apps/creative-app/src/app/design-system/catalog.ts`.
- [x] Project Management app-local Scrolls routing reviewed: `apps/project-management/scrolls/README.md`.

## Current Project Management Page Baseline

- [x] Keep the existing App Shell component preview section with tooltip-backed workspace action buttons and loader-bar preview.
- [x] Keep the existing cross-app audit cards, but treat Sandbox as reference material rather than a dependency to expand.
- [x] Keep the existing shared primitive usage meters for Card, Badge, Button, Input, Tabs, Select, Label, and Textarea.
- [x] Keep the existing token swatches and token-type catalog sourced from `design_system/base`.
- [x] Keep the existing App Shell frame contracts from `getAdminWorkspaceFrameVariants()`.
- [x] Keep the existing interface-state pills and density-step preview.

## Duplicate From Creative

- [x] Add a compact KPI summary modeled after Creative's design-system header: stylesheet count, component-module count, token-file count, and active Project Management page coverage count.
- [x] Add a Project Management stylesheet ownership section modeled after Creative's `creativeDesignStylesheets`, listing the Projects app CSS imports, `design_system/tokens/CSS/surfaces/project-admin-design-system.css`, and any App Shell/shared UI layers they depend on.
- [x] Add a Project Management component catalog grouped like Creative's catalog: Foundations, Inputs, Navigation, Overlays, Data, Media, and Utilities.
- [x] Add live token-control previews for non-destructive Project Management admin tokens. Start with read-only swatches and copyable variable names; only add local override controls after there is a clear persistence contract.
- [x] Add a preview harness for density, theme preference, reduced motion, quality-gate state, and seeded/live data labels.
- [x] Add data-surface examples rendered with `@wa-aas/ui`: table, tabs, accordion/disclosure, progress, slider, input, select, switch, checkbox, textarea, badge, alert, and card.
- [x] Add a workflow accordion for design-system governance: tune tokens, validate component coverage, trace stylesheet ownership, and run visual/accessibility checks.
- [x] Add a source-linked "placement/spec" equivalent for Project Management: board card density, task row density, calendar/schedule block sizing, Kanban column width, dashboard stat card dimensions, and modal/dialog width.
- [x] Add copy/export affordance for token/source inventory JSON only if it can be generated from app-owned data instead of hardcoded page constants.

## Duplicate From Sandbox

- [x] Add a tabbed design-system explorer with Project Management-oriented tabs: Theme, Viewports, Colors, Typography, Spacing, Patterns, Components, Visual States, Data Visualization, and Accessibility.
- [x] Add theme-mode previews for light/dark plus glass/translucency only where Projects actually uses those effects.
- [x] Add responsive viewport previews for desktop, tablet, and mobile route frames using Projects shell breakpoints.
- [x] Expand color coverage beyond the current six swatches: brand, secondary, accent, success, warning, danger, info, surfaces, foreground, muted, border, chart colors, and focus/ring states.
- [x] Add typography scale examples using the repo typography tokens, including route title, section heading, table header, row body, helper text, badge text, and compact metadata.
- [x] Add spacing-scale examples for Projects layouts: dashboard groups, filter bars, task rows, board cards, sidebars, dialogs, and dense admin tables.
- [x] Add reusable layout-pattern previews: dashboard summary row, filter toolbar, selected-items bulk bar, split pane, detail drawer, empty state, loading state, and error state.
- [x] Add component galleries for Projects-relevant controls, not every Sandbox component. Prioritize buttons, icon buttons, tabs, table, select, combobox/search, textarea, checkbox, switch, dialog, dropdown menu, tooltip, badge, alert, skeleton, progress, and chart cards.
- [x] Add visual-state previews for hover, active, focus-visible, disabled, readonly, loading, selected, dragged, and invalid states.
- [x] Add pointer/cursor-state documentation only where Project Management has draggable or disabled controls, especially board cards, schedule items, and bulk-selection controls.
- [x] Add data-visualization examples with chart tokens and text summaries: project health, workload, task aging, milestone progress, and risk distribution.
- [x] Add accessibility panels covering WCAG AA contrast, keyboard focus order, visible labels, icon-button names, color-independent status, reduced motion, forced colors, and mobile touch targets.

## Project Management-Specific Additions

- [x] Add examples for seeded mode, live backend mode, read-only mode, and backend mismatch labels using the same wording found across Projects runtime pages.
- [x] Add route-frame examples for everyday workspace, admin workspace, detail route, and modal/task creation flows.
- [x] Add task and project state badges for overdue, blocked, in progress, ready, done, archived, high priority, owner missing, and due soon.
- [x] Add a compact board-card anatomy preview with title, owner, due date, priority, progress, and blocked state.
- [x] Add a table-row anatomy preview with selection, status, owner, due date, estimate, dependency count, and row action menu.
- [x] Add filter-toolbar anatomy for search, status filter, owner filter, date filter, saved view switcher, clear filters, and create action.
- [x] Add empty, loading, error, offline, stale-data, and permission-denied page states.
- [x] Add admin-only state previews for schema sync, Scrolls ingestion, credential checks, launch readiness, and audit evidence.

## Implementation Guardrails

- [x] Keep the Project Management implementation app-owned. Do not introduce new `@sandbox/*` aliases or bridge imports.
- [x] Reuse `@wa-aas/ui`, App Shell components, and `design_system/base` tokens before adding local primitives.
- [x] Move repeated hardcoded arrays into app-owned catalog data only when they will be reused by tests, export, or runtime docs.
- [x] Keep cards to actual repeated items or framed tools; do not turn whole page sections into nested cards.
- [x] Keep the page operational and scannable. Avoid copying Sandbox's very large exploratory surface unless each section has Projects-specific value.
- [x] Preserve responsive behavior for mobile admin routes, including horizontal tab overflow and dense tables.
- [x] Keep copy short and concrete; the page should demonstrate the system, not explain every feature in marketing prose.

## Verification Checklist

- [x] `bun run --cwd apps/project-management-app/src/app check-types` passes, or the current app-local typecheck command is identified and run.
- [x] Project Management route `/projects/admin/design-system` renders locally without console errors.
- [x] Desktop screenshot at 1440px shows the header, summary metrics, and first interactive section without overlap.
- [x] Mobile screenshot at 390px shows tabs/toolbars wrapping or scrolling without clipped labels.
- [x] Light and dark theme screenshots show readable tokens, status colors, focus rings, tables, and charts.
- [x] Keyboard pass confirms tab order through tabs, icon buttons, form controls, accordion, dialogs, and data tables.
- [x] Reduced-motion and forced-colors checks do not hide loading, focus, selected, invalid, or disabled states.
- [x] The page includes source links or labels for every generated inventory count so stale hardcoded metrics are easy to audit.
- [x] The Project Management UI/UX checklist remains aligned with any new component or density patterns promoted from this page.

## Initial Priority Order

- [x] P0: add Project Management source/catalog data for stylesheets, components, tokens, state badges, and route frames.
- [x] P0: add source-backed summary metrics and remove or label any hardcoded counts that cannot be traced.
- [x] P1: add the component and data-surface galleries using `@wa-aas/ui`.
- [x] P1: add responsive, typography, spacing, visual-state, and accessibility tabs.
- [x] P2: add copy/export JSON, local token override controls, and richer chart/data-viz examples after the static catalog is stable.
