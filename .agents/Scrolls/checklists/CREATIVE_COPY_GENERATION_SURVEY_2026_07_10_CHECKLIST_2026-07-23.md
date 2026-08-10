---
status: active
source-report: .agents/reports/frontend-and-design/CREATIVE_COPY_GENERATION_SURVEY_2026-07-10.md
source-basename: CREATIVE_COPY_GENERATION_SURVEY_2026-07-10.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/CREATIVE_COPY_GENERATION_SURVEY_2026_07_10_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# CREATIVE_COPY_GENERATION_SURVEY_2026_07_10 — execution checklist

Source report: `CREATIVE_COPY_GENERATION_SURVEY_2026-07-10.md` (`.agents/reports/frontend-and-design/CREATIVE_COPY_GENERATION_SURVEY_2026-07-10.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Creative Copy-Generation Survey — 2026-07-10 — sections: Locations; The real AI pipeline (media only); By content type; Other content infra checked; Gap summary.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/mcp/figma/backlog/image-editing/checklists/CREATIVE_IMAGE_GENERATION_USE_CASE_CHECKLIST_2026-07-10.md` — 31/39 done (79%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md` — 28/30 done (93%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-animation-generation-checklist-2026-07-10.md` — 3/30 done (10%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/CREATIVE_COPY_GENERATION_SURVEY_2026-07-10.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — By content type

- [ ] Assess & close: `apps/creative-app/src/app/features/landing-page-builder/components/builder/ProjectSeoModal.tsx` — human-typed Title / Description / slug / canonical / OG fields. No AI.
- [ ] Assess & close: `.../builder/growthFeatures.ts` → `createAiPageSuggestion()` (line 282) emits `seoTitle`/`seoDescription` by **local string interpolation** of the brief (e.g. `` `${offerName} | Landing Page` ``, lines 293–294). Mock/scaffolding.
- [ ] Assess & close: Ad *creatives* are generated as **images/video** via Creative Builder (real). No text/ad-copy path.
- [ ] Assess & close: `apps/creative-app/src/app/features/marketing-content/components/create-post-modal.tsx` — caption box with **static** `suggestedHashtags`/`suggestedTimes` arrays. No generation.
- [ ] Assess & close: `.../landing-page-builder/components/builder/GrowthPanel.tsx` — "AI Draft" section, "Generate Page Draft" button; `generateDraft` calls `createAiPageSuggestion()`, which fills fixed headline/subheadline/CTA/section strings from the brief. **No LLM, no backend call.**
- [ ] Assess & close: Builder/canvas/persistence itself is real (`CreativeLandingPageProjectRepository.kt`) — only the copy is not generated.
- [ ] Assess & close: `apps/creative-app/src/app/features/email-builder/` (`api.ts`, `EmailBuilder.tsx`, `SendDialog.tsx`, `state.ts`) — real send/list backend via `/backend/email` (chat-gateway). **No AI subject/body generation.**
- [ ] Assess & close: No product-page copy or product-description generation feature exists. "product" appears only as campaign field data in `marketing-content/data/mock-data.ts`.

### Phase 3 — Other content infra checked

- [ ] Assess & close: `services/creative/creative-service/design-pipeline/` (`templates.js`, `creative-content-sync.js`, `examples/templates/*.json`) — **design/layout** scaffolding (Figma specs, tokens, placeholder copy like "Replace with primary headline"). Not text generation.
- [ ] Assess & close: `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ContentTab.tsx` — hardcoded `CopyTemplate` mock array. Static.
- [ ] Assess & close: `libraries/content/` — effectively empty; no prompt-template or copy-generation package exists.

### Phase 4 — Gap summary

- [ ] Assess & close: Strategy: `.agents/knowledge-base/Scrolls/strategies/creative-copy-generation-strategy-2026-07-10.md`
- [ ] Assess & close: Checklist: `.agents/knowledge-base/Scrolls/checklists/creative-copy-generation-checklist-2026-07-10.md`

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/CREATIVE_COPY_GENERATION_SURVEY_2026-07-10.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: apps/, design_system/, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
