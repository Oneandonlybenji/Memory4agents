# Creative Image Generation — Strategy (2026-07-10)

**Basis:** `../reports/CREATIVE_IMAGE_GENERATION_SURVEY_2026-07-10.md`.
**Goal:** Turn the existing Creative Builder generation spine into image generation that actually
serves the five marketing surfaces — **SEO, ads, direct-response landing pages, emails, product
pages** — without rebuilding the engine.

## Guiding principles

1. **Reuse the spine, don't rebuild it.** The `ai/generation-jobs` contract, the Kotlin job
   pipeline, media-management/lineage, and the node graph already exist. New work is *provider
   trust* + *surface integration* + *presets* — not a new generator.
2. **Prove one real provider before adding surfaces.** Everything downstream is worthless if the
   only working model emits SVG placeholders. Verify Replicate live first (cheapest real path,
   already coded), then decide on a second provider.
3. **Presets over free-form for marketers.** Landing/email/ad/SEO/product users should not touch a
   node graph. Give them a one-click "generate" backed by a **preset** (fixed prompt scaffold +
   correct output dimensions + style) that submits a normal generation job.
4. **Generate where the asset is used.** Wire an inline "Generate image" affordance into each
   builder, writing straight into the existing asset-attach path
   (`features/creatives/creative-linking.ts`) — no manual round-trip through Creative Builder.
5. **Respect boundaries.** Backend generation stays in the chat-gateway-hosted
   `chat.gateway.creative` runtime; the frontend only speaks the
   `contracts/creative` API. No `apps/** → services/**` imports.

## Three lanes

### Lane A — Provider trust (unblocks everything)
Make at least one real (non-placeholder) provider produce a verified image.
- Verify Replicate Flux-Schnell live with a real `CREATIVE_AI_REPLICATE_API_TOKEN`
  (`CreativeAiGenerationService.kt:264-486`).
- Decide second provider: OpenAI `gpt-image-1` or Stability — only if redundancy/style variety is
  needed. Register via `CreativeAiProviderRegistry.kt` + `provider-runtime-contract.json`.
- Keep `local-dev` as the offline/test provider — do not remove it.

### Lane B — Preset layer (makes it usable per surface)
A small, declarative preset catalog that maps a use case → prompt scaffold + output spec, submitted
through the existing `ai/generation-jobs` API. Reuse `studio-config.ts` for the ad size specs.
- **SEO/OG:** 1200×630, page-title/description-seeded prompt → attach as `og:image`.
- **Ads:** one preset per placement already defined in `features/creatives/studio-config.ts`
  (e.g. Leaderboard 970×250) — generate *sized to spec* and pass the existing validator.
- **Product:** background swap / studio shadow / lifestyle scene on an uploaded product cutout
  (built on the `layer-composite` node).
- **Email / landing:** hero + inline-illustration presets at builder-native dimensions.

### Lane C — Surface integration (delivers the value)
Add an inline "Generate image" entry point to each builder, submitting a Lane-B preset job and
dropping the result into the builder via the asset-attach path.
- `features/landing-page-builder/` — image blocks + `ProjectSeoModal.tsx` OG-image button.
- `features/email-builder/` — image blocks.
- `features/creatives/` (ads) — generate-to-spec button next to the studio validator.
- Product-page flow — decide owning surface (creatives vs. a product app) before building.

## Sequencing & gate

```
Lane A (provider trust)  ──►  Lane B (presets)  ──►  Lane C (surface integration)
        gate: one real image verified end-to-end before B/C ship to users
```

Lane B preset *definitions* can be drafted in parallel with Lane A, but **no surface ships a
"Generate" button to users until Lane A proves a real image** — otherwise marketers get SVG
placeholders in production.

## Scope / non-goals

- **In:** provider verification, preset catalog, inline generate for the 5 surfaces, OG-image, ads
  sized-to-spec.
- **Out (for now):** video/voice generation, ComfyUI-class custom-node ecosystem, Midjourney,
  multi-tenant model billing. Track separately in
  `.agents/reports/checklists/CREATIVE_BUILDER_COMPETITIVE_CHECKLIST.md` scope.

## Risks

1. **Placeholder-in-prod** — mitigated by the Lane A gate.
2. **Cost/latency** — real generation is slow + metered; presets must bound size/steps and jobs run
   async (already the case).
3. **Provider secret handling** — tokens are backend-only (chat-gateway env); never expose to
   `apps/**`. See `security-secrets` skill.
4. **Ownership drift for "product pages"** — resolve owning surface before building Lane C for it.

**Execution tracker:**
`../checklists/CREATIVE_IMAGE_GENERATION_USE_CASE_CHECKLIST_2026-07-10.md`.
