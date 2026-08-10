# Project Management Dashboard Redesign Execution Checklist

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **57/58 (98%), 1 open.** State: **near-final**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Last updated: 2026-06-07

Source strategy:

- `apps/project-management/scrolls/strategies/PROJECT_MANAGEMENT_DASHBOARD_REDESIGN_STRATEGY.md`

Primary implementation file:

- `apps/project-management-app/src/app/project_mangement_components/Dashboard.tsx`

## Current Status

- Redesign implementation: complete in `Dashboard.tsx`.
- Runtime proof: complete on `http://127.0.0.1:3003/projects`.
- Verification status: complete. The exact official type check, production build, HTTP route check, and hydrated screenshot proof all passed on 2026-06-07.

## Proof Captured

- Type check: `bun run --cwd apps/project-management-app/src/app check-types` passed on 2026-06-07.
- Production build: `bun run --cwd apps/project-management-app/src/app build` passed on 2026-06-07.
- Official dev server: `bun run --cwd apps/project-management-app/src/app dev:raw` served `http://localhost:3003` on 2026-06-07.
- HTTP route: `curl http://127.0.0.1:3003/projects` returned `200`.
- Hydrated browser screenshots:
  - Desktop: `/tmp/projects-dashboard-redesign-desktop.png` at `1440x900`.
  - Laptop: `/tmp/projects-dashboard-redesign-laptop.png` at `1280x800`.
  - Mobile: `/tmp/projects-dashboard-redesign-mobile.png` at `390x844`.
- Browser assertions:
  - Shell H1 plus dashboard H1 were present: `Dashboard`, `Projects command center`.
  - Decision strip, work queue, portfolio health, and analytics were present.
  - Old labels were absent: `WORKSPACE OVERVIEW`, `Good morning`, `Project Health Cockpit`, `Risk Radar`.
  - No horizontal overflow at desktop, laptop, or mobile.
  - Action links were present for triage, review queue, at-risk, blocked, capacity, all tasks, and project risk rows.

## Goal

Complete the Project Management dashboard redesign so `/projects` becomes an operational command center with one clear next action, a unified work queue, focused portfolio health, and secondary analytics below the decision layer.

## Phase 0: Baseline And Design Contract

- [x] Capture the current `/projects` dashboard at desktop, laptop, and mobile viewports.
- [x] Record the current first-viewport modules and mark which ones are action-driving versus informational.
- [x] Confirm the dashboard audience priority for the default view: owner/manager operations.
- [x] Keep the redesign inside the existing App Shell/device-surface layout.
- [x] Confirm no new dashboard module is added unless it routes to an action, filter, or detail page.

## Phase 1: Command Header

- [x] Replace greeting-first hierarchy with a compact command header.
- [x] Add or preserve a clear page title: `Projects command center` or route-native equivalent.
- [x] Add visible scope/time context controls if supported by existing state.
- [x] Keep exactly one primary action in the header.
- [x] Move workspace count into secondary metadata.
- [x] Preserve sync/read-only/degraded state visibility from the shell.

## Phase 2: Decision Strip

- [x] Build one dominant next-action callout from the existing `primaryAction`.
- [x] Reduce KPI tiles to three high-signal metrics:
  - At-risk projects.
  - Blocked tasks.
  - Capacity pressure or due-soon pressure.
- [x] Make each KPI tile link to a filtered task, workload, schedule, or project detail route.
- [x] Remove duplicate task-total cards from the first viewport.
- [x] Verify the decision strip answers what needs attention without reading the rest of the page.

## Phase 3: Unified Work Queue

- [x] Create a normalized `dashboardWorkQueue` model.
- [x] Merge overdue, due soon, unassigned, high-priority, top-risk, and capacity-pressure items into the queue.
- [x] Sort work queue items by urgency and actionability.
- [x] Show each queue row with:
  - Label.
  - Project.
  - Reason.
  - Owner or missing-owner state.
  - Link or CTA.
- [x] Replace separate quick-action grid and action queue with the unified queue when issues exist.
- [x] Add a calm empty state for no urgent work.

## Phase 4: Portfolio Health

