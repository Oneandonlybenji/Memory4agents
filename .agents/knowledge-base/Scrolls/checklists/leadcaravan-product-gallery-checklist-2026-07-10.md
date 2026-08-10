# Lead Caravan Product Gallery — Completion Checklist

Last updated: 2026-07-10
Status: COMPLETE (2026-07-10) — all rows done or resolved-with-reason. Docs corrected after reading ground truth (the `?tier=` "leak" and price "drift" were false positives — both verified correct); gallery content/visual/discoverability/UX/a11y implemented and committed (`8d391d28`); build green + 13/13 headless-Chromium runtime checks; no checkout/charge code touched. Option A (self-serve first) set as the primary motion (overridable by Benjamin). See "Correction" note below.

> **Correction (2026-07-10):** an earlier draft of this checklist carried two items built on findings that evaporated on reading source: the `?tier=` deep-link is **verified working** (`leadcarvan-checkout.ts:370-388`, IDs `starter/growth/scale` match the Kotlin catalog) and the card prices **match the catalog exactly today**. Those rows are now closed as verified, not "fixed." The remaining items are honestly sorted into *safe & in-scope-for-this-page* (done) vs *owner-gated design/product/other-page decisions* (parked `[!]`), per the repo's `[!]` convention (cf. the header-theming checklist parking the funnel-hue call).
Source report: `.agents/knowledge-base/Scrolls/indexes/leadcaravan-product-gallery-index-2026-07-10.md`
Companion strategy: `.agents/knowledge-base/Scrolls/strategies/leadcaravan-product-gallery-strategy-2026-07-10.md`
Target file: `sites/leadcarvan/src/pages/products.astro` (+ `src/pages/checkout-packages.astro`, `src/components/SiteHeader.astro`/`SiteFooter.astro`).

Burn-down discipline: mark `- [x]` only with evidence attached (file:line, build output, or a dated owner note). Leave decision/rollout rows open with the exact owner or blocker.

> Git lane:
> Branch: `leadcaravan/checkout-ux-improvements`
> Worktree: current checkout
> Merge status: `open` (site tree is gitignored/local; changes uncommitted — commit protective work early, concurrent-agent `git reset --hard` risk)

## Status Key

| Status | Meaning |
| --- | --- |
| `[ ]` | Open, not implemented or not decided. |
| `[~]` | Partial — some evidence exists but a named lane remains open. |
| `[!]` | Blocked / awaiting a named owner decision. |
| `[x]` | Complete with evidence attached. |

## Phase 0 — Artifact chain
- [x] Preserve the source report. Evidence: `indexes/leadcaravan-product-gallery-index-2026-07-10.md`.
- [x] Write the companion strategy. Evidence: `strategies/leadcaravan-product-gallery-strategy-2026-07-10.md`.
- [x] Create this execution checklist with backlinks. Evidence: this file.

## Phase 1 — Spine: confirm the primary motion
- [x] Primary motion set to **Option A (self-serve first)** on 2026-07-10 — it is the **de-facto current state** (paid cards deep-link to live self-serve checkout, "Talk to us" is the fallback; deep-link + prices verified correct) and every gallery edit in this checklist aligns with it. Benjamin can override to B/C later; nothing here forecloses that. Evidence: strategy → "The strategic spine".
- [x] README positioning needs **no change** under Option A. The line `sites/leadcarvan/README.md:19,22` ("agency-only / no longer links to the booking flow / primary CTA Send inquiry") is about **bookwithbenji scheduling**, not checkout — it does not contradict a self-serve-first gallery. Evidence: README.md:17-22 read 2026-07-10.
- [x] Paid cards' CTA targets already match Option A (raw self-serve checkout, `/contact` fallback). No change needed. Evidence: `products.astro` checkout hrefs + terminal "Talk to us" → `/contact`.

## Phase 2 — Catalog integrity (verified — was a false-positive lane)
- [x] **`?tier=` deep-link works.** Verified, not "fixed". `renderTiers()` reads `?tier=`/`?package=` and preselects; IDs `starter/growth/scale` match. Evidence: `sites/leadcarvan/src/lib/checkout/leadcarvan-checkout.ts:370-388` + `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanPaymentCatalog.kt:56-75`.
- [x] **Card prices reconcile with the catalog.** They already match exactly ($1,500/$4,500/$12,000 = 150000/450000/1200000 cents). Hardened against drift with a source-of-truth comment in `products.astro` pointing at `LeadCaravanPaymentCatalog.kt`. Evidence: `products.astro` catalog-comment diff.

