---
status: active
source-report: .agents/reports/frontend-and-design/COMPONENT_PROMOTION_TARGETS_2026-06-19.md
source-basename: COMPONENT_PROMOTION_TARGETS_2026-06-19.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/COMPONENT_PROMOTION_TARGETS_2026_06_19_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# COMPONENT_PROMOTION_TARGETS_2026_06_19 — execution checklist

Source report: `COMPONENT_PROMOTION_TARGETS_2026-06-19.md` (`.agents/reports/frontend-and-design/COMPONENT_PROMOTION_TARGETS_2026-06-19.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Hand-Rolled Component Clustering → Promotion Targets — sections: Method; Tier 1 — Cross-cutting infra every app reinvents (promote first); Tier 2 — UI primitives reinvented in 3+ apps; Tier 3 — Reinvented in 2 apps (promote opportunistically); Considered but NOT promotion targets; Suggested sequence.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/COMPONENT_PROMOTION_TARGETS_2026-06-19.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Considered but NOT promotion targets

- [ ] Assess & close: **Feature managers** (8, mostly Product): `BrandsManager`, `ProductsManager`, `CampaignManager`, `NicheManager`, … — domain CRUD screens.
- [ ] Assess & close: **Feature views** (6): `InboxView`, `AgentHomeView`, `Calendar*View` — app-specific compositions.
- [ ] Assess & close: **Wizard steps / tabs** (14, Creative): `AudienceStep`, `CampaignActivityTab`, `CreativeStudio*Tab` — feature-bound.
- [ ] Assess & close: **App/route scaffolding**: `App.tsx`, `NextApp.tsx`, `*.browser-entry.tsx`, `*-page.tsx`, `routes.tsx` — destinations, not components.
- [ ] Assess & close: **App-shell sandbox kit** (App Shell): `MicroApp*`, `AblyContext`, `SandboxChromeContext` — sandbox-local by design.

### Phase 3 — Suggested sequence

- [ ] Assess & close: **Toast adapter** (Tier 1 #1) — 1 shared module, deletes ~7 bridges, zero UX risk.
- [ ] Assess & close: **ImageWithFallback drift rule** (Tier 1 #2) — wire `check-drift` GAP + repoint in-scope copies.
- [ ] Assess & close: **DateRangeProvider/Selector** (Tier 1 #3) — 3 apps converge on one.
- [ ] Assess & close: Then Tier 2 primitives (`SidePanel`, `MetricCard`, `EmptyState`, `Toolbar`) as capacity allows.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/COMPONENT_PROMOTION_TARGETS_2026-06-19.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
