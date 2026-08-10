---
status: active
source-report: .agents/reports/app-product/from-moved-docs/apps/product-app/src/roadmap-docs/offer-creation/ANALYTICS_COMBINATION_PLAN.md
source-basename: ANALYTICS_COMBINATION_PLAN.md
category: app-product
lane: Productscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11
queued-from: .agents/Scrolls/checklists-queue/ANALYTICS_COMBINATION_PLAN_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# ANALYTICS_COMBINATION_PLAN — execution checklist

Source report: `ANALYTICS_COMBINATION_PLAN.md` (`.agents/reports/app-product/from-moved-docs/apps/product-app/src/roadmap-docs/offer-creation/ANALYTICS_COMBINATION_PLAN.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Plan: Combine Experiments and Analytics — sections: Overview; Goals; Implementation Strategy; Recommended Approach: Option A (Unified Component); Implementation Steps; Data Structure Considerations; Gradient ID Naming Convention; Future Enhancements (Not in This Plan).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-product/from-moved-docs/apps/product-app/src/roadmap-docs/offer-creation/ANALYTICS_COMBINATION_PLAN.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Goals

- [ ] Assess & close: Create a single, cohesive interface for all analytics and experimentation needs
- [ ] Assess & close: Reduce navigation between separate screens
- [ ] Assess & close: Enable cross-referencing between analytics data and experiment results
- [ ] Assess & close: Improve user workflow by showing related data side-by-side

### Phase 3 — Implementation Strategy

- [ ] Assess & close: Single source of truth for all analytics
- [ ] Assess & close: Easier to share state between analytics and experiments
- [ ] Assess & close: Simpler navigation structure
- [ ] Assess & close: Large component file (may need subcomponents)
- [ ] Assess & close: Could feel overwhelming with too much data
- [ ] Assess & close: Maintains separation of concerns
- [ ] Assess & close: Easier to maintain individual features
- [ ] Assess & close: Can still share state via props/context

### Phase 4 — Recommended Approach: Option A (Unified Component)

- [ ] Assess & close: **Key Metrics Cards** (4 columns)
- [ ] Assess & close: Total Visitors (from Analytics)
- [ ] Assess & close: Conversion Rate (from Analytics)
- [ ] Assess & close: Active Experiments (from Experiments)
- [ ] Assess & close: Experiment Revenue Impact (from Experiments)
- [ ] Assess & close: **Quick Insights**
- [ ] Assess & close: Top performing experiment
- [ ] Assess & close: Most visited page

### Phase 5 — Implementation Steps

- [ ] Assess & close: Create `/workspaces/default/code/src/app/components/screens/analytics-hub.tsx`
- [ ] Assess & close: Import all necessary dependencies from both existing components
- [ ] Assess & close: Set up basic component structure with tabs
- [ ] Assess & close: Add title: "Analytics & Experiments Hub"
- [ ] Assess & close: Add shared time range selector (24H, 7D, 30D, 90D)
- [ ] Assess & close: Add export button
- [ ] Assess & close: Add "Create Experiment" button
- [ ] Assess & close: Combine key metrics from both components

### Phase 6 — Data Structure Considerations

- [ ] Assess & close: Keep analytics data separate from experiment data
- [ ] Assess & close: Use clear naming conventions
- [ ] Assess & close: Consider extracting data to separate files if it grows large

### Phase 7 — Gradient ID Naming Convention

- [ ] Assess & close: Pattern: `color{Name}-hub-{tabname}`
- [ ] Assess & close: Examples:
- [ ] Assess & close: `colorVisitors-hub-analytics`
- [ ] Assess & close: `colorRevenue-hub-overview`
- [ ] Assess & close: `colorControl-hub-experiments`

### Phase 8 — Future Enhancements (Not in This Plan)

- [ ] Assess & close: Real-time data updates
- [ ] Assess & close: Custom date range picker
- [ ] Assess & close: Experiment creation modal
- [ ] Assess & close: Advanced filtering options
- [ ] Assess & close: Data export in multiple formats
- [ ] Assess & close: Comparison mode (compare two time periods)
- [ ] Assess & close: Alerts and notifications

### Phase 9 — Risks and Mitigation

- [ ] Assess & close: **Mitigation:** Break into subcomponents (OverviewTab, AnalyticsTab, ExperimentsTab)
- [ ] Assess & close: **Mitigation:** Lazy load tab content, only render active tab
- [ ] Assess & close: **Mitigation:** Use strict naming convention with component/tab prefix
- [ ] Assess & close: **Mitigation:** Consider React Context if state sharing becomes complex

### Phase 10 — Success Criteria

- [ ] Assess & close: ✅ All analytics features accessible in new component
- [ ] Assess & close: ✅ All experiment features accessible in new component
- [ ] Assess & close: ✅ No React key warnings in console
- [ ] Assess & close: ✅ Smooth tab transitions
- [ ] Assess & close: ✅ Time range filter works across relevant sections
- [ ] Assess & close: ✅ Component is maintainable and well-organized
- [ ] Assess & close: ✅ No degradation in performance

### Phase 11 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-product/from-moved-docs/apps/product-app/src/roadmap-docs/offer-creation/ANALYTICS_COMBINATION_PLAN.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