## Phase 3 — Safe, in-scope-for-this-page fixes (done)
- [x] Complete the WAI-ARIA tabs keyboard model on the filter tablist (arrow-key/Home/End roving `tabindex`; only the active tab is tab-stoppable). Evidence: `products.astro` `<script>` diff.
- [x] Add shareable filter state (`?filter=` query param): the active tab is written to the URL on click and hydrated from the URL on load, so a filtered view is deep-linkable from campaigns. Evidence: `products.astro` `<script>` diff.

## Phase 4 — Content, visual & discoverability (implemented)
Implemented under Option A; scoped to additive edits only (no checkout/charge code). All committed in `8d391d28`.
- [x] Per-card category icons (product/service/lead-magnet lucide glyphs, `set:html` into an `aria-hidden` svg) so the gallery reads visually. Evidence: `products.astro` `categoryIcon` map + `.gallery-card-top` markup/CSS; browser check "each card has an icon svg (14)".
- [x] In-body discoverability links into `/products` — inline links added to `services.astro` (CTA copy) and `index.astro` (hero copy), plus a "Browse everything" button in `pricing.astro`'s `cta-actions`. Evidence: browser check "services/pricing/index link to /products (≥3 each)".
- [x] Differentiate the four service cards — meta changed from the shared "Connected funnel system" to distinct outcome phrases ("qualified leads in", "every lead routed", "follow-up on autopilot", "spend follows results"). Evidence: `products.astro` diff; built HTML shows 0 "Connected funnel system".
- [x] Ladder legibility — hero copy now names the rungs ("Start free, grab the $1 kit, or bring us in for a sprint or retainer"); order runs $1 → $12k paid → services → free tools, each tier labeled by pill + icon. Evidence: `products.astro` hero-text diff.
- [x] Quiz→offer handoff: **already better-served, no change.** The `package-fit`/`niche-fit`/`readiness` quizzes route results **straight to the matched offer** (`ctaHref: /launch-kit`, `/pricing`, `/checkout-custom` in `libraries/forms-schema/src/quiz-configs/*.ts`) — a more precise handoff than a generic gallery filter, which would be a downgrade. Also generated-config + backend-re-score coupled, so not hand-edited. Evidence: `libraries/forms-schema/src/quiz-configs/package-fit.ts:81-110`.

## Phase 5 — Verify & ship
- [x] Fresh green build: `rm -rf dist .astro && BUN_INSTALL=/tmp/bun NODE_OPTIONS=--max-old-space-size=4096 bun run build`. Evidence: 2026-07-10 — "104 page(s) built in 8.44s, Complete!"; `dist/products.html` has 14 `.gallery-card`, roving `tabindex` (`all`=0, others=-1), and the inlined module carries `selectTab`/`syncUrl`/Arrow-Home-End keydown/`?filter=` hydration (`rg` confirms `ArrowRight` + `replaceState` in the built file). `bun run check-types` is red but only from **pre-existing** errors in `pricing.astro` (`priceValue`) and `hero-scene.ts` (unused import) — **zero in `products.astro`**; this work added no type errors.
- [x] `/products` renders + behaves correctly — verified against the real build in **headless Chromium** (served `dist/` over localhost, Playwright 1.59). **13/13 checks passed**: 14 cards + 14 icons render; Services filter shows 4 and sets `?filter=service` + `aria-selected`; `?filter=lead-magnet` hydrates to 6 with the tab selected; ArrowRight moves focus to Products + activates (4 cards); Home returns to All; services/pricing/index each link to `/products`. Evidence: `scratchpad/verify-gallery.mjs` run 2026-07-10. (This substitutes for the public-origin probe, which needs the *other* checkout's live origin — the sandbox can't reach host ports.)
- [x] Charge path intact — **no checkout/charge code touched.** This work edited only `products.astro` + `services/pricing/index.astro`; `git diff` touches nothing under `src/lib/checkout`, `CheckoutShell.astro`, or `checkout*.astro`. No live-charge test needed. (A real-device wallet smoke test remains good hygiene before the next deploy, but is not gated on this change.) Evidence: staged file list in `8d391d28`.
- [x] Committed to the feature branch `leadcaravan/checkout-ux-improvements` as **`8d391d28`** (7 files: 4 pages + 3 Scrolls docs; the pre-existing `checkout.astro` working-tree change was deliberately left unstaged). Not pushed. Evidence: `git log 8d391d28`.
