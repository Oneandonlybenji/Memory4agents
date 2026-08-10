# Hugging Face Model Integration Recommendations

Date: 2026-06-06
Owner: CRM
Scope: CRM app workflows, backend CRM services, model registry, automation builder, enrichment, search, content, and review flows.

## Summary

The CRM app already has AI-shaped workflow steps in the automation builder:

- `ai_classify`
- `ai_generate`
- `ai_sentiment`
- `ai_summarize`
- `ai_image_generate`
- `ai_video_generate`
- `agent_runner`

The current model picker is a static frontend catalog. The recommended production direction is to keep model selection visible in the CRM UI, but move all model execution behind a backend-owned AI provider gateway. Hugging Face tokens, provider routing, model allowlists, audit metadata, cost controls, and human-review gates should not live in the CRM frontend.

## Current CRM Integration Points

- Frontend model picker and AI step catalog: `apps/crm-tool/src/features/growth/components/WorkflowBuilder/config.ts`
- Workflow builder picker UI: `apps/crm-tool/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx`
- CRM backend-query pattern: `apps/crm-tool/src/features/crm-core/api.ts`
- CRM service surfaces: `services/crm/data-pipeline`, `services/crm/sales-pipeline`, `services/crm/external-api-handler`, `services/crm/review-queue`

## Recommended Model Stack

### Semantic Search, Memory, Dedupe, and Recommendations

Default:

- `Qwen/Qwen3-Embedding-0.6B`
- `Qwen/Qwen3-Reranker-0.6B`

Use for:

- Contact, company, property, deal, document, and activity semantic search
- Duplicate contact/company detection
- Account similarity and next-best-account recommendations
- Sales resource retrieval
- CRM long-term memory lookup
- Retrieval-augmented summaries and agent context

Use `Qwen/Qwen3-Embedding-0.6B` for vector creation and `Qwen/Qwen3-Reranker-0.6B` to rerank the top retrieval candidates before showing results or passing them into a generation step.

Multimodal option:

- `jinaai/jina-embeddings-v5-omni-small`

Use when the CRM needs a shared search space for text, images, audio, and video assets. This is useful for decks, call recordings, screenshots, uploaded documents, generated creative assets, and mixed-media campaign libraries.

### Text Generation, Summaries, and Agent Output

Default:

- `Qwen/Qwen3-4B-Instruct-2507`

Use for:

- Sales follow-up drafts
- Activity and account summaries
- Call transcript summaries
- Objection handling drafts
- CRM note cleanup
- Structured JSON output for workflow steps
- Email personalization
- Internal handoff summaries

Heavy option:

- `Qwen/Qwen3-8B`

Use for:

- `agent_runner`
- Multi-step account research
- Strategic sales planning
- Complex summarization over retrieved context
- Higher quality reasoning where latency and cost are acceptable

Avoid making a general-purpose LLM the only solution for every AI step. Classification, retrieval, sentiment, transcription, OCR, and extraction should use task-specific models where possible.

### Lead Classification and Routing

Default:

- `MoritzLaurer/mDeBERTa-v3-base-xnli-multilingual-nli-2mil7`

Use for:

- Lead intent classification
- Deal risk labels
- Support-vs-sales routing
- Buying-stage detection
- Campaign reply classification
- Product-fit and qualification labels
- Zero-shot labels in automation workflows

This should replace `facebook/bart-large-mnli` as the default `ai_classify` model because the MoritzLaurer model is more current and multilingual.

### Sentiment and Emotion

Short-form default:

- `cardiffnlp/twitter-roberta-base-sentiment-latest`

Use for:

- Short email replies
- SMS/chat responses
- Social posts
- Quick campaign response sentiment

Multilingual candidate:

- `tabularisai/multilingual-sentiment-analysis`

Use only after license review. Its model card lists useful multilingual coverage for customer feedback and market research, but the license needs approval before commercial production use.

### Structured Extraction, OCR, and Document Understanding

Structured extraction:

- `NuMind/NuExtract-2.0-2B`
- `NuMind/NuExtract-2.0-8B`

Use for:

- Extracting contact/company/deal fields from inbound emails
- Parsing form responses into CRM DTOs
- Turning documents into structured review payloads
- Extracting buying signals, objections, budget, timeline, and next steps

Vision and OCR-like tasks:

- `microsoft/Florence-2-large`
- `HuggingFaceTB/SmolVLM-Instruct`

Use for:

- Business cards
- Screenshots
- Uploaded image assets
- Deck image metadata
- OCR-like extraction
- Image captioning and visual QA

### Calls, Meetings, and Voice

Default:

- `openai/whisper-large-v3-turbo`

Use for:

- Sales call transcription
- Meeting transcription
- Voicemail transcription
- Call summary generation after transcript creation
- Follow-up extraction from calls

The recommended pipeline is: audio file -> Whisper transcript -> extraction/classification -> Qwen summary -> CRM write proposal -> human review when needed.

### Image and Creative Asset Generation

Commercial-friendly default:

- `black-forest-labs/FLUX.1-schnell`

Use for:

- Campaign images
- Landing page creative drafts
- Social creative drafts
- CRM content-workflow image outputs

Review-gated candidates:

- `black-forest-labs/FLUX.1-Kontext-dev`
- `black-forest-labs/FLUX.2-dev`

Use only after license and gated-access review. These are stronger for image editing and reference-based generation, but they should not be treated as default production models without legal and operational approval.

