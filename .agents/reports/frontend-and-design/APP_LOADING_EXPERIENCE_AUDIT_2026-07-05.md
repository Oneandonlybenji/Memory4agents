# App Loading Experience Audit — Initial Load & Page Load (2026-07-05)

> Scope: all 12 app surfaces under `apps/**` (app-shell, front-end, chat, creative, crm, customer-success, finance, game, legal, product, project-management, tech), plus the shared loading system in `@wa-aas/app-shell`.
> Method: static source audit (4 parallel research agents + hand verification of the cross-cutting claims). No runtime profiling — see "Verification & limits" at the end.
> Prior work this builds on:
> - Strategy: [`LOADING_EXPERIENCES_BASELINE_STRATEGY.md`](LOADING_EXPERIENCES_BASELINE_STRATEGY.md)
> - Index: [`LOADING_EXPERIENCES_INDEX.md`](LOADING_EXPERIENCES_INDEX.md)
> - Checklist: [`../../Scrolls/checklists/LOADING_EXPERIENCES_BASELINE_CHECKLIST_2026-06-26.md`](../../Scrolls/checklists/LOADING_EXPERIENCES_BASELINE_CHECKLIST_2026-06-26.md)

---

## TL;DR — the five findings that matter

1. **🔴 The Next-level loaders are dead files in 10 of 12 apps.** Every workspace subapp restricts `pageExtensions` to `["next.tsx", "next.ts", "next.jsx", "next.js"]` (`libraries/platform/app-shell/src/next/createSubAppNextConfig.ts:971`; chat has its own copy at `apps/chat-app/src/app/next.config.ts:86`), but every one of them ships its route loader as plain **`src/app/loading.tsx`** — a filename Next **ignores** under those extensions. Only two surfaces have live Next loaders: **front-end** (`loading.next.tsx` — correctly renamed during the 2026-06-26 pass, which proves the team knew about this constraint) and **app-shell-app** (plain extensions, `layout.tsx`). The 2026-06-26 baseline scorecard's "Top loader ✅" column therefore rests on files that never render.
2. **🔴 The `check:app-loaders` guardrail is green on those dead files.** `scripts/repo/check-app-loaders.mjs` asserts the *content* of the hardcoded path `src/app/loading.tsx` (`mustInclude: ["WorkspaceSubAppLoading", "namespace="]`) but never checks the filename against the app's `pageExtensions`. It passes 13/13 today while 10 of those loaders cannot be served. The guardrail needs a rename-or-fail rule (`loading.next.tsx` required wherever the config uses `*.next.*` extensions).
3. **🔴 tech-app loads with the wrong identity, always.** The loader users actually see (SPA router-null fallback + every route `Suspense` fallback) is `PageLoader` → `libraries/platform/workspace-ui/src/SandboxLoadingState.tsx`, hardcoded `namespace: 'sandbox'`, `eyebrow: 'Tools'`. The tech-correct loader exists at `apps/tech-app/tech_components/SandboxLoadingState.tsx` (`namespace: 'tech'`, `eyebrow: 'Tech'`) but **nothing imports it** — dead code. Combined with finding 1 (the `tech`-toned `loading.tsx` never renders), tech-app never shows the tech tone at all.
4. **🔴 legal-app loads shell-toned, not legal-toned, in the two states users dwell in.** Entry/redirect fallback is `StableLoadingFallback` with the default `namespace="shell"` (`apps/legal-app/src/app/App.tsx:88-92`, `routes.tsx:39`), and the layout-level data-state wrapper passes no `loadingTheme` so it also falls back to shell (`Layout.tsx:47` → `route-data-state.tsx:130-136`). The well-built legal-toned `LegalRouteLoadingState` only renders during lazy-chunk resolution.
5. **🟡 Because the Next loaders are dead, the *visible* initial-load experience is each app's client-side router-null/auth fallback** — and most apps got that right (client components SSR their initial state, so the shell-skeleton fallback still paints as first HTML). Product, customer-success, finance, projects, creative, chat, crm all render the shared `WorkspaceShellLoadingLayout` family with the correct namespace at entry. The real losses from finding 1 are: (a) no streaming loading boundary while the `force-dynamic` server request is in flight, (b) game-app has no entry loader at all, and (c) conformance claims/guardrails that point at the wrong layer.

