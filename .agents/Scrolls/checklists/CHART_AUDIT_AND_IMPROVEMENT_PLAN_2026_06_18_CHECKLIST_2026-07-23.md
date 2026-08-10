---
status: active
source-report: .agents/reports/frontend-and-design/CHART_AUDIT_AND_IMPROVEMENT_PLAN_2026-06-18.md
source-basename: CHART_AUDIT_AND_IMPROVEMENT_PLAN_2026-06-18.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/CHART_AUDIT_AND_IMPROVEMENT_PLAN_2026_06_18_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CHART_AUDIT_AND_IMPROVEMENT_PLAN_2026_06_18 — execution checklist

Source report: `CHART_AUDIT_AND_IMPROVEMENT_PLAN_2026-06-18.md` (`.agents/reports/frontend-and-design/CHART_AUDIT_AND_IMPROVEMENT_PLAN_2026-06-18.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Chart Audit & Improvement Plan — sections: TL;DR; 1. What "charts" means here; 2. Strengths (don't regress these); 3. Findings & recommendations; 4. Suggested sequencing; 5. Verification notes (how these numbers were derived).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/CHART_AUDIT_AND_IMPROVEMENT_PLAN_2026-06-18.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — TL;DR

- [ ] Assess & close: **Promote one chart primitive into `@wa-aas/ui`** and converge apps onto it (today the
- [ ] Assess & close: **Add accessibility** — **0 of ~140 surfaces** use recharts' built-in `accessibilityLayer`.
- [ ] Assess & close: **Clear the colour-token debt** concentrated in **product-app (15 files)** and the
- [ ] Assess & close: **Lazy-load / shared-chunk recharts** — it's a heavy dependency (lodash + victory-vendor
- [ ] Assess & close: **Drop the stray `recharts` dep from `design_system/tokens/JSON`** (declared, never

### Phase 3 — 2. Strengths (don't regress these)

- [ ] Assess & close: **One library, one version.** recharts 2.15.2 is pinned consistently — no
- [ ] Assess & close: **A real DS palette exists.** `--chart-1` … `--chart-12` are defined in
- [ ] Assess & close: **Two reusable wrappers already exist** (they just need to merge — see §3.1):
- [ ] Assess & close: `apps/app-shell-app/shell_components/chart.tsx` — a shadcn-style
- [ ] Assess & close: `apps/crm-app/crm_components/CrmRechartsTooltip.tsx` — a token-driven recharts `Tooltip`

### Phase 4 — 3. Findings & recommendations

- [ ] Assess & close: Promote a single chart primitive to **`@wa-aas/ui`** (or a dedicated
- [ ] Assess & close: Fold `CrmRechartsTooltip`'s token-driven `contentStyle` into the shared
- [ ] Assess & close: Provide thin presets (`<LineChartCard>`, `<BarChartCard>`, `<DonutChartCard>`) that
- [ ] Assess & close: Migrate app-by-app (CRM and finance first — highest real surface count), then delete the

### Phase 5 — 5. Verification notes (how these numbers were derived)

- [ ] Assess & close: Import sites: `rg -l "from 'recharts'"` excluding `node_modules`, `mirrored-components`.
- [ ] Assess & close: Duplication segmentation: per-subtree counts under `apps/app-shell-app/{src/sandbox,
- [ ] Assess & close: Hex debt: per-file `#rrggbb` scan over the recharts file set.
- [ ] Assess & close: Palette: `--chart-*` token grep in `tokens/CSS/themes/{light,dark}.css`; `var(--chart-`
- [ ] Assess & close: a11y: `accessibilityLayer` grep = 0.
- [ ] Assess & close: Version: `npm view recharts version` → 3.8.1; repo lockfile/package.json → 2.15.2.
- [ ] Assess & close: tokens dep: `recharts` in `tokens/JSON/package.json` with 0 source imports.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/CHART_AUDIT_AND_IMPROVEMENT_PLAN_2026-06-18.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
