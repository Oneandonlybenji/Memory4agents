# Creative Animation Generation Execution Checklist

Date: 2026-07-10
Owner lane: Creative app (`apps/creative-app`)
Status: Draft — execution checklist for the animation-generation strategy. **Anchors validated against the working tree 2026-07-10** (all file paths below confirmed to exist; stale first-draft paths corrected).
Companion: [strategies/creative-animation-generation-strategy-2026-07-10.md](../strategies/creative-animation-generation-strategy-2026-07-10.md) · [reports/creative-animation-generation-inventory-2026-07-10.md](../reports/creative-animation-generation-inventory-2026-07-10.md)

## Blocker (read first)

Phase 0's first item — **select a live external video/motion provider** — is a vendor + API-credentials + per-generation-cost decision only the repo owner can make. The five channels form a strict dependency chain (Phase 1 export needs a generated asset; Phase 2 consume needs Phase 1; etc.), so this checklist **cannot be parallel-fanned to N independent agents** while Phase 0 step 1 is unmade. What *can* proceed with no credentials: the Phase 1 export layer + parts of Phase 2, built and unit-tested against the existing `local-dev-video` placeholder provider. Do parallel file-mutating work in **git worktrees** (`isolation: "worktree"`) — a concurrent Codex agent in this checkout is known to run `git reset --hard HEAD`.

## Objective

Generate animated assets and deliver them, channel-correct and performance-safe, into SEO pages, ads, DR landing pages, emails, and product pages — extending the existing Creative Builder spine rather than building a parallel generator.

Verify with `bun run dev:creative` (creative-app is transitional/excluded from the default build). Respect boundary: `apps/**` must not import `services/**` — go through the generated contract.

## Phase 0 — Prove the generation spine

> **Provider research is done** — see [research/video-animation-provider-comparison-2026-07-10.md](../research/video-animation-provider-comparison-2026-07-10.md). Recommendation: wire **fal.ai** as the single generative node (one key spans cheap Wan/Pika ~$0.20–0.25 per 5s 720p clip → premium Veo 3.1/Kling, plus $0.02–0.04 images), with **Runway Gen-4 Turbo** as a cleaner-ownership fast fallback. **Do NOT build on OpenAI Sora** (Videos API hard-removed 2026-09-24). All generative providers emit **MP4 only** → the export/transcode step is required. What's still owner-gated: the vendor pick + funding a fal (or Runway) API key.

- [ ] Confirm current provider matrix in `services/creative/creative-service/ai-provider-runtime/provider-runtime-contract.json` (which providers support `text-to-video` / `image-to-video`).
- [ ] **[owner-gated]** Confirm the provider choice (recommended: fal.ai primary) and supply/fund the API credential.
- [ ] Select one real external video/motion provider to wire behind the placeholder `local-dev` path.
- [ ] Add the provider to `CreativeAiProviderRegistry.kt` (and its chat-gateway mirror) without breaking the existing `local-dev` deterministic path used by tests.
- [ ] Keep provider selection server-side/quota-gated; expose to the app only via the generated contract.
- [ ] Generate one real animation end-to-end in Creative Builder (`/creative/studios/creative-builder`) from a `text-to-video` node and confirm the asset persists via `media-management`.
- [ ] Capture a proof artifact (generated asset + graph) under `artifacts/`.

## Build status — offline chunk (2026-07-10) — ✅ LANDED & COMMITTED

Provider research done + the **offline consume layer** built, compiler-verified, and **committed** to `leadcaravan/checkout-ux-improvements`:
- `782106f13` — animation build (13 files: landing `animation` element + email `gif` block + export-seam stub + tests).
- `aae127974` — reconciliation fix (see below).
- The palette/properties/inspector wiring (`ComponentPanel.tsx`, `Inspector.tsx`, `PropertiesPanel.tsx`) landed via a concurrent checkpoint commit `6d395f2d3` that swept them in.

**Verification (at reconciled HEAD):** `check-types` clean on both creative-app and email-templates packages; `export-seam` 3/3, `gif-block` 4/4. `animation-element.test.ts` is still `bun test` module-alias-blocked (`@wa-aas/ui-kit/...` self-alias) — not a defect; tsc validates it. The real MP4→GIF/WebM transcoder stays a stub (blocked on the provider decision + encoding deps).