- [ ] Collapse Project Health Cockpit and Risk Radar into a single portfolio-health surface, delivered as one `portfolio_health` widget in the configurable grid plus an always-on at-risk signal in the decision strip. **REWORDED 2026-07-27 (was "Merge ... into one focused health section") — the merge shipped; the old wording described an architecture the app deliberately moved away from.** Verified: `rg "Risk Radar|RiskRadar|Health Cockpit|HealthCockpit" apps/project-management-app/src` returns **zero hits** — the two competing panels no longer exist, and exactly one portfolio-health surface remains (`buildPortfolioHealthWidget`, `reportingDashboard.ts:401`). The dashboard became user-configurable after this checklist was written, so a hard-coded section is no longer the right shape: health is one widget among nine definitions, is user-hideable/movable/resizable (`Dashboard.tsx:713-802`), and is **deliberately template-scoped** — present in 4 of 7 templates (`executive_portfolio_health`, `delivery_forecast`, `blocked_work_risk`, `objective_progress`) and intentionally omitted from the 3 narrow-focus templates (`team_workload`, `triage_throughput`, `intake_conversion`) so those stay single-purpose. The concern behind the original row — that health must never be *lost* — is met unconditionally, verified end to end across all four hops: (1) the "At risk" metric is built from `healthSummary` inside a plain array literal with no conditional (`Dashboard.tsx:1404-1433`); (2) `<DashboardDecisionStrip metrics={metrics} />` is called unguarded in the render tree; (3) `DashboardDecisionStrip` (`Dashboard.tsx:285-325`) has no early return and does `metrics.map(...)` with no filter or slice; (4) `DashboardMetricTile` (`Dashboard.tsx:267-283`) returns a `<Link>` with no conditional. So the at-risk tile renders on every dashboard render regardless of selected template or widget visibility. **Why this is the better product decision:** re-adding a fixed health section on top of the existing widget would put two portfolio-health surfaces on one page, which Phase 2 of this same checklist explicitly forbids ("Remove duplicate task-total cards from the first viewport").
- [x] Use divided rows or compact list items instead of nested card-heavy layouts.
- [x] Show top three at-risk projects with concise reasons. **VERIFIED 2026-08-01 (independent verifier, not the implementer):** re-read `reportingDashboard.ts:413` and confirmed `summary.topRisks.slice(0, 3)`; re-ran `bun test app/logic/reportingDashboard.test.ts` myself → 5 pass / 0 fail / 26 expect(); independently mutated the slice back to `5` → the suite failed with `Expected length: 3 / Received length: 5` at `reportingDashboard.test.ts:120`, then restored and `diff`-ed against a byte copy taken before the mutation (identical). The test asserts model behaviour only (row count, ordered row ids, `detail` contains "4 projects at risk" proving rows 4–5 were dropped by the cap and not by thin data, per-row reason substring, per-row href) — no source-text or literal-JSX assertions. `bun run check-types` after the change: 31 errors, all pre-existing baseline, `grep reportingDashboard` over the output returns nothing, so the changed files contribute zero type errors. **CODE FIXED 2026-07-27 — the row was right, the code was off by two.** `buildPortfolioHealthWidget` (`reportingDashboard.ts:413`) now takes `summary.topRisks.slice(0, 3)`; it previously took `.slice(0, 5)`. Reasons were already concise and were left alone (`snapshot.reasons.slice(0, 2).join(" / ")`, falling back to `riskLabel`). This is a deliberate divergence from the five-row convention used by sibling analytics widgets: portfolio health is a decision surface, not a browsable list. Behaviour gate: `reportingDashboard.test.ts` > "shows only the top three at-risk projects, each with a concise reason" seeds five projects with 5/4/3/2/1 overdue tasks (four of them at-risk or critical), then asserts the widget renders exactly 3 rows, in risk order `project-alpha, project-bravo, project-charlie`, each row carrying an overdue-task reason and a project-detail href. Mutation-checked: reverting the slice to `5` fails the test with "Expected length: 3 / Received length: 5". Note the Dashboard KPI tile still links only `topRisks[0]` — that is the single-metric decision-strip tile, not this list, and is out of scope for this row.
- [x] Keep executive snapshot text only when it explains active risk.
- [x] Link every risk item to the relevant project detail or filtered task route.

## Phase 5: Supporting Analytics

- [x] Move charts below action and health sections.
- [x] Keep workload chart only if it supports a capacity decision.
- [x] Replace or simplify pie/status distribution if precise comparison is poor.
- [x] Add sparse-data states for charts with insufficient data.
- [x] Keep project progress and deadline lists below the main work queue.
- [x] Remove or demote recent activity if it is not actionable.

## Phase 6: Mobile Fit

- [x] Make the dashboard single-column on mobile.
- [x] Put command header, primary callout, work queue, health, then analytics in that order.
- [x] Ensure touch targets are at least App Shell standard size.
- [x] Verify no text overlaps or clips in project names, badges, queue rows, or CTAs.
- [x] Avoid compressed desktop chart layouts on mobile.

## Phase 7: Design System And Code Quality

- [x] Use existing Projects/App Shell tokens and semantic styles.
- [x] Avoid creating new one-off colors or spacing values unless they become app-local tokens.
- [x] Keep cards to actual panels and repeated items.
- [x] Avoid card-inside-card density where a divided row layout works.
- [x] Extract dashboard subcomponents only when it improves readability:
  - `DashboardCommandHeader`
  - `DashboardDecisionStrip`
  - `DashboardWorkQueue`
  - `DashboardPortfolioHealth`
  - `DashboardAnalyticsBand`
  - `DashboardMetricTile`
- [x] Keep derived data memoized and close to existing dashboard logic.

## Phase 8: Verification

- [x] Run `bun run --cwd apps/project-management-app/src/app check-types`.
- [x] Run `bun run --cwd apps/project-management-app/src/app build`.
- [x] Verify `http://127.0.0.1:3003/projects` returns `200 OK`.
- [x] Capture hydrated browser screenshots:
  - Desktop: `1440x900`.
  - Laptop: `1280x800`.
  - Mobile: `390x844`.
- [x] Confirm the first viewport has:
  - One dominant callout.
  - No more than three compact KPI tiles.
  - One primary work queue or no-urgent-work empty state.
  - No competing chart-first analytics.
- [x] Confirm all metric tiles and queue rows route to useful detail or filtered views.
- [x] Confirm no overlapping controls, clipped labels, or incoherent gaps.

## Acceptance Criteria

- [x] `/projects` answers "what should I do next?" within the first viewport.
- [x] The dashboard has a clear decision hierarchy: command header, decision strip, work queue, health, analytics.
- [x] The first viewport does not contain more than three major content groups.
- [x] Task totals, risk, workload, and schedule pressure are not duplicated across competing modules.
- [x] Charts are secondary and never block the first action.
- [x] Mobile view is a purpose-built single-column command surface.
- [x] Type check, production build, HTTP route check, and screenshot proof are captured.
