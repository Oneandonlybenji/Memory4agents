# Video / Animation Generation Providers — Comparison & Cost Research

Date: 2026-07-10
Owner lane: Creative app (`apps/creative-app`)
Companion: [../../../../knowledge-base/Scrolls/apps/Creativescrolls/strategies/creative-animation-generation-strategy-2026-07-10.md](../../../../knowledge-base/Scrolls/apps/Creativescrolls/strategies/creative-animation-generation-strategy-2026-07-10.md) · [../../../../knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-animation-generation-checklist-2026-07-10.md](../../../../knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-animation-generation-checklist-2026-07-10.md) · [../../../../knowledge-base/Scrolls/apps/Creativescrolls/reports/creative-animation-generation-inventory-2026-07-10.md](../../../../knowledge-base/Scrolls/apps/Creativescrolls/reports/creative-animation-generation-inventory-2026-07-10.md)

> **Provenance:** produced by a 13-agent research workflow (`creative-video-provider-research`, run `wf_283d0d10-b89`, 2026-07-10) — one agent per provider doing live web-search pricing verification, plus a synthesis pass. Rates verified ~July 2026; treat all dollar figures as decision-support, not contract terms, and re-check the low/medium-confidence rows (see the volatility section) before committing budget.
>
> **Two findings that feed straight back into the build:** (1) every generative provider here emits **MP4 only** — confirming the pipeline needs an MP4→GIF/WebM **transcode step** (the export engine, currently a stub, is genuinely required and not optional). (2) The **Lottie/Rive** vector layer is the right answer for email GIFs and LCP-safe SEO motion at **$0 marginal cost/asset**, and should complement — not be replaced by — generated video.

---

## Video / Animation Provider Comparison for the Creative Builder Pipeline

**Executive summary.** For wiring **one** integration behind the text-to-video / image-to-video nodes, the top recommendation is **fal.ai** as the primary generative backbone: a single API key and billing account front 1,000+ models (Veo 3.1, Kling, Luma, Wan, Hailuo, LTX, Pika, Seedance), so the pipeline can route by cost/quality per channel without per-vendor wiring, and it bills only for successful output with no idle/subscription floor. Its cheapest viable tier (Wan 2.5 at **$0.05/s ≈ $0.25 per 5s 720p clip**) is competitive with the cheapest direct vendors, while Veo 3.1/Kling give a premium path in the same integration. If you would rather have first-party ownership terms and the fastest single engine, **Runway Gen-4 Turbo** (~$0.25/5s, ~30s latency, full output ownership, high confidence) is the strongest single-vendor pick. Pair whichever you choose with a **Lottie/Rive** layer for email GIFs and LCP-safe SEO motion, and a **transcode step** (MP4→GIF/WebM) since every generative provider here emits MP4 only.

### Comparison table

