# Sourced Asset Inventory — Your Solar Info — Report

> Companion report for [`SOURCED_ASSET_INVENTORY.md`](../../../../Scrolls/indexes/SOURCED_ASSET_INVENTORY.md).

## Purpose / what it catalogs
Earlier/plain-named sibling of `SOURCED_ASSET_INVENTORY-inbound-2026-06-25.md`. Tracks third-party or government-hosted assets downloaded into `assets/sourced/` and mapped into `siteConfig.assetSlots` for yoursolarinfo.com: usage-policy notes for DOE/CFPB public-domain content, an "Active Slot Mappings" table for the 4 government-sourced images, a "Candidate Asset Bank" of one downloaded-but-unmapped asset, and a list of source URLs. Dated "Updated: 2026-06-06" — before the 2026-06-23 Unsplash batch.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write` (generic; no dedicated generator for this content)
- **Check:** `bun run index:check`
- **Kind:** Hand-curated attribution ledger, superseded-looking — see gap below.

## Coverage & known gaps
Only covers the 4 original government/public-domain assets; does not include the 10 Unsplash assets added 2026-06-23 that appear in the sibling `SOURCED_ASSET_INVENTORY-inbound-2026-06-25.md`. This file is very likely stale/superseded by that later doc but neither file states a supersession relationship — that's a real drift risk: an agent grepping for "Sourced Asset Inventory" could land here and miss the Unsplash assets and their license terms, or duplicate work already done in the other file. Recommend the two files get an explicit cross-reference or consolidation the next time either is touched (out of scope for this pass — companion reports don't edit index files).

## How to use it
Use only for the historical government/public-domain asset set and their DOE/CFPB license basis; for the current, more complete picture (2026-06-23 Unsplash batch included) prefer `SOURCED_ASSET_INVENTORY-inbound-2026-06-25.md`. If asked to add a new sourced asset, check both files before assuming this one is current.