**Landing hazard that occurred (documented for the record):** a concurrent "builder-checklist swarm" was committing to the same branch during the land. A 3-way apply's cleanly-applied files got reverted; recovering them from the worktree then clobbered ~131 lines of the swarm's AI-copy-generation work in `EmailBuilder.tsx`. Caught via the commit's numstat (17+/131−), reconciled by restoring `6d395f2d3:EmailBuilder.tsx` (which holds both the AI-copy feature and the gif change) in `aae127974`. Lesson: on a branch with a live concurrent committer, restore-from-worktree can silently revert their committed work — diff against the concurrent HEAD, not the pre-fork HEAD.

## Phase 1 — Channel-aware export layer (load-bearing)

- [ ] Add an exporter (service-side or in `design-pipeline`) that takes a generated animation and emits: MP4/WebM + poster frame, animated GIF, and Lottie/JSON or CSS-keyframe output.
- [ ] Add a static-fallback generator (poster image) for every animated output.
- [ ] Enforce per-format weight caps (email GIF, ad-size video) at export time.
- [ ] Expose export options through the `ai-provider-runtime` / creative contract (no direct `services/**` import from the app).
- [x] Unit-test the export seam against a `local-dev` placeholder asset so CI stays offline-safe. *(export-seam.test.ts, 3/3 pass; passthrough only — real per-format tests come with the encoder.)*

> The export **seam** (typed `exportAnimationAsset()` passthrough) is built + tested. The real encoder (MP4/WebM/GIF/Lottie transcode + weight caps + contract exposure) stays unchecked above — blocked on the provider decision + adding encoding deps (no encoder libs exist yet; only `sharp`).

## Phase 2 — Consume generated assets in existing builders

- [x] Landing-page builder: `ElementRenderer` (`.../components/builder/ElementRenderer.tsx`) accepts a new `animation` element with poster/static fallback, autoplay-off, `preload="none"`, `onError`→poster. *Built + `check-types` clean; not browser-verified.*
- [ ] Verify editor↔renderer parity for the new animated element (export cases added to `EnhancedExportModal.tsx`; **browser/Playwright parity not yet run**).
- [x] Email builder: added a `gif` block that renders **img-only** (`<Img>`, no JS/video) with a required `fallbackSrc`. *Built + `check-types` clean; img-only confirmed by code review (serialize.tsx).*
- [ ] Confirm `SendDialog.tsx` renders the GIF/fallback correctly in an email-safe preview *(block serializes img-only; SendDialog preview not separately verified)*.

## Phase 3 — Per-channel specialization

- [ ] Ads: wire ad-size export off the IAB placement specs in `creative_components/creative_components/CreativeStudioSpecsTab.tsx` (banner/leaderboard/etc.); validate weight caps per placement.
- [ ] Product pages: add a product loop/spin export + Lottie micro-interaction path; lazy-load with poster fallback.
- [ ] SEO pages: add an LCP-safe variant (no above-fold autoplay video; CSS/Lottie preferred) and measure LCP/CLS before/after with `web-perf`.
- [ ] Replace `GraphicsLabPage.tsx` mock CTR data with real generated-vs-static comparison once assets exist (or clearly keep it flagged as mock).

## Phase 4 — Library, governance, gate-lift

- [ ] Reusable animated-asset library shared across landing-page + email + product surfaces (via `media-management`).
- [ ] Quota / billing / tenant-safety on generation and export.
- [ ] Safety/red-team pass for generated video (extend `CREATIVE_AI_RED_TEAM_CHECKLIST.md`).
- [ ] Lift the alpha "Lab" gate for Creative Builder in `route-registry.ts` only after the DoD proof below passes.

## Definition of done

- [ ] One generated animation published, correctly formatted and performance-safe, into: one live DR landing page, one email (GIF + fallback), and one ad size.
- [ ] Each has a static fallback; SEO/product placements pass an LCP/CLS budget.
- [ ] Generation + export are quota-gated and behind the contract boundary.
- [ ] Verified via `bun run dev:creative`, `bun run lint`, `bun run check-types`, and a scoped creative-app test run; proof artifacts stored under `artifacts/`.

## Known non-goals / out of scope

- [ ] Full desktop NLE / After Effects parity (tracked separately in `VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md`).
- [ ] Live ad-account budget/spend push (greenfield per production-readiness report).
