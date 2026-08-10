# Lead Caravan Page Index — Report

> Companion report for [`PAGES_INDEX.md`](../../../../../sites/leadcarvan/PAGES_INDEX.md).

## Purpose / what it catalogs
Every route/page in the Lead Caravan Astro site (`sites/leadcarvan/src/pages/`), grouped by
function: core/marketing, conversion/funnel (quizzes, estimators), commerce/checkout, auth/account,
niches (dynamic `[slug]` routes driven by `src/data/niches.ts`), resources/community, legal, and
system/operational routes. States totals: 57 static page files + 3 dynamic routes, expanding to
~74 built HTML pages once the 11-niche dynamic routes are counted.

## Source of truth & refresh command
- **Refresh:** update `sites/leadcarvan/{INDEX.md,PAGES_INDEX.md,SECTION-INDEX.md}`, then run
  `bun run index:refresh:coverage:check`
- **Check:** `bun run index:refresh:coverage:check`
- **Kind:** hand-maintained (edit directly), verified after the fact by the coverage-check command
  rather than regenerated from a script.

## Coverage & known gaps
Comprehensive route-by-route table across every functional group, including a `/checkout_test`
entry explicitly annotated as a test page and two dynamic routes (`/site-preview/[shareToken]`)
called out as not statically enumerable. This is the doc that `sites/leadcarvan/INDEX.md` names as
the current source of truth for page counts (see that report's note on cross-doc drift), so no
inconsistency was found in this pass. Since it's hand-maintained, any new/removed `.astro` file
under `src/pages/` won't be reflected here until someone edits this file and reruns the coverage
check — there's no generator diffing this table against the live `src/pages/` tree.

## How to use it
Reach for this to find which source file backs a given route, or to get the current total page
count for the site (cite this doc, not the older header/footer/design-upgrade reports). Scan by
functional group heading rather than the whole table; the niches table doubles each niche's landing
page against its `/templates/<slug>` demo. After adding/removing a page under `src/pages/`, update
this table (and the sibling `INDEX.md`/`SECTION-INDEX.md`) per the refresh instructions so the
totals stay accurate.
