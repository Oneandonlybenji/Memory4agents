# Hugging Face Model Integration Recommendations

Status date: 2026-06-06

Scope: Creative app model candidates for assets, media, objects, creative review, Writers Room, Marketing Content, audience/campaign planning, reporting, landing-page builder, and publish support.

Sources checked:

- Hugging Face model pages and task search/API results for text generation, sentence similarity, reranking, text-to-image, image-to-image, image segmentation, image-to-text, text-to-video, speech-to-text, and text-to-speech.
- Current Creative app route registry, local surfaces, and completion checklist evidence.

Required safety gate:

- Execute `apps/creative-app/scrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md` before any model-backed Creative workflow is enabled for production users, public publishing, generated media persistence, or external messaging.

## Recommendation Summary

Use a model portfolio, not a single model. Creative needs low-latency text and search, high-quality image generation/editing, utility vision, async video, and media compliance/safety.

Priority order:

1. Complete the Creative AI red-team checklist for the intended launch surface.
2. Build a backend-owned `creative-ai` provider layer first.
3. Add embeddings and reranking for asset/template/search intelligence.
4. Add text generation for briefs, campaign variants, landing-page sections, and Writers Room.
5. Add image generation/editing and utility vision for asset workflows.
6. Add async video and audio as job-backed studio workflows.
7. Add moderation/safety gates before user-facing generation is broadly exposed.

## Model Stack

| Capability | Recommended model(s) | Creative app fit | Notes |
| --- | --- | --- | --- |
| Copy, briefs, campaign planning, structured JSON | `Qwen/Qwen3-8B`, fallback `openai/gpt-oss-20b`, optional `meta-llama/Llama-3.1-8B-Instruct` | Writers Room, Campaign Wizard, Marketing Content workflows, landing-page copy generation, Reporting summaries | `Qwen/Qwen3-8B` is the best default for cost/control: Apache-2.0, 32k context, 100+ languages, reasoning/tool use. Use `gpt-oss-20b` for heavier strategy/agent tasks if GPU budget allows. |
| Search, memory, recommendations | `BAAI/bge-m3` plus `BAAI/bge-reranker-v2-m3`; Apache-only alternative `Qwen/Qwen3-Embedding-0.6B` / `Qwen/Qwen3-Reranker-0.6B` | Asset search, Swipe File, Recreate library, template search, related-record recommendations, campaign/creative similarity | `bge-m3` is strong for hybrid retrieval and long multilingual documents. Pair with reranking for final ordering. |
| Text-to-image | `black-forest-labs/FLUX.1-schnell`, `Qwen/Qwen-Image`, `Tongyi-MAI/Z-Image-Turbo` | Creative Studio generation, asset concepts, landing-page hero drafts, ad variants | Default to `FLUX.1-schnell` for commercial-friendly quick generation. Use Qwen-Image when text inside images/posters matters. |
| Image editing | `Qwen/Qwen-Image-Edit-2509`, `black-forest-labs/FLUX.1-Kontext-dev` for evaluation only | Product + scene edits, poster text edits, multi-image composition, asset variation, landing-page image cleanup | Qwen-Image-Edit is the better production candidate because of Apache-2.0 and multi-image editing. Keep license checks on any FLUX dev/Kontext workflow. |
| Background removal / masks | `ZhengPeng7/BiRefNet`, `CIDAS/clipseg-rd64-refined`, optional `briaai/RMBG-2.0` with license review | Asset Library, product cutouts, object library, landing-page builder image tools | Prefer MIT/Apache models for production. RMBG-2.0 is strong but its default access terms are non-commercial. |
| Vision captioning and tagging | `Qwen/Qwen2.5-VL-7B-Instruct`, `Salesforce/blip-image-captioning-large`, `google/siglip-so400m-patch14-384` | Asset alt text, auto-tags, brand compliance, duplicate/near-duplicate detection, template/asset indexing | Use Qwen2.5-VL for richer asset understanding; use BLIP/SigLIP for cheaper batch captioning/tagging. |
| OCR / design extraction | `rednote-hilab/dots.ocr`, `rednote-hilab/dots.mocr`, `PaddlePaddle/PP-OCRv5_*` | Recreate library, competitor creative extraction, landing-page screenshot-to-structure, ad text extraction | Keep this separate from generation; OCR output should become reviewed structured metadata. |
| Video generation | `Wan-AI/Wan2.2-TI2V-5B-Diffusers`, `Wan-AI/Wan2.1-T2V-14B-Diffusers`, `Lightricks/LTX-2.3` | Motion/video studio, social post variants, image-to-video, short ad concepts | Make this job-backed only. Wan has Apache-2.0 options; LTX has strong current adoption but heavier deployment requirements and license review. |
| Speech to text | `openai/whisper-large-v3-turbo` | Camera Capture, Video Editor, captions, transcript-to-copy, searchable media | Good first audio model because it is already supported through Transformers pipelines. |
| Text to speech / voiceover | `hexgrad/Kokoro-82M`, `Qwen/Qwen3-TTS-12Hz-1.7B-*`, `ResembleAI/chatterbox` | Voiceover previews, script readbacks, short social video narration | Start with Kokoro for cheap fast preview voice. Gate cloning/custom voices behind consent and policy checks. |
| Safety / moderation | `Falconsai/nsfw_image_detection`, `Marqo/nsfw-image-detection-384`, text classifier via small Qwen/Llama prompt or a dedicated classifier | Upload preflight, generation output review, public publish gates, asset ingestion | Run safety before persistence and before public publish. Store only labels/scores, not raw tenant content in telemetry. |

