# App Loading Experience Strategy

Last updated: 2026-06-30

Source report: `../docs/APP_INITIAL_LOADING_PAGES_REVIEW_2026-06-30.md`

Companion index: `../docs/APP_LOADING_EXPERIENCE_INDEX.md`

Execution checklist: `../checklists/APP_LOADING_EXPERIENCE_STRATEGY_EXECUTION_CHECKLIST_2026-06-30.md`

Standing checklist: `../checklists/APP_LOADING_EXPERIENCE_CHECKLIST.md`

## Goal

Make every initial app loading page in this checkout stable, honest, accessible, app-specific, and provably resolved. Source-level loader conformance is currently green for 13 surfaces; the next work is runtime recovery and browser proof.

## Current State

| Lane | Status | Evidence |
| --- | --- | --- |
| Source loader coverage | Green | `bun run check:app-loaders` passed for 13 surfaces after adding shell-owned sandbox coverage. |
| App Shell root loader | Green | `apps/app-shell-app/src/app/loading.tsx` renders `PublicStartupLoading`. |
| Public front-end loader | Green | `apps/front-end/src/app/loading.next.tsx` exposes `role="status"` and `aria-busy="true"`. |
| Workspace app loaders | Green | Chat, CRM, Projects, Finance, Creative, Product, Success, Legal, Tech, and Game use `WorkspaceSubAppLoading` with explicit namespaces. |
| Tools / Sandbox loader | Green after fix | `apps/app-shell-app/src/app/sandbox/loading.tsx` now passes `namespace="sandbox"`. |
| Live browser proof | Blocked | `wa-aas-app-shell` is mounted to a stale checkout and restarting. |
| Focused Bun tests | Blocked | Focused `bun test` commands segfault under Bun 1.3.14 in this checkout. |
| Dev doctor | Blocked | `bun run dev:doctor` fails on missing Whop SDK install. |

## Strategic Principles

1. Keep root startup and workspace loading separate.
   Public/auth startup uses `PublicStartupLoading`; protected workspace routes use the shell-preserving `WorkspaceSubAppLoading`.

2. Preserve orientation during app handoff.
   Workspace loading should keep sidebar/header shape visible through `WorkspaceShellLoadingLayout`, not switch users to a blank screen or a generic spinner.

3. Require app-specific vocabulary without app-specific loading systems.
   Each app owns `workspaceName`, `routeName`, copy, and namespace. App teams should not fork loader bars, skeletons, or status semantics.

4. Prove resolution, not just rendering.
   A loader is acceptable only when the route exits into loaded content, empty state, denied state, stale/offline state, retry/error state, or another intentional terminal state.

5. Treat runtime proof separately from source proof.
   `bun run check:app-loaders` proves wrapper coverage. It does not prove browser rendering, Docker mount health, app resolution, or route data behavior.

## Phase 1 - Source Contract Hardening

Objective: keep the current 13-surface loader contract from regressing.

Actions:

- Keep `scripts/repo/check-app-loaders.mjs` as the fast required guard for app-level loaders.
- Keep shell-owned `/sandbox` in that guard because it is a shell segment, not a standalone package app.
- Keep `apps/app-shell-app/src/app-shell/routes.test.ts` asserting `namespace=` for every shell app loader source.
- Keep the App Shell root loader on `PublicStartupLoading`, not `WorkspaceSubAppLoading`.
- Keep the public front-end loader dependency-lean and outside protected workspace chrome.

Verification:

```bash
bun run check:app-loaders
git diff --check -- apps/app-shell-app/src/app/sandbox/loading.tsx apps/app-shell-app/src/app-shell/routes.test.ts scripts/repo/check-app-loaders.mjs
```

Exit criteria:

- The loader guard passes for 13 surfaces.
- No app-level workspace loader is missing `WorkspaceSubAppLoading` or `namespace=`.
- Root startup and public front-end loader rules remain distinct.

## Phase 2 - Runtime Recovery

Objective: restore a trustworthy local target for browser proof.

Actions:

- Recreate or clear the stale `wa-aas-app-shell` container so `/workspace` points to this checkout.
- Confirm `docker inspect` for `wa-aas-app-shell` shows the current `/030b...` mount, not `/ea9003...`.
- Resolve or consciously waive the `dev:doctor` Whop SDK blocker if it does not affect the app-loading proof lane.
- Start the all-app route set from the current checkout.

Verification:

```bash
docker compose -f launch/compose.yaml ps
docker inspect --format '{{json .Mounts}}' wa-aas-app-shell
bun run dev:doctor
bun run dev:all-apps
```

