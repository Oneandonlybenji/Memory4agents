# Video Editor Pro Parity Strategy Checklist

Date: 2026-06-15
Owner lane: Creative app
Status: Draft strategy and execution checklist

## Objective

Make the Creative app video editor capable of the same core job categories as Final Cut Pro, Adobe Premiere Pro, Avid Media Composer, and DaVinci Resolve, while staying honest about a web-first rollout path.

The target is not a full desktop NLE clone in one pass. The target is a production-grade Creative video workflow that can ingest media, organize assets, edit on a timeline, generate captions and assisted edits, preview accurately, render reliably, and enforce tenant, quota, billing, safety, and asset-governance requirements.

## Current Local State

### Code Surface

- [ ] Canonical route: `/creative/studios/clip-editor`.
- [ ] Legacy compatibility route: `/tools/video-editor` redirects through App Shell and Creative route bridges.
- [ ] Current implementation lives under `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/`.
- [ ] Current app status is lab/preview in `apps/creative-app/src/app/route-registry.ts`.
- [ ] Stale documentation/catalog references still describe a sandbox-owned tool path.

### Verified Build State

- [ ] Build command attempted from `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/`.
- [ ] `bun run build` currently fails before source compilation because `vite` is not installed/resolved for the nested package.
- [ ] Static scan found broken generated imports containing `} undefined;` in several page/component files.

### Current Feature Coverage

- [ ] Media import creates browser object URLs and reads basic media metadata.
- [ ] Local in-memory editor state has media files, bins, tracks, clips, sequences, markers, selection, undo/redo, labels, track controls, and timeline actions.
- [ ] Timeline UI supports zoom, playhead, drag, trim, snapping, razor, track reordering, and media drop.
- [ ] Source monitor supports media browsing, playback, in/out state, and insert actions.
- [ ] Program monitor previews only the currently active top video/image clip.
- [ ] Export dialog uses browser-side FFmpeg for simple single-file or concat export.
- [ ] Color, Fusion, and Fairlight pages are rich UI prototypes, but they are not connected to a real render graph.
- [ ] Hugging Face panel calls provider APIs from the frontend and stores a token in local storage, which conflicts with Creative AI red-team guidance.

### Material Gaps

- [ ] Source in/out points are not applied when inserting clips.
- [ ] Timeline start gaps, layered tracks, track visibility, mute/solo, opacity, clip speed, reverse, effects, transitions, captions, and real audio mixing are not represented in export.
- [ ] Preview and export are not driven by one deterministic render graph.
- [ ] Projects, timelines, assets, renders, AI jobs, quotas, review state, and safety state are not persisted through the production Creative backend.
- [ ] Browser-only FFmpeg is not sufficient as the primary production render path.
- [ ] Video/audio variant generation, duration probing, posters, and waveforms remain open in the central asset-storage checklist.

## Reports And Repo Sources Reviewed

- [ ] `.agents/tool/video-editor/README.md`
- [ ] `.agents/apps/Sandboxscrolls/tools/video-editor.md`
- [ ] `.agents/Scrolls/indexes/TOOLS_PRODUCTION_DIFFICULTY_ADOPTION_INDEX_2026_06_11.md`
- [ ] `.agents/Scrolls/strategies/asset-storage-implementation-strategy.md`
- [ ] `.agents/reports/strategy-and-assessments/ASSET_AND_BLOB_STORAGE_INDEX.md`
- [ ] `.agents/Scrolls/checklists/asset-storage-implementation-checklist.md`
- [ ] `.agents/Scrolls/research/webgl-capabilities-research.md`
- [ ] `.agents/Scrolls/research/webgl-and-threejs-research.md`
- [ ] `.agents/Scrolls/research/web-animation-tech-report.md`
- [ ] `.agents/apps/Creativescrolls/research/huggingface-model-integration-recommendations-2026-06-06.md`
- [ ] `.agents/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md`
- [ ] `.agents/Scrolls/reports/ASSET_SLOT_OPPORTUNITY_AUDIT.md`

## External Product Baseline

Research was limited to official vendor pages, help pages, release notes, and official PDF guides.

