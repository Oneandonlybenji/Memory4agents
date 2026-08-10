# ADR: Declared-vs-Stored Overlay on the Schema Graph

Date: 2026-06-15

## Status

Accepted. Builds on [ADR-2026-05-28](./ADR-2026-05-28-model-management-schema-linkage.md) (schema linkage + traffic-weighted edges).

## Context

The schema graph shows the *stored* shape (tables, columns, FKs parsed from schema packs). It did not show whether a table/column is actually *declared* by an app's TypeScript data models — i.e. the declared-vs-stored gap that drives schema/model reconciliation and prune decisions.

The model-inventory package (`apps/app-shell-app/model-inventory`) now generates per-app data contracts and reconciles each declared model against the SQL schema packs (`backed` / `drifted` / `unbacked`). That reconciliation is exactly the overlay the graph was missing — but model-management is under `services/**`, which `launch/boundaries.yml` forbids from importing `apps/**`.

## Decision

1. **Cross-package data artifact, not a code import.** model-inventory's `contract:generate` writes a compact `libraries/artifacts/contracts/schema-overlay.json` (the same `libraries/artifacts/` neighborhood model-management already reads schema packs from). It is keyed by `<module>::<table>` (module = domain) and carries, per declared table: `status` (`backed`/`drifted`), `declaredByApps`, `declaredColumns`. A top-level `modules` array lists domains with reconciled coverage.

2. **Node annotation in the graph generator.** `buildRelationalGraphFromSources` calls `loadSchemaOverlay` and `annotateNodesWithDeclared`, adding a `declared` field to each `ParsedGraphNode`:
   - a table present in the overlay → its `backed`/`drifted` status, `declaredByApps`, and `undeclaredColumns` (stored columns no model maps to, excluding ubiquitous columns);
   - a table whose module is covered but is absent from the overlay → `unused-table`;
   - a table in an uncovered module → `declared: null`.

3. **Optional + non-breaking.** A missing/invalid overlay yields `declared: null` on every node; the graph still builds. The overlay is additive — no existing node field changed.

## Consequences

- The graph data model now expresses declared-vs-stored; a node carries who declares it and which stored columns are undeclared (prune candidates).
- **Rendering:** the existing `GraphViewer.html` / `SchemaInputCrmSchemaGraph.html` render a *different* (Airtable-derived) schema from hand-generated static blobs and are not driven by `buildRelationalGraphFromSources`, so the overlay is not retrofitted onto them. Instead a dedicated **declared-vs-stored report** (`scripts/generateDeclaredSchemaReport.ts` → `public/declared-schema-report.html`, `bun run report:declared`) renders the postgres graph nodes directly: tables grouped by module, color-coded `backed`/`drifted`/`unused-table`/`uncovered`, with declaring apps and undeclared columns. The HTML renderer (`declaredReport.ts`) is pure and unit-tested.
- model-management gains a build-order dependency on a *generated* artifact: run `contract:generate` (model-inventory) before regenerating the graph for declared annotations to appear. Absent the artifact, behavior is unchanged.
- `annotateNodesWithDeclared` / `loadSchemaOverlay` are pure/IO-thin and unit-tested in `schemaGraphGenerator.test.ts`.
- The overlay is regenerable from app code; treat it like other generated artifacts (gitignore or refresh in CI rather than hand-edit).
