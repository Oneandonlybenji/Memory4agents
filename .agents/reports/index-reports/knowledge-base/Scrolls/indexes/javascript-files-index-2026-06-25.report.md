# JavaScript Files Index - Historical Snapshot Report

> Companion report for
> [`javascript-files-index-2026-06-25.md`](../../../../../knowledge-base/Scrolls/indexes/javascript-files-index-2026-06-25.md).
> Status: retired from current-index use on 2026-07-24; retained as historical context.

## Purpose / what it catalogs
An annotated snapshot of 767 first-party `.js`/`.jsx`/`.mjs`/`.cjs` files as of
2026-06-25, grouped by top-level area and extension, with a one-line purpose
annotation per file.

## Source of truth & refresh command
- **Refresh:** none. No content generator exists; `bun run index:check:write` only
  catalogs the file in `.agents/INDEX.md`.
- **Check:** `bun run index:check` validates links, not inventory freshness.
- **Kind:** historical manual snapshot.

## Coverage & known gaps
The snapshot excludes dependency and build-output directories. A matching scoped
filesystem query found 850 files on 2026-07-24, 83 more than this snapshot, so its
paths and counts are intentionally not presented as current.

## How to use it
Use it only for June 2026 historical context or for recovering its human-written
purpose annotations. Use `rg --files` with the documented exclusions for a current
file list.
