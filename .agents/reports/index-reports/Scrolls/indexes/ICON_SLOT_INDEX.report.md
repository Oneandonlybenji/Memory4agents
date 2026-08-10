# Icon Slot Index (Your Solar Info) — Report

> Companion report for [`ICON_SLOT_INDEX.md`](../../../../Scrolls/indexes/ICON_SLOT_INDEX.md).

## Purpose / what it catalogs
A generated audit table for the `sites/yoursolarinfo` static site mapping every SVG "visual slot" (hero, diagram, side-panel visual, table support, video poster, etc.) to a semantic icon family (solar, financing, roof-utility, partner, warning, state-map, etc.), a human label, and a variant (primary/fallback/legacy alias/video poster). It lists roughly 130 slot → file → icon-family rows spanning articles, debt/complaint pages, home, hub, partner, and five-plus state pages. It serves whoever is auditing or replacing generic placeholder icons/diagrams across the site with on-brand assets.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated-mirror — the file's own header says it was "Generated on 2026-06-06 by `projects/yoursolarinfo/build-site.mjs`"; the batch-assigned refresh/check commands are the repo's generic `.agents` index-integrity pass (link checking), not the site's own generator. The real content generator is `projects/yoursolarinfo/build-site.mjs`.

## Coverage & known gaps
Covers all diagram/video-poster slots that existed at generation time (2026-06-06) for articles, debt/complaint pages, home, hub, legal, partner, and the state pages for AZ/CA/FL/MA/NV/NJ/NY/TX. It does not indicate whether the underlying SVGs still exist on disk or whether new slots have been added to the site since 2026-06-06 — this pass did not cross-check `sites/yoursolarinfo/assets/diagrams` against the table, so drift between the table and the live asset tree is possible but unverified.

## How to use it
Reach for this when replacing placeholder icons on `yoursolarinfo` or auditing icon-family consistency across the site. Grep by icon family (e.g. `financing`, `roof-utility`, `state-map`) to find every slot using it, or by page namespace (`article.`, `state.`, `partner.`) to scope a single page's visuals. Cross-check against `sites/yoursolarinfo/assets/diagrams` before trusting a row as current, and re-run `projects/yoursolarinfo/build-site.mjs` if the site's slot set has changed.
