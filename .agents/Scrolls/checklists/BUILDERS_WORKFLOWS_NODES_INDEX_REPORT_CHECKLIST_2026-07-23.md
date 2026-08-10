---
status: active
source-report: .agents/reports/index-reports/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INDEX.report.md
source-basename: BUILDERS_WORKFLOWS_NODES_INDEX.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/BUILDERS_WORKFLOWS_NODES_INDEX_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# BUILDERS_WORKFLOWS_NODES_INDEX_REPORT — execution checklist

Source report: `BUILDERS_WORKFLOWS_NODES_INDEX.report.md` (`.agents/reports/index-reports/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INDEX.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Builders · Workflows · Nodes — Master Index — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/app-shell-builders-workflows-checklist-2026-07-10.md` — 0/14 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-builders-workflows-checklist-2026-07-10.md` — 0/13 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-builders-workflows-checklist-2026-07-10.md` — 0/9 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-builders-workflows-checklist-2026-07-10.md` — 0/8 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/pm-builders-workflows-checklist-2026-07-10.md` — 0/7 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/index-reports/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INDEX.report.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source of truth & refresh command

- [ ] Assess & close: **Refresh:** `bun run index:check:write`
- [ ] Assess & close: **Check:** `bun run index:check`
- [ ] Assess & close: **Kind:** hand-curated audit, generated via "a 6-agent fan-out" per the doc's own header, dated

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/index-reports/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INDEX.report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
