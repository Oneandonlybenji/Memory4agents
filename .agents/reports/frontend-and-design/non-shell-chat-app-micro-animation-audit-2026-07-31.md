# Non-Shell Non-Chat App Micro-Animation Audit

Date: 2026-07-31

Checklist: `.agents/Scrolls/checklists/non-shell-chat-app-micro-animation-audit-2026-07-31.md`

## Scope

Source-reviewed app surfaces outside `apps/app-shell-app` and `apps/chat-app`.

Primary shell-visible workspace apps:

- CRM: `/crm`, `apps/crm-app`
- Projects: `/projects`, `apps/project-management-app`
- Customer Success: `/success`, `apps/customer-success-app`
- Finance: `/finance`, `apps/finance-app`
- Creative: `/creative`, `apps/creative-app`
- Product: `/product`, `apps/product-app`
- Legal: `/legal`, `apps/legal-app`
- Tech: `/tech`, `apps/tech-app`
- Game: `/game`, `apps/game-app`

Also checked, but keep as separate implementation passes:

- Public Frontend: `/`, `apps/front-end/src/app`
- Mobile companion: `apps/app-shell-app/mobile-app/src/app`
- Desktop media organizer: `apps/desktop`

No live browser/runtime proof was run for this audit. Findings are source-review recommendations.

## Motion Contract

Use the existing motion system:

- `design_system/motion system/motion-intent-map.json`
- `design_system/motion system/motion-accessibility-policy.json`
- `design_system/motion system/animation-quality-rubric.json`
- `design_system/tokens/CSS/primitives/motion.css`
- `design_system/tokens/CSS/global/motion-primitives.css`
- `apps/app-shell-app/shell_components/motion.tsx`

Recommended implementation order:

1. Use `[data-motion]` CSS primitives for simple fade, slide-up, scale-in, and stagger.
2. Use `MotionBox`, `FadeIn`, `SlideIn`, `ScaleIn`, `Stagger`, and `PressableMotion` from the shared UI kit for React route, panel, card, and button feedback.
3. Use `motion/react` only where a local builder/editor interaction needs stateful entrance/exit or drag feedback that the shared primitives cannot express.
4. Do not add new animation dependencies for these apps.

Every candidate below needs a reduced-motion equivalent. Prefer immediate state change, opacity-only feedback, or static poster/step state. Do not make motion the only cue.

## Cross-App Fit

### 1. Route outlet orient motion

Fit: all workspace apps.

Trigger: pathname change after the route component resolves.

Intent: orient.

Implementation surface:

- Shared-frame apps can wrap the app-owned outlet area in a keyed `MotionBox` or CSS `[data-motion="fade-in"]`/`slide-up` wrapper in their app layout.
- Custom layout apps can apply the same pattern around their current `<Outlet />` wrapper.

Use only one motion per viewport band: the main content settles in, while sidebar/header remain stable.

Good targets:

- `apps/crm-app/crm_components/Layout.tsx`
- `apps/project-management-app/src/app/project_mangement_components/Layout.tsx`
- `apps/customer-success-app/src/app/customer_succes_components/Layout.tsx`
- `apps/finance-app/src/app/finance_components/layout.tsx`
- `apps/creative-app/creative_components/Layout.tsx`
- `apps/product-app/src/app/Layout.tsx`
- `apps/legal-app/src/app/Layout.tsx`
- `apps/tech-app/src/app/App.tsx`

Reduced motion: render the new route immediately with no travel and no transition delay.

### 2. Route loading and data-state wait motion

Fit: Projects, Customer Success, Finance, Creative, Product, Legal, Tech, CRM.

Trigger: lazy route load, backend query pending, stale/offline transition, retry.

Intent: wait.

The apps already have route-specific loading copy and staged loading state components. Add or standardize a tokenized progress line/skeleton shimmer only where it names the work being loaded. Avoid spinner-only states.

Good targets:

- `apps/project-management-app/src/app/project_mangement_components/route-loading-state.tsx`
- `apps/customer-success-app/src/app/customer_succes_components/SuccessRouteLoadingState.tsx`
- `apps/finance-app/src/app/finance_components/FinanceRouteLoadingState.tsx`
- `apps/creative-app/src/app/route-components/CreativeRouteLoadingState.tsx`
- `apps/product-app/src/app/product_components/ProductRouteLoadingState.tsx`
- `apps/legal-app/src/app/LegalRouteLoadingState.tsx`
- `apps/crm-app/src/next/ClientRoot.tsx`

