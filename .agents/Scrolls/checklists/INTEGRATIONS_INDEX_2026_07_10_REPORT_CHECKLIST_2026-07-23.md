---
status: active
source-report: .agents/reports/index-reports/reports/platform-and-devops/INTEGRATIONS_INDEX_2026-07-10.report.md
source-basename: INTEGRATIONS_INDEX_2026-07-10.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/INTEGRATIONS_INDEX_2026_07_10_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# INTEGRATIONS_INDEX_2026_07_10_REPORT — execution checklist

Source report: `INTEGRATIONS_INDEX_2026-07-10.report.md` (`.agents/reports/index-reports/reports/platform-and-devops/INTEGRATIONS_INDEX_2026-07-10.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Integrations Index — WA-AAS — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/index-reports/reports/platform-and-devops/INTEGRATIONS_INDEX_2026-07-10.report.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source of truth & refresh command

- [ ] Assess & close: **Refresh:** `bun run index:check:write` (per batch assignment; note the doc itself points to two Kotlin registries — `IntegrationHealthController.kt` and `ChatIntegrationStatusCatalog.kt`/`ChatIntegrationProviderCatalog.kt` — as the canonical status source to trust over this file's prose)
- [ ] Assess & close: **Check:** `bun run index:check`
- [ ] Assess & close: **Kind:** hand-curated snapshot, dated and explicit about deferring to code-level registries for status truth rather than claiming to be that truth itself.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/index-reports/reports/platform-and-devops/INTEGRATIONS_INDEX_2026-07-10.report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
