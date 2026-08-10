# Lead Caravan Section Type Index — Report

> Companion report for [`SECTION-INDEX.md`](../../../../../sites/leadcarvan/SECTION-INDEX.md).

## Purpose / what it catalogs
Every section "type" used to build Lead Caravan pages, scanned from `src/pages`, `src/components`,
and `src/layouts`. Since the site has no page-builder/section data model, a "type" is defined as a
band class (outer `<section>` container, e.g. `hero-band`, `content-band` + modifiers like
`split-band`/`checkout-band`) plus the inner content-block pattern it wraps (e.g. `service-grid`,
`plan-list`, `copy-stack`). Also documents interactive module-mount sections (quiz, estimate,
booking, login/recover, checkout) and the standardized `PublicRoutePage` single-section template
used by 22 utility/legal/marketing pages.

## Source of truth & refresh command
- **Refresh:** update `sites/leadcarvan/{INDEX.md,PAGES_INDEX.md,SECTION-INDEX.md}`, then run
  `bun run index:refresh:coverage:check`
- **Check:** `bun run index:refresh:coverage:check`
- **Kind:** hand-maintained (edit directly), with the coverage-check command as a post-edit
  validation gate rather than a content generator.

## Coverage & known gaps
Thorough three-tier breakdown (bands → inner content blocks → interactive module mounts) plus a
"quick reference" vocabulary summary at the end, and explicit per-pattern usage counts (e.g.
`content-band` "29 instances," `copy-stack` "11 instances," `PublicRoutePage` "22" pages) that read
as counted rather than estimated. No obvious gaps observed in this pass — the doc is internally
consistent and cross-references the header/footer variant system it depends on (`headerVariant`,
`footerVariant`). As with the sibling page index, it's hand-maintained: a newly added band class or
content-block pattern won't appear here until someone edits the file and reruns the coverage check.

## How to use it
Reach for this before adding a new page or section to the Lead Caravan site, to reuse an existing
band/content-block vocabulary instead of inventing new CSS class conventions. Check whether a new
page fits the standardized `PublicRoutePage` template (§4) before hand-rolling a one-off section —
it already covers most utility/legal/lightweight-marketing cases. Use the "Quick reference" section
at the bottom as a class-name cheat sheet rather than re-reading the full band/block breakdown.
