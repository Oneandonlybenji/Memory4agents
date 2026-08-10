# CSS & HTML File Index — Report

> Companion report for [`CSS_HTML_FILE_INDEX.md`](../../../frontend-and-design/CSS_HTML_FILE_INDEX.md).

## Purpose / what it catalogs
A generated catalog of all 986 tracked `.css` files (116,703 lines) and 73 `.html` files (40,304
lines), classified by role (theme/skin, design tokens, global/app base, CSS module, motion, entry
barrel, Tailwind layer, fonts, etc.), with per-file line counts, a top-25-largest-files table, a
SHA-1 exact-duplicate analysis (80 groups / 673 files / 593 redundant copies / ~57,971 wasted lines),
and a full per-module breakdown. Serves anyone auditing style debt, dedup candidates, or looking for
where a given stylesheet role concentrates.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated — mechanical crawl + SHA-1 content hashing over the whole repo (excludes
  node_modules/.next/dist/build), explicitly self-documented as "Regenerate after adding/moving
  stylesheets or HTML." This is the largest file in the batch (1405 lines per the read-tool
  truncation notice) — it is itself an exhaustive per-module CSS listing, not a summary.

## Coverage & known gaps
Exhaustive over tracked CSS/HTML at generation time. The duplicate-file analysis is its most
actionable finding: the top duplicate groups are almost entirely the `/sites` template vendored
design-token/theme CSS (e.g. the same `colors.css`/`theme.css`/`tokens.css` repeated across every
`Template - *` directory under both `sites/wa-aas` and its `apps/customer-success-app/Active/wa-aas`
mirror) — consistent with the vendored-tokens model documented in the `sites-design-system` skill,
so this is expected duplication from the vendoring pattern, not necessarily waste to eliminate
carelessly. This pass only read the first ~120 of 1405 lines (truncated) — the full per-module
breakdown further down was not read in this session; treat any claim about module-by-module detail
beyond the summary/duplicate tables as unverified in this pass.

## How to use it
Use the top summary counts and the "25 largest files" / "Exact-duplicate files" tables for a quick
audit — those are near the top and don't require reading the full per-module breakdown. For a
specific module's CSS inventory, grep the file for the module heading (`## module-name`) rather than
reading linearly; the file is long (1405 lines) and mostly repetitive per-directory listings.