- [ ] Apple Final Cut Pro: https://www.apple.com/final-cut-pro/
- [ ] Apple Final Cut Pro release notes: https://support.apple.com/en-us/102825
- [ ] Adobe Premiere Pro features: https://www.adobe.com/products/premiere/features.html
- [ ] Adobe Premiere Pro whats new: https://helpx.adobe.com/premiere-pro/using/whats-new.html
- [ ] Adobe Premiere text-based editing: https://helpx.adobe.com/premiere/desktop/edit-projects/edit-video-using-text-based-editing/overview-of-text-based-editing.html
- [ ] Avid Media Composer: https://www.avid.com/media-composer
- [ ] Avid Media Composer 2025.12 whats new PDF: https://resources.avid.com/SupportFiles/attach/Media_Composer/2025.12/Media_Composer_v2025.12_What%27s_New.pdf
- [ ] Blackmagic DaVinci Resolve: https://www.blackmagicdesign.com/products/davinciresolve
- [ ] DaVinci Resolve 21 new features guide PDF: https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf

## Competitor Capability Baseline

| Capability family | Final Cut Pro | Adobe Premiere Pro | Avid Media Composer | DaVinci Resolve | Creative app implication |
| --- | --- | --- | --- | --- | --- |
| Media ingest and organization | Libraries, events, keyword collections, proxy and optimized media workflows | Project panel, bins, productions, proxies, broad format support | Bins, shared projects, managed media, broadcast/film project discipline | Media page, bins, metadata, proxy workflows, Blackmagic Cloud media flow | Need tenant-backed projects, bins, metadata, proxies, posters, waveforms, rights, and relinkable asset records |
| Timeline editing | Magnetic timeline, connected clips, multicam, compound clips, object tracking, speed tools | Standard track timeline, insert/overwrite, ripple/roll/slip/slide, multicam, nested sequences | Deep trim tools, script workflows, multicam, shared editing, turnover formats | Cut and Edit pages, multicam, sync, nested timelines, speed tools | Need a reliable track editor first, then optional magnetic/storyline mode later |
| Playback and render performance | Optimized for Apple silicon, background rendering, proxy/optimized media | Hardware acceleration, proxies, render cache, production codecs | High-end editorial performance, shared storage workflows | GPU-heavy playback, render cache, proxy media, optimized media | Need proxy-first preview, render cache, async server render jobs, and browser fallback rules |
| Transcripts and captions | Transcribe to Captions added in Final Cut Pro 11 | Text-based editing, transcript search, captions, speech workflows | ScriptSync/PhraseFind style editorial search and script matching | Transcription, subtitle/caption workflows, AI-assisted editing features | Need ASR jobs, transcript search, text-to-timeline edits, captions editor, SRT/VTT export |
| AI assistance | Magnetic Mask, Transcribe to Captions, AI enhanced light/color, smooth slow motion | Generative Extend, media intelligence/search, text-based workflows, audio cleanup | PhraseFind/ScriptSync and professional editorial assistance | Neural Engine/AI tools across edit, color, audio, media workflows | Need backend-owned AI provider layer, async jobs, provenance, quota controls, and red-team gates |
| Color and HDR | Color wheels, curves, masks, HDR, LUTs, scopes | Lumetri color, masks, LUTs, color management | Professional finishing and color correction integrations | Industry-leading Color page, scopes, HDR, node workflows | Need real color parameters, preview shaders, scopes, LUT support, and export application |
| Audio | Audio lanes, roles, fades, EQ/noise tools | Essential Sound, remix, enhance speech, audio track mixer | Broadcast/film audio turnover and editorial mixing | Fairlight page, buses, meters, effects, loudness | Need waveform, meters, gain/keyframes, track mixer, ducking, loudness, and audio render |
| Effects and motion | Titles, generators, transitions, object tracker, Motion integration | Effects, masks, keyframes, Essential Graphics, After Effects integration | Effects, titles, motion adapters, finishing integrations | Fusion node VFX and motion graphics inside Resolve | Need a first-class effect graph with keyframes, transitions, titles, masks, and render parity |
| Delivery and interchange | Export presets, Compressor integration, captions, Apple formats | Adobe Media Encoder, presets, captions, frame.io/review flows | AAF/EDL/turnover, broadcast formats, shared finishing | Deliver page, presets, codec control, review/cloud workflows | Need render queue, presets, captions export, and later OTIO/AAF/FCPXML-style interchange |
| Collaboration and governance | Library sharing workflows and Apple ecosystem handoff | Productions, team/collaboration, review integrations | Strong shared editorial and enterprise workflows | Blackmagic Cloud collaboration | Need workspace collaboration, comments, versions, approvals, roles, billing, and audit logs |

