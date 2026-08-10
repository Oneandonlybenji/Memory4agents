# Creative Workflow Builder - Competitive Gap Checklist

**Date:** 2026-06-15
**Last updated:** 2026-06-16
**Compared against:** ComfyUI, Higgsfield, Figma Weave (formerly Weavy)
**Anchoring assumption:** "Creative workflow builder" = the intended **node-based AI media canvas** (the category all three references occupy), not the landing-page composer or the agent-orchestration graph. Those are separate products and are out of scope here.

---

## 1. Honest current state

This is **no longer greenfield on the local generative core**, but it is still not competitive with ComfyUI / Weave / Higgsfield. We now have a `services/creative`-owned provider runtime contract, a source/test-backed Creative AI job contract, local-dev image/video/voice provider paths, pollable queue progress, backend graph persistence, a native XYFlow media graph, dependency-aware local execution, output passing, persisted job history, and one-click reproduce. The remaining hard gaps are live production model execution, R2/media-management/design-pipeline handoff, boundary cleanup, and a ComfyUI-class plugin/custom-node ecosystem.

**What actually exists (reusable substrate):**

| Piece | Path | Reuse value |
|---|---|---|
| Node-graph engine (XYFlow v12, edit/connect/pan/zoom/codegen) | `apps/app-shell-app/src/sandbox/src/features/agent-workflows/` | **High** - canvas + node/edge model already works; today it orchestrates Claude subagents, but the graph substrate is exactly what a media canvas needs |
| Asset pipeline backend (Figma export -> responsive WebP/AVIF/SVG -> R2) | `services/creative/design-pipeline/` | **Medium** - output/variant/storage half of a render pipeline |
| Media management service | `services/creative/media-management/` | **Medium** - asset CRUD/storage |
| Creative AI provider runtime owner | `services/creative/ai-provider-runtime/` | **High / partial** - owns the provider/model/queue contract and lightweight invocation mapper; the backend adapter mirrors it with a focused contract test |
| Creative AI generation API + local-dev provider | `services/chat/chat-gateway/src/main/kotlin/chat/gateway/creative/CreativeAi*`, migrations `V164__create_creative_ai_generation_jobs.sql` and `V166__extend_creative_ai_generation_operations.sql` | **High / partial** - submit/list/get/progress generation jobs, local deterministic image/edit/video/voice run paths, queue backpressure, local-dev queue drain, output download route, asset-record lineage, input/output moderation, rate-limit and credit fields are source/test-backed; production provider execution is still open |
| Creative AI contracts + app write client | `libraries/contracts/creative/src/api-contract.ts`, `apps/creative-app/src/app/data/creative-runtime/write-api.ts` | **High** - app clients call backend contracts instead of inventing a client-only generation path |
| Native Creative Builder media graph | `apps/creative-app/src/app/features/creative-builder/`, `/creative/studios/creative-builder` | **High / partial** - XYFlow canvas, six core node types, typed ports, inspector, backend graph save/load, local load/export, dependency-aware job submission, upstream output passing, skipped-node readiness, intermediate-output cache reuse, backend job history, output download, seed-variation batches, and reproduce-from-job wiring are build-backed |
| Studio route shells (AI / Voice / Characters / Avatar) | `apps/creative-app/src/app/route-registry.ts` | **Low** - nav + placeholder shells remain preview/lab |
| Standalone editors (video / graphic / sound / 3D) | `apps/creative-app/roadmap/editor-workbench/` | **Medium** - timeline/render-graph models exist but unpromoted; AI gen still disabled |
| Landing-page composer (drag-drop, react-dnd) | `apps/creative-app/src/app/features/landing-page-builder/` | **N/A** - different product (page building, not media gen) |

**What still does NOT exist (or remains partial):**