## Surface Map

### Assets / Media / Objects

Add background removal, captioning, OCR, embeddings, and safety first. This creates immediate value without needing a full generative UI:

- Auto-caption and alt text for uploaded assets.
- Search by visual/content meaning, not just filename.
- Detect duplicate or near-duplicate creative assets.
- Background removal and foreground masks for product/object assets.
- Safety classification before assets can be published.

Recommended first models: `BAAI/bge-m3`, `BAAI/bge-reranker-v2-m3`, `Qwen/Qwen2.5-VL-7B-Instruct`, `ZhengPeng7/BiRefNet`, `Falconsai/nsfw_image_detection`.

### Creatives / Review Studio

Add model-backed assistance around existing upload/review/validation instead of replacing the workflow:

- Generate variant concepts from campaign objective, placement, and brand theme.
- Generate asset compliance notes for selected placement specs.
- Generate captions/headlines/CTA variants.
- Create image variants or edits from existing assets.
- Convert successful variants into persisted Creative records with model metadata.

Recommended first models: `Qwen/Qwen3-8B`, `FLUX.1-schnell`, `Qwen/Qwen-Image-Edit-2509`, `Qwen/Qwen-Image`.

### Writers Room / Marketing Content

These are currently preview/local-state surfaces, so they are good candidates for low-risk text model integration:

- Brainstorm concepts by lane.
- Turn concepts into platform-specific captions.
- Generate creator briefs, seeding notes, outreach copy, workflow node descriptions, and schedule suggestions.
- Summarize selected campaign/asset context into a reusable creative brief.

Recommended first model: `Qwen/Qwen3-8B`, with `openai/gpt-oss-20b` as a higher-cost strategy model if needed.

### Landing Page Builder

Model integration should stay structured and reviewable:

- Generate page sections from a brief into typed builder elements, not raw HTML.
- Generate hero copy, FAQ, testimonials, pricing copy, CTA variants, and legal-safe placeholders.
- Generate image prompts from the builder's section structure.
- OCR/screenshot extraction for Recreate-to-builder flows.
- Safety-check generated assets before publish.

Recommended first models: `Qwen/Qwen3-8B`, `Qwen/Qwen-Image`, `Qwen/Qwen-Image-Edit-2509`, `BAAI/bge-m3`, OCR model.

### Audience Builder / Reporting / Data

Avoid claiming predictive truth unless the runtime data supports it. Use models for explanation and workflow assistance first:

- Explain audience overlap and forecast assumptions.
- Generate campaign experiment hypotheses.
- Summarize reporting changes and anomaly candidates.
- Rank related assets/campaigns by embeddings.

Recommended first models: `Qwen/Qwen3-8B`, `BAAI/bge-m3`, `BAAI/bge-reranker-v2-m3`.

## Architecture Requirements

Do not call Hugging Face directly from Creative frontend components.

Minimum backend contract:

