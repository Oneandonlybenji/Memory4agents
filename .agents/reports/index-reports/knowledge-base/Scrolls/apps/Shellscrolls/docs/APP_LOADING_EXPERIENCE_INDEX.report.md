# App Loading Experience Index — Report

> Companion report for [`APP_LOADING_EXPERIENCE_INDEX.md`](../../../../../../../knowledge-base/Scrolls/apps/Shellscrolls/docs/APP_LOADING_EXPERIENCE_INDEX.md).

## Purpose / what it catalogs
Maps the App Shell's loading-experience layer across all registered app surfaces (last updated 2026-06-30): a "Loading Ownership" table (which layer owns registry/root-loader/route-handoff-loader/skeleton-chrome/panels/contract-enforcement, with real source paths), a 12-row "Registered App Coverage" table (surface, manifest id, base path, port, loader source file, current status), the shared 5-step loading pattern every workspace app should follow, a "Current Gaps" table naming specific open items with owners/evidence, verification commands, and browser smoke routes.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated, source-grounded snapshot — the file states it is "source-grounded in the launch URL catalog, App Shell route registry, shared loading primitives, and app-local Next `loading.tsx` wrappers" and points to a companion review doc (`APP_INITIAL_LOADING_PAGES_REVIEW_2026-06-30.md`), but names no dedicated regeneration script; the batch refresh/check commands govern link integrity, not this content.

## Coverage & known gaps
Unusually honest about its own gaps — the file's own "Current Gaps" table states: browser-visible loading proof is still open (Docker app-shell was restarting from a stale mount at capture time), no current browser proof each route exits loading correctly, `bun test` proof is blocked (segfaulted under Bun 1.3.14 in that checkout), and app-specific CSS tone depth is uneven for success/legal/product. It also explicitly caveats that `bun run check:app-loaders` passing on 2026-06-30 should not be read as current proof given the test-runner crash. This is a model example of a status doc that doesn't oversell green.

## How to use it
Use before touching any app's `loading.tsx`, the shared `WorkspaceSubAppLoading`/`WorkspaceShellLoadingLayout` primitives, or the loader guard script — check the Registered App Coverage row for the target app, then the Current Gaps table for what's still unverified in that area. Re-run `bun run check:app-loaders` and the three named `bun test` targets before trusting them as current; if they still segfault, treat resolution-state claims for any given app as open rather than closed, per the doc's own caveat.