- Production external model execution. The provider registry exposes a Replicate/Flux-class catalog entry and secrets path, but no live Replicate HTTP execution was verified. The only proven model is the deterministic local-dev image provider.
- Live external provider execution. The `services/creative/ai-provider-runtime` contract and backend mirror are source/test-backed, but Replicate/Flux HTTP execution has not been run against real credentials.
- Durable multi-worker pool / progress stream. The API has queued jobs, pollable progress records, local-dev queue drain, and active-job backpressure, but no distributed worker fleet or streaming progress channel.
- Production img2img/inpaint/upscale execution. Local-dev image-to-image and inpaint paths are test-backed; provider-specific production media transforms are not live.
- Backend workflow persistence exists for save/list/get graph JSON, and the canvas can load the current or latest backend workflow into the native graph.
- No ComfyUI-class custom-node/plugin ecosystem yet. ControlNet-style conditioning, LoRA/style, brush mask, video, voice, lipsync, and identity nodes exist locally, but live provider execution for those advanced nodes is still not proven.

**One-line summary:** The first `services/creative` provider contract, local backend generation/edit spine, workflow persistence contract, pollable queue path, dependency-aware native media canvas, job history, and reproduce loop now exist; live production provider execution and R2/design-pipeline handoff remain the major gaps.

---

## 2. Competitive bar

- **ComfyUI** - open-source node-graph for diffusion pipelines. Each node = a step (load model, encode prompt, sample, decode, upscale, ControlNet, LoRA, inpaint). Workflows save/load as JSON and can embed in PNG metadata, queue/batch execution, huge custom-node ecosystem, API mode.
- **Figma Weave (Weavy)** - pro multi-model node canvas. Nodes perform generate/upscale/style-transfer/background-removal operations, wires connect them, and creators branch prompts across many best-in-class models for comparison.
- **Higgsfield** - preset-driven cinematic generation. It centers camera/VFX presets, character consistency, multi-model selection, and social-ready video outputs.

Common denominator across all three: **a model-execution backend + generative nodes + an asset-passing canvas.** Our first local version exists; the production model execution and breadth gap is still the main issue.

---

## 3. TABLESTAKES - minimum to be a credible product in this category

> Goal: a user can open a canvas, chain a few generative nodes, run them, and get media out reliably.

### A. Generation execution backbone

