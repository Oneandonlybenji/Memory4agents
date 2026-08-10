---
status: active
source-report: .agents/reports/frontend-and-design/leadcarvan-footer-index.md
source-basename: leadcarvan-footer-index.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/LEADCARVAN_FOOTER_INDEX_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# LEADCARVAN_FOOTER_INDEX — execution checklist

Source report: `leadcarvan-footer-index.md` (`.agents/reports/frontend-and-design/leadcarvan-footer-index.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Lead Caravan — Footer Index — sections: 1. Live site footer — src/components/SiteFooter.astro; 2. Page → variant map (63 pages); 3. Template footers (demo kits — NOT live site chrome); 4. Notes / drift.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/leadcarvan-footer-index.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. Live site footer — src/components/SiteFooter.astro

- [ ] Assess & close: **`src/components/PublicRoutePage.astro`** — generic page shell. Renders
- [ ] Assess & close: **`src/components/CheckoutShell.astro`** — checkout shell. Hardcodes

### Phase 3 — 4. Notes / drift

- [ ] Assess & close: `SiteFooter.astro:3` references
- [ ] Assess & close: `payment` variant absorbed the old `PaymentFooter.astro` (per the component
- [ ] Assess & close: See also the header counterpart and the variant strategy in repo memory

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/leadcarvan-footer-index.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
