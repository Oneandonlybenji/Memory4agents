# Lead Caravan Product Gallery — Report / Index — Report

> Companion report for [`leadcaravan-product-gallery-index-2026-07-10.md`](../../../../../knowledge-base/Scrolls/indexes/leadcaravan-product-gallery-index-2026-07-10.md).

## Purpose / what it catalogs

A source-derived, single-page audit of the leadcarvan `/products` route (the "Product gallery"):
every one of its 14 offerings (4 products, 4 services, 6 lead magnets) with title/kind/price/link,
plus filtering behavior, SEO/JSON-LD, accessibility state, and a numbered findings list that feeds
a companion checklist. It is dated 2026-07-10 and explicitly self-corrects an earlier draft's two
false-positive findings (caught by a bad `rg` pipe), calling out "verify by reading, not filtered
grep" as a lesson.

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-authored, point-in-time audit report (not a continuously-regenerated index despite
  living under `indexes/`). The given refresh/check commands maintain the **master**
  `.agents/INDEX.md` link-integrity entry for this file; they do not re-derive its catalog contents.
  Re-deriving the catalog means re-reading `sites/leadcarvan/src/pages/products.astro` by hand.

## Coverage & known gaps

Strong: every fact is grounded in source (`rg`-confirmed), cross-checked against the Kotlin payment
catalog for price/tier-ID parity, and the doc is explicit about what it did *not* do (no live render
— origin known-flaky, sandbox can't reach host ports). Two prior false-positive findings are
documented and corrected in place rather than silently dropped, which is good practice.
Known/acknowledged gaps (from the doc's own "Findings" section, still open as of 2026-07-10): no
product imagery, weak in-body discoverability, undifferentiated service-card copy, and partial
tablist keyboard semantics / no shareable filter state. These are owner-gated or in-scope-fix items,
not doc drift.

## How to use it

Reach for this when touching `sites/leadcarvan/src/pages/products.astro` or the leadcarvan checkout
tier deep-links — it's the fastest way to see the full 14-item catalog and known issues without
re-reading the source file. Pair it with the linked strategy and checklist docs for the execution
plan; if the page changes, this snapshot goes stale and should be re-derived (new dated file), not
hand-edited.