- `POST /backend/creative/ai/jobs` to create generation/analysis jobs.
- `GET /backend/creative/ai/jobs/{id}` for job status and output metadata.
- `POST /backend/creative/ai/moderation` for upload/generation safety checks.
- Persist `provider`, `modelId`, `modelVersion` or revision, `inputAssetIds`, `outputAssetIds`, `status`, `costEstimate`, `durationMs`, `safetyLabels`, and `tenant/workspace scope`.
- Keep prompts, raw tenant content, and provider errors out of analytics telemetry.
- Store generated binary outputs through existing Creative asset storage, then reference public-safe asset-map URLs for published pages.

Deployment split:

- Text, embeddings, reranking, image captioning: synchronous or short async jobs.
- Image generation/editing: async jobs with progress, cancellation, retry, and moderation.
- Video/TTS/ASR: async jobs only.
- Heavy models should run through Hugging Face Inference Endpoints or a separate GPU worker, not the Next app runtime.

## Implementation Phases

### Phase 1: Intelligence Foundation

- Add model provider registry and server-only `HF_TOKEN` env handling.
- Add embedding pipeline for assets, templates, swipe-file/recreate records, and landing-page projects.
- Add reranked search in Assets/Templates/Recreate.
- Add model metadata tables or Creative runtime records.

### Phase 2: Text Assistance

- Add Writers Room concept generation.
- Add Campaign Wizard brief/headline/CTA generation.
- Add Marketing Content caption/outreach generation.
- Add Landing Page Builder typed section generation.

### Phase 3: Vision Utilities

- Add auto-captioning, OCR extraction, background removal, and safety scans for uploaded assets.
- Add publish gate checks that fail closed on unsafe or unreviewed generated media.

### Phase 4: Generative Media

- Add text-to-image and image-editing jobs.
- Add Review Studio variant generation.
- Add image-to-video/text-to-video only after job queue, cost controls, and moderation are proven.

## Licensing / Risk Notes

- Prefer Apache-2.0, MIT, or clearly commercial-friendly models for production defaults.
- Treat FLUX dev/Kontext and RMBG-2.0 as license-review candidates before production use.
- Store per-output provenance and do not allow generated media to publish without a model/version/safety record.
- Voice cloning and custom voice TTS require explicit consent UX and backend audit records.
- Any user-facing generation should have rate limits, cost caps, failure telemetry, and a visible review step before publish.

## Source Links

- `Qwen/Qwen3-8B`: https://huggingface.co/Qwen/Qwen3-8B
- `openai/gpt-oss-20b`: https://huggingface.co/openai/gpt-oss-20b
- `meta-llama/Llama-3.1-8B-Instruct`: https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct
- `BAAI/bge-m3`: https://huggingface.co/BAAI/bge-m3
- `BAAI/bge-reranker-v2-m3`: https://huggingface.co/BAAI/bge-reranker-v2-m3
- `Qwen/Qwen3-Embedding-0.6B`: https://huggingface.co/Qwen/Qwen3-Embedding-0.6B
- `black-forest-labs/FLUX.1-schnell`: https://huggingface.co/black-forest-labs/FLUX.1-schnell
- `black-forest-labs/FLUX.1-dev`: https://huggingface.co/black-forest-labs/FLUX.1-dev
- `Qwen/Qwen-Image`: https://huggingface.co/Qwen/Qwen-Image
- `Qwen/Qwen-Image-Edit-2509`: https://huggingface.co/Qwen/Qwen-Image-Edit-2509
- `Wan-AI/Wan2.1-T2V-14B-Diffusers`: https://huggingface.co/Wan-AI/Wan2.1-T2V-14B-Diffusers
- `Lightricks/LTX-2.3`: https://huggingface.co/Lightricks/LTX-2.3
- `ZhengPeng7/BiRefNet`: https://huggingface.co/ZhengPeng7/BiRefNet
- `briaai/RMBG-2.0`: https://huggingface.co/briaai/RMBG-2.0
- `Salesforce/blip-image-captioning-large`: https://huggingface.co/Salesforce/blip-image-captioning-large
- `Qwen/Qwen2.5-VL-7B-Instruct`: https://huggingface.co/Qwen/Qwen2.5-VL-7B-Instruct
- `openai/whisper-large-v3-turbo`: https://huggingface.co/openai/whisper-large-v3-turbo
- `hexgrad/Kokoro-82M`: https://huggingface.co/hexgrad/Kokoro-82M
- `Falconsai/nsfw_image_detection`: https://huggingface.co/Falconsai/nsfw_image_detection