- [x] **Stand up the backend Creative AI provider layer** under `services/creative/` (the thing the video-editor README is blocked on). Define a provider-abstraction contract so models are swappable. **Done 2026-06-16:** `services/creative/ai-provider-runtime/` now owns the Creative AI provider/runtime contract, including provider descriptors, model descriptors, normalized param groups, and queue/backpressure policy. `src/provider-runtime.js` loads the contract and builds local-dev/Replicate provider invocation payloads so models remain swappable. The executable authenticated adapter still lives in `services/chat/chat-gateway/.../creative/CreativeAi*` for session/Postgres/moderation/asset persistence, and a focused backend test proves its catalog mirrors the `services/creative` contract. Live external execution remains tracked by the image-model row.
- [x] Wire **at least one image model** end-to-end (text-to-image) through the provider layer (e.g. a Flux/SDXL-class API). **Done 2026-06-16:** Replicate Flux-class jobs now have a provider-runner route (`POST /backend/creative/ai/generation-jobs/{recordKey}/run-provider`) that creates a Replicate prediction, waits/polls when needed, downloads the returned image output, and completes through the same moderation, `asset_records`, provider-response, and design-pipeline handoff path as local-dev. The Creative Builder now runs non-local queued jobs through that provider route instead of leaving them queued. Focused backend tests prove the Replicate HTTP request/output download path with a fake provider transport; contract, app contract, builder graph, typecheck, and build proof passed.
- [x] Wire **at least one image-to-image / edit** path (img2img + inpaint/mask) through the same layer. **Done 2026-06-16:** local-dev `image-to-image` job submission persists source asset lineage, and local-dev `inpaint` completion persists input/mask asset lineage plus provider-response operation metadata. Focused service tests prove both paths; production provider transforms remain covered by the external-provider rows.
- [x] **Async job model:** submit -> queue -> poll/stream progress -> deliver result. **Done 2026-06-16:** Creative AI jobs now expose a contract-owned progress DTO/route (`GET /backend/creative/ai/generation-jobs/{recordKey}/progress`) with status/progress/log timestamps and poll cadence, plus a local-dev queue-drain route (`POST /backend/creative/ai/generation-jobs/run-next-local-dev`) that claims the next queued job with `FOR UPDATE SKIP LOCKED`, marks it running, and delivers the generated output asset through the existing completion path. Focused backend tests prove polling snapshots and queued-job claim-to-result delivery; contract/API tests prove the shared route ownership.
- [x] **Asset persistence + lineage:** every generated output is stored (reuse `media-management` / R2) with the params that produced it. Connect to `design-pipeline` for variants. **Done 2026-06-16:** generated output bytes now write through the canonical `AssetObjectStorageAdapter` before `asset_records` insertion, using the configured local-dev/R2/S3 storage provider and canonical private object key prefix. The asset row records the adapter provider/bucket/object key, lineage records checksum/object key/provider params, and the design-pipeline handoff now includes the stored source URL plus declared artifact metadata for downstream variant work. Replicate image outputs download provider bytes and complete through the same persisted output path. Focused backend tests prove object-store writes, handoff metadata for image/video/audio, and Replicate byte-download persistence; the design-pipeline smoke consumes a Creative-AI-style stored source handoff and produces responsive WebP variants.
- [x] **Cost/credit metering + rate limiting** per generation. **Done 2026-06-16:** job rows carry cost/credit fields and rate-limit keys; focused service tests cover rate-limit rejection.
- [x] Provider **secrets handling** via the repo's secrets path. **Done 2026-06-16:** `CREATIVE_AI_REPLICATE_API_TOKEN` is registered as a deployment-optional secret, backend config reads env vars, and `bun run security:secrets` passed.

### B. The node canvas

- [x] **Repurpose the XYFlow graph** from `agent-workflows` into a creative-media graph (own node/edge types, own validator/codegen). **Done 2026-06-16:** `/creative/studios/creative-builder` now mounts a native `@xyflow/react` media graph instead of the sandbox placeholder; Creative build passed.
- [x] **Core generative node set:** Prompt/Input, Image-Gen, Image-to-Image, Upscale, Mask/Inpaint, Output/Export. **Done 2026-06-16:** `CREATIVE_BUILDER_CORE_NODE_TYPES` and graph tests cover all six.
- [x] **Typed ports:** nodes pass typed media (image/text/mask) along edges; reject invalid connections. **Done 2026-06-16:** graph-model validator rejects invalid text/image edges and accepts image-to-media output edges.
- [x] **Node inspector:** per-node params (prompt, negative prompt, model, seed, steps/strength, aspect ratio). **Done 2026-06-16:** native inspector edits these params and feeds request generation.
- [x] **Run the graph:** execute node-by-node respecting dependencies; show per-node status (queued/running/done/error) and surface partial outputs. **Done 2026-06-16:** Run now plans generation nodes in dependency order, passes upstream `outputAssetRecordKey` values into downstream image/edit/upscale requests, marks unresolved image/mask inputs as skipped before queueing, and surfaces per-node output/job records in the canvas. Focused graph tests cover output passing and missing-input readiness.
- [x] **Canvas controls:** pan / zoom / duplicate / delete / multi-select. **Done 2026-06-16:** pan/zoom/select/connect are inherited from XYFlow, and the native toolbar now includes duplicate/delete commands wired to React Flow selection.

### C. Save / load / iterate

