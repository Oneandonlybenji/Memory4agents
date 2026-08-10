# Loading Experiences Index

> Index of the loading / skeleton / splash UX across every app surface under `apps/**`.
> Generated 2026-06-26. Scope: each app's **own** loading UX.
> **2026-07-05 update:** every subapp's top-level loader is now `src/app/loading.next.tsx` (renamed from `loading.tsx`, which Next ignored under the subapps' `*.next.*` `pageExtensions`); tech-app's route loading is now tech-toned via `tech_components/PageLoader.tsx`; legal's entry/data states are legal-toned; chat's dead `Skeletons.tsx` was deleted. See `APP_LOADING_EXPERIENCE_AUDIT_2026-07-05.md` for the full re-audit. Excludes vendored
> community templates (`app-shell-app/sandbox-apps/**`, `customer-success-app/Active/**/templates/**`,
> `customer-success-app/Active/leadcarvan/**`) which ship their own shadcn `skeleton.tsx`.

## TL;DR

- **One shared engine, many wrappers.** Almost every app delegates its top-level
  `src/app/loading.tsx` to **`WorkspaceSubAppLoading`** from `@wa-aas/app-shell`
  (`platform/app-shell/src/components/`). That renders a full **shell skeleton**
  (sidebar + header) plus a **route-loading card** with an animated WebGL **shader
  loader bar**, a seeded **ASCII-pattern** background, and a 3-stage progression that
  cycles every **800ms** (`ROUTE_LOADING_STAGE_MS`). Slow (≈4s) / stalled (≈12s)
  messaging + retry appear via `useStableLoadingGate` (150ms show-delay, 400ms min-visible).
- **The shared system lives in `app-shell-app`** and is by far the most elaborate
  surface (shader bar, ASCII tone palettes, preset factory, min-display gating).
- **Per-app richness varies a lot.** CRM (49+11 variants) and Product/Tech/Customer-Success
  add route-keyword–aware configs on top of the shared base; Finance, Game, Legal, Projects
  mostly use the generic shell loader; Creative leans on Framer-Motion shimmer skeletons;
  Chat ships its own pulse-skeleton library; **front-end has no loading UX at all.**

## Shared building blocks (`@wa-aas/app-shell`, in `apps/app-shell-app`)

| Component / util | Path | Role |
|---|---|---|
| `WorkspaceSubAppLoading` | `platform/app-shell/src/components/workspace-subapp-loading.tsx` | Full layout: shell skeleton + route card. The default each app wraps. |
| `WorkspaceShellLoadingLayout` | `platform/app-shell/src/components/workspace-shell-loading.tsx` | Sidebar (brand + workspace card + 6 skeleton nav items) + header skeleton. |
| `WorkspaceRouteLoadingPanel/State/Screen` | `platform/app-shell/src/components/route-loading-panels.tsx` | The route card body (eyebrow, title, 3 items, 3 stages); panel / headless / full-screen variants. |
| `WorkspaceLoaderBar` | `platform/app-shell/src/components/workspace-loader-bar.tsx` | WebGL shader bar (Perlin flow-field, glow, shimmer/ember/glitter overlays); static fallback in compact mode + `prefers-reduced-motion`. Tones: `default` / `creative`. |
| `WorkspaceLoadingAsciiPattern` | `platform/app-shell/src/components/workspace-loading-ascii-pattern.tsx` | Seeded, tone-aware ASCII marks (chat/creative/crm/finance/game/projects/sandbox/tech/shell). Deterministic per context hash. |
| `useStableLoadingGate` | `platform/app-shell/src/hooks/useStableLoadingGate.ts` | Anti-flash gating: phases idle→pending→visible→slow→stalled; delayMs 150, minVisibleMs 400, slowMs 4s, stalledMs 12s. |
| `Skeleton` / `Spinner` primitives | `shell_components/skeleton.tsx`, `shell_components/spinner.tsx` | CSS-driven `wa-skeleton` div and `wa-spinner` (sm/md/lg, role=status). |

## Per-app index

### app-shell-app — the system owner (most elaborate)
- **Branded splash:** `src/app/loading.tsx` → `PublicStartupLoading` ("W" mark, "WA-AAS" eyebrow, status live-region). No animation; static splash.
- **Auth routes suppress the splash:** `login`, `sign-in`, `create-account`, `confirm-email`, `forgot-password`, `reset-password`, `verify-email` each return **`null`** to paint the form directly.
- **Rich route loaders:** `dashboards/loading.tsx` (data-state panel: registry/contracts/freshness), `sandbox/loading.tsx` (`WorkspaceSubAppLoading` "Tools").
- **Preset factory:** `src/app/components/PageLoadingState.tsx` — ~8 presets (cart, authCallback, signIn, resetPassword, createAccount, confirmEmail, onboarding, checkoutSuccess).
- **Min-display gating:** `stable-loading-fallback.tsx` + `useStableLoadingGate`.
- **Sandbox/tools variants:** `platform/workspace-ui/{SandboxLoadingState,ToolsCatalogLoader,PageLoader,PixelLoader}.tsx`.

### crm-app — most variant coverage
- `src/app/loading.tsx` → `WorkspaceSubAppLoading` ("CRM", "C").
- `crm_components/CrmPageLoadingState.tsx` — **49 contextual variants** (accounts, companies, contacts, pipeline, offers, documents, forms, calendar, campaigns, automations, segments, settings, …), each with title/description/3 items/3 stages. Page (full) + card (compact) surfaces; custom `crm` theme (accentHot/accentDeep).
- `crm_components/route-loading-sales-config.ts` — **11 sales-specific** configs (pipeline, outreach, operations, team performance, territory analytics, …).
- `crm_components/CrmLoadErrorState.tsx` — retry/back error state (`WorkspaceRouteDataState`, `@wa-aas/ui-kit` Button, lucide icons).