Reduced motion: static progress/state steps remain visible; shimmer and sweeps stop.

### 3. Stateful confirm and focus microinteractions

Fit: action-heavy pages in CRM, Projects, Finance, Product, Legal, Creative, Customer Success.

Trigger: save, publish, approve, reject, sync, import, complete milestone, convert, create, retry success, or validation error.

Intent: confirm or focus.

Use a 120-220ms opacity/scale-under-4-percent confirmation with persistent text/icon state. Error nudges must be small and never continuous.

Good targets:

- CRM: record saves, data-table row selection, action queue item completion, contact/company detail transitions.
- Projects: task reorder, approval decision, whiteboard/mind-map create, collaboration presence state, report generation.
- Customer Success: onboarding milestone completion, renewal risk state, portal provisioning.
- Finance: approval decision, bank sync, report export, stale-to-fresh snapshot change, budget/forecast update.
- Product: inventory movement insert, purchase order status, planning conversion, RMA/return status.
- Legal: contract status, signature queue, clause diff/preview reveal, obligation completion.
- Creative: asset upload, save indicator, publish dropdown, workflow node selection, generated post/content completion.

Reduced motion: show the same persistent status through text, icon, color, and layout without travel.

## App-by-App Recommendations

### CRM

Observed: CRM already has a strong sidebar hover/glow motion system and reduced-motion overrides in `apps/crm-app/src/style/app.css`. It also has a skeleton shimmer with a specific reduced-motion freeze.

Best fit:

- Do not add more sidebar animation.
- Add route outlet orientation for major route changes after `ClientRoot` resolves.
- Add quiet focus/confirm states to detail-page tabs, action queue rows, table row expansion, and save/submit actions.
- Use CSS variables already in `app.css` or shared `[data-motion]`; avoid new `motion/react` variants.

Priority: high for detail/action surfaces, low for navigation.

### Projects

Observed: Projects already defines collaboration motion classes and a broad reduced-motion gate in `apps/project-management-app/src/style/app.css`. Routes are lazy-loaded with `ProjectsRouteLoadingState`.

Best fit:

- Add route outlet orientation around page content.
- Add task/list reflow feedback for insert/remove/reorder where project records change.
- Add confirm motion for approval decisions, report generation, and collaboration-session joins.
- Keep remote cursor/presence motion low amplitude and pause or make static in reduced motion.

Priority: high for collaboration and approval surfaces.

### Customer Success

Observed: Small route set with lifecycle pages: overview, portal, accounts, account detail, onboarding, renewals, escalations. Uses shared `WorkspaceAppFrame` and route-specific loading state.

Best fit:

- Add shared route outlet orientation.
- Add onboarding milestone completion and renewal-risk state transitions.
- Add account drill-in orientation from account list to detail.
- Use status-only feedback for reduced motion.

Priority: high because the lifecycle surfaces benefit from causal "progress happened" feedback.

### Finance

Observed: Finance has a custom app-local shell with route-ready data attributes, runtime source assertions, grouped sidebar, and route-specific loading profiles.

Best fit:

- Animate data-state changes, not charts for decoration: loading -> ready, fresh -> stale, offline -> live, approval count changes, report export preparation.
- Add confirm/focus feedback on approval decisions and card/bank/accounting actions.
- Add route outlet orientation inside the keyed `location.pathname` wrapper already present in the layout.
- Keep cash/ledger/table surfaces stable while people scan numbers.

Priority: high for snapshot/source-state and approval workflows.

### Creative

Observed: Creative has the largest route catalog and several editor/builder surfaces. It already uses ad hoc `motion/react` in the marketing content modal and SVG animation in workflow connections. It also has a full-bleed landing-page builder route.

Best fit:

- Standardize existing ad hoc motion to shared durations/easings and reduced-motion behavior.
- Add builder/editor microinteractions where state changes are spatial: drag preview, selected layer focus, canvas drop confirmation, save indicator, publish readiness, export completion.
- Keep the route shell stable; let only the builder/canvas/editor item move.
- Replace always-looping workflow connector motion with active-only motion, and static connectors in reduced motion.

Priority: highest, because Creative has the most motion-relevant surfaces and the most risk of drift.

### Product

Observed: Product uses shared `WorkspaceAppFrame`, a route registry, route-specific loading profiles, and gated mock-alpha routes.

Best fit:

- Add route outlet orientation.
- Add status confirmation for inventory movements, purchase order lifecycle, planning conversion, and returns/RMA state.
- Add small selection focus for catalog/detail tabs and direct-link detail transitions.
- Avoid animating dense catalog/inventory tables except row-level insert/update feedback.

