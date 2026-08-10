# Astro Files Index — Report

> Companion report for [`ASTRO_FILES_INDEX.md`](../../../frontend-and-design/ASTRO_FILES_INDEX.md).

## Purpose / what it catalogs
A generated catalog of every `.astro` file in the repo (420 files across 9 areas), classified by
role (page/layout/component) and grouped by area — the standalone marketing sites under `/sites`
(leadcarvan, bookwithbenji, oneandonlybenji, wa-aas, yourhvacinfo, yoursolarinfo, `_starter-template`)
plus their pre-move mirrors under `apps/customer-success-app/Active/*`. Serves anyone auditing site
page coverage, duplication between `sites/wa-aas` and `sites/sites/wa-aas`, or looking for a specific
site's page/layout/component file.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated — mechanically extracted file listing with role classification, not
  hand-authored prose. The batch's refresh/check commands are the generic index-integrity tooling;
  this file's content itself looks like output of a dedicated crawl script (unnamed in the doc).

## Coverage & known gaps
Lists all 420 tracked `.astro` files with role and per-area counts. Two things worth flagging as
observed, not invented: (1) `apps/customer-success-app` still carries 148 `.astro` files under
`Active/*` — per this session's memory notes the "Active folder moved to /sites" already, so this
count may reflect files that should have been removed/deduped post-move, or a legitimate remaining
mirror; the index doesn't say which. (2) There's a `sites/sites/wa-aas` area (47 files) alongside
`sites/wa-aas` (113 files) with overlapping filenames — looks like a nested-duplicate directory
rather than two intentionally distinct sites, but this pass did not confirm on the filesystem whether
`sites/sites/` is a real stray directory or an index-generation artifact.

## How to use it
Use the top summary table to see area counts before drilling in; grep for a site name or filename
rather than reading the full per-area listing (it's long). If you're auditing `/sites` for stray
directories or duplication (the `sites/sites/wa-aas` pattern above), verify directly with `ls
sites/` rather than trusting this snapshot, since it's a generated point-in-time capture.
