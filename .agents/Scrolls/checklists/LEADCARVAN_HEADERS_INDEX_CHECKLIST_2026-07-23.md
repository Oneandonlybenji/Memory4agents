---
status: active
source-report: .agents/reports/frontend-and-design/leadcarvan-headers-index.md
source-basename: leadcarvan-headers-index.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2
queued-from: .agents/Scrolls/checklists-queue/LEADCARVAN_HEADERS_INDEX_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# LEADCARVAN_HEADERS_INDEX — execution checklist

Source report: `leadcarvan-headers-index.md` (`.agents/reports/frontend-and-design/leadcarvan-headers-index.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Lead Caravan — Header Index — sections: 1. The header component; 2. Page → header mapping (all 63 pages, src/pages); 3. Wrapper components that render the header; 4. Template / niche-starter headers (not the live site); Maintenance.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

Permanent surface architecture: this checklist adopts
`.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-2026-07-24.md`
and `launch/shell-app-tool-boundaries.json`.
<!-- checklist-refresh:surface-architecture:permanent -->

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/frontend-and-design/leadcarvan-headers-index.md` and confirm which findings are still true in the current repo — Evidence: report retained as a historical 63-page snapshot/current header-contract context; current contract paths are `sites/leadcarvan/src/components/SiteHeader.astro`, `sites/leadcarvan/src/lib/chrome.ts`, `sites/leadcarvan/src/lib/chrome.test.ts`, `sites/leadcarvan/src/components/PublicRoutePage.astro`, `sites/leadcarvan/src/components/CheckoutShell.astro`, and `sites/leadcarvan/src/data/sitemap-page-index.generated.ts` (137 generated sitemap entries counted 2026-07-26).
- [x] Decide scope: execute / partially execute / retire the report (record the decision here) — Evidence: partially retire the report as an exhaustive current page map, retain it as historical/current-contract context, and use `sites/leadcarvan/src/lib/chrome.ts` plus `sites/leadcarvan/src/lib/chrome.test.ts` as the source-owned header/page chrome owner.

### Phase 2 — Wrap-up

- [x] Verify the executed changes with the smallest relevant checks — Evidence: `bun test sites/leadcarvan/src/lib/chrome.test.ts` passed on 2026-07-26 with 108 tests / 199 assertions, covering `sites/leadcarvan/src/lib/chrome.ts` and every `sites/leadcarvan/src/pages/**/*.astro` page chrome resolver.
- [x] Update `.agents/reports/frontend-and-design/leadcarvan-headers-index.md` so it reflects reality (or mark it retired) — Evidence: `.agents/reports/frontend-and-design/leadcarvan-headers-index.md` now includes the 2026-07-26 triage update and historical-snapshot scope.
- [x] Run `bun run report:master-chief` and confirm this report is no longer ⚪ — Evidence: `bun run report:master-chief` passed on 2026-07-26 after the sandbox write rerun; `.agents/Scrolls/indexes/REPORT_DOC_INDEX.md` lists `.agents/reports/frontend-and-design/leadcarvan-headers-index.md` as 🟡, not ⚪, with `LEADCARVAN_HEADERS_INDEX_CHECKLIST_2026-07-23.md` attached.
