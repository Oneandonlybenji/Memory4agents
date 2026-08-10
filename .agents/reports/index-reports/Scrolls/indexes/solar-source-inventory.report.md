# Solar Source Inventory — Report

> Companion report for [`solar-source-inventory.md`](../../../../Scrolls/indexes/solar-source-inventory.md).

## Purpose / what it catalogs

A one-time provenance record (generated 2026-06-06 from a repo-wide search for `solar`/`Solar`/`SOLAR`/`yoursolarinfo`) documenting where solar-related content moved during a project reorg: the `libraries/artifacts/Niches/home-services/solar/` research pack copied into `projects/yoursolarinfo/research/home-services-solar/`, launch material relocated from `projects/leadcarvan/LAUNCH.md` into `projects/yoursolarinfo/LAUNCH.md`, and a README path fix. It also lists "source mentions kept in place" (template/CRM/library references to solar that are intentionally NOT project content) and generated-report mentions that were deliberately excluded from the move.

## Source of truth & refresh command

- **Refresh:** No automated generator — hand-maintained; edit the file directly.
- **Check:** `bun run index:check` (per batch assignment; validates link integrity, not the historical accuracy of the move record).
- **Kind:** point-in-time migration/provenance record, not a living index — it documents a single completed move dated 2026-06-06.

## Coverage & known gaps

The file's own paths (`projects/leadcarvan/`, `projects/yoursolarinfo/`, `projects/wa-aas/`) use a `projects/` prefix that does not match the current top-level layout seen elsewhere in this repo (`sites/leadcarvan`, and marketing sites generally live under `sites/`, per this session's git status and other indexes read in this same batch, e.g. the public-page-best-practices index which explicitly documents `projects/wa-aas` → `sites/wa-aas` path drift). This strongly suggests the `projects/*` paths in this file are now stale relative to the current tree structure and predate a `projects/` → `sites/` rename. This report flags that drift rather than fixing the source file (out of scope for a report-writing pass) — an owner should confirm whether `research/home-services-solar/` now lives under `sites/yoursolarinfo/research/` or elsewhere before trusting any path in this file.

## How to use it

Use this only as historical context for *why* solar research content exists where it does, not as a live path map — verify any path it names against the current filesystem before following it (e.g. `rg -l solar sites/ libraries/` if a path 404s). If actively working on solar/yoursolarinfo content, prefer the current `sites/yoursolarinfo/` README/LAUNCH docs over this file for up-to-date paths.
