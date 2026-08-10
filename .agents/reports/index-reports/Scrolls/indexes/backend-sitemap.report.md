# Backend Endpoint Inventory — Report

> Companion report for [`backend-sitemap.md`](../../../../Scrolls/indexes/backend-sitemap.md).

## Purpose / what it catalogs

A full inventory of implemented `/backend/*` Micronaut controller routes (446 routes as of generation), scanned from controller annotations. For each route it records the HTTP method, path, an inferred auth classification (`session-required`, `public-or-provider-token`, `provider-token-or-signed-token`, `unclassified-review-required`), any permission-check method calls found near the handler, referenced permission string literals, and the exact source file:line. It serves anyone auditing backend surface area, route auth posture, or looking up which controller owns a given `/backend/*` path.

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated — produced by `bun run quality:endpoints --write` from live controller annotations (per the file's own header), and re-verified/re-written by the `index:check:write` pipeline in this batch.

## Coverage & known gaps

The file states its own scope limits explicitly: it records lightweight auth/permission evidence found near handlers but "does not prove row-level data isolation, branch protection, or live authorization behavior." A large share of routes show "none detected" for permission evidence — that reflects the static-scan method, not necessarily missing authorization (some auth may live in shared filters/interceptors the scanner doesn't trace). 7 routes are flagged `unclassified-review-required` and warrant a manual look (e.g. Airtable sync/import-cache, Google Calendar OAuth callback, platform-events health/recent/strategy). No obvious staleness signal beyond the generation date implied by the summary; trust the counts in the file's own `## Summary` block over any cached memory of route counts.

## How to use it

Reach for this index when you need to answer "what auth does route X have" or "which controller/file implements `/backend/...`" — grep the table by path or controller class name rather than reading the whole 446-row table. Cross-check the `unclassified-review-required` and "none detected" permission rows before assuming a route is protected; treat this as a starting point for a security review, not proof of enforcement.