---

## Conformance scorecard (what actually renders, 2026-07-05)

| App | Next loader live? | Actual initial-load UI (first paint → interactive) | Intra-app page-load UI | Tone correct? | Verdict |
| --- | --- | --- | --- | --- | --- |
| app-shell-app | ✅ (`loading.tsx`, plain ext) | `PublicStartupLoading` branded splash; auth routes suppress via `null` loaders | Segment loaders (`dashboards/`, `sandbox/`); `WorkspaceRouteDataState` panels | ✅ (bespoke by design) | ✅ reference |
| front-end | ✅ (`loading.next.tsx`) | Lightweight branded loader, a11y + reduced-motion | Static content, nothing to load | ✅ (tokens) | ✅ |
| chat-app | ❌ dead file | `ChatShellLoadingScreen` (chat tone) via auth gate — held **≥2.4s artificially** | Lazy panels + `Suspense`; two plain-text fallbacks | ✅ mostly | ⚠️ |
| creative-app | ❌ dead file | `StableLoadingFallback` + `CreativeRouteLoadingState` (creative tone) on router-null | ~90 lazy routes, keyword-aware route cards; builder lazy-split | ✅ | ⚠️ (minor) |
| crm-app | ❌ dead file | `CrmShellLoadingScreen` via `CrmCurrentUserProvider`; signing path bypasses | 72-route manifest, ~40 loading variants; first-load-only replay | ⚠️ startup ASCII tone missing | ⚠️ |
| customer-success | ❌ dead file | `SuccessShellLoadingScreen` (success tone) on router-null | 7 lazy routes + per-route profiles; redirects covered | ✅ | ✅ (minus dead file) |
| finance-app | ❌ dead file | `FinanceShellLoadingScreen` (finance tone) via auth gate | Lazy routes + Suspense; **two different loaders per navigation** | ✅ | ⚠️ |
| game-app | ❌ dead file | **Nothing** — static studio shell paints post-hydration | No router; busy-flag button text only, no canvas loading UI | n/a | ⚠️ |
| legal-app | ❌ dead file | `StableLoadingFallback` — **shell tone** | Legal-toned Suspense cards, but **shell-toned** layout data-state | ❌ | ❌ |
| product-app | ❌ dead file | `ProductShellLoadingScreen` (product tone) | Lazy routes; `ProductRouteDataState` correctly forwards theme + skeleton | ✅ | ✅ (minus dead file) |
| project-management | ❌ dead file | `ProjectsShellLoadingScreen` via `RootProvider` auth gate (with styled error/retry) | ~45 lazy routes, all Suspense-wrapped; generic stages | ✅ | ✅/⚠️ |
| tech-app | ❌ dead file | `PageLoader` → **sandbox tone** on router-null | Same sandbox-toned `PageLoader` on every route Suspense | ❌ | ❌ |

---

## Cross-cutting findings

### C1. Dead `loading.tsx` in 10 apps + guardrail blind spot (High)
See TL;DR 1–2. Files affected: `apps/{chat,creative,crm,customer-success,finance,game,legal,product,project-management,tech}-app/src/app/loading.tsx`, plus the shim re-exports in `<app>_components/loading.tsx`. Fix is mechanical: rename to `loading.next.tsx` per app (front-end is the template), then teach `check-app-loaders.mjs` to derive the expected filename from each app's `pageExtensions` so this can't regress. Practical impact of the rename: a streaming loading boundary appears during the `force-dynamic` server phase (today the browser waits with no app-provided fallback), and game-app — which has no client-side fallback — gains its only loader.

