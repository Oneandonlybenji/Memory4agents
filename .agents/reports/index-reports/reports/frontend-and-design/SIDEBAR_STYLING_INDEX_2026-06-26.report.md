# Sidebar Styling Index — All App Surfaces — Report

> Companion report for [`SIDEBAR_STYLING_INDEX_2026-06-26.md`](../../../frontend-and-design/SIDEBAR_STYLING_INDEX_2026-06-26.md).

## Purpose / what it catalogs
A read-of-code audit of every in-app sidebar under `apps/**` (11 surfaces) against the shared
`--sidebar-*` color-token / `--surface-*sidebar-width*` dimension-token contract. Documents each
surface's files, width source, color approach, and any hardcoded hex/Tailwind-width outliers
(worst: `product-app/tracking-app`), then a consistency matrix, then a large "Harmonization
applied (2026-06-26)" section recording concrete follow-up edits (data attributes, token swaps,
active-rail unification) already made across 7 files, plus a tech-app CSS-shim fix and an explicit
un-browser-verified blast-radius warning.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-authored audit-plus-changelog, generated from "a 4-way parallel source review"
  per its closing line, with an explicit "trust the filesystem over this doc if it drifts"
  disclaimer. The batch commands are the generic repo-wide index-integrity gate, not a sidebar-specific
  regenerator — there is no scripted generator for this file's content.

## Coverage & known gaps
Unusually transparent about verification limits: the harmonization section states which checks
passed (`biome check` on all 7 changed files) and which didn't run cleanly (pre-existing
env-wide `check-types` failures unrelated to the edits), and flags two specific things as "not yet
browser-rendered" — the product tracking/offer-creation pages and the tech-app ui-kit `Sidebar`
shim's blast radius across every ui-kit `Sidebar` consumer repo-wide. Those are documented,
open, unverified risks, not silent gaps. No other issues surfaced in this pass.

## How to use it
Reach for this before touching any app's sidebar (to see whether it's on the shared workspace
sidebar, a custom `<aside>`, or the ui-kit `Sidebar*` primitive, and what token contract it should
follow) or when picking up the still-open browser-verification work called out at the end (product
routes + tech-app shim blast radius). The consistency matrix near the top is the fastest overview;
the harmonization section at the bottom is the changelog of what's already been fixed vs. what
still needs a visual pass.