## Product Strategy

### Positioning

- [ ] Build a web-first campaign and social video editor inside Creative.
- [ ] Prioritize high-frequency Creative jobs first: cut clips, add captions, add voiceover/music, apply brand templates, resize for platforms, export/publish.
- [ ] Keep high-end film and broadcast parity as a staged expansion, not the first public promise.
- [ ] Treat Final Cut Pro, Premiere Pro, Media Composer, and Resolve as parity references for workflow categories, not as a requirement to copy every implementation detail.

### Architecture Decisions

- [ ] Keep `/creative/studios/clip-editor` in lab until P0 completion proof exists.
- [ ] Move or wrap the editor into a normal Creative feature surface instead of leaving production work under `roadmap/editor-workbench`.
- [ ] Make the timeline model serializable and backend-owned.
- [ ] Use central Creative asset storage for all imported and generated media.
- [ ] Generate posters, duration metadata, waveform metadata, and proxy variants through the asset pipeline.
- [ ] Use a deterministic render graph shared by preview and export.
- [ ] Use server-side or worker-backed render jobs as the production export path.
- [ ] Keep browser FFmpeg only as a local preview/prototype fallback unless it is explicitly productized with limits.
- [ ] Move Hugging Face and other AI provider calls behind a backend-owned Creative AI provider layer.
- [ ] Attach provenance, model, safety, rights, cost, and quota metadata to generated video/audio outputs.
- [ ] Add test fixtures that prove preview/export match the timeline model for trims, gaps, layers, speed, audio, captions, and transitions.

## P0 Checklist - Make The Current Editor Real

P0 is the minimum bar before the app can be described as a working production video editor.

Status: Local implementation pass closed on 2026-06-15. Several P0 foundation rows are now complete with local proof, including backend-backed project persistence and render-job queue scaffolding. P0 as a whole remains open because central asset ingestion/variants, production render-worker output, full preview/audio parity, browser route proof, and end-to-end asset/render proof remain open.

Close-out note: this pass moved the video editor from strategy-only toward a backend-backed Creative workbench. The next P0 pass should start with central upload/asset-record integration for imported video/audio, then connect queued render jobs to a real worker that writes output assets, then capture browser route proof for `/creative/studios/clip-editor`.

### Ownership And Build

- [x] Decide final app-owned implementation path under Creative and move/wrap the workbench editor accordingly.
  - Proof: `apps/creative-app/src/app/features/video-editor/CreativeVideoEditorPage.tsx` owns the route boundary for `/creative/studios/clip-editor` and wraps the current route implementation while the standalone workbench remains under the Creative app.
- [x] Fix broken `} undefined;` imports in editor files.
  - Proof: repaired resizable imports in `App.tsx` and Media/Cut/Fusion/Color/Fairlight/Deliver page files; `rg "\} undefined;" apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app` returns no matches.
- [x] Resolve the nested Vite/build dependency problem or integrate the editor into the Creative app build.
  - Proof: added a local lockfile/dependencies and `bun run build` now succeeds in `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool`.
- [x] Add route-level smoke tests for `/creative/studios/clip-editor`.
  - Proof: `bun test apps/creative-app/src/app/sandbox-route-smoke.test.ts` passes with `/creative/studios/clip-editor` covered as `creative-workbench`.
