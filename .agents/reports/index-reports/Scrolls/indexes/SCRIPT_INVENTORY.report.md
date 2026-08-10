# Platform Ops Script Inventory (Placeholder) — Report

> Companion report for [`SCRIPT_INVENTORY.md`](../../../../Scrolls/indexes/SCRIPT_INVENTORY.md).

## Purpose / what it catalogs
This file is a stub. Its entire content is a title ("Platform Ops Script Inventory Placeholder") and a single pointer: "Canonical script surface documentation for platform ops now lives in: `services/App-Shell/platform-ops/scripts`." It catalogs nothing itself — it is a redirect left behind after the real script inventory moved.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated redirect stub. The batch-assigned refresh/check commands maintain `.agents` link integrity generally, but this file has no content of its own to regenerate — it's a pointer, not an index.

## Coverage & known gaps
Coverage: none — by design, this is a forwarding stub, not an inventory. The pointed-at location, `services/App-Shell/platform-ops/scripts`, was not verified to exist in this pass; if that path has since moved or been renamed, this stub would be silently stale with no mechanism to catch it (link-integrity checks over `.agents/**` markdown links would not necessarily cover a bare-text path reference like this one, since it isn't written as a markdown link).

## How to use it
If you land here looking for the platform-ops script inventory, follow the pointer to `services/App-Shell/platform-ops/scripts` directly rather than expecting content in this file. If that path is confirmed gone or renamed, this stub should be updated or the batch's `path`/`report` pairing reconsidered — flagging that check to the conductor is more useful than treating this file as a live index.
