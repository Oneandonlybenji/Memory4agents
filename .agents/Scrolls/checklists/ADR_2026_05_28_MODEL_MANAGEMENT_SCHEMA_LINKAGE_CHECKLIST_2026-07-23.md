---
status: active
source-report: .agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/model-management/ADR-2026-05-28-model-management-schema-linkage.md
source-basename: ADR-2026-05-28-model-management-schema-linkage.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/ADR_2026_05_28_MODEL_MANAGEMENT_SCHEMA_LINKAGE_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# ADR_2026_05_28_MODEL_MANAGEMENT_SCHEMA_LINKAGE — execution checklist

Source report: `ADR-2026-05-28-model-management-schema-linkage.md` (`.agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/model-management/ADR-2026-05-28-model-management-schema-linkage.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** ADR: Model-Management Schema Linkage and Traffic-Weighted Edges — sections: Status; Context; Decision; Consequences.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/archive/checklists/agents/model-management-linkage-checklist.md` — 8/8 done (100%), name-overlap score 3
  - `.agents/Scrolls/archive/checklists/model-management-linkage-checklist.md` — 8/8 done (100%), name-overlap score 3
  - `.agents/Scrolls/checklists/model-management-airtable-intake-agent-checklist-2026-06-26.md` — 9/10 done (90%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/model-management/ADR-2026-05-28-model-management-schema-linkage.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Context

- [ ] Assess & close: Schema packs under `libraries/artifacts/schema-packs/*`
- [ ] Assess & close: App-owned migration/schema directories under `apps/*`
- [ ] Assess & close: Service-owned migration/schema directories under `services/*`

### Phase 3 — Decision

- [ ] Assess & close: Keep one explicit source-of-truth list in `getDefaultGraphSources` for schema discovery, covering:
- [ ] Assess & close: schema pack targets
- [ ] Assess & close: app and service DB root directories
- [ ] Assess & close: Use weight-derived metrics for edge rendering:
- [ ] Assess & close: edge width is derived from traffic/weight
- [ ] Assess & close: width values are clamped to configured min/max constants
- [ ] Assess & close: the same metric module is used by both `src` and `public/src` viewer artifacts
- [ ] Assess & close: Add automated coverage by tests for:

### Phase 4 — Consequences

- [ ] Assess & close: New schema links are surfaced in the checklist and tests as explicit edits to the source list.
- [ ] Assess & close: Adding a new schema source now requires updating `getDefaultGraphSources` and matching checklist expectations to keep coverage green.
- [ ] Assess & close: Traffic/weight rendering is deterministic and consistent across mirrored viewer artifacts.
- [ ] Assess & close: Future changes to scaling rules should happen in `schemaGraphViewerMetrics` rather than inline in each renderer.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/model-management/ADR-2026-05-28-model-management-schema-linkage.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
