# Sourced Asset Inventory — Your Solar Info (inbound 2026-06-25) — Report

> Companion report for [`SOURCED_ASSET_INVENTORY-inbound-2026-06-25.md`](../../../../Scrolls/indexes/SOURCED_ASSET_INVENTORY-inbound-2026-06-25.md).

## Purpose / what it catalogs
Attribution/license ledger for the real (non-placeholder) images wired into the yoursolarinfo.com site via `sourcedAssetOverrides` in `site-config.ts`/`.mjs`. Two provenance classes: government/public-domain assets (NREL/DOE/CFPB, original set) and a batch of 10 Unsplash photos added 2026-06-23 from a provided library. Each row records file path, which content slot(s) it fills, credit, license basis, and source URL.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write` (no dedicated asset-inventory generator exists; this is really `index:check`'s generic link check)
- **Check:** `bun run index:check`
- **Kind:** Hand-curated attribution ledger — this is a compliance/licensing record, not something a script can safely auto-generate (attribution requires human judgment about license terms).

## Coverage & known gaps
Covers exactly the assets under `public/assets/sourced/` that pass the `isRealAsset()` render gate in `src/lib/site.mjs` — the doc is explicit that anything else falls back to placeholders, so this list should be exhaustive for real images. This "inbound-2026-06-25" filename suggests it may be an intake/staging snapshot rather than the canonical current-state file — compare against the sibling `SOURCED_ASSET_INVENTORY.md` (also in this batch) which appears to be an earlier version covering only the 4 government assets, not the 10 Unsplash additions. If both files are meant to be live, there's a naming/consolidation gap: which one is authoritative is not stated in either file.

## How to use it
Consult before adding, removing, or re-licensing any real image on yoursolarinfo.com — every asset under `public/assets/sourced/` should have a row here with a checkable license basis. When wiring a new sourced asset, add it here in the same pass. If uncertain which of the two SOURCED_ASSET_INVENTORY files is current, diff their asset lists (this one is the more complete/recent based on date and asset count).