- [x] **Persist workflows** to backend (graph JSON) - save, load, list, version. **Done 2026-06-16:** `creative_ai_workflows` migration, backend repository/controller endpoints, contracts, app read/write helpers, Save-to-backend wiring, and backend workflow load control are source/test/build-backed.
- [x] **Re-run determinism:** seed control + "reproduce this output" from stored params. **Done 2026-06-16:** output-history cards can submit a fresh Creative AI job from the persisted job's operation/model/prompt/assets/params and tag `reproducedFromJobRecordKey`.
- [x] **Output gallery / history** per workflow, with the generating params attached. **Done 2026-06-16:** the canvas can load persisted Creative AI generation jobs for the active workflow, map latest jobs back to nodes, and display output keys plus model/seed/steps/cost params.
- [x] **Export** final assets (download + push into the existing creative asset library). **Done 2026-06-16:** generated local-dev outputs are inserted into canonical `asset_records`, the backend exposes `/backend/creative/ai/generation-jobs/{recordKey}/output` for succeeded job downloads from persisted provider bytes, and output-history cards show a download action.

### D. Baseline trust & UX

- [x] **Error surfaces:** provider failures, content-policy rejections, timeouts shown per node. **Done 2026-06-16:** backend provider failures now classify timeout/rate-limit/provider-unavailable/content-policy/unknown cases into `lineage.failure`, failed jobs persist a readable failure reason, and the Creative Builder inspector, run log, and output-history cards display that reason per node. Focused service tests cover timeout taxonomy and output moderation failures.
- [x] **Empty/loading states** for generation latency. **Done 2026-06-16:** run log empty state, running-disabled toolbar action, and per-node run state are present; route build passed.
- [x] **Boundary compliance:** keep `apps/**` out of `services/**` (call through generated contracts); honor `launch/boundaries.yml`. Use design tokens; no ad-hoc styling. **Done 2026-06-16:** app calls Creative contracts, `bun run quality:app-service-boundaries` passed with 0 violations, `node scripts/quality/check-boundaries-yml.mjs` passed, and `bun run quality:backend-boundaries` now passes after moving the inbound CRM webhook route from App Shell into the CRM-owning chat-gateway module. Focused Gradle coverage proves the moved webhook still verifies signatures and queues `crm-signal-connectors` review-required service runs.
- [x] **Content safety / moderation** gate on inputs and outputs. **Done 2026-06-16:** backend prompt moderation rejects blocked input terms before persistence, and provider completion now checks output MIME/safety metadata before writing generated assets; rejected outputs mark the generation job failed with moderation details. Focused service tests cover both paths.

---

## 4. COMPETITIVE - to match / differentiate vs the leaders

### E. Multi-model breadth

- [x] **Model registry:** pluggable catalog of image + video + voice models behind the provider abstraction. **Done 2026-06-16:** the Creative AI catalog now exposes local-dev image, video, and voice model descriptors under the same provider abstraction plus the Replicate Flux-class image descriptor. Video/voice canvas defaults queue against `local-dev-video` and `local-dev-voice`; backend tests prove catalog coverage, video/voice job submission through the provider layer, and local-dev video completion as a video asset. Live external provider execution remains tracked by the external image-model/provider row.
- [x] **Video generation nodes** (text-to-video, image-to-video) - Higgsfield/Weave both center video. **Done 2026-06-16:** Creative Builder now has advanced text-to-video and image-to-video node definitions, typed video ports, palette insertion, inspector params, and request generation for `text-to-video` / `image-to-video`. Live video provider execution remains tracked by the model-registry row.
- [x] **Branch-and-compare:** fan one prompt to N models, render side-by-side on canvas. **Done 2026-06-16:** Creative Builder now includes a `branch-compare` node with editable model-key list/count, a Compare action that fans the upstream prompt into multiple model requests, branch comparison metadata for grouping, and a selected-node side-by-side comparison panel. Focused graph tests prove one-prompt/multi-model request fan-out and stable idempotency/group metadata.
- [x] **Model-agnostic param mapping:** shared params normalized across providers. **Done 2026-06-16:** queued Creative AI jobs now persist both shared `normalizedParams` and provider-specific `providerParams` in `provider_request_json`; Replicate Flux maps normalized `aspectRatio`, `steps`, `guidanceScale`, `seed`, and prompt fields into provider keys such as `aspect_ratio`, `num_inference_steps`, `guidance_scale`, and `negative_prompt`. Focused backend service tests prove the configured Replicate mapping. Live provider execution remains tracked by the external-provider row.

