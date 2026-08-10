---
status: active
source-report: .agents/reports/index-reports/reports/frontend-and-design/leadcarvan-headers-index.report.md
source-basename: leadcarvan-headers-index.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/LEADCARVAN_HEADERS_INDEX_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# LEADCARVAN_HEADERS_INDEX_REPORT — execution checklist

Source report: `leadcarvan-headers-index.report.md` (`.agents/reports/index-reports/reports/frontend-and-design/leadcarvan-headers-index.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Lead Caravan — Header Index — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

Permanent surface architecture: this checklist adopts
`.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-2026-07-24.md`
and `launch/shell-app-tool-boundaries.json`.
<!-- checklist-refresh:surface-architecture:permanent -->

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/index-reports/reports/frontend-and-design/leadcarvan-headers-index.report.md` and confirm which findings are still true in the current repo — Evidence: report is still the companion for `.agents/reports/frontend-and-design/leadcarvan-headers-index.md`, but the 63-page total is historical; current source paths are `sites/leadcarvan/src/components/SiteHeader.astro`, `sites/leadcarvan/src/lib/chrome.ts`, `sites/leadcarvan/src/lib/chrome.test.ts`, `sites/leadcarvan/src/components/PublicRoutePage.astro`, `sites/leadcarvan/src/components/CheckoutShell.astro`, and `sites/leadcarvan/src/data/sitemap-page-index.generated.ts`.
- [x] Decide scope: execute / partially execute / retire the report (record the decision here) — Evidence: partially retire the report as current exhaustive coverage, retain it as report-index lineage and header maintenance context, and route current coverage proof through `sites/leadcarvan/src/lib/chrome.test.ts` plus `sites/leadcarvan/src/data/sitemap-page-index.generated.ts`.

### Phase 2 — Source of truth & refresh command

- [x] Assess & close: **Refresh:** `bun run index:check:write` (per batch assignment; the file's own "Maintenance" section instead documents a manual grep recipe — see below) — Evidence: `bun run index:check:write` passed on 2026-07-26 after the sandbox write rerun and wrote `.agents/INDEX.md`; output total was 462 indexes: 456 green, 6 yellow, 0 red, 0 white.
- [x] Assess & close: **Check:** `bun run index:check` — Evidence: `bun run index:check` passed on 2026-07-26 with total 462 indexes: 456 green, 6 yellow, 0 red, 0 white.
- [x] Assess & close: **Kind:** hand-curated, with an explicit in-file regeneration recipe (grep commands for direct `<SiteHeader>` uses, `PublicRoutePage`/`CheckoutShell` wrapper usage, `headerVariant`/`headerCta` overrides, and a coverage check that should print nothing). This is a stronger self-maintenance story than most hand-curated docs in this batch. — Evidence: `.agents/reports/index-reports/reports/frontend-and-design/leadcarvan-headers-index.report.md` now records the artifact as a hand-curated historical snapshot with current source/test contract paths in `sites/leadcarvan/src/lib/chrome.ts` and `sites/leadcarvan/src/lib/chrome.test.ts`.

### Phase 3 — Wrap-up

- [x] Verify the executed changes with the smallest relevant checks — Evidence: `bun test sites/leadcarvan/src/lib/chrome.test.ts` passed on 2026-07-26 with 108 tests / 199 assertions; `bun -e "import { sitemapPageIndex } from './sites/leadcarvan/src/data/sitemap-page-index.generated.ts'; console.log(Object.keys(sitemapPageIndex).length);"` reported 137; `bun run index:check` passed.
- [x] Update `.agents/reports/index-reports/reports/frontend-and-design/leadcarvan-headers-index.report.md` so it reflects reality (or mark it retired) — Evidence: `.agents/reports/index-reports/reports/frontend-and-design/leadcarvan-headers-index.report.md` now includes the 2026-07-26 triage update, current source/test paths, and the historical-snapshot limitation.
- [x] Run `bun run report:master-chief` and confirm this report is no longer ⚪ — Evidence: `bun run report:master-chief` passed on 2026-07-26 after the sandbox write rerun; `.agents/Scrolls/indexes/REPORT_DOC_INDEX.md` lists `.agents/reports/index-reports/reports/frontend-and-design/leadcarvan-headers-index.report.md` as 🟡, not ⚪, with `LEADCARVAN_HEADERS_INDEX_REPORT_CHECKLIST_2026-07-23.md` attached.