| Provider | Category | API? | Best model | ~Cost / 5s 720p clip (or /image) | Max res / duration | I2V? | Commercial terms (short) | Confidence |
|---|---|---|---|---|---|---|---|---|
| **fal.ai** | aggregator | Yes | Veo 3.1 / Kling 2.5 Turbo Pro / Wan 2.5 | $0.25 (Wan @ $0.05/s) → $0.50 (Veo Fast @ $0.10/s); +audio $1–2 | 4K / 8s base, extend ~148s | Yes | Per-model "Commercial use" badge; no IP warranty; SynthID on Veo | medium |
| **Replicate** | aggregator | Yes | Kling 3.0 / Wan 2.1 / Veo | $0.50 (Kling ~$0.10/s); $0.45–$1.25 (Wan 480p→720p) | 1080p (4K via variants) / 15s (Kling) | Yes | Owner keeps output, **subject to each model's license** — verify per model | medium |
| **Runway** | video-gen (hybrid) | Yes | Gen-4 Turbo (5 cr/s = $0.05/s); Gen-4.5 $0.12/s | $0.25 (Turbo); $0.60 (Gen-4.5) | 720p default, 4K upscale / 5s or 10s | Yes | Full ownership, no attribution; standard tier data **may** train models | high |
| **Luma AI** | video-gen | Yes | Ray 3.2 | $0.30 (720p); $0.15 (540p); $1.20 (1080p) | 1080p / 5s, extend 5s blocks | Yes | Paid/API includes commercial rights, you own outputs, no watermark | medium |
| **Pika** | video-gen | Yes (via fal) | Pika 2.2 | $0.20 (720p); $0.45 (1080p) | 1080p / 5–10s | Yes | Paid/API commercial OK; free tier no commercial rights | medium |
| **Kling AI** | video-gen | Yes (**prepaid units**) | Kling 3.0 Omni | $0.14 (2.x std) → $0.42 (3.0 Omni std); 4K ~$2.10 | 4K / 10s, extend ~3min | Yes | Watermark-free on API; broad Kuaishou content license — legal review | medium |
| **MiniMax Hailuo** | video-gen | Yes | Hailuo-2.3 / -02 | $0.22–$0.27 per **6s** 768p (1 point); Fast ~$0.16–0.19 | 1080p / 10s, 25fps | Yes | Paid API grants commercial use; ToS ownership wording unpinned | medium |
| **Google Veo** | video-gen | Yes | Veo 3.1 (Standard/Fast/Lite) | Lite ~$0.25, Fast ~$0.50, Standard ~$2.00 (audio incl.) | 4K / 8s, extend ~148s | Yes | Commercial via Vertex/Gemini; **mandatory SynthID watermark** | high |
| **OpenAI Sora** | video-gen | Yes | Sora 2 / Sora 2 Pro | $0.50 (Sora 2); $1.50 (Pro 720p) | 1080p (Pro) / 4–12s, extend ~120s | Yes | You own output; **API removed 2026-09-24 (410 Gone)** — do not build | high |
| **Stability AI** | image-gen | Yes | SD3.5 / Stable Image Core | **$0.03–$0.08 / image** (no hosted video) | ~1–1.5 MP image / n/a | No (hosted) | Own outputs; Community License free < $1M rev, Enterprise above | medium |
| **LottieFiles / SVGator** | vector-lottie | Yes (library/authoring) | n/a — authored, not generated | ~$20–25/user/mo seat, **$0/asset** | Vector, any res / author-defined | No | Paid plans: full commercial + ownership; per-asset library licenses vary | medium |
| **Rive** | vector-lottie | Yes (runtime) | n/a — authored .riv | Voyager **$32/seat/mo**, **$0/clip** (video export needs Voyager+) | Vector, any res / arbitrary | No | Commercial on all tiers; MIT runtimes; you own .riv | high |

### Cost scenarios

Using the 2–3 cheapest **viable** providers per workload. All figures are marginal generation cost; no subscription floor on fal/Replicate/Runway (pay-per-use).

**(a) 100 five-second ad clips (720p)**
- **Pika 2.2 (via fal):** 100 × $0.20 = **$20**
- **fal.ai Wan 2.5** ($0.05/s): 100 × $0.25 = **$25**
- **Runway Gen-4 Turbo** ($0.05/s): 100 × $0.25 = **$25**
- (Premium reference: fal Veo 3.1 Fast no-audio ~$0.50 → **$50**; with audio ~$1.00 → **$100**)

**(b) 500 short product loops (5s, 720p, silent I2V)**
- **Pika 2.2:** 500 × $0.20 = **$100**
- **fal.ai Wan 2.5 / Runway Gen-4 Turbo:** 500 × $0.25 = **$125**
- **MiniMax Hailuo-2.3-Fast** (~$0.16–0.19 per 6s 768p): ≈ **$80–95**

**(c) 1000 generated images (still frames / hero stills)**
- **Replicate / Runway gen4_image_turbo** ($0.02/image): 1000 × $0.02 = **$20**
- **fal.ai Seedream V4** ($0.03) / **Qwen** ($0.02/MP): ≈ **$20–30**
- **Stability AI Stable Image Core** ($0.03): 1000 × $0.03 = **$30** (Ultra $0.08 → $80)

