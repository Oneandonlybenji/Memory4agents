---
status: active
source-report: .agents/reports/frontend-and-design/ASTRO_TO_CREATIVE_LANDING_STRATEGY.md
source-basename: ASTRO_TO_CREATIVE_LANDING_STRATEGY.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/ASTRO_TO_CREATIVE_LANDING_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# ASTRO_TO_CREATIVE_LANDING_STRATEGY — execution checklist

Source report: `ASTRO_TO_CREATIVE_LANDING_STRATEGY.md` (`.agents/reports/frontend-and-design/ASTRO_TO_CREATIVE_LANDING_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Strategy: Astro inventory → Creative-app landing pages — sections: 1. What the index actually shows (the real picture); 2. Current state of landing pages in the creative app (verified); 3. Strategy — three tracks; 4. Recommended first step (proof the loop closes); Verified source references.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/ASTRO_TO_CREATIVE_LANDING_STRATEGY_EXECUTION_2026-06-25.md` — 4/21 done (19%), name-overlap score 4
  - `.agents/Scrolls/archive/checklists/creative-landing-page-builder-market-parity-multiphase-checklist-2026-06-15.md` — 28/153 done (18%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_LANDING_PAGE_ANALYTICS_AND_CLEANUP_2026-06-09.md` — 8/15 done (53%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/ASTRO_TO_CREATIVE_LANDING_STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 2. Current state of landing pages in the creative app (verified)

- [ ] Assess & close: Route `/creative/landing-pages/builder`, state in
- [ ] Assess & close: Persistence: browser storage + Postgres (`creative_landing_page_projects`) via
- [ ] Assess & close: **An Astro→builder import path already exists** but is narrow:
- [ ] Assess & close: `clientSuccessSites/htmlToBuilder.ts` — a zero-dep HTML parser that extracts
- [ ] Assess & close: `scripts/sync-client-success-sites.ts` — snapshots **only `dist/index.html`**
- [ ] Assess & close: `clientSuccessSites/registry.ts` surfaces those snapshots to an "Import a site" button.

### Phase 3 — 3. Strategy — three tracks

- [ ] Assess & close: **`sites/sites/wa-aas`** — untracked accidental copy. Recommend deleting, but it is
- [ ] Assess & close: **Active vs `sites/` divergence** — repoint remaining deployments off
- [ ] Assess & close: **Repoint the sync script** `sync-client-success-sites.ts` from `Active/*` → canonical `sites/*`.
- [ ] Assess & close: Generate a machine-readable manifest from the inventory (site → pages → role),
- [ ] Assess & close: Extend `htmlToBuilder` from single-page to **multi-page** (it already maps to a
- [ ] Assess & close: Optionally raise import fidelity (carry section structure / key styles) so imported
- [ ] Assess & close: **Import-an-existing-site → editable project** (closes the loop the repo already started;
- [ ] Assess & close: **New page from a niche template** — seed a builder project from a `Template - *`

### Phase 4 — 4. Recommended first step (proof the loop closes)

- [ ] Assess & close: **(a)** Repoint + extend the sync to canonical `sites/`, then import one site
- [ ] Assess & close: **(b)** Build one **new** landing page in the builder seeded from the Solar niche
- [ ] Assess & close: **(c)** Generate the Track-B template-catalog manifest from the index first — makes

### Phase 5 — Verified source references

- [ ] Assess & close: `apps/creative-app/src/app/features/landing-page-builder/clientSuccessSites/htmlToBuilder.ts`
- [ ] Assess & close: `apps/creative-app/scripts/sync-client-success-sites.ts` (4 sites, `dist/index.html`, points at `Active/*`)
- [ ] Assess & close: `apps/creative-app/src/app/features/landing-page-builder/components/builder/BuilderContext.tsx` (`Page`, `pages: Page[]`, `saveProject`)
- [ ] Assess & close: `apps/creative-app/src/app/data/your-solar-info-project-linkage.ts` (builder↔site linkage)
- [ ] Assess & close: `sites/wa-aas/templates/templates.manifest.json` (niche templates; only Solar `astro:true`)
- [ ] Assess & close: `.agents/reports/frontend-and-design/NICHE_TEMPLATES_ASTRO_CONVENTION.md`

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/ASTRO_TO_CREATIVE_LANDING_STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
