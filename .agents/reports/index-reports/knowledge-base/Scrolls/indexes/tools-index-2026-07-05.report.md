# Tools Index — Report

> Companion report for [`tools-index-2026-07-05.md`](../../../../../knowledge-base/Scrolls/indexes/tools-index-2026-07-05.md).

## Purpose / what it catalogs

A dated snapshot reconciling the two "tools" sources of truth: the launchpad Tools-page catalog
(`apps/app-shell-app/src/app/components/tools/tool-catalog.ts`, 13 categories, each tool tagged
`workspace` vs `sandbox` surface kind) against the root `tool/` provenance lane (per-tool doc
folders, integration spec bundles, gitignored prototype archives). It ends with a "Cross-reference
gaps" section calling out which catalog entries intentionally have no `tool/` folder and vice versa.

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-authored, dated snapshot (filename carries `2026-07-05`, and the doc says
  "Generated 2026-07-05 from the two tool sources of truth" — read as "compiled," not scripted; no
  generator script is named). The given refresh/check commands maintain the **master**
  `.agents/INDEX.md` link-integrity entry for this file, not its table contents.

## Coverage & known gaps

The doc is explicit about its own freshness boundary — entries marked *(new 2026-07-05)* were added
for that date's Round 5 of the linked launchpad-integration checklist. Being a dated snapshot, it
will drift as `tool-catalog.ts` and the `tool/` folder gain/lose entries after 2026-07-05; nothing in
this pass re-verified the catalog file or `tool/` folder against the doc's tables, so any drift since
that date would not be caught here. The doc's own "Cross-reference gaps" section already documents
known asymmetries (folder-level docs backing multiple catalog entries, nav-only entries with no
`tool/` folder, two micro-apps that live outside `tool/` entirely) rather than treating them as bugs.

## How to use it

Use this when deciding whether a Tools-page entry has (or should have) a `tool/` doc folder, or when
auditing sandbox-vs-workspace surface classification across the 13 categories. If the catalog or
`tool/` folder has changed materially since 2026-07-05, treat this file as stale and re-derive a new
dated snapshot rather than hand-patching this one.