Exit criteria:

- App Shell is not restarting.
- App Shell serves from the current checkout.
- Local routes are reachable enough to run a browser proof pass.

## Phase 3 - Browser Loading Proof

Objective: capture desktop and mobile evidence that every initial loader renders correctly and resolves intentionally.

Routes:

```text
/
/chat
/crm
/projects
/finance
/creative
/product
/success
/legal
/tech
/game
/sandbox
```

Proof matrix for each route:

| Proof | Required outcome |
| --- | --- |
| Initial loading screenshot | Loader is visible, branded or app-specific, and not blank. |
| Mobile screenshot | Text fits, shell/header/sidebar treatment is coherent, no overlap. |
| Resolution proof | Route exits to content, empty state, denied state, stale/offline state, retry/error state, or intentional unavailable state. |
| Console/network check | No loader-owned runtime errors or missing critical assets. |
| Accessibility check | Status semantics are present and focus is not trapped in loading UI. |

Exit criteria:

- All 13 surfaces have desktop/mobile loading evidence.
- Every tested route exits loading into an allowed terminal state.
- Any route that cannot resolve has a named blocker and owner.

## Phase 4 - Slow, Stalled, And Error State Proof

Objective: prove the loader does not become an indefinite placeholder.

Actions:

- Add or identify a browser smoke path that delays route data long enough to show slow-loading copy.
- Add or identify a route-data failure path that replaces loading with retry/error state.
- Confirm stalled states expose reload and retry where the route owns a retry callback.
- Confirm stale/offline state copy does not imply fresh live data.

Target components:

- `apps/app-shell-app/platform/app-shell/src/components/route-loading-support.tsx`
- `apps/app-shell-app/platform/app-shell/src/hooks/useStableLoadingGate.ts`
- app-owned route data state wrappers for CRM, Projects, Finance, Creative, Product, Success, Legal, Tech, Game, and Sandbox.

Exit criteria:

- At least one representative app proves slow state.
- At least one representative app proves stalled/reload state.
- High-risk apps with backend reads prove error/retry behavior or have tracked follow-up rows.

## Phase 5 - App-Specific Quality Pass

Objective: tighten the parts that source conformance cannot judge.

Priorities:

| Priority | Surface | Work |
| --- | --- | --- |
| P0 | Success, Legal, Product | Decide whether to add explicit `workspace-loading.css` tone selectors or accept shared default tone with semantic tokens. |
| P0 | Legal | Add deeper route profiles for contracts, compliance, IP, litigation, matters, documents, and signing handoffs. |
| P1 | CRM, Creative, Product, Finance, Success | Audit loader copy against actual data maturity so mock/seed/read-model states are not described as live truth. |
| P1 | Game | Keep the initial loader honest about experimental/deferred frontend status until route proof is current. |
| P1 | Tools/Sandbox and Tech | Prove unsupported or internal routes escalate to unavailable/error states instead of offline continuity. |
| P2 | Public Frontend | Decide whether public/auth/checkout loading needs a separate frontend-owned proof matrix. |

Exit criteria:

- App-specific tone decision is recorded.
- Legal route profile gap is closed or explicitly queued.
- Copy honesty audit is complete for apps with mock, seeded, read-model, lab, or experimental runtime modes.

## Operating Rules

- Do not mark browser proof complete from source inspection.
- Do not treat Docker container health as route readiness.
- Do not treat `bun run check:app-loaders` as proof that loaders resolve.
- Do not remove the review report when creating strategy/checklist follow-ups.
- Keep evidence in the Shellscrolls lane unless ownership moves to a specific app scroll.

## Command Set

Current source proof:

```bash
bun run dev:urls
bun run check:app-loaders
git diff --check -- apps/app-shell-app/src/app/sandbox/loading.tsx apps/app-shell-app/src/app-shell/routes.test.ts scripts/repo/check-app-loaders.mjs .agents/knowledge-base/Scrolls/apps/Shellscrolls/docs/APP_INITIAL_LOADING_PAGES_REVIEW_2026-06-30.md .agents/knowledge-base/Scrolls/apps/Shellscrolls/docs/APP_LOADING_EXPERIENCE_INDEX.md .agents/knowledge-base/Scrolls/apps/Shellscrolls/strategies/APP_LOADING_EXPERIENCE_STRATEGY.md .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_LOADING_EXPERIENCE_CHECKLIST.md
```

Current blocked tests to retry after Bun/runtime recovery:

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
