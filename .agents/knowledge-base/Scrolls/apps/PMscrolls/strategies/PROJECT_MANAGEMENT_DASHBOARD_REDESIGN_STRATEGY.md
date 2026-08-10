# Project Management Dashboard Redesign Strategy

Last updated: 2026-06-07

## Objective

Redesign the Project Management dashboard into an operational command surface that answers three questions quickly:

1. What needs attention now?
2. Which projects are at risk and why?
3. Where should the user go next to act?

The dashboard should stop behaving like a complete report page and become a decision layer that routes users into Tasks, Schedule, Workload, and Project detail pages for deeper work.

## Research Basis

Current dashboard UX guidance converges on a few stable principles:

- Prioritize a small number of decision-driving metrics above the fold, then move supporting detail into drilldowns or lower sections.
- Avoid "data rich, information poor" dashboards by making every module map to a specific user decision.
- Use progressive disclosure: summary first, supporting charts second, detailed tables and logs only when the user asks for them.
- Keep filters and time context visible and consistent.
- For project portfolio dashboards, emphasize health, risk, workload, schedule pressure, and proactive mitigation rather than only task totals.
- Use mobile layouts as a simplification forcing function: one column, fewer metrics, clear touch targets, and fewer competing panels.

Sources reviewed:

- Brandson Digital, "SaaS Dashboard Design: Principles That Actually Scale", 2026-03-16: https://www.brandson.digital/insights/saas-dashboard-design
- Merveilleux Design, "SaaS Dashboard: The Art of Turning Data into Decisions", 2026-02-19: https://www.merveilleux.design/en/blog/article/saas-dashboard-design-ux
- Boundev, "Dashboard Design: Best Practices That Drive Decisions", 2026-03-09: https://www.boundev.com/blog/dashboard-design-best-practices-guide
- Datapad, "Dashboard Best Practices": https://datapad.io/docs/guides/dashboard-best-practices
- Mastt, "Best Practices for Creating Project Portfolio Dashboards": https://www.mastt.com/blogs/project-portfolio-dashboard-best-practices
- Tableau, "10 Best Practices for Building Effective Dashboards": https://www.tableau.com/sites/default/files/2021-09/10%20Best%20Practices%20for%20Building%20Effective%20DashboardsWP.pdf

## Current Dashboard Diagnosis

Implementation file:

- `apps/project-management/src/app/project_mangement_components/Dashboard.tsx`

Current first-viewport modules:

- Greeting and workspace count.
- Next best action panel.
- Four quick actions.
- Four-item action queue.
- Project Health Cockpit.
- Risk Radar.
- Task stat cards.
- Workload and distribution charts.
- Project progress, recent activity, and deadlines.

Primary issue:

- The page has useful ingredients, but too many modules are visually equal. The user has to compare multiple sections before knowing what to do.

Secondary issues:

- Task totals duplicate the action queue without adding a new decision.
- Charts appear before the dashboard has established whether action is needed.
- Risk and workload are split into separate panels even though project managers usually decide from their combined pressure.
- Recent activity is lower-value than risk, schedule, and ownership pressure for the default dashboard.

## Target Information Architecture

### Layer 1: Command Header

Purpose: orient and act.

Content:

- Title: "Projects command center" or route-native equivalent.
- Time/context selector: Today, 7 days, 30 days, All active.
- Scope selector: All projects, owned projects, customer-facing, blocked.
- Primary action button: Add task or Triage queue depending on risk state.
- Compact sync/read-only state from the shell.

Rules:

- No chart in the header.
- No more than one primary button.
- Keep the workspace count secondary.

### Layer 2: Decision Strip

Purpose: answer "what needs attention now?"

Content:

- One large priority callout:
  - Example: "12 items need triage"
  - Subtext: "5 overdue, 3 unassigned, 4 high priority"
  - CTA: "Open triage"
- Three compact metrics:
  - At risk projects.
  - Blocked tasks.
  - Capacity pressure.

Rules:

- Use counts plus a plain-language reason.
- Each metric must link to the filtered destination.
- Remove any metric that has no click-through route.

### Layer 3: Work Queue

Purpose: route the user into work, not analysis.

Content:

- A single ordered queue combining:
  - Overdue tasks.
  - Due soon tasks.
  - Unassigned tasks.
  - Critical project risks.
  - Capacity overload signals.
