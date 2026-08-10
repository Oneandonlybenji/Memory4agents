# Tools Index — Report

> Companion report for [`TOOLS_INDEX.md`](../../../../Scrolls/indexes/TOOLS_INDEX.md).

## Purpose / what it catalogs
A discoverability catalog of every kind of "tool" in the repo, in four categories: Dev/ops CLI tools (420, grouped by directory with a per-tool table of run-via alias + header-comment description), AI/agent function tools (20), user-facing tool apps (3), and Bun run scripts (1683). The dev/ops section is large — dozens of subsections, one per script directory (`apps/app-shell-app/platform-ops/scripts/quality/` alone lists 89 tools). Each row is `Tool | Run via | What it does`, with many rows showing `_(executable; no header comment)_` where the source file has no descriptive comment for the generator to pull.

## Source of truth & refresh command
- **Refresh:** `bun run index:refresh -- --only tools-index` (per this batch's assignment; the doc's own header names `node scripts/tools/tools-index.mjs` as the underlying generator — do not hand-edit)
- **Check:** `bun run index:refresh:check -- --only tools-index`
- **Kind:** Generated — explicit "do not hand-edit; re-run to refresh" instruction in the doc header.

## Coverage & known gaps
Very large surface (420 dev/ops tools alone) scanned directly from the filesystem, so it should track the real script tree well as long as the generator is re-run after script additions/removals/renames. The doc itself flags its main limitation: many tools show `_(executable; no header comment)_` in the "What it does" column — the generator can only surface a description if the script source carries one, so a large fraction of entries are undocumented by design, not by indexing failure. The doc also names a companion, `REPORT_DOC_INDEX.md`... actually its companion is `REPORT_SCRIPT_INDEX.md` (`../../reports/platform-and-devops/REPO_SCRIPT_INDEX.md`) for the risk/run-class lens — this index is catalog-only ("what exists / where"), not a risk assessment.

## How to use it
Grep by directory or tool name rather than reading the whole ~1145-line file — the structure is one `###` heading per scripts directory. Use it to find whether a tool/script already exists before writing a new one, and to find its `Run via` alias. For risk/run-class classification (safe vs destructive, local-only vs CI), follow the doc's own pointer to `REPO_SCRIPT_INDEX.md` instead. If a tool is missing a "What it does" description, that's a source-file gap (add a header comment), not an indexing bug — re-run the generator after fixing the source.