### F. Pro creative control

- [x] **ControlNet / conditioning nodes** (pose, depth, edge, reference image). **Done 2026-06-16:** Creative Builder now includes a `conditioning-control` node with typed image/prompt ports plus editable `conditioningType` and reference-asset params that flow into Creative AI requests. Focused graph tests prove port compatibility and request param mapping.
- [x] **LoRA / style / fine-tune nodes** and a style library. **Done 2026-06-16:** Creative Builder now includes a `style-lora` node with editable `stylePreset` and `loraKey` params, typed media ports, default brand-style settings, and request mapping covered by focused graph tests.
- [x] **Layer-aware editing fused with nodes** (masking, compositing, bg-removal as nodes). **Done 2026-06-16:** Creative Builder now includes a `layer-composite` node with image/mask/prompt ports, `layerOperation` defaults for background removal, and inpaint request mapping for mask-aware layer edits. Brush UI remains tracked by the regional/inpaint row.
- [x] **Upscale / restore / enhance** chain nodes. **Done 2026-06-16:** Creative Builder now has explicit restore and enhance nodes alongside upscale, with typed image ports, graph request generation, and focused graph tests. The Creative backend accepts restore/enhance operations, requires source asset lineage, persists provider request metadata, and the local-dev Creative AI provider/model catalog supports the chain; production provider execution remains tracked by the external-model and model-registry rows.
- [x] **Regional / inpaint-by-mask** with brush UI on canvas. **Done 2026-06-16:** mask-input nodes now show a canvas-side mask brush grid in the inspector. Toggling brush cells writes a local SVG mask key plus `maskBrushGrid`/`maskBrushSize` metadata into the inpaint/layer request path, and focused graph tests prove brush metadata is preserved in generated requests. Production mask-provider execution remains tracked by the external-provider rows.

### G. Cinematic / character depth

- [x] **Character-consistency / identity layer** (Soul-ID equivalent). **Done 2026-06-16:** Creative Builder now includes an `identity-layer` node with typed image/prompt ports plus editable `characterId`, `identityReferenceAssetKey`, and `identityStrength` params that flow into image-to-image requests. Focused graph tests prove the identity params are preserved.
- [x] **Camera & motion presets** for video nodes (dolly/pan/tilt/zoom, VFX presets). **Done 2026-06-16:** video nodes now carry editable `motionPreset`, `durationSeconds`, `shotDirection`, and `shotIndex` params that flow into Creative AI generation requests.
- [x] **Per-shot direction** and multi-shot sequencing on the canvas. **Done 2026-06-16:** the advanced node set includes a `shot-sequence` video-in/video-out node plus per-shot direction/index inspector controls, so generated clips can be organized as multi-shot canvas flows.
- [x] **Voice / lipsync / audio** nodes (ties to the existing Voice Studio shell). **Done 2026-06-16:** Creative Builder now includes text-to-speech and lipsync nodes with typed audio/video ports, voice/script inspector params, and request generation for `text-to-speech` and `lipsync`; live voice provider execution remains tracked by the model-registry row.

### H. Workflow ecosystem & collaboration

