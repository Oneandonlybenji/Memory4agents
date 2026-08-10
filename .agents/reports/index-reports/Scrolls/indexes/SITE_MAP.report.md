# Site Map (Your Solar Info Sitemap) — Report

> Companion report for [`SITE_MAP.md`](../../../../Scrolls/indexes/SITE_MAP.md).

## Purpose / what it catalogs
Despite the generic filename, this file is specifically the sitemap for the `yoursolarinfo.com` standalone site: sitemap-authoring rules, the primary navigation table, and per-cluster URL tables (Consumer Solar, State Solar, Solar Debt Relief, Partner, Trust/Legal), plus an XML sitemap inventory (page/URL counts, source script, verification command) and a forward-looking expansion plan for new pages.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** Hand-curated content (page tables, URL lists, expansion rules) with generic link-integrity checking via `index:check`; the actual sitemap generation for the site itself is a separate build script (`projects/yoursolarinfo/build-site.mjs`, noted inline).

## Coverage & known gaps
Covers all listed page clusters with URL + intent columns and states a concrete page/URL count (35/35, "Updated: 2026-06-06"). The doc itself names its own verification path (`node projects/yoursolarinfo/check-static-site.mjs`) rather than relying on the generic `index:check`, so this batch's `check`/`refresh` commands only validate that links inside the doc resolve, not that the 35-page count still matches the live site. Filename ("SITE_MAP.md") is generic/repo-root-scoped but content is single-site-scoped — worth flagging if other sites' sitemaps are expected to live at parallel paths and don't.

## How to use it
Reach for this when adding, renaming, or auditing a yoursolarinfo.com page, or when checking whether a new page belongs in an existing content cluster vs needs a new one. Cross-check the "Current generated HTML page count" line against the live build before trusting it; it's a point-in-time snapshot, not live-generated.
