# App Loading Experience Index

Last updated: 2026-07-16

This index maps the current App Shell loading experience across the registered app surfaces in this checkout. It is source-grounded in the launch URL catalog, App Shell route registry, shared loading primitives, and app-local Next `loading.next.tsx` wrappers.

Latest review: `APP_INITIAL_LOADING_PAGES_REVIEW_2026-06-30.md`

Comprehensive apps-and-sites animation inventory: `../../../indexes/LOADING_ANIMATION_INDEX.md`

## Loading Ownership

| Layer | Owner | Current source |
| --- | --- | --- |
| App registry, base paths, ports, shell visibility | App Shell | `scripts/config/ports.mjs`, `apps/app-shell-app/platform/app-shell/src/manifest/subapps.json`, `apps/app-shell-app/src/app-shell/routes.ts` |
| App Shell root startup loader | App Shell | `apps/app-shell-app/src/app/loading.tsx`, `apps/app-shell-app/src/app/components/PublicStartupLoading.tsx` |
| Public front-end route loader | Frontend + App Shell | `apps/front-end/src/app/loading.next.tsx` |
| Workspace app route handoff loaders | App Shell shared component plus app-local wrappers | `apps/*-app/src/app/loading.next.tsx`, `apps/app-shell-app/src/app/sandbox/loading.tsx`, `apps/app-shell-app/platform/app-shell/src/components/workspace-subapp-loading.tsx` |
| Workspace shell skeleton chrome | App Shell | `apps/app-shell-app/platform/app-shell/src/components/workspace-shell-loading.tsx` |
| Route loading panel, slow/stalled support, retry/reload slots | App Shell | `apps/app-shell-app/platform/app-shell/src/components/route-loading-panels.tsx`, `apps/app-shell-app/platform/app-shell/src/components/route-loading-support.tsx` |
| Shared loader visual slots and reduced-motion behavior | App Shell | `apps/app-shell-app/platform/app-shell/src/style/loader-slots.css`, `apps/app-shell-app/platform/app-shell/src/style/workspace-loading.css`, `apps/app-shell-app/platform/app-shell/src/components/workspace-loader-bar.tsx` |
| Contract enforcement | App Shell + repo scripts | `scripts/repo/check-app-loaders.mjs`, `apps/app-shell-app/src/app-shell/routes.test.ts`, `apps/app-shell-app/src/app-shell/workspace-patterns.test.ts`, `apps/app-shell-app/src/app/loading.test.ts` |

## Registered App Coverage

| Surface | Manifest id | Base path | Port | Loader source | Current status |
| --- | --- | --- | ---: | --- | --- |
| Public Frontend | `front-end` | `/` | 3013 | `apps/front-end/src/app/loading.next.tsx` | Lean public loader with `role="status"`, `aria-busy="true"`, and `publicLoading` styling. |
| App Shell root | shell root | `/`, `/launchpad`, shell routes | 3000 | `apps/app-shell-app/src/app/loading.tsx` | Uses branded `PublicStartupLoading`; stays separate from workspace shell chrome. |
| Chat | `chat` | `/chat` | 3001 | `apps/chat-app/src/app/loading.next.tsx` | Uses `WorkspaceSubAppLoading` with explicit `namespace="chat"`. |
| CRM | `crm` | `/crm` | 3002 | `apps/crm-app/src/app/loading.next.tsx` | Uses `WorkspaceSubAppLoading` with explicit `namespace="crm"`. |
| Projects | `projects` | `/projects` | 3003 | `apps/project-management-app/src/app/loading.next.tsx` | Uses `WorkspaceSubAppLoading` with explicit `namespace="projects"`. |
| Finance | `finance` | `/finance` | 3004 | `apps/finance-app/src/app/loading.next.tsx` | Uses `WorkspaceSubAppLoading` with explicit `namespace="finance"`. |
| Creative | `creative` | `/creative` | 3005 | `apps/creative-app/src/app/loading.next.tsx` | Uses `WorkspaceSubAppLoading` with explicit `namespace="creative"`. |
| Product | `product` | `/product` | 3006 | `apps/product-app/src/app/loading.next.tsx` | Uses `WorkspaceSubAppLoading` with explicit `namespace="product"`. |
| Customer Success | `success` | `/success` | 3007 | `apps/customer-success-app/src/app/loading.next.tsx` | Uses `WorkspaceSubAppLoading` with explicit `namespace="success"`. |
| Legal | `legal` | `/legal` | 3008 | `apps/legal-app/src/app/loading.next.tsx` | Uses `WorkspaceSubAppLoading` with explicit `namespace="legal"`. |
| Tech | `tech` | `/tech` | 3009 | `apps/tech-app/src/app/loading.next.tsx` | Uses `WorkspaceSubAppLoading` with explicit `namespace="tech"`. |
| Game | `game` | `/game` | 3010 | `apps/game-app/src/app/loading.next.tsx` | Uses `WorkspaceSubAppLoading` with explicit `namespace="game"`; frontend runtime remains experimental/deferred per module catalog. |
| Tools / Sandbox | `sandbox` | `/sandbox` | 3000 shell segment | `apps/app-shell-app/src/app/sandbox/loading.tsx` | Uses `WorkspaceSubAppLoading` with explicit `namespace="sandbox"` after the 2026-06-30 refresh. |

