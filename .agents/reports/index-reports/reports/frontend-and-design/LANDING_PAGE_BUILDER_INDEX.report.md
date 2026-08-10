# Landing Page Builder Index — Report

> Companion report for [`LANDING_PAGE_BUILDER_INDEX.md`](../../../frontend-and-design/LANDING_PAGE_BUILDER_INDEX.md).

## Purpose / what it catalogs
A navigational index + feature inventory for the Creative app's landing-page builder
(`apps/creative-app/src/app/features/landing-page-builder/`, 61 files). Covers the key-files table
(state, canvas, persistence, publish, export, templates), routes, architecture (panel layout, DnD,
BuilderContext), the 19 element/block types, a feature-status table (✅/⚠️), a "gaps vs
Framer/Webflow" list, and maturity caveats pulled from the app's own production checklist.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated navigational index ("Source of truth is the code; regenerate when the
  feature changes" — manual regeneration by re-reading the code, not a script). The batch
  refresh/check commands are the repo's generic index-integrity gate, not a builder-specific
  generator.

## Coverage & known gaps
Grounded against real files (paths cited per row) and cross-references the app's own
`LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md` for maturity caveats (broken local type-check,
source-string smoke tests, unproven Cloudflare staging) — an honest, self-critical status rather
than a polished claim. Dated 2026-06-11; the sibling `FRONTEND_UI_INDEX.md` (2026-06-10) independently
covers the same builder and states its element-type count as 20, one more than this file's 19 — a
small cross-doc count drift worth resolving by re-reading `components/builder/types.ts`'s
`ElementType` union, but not fixed here (out of scope for a report-only pass).

## How to use it
Reach for this before extending the builder (check the "Key files" table for where a concern
lives, and the "Gaps vs Framer/Webflow" list before proposing a new capability — it may already be
a known, prioritized gap). The "Feature inventory" table is the fastest way to check current
support (✅/⚠️) without reading code.
