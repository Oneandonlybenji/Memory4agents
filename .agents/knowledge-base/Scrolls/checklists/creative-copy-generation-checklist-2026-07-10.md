# Creative Copy-Generation Checklist — 2026-07-10

Actionable build-out for real LLM copy generation across SEO / ads / landing pages / emails / product pages.
Backed by: `.agents/reports/frontend-and-design/CREATIVE_COPY_GENERATION_SURVEY_2026-07-10.md`
Plan: `.agents/knowledge-base/Scrolls/strategies/creative-copy-generation-strategy-2026-07-10.md`

**Architecture (revised after reading the code):** a **synchronous** copy endpoint returning structured JSON — NOT the async binary-asset media pipeline / creative-builder graph nodes. Reuse only `CreativeAiProviderHttpTransport` + input `moderate()`. Deterministic local-dev provider makes it verifiable without credentials; real Anthropic behind an env flag like Replicate.

## Lane 0 — Decisions (resolved with defaults)
- [x] LLM provider = **Anthropic** (repo is Claude-native); real call behind `CREATIVE_AI_ANTHROPIC_API_KEY`, local-dev deterministic provider otherwise
- [x] Credential namespace = `creative.ai.anthropic.*` (env `CREATIVE_AI_ANTHROPIC_API_KEY`), no chat-gateway collision
- [x] Product-page copy home = `apps/creative-app` (keep all copy generation in one surface)
- [x] Prompt templates = **server-side** in the creative service (app only sends `{type, brief, ...}`); `libraries/content/` not used

## Lane A — Backend copy-generation service (synchronous)
- [x] Define request/response contract: `{type, brief, tone?, audience?, ...}` → typed per-type JSON — `CreativeCopyModels.kt` + TS in `contracts/creative/src/api-contract.ts`
- [x] `CreativeCopyGenerationService` with per-type prompt templates + structured output parsing — `CreativeCopyGenerationService.kt`
- [x] Deterministic local-dev copy provider (no external credentials) — `CreativeCopyTemplates.deterministicFields`
- [x] Anthropic provider call via existing `CreativeAiProviderHttpTransport`, gated by `CREATIVE_AI_ANTHROPIC_API_KEY`
- [x] Reuse input `moderate()` safety gate on the brief — `moderateBrief()` (same baseline blocked-terms policy)
- [x] Endpoint on `CreativeController` under `/backend/creative/ai/copy`
- [x] Unit test the copy path — `CreativeCopyGenerationServiceTest.kt` (7 cases); `:test` BUILD SUCCESSFUL
- [ ] **Prove one end-to-end LIVE call (Anthropic)** — _blocked: human-gated (needs real API key + backend rebuild-restart 5–16 min)_

## Lane B — Prompt templates + output schemas (server-side)
- [x] `seo` template + output schema (title, description, keywords)
- [x] `ad` template + output schema (headlines, primaryText, hashtags)
- [x] `landing-page` template + output schema (headline, subheadline, cta, sections)
- [x] `email` template + output schema (subject, preheader, body)
- [x] `product-description` template + output schema (name, shortDescription, longDescription, bullets)

## Lane C — Surface wiring
- [x] Frontend API client for the copy endpoint — `features/copy-generation/api.ts`
- [x] SEO/Landing: `GrowthPanel.tsx` calls the real endpoint (async landing + seo), `AiPageSuggestion` shape preserved; `createAiPageSuggestion()` kept as deterministic fallback (sync test unaffected)
- [x] `GrowthPanel.tsx` "Generate Page Draft" hits backend with loading/error states
- [x] `ProjectSeoModal.tsx` — added "Generate title & description with AI" (populates seoTitle/seoDescription, shape unchanged)
- [x] Ads: `create-post-modal.tsx` generates caption/headline/hashtag variants
- [x] Emails: "Generate with AI" in `email-builder/EmailBuilder.tsx` populates subject/preheader/body; send path untouched
- [x] Product pages: `features/product-copy/ProductCopyGenerator.tsx` mounted on `/creative/copy-lab` (CopyLabPage)
- [x] All surfaces: generated copy lands in editable fields (generate → review → edit; no auto-publish/send)

## Lane D — Verify + document
- [x] `check-types` on creative-app — `tsc --noEmit` exit 0 (whole app, after all edits)
- [x] Kotlin compile + unit test of the copy path — `:compileKotlin`/`:compileTestKotlin`/`:test` all BUILD SUCCESSFUL (16g heap; first attempt hit a KSP heap-OOM, an env limit)
- [x] Biome lint on touched files — zero findings (fixed one `noRedundantAlt` on the concurrent-writer's product-photo `<img>`)
- [x] Contract drift-lock (`creative-api-contract.test.ts`) + `creative-visible-write-endpoints.smoke.test.ts` reviewed **statically** — my changes touch none of the drift-locked `CREATIVE_*_ROUTE_CONTRACTS` arrays and both tests are contract→controller / allowlist (no reverse orphan-route check), so the unregistered `/ai/copy` is safe. _Could not execute under `bun test` here: pre-existing alias-resolution failure on `@wa-aas/contracts/*` + `@wa-aas/ui-kit/...` subpaths (files I didn't touch); tsc resolves them fine._
- [x] Secrets: LLM key is env-only (`@Value("...anthropic.api-key:")`), no literal committed — no central creative-app README to update; documented via this Scrolls set
- [ ] **Full backend rebuild-restart + live verification** — _blocked: human-gated (5–16 min, needs live key)_
- [ ] `bun run memory:refresh` — _optional; no structure/ownership change_
- [ ] ADR for the copy-generation contract — _optional follow-up_

## Notes / residual risks
- **Concurrency:** another agent in this shared checkout concurrently added a "product photo" section to `ProductCopyGenerator.tsx` (uses the existing marketing-generation image foundation). It was kept (coherent, compiles, lint-fixed) — the copy-generation deliverable is intact alongside it. Memory warns this co-agent may `git reset --hard`; **work is uncommitted — recommend committing to protect it.**
- **Email generate** replaces canvas text blocks wholesale (matches the existing AI-draft precedent; Undo recovers). Body is inserted as HTML from our own backend output; user reviews before send.
- **Provider default** is the deterministic local-dev copy provider until `CREATIVE_AI_ANTHROPIC_API_KEY` is set (go-live gate); default model `claude-sonnet-5`.