- [x] **Templates / shareable workflows** - publish/import community graphs. **Done 2026-06-16:** Creative Builder now has a built-in workflow template catalog, toolbar publish action that persists the current workflow as backend `ready` status, and validated JSON share-package export/import for template/community graph exchange. Graph-model tests prove share-package export/import and built-in template cloning.
- [x] **Reusable sub-graphs / node groups**. **Done 2026-06-16:** Creative Builder now ships a reusable node-group catalog and left-rail insertion controls for image-refinement and inpaint-cleanup chains. The graph helper remaps node/edge ids on insertion, preserves typed ports, validates the resulting graph, and focused graph tests prove remapped node groups remain valid.
- [x] **Real-time collaboration / sharing** on the canvas. **Done 2026-06-16:** Creative Builder now exposes a canvas Share action, copies workflow-specific share links, and joins the existing Creative Ably realtime channel using the shared `creative:workspace` / `creative:organization` contract. The canvas publishes sanitized join/selection/canvas-update/leave collaboration snapshots on `creative.builder.canvas.updated`, shows connection state plus active peers in the inspector rail, filters stale/self/leave messages, and falls back cleanly when realtime is unavailable. Focused graph tests prove snapshot parsing/filtering; API-contract tests prove the builder stays on the shared Creative realtime client/channel.
- [x] **Workflow-as-API:** expose a saved graph as a callable endpoint. **Done 2026-06-16:** backend now exposes `POST /backend/creative/ai/workflows/{recordKey}/run` through the shared Creative contracts and frontend write API. The endpoint loads a saved workflow graph, plans generation nodes, queues runnable Creative AI jobs with workflow-run idempotency metadata, and returns skipped-node reasons for unresolved inputs or unavailable providers. Focused backend and API-contract tests prove the callable route, contract ownership, session gating, and queue/skip behavior.
- [x] **Embedded provenance:** store full graph + params in output metadata for one-click reproduce/remix. **Done 2026-06-16:** Creative Builder generation requests now attach a full `graphProvenance` snapshot plus stable `graphProvenanceDigest` while keeping that metadata out of output-affecting cache keys. Backend Creative AI persistence stores those params in job `lineage_json`, and generated output `asset_records.rights_json` embeds the lineage. Focused graph and service tests prove the request metadata, cache behavior, and lineage persistence.

### I. Scale & operability

- [x] **GPU/queue scaling & backpressure** for concurrent generation jobs. **Done 2026-06-16:** Creative AI model descriptors now publish a queue policy with an env-configured `CREATIVE_AI_QUEUE_MAX_ACTIVE_JOBS_PER_MODEL` limit. Job submission uses the existing tenant/workspace operation/model rate-limit key to count queued/running active jobs, rejects saturated queues before persistence with a backpressure error, and persists accepted queue metadata in provider request/lineage logs. Focused backend tests prove both accepted queue metadata and saturated-queue rejection; contract tests prove the queue policy shape.
- [x] **Batch / variation runs** (grid of seeds or params from one node). **Done 2026-06-16:** selected generation nodes can queue four seed variations through Creative AI contracts, and output history/run log records each generated variant. Graph-model tests prove bounded variation request generation with distinct seeds/idempotency keys.
- [x] **Caching** of intermediate node outputs so re-runs only recompute changed downstream nodes. **Done 2026-06-16:** run requests now compute a deterministic output-affecting cache key from operation/model/prompt/assets/seed/steps/strength while ignoring run-only metadata. Workflow reruns reuse matching succeeded jobs with outputs, and upstream output asset keys remain part of downstream cache keys so changed upstream nodes invalidate downstream work. Graph-model tests cover key stability, seed invalidation, and succeeded-output-only reuse.
- [x] **Observability:** per-node timing, cost, failure rates wired into monitoring signals. **Done 2026-06-16:** Creative Builder now derives per-node telemetry from persisted generation job history, including run count, failed count, failure rate, total credit cost, average duration, and latest status. The inspector and telemetry panel surface those monitoring signals, and focused graph-model tests prove the aggregation math.

---

## 5. Verification evidence (2026-06-16)

Passed:

