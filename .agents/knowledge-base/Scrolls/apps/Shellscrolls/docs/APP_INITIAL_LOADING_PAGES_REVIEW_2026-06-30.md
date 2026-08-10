# App Initial Loading Pages Review - 2026-06-30

## Scope

Checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/030b4058661a168e5de36cd4b36e76dd3b5cca0144f482a9239d6350b8137e1f`

Question: review the initial loading page for all app surfaces in the current WA-AAS app set.

This review covers source-level loader ownership for App Shell, public front-end, workspace apps, Game, and shell-owned Tools/Sandbox. Live browser proof was attempted but is blocked by the current local runtime state documented below.

Follow-on strategy: `../strategies/APP_LOADING_EXPERIENCE_STRATEGY.md`

## App Set

`bun run dev:urls` currently lists these app routes:

| Surface | Local URL | Shell route | Loader source |
| --- | --- | --- | --- |
| App Shell | `http://localhost:3000/` | n/a | `apps/app-shell-app/src/app/loading.tsx` |
| Public Frontend | `http://127.0.0.1:3013/` | `http://localhost:3000/` | `apps/front-end/src/app/loading.next.tsx` |
| Chat | `http://127.0.0.1:3001/chat` | `http://localhost:3000/chat` | `apps/chat-app/src/app/loading.tsx` |
| CRM | `http://127.0.0.1:3002/crm` | `http://localhost:3000/crm` | `apps/crm-app/src/app/loading.tsx` |
| Projects | `http://127.0.0.1:3003/projects` | `http://localhost:3000/projects` | `apps/project-management-app/src/app/loading.tsx` |
| Finance | `http://127.0.0.1:3004/finance` | `http://localhost:3000/finance` | `apps/finance-app/src/app/loading.tsx` |
| Creative | `http://127.0.0.1:3005/creative` | `http://localhost:3000/creative` | `apps/creative-app/src/app/loading.tsx` |
| Product | `http://127.0.0.1:3006/product` | `http://localhost:3000/product` | `apps/product-app/src/app/loading.tsx` |
| Customer Success | `http://127.0.0.1:3007/success` | `http://localhost:3000/success` | `apps/customer-success-app/src/app/loading.tsx` |
| Legal | `http://127.0.0.1:3008/legal` | `http://localhost:3000/legal` | `apps/legal-app/src/app/loading.tsx` |
| Tech | `http://127.0.0.1:3009/tech` | `http://localhost:3000/tech` | `apps/tech-app/src/app/loading.tsx` |
| Game | `http://127.0.0.1:3010/game` | `http://localhost:3000/game` | `apps/game-app/src/app/loading.tsx` |
| Tools / Sandbox | `http://127.0.0.1:3000/sandbox` | `http://localhost:3000/sandbox` | `apps/app-shell-app/src/app/sandbox/loading.tsx` |

## Source Findings

| Area | Verdict | Evidence |
| --- | --- | --- |
| App Shell root startup | Pass | `apps/app-shell-app/src/app/loading.tsx` renders `PublicStartupLoading`, not workspace chrome. `PublicStartupLoading` has `aria-busy="true"` and a `role="status"` live region. |
| Public Frontend | Pass | `apps/front-end/src/app/loading.next.tsx` is dependency-lean and exposes `role="status"`, `aria-busy="true"`, and `aria-live="polite"`. |
| Workspace apps | Pass | Chat, CRM, Projects, Finance, Creative, Product, Success, Legal, Tech, and Game all render `WorkspaceSubAppLoading` with app-specific copy and explicit `namespace=`. |
| Tools / Sandbox | Fixed | `apps/app-shell-app/src/app/sandbox/loading.tsx` used the shared loader but did not pass `namespace=`. It now passes `namespace="sandbox"`. |
| Shared status semantics | Pass | `WorkspaceLoadingCard` wraps the loading card in a `role="status"` region with `aria-live`, `aria-atomic`, `aria-busy`, `aria-labelledby`, and `aria-describedby`. |
| Shell orientation | Pass | `WorkspaceShellLoadingLayout` preserves sidebar/header skeletons and includes `AppRouteStatusNotice` while the app route is loading. |
| Slow/stalled escalation | Partial | `WorkspaceRouteLoadingSupport` can show slow/stalled messages and a reload action. Real route-level proof that each app reaches those states is still open. |
| Reduced motion | Pass at source | `workspace-loader-bar.tsx` stops the WebGL animation loop for `prefers-reduced-motion`, and `workspace-loading.css` disables CSS loader animations under the same media query. |
| Tone coverage | Partial | `chat`, `creative`, `crm`, `finance`, `game`, `projects`, `sandbox`, and `tech` have explicit tone selectors. `success`, `legal`, and `product` pass namespaces and semantic loader tokens, but the shared workspace-loading CSS has less app-specific tone treatment for them. |

## Change Made

- Added `namespace="sandbox"` to `apps/app-shell-app/src/app/sandbox/loading.tsx`.
- Added the shell-owned sandbox loader to `scripts/repo/check-app-loaders.mjs`.
- Added a `namespace=` assertion to `apps/app-shell-app/src/app-shell/routes.test.ts` for every shell app loading source.
- Refreshed `APP_LOADING_EXPERIENCE_INDEX.md` to current `apps/app-shell-app` paths and the 13-surface loader model.

## Verification

Passed:

```bash
bun run dev:urls
bun run check:app-loaders
```

`bun run check:app-loaders` result after the sandbox fix:

```text
✓ App loader conformance passed (13 app surfaces checked).
```

Blocked or not green:

```bash
bun test apps/app-shell-app/src/app/loading.test.ts
bun test apps/app-shell-app/src/app-shell/workspace-patterns.test.ts
bun test scripts/dev/dev-stack-config.test.ts
```

Each focused `bun test` invocation crashed with a Bun 1.3.14 segmentation fault in this checkout. Treat those as tooling/runtime blockers, not product-code proof.

`bun run dev:doctor` is not green:

```text
FAIL  Whop SDK install: missing
```

## Live Browser Proof Status

Live proof is blocked in the current local stack.

Current Docker evidence:

- `wa-aas-app-shell` is restarting.
- App Shell logs repeatedly show `cd: can't cd to /workspace/apps/app-shell-app/src/app`.
- Docker inspect shows the running app-shell container is mounted to `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/ea900374fb159bd7fda5a596bd042caafbafa666376c02b6bc3e04b3fcd9ee91`, not this checkout.
- The stale mount does not contain the app-shell path expected by the container command.

Because of that, browser screenshots of the initial loading pages were not captured in this pass. A browser pass should start only after the app-shell container is rebuilt or relaunched against this checkout and `dev:doctor` is green enough for all-app route probing.

## Recommended Next Proof Step

1. Clear or recreate the stale app-shell container so `/workspace` points at this checkout.
2. Resolve the `dev:doctor` Whop SDK install failure if it affects local launch.
3. Re-run:

```bash
bun run check:app-loaders
bun run dev:all-apps
```

4. Capture desktop and mobile screenshots for the app routes in this review.
5. For each app, prove the route exits loading into content, empty state, denied state, offline/stale state, retry/error state, or another intentional terminal state.
