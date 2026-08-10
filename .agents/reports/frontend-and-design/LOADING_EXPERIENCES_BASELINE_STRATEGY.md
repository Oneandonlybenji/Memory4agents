# Loading Experiences — Baseline Uniformity Strategy

> Goal: every app surface under `apps/**` presents the **same loading experience at a
> defined baseline**, so a user moving between CRM, Chat, Finance, Projects, etc. sees a
> consistent shell skeleton, shader loader bar, ASCII tone, stage cadence, and
> slow/stalled behavior — differing only in workspace name/tone and (optionally) richer
> route-aware copy layered on top.
> Companion to [`LOADING_EXPERIENCES_INDEX.md`](./LOADING_EXPERIENCES_INDEX.md). Dated 2026-06-26.

## 1. What "baseline" means (the contract)

Every app's top-level `src/app/loading.tsx` MUST render the shared
**`WorkspaceSubAppLoading`** (`@wa-aas/app-shell`) with, at minimum:

| Requirement | Baseline value |
|---|---|
| Shell skeleton | sidebar (brand + workspace card + 6 nav skeletons) + header skeleton |
| Workspace identity | `workspaceName` + single-letter `initial` + `namespace` (tone) |
| Route card | eyebrow + title + description + 3 items + 3 stages |
| Loader bar | `WorkspaceLoaderBar`, tone from namespace, honors `prefers-reduced-motion` |
| ASCII background | `WorkspaceLoadingAsciiPattern`, tone from namespace |
| Stage cadence | 800ms (`ROUTE_LOADING_STAGE_MS`) |
| Anti-flash gating | `useStableLoadingGate` (150ms delay / 400ms min / 4s slow / 12s stalled) |
| Slow + stalled + retry | present and wired |
| A11y | `aria-busy`, `role="status"`, live region, reduced-motion |

**Route-aware copy is REQUIRED (decided 2026-06-26).** Every app must ship
keyword-aware copy/stages in the CRM/Product/Customer-Success/Tech style — the generic
3-stage card is **not** an acceptable endpoint. This raises finance, legal, game, and
creative to that bar (see Phase 1). Layout-matched content skeletons remain an optional
enhancement on top. Route-aware configs must not change the shell, bar, tone tokens, or cadence.

## 2. Conformance matrix (today)

| App | Top-level loader | Tone/namespace | Route-aware config | Gating wired | Gap to baseline |
|---|---|---|---|---|---|
| app-shell-app | ✅ (owns system) | shell | ✅ presets | ✅ | — (reference impl) |
| crm-app | ✅ | crm | ✅ 49+11 | ✅ | — |
| product-app | ✅ | (default?) | ✅ 5 + skeleton | ? | verify namespace/tone set |
| customer-success-app | ✅ | (default?) | ✅ keyword | ✅ | verify tone; reconcile extra spinner fallback |
| tech-app | ✅ | (default?) | ✅ pathname meta | ? | verify namespace/tone set |
| project-management-app | ✅ | (default?) | partial (fixed stages) | ? | confirm gating + tone |
| chat-app | ✅ | (default?) | ✅ variants | ? | confirm tone; pulse skeletons unshared |
| creative-app | ✅ | creative | shimmer skeletons only | ? | no route-card config; confirm gating |
| finance-app | ✅ | (default?) | ❌ generic | ? | **below baseline** — generic stages only |
| legal-app | ✅ | (default?) | ❌ generic | ? | **below baseline** — generic stages only |
| game-app | ✅ | game | ❌ generic | ? | **below baseline** — generic stages only |
| front-end | ❌ none | — | ❌ | ❌ | **no loading UX at all** |

"?" = the shared component likely provides it, but each app passes its own props; must be
verified per app during Phase 0. The matrix is the burn-down target.

## 3. Strategy — five phases

### Phase 0 — Freeze the contract (do first)
- Codify Section 1 as a typed **`WorkspaceSubAppLoadingProps` baseline preset** in
  `@wa-aas/app-shell` (or a thin `createSubAppLoading({ workspaceName, initial, namespace, description })`
  helper) so apps can't drift on bar/tone/cadence/gating — those become defaults, not per-app props.
- Add a **conformance unit test** template (app-shell already has `workspace-subapp-loading.test.ts`,
  `loading.test.ts`, `SuccessRouteLoadingState.test.ts`, `ProductRouteLoadingState.test.ts` as models)
  asserting: renders shell skeleton, has loader bar, 3 stages, role=status, gating present.
