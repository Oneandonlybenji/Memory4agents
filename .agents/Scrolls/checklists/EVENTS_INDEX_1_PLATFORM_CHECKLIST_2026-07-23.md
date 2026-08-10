---
status: active
source-report: .agents/reports/frontend-and-design/EVENTS_INDEX_1_PLATFORM.md
source-basename: EVENTS_INDEX_1_PLATFORM.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/EVENTS_INDEX_1_PLATFORM_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# EVENTS_INDEX_1_PLATFORM — execution checklist

Source report: `EVENTS_INDEX_1_PLATFORM.md` (`.agents/reports/frontend-and-design/EVENTS_INDEX_1_PLATFORM.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Events Index 1 — Platform / eventing-layer events — sections: Source of truth (backend); Cross-app events ("" scope); Per-app; Regenerate / verify.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/PLATFORM_EVENTS_TEMPORAL_WORKFLOW_CHECKLIST.md` — 0/127 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/EVENTS_INDEX_1_PLATFORM.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source of truth (backend)

- [ ] Assess & close: **Catalog:** `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventCatalog.kt`

### Phase 3 — Regenerate / verify

- [ ] Assess & close: Authoritative list: `PlatformEventCatalog.kt` (backend) + per-app `platform-events.ts` (frontend).
- [ ] Assess & close: Find emit sites: `rg "sendPlatformEvent\(" apps`.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/EVENTS_INDEX_1_PLATFORM.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
