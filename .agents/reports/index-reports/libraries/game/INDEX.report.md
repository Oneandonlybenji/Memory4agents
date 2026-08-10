# Game Engine Index — Report

> Companion report for [`INDEX.md`](../../../../../libraries/game/INDEX.md).

## Purpose / what it catalogs
A jump table for the WA-AAS game engine, spanning four layers plus an asset pipeline: the
server-authoritative Kotlin backend (`services/game/game-service`), the dependency-free Canvas2D
client runtime (`@wa-aas/game-client-engine`), the shared TypeScript contracts
(`@wa-aas/game-contracts`), the Next.js studio app (`apps/game-app`), and the Blender-based asset
pipeline (`@wa-aas/game-asset-pipeline`). Each layer gets a file-by-file table of what lives where,
plus 🟢/🟡/🔴 status flags and a closing "Open work" list.

## Source of truth & refresh command
- **Refresh:** edit `libraries/game/INDEX.md`, then run `bun run index:refresh:coverage:check`
- **Check:** `bun run index:refresh:coverage:check`
- **Kind:** hand-curated (edited directly), with an automated coverage/link check as the guardrail
  rather than a generator — the file's prose and status flags are authored by hand; the check
  command only verifies the index stays structurally valid/covered, not that its content claims are
  still true.

## Coverage & known gaps
Covers all four layers with concrete paths and explicit status flags. Two 🔴 gaps are flagged
in-doc and consistent between the layer table and the "Open work" section: the client engine is
**built and tested but not yet mounted** into `apps/game-app` (needs a React `useEffect` mount +
verification of the asset-auth seam), and `game-app` is **hard-excluded from the root Turborepo
build** (`build-workspace.mjs`) pending a decision on whether it joins root `all`. No obvious gaps
observed beyond what the doc itself calls out — it reads as current and honest about its own state
(status flags rather than "everything is done").

## How to use it
Reach for this before touching any game-engine layer to find the owning file/package without
crawling the tree — the per-layer tables cite exact source paths. The "Layers at a glance" table
at the top is the fastest orientation; the "Open work" section at the bottom is the current
priority list (client-engine mount, build-exclusion decision). Cross-reference the linked launch
checklist (`.agents/Scrolls/checklists/game-spawn-launch-checklist.md`) for P0 blockers before
treating either 🔴 item as newly discovered.
