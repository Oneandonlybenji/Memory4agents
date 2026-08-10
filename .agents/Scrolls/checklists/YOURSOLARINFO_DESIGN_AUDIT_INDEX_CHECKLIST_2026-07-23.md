---
status: active
source-report: .agents/reports/frontend-and-design/yoursolarinfo-design-audit-index.md
source-basename: yoursolarinfo-design-audit-index.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/YOURSOLARINFO_DESIGN_AUDIT_INDEX_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# YOURSOLARINFO_DESIGN_AUDIT_INDEX — execution checklist

Source report: `yoursolarinfo-design-audit-index.md` (`.agents/reports/frontend-and-design/yoursolarinfo-design-audit-index.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** YourSolarInfo — Design Upgrade Index — sections: How to read this; Page index (39 routes → archetype); Global findings (CSS + template level — these touch every page); Per-archetype upgrades; Prioritized punch list (effort → impact).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/yoursolarinfo-design-audit-index.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Global findings (CSS + template level — these touch every page)

- [ ] Assess & close: **m1 · Single type family, zero personality.** Inter everywhere, `letter-spacing: 0` on all headings (`styles.css:44-64`). A display face for H1/H2 would add character. *(Hallmark: 2+1 pairing.)*
- [ ] Assess & close: **m2 · Light-only.** `color-scheme: light` (`design-system-project-sheet.css:4`) — no dark mode.
- [ ] Assess & close: **m3 · Almost no motion.** Only smooth-scroll + a lottie hover-scale. Card hover-lift and a subtle reveal would help (respect `prefers-reduced-motion`, already wired).
- [ ] Assess & close: **m4 · Breadcrumb separators** are plain cramped `/` spans (`site.mjs:1032`).
- [ ] Assess & close: **m5 · Footer is the textbook Ft3** (4 link columns + legal row, `site.mjs:979-1019`) — recognizable template footer; the solid teal-950 anchor is good, but the columns are dense.

### Phase 3 — Prioritized punch list (effort → impact)

- [ ] Assess & close: **Kill or replace the placeholder diagrams (C1).** Highest impact by far. Start by removing them from policy/contact pages, then commission a brand-token diagram set for the article/state/partner primary slots. *One template change, whole-site effect.*
- [ ] Assess & close: **Add alternating section bands (C2)** in `styles.css` and assign them in `site.mjs` band-by-band. *Breaks the monotony everywhere.*
- [ ] Assess & close: **Promote the amber/sun accent (M1)** and add a **stat-strip + callout component (M2, M4)** — feed them the real numbers state pages already carry.
- [ ] Assess & close: **Differentiate card families + hover lift (M3)**, **responsive tables (M5)**, **stronger CTA band (M6)**.
- [ ] Assess & close: **Contact page real form**, then policy-page cleanup.
- [ ] Assess & close: Minor taste passes: display face (m1), dark mode (m2), card/reveal motion (m3).

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/yoursolarinfo-design-audit-index.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