- Decision needed (see §6 Q1): keep the duplicate `<app>_components/loading.tsx` files or collapse to one.

### Phase 1 — Close the hard gaps
1. **front-end**: add `src/app/loading.tsx`. Decided: **lightweight, same-family** variant —
   branded spinner + shader bar + tone, **no heavy sidebar/header shell skeleton** (a sidebar
   skeleton on a public marketing page reads wrong). Reuse the `PublicStartupLoading` pattern from
   app-shell or a compact `WorkspaceRouteLoadingScreen`. It must share the bar/tone/gating so it
   reads as the same family, just without the workspace chrome.
2. **finance / legal / game** (and **creative**, which today only has shimmer skeletons, no
   route card): add a CRM/Product-style **route-keyword–aware config** — not just the generic
   3-stage card. Each needs proper `namespace`/tone plus a set of keyword profiles (≈5–10 per app)
   so loading copy matches the route. This is now mandatory baseline work, not optional.

### Phase 2 — Normalize tone + identity
- Ensure **every** app passes `namespace` so the ASCII pattern and shader bar pick the right
  tone (chat/creative/crm/finance/game/projects/sandbox/tech/shell). Several apps currently rely
  on defaults — audit and set explicitly.
- Standardize `loadingBarVariant`: decide whether non-creative apps keep `default` or all move to
  `creative` (§6 Q3). Today chat/crm/product/projects use `creative` regardless of app.

### Phase 3 — De-duplicate and converge idioms
- Collapse the duplicate `src/app/loading.tsx` ↔ `<app>_components/loading.tsx` pairs (chat,
  creative, finance, legal, product, projects, customer-success) per the Phase-0 decision.
- Decide policy for **content skeletons** (chat `Skeletons.tsx` pulse vs creative
  `skeleton-loaders.tsx` Framer shimmer): pick one shimmer implementation, promote to a shared
  `@wa-aas/ui` skeleton kit, and have both apps consume it. Baseline shell stays the shader/ASCII
  system; content skeletons become a single shared idiom on top.

### Phase 4 — Lock it in (guardrail)
- Add a **repo check** (extend `check:repo-structure` or a lint rule) asserting every Next app under
  `apps/*` has a `src/app/loading.tsx` that imports the shared loader. This prevents regressions like
  front-end's gap.
- Update the relevant guardrail doc flag per `update-guardrail-flag` skill when the check goes live.

## 4. Suggested sequencing / effort

| Phase | Effort | Risk | Notes |
|---|---|---|---|
| 0 contract + preset | Moderate | low | one shared helper + test template |
| 1 front-end + finance/legal/game | Moderate | low | 4 apps, mechanical once preset exists |
| 2 tone/identity audit | Light | low | prop audit, 12 apps |
| 3 de-dup + skeleton kit | Moderate–Heavy | med | touches shared `@wa-aas/ui`; coordinate |
| 4 guardrail | Light | low | one check + flag update |

## 5. Verification (per the `verify` skill)
- Per app touched: `bun run lint`, `bun run check-types`, app-local `test` (the
  `*loading*.test.ts` files), and a visual check via `/run`.
- Shared-component changes (`@wa-aas/app-shell`, `@wa-aas/ui`): widen to
  `bun run check:repo-structure` and the broader `qa:fast` since many apps consume them.
- Confirm `prefers-reduced-motion` still disables the shader on every surface.

## 6. Decisions

**Resolved (2026-06-26):**
- **Route-aware copy is required everywhere** (was Q4). Generic 3-stage card is not an acceptable
  endpoint; finance/legal/game/creative get keyword profiles. Drives mandatory Phase 1.2 work.
- **front-end = lightweight, same-family** (was Q2). Branded spinner + bar + tone, no shell skeleton.

**Still open (need owner input):**
- **Q1 — duplicate loaders:** delete `<app>_components/loading.tsx` and keep only
  `src/app/loading.tsx`, or are the duplicates load-bearing (imported elsewhere)? Grep before deleting.
- **Q3 — loader bar variant:** standardize all apps on `creative`, or keep `default` for
  non-creative workspaces and reserve `creative` for creative/chat? Affects "looks the same" literally.

## 7. Recommended first move
Phase 0 + the front-end gap (Phase 1.1) together: they give the contract, the test template, and
close the only app with *zero* loading UX — the highest-visibility inconsistency — before the
broader route-aware sweep across finance/legal/game/creative.