Priority: medium-high for operational state changes.

### Legal

Observed: Legal uses shared `WorkspaceAppFrame`, `WorkspaceRouteDataState`, and a concise route set: dashboard, contracts, builder, preview, compliance, IP, litigation.

Best fit:

- Add route outlet orientation.
- Add contract preview/diff reveal, signature queue status confirmation, and compliance obligation completion.
- Keep the motion formal and quiet: opacity, border/color state, small scale only for confirmations.

Priority: medium. Motion should aid auditability, not make the workspace feel playful.

### Tech

Observed: Promoted Tech routes now use shared `WorkspaceAppFrame`, but legacy sandbox/sidebar code remains large and transition-heavy. The Tech app reads backend status and wraps promoted routes in `TechPromotedRouteDataBoundary`.

Best fit:

- Add route/data-boundary wait and resolved-state feedback around promoted routes.
- Add small state changes for server, Docker, schema, API, and workflow-builder surfaces: refresh success, stale diagnostic, copy/export complete.
- Avoid investing in the old giant `tech_components/AppSidebar.tsx` local motion; its extraction/migration should precede cosmetic animation.

Priority: medium for promoted diagnostics, low for legacy sidebar.

### Game

Observed: Game has real canvas/playback/live-play animation as product behavior. The UI is a single route with in-page section navigation and scrollspy.

Best fit:

- Do not add decorative motion to the canvas area.
- Add focused UI feedback for `Run`, `Drive & record`, `Launch title`, playback scrub/restart, and live-control toggle.
- Add a static-frame reduced-motion mode for playback/live surfaces so the state remains inspectable without continuous motion.
- Gate `scrollIntoView({ behavior: "smooth" })` behind reduced-motion preference.

Priority: high for reduced-motion control, medium for button/transport feedback.

## Secondary App Modules

### Public Frontend

Observed: `apps/front-end/src/app/PublicRoute.tsx` is a lightweight placeholder/public route runtime with a route status panel. `loading.next.tsx` already has an animated accent bar with reduced-motion fallback.

Best fit:

- Keep separate from protected workspace app motion.
- If expanded, add subtle nav/route-status confirmation and section entrance with `[data-motion]`.
- Avoid duplicating standalone `/sites` animation contracts here unless the public frontend becomes the owner of those pages.

### Mobile Companion

Observed: Expo companion app launches the existing web shell. It needs a React Native motion pass, not CSS primitive adoption.

Best fit:

- Separate audit for native navigation transitions, pull-to-refresh, and launch/loading states.

### Desktop Media Organizer

Observed: Electron/Vite renderer has static CSS and operational surfaces for scanning, naming profiles, duplicate review, renames, settings, backup/restore.

Best fit:

- Separate desktop pass for scan progress, duplicate row reveal, rename confirmation, and backup/restore status.
- Use CSS transform/opacity with `prefers-reduced-motion`; no shared web workspace dependency.

## Implementation Sequence

1. Route/data state baseline: add app-local route outlet orientation and standardized wait-state progress in Success, Product, Legal, Tech, Finance, Creative, Projects, and CRM.
2. Operational confirm/focus: add app-specific state feedback to Finance approvals, Product inventory/PO/planning/returns, Legal contract/compliance, Customer Success lifecycle, Projects approvals/tasks, and CRM details/action queues.
3. Creative editor pass: normalize existing modal/workflow/builder motion to canonical durations/easings and reduced-motion behavior.
4. Game accessibility pass: add reduced-motion pause/static-frame behavior and guarded smooth scrolling before adding any extra UI microinteractions.
5. Public/mobile/desktop follow-up: handle those as separate platform-specific passes.

## Do Not Add

- No new animation dependency.
- No competing route/sidebar/header motion in the same viewport band.
- No continuous pulse beside forms, dense tables, editors, or active reading.
- No large sweeps, parallax, surprise zoom, or camera motion.
- No motion-only success/error/progress cue.

## Proof Still Needed

This audit did not run app servers or browser checks. Before shipping any implementation:

- Run the app's focused tests/typecheck/build lane.
- Run `node design_system/scripts/check-motion-system.mjs` if shared motion contracts change.
- Browser-check default motion and `prefers-reduced-motion: reduce`.
- Check keyboard focus, route interruption, rapid repeated actions, slow loading, hidden tab cleanup, and mobile layout.
- For canvas/editor surfaces, verify static fallback or pause behavior with equivalent information.
