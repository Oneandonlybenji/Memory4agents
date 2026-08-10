# Lead Caravan — Header Index — Report

> Companion report for [`leadcarvan-headers-index.md`](../../../frontend-and-design/leadcarvan-headers-index.md).

## 2026-07-26 Triage Update

This companion report now tracks `leadcarvan-headers-index.md` as a historical
2026-06-26 page-inventory artifact plus current header-contract context. The
old 63-page total is not current. The active source-owned contract is
`sites/leadcarvan/src/components/SiteHeader.astro`,
`sites/leadcarvan/src/lib/chrome.ts`,
`sites/leadcarvan/src/lib/chrome.test.ts`,
`sites/leadcarvan/src/components/PublicRoutePage.astro`,
`sites/leadcarvan/src/components/CheckoutShell.astro`, and the generated
`sites/leadcarvan/src/data/sitemap-page-index.generated.ts` sitemap index.

Current source proof collected on 2026-07-26:

- `bun -e "import { sitemapPageIndex } from './sites/leadcarvan/src/data/sitemap-page-index.generated.ts'; console.log(Object.keys(sitemapPageIndex).length);"` reported `137`.
- `bun test sites/leadcarvan/src/lib/chrome.test.ts` passed with 108 tests and
  199 assertions, including the guard that every `sites/leadcarvan/src/pages`
  Astro page resolves chrome from a bucket instead of rendering a bare
  `SiteHeader`.

Use this report for report-index lineage, maintenance command provenance, and
the historical reason the header inventory exists. Use the source-owned contract
and generated sitemap count above for current coverage decisions.

## Purpose / what it catalogs
A hand-curated historical map of Lead Caravan site headers: one
`SiteHeader.astro` component with 3 variants (`full`/`focused`/`minimal`), how
the 2026-06-26 page set reached it (direct render, via `PublicRoutePage`, or via
`CheckoutShell`), variant-specific props (`cta`, `login`, `secondary`), and the
separate set of per-niche template headers (`Header.tsx`/`Navbar.tsx`) that are
not part of the live site. The old dated counts sum to 63 (30 full / 22 focused
/ 11 minimal), but that number is now a historical snapshot, not current site
coverage.

## Source of truth & refresh command
- **Report-index refresh:** `bun run index:check:write` (per batch assignment).
- **Report-index check:** `bun run index:check`.
- **Header contract check:** `bun test sites/leadcarvan/src/lib/chrome.test.ts`.
- **Current page-count source:** count
  `sites/leadcarvan/src/data/sitemap-page-index.generated.ts`.
- **Kind:** hand-curated historical snapshot with a current source/test contract.
  The companion header index still documents the original grep recipe for direct
  `<SiteHeader>` uses, `PublicRoutePage` / `CheckoutShell` wrapper usage,
  `headerVariant` / `headerCta` overrides, and the old coverage check. Treat that
  recipe as historical unless a full source-backed regeneration replaces the
  63-page section.

## Coverage & known gaps
The old coverage claim is explicit and total for the 2026-06-26 snapshot:
"every page renders exactly one header," with counts summing to 63, and the doc
correctly warns that naive `grep "<SiteHeader"` misses wrapper-mediated pages.
That claim is no longer current coverage. Current generated sitemap evidence
shows 137 page entries, and current page/header coverage is guarded by
`sites/leadcarvan/src/lib/chrome.test.ts`.

The report still cross-references `leadcarvan-header-footer-strategy.md`, which
exists at `.agents/reports/frontend-and-design/leadcarvan-header-footer-strategy.md`.
The remaining gap is freshness: the historical 63-page mapping should not be
used as an exhaustive present-day page inventory until regenerated from the
current source tree.

## How to use it
Reach for this before touching `SiteHeader.astro`, adding a Lead Caravan page,
or changing `NAV_LINKS` / nav copy, but treat it as lineage and maintenance
context. For current behavior, inspect `sites/leadcarvan/src/lib/chrome.ts`,
run `bun test sites/leadcarvan/src/lib/chrome.test.ts`, and recount
`sites/leadcarvan/src/data/sitemap-page-index.generated.ts`.
