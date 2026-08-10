# Platform Events Strategy Index — Report

> Companion report for [`PLATFORM_EVENTS_STRATEGY_INDEX.md`](../../../../Scrolls/indexes/PLATFORM_EVENTS_STRATEGY_INDEX.md).

## Purpose / what it catalogs
A cross-app map of the platform event system: the canonical JSON catalog and its TS/Kotlin expansions, per-app producer modules, an app-coverage matrix (12 apps × catalog-event/frontend-allowed/backend-allowed/workflow-eligible counts), per-app producer notes, the runtime/backend request path (`sendPlatformEvent()` → `POST /backend/platform-events` → publishers), Redpanda/Kafka topic naming per app, generation/guard commands and tests, related Scrolls/ADRs, and an explicit Watchpoints section.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated strategy index, last audited 2026-06-08 per its own header, but self-aware about drift: it explicitly documents that the generated Kotlin catalog it describes (`PlatformEventCatalog.kt`) is stale (still references a retired `acquisition` lane and an old `packages/` path) and names the real regeneration command for that artifact (`bun run --cwd libraries/content/tracking generate-platform-event-catalog`) separately from the batch-assigned generic index commands.

## Coverage & known gaps
Covers all 12 declared apps and the full frontend→backend→publisher pipeline with counts cross-checked against the TS catalog expander per its own claim. Known, self-documented gaps: the generated Kotlin catalog is stale (old lane name, stale path in its own comment); backend-origin event governance permits uncataloged event names for known app ids (only frontend-origin is strict); `apps/` directory names don't map 1:1 to catalog `appId`s (no top-level `apps/front-end`, and `apps/game/` is third-party demo assets with no catalog entry). This pass did not re-verify the audit-date counts (86/61/83/4 for app-shell-next, etc.) against the live catalog.

## How to use it
Reach for this before adding a new platform event, auditing event-governance strictness, or tracing an event from frontend emission to backend publish/Redpanda topic. Read the Watchpoints section first — it flags exactly which parts of the system (Kotlin catalog, backend-origin governance, app-id/appId naming) are known-drifted. Use the App Coverage Matrix and Generation/Guard Commands sections for targeted lookups rather than reading the whole doc.