### chat-app — own pulse-skeleton library
- `src/app/loading.tsx` → `WorkspaceSubAppLoading` ("Chat", "C").
- `chat_components/ChatAppLoadingState.tsx` — multi-step card; variants "opening/loading chat", "loading conversations"; overlay + retry; `loadingBarVariant: "creative"`.
- `chat_components/ChatListPanelLoadingState.tsx` — inline spinner ("Loading {label}…", role=status) via `InlineLoadingState` from `@wa-aas/static-server`.
- `chat_components/Skeletons.tsx` — **pulse-block primitives** (`chat-skeleton-pulse`): sidebar, message bubbles L/R, chat area, contact panel, inbox list. Design-token sized (`--dt-px-*`, `--surface-*`, `--radius-*`).

### creative-app — Framer-Motion shimmer skeletons
- `src/app/loading.tsx` → `WorkspaceSubAppLoading` ("Creative", "C").
- `creative_components/skeleton-loaders.tsx` — `Skeleton` + Panel/Layers/Components/Canvas/Toolbar/Chart skeletons. **Shimmer = Framer Motion** linear x −100%→100% over **1.5s** infinite, gradient overlay (`color-mix`). Tokens `--dt-color-surface*`.
- `src/app/features/landing-page-builder/.../ux/SkeletonLoading.tsx` — same shimmer, builder-scoped.

### product-app — layout-matched skeleton + keyword config
- `src/app/loading.tsx` → `WorkspaceSubAppLoading` ("Product", "P").
- `product_components/ProductRouteLoadingState.tsx` — `WorkspaceRouteLoadingState` with **5 keyword profiles** (catalog/SKU, inventory/fulfillment, review/moderation, offer/tracking, schema/metrics) **plus a `ProductRouteLoadingSkeleton`** whose shape matches the route type (dashboard 4-metric / list / tabbed / detail 2-col / schema). `loadingBarVariant: "creative"`.

### customer-success-app — keyword-driven config + simple spinner fallback
- `src/app/loading.tsx` → `WorkspaceSubAppLoading` ("Customer Success", "S").
- `src/app/customer_succes_components/SuccessRouteLoadingState.tsx` — route-aware config detecting overview/account/onboarding/renewal/portal keywords → profile-specific stages; slow/stalled + retry.
- `Active/wa-aas/src/app/_components/PageLoadingFallback.tsx` (+ `fe_components/`) — simple centered **spinning `LoaderCircle`** ("Loading page", aria-live) for client-route hydration on the wa-aas front-end surface.

### tech-app — pathname-metadata loader + prefetch utilities
- `src/app/loading.tsx` → `WorkspaceSubAppLoading` ("Tech", "T").
- `tech_components/SandboxLoadingState.tsx` — `SandboxRouteLoadingState`; eyebrow/items derived from `getSandboxRouteMeta(pathname)`.
- `src/lib/route-loader.ts` + `component-preloader.ts` — **performance utils**: route prefetch graph + component preload priority queue, deferred via `requestIdleCallback`. (Not visible UI, but part of the loading story.)

### project-management-app — shared base + screen/panel variants
- `src/app/loading.tsx` → `WorkspaceSubAppLoading` ("Projects", "P").
- `src/app/project_mangement_components/route-loading-state.tsx` — `ProjectsRouteLoadingState` / `...WorkspaceLoadingScreen` / `...Panel`; fixed 3 stages (Shell sync → Task queues → Team context); `loadingBarVariant: "creative"`.

### finance-app — generic shell loader only
- `src/app/loading.tsx` + `finance_components/loading.tsx` → `WorkspaceSubAppLoading` ("Finance", "F"). No route-aware config; default generic stages.

### legal-app — generic shell loader only
- `src/app/loading.tsx` + `legal_components/loading.tsx` → `WorkspaceSubAppLoading` ("Legal", "L"). Generic stages.

### game-app — generic shell loader only
- `src/app/loading.tsx` → `WorkspaceSubAppLoading` ("Game", "G", `namespace="game"` for ASCII tone). No sub-route config.

### front-end — **no loading experience**
- Static public marketing/auth site (`src/app/page.next.tsx`, `PublicRoute.tsx`). No `loading.tsx`, no Suspense fallbacks, no skeletons — routes render synchronously / prerendered.

## Cross-app observations

1. **Duplicate `*_components/loading.tsx`.** Most apps carry both `src/app/loading.tsx`
   and a near-identical `<app>_components/loading.tsx` (chat, creative, finance, legal,
   product, projects, customer-success). They render the same `WorkspaceSubAppLoading` —
   candidate for de-dup.
2. **Tiering is uneven.** CRM/Product/Customer-Success/Tech add route-keyword configs;
   Finance/Legal/Game/Projects stop at the generic shell loader. If route-aware copy is
   the intended bar, four apps are below it.
3. **Two skeleton idioms coexist.** App-shell shader-bar + ASCII pattern (the standard)
   vs. component-level pulse/shimmer skeletons (chat `Skeletons.tsx`, creative
   `skeleton-loaders.tsx`). Both are legitimate but unshared.
4. **`loadingBarVariant: "creative"`** is used widely (chat, crm, product, projects) — the
   warm shader palette, not just the creative app.
5. **front-end is the only true gap** — zero loading affordance on the public site.