- [x] Update stale sandbox-owned docs and catalogs to point at Creative ownership.
  - Proof: updated `.agents/tool/video-editor/README.md`, `.agents/apps/Sandboxscrolls/tools/video-editor.md`, and `apps/app-shell-app/platform/workspace-ui/src/lib/sandbox-route-catalog.ts`.
- [x] Add a README for the Creative video editor with route, package, build, test, and known limits.
  - Proof: added `apps/creative-app/src/app/features/video-editor/README.md` and updated the standalone workbench `README.md`.

### Timeline Model

- [x] Define a versioned `VideoProject` schema with workspace, project, sequence, bin, track, clip, marker, effect, caption, render, and asset references.
  - Proof: added `timelineModel.ts` in the workbench and shared contract types in `libraries/contracts/creative/src/video-editor.ts`; `bun test libraries/contracts/creative/src/index.test.ts` passes.
- [x] Persist project/timeline state through the Creative backend instead of local-only reducer state.
  - Proof: added `creative_video_editor_projects`, `creative_video_project_assets`, and `creative_video_render_jobs` in `V163__create_creative_video_editor_tables.sql`; added `CreativeVideoEditorRepository` and `/backend/creative/video-projects` controller routes; added `creativeVideoProjectApi.ts` so File > Save/Ctrl+S can save backend-backed timelines and falls back locally when media is still object-URL-only. `./gradlew :test --tests chat.gateway.creative.CreativeVideoEditorRepositoryTest --tests chat.gateway.migration.CreativeVideoEditorMigrationTest` passes, and `bun run test` passes in the workbench package.
- [ ] Add reducer/unit tests for insert, overwrite, ripple delete, razor, trim, duplicate, undo/redo, track visibility, mute, lock, and sequence duration.
- [ ] Apply Source Monitor in/out points when inserting or overwriting clips.
  - Partial proof: `SourceMonitor.tsx` passes `state.inPoint` and `state.outPoint` into `addClipToTimeline`, which uses `createTimelineClipFromMedia` for insert. Overwrite behavior remains open.
- [ ] Normalize clip duration behavior for speed, reverse, frame hold, and trim changes.
- [x] Add timeline validation for missing media, negative time, invalid trim ranges, and orphaned tracks.
  - Proof: `validateSequenceTimeline` covers missing media, missing tracks, negative starts, invalid durations, invalid source ranges, invalid speed, and marker warnings; `bun run test` passes in the workbench package.

### Asset Storage And Media Pipeline

- [ ] Replace object-URL-only imported media with central asset records after upload completion.
- [ ] Generate and persist video poster frames.
- [ ] Probe and persist video duration, dimensions, frame rate, codec, and audio stream metadata.
- [ ] Generate and persist audio duration and waveform metadata.
- [ ] Create proxy variants for timeline preview.
- [ ] Keep originals private unless an explicit export/download flow is used.
- [ ] Add tenant, workspace, rights, checksum, scan, and status checks before an asset can be used in a timeline.
- [ ] Show clear UI states for upload pending, processing, ready, failed, and missing asset.

### Preview Engine

- [ ] Define a render graph that represents tracks, clips, trims, transforms, opacity, volume, captions, transitions, and effects.
  - Partial proof: `buildSequenceRenderGraph` now centralizes tracks, clips, trims, opacity, volume, active video layers, active audio layers, and validation issues. Transform, caption, transition, and effect graph evaluation remains open.
- [x] Make Program Monitor use the render graph rather than only the top current video/image clip.
  - Proof: `ProgramMonitor.tsx` now selects active visible video/image layers from `buildSequenceRenderGraph` and maps timeline time through `getClipPlaybackSourceTime`.
- [ ] Respect track visibility, mute, solo, lock, clip enabled state, opacity, volume, in/out, and timeline gaps.
- [ ] Add audio preview that mixes active audio clips with track mute/solo and clip volume.
- [ ] Add frame-accurate playhead mapping for trimmed clips and speed changes.
- [ ] Add safe fallback for unsupported codecs or assets that are still processing.

### Export And Render

