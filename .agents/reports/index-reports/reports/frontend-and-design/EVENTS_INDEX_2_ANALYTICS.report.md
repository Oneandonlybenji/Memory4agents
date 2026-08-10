# Events Index 2 — Analytics — Report

> Companion report for [`EVENTS_INDEX_2_ANALYTICS.md`](../../../frontend-and-design/EVENTS_INDEX_2_ANALYTICS.md).

## Purpose / what it catalogs
Part 2 of a 3-part "events" series. This table maps every app that ships a marketing/product
analytics-pixel layer (app-shell, tech, product, creative, customer-success, crm) to its tracking
file(s), the destination providers (GA4, Meta, PostHog, TikTok, GTM, etc.), and the concrete
event names each fires. It explicitly notes which apps have no dedicated pixel layer and instead
inherit app-shell's tracking.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated content with a generic regenerate/verify grep hint (`rg "EVENT_MAPPINGS|posthog\.capture|fbq\(|gtag\(|ttq\.|PixelTracker" apps`) rather than a scripted generator — the batch's `refresh`/`check` commands are the repo's generic index-integrity gate (link-checking), not a content regenerator for this specific file.

## Coverage & known gaps
Covers 6 apps with real pixel/analytics code and explicitly calls out the rest as inheriting
app-shell tracking — that's an honest, grounded scope statement, not a gap. Dated 2026-06-26; no
visible staleness markers were found in this pass (event names read as real code references, not
placeholders). Since this is hand-maintained prose against fast-moving app code, drift risk is
real but not currently observable without re-running the suggested `rg` command against current
sources.

## How to use it
Reach for this when you need to know which app fires which analytics event, or before adding a new
pixel/tracking event (check whether an equivalent already exists here first). Read the whole table
— it's short (one table, ~6 rows) — rather than grepping. To verify freshness, run the embedded
`rg` command and diff against the table's claims.
