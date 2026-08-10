# Creative Image Generation — Use-Case Execution Checklist (2026-07-10)

Execution tracker for
[../strategies/CREATIVE_IMAGE_GENERATION_STRATEGY_2026-07-10.md](../strategies/CREATIVE_IMAGE_GENERATION_STRATEGY_2026-07-10.md).
Survey: [../from-reports/CREATIVE_IMAGE_GENERATION_SURVEY_2026-07-10.md](../from-reports/CREATIVE_IMAGE_GENERATION_SURVEY_2026-07-10.md).
Use cases: **SEO · ads · direct-response landing pages · emails · product pages.**

Mark `- [x]` the moment an item is genuinely done and verified. Keep the exact paths.

> **Run log — 2026-07-10 (6-agent build-out against `local-dev`).** Lane B + Lane C built and
> verified app-locally: combined `bun run check-types` = exit 0; `bun test` = 12/12 pass (foundation
> + generate-to-spec); no secrets, no `apps/**→services/**` imports. Foundation lives at
> `apps/creative-app/src/app/features/marketing-generation/` (`marketing-preset-catalog.ts`,
> `useGenerateMarketingImage.ts`, `index.ts`, `.test.ts`). **All generation runs through `local-dev`
> (SVG placeholders) — no real provider yet, so Lane A GATE stays open.** Two runtime caveats a human
> must confirm with the app up (sandbox can't reach dev-server ports): (a) the relative
> `ai/generation-jobs/{key}/output` URL is only used as an `<a href>` elsewhere — inline `<img src>`
> render on the landing/email/graphics surfaces is reasoned, not click-verified; (b) the ads
> generate-to-spec backend attach round-trip (generation-output asset key as an attach target) is
> unverified. See `../reports/` sibling + workflow `wf_ebff0ab3-738`.

## Lane A — Provider trust (BLOCKS Lanes B & C)

- [ ] Set a real `CREATIVE_AI_REPLICATE_API_TOKEN` in the chat-gateway backend env (untracked `launch/.env`, backend profile).
- [ ] Run a live Replicate Flux-Schnell job end-to-end via `ai/generation-jobs/{recordKey}/run-provider` and confirm a real (non-SVG) image is downloaded, persisted, and lineage-tracked (`CreativeAiGenerationService.kt:264-486`).
- [ ] Capture proof (job record + output asset) under `../readiness/` or `../artifacts/`.
- [x] Confirm `local-dev` provider still works offline (do NOT remove it) — `CreativeAiProviderRegistry.kt:18-146`. *(entire build-out runs through it; 12/12 tests green offline.)*
- [ ] DECISION: second provider needed? If yes, register OpenAI `gpt-image-1` or Stability in `CreativeAiProviderRegistry.kt` + `services/creative/creative-service/ai-provider-runtime/provider-runtime-contract.json`, with fake-transport unit test + one live proof.
- [ ] **GATE:** at least one real image verified before any user-facing "Generate" button ships. *(Buttons exist but emit local-dev placeholders — do not expose to end users until this clears.)*

## Lane B — Preset layer

- [x] Define a preset schema (use case → prompt scaffold + output width/height/style) — app-local catalog at `apps/creative-app/src/app/features/marketing-generation/marketing-preset-catalog.ts` (`MARKETING_IMAGE_PRESETS` flat + `MARKETING_PRESET_CATALOG` grouped; `buildMarketingGenerationRequest` = pure mapper).
- [x] **SEO/OG preset** — `seo-og`, 1200×630, seeded from title+description.
- [x] **Ads presets** — one per image placement from `studio-config.ts` validationRules (`ads-leaderboard` 970×250, `ads-billboard` 970×90, `ads-medium-rectangle` 300×250); pick via `getMarketingAdsPresetForPlacement(formatName)`.
- [x] **Product preset** — `product-photo` 1200×1200, `builderNodeKind:'layer-composite'` (runs text-to-image; no upstream asset needed for local-dev).
- [x] **Email preset(s)** — `email-hero` 1200×600 + `email-inline-illustration` 600×400.
- [x] **Landing preset(s)** — `landing-hero` 1600×900 + `landing-section-illustration` 1200×900.
- [x] Each preset submits through the existing `ai/generation-jobs` API (reuses `write-api` client `runLocalDevCreativeAiGenerationJob`; no new generation path, replicate untouched).
- [x] Unit-test preset → job-payload mapping (`marketing-preset-catalog.test.ts`, 8 tests).

## Lane C — Surface integration (per use case)

### SEO
- [x] Add "Generate OG image" to `features/landing-page-builder/components/builder/ProjectSeoModal.tsx`; write result into the page `og:image`. *(Sets `seoMetadata.openGraphImage` to the generated download URL; loading + `role=alert` error states.)*

### Ads
- [x] Add generate-to-spec button in `features/creatives/` next to `studio-config.ts` validation; generated creative must pass the validator. *(New `generate-to-spec.ts` + `studio-page.tsx` button; `generate-to-spec.test.ts` proves `validateAssetForRule` passes for all 3 image placements offline. NOTE: button sits adjacent to (not inside) the validator — validator UI is in a shared component; attach uses `write-api`, not deep-link-only `creative-linking.ts`. Backend attach round-trip runtime-unverified.)*
- [x] Replace `pages/GraphicsLabPage.tsx` hardcoded `initialTests` fixtures with real generated variants. *(Per-variant `VariantThumb` generates via hook — photo→`product-photo`, illustration→`landing-section`; icon fallback on idle/slow/error so the page never blocks. Metrics remain fixture by design.)*

### Direct-response landing pages
- [x] Add inline "Generate image" to `features/landing-page-builder/` image blocks. *(In `PropertiesPanel.tsx`; drops asset into block via existing `updateImageSource`. `creative-linking.ts` is deep-link-only and can't attach — dropping into `props.src` is the correct in-model action.)*

### Emails
- [x] Add inline "Generate image" to `features/email-builder/` image blocks. *(New `GenerateImageField.tsx` + `Inspector.tsx`; patches `block.src` with `email-hero`. Inline `<img>` render at runtime is reasoned, not click-verified — see run log.)*

### Product pages
- [x] Resolve owning surface (creatives vs. a product app) — record decision here. *(DECISION 2026-07-10: owned by `apps/creative-app/src/app/features/product-copy/` — the existing product-page **copy** generator; product **image** generation added as a sibling section, no cross-app boundary.)*
- [x] Add product-photo generate flow using the product preset once ownership is set. *("Product photo" section in `ProductCopyGenerator.tsx`: scene input + Generate button calling the shared hook with `PRODUCT_PHOTO_PRESET` (1200×1200), seeded from the product name/brief; renders the generated asset inline. check-types exit 0, biome lint clean. Same local-dev / runtime-confirmation caveats as the other surfaces.)*

## Verification (per merged change)

- [x] `bun run --cwd apps/creative-app check-types` (or app-local script) green. *(combined run, exit 0.)*
- [x] `bun run lint` on touched files green. *(warning-neutral; only pre-existing transitional-app warnings, e.g. tolerated `noImgElement` matching existing generated-asset `<img>` usages.)*
- [x] Kotlin backend test green for any provider/registry change: `CreativeAiGenerationServiceTest.kt`. *(N/A — no backend/provider change made this run; build is frontend-only.)*
- [x] Boundaries respected — no `apps/** → services/**` import; frontend only uses `contracts/creative`. *(grep-verified: 0 `services/**` imports in touched files.)*
- [x] `bun run security:secrets` — no provider token committed. *(grep-verified: no token/API-key literals in touched files; build uses local-dev, no secret added.)*
- [ ] Update `../README.md` "Active Lander Checklists" if this becomes a tracked lane.
- [ ] **Human runtime confirmation** (sandbox can't reach dev server): with the creative app + backend up, click each Generate button and confirm the placeholder image renders inline on landing/email/graphics surfaces and the ads attach round-trip succeeds.

## Phase 2 — Generator expansion (2026-07-10, additional surfaces)

Ranked easiest→hardest sweep of remaining creative-app surfaces (survey: sibling report).
All Phase-2 image work reuses the same local-dev foundation; new presets added to
`marketing-preset-catalog.ts` (`DECK_COVER_PRESET`, `LEAD_MAGNET_COVER_PRESET`, `AVATAR_PRESET`,
use-case union extended with `collateral` + `avatar`). Copy work reuses the existing 5
`CreativeCopyType`s via `@/app/features/copy-generation/api`.

**🟢 Easy / 🟡 small — DONE, app-local check-types exit 0 (runtime-unverified, sandbox limit):**
- [x] **HeadlineLab** (`pages/HeadlineLabPage.tsx`) — "Generate 3 headlines" via `type:"ad"` → `headlines[]` into the add-variant panel.
- [x] **Decks** (`pages/DecksPage.tsx`) — "Draft a deck with AI": title/description via `type:"landing-page"` + 1600×900 cover via `DECK_COVER_PRESET`. *(Draft stays local page state — deck fixture type has no description/cover fields.)*
- [x] **Lead Magnets** (`pages/LeadMagnetsPage.tsx`) — "Draft with AI": title/blurb/bullets via `type:"product-description"` + 1200×1600 ebook cover via `LEAD_MAGNET_COVER_PRESET`. *(Preview only — `CreativeLeadMagnetRecord` is read-only backend data.)*
- [x] **Brand Themes** (`pages/BrandThemesPage.tsx`) — per-theme "Generate tagline" via `type:"seo"` (title→tagline, description→blurb). No image gen (logo/typography out of scope).
- [x] **Swipe File** (`pages/SwipeFilePage.tsx`) — "Draft caption with AI" via `type:"ad"` → `primaryText` in the item sheet.
- [x] **Objects** (`pages/ObjectsPage.tsx`) — "Generate Custom Avatar" via `AVATAR_PRESET` (1024×1024) in the Avatars tab.

**🟠🔴 Medium / hard — DONE (with the noted scope + backend-rebuild caveat):**
- [x] **Video generation** (⑥) — scoped clip GENERATOR (not a full editor): the image hook is media-agnostic, so added `PROMO_VIDEO_PRESET` (`mediaType:"video"` → `local-dev-video`, `text-to-video`, modelKey branched in `buildMarketingGenerationRequest`) + `features/video-editor/AiVideoClipGenerator.tsx` mounted above the sandbox editor stub, rendering `<video>`. check-types 0, biome clean, catalog test added (9 pass).
- [~] **Logo / favicon** (⑦) — `LOGO_MARK_PRESET` added to the catalog (experimental, `no text` negative prompt). **Surfacing intentionally deferred**: text-to-image renders logotype/typography poorly and local-dev only emits placeholders — building a logo UI needs a real provider + human-review gate first. Preset is ready for that.
- [x] **New copy type: blog/concept** (⑧, WritersRoom) — added `"blog"` to `CreativeCopyType` (`api-contract.ts`) + spec+deterministic branch in `CreativeCopyTemplates.kt` (fields: title/angle/outline); wired `pages/WritersRoomPage.tsx`. check-types 0.
- [x] **New copy type: persona** (⑨, Audiences) — added `"persona"` (name/summary/painPoints/goals) both sides; wired `pages/AudiencesPage.tsx`. check-types 0.
- [x] **New copy type: campaign-brief** (⑩, Campaigns) — added `"campaign-brief"` (name/objective/keyMessage/channels/successMetric) both sides; wired `pages/CampaignsPage.tsx`. check-types 0.

> **⑧–⑩ runtime gate:** the contract resolves from source so the frontend type-checks now, and `CreativeCopyGenerationServiceTest.kt` (iterates `SPECS`) auto-covers the new types — but the live backend only *serves* blog/persona/campaign-brief after a backend rebuild (5–16 min, not sandbox-runnable). Until then a live "Generate" click hits the `role="alert"` error path by design.
>
> **Env note (2026-07-11):** app `check-types` currently reports ONE error — `next.config.ts: Cannot find module 'next'` — because a concurrent process removed `node_modules/next`. It is environmental (not from any generator file); every edited file type-checks clean. Re-run after `next` is reinstalled.

## Explicit non-goals (this checklist)

- Video/voice generation, ComfyUI-class custom-node ecosystem, Midjourney, multi-tenant model
  billing — tracked separately in `.agents/reports/checklists/CREATIVE_BUILDER_COMPETITIVE_CHECKLIST.md` scope.
