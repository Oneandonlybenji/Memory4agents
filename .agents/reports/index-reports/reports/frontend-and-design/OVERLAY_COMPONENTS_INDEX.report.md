# WA-AAS Modals, Panels & Pop-ups Index — Report

> Companion report for [`OVERLAY_COMPONENTS_INDEX.md`](../../../frontend-and-design/OVERLAY_COMPONENTS_INDEX.md).

## Purpose / what it catalogs
A dedup'd inventory of every overlay-class UI component repo-wide: modals, dialogs, sheets,
drawers, panels, popovers, tooltips, toasts, menus, and command palettes. Organized by canonical
source (`@wa-aas/ui`, `@wa-aas/app-shell`, `@wa-aas/workspace-ui`, `@wa-aas/public-ui`) then by
per-app instances (12 apps, chat-app most overlay-dense), then a "Vendored/mirrored" section
listing physical copies flagged as maintenance hazards, closing with cross-cutting observations
(duplicated toast pattern per app, custom non-Radix overlays re-implementing what `@wa-aas/ui`
already provides, "Panel" being an overloaded term).

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated, from a stated "read-only sweep of `libraries/`, `apps/**`, and
  `design_system/`. No files were modified." No file-specific regenerate script; the batch
  commands are the repo's generic index-integrity/link-check gate.

## Coverage & known gaps
Explicit dedup policy stated up front (canonical source listed once; vendored copies summarized,
not re-enumerated) — a deliberate scope choice, not an omission. No date stamp on the file itself,
so absolute freshness can't be assessed from the doc alone; the "Vendored / mirrored" section is
itself the doc's own drift warning (edits to canonical don't propagate to mirrors). No other gaps
observed in this pass.

## How to use it
Reach for this before hand-rolling a new modal/dialog/panel/toast — check §1–4 first for an
existing primitive, then the per-app §5 table to see if a similar feature-instance already exists
in a sibling app worth copying the pattern from. The "Notes & observations" section at the end is
the fastest way to spot known consolidation opportunities (e.g., toast pattern, custom overlay
re-implementations) before adding another one-off.
