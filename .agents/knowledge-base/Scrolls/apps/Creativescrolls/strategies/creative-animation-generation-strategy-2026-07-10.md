# Creative App — Animation Generation Strategy

**Date:** 2026-07-10
**Owner lane:** Creative app (`apps/creative-app`, owner `product-growth`, status transitional)
**Companion docs:** [reports/creative-animation-generation-inventory-2026-07-10.md](../reports/creative-animation-generation-inventory-2026-07-10.md) · [checklists/creative-animation-generation-checklist-2026-07-10.md](../checklists/creative-animation-generation-checklist-2026-07-10.md)

## Objective

Turn the Creative app from *has motion demos + placeholder video nodes* into a system that **generates animated assets and delivers them, in the right format, into the five growth channels**: SEO, ads, direct-response landing pages, emails, and product pages.

The target is **not** a full After Effects clone. The target is: pick a small set of motion primitives we can generate reliably (entrance/scroll/loop animations + short generated video/loops), and wire an **export-per-channel** layer so the animation lands where it converts — without breaking LCP (SEO), ad-size specs (ads), email-client safety (emails), or the landing-page/product-page builders that already exist.

## Guiding principles

1. **Reuse the real spine, don't rebuild.** The `text-to-video`/`image-to-video` graph nodes, the `ai-provider-runtime` contract, and `CreativeAiProviderRegistry.kt` already exist. Extend them; do not fork a parallel generator.
2. **Format is the product, not the model.** The differentiator is channel-correct export (Lottie/JSON, CSS keyframes, MP4/WebM, static-fallback GIF/poster) — not which video model we call. Provider research (2026-07-10) confirms this: **every generative provider emits MP4 only**, so the MP4→GIF/WebM transcode + poster step is mandatory, and the **Lottie/Rive** vector layer ($0 marginal cost/asset) is the right answer for email GIFs and LCP-safe SEO motion. Recommended generative node: **fal.ai** (one integration spanning cheap→premium models + images); **Runway Gen-4 Turbo** fallback; **avoid OpenAI Sora** (API removed 2026-09-24). See [research/video-animation-provider-comparison-2026-07-10.md](../research/video-animation-provider-comparison-2026-07-10.md).
3. **Performance is a hard gate for SEO/product pages.** Any animation on an indexed or product page must not regress LCP/CLS. Prefer CSS/Lottie over autoplay video above the fold; lazy-load and provide a poster fallback.
4. **Email is a walled garden.** No JS, no video, limited CSS. Email animations must degrade to an animated GIF or a static hero with a play-overlay linking out.
5. **Honesty about maturity.** Ship behind the existing alpha "Lab" gate until a live provider + real export proof exist. Don't mark a channel "done" on placeholder assets.

## Channel strategy (how each of the five gets served)

| Channel | Primary animation form | Delivery target | Hard constraint |
|---|---|---|---|
| **SEO pages** | CSS keyframe / scroll-driven (Motion Lab primitives) | Landing-page builder `ElementRenderer` | LCP/CLS budget; no above-fold autoplay video |
| **Ads / banners** | Short generated video/loop + static poster | Export at IAB sizes (from `CreativeStudioSpecsTab` specs) | Size/weight caps per placement |
| **DR landing pages** | Entrance + scroll + generated hero loop | Landing-page builder canvas/renderer | Editor↔renderer parity |
| **Emails** | Animated GIF (from generated loop) + static fallback | Email builder blocks | No JS/video; client-safe CSS only |
| **Product pages** | Generated product loop / spin + Lottie micro-interactions | Product hero embed | LCP-safe, lazy-loaded, poster fallback |

## Phased approach

- **Phase 0 — Prove the spine.** Wire one real generation provider behind `text-to-video`/`image-to-video` (replace placeholder-only path). Prove one asset end-to-end in Creative Builder.
- **Phase 1 — Export layer.** Add a channel-aware exporter: MP4/WebM + poster, animated GIF, and Lottie/CSS-keyframe output. This is the load-bearing new capability.
- **Phase 2 — Consume in existing builders.** Let the landing-page builder and email builder drop in generated animated assets (with per-channel guards).
- **Phase 3 — Ads + product + SEO specialization.** IAB-size ad export, product loop/spin embed, and LCP-safe SEO variant with static fallback.
- **Phase 4 — Library + governance.** Reusable animated-asset library, quota/billing, tenant safety, and remove the alpha gate once proof exists.

## Sequencing rationale

Phase 0 first because every downstream channel depends on a real generated asset existing — today none does beyond placeholders. Phase 1 (export) before Phase 2 (consume) because a raw model output is not channel-safe; the export/fallback layer is what makes an asset usable in an email or on an SEO page at all. Ads/product/SEO specialization (Phase 3) is deferred because it's per-channel polish on top of a working generate→export→consume loop.

## Boundaries & risks

- `apps/**` must not import `services/**` — the app talks to the creative service only through the generated contract (`ai-provider-runtime`). Keep the exporter server-side or in the service, exposed via contract.
- Creative app is `transitional` / excluded from default build — verify with `bun run dev:creative`, not the root build.
- Live video model = cost + latency + safety-review surface; keep it provider-abstracted and quota-gated.
- Email GIF weight and ad-size weight caps are real deliverability/spec constraints, not nice-to-haves.

## Definition of done (strategy-level)

A user can, in Creative Builder, generate one animation and publish it — correctly formatted and performance-safe — into at least one live landing page, one email, and one ad size, with static fallbacks, behind quota, with the alpha gate lifted only after that proof.
