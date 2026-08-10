# Events Index 1 — Platform / eventing-layer events — Report

> Companion report for [`EVENTS_INDEX_1_PLATFORM.md`](../../../frontend-and-design/EVENTS_INDEX_1_PLATFORM.md).

## Purpose / what it catalogs
Part 1 of a 3-part events index, covering structured platform/observability events emitted via
`sendPlatformEvent(appId, eventName, metadata)` → `POST /backend/platform-events`. Lists the
backend source-of-truth catalog file, the cross-app (`"*"`-scoped) events, and a per-app table (12
apps) with each app's `platform-events.ts` file, app ID, approximate event count, and notable event
namespaces. Explicitly notes per-app lists are representative, not exhaustive, and points readers to
the cited contract file for the authoritative list. Companion parts: Analytics (`EVENTS_INDEX_2`)
and Calendar (`EVENTS_INDEX_3`).

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated summary index (dated 2026-06-26) over a real generated/authoritative source
  (`PlatformEventCatalog.kt` backend + per-app `platform-events.ts` frontend files) — the index
  itself is a readable digest, not the source of truth, and says so explicitly.

## Coverage & known gaps
Covers all 12 apps including the two zero/near-zero cases called out honestly: `game-app` has "No
platform-events layer implemented" and `front-end` has exactly 1 event (Kotlin-catalog-only, no TS
file). This is useful, non-fabricated gap reporting rather than an omission to flag. The doc
provides its own verification recipe (`rg "sendPlatformEvent\(" apps`) rather than claiming its
counts are exact — appropriately hedged given the "approx #" column. No further gaps observed in
this pass; the per-app counts were not independently re-verified against the cited files here.

## How to use it
Reach for this when you need to know which app owns a given event namespace, or before adding a new
platform event (to check the existing per-app convention). Because counts are approximate, run the
doc's own `rg "sendPlatformEvent\("` recipe if you need an exact, current count rather than trusting
the "Approx #" column. For analytics or calendar events, jump to Parts 2/3 rather than expecting
them here.
