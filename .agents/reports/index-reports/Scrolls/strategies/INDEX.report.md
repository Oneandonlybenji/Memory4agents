# Strategy Docs — Master Index — Report

> Companion report for [`INDEX.md`](../../../../Scrolls/strategies/INDEX.md).

## Purpose / what it catalogs
A repo-wide, deduped index of every strategy document: everything inside dedicated `strategies/` scroll lanes plus every loose `*strategy*.md` file anywhere in the tree. Generated 2026-06-26, it reports "120 docs across 43 lanes/locations" and lists each lane as a linked heading with a per-lane doc table (title, dated `<sub>` tag, relative link).

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated, but by a different, narrower tool than the batch-listed refresh command — the file's own header says "re-run the generator (`scratchpad/gen-strategy-index.mjs`) to refresh," a scratch/local script, not `index:check:write`. The batch-assigned refresh/check commands maintain `.agents/INDEX.md` link-integrity generally; they are not confirmed to regenerate this specific file's content.

## Coverage & known gaps
Broad coverage across 43 lanes (app scrolls, `.agents/Scrolls/strategies`, `.agents/reports/*`, and even site-content playbook folders under `sites/leadcarvan` and duplicated `sites/sites/wa-aas`/`sites/wa-aas`). Self-documents its own exclusions (`node_modules`, `.next`, `test-results`, the generated PM scrolls-docs mirror). Known drift risk: it is a "static snapshot" per its own header — anything added/removed/moved since 2026-06-26 (over two weeks before today) won't be reflected, and the generator script lives in `scratchpad/` which is typically a non-durable/gitignored location, so its regenerability in a fresh checkout is uncertain.

## How to use it
Use as the entry point before writing a new strategy doc — check the relevant lane's table to see if one already exists (the repo's own workflow rule is to search checklist/strategy lanes before inventing a new plan). Grep the lane heading or file name rather than reading linearly; the "Lanes" summary table at the top gives doc counts per lane for a quick scan. If the doc count looks off from what you find via `rg -l strategy`, trust the filesystem and flag the drift rather than the index.
