# Page Asset Index — sites / apps / tool — Report

> Companion report for [`PAGE_ASSET_INDEX_2026-07-11.md`](../../../frontend-and-design/PAGE_ASSET_INDEX_2026-07-11.md).

## Purpose / what it catalogs
A cross-reference of static/media assets (image/video/font/icon/lottie) across `sites/**`,
`apps/**`, and `tool/**`, mapped to the page/layout/component/CSS files that reference them by
literal basename match. Summarizes 12 surfaces (618 pages scanned, 220 intentional assets, 233
vendored/prototype "bundle dump" assets collapsed to counts) then lists each surface's assets with
a referenced/"no literal ref" column, explicitly caveating that "no literal ref" is a lead to
investigate, not a delete-list.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated — the file itself is dated in its own name and ends with a full regenerate
  recipe (a `grep` reference-extraction pass piped into two Python scripts,
  `scan_assets.py` / `gen_report.py`, under `.agents/reports/frontend-and-design/scripts-and-tools/`).
  The batch's `index:check:write`/`index:check` commands are the generic repo-wide index-integrity
  gate, distinct from this file's own dedicated regenerate script.

## Coverage & known gaps
The doc is unusually rigorous about its own limitations: it states exactly which file extensions
were scanned, which directories were excluded, and that the matcher only catches literal
basename references (missing template-string/`import.meta.glob`/config-driven paths). It also
self-corrects a likely misreading risk in `sites/yoursolarinfo` by explaining that most of its 126
"no literal ref" diagrams are *intentionally* skipped placeholder art per `isRealAsset()`, not dead
assets — a good example of grounding claims against actual site logic rather than raw grep output.
No unflagged gaps observed in this pass.

## How to use it
Reach for this before deleting an asset (to check real reference count first) or before adding new
site/app art (to see the existing per-surface asset inventory and avoid duplicating a "sourced"
image). Use the Summary table to pick a surface, then jump to that `###` section; for `sites/yoursolarinfo`
specifically, read the caveat paragraph before treating "no literal ref" rows as dead code.
