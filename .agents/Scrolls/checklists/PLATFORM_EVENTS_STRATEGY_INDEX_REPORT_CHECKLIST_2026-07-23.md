---
status: active
source-report: .agents/reports/index-reports/Scrolls/indexes/PLATFORM_EVENTS_STRATEGY_INDEX.report.md
source-basename: PLATFORM_EVENTS_STRATEGY_INDEX.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/PLATFORM_EVENTS_STRATEGY_INDEX_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# PLATFORM_EVENTS_STRATEGY_INDEX_REPORT — execution checklist

Source report: `PLATFORM_EVENTS_STRATEGY_INDEX.report.md` (`.agents/reports/index-reports/Scrolls/indexes/PLATFORM_EVENTS_STRATEGY_INDEX.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Platform Events Strategy Index — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/PLATFORM_EVENTS_TEMPORAL_WORKFLOW_CHECKLIST.md` — 0/127 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/index-reports/Scrolls/indexes/PLATFORM_EVENTS_STRATEGY_INDEX.report.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source of truth & refresh command

- [ ] Assess & close: **Refresh:** `bun run index:check:write`
- [ ] Assess & close: **Check:** `bun run index:check`
- [ ] Assess & close: **Kind:** hand-curated strategy index, last audited 2026-06-08 per its own header, but self-aware about drift: it explicitly documents that the generated Kotlin catalog it describes (`PlatformEventCatalog.kt`) is stale (still references a retired `acquisition` lane and an old `packages/` path) and names the real regeneration command for that artifact (`bun run --cwd libraries/content/tracking generate-platform-event-catalog`) separately from the batch-assigned generic index commands.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/index-reports/Scrolls/indexes/PLATFORM_EVENTS_STRATEGY_INDEX.report.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
