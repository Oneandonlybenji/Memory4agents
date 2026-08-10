# ADR: Model-Management Schema Linkage and Traffic-Weighted Edges

Date: 2026-05-28

## Status

Accepted

## Context

The model-management viewer consumes SQL schema definitions from many sources:
- Schema packs under `libraries/artifacts/schema-packs/*`
- App-owned migration/schema directories under `apps/*`
- Service-owned migration/schema directories under `services/*`

The graph generator was already extensible, but the source inventory required a hardening pass so all relevant modules are represented and the visual layer can reflect traffic/weight differences.

## Decision

1. Keep one explicit source-of-truth list in `getDefaultGraphSources` for schema discovery, covering:
   - schema pack targets
   - app and service DB root directories
2. Use weight-derived metrics for edge rendering:
   - edge width is derived from traffic/weight
   - width values are clamped to configured min/max constants
   - the same metric module is used by both `src` and `public/src` viewer artifacts
3. Add automated coverage by tests for:
   - source inventory completeness against an expected schema-root list
   - traffic-to-width mapping behavior in the metrics helper

## Consequences

- New schema links are surfaced in the checklist and tests as explicit edits to the source list.
- Adding a new schema source now requires updating `getDefaultGraphSources` and matching checklist expectations to keep coverage green.
- Traffic/weight rendering is deterministic and consistent across mirrored viewer artifacts.
- Future changes to scaling rules should happen in `schemaGraphViewerMetrics` rather than inline in each renderer.
