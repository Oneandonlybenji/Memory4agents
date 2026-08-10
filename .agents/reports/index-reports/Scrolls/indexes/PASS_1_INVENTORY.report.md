# Creative App Pass 1 Inventory — Report

> Companion report for [`PASS_1_INVENTORY.md`](../../../../Scrolls/indexes/PASS_1_INVENTORY.md).

## Purpose / what it catalogs
A hand-curated ownership/migration inventory for `apps/creative-app`, taken at the start of the Creative sandbox-cleanup migration. It catalogs every route by current owner (native vs. sandbox-bridge), source file, data mode, and a keep/replace/delete decision; a data-ownership map distinguishing runtime-backed surfaces from direct-fixture pages and local-only mocks; the style/design-system files to keep vs. the temporary sandbox style dependency to retire; and a prioritized "Pass 2" migration order plus open product questions.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated planning snapshot ("Pass 1" of a multi-pass migration) — not generated. The assigned refresh/check commands only maintain `.agents` link integrity; there is no generator for the route/ownership tables themselves, so each migration pass should be re-authored or hand-edited as routes move.

## Coverage & known gaps
Covers native routes already wired, sandbox-bridged routes still pending migration, native-but-unwired page candidates, and the full data/style ownership split as of Pass 1. It is explicitly a snapshot ("at the start of the Creative migration cleanup") — this pass did not re-check `apps/creative-app/src/app/routes.tsx` against the table, so any routes migrated since Pass 1 (see the sibling `SANDBOX_DEPENDENCY_INVENTORY.md`, which lists an overlapping but not identical allowlist) may have already moved from "Replace" to "Keep" without this file being updated.

## How to use it
Reach for this before continuing the Creative sandbox-to-native migration — it is the route-by-route decision record and the recommended Pass 2 order. Read the Route Inventory and "Recommended Pass 2 Targets" sections directly rather than grepping; cross-check against `SANDBOX_DEPENDENCY_INVENTORY.md` (the current allowlist) to see which of this file's "Replace" rows have already been closed out.