Combined monthly illustrative load (100 ad clips + 500 loops + 1000 images) on the cheapest viable stack lands around **$140–170/mo** in generation spend (e.g. fal Wan for clips $25 + loops $125 + fal images ~$20 ≈ **$170**), before any transcode/CDN cost.

### Ranked recommendation for THIS pipeline

**1) Cheapest-viable → Pika 2.2 (via fal) or fal.ai Wan 2.5.**
Pika is the single lowest per-clip rate at **$0.20/5s 720p** ($0.45 at 1080p), and because Pika's API is *already delivered through fal*, choosing it does not add a vendor — it is one fal endpoint. Wan 2.5 on fal ($0.25/5s) is a hair pricier but higher quality and same integration. Trade-off: cheapest tiers are silent MP4 with no native audio, so ad spots needing sound must step up to a premium tier; and you own the MP4→GIF/WebM transcode.

**2) Best-quality → Google Veo 3.1 (Standard) or Kling 3.0 Omni, reached through fal.**
Veo 3.1 Standard delivers cinematic quality with native synced audio (~$2.00/5s 720p, high confidence pricing) and Kling 3.0 Omni gives 4K premium motion (~$0.42/5s std, ~$2.10 4K). Trade-offs: Veo stamps a **non-removable SynthID watermark** on every output (content-disclosure implications for ads), Kling carries a broad **Kuaishou content license** worth a legal check for brand-facing work, and both are multi-minute async — pre-render only, never on the request path.

**3) Best single-integration (aggregator) → fal.ai (primary), Replicate (alternative).**
fal is the strongest consolidation play: one key spans the cheap tier (Wan/Pika), the mid tier (Kling Turbo, Luma Ray2), and the premium tier (Veo 3.1, Kling 3.0, Seedance), plus images (Seedream/Flux/Qwen at $0.02–0.04), with per-endpoint rates retrievable programmatically and billing only on success. Replicate is the equivalent alternative with output-based "Official Models" pricing (Wan 480p $0.09/s, 720p $0.25/s) but its community-model time-based billing and cold-boot idle charges make cost less predictable. Trade-off vs. going direct: aggregators add no IP warranty and inherit each model's license, so commercial rights are **per-model**, not blanket.

**Net wiring recommendation:** integrate **fal.ai** as the one generative node (covers T2V, I2V, and stills), route cheap-vs-premium by channel, and treat **Runway Gen-4 Turbo** as the fast first-party fallback if you want cleaner ownership terms for a specific ad workflow. Do **not** build on **OpenAI Sora** — the Videos API and all sora-2 models are hard-removed on **2026-09-24** (410 Gone), ~2.5 months out.

### The Lottie / vector option (LottieFiles · dotLottie · SVGator · Rive)

These are **not** generative video and **not** an aggregator — they are an authoring + hosting/runtime layer with **$0 marginal cost per asset** after a flat seat (~$20–25/user/mo LottieFiles/SVGator; **$32/seat/mo** Rive Voyager for MP4/GIF/WebM export). Prefer them over generated video whenever the asset is **UI/marketing motion rather than footage**:
- **Email GIF loops — best fit here.** Email clients don't play video; export a tiny looping GIF/WebP directly instead of generating an MP4 and transcoding it.
- **Product-page loops & hover/scroll-reactive motion — excellent.** Rive's state-machine `.riv` files are a fraction of a video/GIF's weight and infinitely scalable.
- **LCP-safe SEO motion — best-in-class.** Lottie JSON / `.riv` are a few KB of vector, so they don't block LCP the way an autoplay `<video>` or large hero raster does. Every generative provider here outputs heavy async MP4 that must be poster-guarded, compressed, and lazy-loaded, and can never be generated on the request path.

The cost is **human authoring labor** (minutes-to-hours per animation, or the credit-metered in-editor AI assist), so they don't slot into a "prompt in, clip out" automation node. Use them as the **delivery/optimization layer** for design-system and email/SEO motion, and reserve the generative provider (fal) for ad-clip and product-loop *footage*.