## Shared Experience Pattern

Every protected workspace app should follow this progression:

1. Next route handoff renders `WorkspaceSubAppLoading` from the app's `src/app/loading.next.tsx` or the shell-owned sandbox route.
2. `WorkspaceSubAppLoading` wraps the route panel in `WorkspaceShellLoadingLayout`, preserving shell chrome, sidebar skeletons, header skeletons, and `AppRouteStatusNotice`.
3. The route panel is rendered through `WorkspaceRouteLoadingPanel` and `WorkspaceLoadingCard`, which provide `role="status"`, `aria-live`, `aria-busy`, label/description wiring, loading items, stages, and a visual loader bar.
4. Slow and stalled loading support is provided by `WorkspaceRouteLoadingSupport` through `useStableLoadingGate`; stalled states expose reload and optional retry actions.
5. App-specific route loaders should supply route-specific copy and data-state handling without bypassing shared App Shell loading primitives.

## Current Gaps

| Gap | Owner | Current evidence |
| --- | --- | --- |
| Browser-visible loading proof is still open. | App Shell QA | Current Docker app-shell is restarting from a stale mount, and `dev:doctor` is not green. See the 2026-06-30 review. |
| Resolution proof is still open. | App Shell + owning apps | Source loaders render, but there is no current browser proof that each route exits loading into content, empty, denied, offline, retry, or error state. |
| `bun test` proof is blocked. | Tooling | Focused Bun test invocations segfaulted under Bun 1.3.14 in this checkout. |
| App-specific tone depth is uneven. | App Shell + owning apps | `success`, `legal`, and `product` pass explicit namespaces, but the shared `workspace-loading.css` has fewer tone-specific selectors for them than for chat/crm/finance/projects/game/sandbox/tech. |
| Public/auth startup loading remains separate from workspace loading. | Frontend + App Shell | Public frontend has a lean same-family loader, but it is not the protected workspace shell loader. |

## Verification Commands

Use these focused checks when changing app-level loading wrappers or the loader guard:

```bash
bun run check:app-loaders
bun test apps/app-shell-app/src/app-shell/routes.test.ts
bun test apps/app-shell-app/src/app-shell/workspace-patterns.test.ts
bun test apps/app-shell-app/src/app/loading.test.ts
```

Current source check: `bun run check:app-loaders` passed on 2026-07-16. The command now reports 23 expectations: 13 loader surfaces plus 10 `global-error.next.tsx` boundaries. The focused `bun test` commands that segfaulted on 2026-06-30 were not rerun for the source-inventory-only refresh and should not be treated as current green proof.

Use these browser smoke routes after starting the app shell and subapps:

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

For direct subapp smoke, use the URL catalog from:

```bash
bun run dev:urls
```
