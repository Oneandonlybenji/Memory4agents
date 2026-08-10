# App Loading Experience Strategy Execution Checklist - 2026-06-30

Status: Open - source contract proof is green; mount provenance confirmed 2026-08-03 (see Phase 2); runtime/browser proof is now unblocked-but-STALE (served build dates to 2026-08-02, needs a serial rebuild after the current swarm's edit phase ends before Phase 3/4/5 proof can be trusted as current — .agents/reports/evidence-and-runs/APP_SHELL_RUNTIME_PROVENANCE_2026-08-03.md).

Source strategy: `../strategies/APP_LOADING_EXPERIENCE_STRATEGY.md`

Source report: `../docs/APP_INITIAL_LOADING_PAGES_REVIEW_2026-06-30.md`

Companion index: `../docs/APP_LOADING_EXPERIENCE_INDEX.md`

Standing checklist: `APP_LOADING_EXPERIENCE_CHECKLIST.md`

## Phase 1 - Source Contract Hardening

- [x] Status: Complete - Keep App Shell root startup on `PublicStartupLoading`, not `WorkspaceSubAppLoading`.
  Evidence: `apps/app-shell-app/src/app/loading.tsx`; `scripts/repo/check-app-loaders.mjs`.
- [x] Status: Complete - Keep public front-end startup on the lean same-family loader with status semantics.
  Evidence: `apps/front-end/src/app/loading.next.tsx` includes `role="status"`, `aria-busy="true"`, and `publicLoading`.
- [x] Status: Complete - Keep Chat, CRM, Projects, Finance, Creative, Product, Success, Legal, Tech, and Game app loaders on `WorkspaceSubAppLoading` with explicit `namespace=`.
  Evidence: `bun run check:app-loaders` passed for 13 surfaces on 2026-06-30.
- [x] Status: Complete - Keep shell-owned Tools/Sandbox in the same namespace rule.
  Evidence: `apps/app-shell-app/src/app/sandbox/loading.tsx` now passes `namespace="sandbox"`.
- [x] Status: Complete - Keep the fast loader guard covering the shell-owned sandbox route.
  Evidence: `scripts/repo/check-app-loaders.mjs` checks 13 surfaces.
- [x] Status: Complete - Add shell route test coverage for explicit loader namespace.
  Evidence: `apps/app-shell-app/src/app-shell/routes.test.ts` asserts `namespace=` for shell app loading sources.
- [ ] Status: Open - Re-run focused source tests after the Bun test runner stops segfaulting.
  Blocker: focused `bun test` commands crashed under Bun 1.3.14 in this checkout.

## Phase 2 - Runtime Recovery

- [N/A] Status: Retired 2026-08-03 - "Recreate/clear the stale `wa-aas-app-shell` container" premise was a misread of Docker Desktop's WSL2 bind-mount alias-hash naming, not a real different checkout. Evidence: `docker inspect --format '{{json .Mounts}}' wa-aas-app-shell` shows source `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/f52571e0ca12f5866d0780d5b42223489121b1eee40ca363999d3ccd09ad495e` (a *different hash string* than either this checkout's own `5ad7bfa3...` or the row's `ea900374fb...`) — but `stat -c '%d:%i'` on `CLAUDE.md` gives the identical device+inode (`118:3377699721140965`) across this checkout, the app-shell container's bind source, and the backend container's bind source, and all three share the identical `.git` pointer (`gitdir: /mnt/a/WA-AAS/.git/worktrees/WA-AAS-Sales_send`). These hash paths are per-mount aliases for the same underlying `A:\` drvfs source, not distinct checkouts. Full evidence: `.agents/reports/evidence-and-runs/APP_SHELL_RUNTIME_PROVENANCE_2026-08-03.md`.
- [x] Status: Complete 2026-08-03 - Confirm `docker inspect --format '{{json .Mounts}}' wa-aas-app-shell` shows a mount that resolves to the current checkout. Literal path string is `f52571e0ca12...` (an alias hash), NOT `5ad7bfa3...`/`030b...` — annotated per the retired row above; identity confirmed by device+inode match, not by path string. See report cited above.
- [x] Status: Complete 2026-08-03 - Confirm `wa-aas-app-shell` is no longer restarting. Evidence: `docker inspect --format 'RestartCount: {{.RestartCount}}'` → `0`; `Up 18 hours` (StartedAt `2026-08-02T21:46:04Z`).
- [ ] Status: Open - Resolve or explicitly waive the `bun run dev:doctor` Whop SDK install failure for the app-loading proof lane. Not attempted this pass (out of P0-04 scope; containers were already up).
- [ ] Status: Open - Start the all-app route set from this checkout with `bun run dev:all-apps`. Not run — the swarm's already-running containers (`wa-aas-app-shell`, `wa-aas-backend`) were used in place of a fresh `dev:all-apps` start; that command was not exercised this pass.
- [ ] Status: Open - Record the runtime URL catalog after recovery with `bun run dev:urls`. Not run via that exact command; a manually-probed URL catalog was recorded instead (`curl` against discovered routes) in `.agents/reports/evidence-and-runs/APP_SHELL_RUNTIME_PROVENANCE_2026-08-03.md` — leaving this row open since the specified command itself was not exercised.
- [ ] Status: Open - **NEW 2026-08-03**: App Shell (`:3000`) build is STALE — container-served `.next/BUILD_ID` (`tzXXc_7whw5SvLpmIZkqy`) dates to 2026-08-02 11:16:27 UTC while `apps/app-shell-app/src` has 941 uncommitted modified paths (`git status --porcelain`) and mtimes up to 2026-08-03 15:41 UTC. Backend (`:8080`, chat-gateway) serves a prebuilt jar (`chat-gateway-0.1-all-optimized.jar`, built 2026-08-02 21:39:33 UTC) per documented design (`launch/compose.yaml:179-210`), ~16h older than newest backend source. Every Phase 3/4/5 browser proof captured against these listeners evidences 2026-08-02 source, not current. Recovery lane exists (`bun run frontend:rebuild-restart`, `bun run backend:rebuild-restart`) but was deliberately NOT run this pass: it execs a build into the volume the live `next start` is serving (corruption risk on partial build) and source is being edited live by concurrent swarm lanes right now, so no stable snapshot exists to build from mid-swarm. Run once, serially, after the swarm's edit phase ends. Full detail: `.agents/reports/evidence-and-runs/APP_SHELL_RUNTIME_PROVENANCE_2026-08-03.md`.

## Phase 3 - Browser Loading Proof

- [ ] Status: Open - Capture desktop initial loading screenshot for `/`.
- [ ] Status: Open - Capture desktop initial loading screenshot for `/chat`.
- [ ] Status: Open - Capture desktop initial loading screenshot for `/crm`.
- [ ] Status: Open - Capture desktop initial loading screenshot for `/projects`.
- [ ] Status: Open - Capture desktop initial loading screenshot for `/finance`.
- [ ] Status: Open - Capture desktop initial loading screenshot for `/creative`.
- [ ] Status: Open - Capture desktop initial loading screenshot for `/product`.
- [ ] Status: Open - Capture desktop initial loading screenshot for `/success`.
- [ ] Status: Open - Capture desktop initial loading screenshot for `/legal`.
- [ ] Status: Open - Capture desktop initial loading screenshot for `/tech`.
- [ ] Status: Open - Capture desktop initial loading screenshot for `/game`.
- [ ] Status: Open - Capture desktop initial loading screenshot for `/sandbox`.
- [ ] Status: Open - Capture mobile initial loading screenshots for the same 13 route surfaces.
- [ ] Status: Open - Prove each route exits loading into content, empty state, denied state, stale/offline state, retry/error state, or intentional unavailable state.
- [ ] Status: Open - Record console and network failures for each browser proof run.
- [ ] Status: Open - Confirm loading UI is not blank, not overlapped, and has readable app-specific copy at desktop and mobile widths.

## Phase 4 - Slow, Stalled, And Error State Proof

- [ ] Status: Open - Add or identify a browser smoke path that intentionally delays route data long enough to show slow-loading copy.
- [ ] Status: Open - Add or identify a route-data failure path that replaces loading with retry/error state.
- [ ] Status: Open - Prove `WorkspaceRouteLoadingSupport` exposes stalled copy and reload action.
- [ ] Status: Open - Prove at least one route-owned retry callback renders a retry action.
- [ ] Status: Open - Confirm stale/offline state copy does not imply fresh live data.
- [ ] Status: Open - Record which app surfaces still lack slow/stalled/error proof after the representative pass.

## Phase 5 - App-Specific Quality Pass

- [ ] Status: Open - Decide whether `success`, `legal`, and `product` need explicit `workspace-loading.css` tone selectors or can intentionally inherit shared tone with semantic tokens.
- [ ] Status: Open - Add or queue deeper Legal route loading profiles for contracts, compliance, IP, litigation, matters, documents, and signing handoffs.
- [ ] Status: Open - Audit CRM loading copy against actual data maturity and remove wording that implies unproven live backend truth.
- [ ] Status: Open - Audit Creative loading copy against mock/seed/provider maturity.
- [ ] Status: Open - Audit Product loading copy against catalog/inventory/backend maturity.
- [ ] Status: Open - Audit Finance loading copy against report/read-model/backend maturity.
- [ ] Status: Open - Audit Customer Success loading copy against lifecycle/read-model/backend maturity.
- [ ] Status: Open - Keep Game loading copy honest about experimental/deferred frontend status until browser route proof is current.
- [ ] Status: Open - Prove Tools/Sandbox and Tech unsupported/internal routes escalate to unavailable or error states instead of offline continuity.
- [ ] Status: Open - Decide whether public/auth/checkout loading needs a separate Frontend-owned proof matrix.

## Verification Commands

Run after source-loader or checklist changes:

```bash
bun run check:app-loaders
git diff --check -- apps/app-shell-app/src/app/sandbox/loading.tsx apps/app-shell-app/src/app-shell/routes.test.ts scripts/repo/check-app-loaders.mjs .agents/knowledge-base/Scrolls/apps/Shellscrolls/docs/APP_INITIAL_LOADING_PAGES_REVIEW_2026-06-30.md .agents/knowledge-base/Scrolls/apps/Shellscrolls/docs/APP_LOADING_EXPERIENCE_INDEX.md .agents/knowledge-base/Scrolls/apps/Shellscrolls/strategies/APP_LOADING_EXPERIENCE_STRATEGY.md .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_LOADING_EXPERIENCE_CHECKLIST.md .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_LOADING_EXPERIENCE_STRATEGY_EXECUTION_CHECKLIST_2026-06-30.md
```

Retry after Bun/runtime recovery:

```bash
bun test apps/app-shell-app/src/app/loading.test.ts
bun test apps/app-shell-app/src/app-shell/workspace-patterns.test.ts
bun test apps/app-shell-app/src/app-shell/routes.test.ts
```

Runtime proof setup:

```bash
bun run dev:doctor
bun run dev:all-apps
```

## Closeout Criteria

- [ ] Source loader guard remains green for 13 surfaces.
- [x] Status: Complete 2026-08-03 - Docker mount points at this checkout (confirmed by device+inode identity, not path string — see Phase 2 rows above and `.agents/reports/evidence-and-runs/APP_SHELL_RUNTIME_PROVENANCE_2026-08-03.md`). Split from build freshness below — the mount is correct but the running build is stale; do not conflate the two.
- [ ] Status: Open - App-shell's *served build* is fresh relative to current checkout source. Currently STALE: served `.next/BUILD_ID` dates to 2026-08-02 11:16:27 UTC vs. 941 uncommitted modified paths under `apps/app-shell-app` and mtimes to 2026-08-03 15:41 UTC; backend jar is ~16h stale by the same measure. Needs a serial `frontend:rebuild-restart` / `backend:rebuild-restart` pass after the current swarm's edit phase ends — not safe mid-swarm (see Phase 2 new row above).
- [ ] Desktop and mobile loading proof exists for all 13 surfaces.
- [ ] Every route exits loading into an intentional terminal state.
- [ ] Slow/stalled/error behavior is proven or explicitly queued per app.
- [ ] App-specific copy and tone decisions are recorded.
