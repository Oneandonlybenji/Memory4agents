# Currency & Commodities Desk
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../../README.md): repo overview and top-level workspace map.
- [README index](../../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `apps/sandbox/tools/currency-commodities-desk`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [manifest.json](manifest.json): manifest or structured metadata for this folder.
- [market-checklist.md](market-checklist.md): related documentation or notes for this folder.
- [notes.md](notes.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
`Currency & Commodities Desk` is a sandbox micro-app starter extracted from `/currency-commodities`.

## Why this should be a micro app

- The route is already a focused operator utility, not a full finance workspace.
- The main loop is tight: scan moves, convert exposure, and update a watchlist.
- It is a better fit for a dedicated desk than a hidden extra page in sandbox.

## Current source route

- Sandbox page: `/currency-commodities`
- Proposed micro-app route: `/tools/currency-commodities-desk`

## First pass

- Keep the conversion workflow obvious.
- Surface top movers across FX, crypto, and commodities in one pass.
- Preserve a lightweight watchlist before wiring real finance data.