### C2. Tone/namespace regressions (High)
- **tech-app**: sandbox tone everywhere client-side (TL;DR 3). Both alias candidates (`libraries/platform/workspace-ui/` and `apps/app-shell-app/platform/workspace-ui/`) hardcode `sandbox`. Fix: wire `apps/tech-app/tech_components/SandboxLoadingState.tsx` (already correct, currently dead) into `App.tsx`'s `PageLoader` usage.
- **legal-app**: shell tone at entry and in the layout data-state (TL;DR 4). Fix: pass `namespace="legal"` to `StableLoadingFallback` and `loadingTheme`/`loadingConfig` to `WorkspaceRouteDataState` in `Layout.tsx:47` (product-app's `ProductRouteDataState.tsx:44-52` is the correct pattern to copy).
- **crm-app**: `CrmStartupLoadingPanel/Screen` (`crm_components/CrmStartupState.tsx:81-91`) omit `namespace`/`asciiPatternTone="crm"` — startup shows default ASCII tone while route panels correctly show `crm`.
- **Stale generated types**: `route-loading-types.d.ts:15` omits `game`/`success`/`legal`/`product` from the namespace union (runtime `.ts` is correct; cosmetic, type-only).

### C3. Duplicate / dead loader components (Medium — maintenance hazard)
| App | Dead or duplicated | Detail |
| --- | --- | --- |
| crm | **Divergent dual component trees** | `crm_components/` (Next entry) vs `src/app/crm_components/` (legacy Vite entry) — `diff -rq` shows most files differ, including `CrmPageLoadingState.tsx`, `CrmStartupState.tsx`. Only the Next tree is exercised. |
| finance | Duplicate `FinanceRouteLoadingState` | Profile-based (`FinanceRouteLoadingState.tsx`, 1 consumer: `routes.ts:123`) vs key-based (`route-data-state.tsx`, consumed by App + PageKit + 8 pages). One navigation shows "Opening cash flow" then "Loading cash flow" back-to-back. Known follow-up from the baseline checklist, still open. |
| game | `GameRouteLoadingState` unused | Full 5-profile route-aware impl, zero imports (no router to host it). Deferred wiring unchanged since 2026-06-26. |
| tech | `tech_components/SandboxLoadingState.tsx` unused | The tech-correct loader; see C2. |
| chat | `chat_components/Skeletons.tsx` dead | Sidebar/message/contact/inbox pulse skeletons — zero source imports (CSS `chat-skeleton-pulse` exists and is reduced-motion-aware, but nothing renders these). |
| creative | Local `CreativeWorkspaceLoadingPanel/Screen` dup | `CreativeRouteLoadingState.tsx:314-321` shadows the shared app-shell export that `Layout.tsx` actually uses. Same tone, dead code only. |

### C4. Perceived-speed issues (Medium)
- **chat-app artificial 2.4s floor**: `CHAT_MINIMUM_LOADER_MS = 2_400` (`chat_components/current-user.tsx:48`) holds the bootstrap loading screen even when data is ready (non-lab runtime). That is 6× the shared gate's 400ms min-visible and is the single largest self-inflicted delay-to-interactive in the fleet. Deliberate, but worth revisiting.
- **chat-app entry weight**: `ChatApp.tsx` is 5,855 lines with ~60 eager hook/logic imports (panels themselves are lazy — good).
- **tech-app entry weight**: `AblyProvider` (websocket) + ~8 nested providers mount at SPA entry.
- **CRM first-load-only replay** (`hasLoadedOnceRef`, `ClientRoot.tsx:73-90`): later navigations keep the prior page visible while the next chunk resolves — deliberate anti-flash choice, documented here so nobody "fixes" it.
- No chart/editor libraries leak into any entry bundle (verified: crm, creative builder/studio, finance/legal/product, tech route libs all lazy). Good.
- **No `next/font` anywhere** — all apps rely on CSS-declared/system fonts; no font-swap flash management, but also no font-blocking.

### C5. First-paint polish gaps (Low–Medium)
- **Anti-FOUC theme script**: app-shell (`/theme-bootstrap.js` + inline first-paint background) and chat (`beforeInteractive` script) have one; **creative-app does not** — theme applies client-side, so a theme flash on first paint is possible. crm also has no anti-FOUC script (only CSS imports).
- **a11y**: correct-by-default wherever the shared family renders (`WorkspaceLoadingCard` emits `role="status"`, `aria-live/atomic/busy/labelledby/describedby`; loader bar honors `prefers-reduced-motion` and is `aria-hidden`). Exceptions: chat's two plain-text `Suspense` fallbacks (`ChatApp.tsx:442-460` — bare `<p>`, no `role="status"`), legal missing root `MotionConfig reducedMotion="user"` (finance/product have it), and the wa-aas site's raw `LoaderCircle animate-spin` with no reduced-motion guard (`sites/wa-aas/src/app/_components/PageLoadingFallback.tsx` — structurally can't use the shared family since /sites can't import app-shell).
- **projects**: `ProjectsRouteLoadingState` theme omits `retryLabel`/`slowMessage`/`stalledMessage` (`route-loading-state.tsx:13-17`) — slow/stalled copy falls back to generic defaults, weaker than success/game siblings.
- **chat naming smell**: `ChatListPanelLoadingState` imports CRM-named style tokens (`crmLoadingMessageCls/crmLoadingSpinnerCls`).

---

## Per-app notes (initial load → page load)

### app-shell-app — host, reference implementation ✅
- **Initial**: SSR/`force-dynamic` with server-side auth redirects (`launchpad/page.tsx`, `workspace/page.tsx`) — no client blank; live `loading.tsx` → `PublicStartupLoading` (bespoke branded splash: `role="status"`, no shader bar/tone — intentional pre-workspace identity). Inline first-paint background + `/theme-bootstrap.js` prevent unstyled/theme flash.
- **Page load**: `dashboards/loading.tsx` → status-driven `WorkspaceRouteDataState` panel; `sandbox/loading.tsx` → shared family `namespace="sandbox"`. Auth routes (`sign-in`, `reset-password`, `verify-email`, …) deliberately return `null` loaders so forms paint directly (documented trade-off: brief prior-frame instead of double-splash).
- **Subapp handoff**: no iframe/federation — the shell reverse-proxies subapps via `NextResponse.rewrite` (`src/app/proxy.ts`); while a subapp boots, the loading UI is the *subapp's own* (which is exactly why finding C1 matters — 10 subapps present no Next-level fallback during that boot).

### front-end — lean public site ✅
- Live `loading.next.tsx` lightweight loader (`role="status"`, `aria-busy`, reduced-motion static bar via `globals.css:223`). Minimal server-component layout, no providers, no data fetches; ~30 static routes render instantly. No material gaps.

### chat-app ⚠️
- **Initial**: dead `loading.tsx`; real path is `beforeInteractive` theme/base-path script (anti-FOUC ✅) → `AblyChatProvider` → `ChatCurrentUserProvider` auth gate with `ChatShellLoadingScreen` fallback (chat tone ✅) and a styled 401 error screen — but held ≥2.4s by `CHAT_MINIMUM_LOADER_MS` (C4).
- **Page load**: single-surface; ~25 lazy panels behind `Suspense`; data gated by `useStableLoadingGate`. Gaps: two bare-text fallbacks (C5), dead `Skeletons.tsx` library (C3).

### creative-app ⚠️ (minor)
- **Initial**: dead `loading.tsx`; router-null renders `StableLoadingFallback` + `CreativeRouteLoadingState` (creative tone ✅); Toaster deferred via `requestIdleCallback`; auth/data gates all render shared creative panels — no blank. Gap: no anti-FOUC theme script (C5).
- **Page load**: best-in-fleet route coverage — ~90 lazy routes each wrapped with keyword-aware `CreativeRouteLoadingState`; landing-page builder and studio are route-level code-split with Framer-shimmer skeletons inside (`builder/ux/SkeletonLoading.tsx`, respects `MotionConfig`). Note: `creative_components/skeleton-loaders.tsx` is just a CSS `SkeletonChart` used by the dashboard — the index's "Framer shimmer" attribution belongs to the builder's `SkeletonLoading.tsx`.

### crm-app ⚠️
- **Initial**: dead `loading.tsx`; real gate is `CrmCurrentUserProvider` (`CrmShellLoadingScreen` / `CrmStartupErrorState` with retry/sign-in); public signing path bypasses providers. Gap: startup panels missing `crm` ASCII tone (C2).
- **Page load**: strongest variant system — `crm-route-manifest.ts` with 72 route defs, every route resolving a `loadingVariant` (7 explicit + keyword-derived; ~40-variant union), test-enforced; lazy code-split; first-load-only loader replay (deliberate). Gap: divergent dual `crm_components` trees (C3 — largest CRM maintenance hazard).

### customer-success-app ✅ (minus dead file)
- **Initial**: dead `loading.tsx`; router-null renders `SuccessShellLoadingScreen` (success tone ✅). No auth provider — no auth-blank risk, but also no auth error/retry screen if a session becomes required.
- **Page load**: all 7 content routes lazy + Suspense with per-route-profile `SuccessRouteLoadingState` (the template implementation — retry/slow/stalled copy included); redirects covered. Minor: index route not lazy-wrapped.

### finance-app ⚠️
- **Initial**: dead `loading.tsx`; `FinanceCurrentUserProvider` gate renders `FinanceShellLoadingScreen` (finance tone ✅); `MotionConfig reducedMotion="user"` ✅.
- **Page load**: ~32 lazy routes behind `FinanceRouteAccessGate` Suspense. Gap: the duplicate-loader situation from the baseline checklist is **unchanged and user-visible** — "Opening X" (profile-based) then "Loading X" (key-based) on the same navigation (C3).

### game-app ⚠️
- **Initial**: dead `loading.tsx` — and unlike every other app, game has **no client-side fallback** (static studio shell, no router), so the dead file removes the only loader the 2026-06-26 pass credited it with. Engine concerns are moot: rendering is 2D canvas, physics is server-authoritative, no heavy engine bundle at entry.
- **Page load**: scrollspy-only navigation. Gap: simulation/import/drive calls show only disabled buttons + label text ("Running…") — no spinner/overlay/`useStableLoadingGate` while the backend call is in flight; `GameRouteLoadingState` remains stranded dead code (C3).

### legal-app ❌
- The fleet's weakest surface: shell tone at entry (`App.tsx:88-92`) and for all layout-level data loading (`Layout.tsx:47`), no root `MotionConfig`, dead `loading.tsx` ×2. The legal-toned `LegalRouteLoadingState` (6 profiles) only shows during lazy-chunk resolution of its 7 routes. Fixes are small and prescribed in C2.

### product-app ✅ (minus dead file)
- The model implementation for data-state theming: `ProductRouteDataState` renders live-region loader + content-shaped skeleton together, and forwards `loadingTheme`/`loadingConfig` to the shared `WorkspaceRouteDataState` (product tone everywhere). ~30 lazy routes, compact route cards, 5 keyword profiles + skeleton-kind switch, `MotionConfig` ✅. Only the dead `loading.tsx` ×2.

### project-management-app ✅/⚠️
- **Initial**: dead `loading.tsx`; `RootProvider` auth gate with shell loading screen *and* a proper styled auth-vs-backend error screen with retry / dev-session restore — best auth-failure handling in the fleet.
- **Page load**: ~45 routes, all lazy + Suspense-wrapped incl. index and redirects. Gaps: generic fixed stages (no per-route profiles — accepted at baseline) and missing slow/stalled/retry theme copy (C5).

### tech-app ❌
- **Initial + page load**: sandbox tone everywhere users look (C2/TL;DR 3); the `tech`-toned assets (dead `loading.tsx`, unwired `tech_components/SandboxLoadingState.tsx`) never render. ~40 routes correctly lazy; `TechPromotedRouteDataBoundary` wraps the 3 promoted routes. Entry mounts Ably + ~8 providers (C4).

---

## Status update (2026-07-05, same day): fixes 1–4 + parts of 6/8 APPLIED

Executed as Phase 5 of the [baseline checklist](../../Scrolls/checklists/LOADING_EXPERIENCES_BASELINE_CHECKLIST_2026-06-26.md):

- ✅ **Fix 1** — all 10 dead `src/app/loading.tsx` renamed to `loading.next.tsx`; 7 shims + 2 app-shell path-constant tests updated (37/37 pass).
- ✅ **Fix 2** — `check-app-loaders.mjs` now expects `loading.next.tsx` for subapps and fails on a dead plain `loading.tsx` (negative-tested); **wired into CI** (`ci.yml` "App loader conformance" in both gate jobs) and the guardrail flag flipped 🟢 LIVE.
- ✅ **Fix 3** — tech-app: added tech-toned `tech_components/PageLoader.tsx` (wraps the previously-dead local `SandboxLoadingState`), rewired `App.tsx`. tech tone now renders on entry + route loads.
- ✅ **Fix 4** — legal-app: `namespace="legal"` on both `StableLoadingFallback` sites; `loadingTheme={legalLoadingTheme}` on the layout `WorkspaceRouteDataState`. `MotionConfig` resolved N/A (shared loading family uses no motion imports; loader bar handles reduced-motion itself).
- ✅ **Fix 6 (partial)** — dead `chat_components/Skeletons.tsx` deleted (2.4s floor + text fallbacks NOT yet addressed).
- ✅ **Fix 8 (partial)** — wa-aas site spinner got `motion-reduce:animate-none`.
- Verified: `check:app-loaders` 13/13 · biome lint clean · legal/tech/app-shell `tsc --noEmit` exit 0 · `security:secrets` exit 0.

Still open from the ranked list: fix 5 (finance duplicate loader), the rest of 6 (chat 2.4s floor + a11y fallbacks), 7 (crm startup tone + dual tree), and the low-priority items in 8.

## Recommended fixes, ranked

1. **Rename `loading.tsx` → `loading.next.tsx` in the 10 subapps** and update the `<app>_components` shims. Mechanical, high leverage (streaming fallback during server phase; game-app gets a loader at all). Copy front-end's precedent.
2. **Harden `check-app-loaders.mjs`**: derive the expected loader filename from each app's `pageExtensions`; fail on a loader Next can't serve. Then update the guardrail flag docs per `update-guardrail-flag` if wiring changes.
3. **tech-app tone**: wire `tech_components/SandboxLoadingState.tsx` into `App.tsx` in place of the workspace-ui `PageLoader` (or parameterize `PageLoader` with a namespace).
4. **legal-app tone**: pass `namespace="legal"` at the two shell-toned sites; add `MotionConfig reducedMotion="user"`; copy product's `ProductRouteDataState` theming pattern for `Layout.tsx:47`.
5. **finance duplicate loader**: consolidate the 8 page-level key-based call sites onto the profile-based component (open baseline follow-up).
6. **chat**: reduce/remove the 2.4s minimum loader, give the two plain-text Suspense fallbacks `role="status"` + the shared family, delete or wire `Skeletons.tsx`.
7. **crm**: add `crm` tone to the startup panels; schedule the dual `crm_components` tree consolidation (bigger than loading, but loading files are among the diverged ones).
8. Low priority: creative anti-FOUC script, projects slow/stalled copy, game in-canvas busy state, regenerate `route-loading-types.d.ts`, remove creative's local dup panel.

## Verification & limits

- `bun run check:app-loaders` — passes 13/13 **today**, which is itself finding C1/C2's evidence of the blind spot; re-run after fix 2 to make it meaningful.
- This is a **static audit**. The dead-file finding rests on Next's documented `pageExtensions` behavior plus the repo's own precedent (front-end was explicitly renamed to `.next.tsx` for this exact reason at baseline time); recommended runtime confirmation: boot one subapp (`bun run dev:finance`), throttle, and confirm no route-level loading boundary appears before hydration.
- No Core Web Vitals / bundle-size numbers were measured. A follow-up lab pass (web-perf/Chrome DevTools against running apps) would quantify the chat 2.4s floor, tech entry weight, and creative theme flash.
