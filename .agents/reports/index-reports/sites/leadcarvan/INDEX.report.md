# Lead Caravan Project Index — Report

> Companion report for [`INDEX.md`](../../../../../sites/leadcarvan/INDEX.md).

## Purpose / what it catalogs
The master index for the Lead Caravan Astro site (`sites/leadcarvan`, `leadcaravan.com`) — a table
of tracked in-repo indexes (`PAGES_INDEX.md`, `SECTION-INDEX.md`), reference docs (`README.md`,
`LAUNCH.md`, the Cloudflare Pages README), and gitignored design/component report-lane indexes
(header/footer indexes, header/footer strategy, design-upgrade index). It closes with an explicit
note reconciling different page counts across docs generated on different dates.

## Source of truth & refresh command
- **Refresh:** update `sites/leadcarvan/{INDEX.md,PAGES_INDEX.md,SECTION-INDEX.md}`, then run
  `bun run index:refresh:coverage:check`
- **Check:** `bun run index:refresh:coverage:check`
- **Kind:** hand-maintained (edit directly); the check command validates coverage/link-integrity
  after a manual edit rather than regenerating content.

## Coverage & known gaps
The doc is transparent about a known cross-doc drift: it explicitly calls out that the Design
Upgrade Index (41 routes, 2026-06-20), the header/footer docs (63 pages, 2026-06-23), and
PAGES_INDEX (~74 pages, 2026-06-26) were generated on different dates as the site grew, and names
PAGES_INDEX as the current source of truth. This index itself is dated 2026-06-26 — one page count
(74) matches PAGES_INDEX as of this pass (see that report), so no new drift was found beyond what's
already disclosed. The gitignored report-lane links (headers/footer/design-upgrade indexes) are
"regenerable, not committed by default," so they may not exist in a fresh checkout.

## How to use it
Use this as the entry point when working on the Lead Caravan site — it routes to the page index,
section index, and (if present) the design/component report lane rather than requiring a fresh
crawl of `src/pages`/`src/components`. Check the "Note on page counts" caveat before citing any
older doc's page count as current; trust `PAGES_INDEX.md` for the live route list. If site
structure changes, update the three tracked docs together (`INDEX.md`, `PAGES_INDEX.md`,
`SECTION-INDEX.md`) per the refresh instructions, then run the coverage check.
