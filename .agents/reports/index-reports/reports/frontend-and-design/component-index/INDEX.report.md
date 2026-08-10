# Repo Component Index — Report

> Companion report for [`INDEX.md`](../../../../frontend-and-design/component-index/INDEX.md).

## Purpose / what it catalogs
An exhaustive, described catalog of every `.tsx`/`.astro` component in the repo (5,010 source files → 4,702 cataloged entries), grouped by area (each app, `design_system/mirrored-components`, `sites/*`, `tool/*` prototypes, `server-launcher`, `libraries`, `services`). The top-level `INDEX.md` is a summary table linking out to one `by-area/*.md` doc per area; raw per-agent output lives under `sections/`. Built by a 143-agent fan-out workflow to give a complete, human-readable map of component inventory across the whole monorepo.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated — the file itself documents its own regeneration path (re-run the `component-index` workflow at `scratchpad/component-index.workflow.js`, then `scratchpad/assemble.py` to restitch `by-area/` + this index), which is distinct from the batch-supplied `index:check`/`index:check:write` commands. Both may be relevant: the workflow/assemble script produces the content; `index:check(:write)` is presumably the repo-wide link-integrity pass that also covers this index.

## Coverage & known gaps
Coverage is explicitly total for `.tsx`/`.astro` files ("All 5,010 ... files were read"), with two documented, bounded exclusions: ~109 shadcn barrel-shim files (grouped into single lines per folder) and 2 `*.test.tsx` files. Known duplication is flagged inline rather than hidden: `design_system/mirrored-components/**` (mirrors of `apps/**`) and `sites/_starter-template/**` (~15 niches × 2 template systems) are tagged `(mirror/variant copy)`. This index lives under the gitignored `**/reports/` lane per its own note — it's local/regenerable, not tracked unless force-added. No obvious gaps observed beyond what the file itself discloses.

## How to use it
Start here when you need to know how many components an area owns, or to jump to a per-area breakdown — read the summary table, then open the specific `by-area/<area>.md` link rather than crawling directories. For a single component lookup, grep `by-area/` or `sections/` for the filename rather than reading the whole index tree.
