---
status: active
source-report: .agents/reports/index-reports/knowledge-base/Scrolls/indexes/sql-file-port-app-reference-index.report.md
source-basename: sql-file-port-app-reference-index.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/SQL_FILE_PORT_APP_REFERENCE_INDEX_REPORT_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# SQL_FILE_PORT_APP_REFERENCE_INDEX_REPORT — execution checklist

Source report: `sql-file-port-app-reference-index.report.md` (`.agents/reports/index-reports/knowledge-base/Scrolls/indexes/sql-file-port-app-reference-index.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** SQL File Port-App Naming Reference Index — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/index-reports/knowledge-base/Scrolls/indexes/sql-file-port-app-reference-index.report.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source of truth & refresh command

- [ ] Assess & close: **Refresh:** edit `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-reference-index.md`,
- [ ] Assess & close: **Check:** `bun run index:check`
- [ ] Assess & close: **Kind:** hand-maintained reference/log — each phase's "Verification" section is appended by

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/index-reports/knowledge-base/Scrolls/indexes/sql-file-port-app-reference-index.report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