- [x] Build an async render-job API for a single sequence.
  - Proof: `CreativeVideoEditorRepository.createRenderJob` queues `creative_video_render_jobs` records for a sequence, `CreativeController.createVideoRenderJob` exposes `/backend/creative/video-projects/{recordKey}/render-jobs`, and `buildCreativeVideoRenderJobCreateRequest` builds a matching frontend request from the active sequence/render graph.
- [ ] Produce at least one production MP4 export preset that respects trim ranges, gaps, track layering, opacity, audio, captions, and project resolution.
- [ ] Persist render job status, logs, output asset, failure reason, and retry state.
  - Partial proof: `creative_video_render_jobs` now persists status, logs, validation, output asset fields, failure reason, and retry count for queued jobs. Worker-side updates, output asset creation, and retry/cancel mutations remain open.
- [ ] Add cancel/retry controls.
- [x] Add server-side validation so a user can render only workspace-owned assets.
  - Proof: `validateMediaAssetScope` requires render assets to resolve to `asset_records.id` for the active organization and exact workspace before queueing; `CreativeVideoEditorRepositoryTest` covers ready-asset queueing and rejects assets outside the active workspace with rollback.
- [ ] Add export proof that output duration, dimensions, audio presence, and caption output match the sequence.

### AI And Safety

- [x] Remove frontend provider tokens and direct Hugging Face calls from the production path.
  - Proof: replaced `HuggingFacePanel.tsx` with a backend-only AI job guard panel, removed `@huggingface/inference` from the workbench package, and `rg "@huggingface|HfInference|hf_api_key|api-inference\.huggingface|huggingface\.co/api" apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool` returns no matches.
- [ ] Route AI generation, transcription, TTS, and enhancement through a backend Creative AI provider layer.
- [ ] Store generated outputs as Creative assets with model, prompt, provider, safety, rights, and provenance metadata.
- [ ] Gate video/audio AI workflows behind the Creative AI red-team checklist.
- [ ] Add quota, billing, rate-limit, and abuse controls before enabling AI video/audio jobs for users.

### P0 Verification

- [x] `bun run build` passes for the Creative app or integrated editor package.
  - Proof: `bun run build` passes in `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool`.
- [ ] Targeted timeline reducer tests pass.
  - Partial proof: `bun run test` passes in the workbench package with 6 timeline model tests and 20 assertions. Full reducer action coverage for insert, overwrite, ripple delete, razor, trim, duplicate, undo/redo, track visibility, mute, lock, and sequence duration remains open.
- [ ] Route smoke test opens `/creative/studios/clip-editor`.
  - Partial proof: static route smoke matrix passes for `/creative/studios/clip-editor`. Browser route-open proof remains open.
- [ ] Browser proof imports a video, trims it, inserts it using source in/out, previews it, exports it, and downloads or stores the render output.
- [ ] Asset proof shows original, poster, metadata, waveform/proxy where applicable, and output render asset records.
- [x] Security proof shows workspace isolation and provider tokens never reach the browser.
  - Proof: `CreativeVideoEditorRepositoryTest` covers exact workspace asset validation and rollback on missing/out-of-scope assets; `HuggingFacePanel.tsx` no longer imports or calls Hugging Face and the unsafe-provider scan returns no matches.
- [ ] Checklist status is updated with command output, route proof, and render proof.
  - Partial proof: this section now records passing build, static route smoke, contract, backend persistence/render-queue, and timeline model test evidence. Browser route proof and output render proof remain open because production render-worker execution is not implemented.

### P0 Proof Log

- [x] `bun run test` from `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool`: 9 pass, 0 fail, 33 assertions.
- [x] `bun run build` from `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool`: Vite build succeeded, 5217 modules transformed.
- [x] `bun test libraries/contracts/creative/src/index.test.ts`: 4 pass, 0 fail, 28 assertions.
- [x] `bun test apps/creative-app/src/app/creative-api-contract.test.ts`: 13 pass, 0 fail, 264 assertions.
- [x] `bun test apps/creative-app/src/app/sandbox-route-smoke.test.ts`: 2 pass, 0 fail, 330 assertions.
- [x] `./gradlew :test --tests chat.gateway.creative.CreativeVideoEditorRepositoryTest --tests chat.gateway.migration.CreativeVideoEditorMigrationTest` from `services/chat/chat-gateway`: BUILD SUCCESSFUL.
- [ ] `bun test apps/creative-app/src/app/route-registry.test.ts`: not a video-editor proof gate yet; current run failed on existing `/creative/email-manager/builder` registry coverage, unrelated to `/creative/studios/clip-editor`.

