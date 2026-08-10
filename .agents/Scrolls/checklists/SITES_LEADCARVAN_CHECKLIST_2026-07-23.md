---
status: active
source-report: .agents/reports/frontend-and-design/component-index/by-area/sites-leadcarvan.md
source-basename: sites-leadcarvan.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2
queued-from: .agents/Scrolls/checklists-queue/SITES_LEADCARVAN_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# SITES_LEADCARVAN — execution checklist

Source report: `sites-leadcarvan.md` (`.agents/reports/frontend-and-design/component-index/by-area/sites-leadcarvan.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

Permanent surface architecture: this checklist adopts
`.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-2026-07-24.md`
and `launch/shell-app-tool-boundaries.json`.
<!-- checklist-refresh:surface-architecture:permanent -->

- **What the report covers:** Component index — `sites/leadcarvan`.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/SITES_MATCH_LEADCARVAN_LOOK_2026-06-23.md` — 15/34 done (44%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/frontend-and-design/component-index/by-area/sites-leadcarvan.md` and confirm which findings are still true in the current repo
  - 2026-07-24: Current source has outgrown the report: newer components such as `ConsentBanner.astro`, `FooterCapture.astro`, `AssetFigure.astro`, `VideoFrame.astro`, `SoundToggle.astro`, media/carousel/FAQ assets, and deeper template preview routes are present in `sites/leadcarvan/src/`.
- [x] Diff scope against the related checklists above; strike anything they already track
  - 2026-07-24: `.agents/Scrolls/checklists/SITES_MATCH_LEADCARVAN_LOOK_2026-06-23.md` tracks cross-site brand treatment work, not the Lead Caravan template-preview routing gap. Starter-template backport residue is tracked separately in `.agents/Scrolls/checklists/starter-template-backport-checklist-2026-07-21.md`.
- [x] Decide scope: execute / partially execute / retire the report (record the decision here)
  - 2026-07-24: Partially execute the still-actionable Lead Caravan gap: per-niche pages should expose the existing Astro and Vite template-preview routes as distinct CTAs. Leave full component-index report regeneration open.
  - Evidence anchors: `sites/leadcarvan/src/pages/templates/astro/[slug].astro`, `sites/leadcarvan/src/pages/templates/vite/[slug].astro`, `sites/leadcarvan/src/pages/templates/[slug].astro`, and `sites/leadcarvan/src/data/niches.ts`.

### Phase 2 — Wrap-up

- [x] Verify the executed changes with the smallest relevant checks
  - 2026-07-24: `bun test sites/leadcarvan/src/route-parity.test.ts` passed (2 tests). `bun run --cwd sites/leadcarvan build` passed and built 137 pages, including `/templates/astro/*`, `/templates/vite/*`, and legacy `/templates/*` routes. `rg` confirmed the built `/niches/solar.html` includes both `Preview Astro site` and `Preview Vite site` CTAs.
- [x] Update `.agents/reports/frontend-and-design/component-index/by-area/sites-leadcarvan.md` so it reflects reality (or mark it retired)
  - 2026-07-25: Added a triage update marking the component-index report as a historical snapshot, noting current 137-page source coverage and pointing active completion state back to this checklist plus the Lead Caravan final roll-up.
- [x] Run `bun run report:master-chief` and confirm this report is no longer ⚪
  - 2026-07-25: `bun run report:master-chief` passed after escalation for the sandbox read-only index write. `.agents/Scrolls/indexes/REPORT_DOC_INDEX.md` now lists `sites-leadcarvan.md` as yellow with `SITES_LEADCARVAN_CHECKLIST_2026-07-23.md` attached, not grey.
