# Creative Pillar Index — views as the currency, and the view→lift formula

> **What this is.** The second return pillar of the checklist burn-down portfolio
> (`bun run checklist:portfolio`), pricing **creative work** whose value arrives as
> *attention* (views, engagement) rather than direct transactions. Feeds
> [`creative-pillar.json`](./creative-pillar.json); the portfolio prices every asset at
> **max(revenue-pillar R, creative-pillar R)** so the two pillars form one comparable book.
> Sibling: [`REVENUE_PILLAR_INDEX.md`](./REVENUE_PILLAR_INDEX.md).

## The view→lift formula

```text
R_creative(c) = clamp( kViews · engagement · funnel · (1 − f_curve(c)) + boosts, 0, 130 )

  kViews      # prior: thousand views/month a COMPLETED asset class generates
  engagement  # quality of that attention (0..1): video 1.0 … brand-indirect 0.6
  funnel=2.8  # THE conversion coefficient: lift points per k-engaged-views/month.
              # This is the single number that says what a view is worth in the
              # same units the revenue pillar uses — calibrated so shipped ad
              # creative (~27 k-engaged-views) ≈ lead-generation work (75).
  f_curve     # same curves as the revenue pillar: threshold c², linear c, diminishing √c
```

The chain being modeled: **creative task → published asset → views × engagement → funnel →
revenue lift**. Tuning `funnel` re-prices ALL creative work against transactional work in one
move; tuning a section's `kViews`/`engagement` re-prices one asset class.

## The sections (by effective base lift = kViews·engagement·funnel)

| Section | kViews | Eng. | ≈Base | Curve | What it is |
| --- | ---: | ---: | ---: | --- | --- |
| **creative-ad-creative** | 30 | 0.9 | 76 | linear | Paid ad creative (`/new-ads` lane). Spend-backed distribution — views arrive on ship, scale with budget. |
| **creative-video-motion** | 20 | 1.0 | 56 | threshold | The animation-generation initiative (fal.ai consume layer, MP4-only), product motion, Lottie/Rive. Ships whole. |
| **creative-social-swipe** | 15 | 0.7 | 29 | linear | Organic social + the swipe-file engine — 2,898 proven `creative_swipe_items` imported from Discord de-risk every post. |
| **creative-media-pipeline** | 12 | 0.6 | 20 | threshold | The production machine: creative app, media pipeline, landing-page builder. A half-built pipeline renders nothing. |
| **creative-copy-content** | 10 | 0.8 | 22 | diminishing | DR copy passes, `/backend/creative/ai/copy`, emails. First rewrite moves conversion most. |
| **creative-brand-design** | 8 | 0.6 | 13 | diminishing | DS tokens, Figma rebuilds, hero templates, LC visual language — a quality multiplier on impressions already flowing. |

**Boosts:** algorithmic channels (YouTube/TikTok/reels/shorts) **+10**; paid/spend-backed **+12**;
swipe-file/proven-pattern **+5** (lower creative risk).

## Why max(), not sum

A checklist that is both "leadcarvan hero" (lead-generation 75) and "hero template" (brand-design
~13) isn't worth 88 — the view path IS the revenue path; summing would double-count the same
funnel. `max()` prices each asset by its strongest value story and keeps both pillars honest.

## Current-state notes that should steer tuning

- **All animation providers emit MP4-only** — the consume layer is built offline; video work is
  closer to shippable than its threshold curve implies once the provider is wired.
- **Swipe files are read-only** (no live write path) — the 2,898 items are a pattern library,
  which is why proven-pattern work gets a boost rather than a section of its own.
- **The copy feature is synchronous and separate from the media pipeline** — copy-content and
  media-pipeline genuinely are different sections, not one.
- **kViews priors are unmeasured** — no analytics loop feeds real view counts back yet. Wiring
  actual view data (pixels → this JSON) would turn the funnel coefficient from a prior into a
  measurement, which is the single highest-value tuning move available.

## How to tune

1. Edit [`creative-pillar.json`](./creative-pillar.json): `funnel` (global view-worth),
   per-section `kViews`/`engagement`/`curve`/`match`, and `boosts`.
2. Re-run `bun run checklist:portfolio` — asset rows show which pillar priced them.
3. Keep this doc's rationale in sync when a number moves.
