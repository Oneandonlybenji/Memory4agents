# Hugging Face Model Integration Recommendations

Generated: 2026-06-06

Scope: active Project Management app under `apps/project-management/src/app`.

## Current App Fit

The Project Management app is the Projects workspace for tasks, team coordination, schedules, activity logs, and operations-oriented project views. The active production route families include:

- `/projects/`: dashboard and portfolio health.
- `/projects/tasks`: editable task execution.
- `/projects/project/:projectId`: project detail.
- `/projects/team` and `/projects/team/*`: team, management, matrix, salespeople, managers, and deals views.
- `/projects/workload`: workload and capacity model.
- `/projects/schedule`: schedule and calendar read model.
- `/projects/data`: runtime diagnostics and source ownership.
- `/projects/manager`: portfolio manager overview.
- `/projects/automation`: transition route for automation run records.
- `/projects/github`: GitHub integration behind the Projects app.

The app already has deterministic local scoring for project health, planning pressure, task focus, and command-palette actions. Model integration should therefore augment those rules with search, summarization, classification, and assistant workflows rather than replacing the core business logic.

## Recommended Model Stack

| Capability | Primary model | Fallback / upgrade | Best app surfaces |
| --- | --- | --- | --- |
| Semantic search and retrieval | `Qwen/Qwen3-Embedding-0.6B` | `Qwen/Qwen3-Embedding-4B` or `Qwen/Qwen3-Embedding-8B` | Scrolls library, task search, project similarity, duplicate detection, related-work lookup |
| Reranking | `Qwen/Qwen3-Reranker-0.6B` | `Qwen/Qwen3-Reranker-4B` | Scrolls search, command palette, task/project search result ordering |
| Everyday PM assistant | `microsoft/Phi-4-mini-instruct` | Hosted larger model for complex summaries | Plan my day, task summaries, acceptance criteria drafts, meeting-note-to-task conversion |
| High-quality portfolio synthesis | `Qwen/Qwen3-235B-A22B-Instruct-2507` | Hosted provider route only | Risk explanations, weekly reports, launch readiness summaries, executive rollups |
| GitHub and automation reasoning | `Qwen/Qwen3-Coder-30B-A3B-Instruct` | Quantized variants for local dev | PR summaries, CI triage, code-review-to-task conversion, repo-scale planning |
| Fast triage classification | `MoritzLaurer/ModernBERT-large-zeroshot-v2.0` | `facebook/bart-large-mnli` | Task routing, priority hints, blocker categorization, customer-linked detection |
| Optional multimodal reasoning | `meta-llama/Llama-4-Maverick-17B-128E-Instruct` | Add only if image/document inputs become product scope | Screenshot review, whiteboard interpretation, visual QA |

## Workflow Mapping

### Dashboard And Manager

Use deterministic `projectHealth` output as the source of truth, then ask the assistant model to explain the risk in plain language and suggest the next three actions. The model input should include only computed metrics, relevant task snippets, and links to project entities. The model output should be advisory and should not overwrite risk scores.

Recommended models:

- `microsoft/Phi-4-mini-instruct` for fast inline explanations.
- `Qwen/Qwen3-235B-A22B-Instruct-2507` for deeper portfolio rollups.

### Tasks

Use classification and generation to assist task hygiene:

- Infer missing labels such as blocker type, priority hint, customer-linked status, and owner-needed status.
- Convert notes or meeting text into task drafts.
- Generate acceptance criteria and subtasks.
- Detect likely duplicates with embeddings.

Recommended models:

- `MoritzLaurer/ModernBERT-large-zeroshot-v2.0` for labels.
- `Qwen/Qwen3-Embedding-0.6B` plus `Qwen/Qwen3-Reranker-0.6B` for duplicate and related-task lookup.
- `microsoft/Phi-4-mini-instruct` for task drafts and summaries.

### Scrolls Library

The Scrolls library already loads a manifest and Postgres ingestion status. Add a proper retrieval path:

