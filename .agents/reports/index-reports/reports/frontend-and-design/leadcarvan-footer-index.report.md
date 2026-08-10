# Lead Caravan — Footer Index — Report

> Companion report for [`leadcarvan-footer-index.md`](../../../frontend-and-design/leadcarvan-footer-index.md).

## Purpose / what it catalogs
A hand-curated map of every footer on the Lead Caravan marketing site (`sites/leadcarvan/src`): the single `SiteFooter.astro` component and its four journey-keyed variants (`full`/`payment`/`minimal`/`next-step`), the two wrapper components (`PublicRoutePage.astro`, `CheckoutShell.astro`) that forward a variant, a full page→variant mapping for all 63 `.astro` pages with counts that sum to 63, and a separate catalog of the six unrelated per-niche template footers (demo kits, not live chrome). Dated 2026-06-26.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write` (per batch assignment — note: this command is the repo's generic index-integrity refresher; the file itself carries no in-file regenerate recipe, unlike its header-index sibling)
- **Check:** `bun run index:check`
- **Kind:** hand-curated snapshot — dated, sourced to specific files, with an explicit "every one of the 63 pages is accounted for" claim, but no embedded grep-based regeneration recipe (contrast with `leadcarvan-headers-index.md`, which does have one).

## Coverage & known gaps
Coverage looks complete and self-checked: the page tally (`full 30 · minimal 20 · payment 9 · next-step 4 = 63 pages ✓`) is stated and matches. The doc proactively flags its own drift: `SiteFooter.astro:3` references a `leadcarvan-header-footer-strategy.md` file that the doc says does not exist. That drift is noted in-file, not fixed here (out of scope for this pass — would require editing the Astro component, not this index). Since this index has no embedded refresh command, it will silently go stale if pages are added/moved without a human re-running the same grep-based audit as the header index.

## How to use it
Reach for this before changing `SiteFooter.astro`, adding a new Lead Caravan page, or auditing which footer variant a page should use. Read the page→variant map section directly (it's short and table-driven) rather than grepping; for verifying current accuracy against the live tree, borrow the header index's grep recipe (`grep -rn "<SiteFooter"` / wrapper searches) since this doc doesn't repeat its own.
