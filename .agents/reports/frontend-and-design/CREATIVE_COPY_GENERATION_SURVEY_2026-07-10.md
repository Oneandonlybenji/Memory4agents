# Creative Copy-Generation Survey — 2026-07-10

> **STATUS UPDATE (2026-07-10):** This survey captured the *pre-existing* (empty) state. The gap has since been **built and verified** — see the completed checklist (`.agents/knowledge-base/Scrolls/checklists/creative-copy-generation-checklist-2026-07-10.md`). A synchronous copy endpoint `POST /backend/creative/ai/copy` (`CreativeCopyGenerationService`) now generates SEO / ad / landing-page / email / product-description copy; all five app surfaces are wired. Backend compiles + unit tests pass; frontend `check-types`/lint clean. Live Anthropic call + backend rebuild remain human-gated (needs `CREATIVE_AI_ANTHROPIC_API_KEY`).

**Scope:** What exists in the creative app/service to **generate text/copy** for SEO, ads, direct-response landing pages, emails, and product pages.

**Headline finding:** There is **no real (LLM-wired) text/copy generation anywhere in the creative surface.** The only genuinely wired AI generation is **media** (image / video / audio). Everything that looks like copy generation is a local string-template or a hardcoded mock.

---

## Locations

| Thing | Path | Notes |
|---|---|---|
| Creative app | `apps/creative-app` | Next.js subapp; features under `src/app/features/*`. Owner `product-growth`, status "transitional" (per `module-catalog.yml` / `.agents/MEMORY.md`). |
| Creative service (Node) | `services/creative/creative-service/` | Sub-packages: `ai-provider-runtime/`, `design-pipeline/`, `media-management/`, `swipe/`. |
| Creative backend (Kotlin, source-of-truth) | `services/creative/creative-service/creative/*.kt` | `CreativeController.kt`, `CreativeAiGenerationService.kt`, `CreativeAiProviderHttpTransport.kt`. Live copy runs inside `services/chat/chat-gateway/.../creative/`. |
| Provider contract | `services/creative/creative-service/ai-provider-runtime/provider-runtime-contract.json` | Declares the AI operation set. |

## The real AI pipeline (media only)

Creative Builder node graph → `CreativeAiGenerationService.kt` → `CreativeAiProviderHttpTransport.kt` (real `java.net.http.HttpClient` calls to external providers) → routes `/backend/creative/ai/models`, `/ai/generation-jobs`, `/ai/generation-jobs/{key}/progress|output`, `/ai/workflows`.

The contract + `apps/creative-app/src/app/features/creative-builder/graph-model.ts` confirm operations are strictly `text-to-image`, `image-to-image`, `text-to-video`, `text-to-speech`, etc. **"Text" here is only a prompt input feeding media nodes — never text output.**

---

## By content type

### SEO — manual only, no generation
- `apps/creative-app/src/app/features/landing-page-builder/components/builder/ProjectSeoModal.tsx` — human-typed Title / Description / slug / canonical / OG fields. No AI.
- `.../builder/growthFeatures.ts` → `createAiPageSuggestion()` (line 282) emits `seoTitle`/`seoDescription` by **local string interpolation** of the brief (e.g. `` `${offerName} | Landing Page` ``, lines 293–294). Mock/scaffolding.

### Ads — no ad-copy generation
- Ad *creatives* are generated as **images/video** via Creative Builder (real). No text/ad-copy path.
- `apps/creative-app/src/app/features/marketing-content/components/create-post-modal.tsx` — caption box with **static** `suggestedHashtags`/`suggestedTimes` arrays. No generation.

### Direct-response landing pages — template mock only
- `.../landing-page-builder/components/builder/GrowthPanel.tsx` — "AI Draft" section, "Generate Page Draft" button; `generateDraft` calls `createAiPageSuggestion()`, which fills fixed headline/subheadline/CTA/section strings from the brief. **No LLM, no backend call.**
- Builder/canvas/persistence itself is real (`CreativeLandingPageProjectRepository.kt`) — only the copy is not generated.

### Emails — send/compose real, copy generation absent
- `apps/creative-app/src/app/features/email-builder/` (`api.ts`, `EmailBuilder.tsx`, `SendDialog.tsx`, `state.ts`) — real send/list backend via `/backend/email` (chat-gateway). **No AI subject/body generation.**

### Product pages — no support at all
- No product-page copy or product-description generation feature exists. "product" appears only as campaign field data in `marketing-content/data/mock-data.ts`.
- (`apps/product-app` is a separate product-management surface, unrelated to copy.)

---

## Other content infra checked
- `services/creative/creative-service/design-pipeline/` (`templates.js`, `creative-content-sync.js`, `examples/templates/*.json`) — **design/layout** scaffolding (Figma specs, tokens, placeholder copy like "Replace with primary headline"). Not text generation.
- `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ContentTab.tsx` — hardcoded `CopyTemplate` mock array. Static.
- `libraries/content/` — effectively empty; no prompt-template or copy-generation package exists.

---

## Gap summary

| Content type | Copy generation today | Gap |
|---|---|---|
| SEO | Local string template only | No LLM |
| Ads | None | Full |
| Landing pages | Local string template only | No LLM |
| Emails | Send real, copy none | No LLM |
| Product pages | None | Full |

**Real copy generation is missing for all five types.** No LLM (OpenAI/Anthropic/etc.) is invoked anywhere in the creative app or service for text — the entire AI runtime is media-only. Building this out is greenfield; the natural foundation is the existing media AI provider runtime (`ai-provider-runtime/` + `CreativeAiProviderHttpTransport.kt`), extended with a text/completion operation, plus a copy-generation feature in the app.

**Companion docs:**
- Strategy: `.agents/knowledge-base/Scrolls/strategies/creative-copy-generation-strategy-2026-07-10.md`
- Checklist: `.agents/knowledge-base/Scrolls/checklists/creative-copy-generation-checklist-2026-07-10.md`
