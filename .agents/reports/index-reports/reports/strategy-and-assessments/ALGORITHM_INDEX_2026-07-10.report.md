# Algorithm Index — WA-AAS Monorepo — Report

> Companion report for [`ALGORITHM_INDEX_2026-07-10.md`](../../../strategy-and-assessments/ALGORITHM_INDEX_2026-07-10.md).

## Purpose / what it catalogs
A flat, cross-layer lookup of every non-trivial algorithm found in the repo (generated 2026-07-10), grouped by category (finance/pricing, scheduling/time, matching/ranking/scoring, search/filter, sort, and more beyond the read excerpt) rather than by owning module — the point is to let someone scan for "all pricing logic" or "all ranking logic" across services/apps/libraries/tools/sites/sql in one place. Each row gives the algorithm name, exact file:line location, and its layer (svc/app/lib/tool/site/sql). It explicitly declares itself the source of truth feeding a downstream deep-hardening report.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write` (per batch assignment; the file's own instructions instead point to `bun scripts/tools/algorithm-report.mjs` to regenerate the *companion* `ALGORITHM_DEEP_REPORT_BY_CATEGORY.md` from this index — this index itself is described as edited directly: "Add/edit a row here, then re-run")
- **Check:** `bun run index:check`
- **Kind:** hybrid — a hand-edited source table (rows are added/edited manually per its own instructions) that in turn drives a generated downstream report; not itself produced by a scan-and-rewrite generator the way most other indexes in this batch are.

## Coverage & known gaps
Per the repo memory note on this exact index, it's paired with `algorithm-report.mjs --check` mode and has a known technical gotcha (the `scripts/` symlink breaks `import.meta.url` root resolution, so the generator anchors to cwd instead) — that's an implementation detail of the generator, not a content gap in this index. Content-wise the categories read as genuinely cross-cutting (finance logic sits next to CRM ranking sits next to a game leaderboard), which is the intended value; no obvious omissions observed in the excerpt read, though as a hand-edited table it depends on someone remembering to add a row whenever new algorithmic code lands — there's no automated diff against the codebase confirming completeness.

## How to use it
Reach for this when doing algorithm-level review/hardening work, or when asked "where else in the repo do we do X-style scoring/ranking/pricing logic." Since rows are grouped by category, scan the category heading you care about rather than grepping the whole file; if you're adding new algorithmic code, add a row here per the file's own instruction, then re-run `algorithm-report.mjs` to keep the downstream deep-hardening checklist in sync.
