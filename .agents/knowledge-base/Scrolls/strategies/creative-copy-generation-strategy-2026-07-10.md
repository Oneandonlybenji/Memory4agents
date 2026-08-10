# Creative Copy-Generation Strategy — 2026-07-10

**Goal:** Add real LLM-backed copy generation to the creative surface for SEO, ads, direct-response landing pages, emails, and product pages — reusing the existing media AI runtime rather than building a parallel stack.

**Evidence base:** `.agents/reports/frontend-and-design/CREATIVE_COPY_GENERATION_SURVEY_2026-07-10.md` (today the entire creative AI runtime is media-only; copy features are local string templates/mocks).

---

## Architecture decision (after reading the code)

The existing creative AI runtime is an **async, binary-asset media pipeline**: submit job → poll progress → download an image/video/audio asset, gated by a mime-type allowlist (`moderateOutput` rejects anything that isn't image/video/audio), with asset storage + download endpoints and a `backendMirror` contract-mirror test.

The five copy targets are **synchronous panel actions**, not creative-builder graph nodes: the SEO modal, the "Generate Page Draft" button, the ad post modal, the email inspector, and a product-page feature. They want *click → ~2s → structured fields filled*. Forcing text through the media pipeline would mean stuffing text into a binary "asset," fighting the mime gate, and touching the mirror test — large blast radius, wrong UX.

**Decision:** build a **separate synchronous copy path**. Reuse only `CreativeAiProviderHttpTransport` (provider HTTP + timeouts) and the input `moderate()` gate. Leave the media catalog, `moderateOutput`, asset storage, download/progress endpoints, and the mirror test untouched.

## Guiding principles

1. **Synchronous, structured JSON.** New `CreativeCopyGenerationService` + a plain `POST /backend/creative/ai/copy` endpoint that returns typed per-type JSON (SEO→title/description/keywords; landing→headline/subhead/cta/sections; etc.). No jobs, no polling, no assets.
2. **Server-side prompt templates.** Each content type is a *prompt template + output schema* living in the creative service (the app only sends `{type, brief, ...}`). Not a shared `libraries/content/` package — templates build the LLM request and are server-consumed.
3. **Local-dev provider + env-gated Anthropic.** Mirror the existing `local-dev` deterministic provider so the whole path is verifiable without credentials; wire real Anthropic behind `CREATIVE_AI_ANTHROPIC_API_KEY` exactly like Replicate's token gate.
4. **Replace the mocks in place.** `createAiPageSuggestion()` (landing/SEO) and the static arrays in `create-post-modal.tsx` (ads) already define the shapes UIs expect — swap their bodies to call the real endpoint, minimizing UI churn.
5. **Human-in-the-loop by default.** Generated copy lands in editable fields (`ProjectSeoModal`, `GrowthPanel`, `email-builder` inspector) — generate → review → accept, never auto-publish.

---

## Lane sequencing

### Lane A — Backend synchronous copy service (foundation; unblocks all five)
Add `CreativeCopyGenerationService` + `POST /backend/creative/ai/copy` on `CreativeController`. Deterministic local-dev copy provider for credential-free verification; real Anthropic behind `CREATIVE_AI_ANTHROPIC_API_KEY`, calling out via the existing `CreativeAiProviderHttpTransport`. Reuse the input `moderate()` gate on the brief. Does NOT touch the media contract JSON, graph model, or mirror test.

### Lane B — Prompt templates + output schemas (server-side)
Define per-content-type prompt templates and output schemas inside the creative service: `seo`, `ad`, `landing-page`, `email`, `product-description`. Each declares inputs (brief/offer/audience/tone) and a typed output. Server-consumed — the app sends only `{type, brief, ...}`.

### Lane C — Surface wiring (parallelizable once A+B land)
- **SEO + Landing:** replace `createAiPageSuggestion()` internals with a real call; keep the same return type so `GrowthPanel`/`ProjectSeoModal` are untouched structurally.
- **Ads:** replace static `suggestedHashtags`/caption placeholders in `create-post-modal.tsx` with generated caption/headline/hashtag variants.
- **Emails:** add "Generate subject/body" to `email-builder` inspector, feeding the existing `/backend/email` send path.
- **Product pages:** new feature — product-description generation (no current home; decide app placement — creative-app vs product-app — during Lane C).

### Lane D — Verify + document
Smallest-relevant checks per touched surface (`lint`, `check-types`, app-local `test`), widen to contract/boundary checks since Lane A/B touch shared contracts. Update the creative app README + guardrail flags if enforcement wiring changes; refresh `.agents/MEMORY.md` if ownership/structure shifts.

---

## Sequencing rationale
- A is a hard prerequisite for real generation on every surface; do it first and prove one end-to-end call (recommend SEO/landing, since the mock contract already exists) before fanning out.
- B can start in parallel with A but must land before C.
- C surfaces are independent of each other and can be done incrementally / by separate agents.
- Product pages carry an extra decision (placement) — sequence last within C.

## Resolved decisions
- **LLM provider = Anthropic** (repo is Claude-native); live key `CREATIVE_AI_ANTHROPIC_API_KEY` is the human/ops go-live gate (like Square/Auth.net). Local-dev deterministic provider until then.
- **Product-page copy home = creative-app** (all copy generation in one surface).
- **Prompt templates = server-side** in the creative service (not `libraries/content/`), since they build the LLM request.

## Remaining risks
- **Cost controls** — rate/quota limits on the live Anthropic path (defer to ops at go-live).
- **Guardrails** — generated marketing copy may need review/compliance gating before any auto-send (esp. emails); human-in-the-loop accept step covers the baseline.

**Companion docs:**
- Report: `.agents/reports/frontend-and-design/CREATIVE_COPY_GENERATION_SURVEY_2026-07-10.md`
- Checklist: `.agents/knowledge-base/Scrolls/checklists/creative-copy-generation-checklist-2026-07-10.md`