- Each row should show:
  - Label.
  - Project.
  - Reason.
  - Owner or missing owner.
  - CTA or link.

Rules:

- This replaces the separate quick action grid and action queue when there are active issues.
- Empty state should become a calm "No urgent work" surface with links to Schedule, Workload, and Add task.

### Layer 4: Portfolio Health

Purpose: show why risk exists.

Content:

- Health score trend or current score.
- Top three at-risk projects.
- Reasons grouped as schedule, workload, blockers, customer/revenue follow-up.
- Link to Project detail for each item.

Rules:

- Keep this as the main analytical module.
- Avoid nested card-in-card density where possible; use rows or divided list items inside one surface.

### Layer 5: Supporting Analytics

Purpose: secondary monitoring after triage.

Content:

- Workload chart.
- Task status distribution.
- Project progress.
- Upcoming deadlines.

Rules:

- Move charts below the action/health layers.
- Prefer bar charts and compact trend rows over pie charts when precise comparison matters.
- Hide or collapse sparse charts with fewer than two meaningful data points.

## Proposed Page Layout

Desktop:

1. Header row: title, scope/time filters, one primary action.
2. Decision strip: one dominant callout plus three compact KPI tiles.
3. Two-column operational area:
   - Left: unified work queue.
   - Right: portfolio health and risk reasons.
4. Analytics band:
   - Workload.
   - Status distribution.
   - Project progress.
5. Lower activity band:
   - Recent updates only if they include actionable context.

Mobile:

1. Header with title and compact scope filter.
2. Primary action callout.
3. Work queue as single-column cards.
4. Health summary.
5. Collapsible analytics.

## Component Plan

Create or refactor toward these app-local components:

- `DashboardCommandHeader`
- `DashboardDecisionStrip`
- `DashboardWorkQueue`
- `DashboardPortfolioHealth`
- `DashboardAnalyticsBand`
- `DashboardMetricTile`

Keep data derivation close to existing logic:

- Reuse `actionQueue`.
- Reuse `healthSummary`, `attentionQueue`, and `capacitySignals`.
- Create a normalized `dashboardWorkQueue` array so the page has one primary list of actionable items.

## Visual Direction

- Use a quieter operational style: fewer bordered nested panels, more row groups, more direct labels.
- Keep cards at `rounded-lg` or `rounded-xl` only where they frame repeated items or a distinct panel.
- Use App Shell tokens and existing Projects semantic styles.
- Preserve dense scanning for project managers; do not turn the dashboard into a marketing hero.
- Favor status badges, progress bars, and short reason text over decorative charts.

## Implementation Phases

### Phase 1: Hierarchy Refactor

- Replace greeting-first layout with command header.
- Merge quick actions and action queue into a single decision strip plus work queue.
- Move task stat cards below portfolio health or remove duplicates.

### Phase 2: Operational Queue

- Add normalized work queue model.
- Combine overdue, due soon, unassigned, high priority, top risks, and capacity pressure.
- Add destination links with query filters already used by `/projects/tasks`.

### Phase 3: Portfolio Health Simplification

- Convert Project Health Cockpit and Risk Radar into one primary health section.
- Reduce nested cards; use divided rows with status badges.
- Keep executive snapshot as supporting copy only when risk exists.

### Phase 4: Analytics Repositioning

- Move charts below action and health sections.
- Replace pie chart with a horizontal status bar or compact stacked distribution if visual comparison is clearer.
- Add sparse-data empty states.

### Phase 5: Proof

- Capture browser screenshots for:
  - `/projects` desktop `1440x900`.
  - `/projects` laptop `1280x800`.
  - `/projects` mobile `390x844`.
- Validate:
  - First viewport has one clear primary action.
  - No more than three major content groups above the fold.
  - No text overlap or clipped controls.
  - Every metric routes to a detail page or filtered work view.

## Acceptance Criteria

- Dashboard first viewport answers "what should I do next?" without comparing multiple panels.
- No more than one dominant callout, three compact KPIs, and one primary work queue above the fold.
- Risk, workload, and schedule pressure are connected in the same decision flow.
- Charts are secondary and never block the user's first action.
- Mobile layout is a single-column operational queue, not a compressed desktop report.
- Runtime proof includes screenshots, not only build output.
