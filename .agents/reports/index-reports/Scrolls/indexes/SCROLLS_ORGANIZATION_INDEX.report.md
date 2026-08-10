# Scrolls Organization Index — Report

> Companion report for [`SCROLLS_ORGANIZATION_INDEX.md`](../../../../Scrolls/indexes/SCROLLS_ORGANIZATION_INDEX.md).

## Purpose / what it catalogs
A short prose record of the `.agents` Scrolls reorganization: current file counts (343 central Scrolls markdown files, 186 app-local), the primary routing rules for where a new doc should land (app-owned vs cross-repo architecture/strategies/checklists/reports/runbooks/research), the app-local folder contract (the 9 standard subfolders every app scrolls tree should have), what was reclassified in the last pass, and an explicit "do not reintroduce" list of anti-patterns.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** Hand-curated prose doc (counts and "what was reclassified" narrative are manually written), nominally covered by the generic `index:check`/`index:check:write` link-integrity pass rather than a dedicated content generator.

## Coverage & known gaps
The "Last organized: 2026-06-04" timestamp is over a month stale relative to the current date (2026-07-11); the file counts (343 central / 186 app-local) are a snapshot from that date and are not re-verified by `index:check` (which checks link integrity, not count accuracy). The routing rules and folder contract sections describe policy rather than a live count, so they drift less. No obvious broken links observed in this pass, but the numeric "Current Shape" section should be treated as directional, not current.

## How to use it
Read this when deciding where a new Scrolls doc belongs — it is the fastest place to confirm the routing rule (app-owned vs central) before creating a file, and to check the "Do Not Reintroduce" list to avoid recreating a path that was deliberately collapsed. Don't trust the counts at the top for a live number; re-derive with a directory count if precision matters.
