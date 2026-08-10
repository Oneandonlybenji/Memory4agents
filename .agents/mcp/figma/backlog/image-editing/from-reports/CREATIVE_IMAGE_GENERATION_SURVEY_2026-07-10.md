# Creative Image Generation — Capability Survey (2026-07-10)

**Scope:** What the Creative app/service can generate images for today, mapped to five
marketing use cases: **SEO, ads, direct-response landing pages, emails, product pages.**
**Verdict:** A real, general-purpose image-generation spine exists (Creative Builder node
canvas + Kotlin job pipeline), but it is **not wired into any of the five use-case surfaces**,
and the only *proven* provider emits SVG placeholders.

---

## 1. Where the engine lives

| Layer | Path | Notes |
| --- | --- | --- |
| Frontend app | `apps/creative-app` | Module `creative-app`, owner `product-growth`, status `transitional`, excluded from default build (needs `profile:creative`). See `module-catalog.yml:56-61`. |
| Node canvas (the generator UI) | `apps/creative-app/src/app/features/creative-builder/graph-model.ts` (~1,578 lines) + `CreativeBuilderPage.tsx` | Typed nodes: `text-to-image`, `image-to-image`, `mask-inpaint`, `upscale`, `restore`, `enhance`, plus `layer-composite`, `identity-layer`, video, conditioning-control. |
| Graph-exec tests | `apps/creative-app/src/app/creative-builder-media-graph.test.ts` | Real, test-backed execution logic. |
| API contract | `apps/app-shell-app/contracts/creative/src/api-contract.ts:24-64` (types `169-283`) | Real routes: `ai/models`, `ai/generation-jobs`, `ai/generation-jobs/{recordKey}/run-provider`, `run-local-dev`, `/output`. Not a stub. |
| Provider-runtime contract | `services/creative/creative-service/ai-provider-runtime/` (`provider-runtime-contract.json` + `README.md`) | Ownership anchor only. README: *"Production HTTP execution is still intentionally owned by the backend adapter."* |
| Executable backend | `services/creative/creative-service/creative/CreativeAi*.kt` (`CreativeAiGenerationService.kt` ~843 lines, `CreativeAiProviderRegistry.kt`, `CreativeAiProviderHttpTransport.kt`) | **Kotlin package is `chat.gateway.creative`; served by the chat-gateway runtime. There is no standalone creative-service process.** Test: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeAiGenerationServiceTest.kt`. |
| Downstream asset pipeline (not generators) | `services/creative/creative-service/design-pipeline/` (WebP responsive variants), `media-management/` (R2 + asset lineage) | Real, but downstream of generation. |
| Libraries | `libraries/artifacts/schema-packs/creative/postgres/*.sql` | DB schema only — no generation code, no provider clients. |

## 2. Providers — real vs. stub

Per `provider-runtime-contract.json` and `CreativeAiProviderRegistry.kt:18-146`:

1. **`local-dev`** — real, test-backed code path, but generates deterministic **SVG placeholder**
   assets (registry line 62). The *only* model proven end-to-end (async job → persistence →
   lineage → canvas).
2. **`replicate`** (Flux Schnell, `black-forest-labs/flux-schnell`) — genuine HTTP integration:
   create prediction → poll → download bytes (`CreativeAiGenerationService.kt:264-486`,
   `CreativeAiProviderHttpTransport.kt`). Unit-tested with a fake transport. **Live execution
   never verified** — gated on unset `CREATIVE_AI_REPLICATE_API_TOKEN`. Text-to-image only, image
   media only.

**No DALL·E/OpenAI, no Stability, no Google Imagen, no Midjourney anywhere in the repo.**

Corroboration: `.agents/reports/checklists/CREATIVE_BUILDER_COMPETITIVE_CHECKLIST.md:31` —
*"no live Replicate HTTP execution was verified. The only proven model is the deterministic
local-dev image provider."*

## 3. Per-use-case coverage

None of the five surfaces call the generation API today.

| Use case | Surface | State |
| --- | --- | --- |
| **SEO** | `apps/creative-app/src/app/features/landing-page-builder/components/builder/ProjectSeoModal.tsx` | Meta-tag fields only (title/description/slug). No OG-image generation. `og:image` appears only as a static tag in demo scaffolding. |
| **Ads** | `features/creatives/studio-config.ts` (spec *validation* — dims/aspect/file-size per placement); `pages/GraphicsLabPage.tsx` (A/B "photo vs illustration" on hardcoded `initialTests` fixtures) | Two disconnected pieces, **neither generates**. Validator checks uploads but does not generate creatives sized to specs. |
| **Landing pages** | `features/landing-page-builder/` (drag-drop composer) | **Zero** references to `creative-ai` / `generation-jobs` / `ai/models`. Composer never calls the engine. |
| **Emails** | `features/email-builder/` | **Zero** references to generation endpoints. |
| **Product pages** | `graph-model.ts:411`, `creative-builder-media-graph.test.ts:147,432` | "product photo" is a sample prompt string in fixture data only. No product-image preset. Generic background-removal exists via `layer-composite`, not a preset. |

Asset attach path exists (`features/creatives/creative-linking.ts`) but no in-builder "generate"
button was found on any of the five surfaces.

## 4. Gaps (for these use cases)

1. **No live/verified production generation** — only the `local-dev` SVG placeholder is proven;
   Replicate token untested.
2. **Single provider** — no DALL·E/Stability/Imagen for redundancy or style variety.
3. **No engine↔surface integration** — landing-page & email builders cannot generate inline; user
   must round-trip through Creative Builder and manually attach.
4. **No SEO/OG-image generation** — no auto social-share image from page content.
5. **No ad-creative generation** tied to the `studio-config.ts` format specs.
6. **No product-photography preset/workflow** (background swap, shadow, lifestyle scene).

## 5. Related prior art

- `.agents/reports/checklists/CREATIVE_BUILDER_COMPETITIVE_CHECKLIST.md` (2026-06-16) — backend
  spine done, Replicate "Done" but not live-verified; explicitly scopes landing-page composer as
  *"N/A — different product"* and does **not** track SEO/ads/email/product-page integration.
- `../reports/CREATIVE_PRODUCTION_READINESS_2026-06-08.md`
- `.agents/reports/frontend-and-design/CREATIVE_COPY_GENERATION_SURVEY_2026-07-10.md` (copy sibling
  to this image survey).

**Next docs:** `../strategies/CREATIVE_IMAGE_GENERATION_STRATEGY_2026-07-10.md` and
`../checklists/CREATIVE_IMAGE_GENERATION_USE_CASE_CHECKLIST_2026-07-10.md`.