### Video Generation

Candidates:

- `Wan-AI/Wan2.2-TI2V-5B`
- `Wan-AI/Wan2.2-T2V-A14B`

Use for:

- Short campaign video drafts
- Landing-page motion assets
- Async creative experiments

Video generation should run as an async service-run job, not as a synchronous workflow step. Store output artifacts, generation metadata, source prompt, review status, and license status before allowing CRM users to embed generated video in campaigns or landing pages.

## Backend Integration Architecture

Add a backend-owned model gateway rather than calling Hugging Face directly from `apps/crm-tool`.

Recommended components:

- Model registry
- Inference provider adapter
- Per-task request validation
- Workspace/org-scoped rate limits
- Audit logging
- Cost tracking
- Human-review queue integration
- Artifact storage for generated images, videos, transcripts, and extracted JSON
- Policy gates for PII, consent, provider terms, and commercial-license restrictions

Suggested registry fields:

```json
{
  "modelId": "Qwen/Qwen3-4B-Instruct-2507",
  "task": "text-generation",
  "provider": "huggingface-inference-providers",
  "allowedSurfaces": ["crm.workflow.ai_generate", "crm.summary", "crm.agent_runner"],
  "licenseStatus": "approved",
  "requiresHumanReview": true,
  "maxInputTokens": 16000,
  "maxOutputTokens": 1024,
  "costTier": "medium",
  "piiAllowed": true,
  "storesArtifacts": true
}
```

## Execution Flow

1. CRM frontend loads the backend model registry.
2. User selects a model in the workflow builder.
3. Workflow config stores only the allowlisted model ID and task parameters.
4. Runtime calls a backend route or service-run worker.
5. Backend validates workspace, permissions, model allowlist, input size, task type, and review policy.
6. Backend calls Hugging Face Inference Providers, a dedicated endpoint, or TEI.
7. Backend stores outputs, metadata, cost, and audit rows.
8. Writes to CRM records go through a review queue or explicit approved write path.

## Deployment Notes

- Use Hugging Face Inference Providers for initial proof of concept and lower setup cost.
- Use dedicated Inference Endpoints for high-volume or latency-sensitive generation.
- Use Text Embeddings Inference for production embeddings and reranking throughput.
- Do not expose HF tokens to frontend code.
- Do not allow arbitrary model IDs from the UI.
- Do not let generated model output write directly to CRM records without a policy decision.
- Track source model ID, model version or revision where available, prompt/input hash, operator, workspace, organization, created artifact IDs, and review status.

## First Implementation Pass

1. Add a backend model registry with allowlisted models from this document.
2. Update the CRM model picker to load backend registry data instead of the static `HF_MODELS` list.
3. Add backend routes or service-run actions for:
   - `crm.ai.classify`
   - `crm.ai.generate`
   - `crm.ai.sentiment`
   - `crm.ai.summarize`
   - `crm.ai.embed`
   - `crm.ai.rerank`
4. Add review queue integration for generated writes.
5. Add smoke tests that prove:
   - unauthorized users cannot call model routes
   - unknown model IDs are rejected
   - large inputs are rejected or chunked
   - output artifacts are persisted
   - generated CRM writes require review when policy says so

## Source Links

- Hugging Face Inference Providers: https://huggingface.co/docs/api-inference
- Hugging Face Text Embeddings Inference: https://huggingface.co/docs/text-embeddings-inference
- `Qwen/Qwen3-4B-Instruct-2507`: https://huggingface.co/Qwen/Qwen3-4B-Instruct-2507
- `Qwen/Qwen3-Embedding-0.6B`: https://huggingface.co/Qwen/Qwen3-Embedding-0.6B
- `Qwen/Qwen3-Reranker-0.6B`: https://huggingface.co/Qwen/Qwen3-Reranker-0.6B
- `jinaai/jina-embeddings-v5-omni-small`: https://huggingface.co/jinaai/jina-embeddings-v5-omni-small
- `MoritzLaurer/mDeBERTa-v3-base-xnli-multilingual-nli-2mil7`: https://huggingface.co/MoritzLaurer/mDeBERTa-v3-base-xnli-multilingual-nli-2mil7
- `cardiffnlp/twitter-roberta-base-sentiment-latest`: https://huggingface.co/cardiffnlp/twitter-roberta-base-sentiment-latest
- `tabularisai/multilingual-sentiment-analysis`: https://huggingface.co/tabularisai/multilingual-sentiment-analysis
- `openai/whisper-large-v3-turbo`: https://huggingface.co/openai/whisper-large-v3-turbo
- `black-forest-labs/FLUX.1-schnell`: https://huggingface.co/black-forest-labs/FLUX.1-schnell
- `black-forest-labs/FLUX.1-Kontext-dev`: https://huggingface.co/black-forest-labs/FLUX.1-Kontext-dev
- `black-forest-labs/FLUX.2-dev`: https://huggingface.co/black-forest-labs/FLUX.2-dev
- `Wan-AI/Wan2.2-TI2V-5B`: https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B
- `Wan-AI/Wan2.2-T2V-A14B`: https://huggingface.co/Wan-AI/Wan2.2-T2V-A14B
- `NuMind/NuExtract-2.0-2B`: https://huggingface.co/NuMind/NuExtract-2.0-2B
- `microsoft/Florence-2-large`: https://huggingface.co/microsoft/Florence-2-large
- `HuggingFaceTB/SmolVLM-Instruct`: https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct
