# Hugging Face Model Integration Strategy

Status date: June 6, 2026

This note maps current Hugging Face model options to the WA-AAS chat app and chat-gateway integration points. The recommendation is to add Hugging Face through the existing backend provider and tool-run layer, not by calling Hugging Face directly from the React app.

## Current Integration Shape

The chat app already sends assistant work through `/backend/chat/tools/llm/ask`, with live calls gated by `NEXT_PUBLIC_CHAT_ASSISTANT_LIVE_PROVIDER`.

Relevant files:

- `apps/chat-app/src/features/assistant/llm-plugin.ts`
- `services/chat/llm-plugin/src/schema.js`
- `services/chat/llm-plugin/src/providers.js`
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/tools/ChatToolRunService.kt`
- `services/chat/communication-matrix/src/transcription.js`
- `apps/chat-app/src/app/memory/chat-memory.ts`

Current provider support is `openai`, `gemini`, and `claude`. Hugging Face should be added as a fourth backend provider using `HUGGINGFACE_API_KEY`.

## Recommended Model Set

| App surface | Recommended Hugging Face model | Use |
| --- | --- | --- |
| General assistant, inbox summaries, follow-up planning | `openai/gpt-oss-120b` | High-quality assistant turns, reasoning, and tool-style planning through Hugging Face or an OpenAI-compatible hosted endpoint. |
| Strict JSON draft replies and lower-latency assistant turns | `mistralai/Mistral-Small-3.2-24B-Instruct-2506` or `Qwen/Qwen3-4B-Instruct-2507` | Faster structured output for reply suggestions where predictable JSON matters more than deep reasoning. |
| External integration planning and MCP scaffolding | `Qwen/Qwen3-Coder-480B-A35B-Instruct` | Best fit for `external-mcp-handler`, code-heavy planning, and large-context integration work. |
| Memory search, inbox semantic search, cross-app retrieval | `Qwen/Qwen3-Embedding-8B` | Primary embedding model for semantic retrieval; supports multilingual long-context embeddings. |
| Search result reranking | `Qwen/Qwen3-Reranker-8B` | Second-stage reranking for conversation, memory, and CRM-context retrieval results. |
| Voice transcription and communication matrix | `openai/whisper-large-v3-turbo` | Hugging Face-hosted or self-hosted speech-to-text path for audio transcripts. |
| Image and attachment understanding | `Qwen/Qwen3-VL-30B-A3B-Instruct` | Attachment inspection, screenshots, MMS/WhatsApp media, and visual context. |
| Prompt injection guard | `meta-llama/Llama-Prompt-Guard-2-86M` | Lightweight pre-check before retrieval, tool execution, or external integration planning. |
| Content safety guard | `meta-llama/Llama-Guard-4-12B` | Safety classification for generated responses, inbound content, and multimodal attachments. |

## Implementation Plan

1. Add `huggingface` to the frontend and tool provider types.
   - Update `AssistantProvider` in `apps/chat-app/src/features/assistant/llm-plugin.ts`.
   - Update prompt/provider routing so prompts mentioning Hugging Face or open models can select the HF provider.
   - Keep live gating through `NEXT_PUBLIC_CHAT_ASSISTANT_LIVE_PROVIDER`.

2. Add Hugging Face provider support to the Node LLM plugin.
   - Add `huggingface` to `VALID_PROVIDERS` in `services/chat/llm-plugin/src/schema.js`.
   - Add `LLM_PLUGIN_HUGGINGFACE_MODEL`, defaulting to `openai/gpt-oss-120b`.
   - Add `HUGGINGFACE_API_KEY` to `.env.example`.
   - Add a Hugging Face provider entry in `services/chat/llm-plugin/src/providers.js`.
   - Build a chat-completions payload compatible with Hugging Face Inference Providers or a self-hosted TGI/vLLM endpoint.
   - Extract text from `choices[0].message.content`.

3. Add gateway credential awareness.
   - Update `llmCredentialEnvKey` in `ChatToolRunService.kt` so `huggingface` maps to `HUGGINGFACE_API_KEY`.
   - Update `llmCredentialStatus()` to show Hugging Face readiness in `/backend/chat/tools/status`.

4. Add a retrieval service instead of forcing embeddings through the chat plugin.
   - Use `Qwen/Qwen3-Embedding-8B` for embeddings.
   - Use `Qwen/Qwen3-Reranker-8B` for reranking.
   - Store vector metadata with organization/workspace scope.
   - Start with memory and conversation search before broad CRM indexing.

5. Add Hugging Face transcription as an alternate communication-matrix provider.
   - Keep the existing OpenAI transcription path.
   - Add `COMMUNICATION_MATRIX_TRANSCRIBE_PROVIDER=huggingface`.
   - Add `COMMUNICATION_MATRIX_TRANSCRIBE_MODEL=openai/whisper-large-v3-turbo`.

6. Add guard models before risky model/tool calls.
   - Run prompt-injection checks before adding retrieved context or executing external tools.
   - Run content-safety checks before publishing assistant-generated outbound messages.
   - Treat guard output as review/risk metadata, not as the only authorization layer.

## Routing Policy

Default routing should be conservative:

- Assistant chat: `openai/gpt-oss-120b`
- Reply draft JSON: `mistralai/Mistral-Small-3.2-24B-Instruct-2506`
- Code/integration planning: `Qwen/Qwen3-Coder-480B-A35B-Instruct`
- Semantic retrieval: `Qwen/Qwen3-Embedding-8B`
- Reranking: `Qwen/Qwen3-Reranker-8B`
- Audio transcription: `openai/whisper-large-v3-turbo`
- Visual attachment analysis: `Qwen/Qwen3-VL-30B-A3B-Instruct`
- Prompt injection detection: `meta-llama/Llama-Prompt-Guard-2-86M`
- Content safety: `meta-llama/Llama-Guard-4-12B`

## Source Links

- Hugging Face chat completion docs: https://huggingface.co/docs/inference-providers/tasks/chat-completion
- Hugging Face OpenAI-compatible endpoint docs: https://huggingface.co/docs/inference-providers/index
- `openai/gpt-oss-120b`: https://huggingface.co/openai/gpt-oss-120b
- `Qwen/Qwen3-Coder-480B-A35B-Instruct`: https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct
- `Qwen/Qwen3-Embedding-8B`: https://huggingface.co/Qwen/Qwen3-Embedding-8B
- `Qwen/Qwen3-Reranker-8B`: https://huggingface.co/Qwen/Qwen3-Reranker-8B
- `openai/whisper-large-v3-turbo`: https://huggingface.co/openai/whisper-large-v3-turbo
- `Qwen/Qwen3-VL-30B-A3B-Instruct`: https://huggingface.co/Qwen/Qwen3-VL-30B-A3B-Instruct
- `meta-llama/Llama-Prompt-Guard-2-86M`: https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-86M
- `meta-llama/Llama-Guard-4-12B`: https://huggingface.co/meta-llama/Llama-Guard-4-12B