## P1 Checklist - Reach Credible Pro Workflow Coverage

P1 is the bar where the editor can support serious Creative production work and compete with the common daily workflows in the reference tools.

### Editing Operations

- [ ] Add insert, overwrite, replace, lift, extract, ripple delete, roll trim, ripple trim, slip, slide, and match frame.
- [ ] Add linked audio/video editing with unlink/relink controls.
- [ ] Add snapping to clip edges, markers, playhead, captions, and sequence boundaries.
- [ ] Add keyboard shortcuts for selection, blade, trim, zoom, play/pause, shuttle, mark in/out, insert, overwrite, undo, redo, cut, copy, paste, delete.
- [ ] Add J/K/L shuttle behavior and frame step controls.
- [ ] Add nested sequences or compound clips.
- [ ] Add multicam or synced-angle editing for at least two camera sources.
- [ ] Add sequence settings for aspect ratio, frame rate, resolution, color space, and audio sample rate.

### Captions And Text-Based Editing

- [ ] Add ASR transcription jobs for imported audio/video.
- [ ] Add searchable transcript panel.
- [ ] Add text-based rough cut actions that remove transcript ranges from the timeline.
- [ ] Add caption track creation from transcript.
- [ ] Add caption editing, timing adjustment, style controls, and burn-in toggle.
- [ ] Export captions as SRT and VTT.
- [ ] Store transcript/caption provenance and language metadata.

### Audio

- [ ] Display waveforms on clips and tracks.
- [ ] Add track meters and a master meter.
- [ ] Add clip gain, track volume, pan, mute, solo, and keyframed volume automation.
- [ ] Add audio fades and crossfades.
- [ ] Add voiceover recording or upload flow.
- [ ] Add TTS/voice generation only through the backend provider layer.
- [ ] Add automatic ducking for voice/music.
- [ ] Add basic noise reduction or enhance-speech workflow.
- [ ] Add loudness target checks for export presets.

### Color, Effects, Titles, And Motion

- [ ] Wire the Color page to real clip parameters and preview/export.
- [ ] Add exposure, contrast, saturation, temperature, tint, curves, LUT, and basic color wheels.
- [ ] Add preview scopes that reflect current frame data where feasible.
- [ ] Add transform controls for position, scale, rotation, crop, and opacity.
- [ ] Add keyframes for transform, opacity, volume, and effect parameters.
- [ ] Add title/text layers with font, size, color, alignment, shadow, and background controls.
- [ ] Add basic transitions: cut, dissolve, dip, wipe, slide.
- [ ] Add basic masks and chroma key as guarded effects.

### Delivery

- [ ] Add export presets for 1080p, 4K, vertical 9:16, square 1:1, and platform-specific social outputs.
- [ ] Add background render queue with multiple jobs.
- [ ] Add render progress, estimated time remaining, cancel, retry, and logs.
- [ ] Add export preview/approval before publish.
- [ ] Add output asset versioning.
- [ ] Add download and share-link controls subject to workspace permissions.

### Collaboration

- [ ] Add project versions and restore.
- [ ] Add review comments tied to timeline timecode.
- [ ] Add approval states for draft, review, approved, rendered, and published.
- [ ] Add activity/audit log entries for imports, edits, renders, AI jobs, and publish actions.
- [ ] Add workspace role checks for edit, render, review, publish, and admin actions.

### P1 Verification

- [ ] End-to-end test imports video/audio, creates captions, performs text-based edits, adds title and music, exports vertical and widescreen presets, and verifies output assets.
- [ ] Browser test covers keyboard editing, trim tools, captions, audio controls, color controls, and render queue UI states.
- [ ] Render tests compare expected timeline duration, caption timing, audio presence, and frame dimensions.
- [ ] Cost/quota tests cover AI transcription, TTS, video generation, and render jobs.

