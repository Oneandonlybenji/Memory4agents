---
status: active
source-report: .agents/reports/index-reports/Scrolls/indexes/wa-aas-public-page-best-practices-index.report.md
source-basename: wa-aas-public-page-best-practices-index.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/WA_AAS_PUBLIC_PAGE_BEST_PRACTICES_INDEX_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# WA_AAS_PUBLIC_PAGE_BEST_PRACTICES_INDEX_REPORT — execution checklist

Source report: `wa-aas-public-page-best-practices-index.report.md` (`.agents/reports/index-reports/Scrolls/indexes/wa-aas-public-page-best-practices-index.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS Public Page Best-Practices Index — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/wa-aas-public-page-best-practices-completion-checklist.md` — 101/190 done (53%), name-overlap score 4
  - `.agents/Scrolls/checklists/auth-pages-best-practices-checklist.md` — 31/109 done (28%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md` — 20/76 done (26%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/index-reports/Scrolls/indexes/wa-aas-public-page-best-practices-index.report.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source of truth & refresh command

- [ ] Assess & close: **Refresh:** `bun run index:check:write`
- [ ] Assess & close: **Check:** `bun run index:check`
- [ ] Assess & close: **Kind:** hand-curated audit with layered dated addenda — the base review is from 2026-06-06, but the file carries an explicit **"2026-06-30 path-drift reconciliation"** note documenting that the canonical source moved twice (`projects/wa-aas/src/app` → `apps/customer-success-app/Active/wa-aas/src/app` → `sites/wa-aas/src/app`) and that both earlier paths are now gone from the checkout. This is a rare example of an index actively self-correcting drift inline rather than silently going stale.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/index-reports/Scrolls/indexes/wa-aas-public-page-best-practices-index.report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