### Pricing volatility & verification caveats

Re-check these before committing budget or contracts — flagged low/medium confidence in the source research:

- **Replicate (medium):** rates shown per model page and "move frequently"; the $0.07–$0.25/s range and example rates (Kling ~$0.10/s, Wan 2.6 ~$0.05/s, Veo ~$0.75/s) are partly third-party (fluxnote.io, atlascloud.ai). Verify the exact model page rate at generation time. Cold-boot/idle billing on private/less-popular models can add hidden cost.
- **fal.ai (medium):** verified July 2026 rates, but per-endpoint pricing is dynamic — pull the live rate via the Platform API per endpoint rather than hardcoding. Confirm the **"Commercial use" vs "Research only"** badge per model before shipping.
- **Luma (medium):** Ray 3.2 official table (lumalabs.ai/api/pricing) is solid; **Ray 2 / Ray 2 Flash** per-clip figures ($0.45/5s 720p, ~1/3 for Flash) are third-party (eesel.ai, crazyrouter.com). fps unpublished.
- **Kling (medium):** prepaid **resource-unit** model, not pay-as-you-go — real usage needs **$700+ up front with 180-day expiry**; per-generation dollar equivalents are derived. Use a reseller (fal/Replicate) for pay-as-you-go. Latency (~1–5 min) is unofficial.
- **MiniMax Hailuo (medium):** priced in "video points" with a **6s minimum and 768p** nearest-to-720p tier — there is no exact 5s/720p SKU, so the ~$0.22–0.27 normalization is approximate. Per-second reseller quotes ($0.045/s 768p) and commercial ToS ownership wording are **not pinned to a clause** — the research explicitly rates the commercial-terms item low confidence.
- **Pika (medium):** API is fal-delivered; consumer subscription credits are a separate system — cost from the **fal per-generation** numbers, not subscription credits. Copyright ownership of output is legally unsettled.
- **OpenAI Sora (high on the blocker):** base $0.10/$0.30 per-second and the **2026-09-24 removal date** are official; the Pro resolution tiers (~$0.30–0.70/s) and Batch ~50% discount are secondary. Regardless — **do not integrate**.
- **Stability AI (medium):** image pricing verified against the 1-Aug-2025 update, but **hosted video was shut off 24 July 2025** — any "SVD video" needs self-hosting or a reseller; don't assume hosted video pricing exists.
- **Google Veo (high) & Runway (high):** the most trustworthy figures here (official docs). Still confirm Veo's discrete 4/6/8s duration rounding (a "5s" clip bills as 6s) and Runway's API-vs-subscription **separate credit pools** (API credits can't use subscription credits).

**Sources (per provider):** fal.ai — fal.ai/pricing, fal.ai/docs/documentation/model-apis/pricing, fal.ai/models/fal-ai/veo3.1, fal.ai/legal/terms-of-service. Replicate — replicate.com/pricing, replicate.com/collections/text-to-video, replicate.com/terms. Runway — docs.dev.runwayml.com/guides/pricing/, runwayml.com/pricing, runwayml.com/terms-of-use. Luma — lumalabs.ai/api/pricing, docs.lumalabs.ai/docs/video-generation. Pika — fal.ai/models/fal-ai/pika/v2.2/text-to-video, blog.fal.ai/pika-api-is-now-powered-by-fal/, pika.art/pricing. Kling — kling.ai/dev/pricing, app.klingai.com/global/dev/document-api. MiniMax — platform.minimax.io/docs/guides/pricing-video, minimax.io/news/video-generation-api. Veo — ai.google.dev/gemini-api/docs/pricing, ai.google.dev/gemini-api/docs/veo. Sora — developers.openai.com/api/docs/models/sora-2, developers.openai.com/api/docs/deprecations. Stability — platform.stability.ai/pricing, stability.ai/api-pricing-update-25. LottieFiles/SVGator — lottiefiles.com/pricing, developers.lottiefiles.com/, svgator.com/pricing. Rive — rive.app/pricing, rive.app/runtimes.