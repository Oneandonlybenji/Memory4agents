# Loading Experiences Index — Report

> Companion report for [`LOADING_EXPERIENCES_INDEX.md`](../../../frontend-and-design/LOADING_EXPERIENCES_INDEX.md).

## Purpose / what it catalogs
Cross-app index of loading/skeleton/splash UX across every `apps/**` surface. Documents the shared
engine (`WorkspaceSubAppLoading`, `WorkspaceLoaderBar` WebGL shader, ASCII-pattern background,
`useStableLoadingGate` anti-flash hook) owned by app-shell-app, then a per-app breakdown (CRM has
49+11 route-aware variants, chat has its own pulse-skeleton library, creative uses Framer-Motion
shimmer, finance/legal/game/projects use the generic shell loader only, front-end has none) and 5
cross-app observations (duplicate loading.tsx files, uneven tiering, two competing skeleton idioms).

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated, with an explicit "2026-07-05 update" amendment noting a rename
  (`loading.tsx` → `loading.next.tsx`) and pointing to a fuller companion audit
  (`APP_LOADING_EXPERIENCE_AUDIT_2026-07-05.md`) for the re-audit detail. The batch commands are
  the generic index-integrity gate, not a scripted generator for this content.

## Coverage & known gaps
Generated 2026-06-26, then patched in-place with a 2026-07-05 amendment rather than fully
regenerated — the doc is honest about this (it names the renamed file pattern and the follow-up
audit doc) but the per-app bullet sections below the amendment note were not necessarily all
re-verified against the rename; readers chasing exact current file names should prefer the
2026-07-05 audit doc for detail. Scope explicitly excludes vendored community templates. No other
gaps were surfaced in this pass.

## How to use it
Reach for this to find which shared loading primitive an app should adopt (or already uses) before
adding a new route loader, or to spot which apps lag the "route-keyword-aware config" bar (finance,
legal, game, projects per the "Tiering is uneven" observation). Read the TL;DR first, then jump to
the specific app's `###` section; for the most current file-name-accurate view, prefer the linked
2026-07-05 audit doc.