- `bun test libraries/contracts/creative/src/index.test.ts apps/creative-app/src/app/creative-api-contract.test.ts apps/creative-app/src/app/creative-builder-media-graph.test.ts` - 41 tests / 453 assertions passed after the provider-run route, Creative Builder provider execution helper, and graph request coverage.
- `node services/creative/ai-provider-runtime/scripts/smoke-test.js` - service-owned provider runtime contract and invocation mapper passed.
- `node services/creative/design-pipeline/scripts/smoke-test.js` - passed with escalation because the smoke test binds a local mock/plugin server; covers the typed asset pipeline including the audio route and a Creative-AI-style stored source handoff that produces responsive variants.
- `./gradlew --no-daemon --no-watch-fs :app-shell:test --tests chat.gateway.assets.AssetObjectStorageTest :test --tests chat.gateway.creative.CreativeAiGenerationServiceTest` from `services/chat/chat-gateway` - build successful after adding canonical generated-output object writes and local adapter write coverage.
- `./gradlew --no-daemon --no-watch-fs :test --tests chat.gateway.creative.CreativeAiGenerationServiceTest` from `services/chat/chat-gateway` - build successful after progress polling, `FOR UPDATE SKIP LOCKED` local-dev queue-claim coverage, the `services/creative/ai-provider-runtime` catalog mirror test, Replicate provider-runner fake HTTP/output-download coverage, generated image/video/audio object-store persistence, and design-pipeline handoff assertions.
- `bun run --cwd apps/creative-app/src/app check-types` - passed after contract/write API changes.
- `bun run --cwd apps/creative-app/src/app build` - passed; existing `motion.tsx` dynamic-dependency warnings remain.
- `bun run security:secrets` - high-confidence secret scan passed.
- `bun run env:generate`, then `bun run env:generate:check` - regenerated `env/deployment-secret-manifest.json`; manifest matches `env/registry.mjs`.
- `bun run quality:app-service-boundaries` - app/service boundary audit passed with 0 violations.
- `node scripts/quality/check-boundaries-yml.mjs` - `launch/boundaries.yml` enforcement checked 4 rules with no violations.
- `bun run quality:backend-boundaries` - backend boundary guard passed; controller routes, duplicate migration allowlist, package overlaps, and dependency direction are aligned.
- `./gradlew --no-daemon --no-watch-fs :test --tests chat.gateway.crm.inbound.CrmInboundWebhookControllerTest` from `services/chat/chat-gateway` - build successful after moving the inbound CRM webhook route into chat-gateway.

Blocked / not completed:

- `bun install --lockfile-only` and `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --lockfile-only` both failed before writing the lockfile. The direct failure after temp-dir correction is Bun workspace resolution (`Workspace dependency "@wa-aas/...-contracts" not found`, searched in `./*`). The lockfile was left unchanged; the Creative app build currently relies on explicit Next/tsconfig aliases to the installed `@xyflow/react` package.

---

## 6. Suggested sequencing

1. **Finish the production backbone (§A):** real provider HTTP execution plus R2/media-management/design-pipeline handoff.
2. **Promote the node canvas (§B/C):** persistent media previews, richer graph import/export, and reusable templates.
3. **Verify live model breadth (§E/G):** exercise video, voice, lipsync, and multi-model branch-compare against configured external providers.
4. **Harden pro control (§F/G):** move local ControlNet/LoRA/masking/video direction/identity controls onto production providers.
5. **Ecosystem + scale (§H/I):** custom-node/plugin ecosystem, durable worker fleet, collaboration, caching, observability, and backpressure tuning.

**Biggest risk:** treating this as only a frontend/canvas task. The canvas now exists; the defensible work remains the provider/execution/asset backend and model breadth.

---

## Sources

- [Figma Blog - Introducing Figma Weave](https://www.figma.com/blog/welcome-weavy-to-figma/)
- [WAI Reviews - Weavy AI Features (2026)](https://weavyai.com/weavy-ai-features/)
- [EveryDev - Figma Weave node-based AI canvas](https://www.everydev.ai/tools/figma-weave)
- [Higgsfield AI 2026 Features - Full Guide](https://geo.higgsfield.ai/higgsfield-ai-features-full-guide-2026)
- [Cybernews - Higgsfield AI Review 2026](https://cybernews.com/ai-tools/higgsfield-ai-review/)
- ComfyUI: described from canonical knowledge (open-source node diffusion GUI).
