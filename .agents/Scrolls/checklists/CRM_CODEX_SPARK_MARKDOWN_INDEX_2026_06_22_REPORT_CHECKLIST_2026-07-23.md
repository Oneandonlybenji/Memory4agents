---
status: active
source-report: .agents/reports/index-reports/Scrolls/crm_scrolls_0/checklists/indexes/crm-codex-spark-markdown-index-2026-06-22.report.md
source-basename: crm-codex-spark-markdown-index-2026-06-22.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/CRM_CODEX_SPARK_MARKDOWN_INDEX_2026_06_22_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CRM_CODEX_SPARK_MARKDOWN_INDEX_2026_06_22_REPORT — execution checklist

Source report: `crm-codex-spark-markdown-index-2026-06-22.report.md` (`.agents/reports/index-reports/Scrolls/crm_scrolls_0/checklists/indexes/crm-codex-spark-markdown-index-2026-06-22.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM Codex Spark Checklist Index (2026-06-22) — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CODEX_SPARK_CHECKLIST.md` — 75/75 done (100%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CODEX_SPARK_CREATIVE_APP_EXECUTION_CHECKLIST_2026-06-22.md` — 11/53 done (21%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/chat-app-codex-spark-checklist-2026-06-22.md` — 17/35 done (49%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/index-reports/Scrolls/crm_scrolls_0/checklists/indexes/crm-codex-spark-markdown-index-2026-06-22.report.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source of truth & refresh command

- [ ] Assess & close: **Refresh:** `bun run index:check:write`
- [ ] Assess & close: **Check:** `bun run index:check`
- [ ] Assess & close: **Kind:** generated-mirror — a companion JSON (`crm-codex-spark-health-index-2026-06-22.json`) sits alongside it in the same directory per the master `.agents/INDEX.md` catalog, suggesting this Markdown is a rendered view of that JSON's counts rather than an independently hand-written file.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/index-reports/Scrolls/crm_scrolls_0/checklists/indexes/crm-codex-spark-markdown-index-2026-06-22.report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
