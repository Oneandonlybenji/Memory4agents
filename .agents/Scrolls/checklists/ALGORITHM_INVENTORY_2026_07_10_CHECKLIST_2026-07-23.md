---
status: active
source-report: .agents/reports/strategy-and-assessments/ALGORITHM_INVENTORY_2026-07-10.md
source-basename: ALGORITHM_INVENTORY_2026-07-10.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/ALGORITHM_INVENTORY_2026_07_10_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# ALGORITHM_INVENTORY_2026_07_10 — execution checklist

Source report: `ALGORITHM_INVENTORY_2026-07-10.md` (`.agents/reports/strategy-and-assessments/ALGORITHM_INVENTORY_2026-07-10.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Inventory — WA-AAS Monorepo — sections: What counts as an "algorithm" here; Executive summary; services/ — Kotlin backend; apps/ — Next.js/React frontends; libraries/; scripts/ + launch/ + tool/ + server-launcher/ — build/tooling; sites/, design_system/, env/, SQL — low density; Cross-cutting observations & consolidation candidates.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/ALGORITHM_INVENTORY_2026-07-10.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Executive summary

- [ ] Assess & close: **~150 distinct algorithms** across the repo. Density is heavily concentrated in **`services/` (Kotlin backend)** and **`apps/` (frontend)**; `libraries/game` and `services/game` are the single richest algorithmic surfaces.
- [ ] Assess & close: **`libraries/`, `sites/`, `design_system/`, `env/`, and SQL are low-density** — a handful of genuine algorithms each.
- [ ] Assess & close: **No topological sort / cycle detection in the build tooling** (the import graph is built but never analyzed for cycles) — the only real topological sort in the repo is Kahn's algorithm in the **creative-builder** frontend.
- [ ] Assess & close: **Duplicated logic worth consolidating:** glob→regex is reimplemented ~3× in boundary checkers; a simplified-cron engine exists twice (tech-app + project-management-app); `normalizePhoneDigits` is copy-pasted across 3 chat-app files; two hand-rolled YAML mini-parsers for `boundaries.yml`.

### Phase 3 — services/ — Kotlin backend

- [ ] Assess & close: **Merchant fee/margin engine** — `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantFeeService.kt:38` — *finance/pricing*. Percent-of-amount (BigDecimal, HALF_UP to cents) + fixed cents; margin = sell − buy.
- [ ] Assess & close: **Payout reserve holdback + next-payout scheduler + transition guard** — `.../finance/FinanceMerchantPayoutService.kt:38` — *finance/pricing + scheduling*. Percent holdback; daily/weekly/monthly UTC next-due math with month-length clamping; payout-lifecycle state machine mirroring Stripe.
- [ ] Assess & close: **Merchant balance from ledger** — `.../finance/FinanceMerchantLedgerRepository.kt:81` — *finance/pricing*. Reduces ledger sums into available/reserved/pending by entry type & direction.
- [ ] Assess & close: **Trial balance + account roll-forward** — `.../finance/FinanceAccountingSupport.kt:23` — *finance/pricing*. Double-entry: groups posted/locked journal lines by account; debit/credit/net honoring normal balance; period-partitioned roll-forward.
- [ ] Assess & close: **Stripe webhook signature verification** — `.../finance/FinanceStripeWebhookVerifier.kt:66` — *crypto/hashing*. HMAC-SHA256 over `t.body`, constant-time, timestamp replay window.
- [ ] Assess & close: **Canonical idempotency hash** — `.../finance/FinanceService.kt:4254` — *crypto/idempotency*. SHA-256 over canonical event string.
- [ ] Assess & close: **Fixed-window rate limiter** — `.../http/ratelimit/ApiRateLimiter.kt:46` — *retry/rate-limit*. Pluggable in-memory/Redis store, fail-open/closed, retry-after, SHA-256-hashed client keys.
- [ ] Assess & close: **Square webhook verification** — `.../integrations/square/SquareWebhookVerifier.kt:12` — *crypto/hashing*. HMAC over `notificationUrl + body`.

### Phase 4 — apps/ — Next.js/React frontends

- [ ] Assess & close: **Subscription payment-provider resolution** — `apps/app-shell-app/src/lib/checkoutProvider.ts:25` — *state-machine*. Normalizes requested + configured provider but collapses all to production `whop`, recording `ignoredProvider` for telemetry. ⚠️ Name implies dynamic selection; logic is an override-collapse policy.
- [ ] Assess & close: **Checkout provider panel dispatch** — `apps/app-shell-app/src/app/components/checkout/CheckoutProviderPanel.tsx:72` — *route-parsing*. Maps provider discriminant → 1 of 5 lazily-imported panels.
- [ ] Assess & close: **Checkout amount/charge computation** — `apps/app-shell-app/platform/checkout-core/src/checkout-core.ts:77` — *finance/pricing*. `resolveAmountPayload`, `walletAmountCents:111`, `selectedTierAmount:66`, `collectUtm:139`, `buildChargeRequest:153`. Money-in-cents + min/max bounds validation.
- [ ] Assess & close: **Fuzzy command ranking** — `apps/app-shell-app/platform/app-shell/src/commands/shellCommandContract.ts:132` — *matching/ranking*. Tiered scoring (exact 100 / prefix 80 / substring 55 / keyword 45–35 / desc 20) + availability penalty + priority bias.
- [ ] Assess & close: **FNV-1a rollout hashing** — `apps/app-shell-app/platform/app-shell-sdk/src/featureFlagHash.ts:16` — *matching/transform*. FNV-1a of `flagKey::userId` mod 100 for stable percentage rollout.
- [ ] Assess & close: **Flag evaluation precedence engine** — `apps/app-shell-app/platform/app-shell-sdk/src/featureFlagRules.ts:86` — *state-machine*. base → first-matching plan/role/region rule → rollout gate; fails closed without stable user ID.
- [ ] Assess & close: **Sidebar nav grouping + active-section resolution** — `apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx:145` — *tree/graph*. Map-based grouping; active state via path-prefix matching.
- [ ] Assess & close: **Dynamic route matcher** — `apps/app-shell-app/contracts/platform/src/route-contracts.ts:57` — *route-parsing*. Segment-wise dynamic route matching.

### Phase 5 — libraries/

- [ ] Assess & close: **1D parametric pose blend** — `src/animation/blend-tree.ts:59` — *interpolation*. Sort blend nodes, bracket, lerp; clamp outside range.
- [ ] Assess & close: **N-pose weighted blend** — `src/animation/blend-tree.ts:122` — *aggregation*. Weighted average; rotation uses **circular mean** (weighted cos/sin → atan2).
- [ ] Assess & close: **Keyframe skeletal sampler** — `src/animation/skeletal-animation.ts:77` — *interpolation*. **Binary search** for bracketing keyframe; shortest-arc angle lerp.
- [ ] Assess & close: **Animation state machine** — `src/animation/animation-controller.ts:75` — *FSM*. Param-driven states with declaration-ordered transitions.
- [ ] Assess & close: **Forward-kinematics skeleton resolve** — `src/animation/skeleton.ts:64` — *hierarchy*. Memoized recursive parent-chain composition.
- [ ] Assess & close: **Fixed-timestep render loop** — `src/core/render-loop.ts:60` — *scheduling*. Accumulator integrator with backlog clamp + render alpha.
- [ ] Assess & close: **World state reconciliation + interpolation** — `src/binding/world-renderer.ts:38` — *reconciliation*. Set-membership diff of server bodies + per-body lerp.
- [ ] Assess & close: **Networked body interpolation** — `src/binding/body-view.ts:56` — *interpolation*. Shortest-arc angle interpolation.

### Phase 6 — scripts/ + launch/ + tool/ + server-launcher/ — build/tooling

- [ ] Assess & close: **Import-graph builder + resolver** — `scripts/generate-import-graph.ts:986` — *graph-construction*. Walks monorepo, parses tsconfig `paths`, ts-morph resolves every import (relative → alias → workspace-package → external), weighted per-direction edges, community layout. ⚠️ No cycle detection.
- [ ] Assess & close: **check-boundaries.mjs** — `scripts/quality/check-boundaries.mjs:150` — *glob/boundary-match*. Compiles boundary globs → anchored regex; resolves relative specifiers; JSON allowlist; git-diff scoping.
- [ ] Assess & close: **check-boundaries-yml.mjs** — `scripts/quality/check-boundaries-yml.mjs:35` — *glob/boundary-match*. ⚠️ Second independent impl of the same check.
- [ ] Assess & close: **check-backend-boundaries.mjs** — `scripts/quality/check-backend-boundaries.mjs:120` — *glob-match + parse*. Kotlin Spring route extraction + ownership boundary.
- [ ] Assess & close: **check-app-service-boundaries.mjs** — `scripts/quality/check-app-service-boundaries.mjs:159` — *glob/boundary-match*.
- [ ] Assess & close: **check-index-accuracy.mjs** — `scripts/quality/check-index-accuracy.mjs:158` — *link-check*. Extracts internal markdown links, resolves vs disk, rates 🟢≥0.95 / 🟡≥0.70 / 🔴<0.70, rewrites `.agents/INDEX.md`. The canonical badge source.
- [ ] Assess & close: **check-memory.mjs** — `scripts/quality/check-memory.mjs:46` — *link-check*. Validates the memory tree + link targets.
- [ ] Assess & close: **memory-refresh (MEMORY.md generator)** — `services/project-management/project-mangement-service/memory-refresh/src/index.js:226` — *aggregation + codegen*. Parses `module-catalog.yml`, file-counts layers, regenerates `.agents/MEMORY.md` preserving a manual-notes block.

### Phase 7 — sites/, design_system/, env/, SQL — low density

- [ ] Assess & close: **WCAG contrast + OKLCH→sRGB conversion** — `design_system/scripts/check-token-contrast.mjs:97` — *token/color*. Full OKLab→LMS→linear-sRGB matrix transform + WCAG luminance/contrast; fails build below 4.5:1. Most substantial algorithm in these layers.
- [ ] Assess & close: **Recursive DTCG token-tree flatten + validation** — `design_system/scripts/generate-design-tokens.mjs:104` — *token/color*. Recursive descent with inherited `$type`, metadata validation, per-file bucketing.
- [ ] Assess & close: **CSS color-function tokenizer** — `design_system/scripts/tokenize-app-css.mjs:40` — *token/color*. Nested-paren-aware regex.
- [ ] Assess & close: **Weighted quiz scoring + bucketing** — `sites/leadcarvan/public/quiz-engine.js:67` — *scoring*. (Backend re-scores authoritatively.)
- [ ] Assess & close: **Lead-value estimation heuristic** — `sites/leadcarvan/public/form-engine.js:136` — *pricing*. Budget × timeline close-likelihood — an ad-platform bidding signal, not a billing figure.
- [ ] Assess & close: **JSON-LD @graph structured-data builder** — `sites/yourhvacinfo/src/lib/site.mjs:331` (+ yoursolarinfo) — *structured-data*. Conditional schema.org `@graph` with `@id` cross-linking.
- [ ] Assess & close: **Booking slot-grid grouping** — `sites/bookwithbenji/public/booking-engine.js:123` — *client-side*. Locale-aware per-day bucketing; slot availability is server-side.
- [ ] Assess & close: **Property-valuation & cabinet-price estimators** — `sites/_starter-template/.../OfferTool.tsx:78`, `.../Estimator.tsx:85` — *pricing*. Meatiest calculators, but they live in the **generator template**, not deployed sites.

### Phase 8 — Cross-cutting observations & consolidation candidates

- [ ] Assess & close: **glob→regex reimplemented ~3×** — `check-boundaries.mjs`, `check-boundaries-yml.mjs`, and the import-graph walker, with subtly different `**`/`*` handling.
- [ ] Assess & close: **Simplified-cron engine duplicated** — `apps/tech-app/src/lib/cronScheduler.ts` and `apps/project-management-app/src/app/lib/recurringSchedule.ts`.
- [ ] Assess & close: **`normalizePhoneDigits` copy-pasted** across 3 chat-app files.
- [ ] Assess & close: **Two hand-rolled YAML mini-parsers** for `boundaries.yml`; three for `module-catalog.yml`.
- [ ] Assess & close: **Checkout "provider selection"** (`checkoutProvider.ts`) is a hard-pin to `whop` with legacy-provider suppression, despite a name implying dynamic selection — a naming/intent mismatch worth flagging.
- [ ] Assess & close: **No topological sort / cycle detection in build tooling** — the import graph is built but never analyzed; the only Kahn's-algorithm topsort in the repo is the creative-builder frontend DAG.
- [ ] Assess & close: **Content-hashing (SHA-256) appears in exactly 3 tooling spots** — migration duplicate detection, agents-context R2 sync, site crawlers. No general build-artifact hash cache.

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/ALGORITHM_INVENTORY_2026-07-10.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
