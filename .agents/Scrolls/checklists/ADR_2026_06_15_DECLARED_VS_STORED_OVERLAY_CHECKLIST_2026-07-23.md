---
status: active
source-report: .agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/model-management/ADR-2026-06-15-declared-vs-stored-overlay.md
source-basename: ADR-2026-06-15-declared-vs-stored-overlay.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/ADR_2026_06_15_DECLARED_VS_STORED_OVERLAY_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# ADR_2026_06_15_DECLARED_VS_STORED_OVERLAY — execution checklist

Source report: `ADR-2026-06-15-declared-vs-stored-overlay.md` (`.agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/model-management/ADR-2026-06-15-declared-vs-stored-overlay.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** ADR: Declared-vs-Stored Overlay on the Schema Graph — sections: Status; Context; Decision; Consequences.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/model-management/ADR-2026-06-15-declared-vs-stored-overlay.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Decision

- [ ] Assess & close: **Cross-package data artifact, not a code import.** model-inventory's `contract:generate` writes a compact `libraries/artifacts/contracts/schema-overlay.json` (the same `libraries/artifacts/` neighborhood model-management already reads schema packs from). It is keyed by `<module>::<table>` (module = domain) and carries, per declared table: `status` (`backed`/`drifted`), `declaredByApps`, `declaredColumns`. A top-level `modules` array lists domains with reconciled coverage.
- [ ] Assess & close: **Node annotation in the graph generator.** `buildRelationalGraphFromSources` calls `loadSchemaOverlay` and `annotateNodesWithDeclared`, adding a `declared` field to each `ParsedGraphNode`:
- [ ] Assess & close: a table present in the overlay → its `backed`/`drifted` status, `declaredByApps`, and `undeclaredColumns` (stored columns no model maps to, excluding ubiquitous columns);
- [ ] Assess & close: a table whose module is covered but is absent from the overlay → `unused-table`;
- [ ] Assess & close: a table in an uncovered module → `declared: null`.
- [ ] Assess & close: **Optional + non-breaking.** A missing/invalid overlay yields `declared: null` on every node; the graph still builds. The overlay is additive — no existing node field changed.

### Phase 3 — Consequences

- [ ] Assess & close: The graph data model now expresses declared-vs-stored; a node carries who declares it and which stored columns are undeclared (prune candidates).
- [ ] Assess & close: **Rendering:** the existing `GraphViewer.html` / `SchemaInputCrmSchemaGraph.html` render a *different* (Airtable-derived) schema from hand-generated static blobs and are not driven by `buildRelationalGraphFromSources`, so the overlay is not retrofitted onto them. Instead a dedicated **declared-vs-stored report** (`scripts/generateDeclaredSchemaReport.ts` → `public/declared-schema-report.html`, `bun run report:declared`) renders the postgres graph nodes directly: tables grouped by module, color-coded `backed`/`drifted`/`unused-table`/`uncovered`, with declaring apps and undeclared columns. The HTML renderer (`declaredReport.ts`) is pure and unit-tested.
- [ ] Assess & close: model-management gains a build-order dependency on a *generated* artifact: run `contract:generate` (model-inventory) before regenerating the graph for declared annotations to appear. Absent the artifact, behavior is unchanged.
- [ ] Assess & close: `annotateNodesWithDeclared` / `loadSchemaOverlay` are pure/IO-thin and unit-tested in `schemaGraphGenerator.test.ts`.
- [ ] Assess & close: The overlay is regenerable from app code; treat it like other generated artifacts (gitignore or refresh in CI rather than hand-edit).

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/from-moved-docs/services/App-Shell/model-management/ADR-2026-06-15-declared-vs-stored-overlay.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