1. Chunk markdown documents.
2. Embed chunks with `Qwen/Qwen3-Embedding-0.6B`.
3. Store vectors with workspace/category/path metadata.
4. Retrieve candidates by vector similarity.
5. Rerank with `Qwen/Qwen3-Reranker-0.6B` or `Qwen/Qwen3-Reranker-4B`.
6. Use an assistant model only after retrieval, with citations back to markdown paths.

Recommended models:

- `Qwen/Qwen3-Embedding-0.6B` for first implementation.
- `Qwen/Qwen3-Embedding-4B` or `8B` when quality matters more than cost.
- `Qwen/Qwen3-Reranker-0.6B` for low latency.

### Schedule And Workload

Use deterministic planning pressure as the hard signal and model output as a planning assistant:

- Explain milestone risk.
- Suggest rescheduling candidates.
- Identify tasks with no owner, no date, or overloaded owners.
- Draft a focused daily queue.

Recommended models:

- `microsoft/Phi-4-mini-instruct` for day planning.
- `Qwen/Qwen3-235B-A22B-Instruct-2507` for cross-project planning reviews.

### GitHub And Automation

Use a coding-specialized model for developer workflows:

- Summarize pull requests into project updates.
- Convert review comments into tasks.
- Triage CI failures into likely cause, owner, and next action.
- Link branches, worktrees, subtasks, and pull requests.

Recommended model:

- `Qwen/Qwen3-Coder-30B-A3B-Instruct`.

## Integration Shape

Do not call Hugging Face directly from React components. Add backend-owned, RBAC-gated endpoints such as:

- `/backend/projects/ai/search`
- `/backend/projects/ai/rerank`
- `/backend/projects/ai/triage`
- `/backend/projects/ai/plan-day`
- `/backend/projects/ai/summarize`
- `/backend/projects/ai/github-triage`

Every AI response should persist enough audit metadata to debug and roll back:

- `organizationId`
- `workspaceId`
- `userId`
- source entity ids
- model id
- provider
- prompt/template version
- input hash
- output schema version
- confidence score when available
- created timestamp

Generated actions should remain drafts until a user confirms them. The backend should continue to enforce write permissions for task creation, edits, archive/delete, comments, and role-sensitive operations.

## Suggested Rollout Order

1. Add embeddings and reranking for Scrolls search.
2. Add task duplicate detection and related-work lookup.
3. Add task triage labels with zero-shot classification.
4. Add `plan my day` and task draft assistance with `Phi-4-mini-instruct`.
5. Add dashboard and manager risk explanations.
6. Add GitHub/CI triage with `Qwen3-Coder`.
7. Add hosted large-model portfolio synthesis only after audit logging and cost controls exist.

## Source Links

- Hugging Face Inference Providers: https://huggingface.co/docs/inference-providers/en/index
- Hugging Face Hub API / router models: https://huggingface.co/docs/inference-providers/en/hub-api
- Hugging Face Text Generation Inference: https://huggingface.co/docs/text-generation-inference/en/index
- Qwen3 Embedding 8B: https://huggingface.co/Qwen/Qwen3-Embedding-8B
- Qwen3 Embedding 4B: https://huggingface.co/Qwen/Qwen3-Embedding-4B
- Qwen3 Reranker 4B: https://huggingface.co/Qwen/Qwen3-Reranker-4B
- Microsoft Phi-4-mini-instruct: https://huggingface.co/microsoft/Phi-4-mini-instruct
- Qwen3-235B-A22B-Instruct-2507: https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507
- Qwen3-Coder-30B-A3B-Instruct: https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct
- ModernBERT large zeroshot: https://huggingface.co/MoritzLaurer/ModernBERT-large-zeroshot-v2.0
- Hugging Face zero-shot classification docs: https://huggingface.co/docs/inference-providers/en/tasks/zero-shot-classification
- Llama 4 Maverick: https://huggingface.co/meta-llama/Llama-4-Maverick-17B-128E-Instruct