## P2 Checklist - Advanced Pro Parity

P2 is the expansion tier for high-end editorial, finishing, collaboration, and interchange workflows.

### Advanced Timeline And Editorial

- [ ] Add optional magnetic/storyline editing mode inspired by Final Cut Pro workflows.
- [ ] Add advanced multicam editing with more angles, audio sync, angle switching, and angle metadata.
- [ ] Add proxy/offline/online relink workflows.
- [ ] Add timeline comparison and version diff.
- [ ] Add collaborative live editing or controlled collaborative locking.
- [ ] Add advanced trimming UI with dual preview and precision trim controls.

### Interchange And Professional Delivery

- [ ] Add OTIO import/export as the first interchange format.
- [ ] Evaluate FCPXML import/export.
- [ ] Evaluate AAF/EDL export for finishing/turnover.
- [ ] Add caption interchange beyond SRT/VTT where needed.
- [ ] Add broadcast/compliance presets if the product needs that market.
- [ ] Add render farm or distributed render workers if demand justifies it.

### Advanced Color And VFX

- [ ] Add node-based effects only after the linear effect graph is stable.
- [ ] Add advanced masks, object tracking, planar tracking, rotoscoping, and keyers.
- [ ] Add HDR color management and monitoring strategy.
- [ ] Add color-managed preview and export validation.
- [ ] Add shared looks/LUT libraries for workspace brands.
- [ ] Add generated motion templates and reusable title packs.

### Advanced AI

- [ ] Add AI media intelligence search across visual content, speech, objects, people, and brand terms.
- [ ] Add rough-cut generation from briefs, transcripts, and selected assets.
- [ ] Add auto-reframe and platform variant generation.
- [ ] Add generative extend-style clip extension only after safety, rights, and cost controls are proven.
- [ ] Add AI mask/object selection and background removal for video.
- [ ] Add AI color/audio suggestions with explicit user approval.

### Ecosystem And Scale

- [ ] Add plugin or template extension points.
- [ ] Add brand-kit enforcement for fonts, colors, captions, safe zones, and logo placement.
- [ ] Add campaign publishing integrations.
- [ ] Add cloud review rooms for clients/stakeholders.
- [ ] Add enterprise storage policies, retention, legal hold, and export audit trails.
- [ ] Evaluate desktop helper or offline mode only if browser constraints block target workflows.

### P2 Verification

- [ ] Interchange round-trip tests preserve clip timing, sequence settings, track layout, captions, and media references.
- [ ] Advanced render tests cover HDR/color-managed output if shipped.
- [ ] Collaboration tests cover concurrent edits, locks, version restore, comments, approvals, and audit logs.
- [ ] AI tests cover provenance, review, safety labels, quota, and rollback for every advanced AI workflow.

## Sequencing Recommendation

1. Finish P0 foundations before adding more pro UI. The current UI already suggests Color/Fusion/Fairlight-level ambition, but the production gap is persistence, render correctness, asset governance, and safety.
2. Treat captions/transcripts as the first major P1 differentiator. All four reference products are investing in transcript, AI, or assistant workflows, and this is achievable in a web-first Creative app with backend ASR jobs.
3. Treat social/campaign exports as the first delivery vertical. This creates immediate product value without needing every broadcast and film turnover workflow.
4. Defer advanced node VFX, professional interchange, HDR finishing, and live collaboration until the editor model and render graph are stable.

## Immediate Next Work Items

- [ ] Fix the editor package build enough to compile source and expose real TypeScript errors.
- [ ] Repair generated `} undefined;` imports.
- [ ] Create the app-owned Creative video editor feature path or route wrapper.
- [ ] Update stale sandbox docs/catalog ownership references.
- [ ] Draft the `VideoProject` schema and timeline reducer test matrix.
- [ ] Connect imported media to central asset storage and close the open video/audio metadata extraction checklist rows.
- [ ] Replace browser-only export with a minimal async render-job design.
- [ ] Remove or hard-disable frontend AI provider-token flows until backend Creative AI provider work is complete.
