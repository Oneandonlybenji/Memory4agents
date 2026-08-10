# Video Editing and Publishing Workflow Improvement Report

**Date:** 2026-06-21  
**Status:** Research-backed workflow recommendation  
**Scope:** Editing, repurposing, review, publishing, and measurement workflow for producing more video content with less manual edit time.

---

## Executive Summary

The fastest path to reducing edit time is to stop treating each video as a custom production. The recommended operating model is a **record once, publish many times** pipeline:

1. Record longer pillar content.
2. Create the rough cut inside **DaVinci Resolve**, using text-based editing if the selected Resolve edition supports it.
3. Generate short-form clip candidates with AI tools.
4. Polish only the best cuts with reusable Resolve templates, Fusion titles, subtitle styles, Fairlight audio settings, and Deliver presets.
5. Centralize review in one timestamped approval pass.
6. Batch upload and schedule content across channels.
7. Review performance weekly and feed winning topics back into planning.

The main process change is moving human effort from low-value timeline hunting and repetitive formatting into higher-value selection, framing, story, title, thumbnail, and final quality control.

**Selected editing platform:** DaVinci Resolve. Resolve should be the production hub for ingest, edit, color, audio, subtitles, exports, and template management. Use Resolve Studio if the pilot depends on Blackmagic's Studio-only AI/text-based capabilities.

---

## Target Operating Model

### 1. Plan Content As Pillars And Derivatives

Each recording session should be planned as one pillar asset plus derivative assets.

| Input | Primary Output | Derivative Outputs |
| --- | --- | --- |
| 20-60 minute interview, walkthrough, demo, podcast, webinar, or internal explainer | 1 long-form YouTube/video asset | 3-10 Shorts/Reels/TikToks, 2-5 LinkedIn/social posts, 1 recap/article, thumbnail variants |
| 5-15 minute tactical answer or product walkthrough | 1 mid-form video | 2-5 short clips, 1 carousel/thread, FAQ snippet |
| Live call, customer question, demo, or teardown | 1 edited highlight | 1-3 short clips, objection-handling script, sales enablement snippet |

### 2. Shift Rough Cuts To Transcript-First Editing

Use transcript editing for the first pass instead of scrubbing the timeline manually.

Selected workflow:

- **DaVinci Resolve Studio** should be the preferred transcript-first editing path if the team wants text-based editing inside the main edit project. Blackmagic lists text based editing as a Studio capability.
- If the team starts with the free version of DaVinci Resolve, use an external transcript as a paper-edit guide and cut in Resolve with markers, source timecodes, and labeled timeline sections.
- Keep the transcript and source timecodes in `02-transcript/` and `06-publishing/metadata.md` so every short clip can be traced back to the original recording.

This step is where the biggest editing-time reduction should come from because removing pauses, false starts, filler sections, and weak answers becomes a text edit before visual polish begins.

### 3. Use AI Clip Generation For Candidate Discovery

Use AI clip tools to generate short-form candidates, then keep human judgment in the final selection loop.

Recommended candidates to test:

| Tool | Best Use |
| --- | --- |
| Riverside Magic Clips | Recording plus automatic highlight detection, captions, branding, and platform-ready aspect ratios. |
| CapCut long-video-to-short | Fast creator workflow for turning longer videos into short clips. |
| OpusClip | High-volume long-form-to-short-form candidate generation and social republishing workflow. |
| DaVinci Resolve vertical timelines and Smart Reframe | Finishing selected short clips in the same Resolve project after candidates are chosen. |

AI should produce the first pile of options. A human should still select the final clips, fix context gaps, adjust titles/hooks, and reject clips that are accurate but not useful.

### 4. Template The Repetitive Work

Create reusable templates before scaling volume.

Required templates:

- Long-form intro/outro sequence.
- Short-form hook/title card.
- Fusion lower-thirds and name/title graphics.
- Subtitle and caption style presets.
- Fairlight music bed, voice cleanup, and ducking settings.
- Thumbnail layout with 2-3 reusable compositions.
- Deliver page export presets for long-form, Shorts/Reels/TikToks, and LinkedIn.
- Description, CTA, links, disclaimer, and hashtag blocks.
- Review checklist and approval rubric.

For Resolve users, keep reusable elements in Power Bins or project templates where possible, and use consistent timelines for horizontal, vertical, and square outputs.

### 5. Centralize Review And Approval

Use a single timestamped review surface.

Recommended workflow:

1. Upload V1 to Blackmagic Cloud Presentations, Frame.io, or an equivalent timestamped review tool.
2. Assign one decision owner and a review deadline.
3. Require frame/time-specific comments only.
4. Allow one consolidated revision round unless there is a factual/legal problem.
5. Lock approved assets and move them to the publishing queue.

Avoid review scattered across Slack, text messages, docs, meetings, and email. The review tool should be the source of truth.

### 6. Batch Upload And Schedule

Publishing should happen in batches, not one finished video at a time.

Recommended publishing setup:

- Configure **YouTube upload defaults** for repeated description, visibility, category, tags, language, license, comments, and remix settings where appropriate.
- Use YouTube batch upload for multiple finished videos where it fits the release queue.
- Schedule YouTube videos from Studio instead of manually publishing in real time.
- Use YouTube Shorts and related-video features to connect short clips back to longer videos where eligible.
- Use Meta Business Suite for Facebook/Instagram scheduling where the account supports the required post type.
- Use LinkedIn scheduled posts for business/professional clips and text posts.
- Verify TikTok scheduling inside the active account before relying on it; native TikTok scheduling rules and account eligibility can change.

---

## Recommended Weekly Production Cadence

| Day | Work |
| --- | --- |
| Monday | Pick topics from analytics and sales/customer questions. Write briefs for 1-2 pillar recordings. |
| Tuesday | Record pillar content in one batch. Save raw files and transcripts immediately. |
| Wednesday | Transcript rough cut, AI clip candidate generation, and first long-form assembly. |
| Thursday | Polish final long-form asset, top short clips, captions, thumbnails, and metadata. |
| Friday | One review pass, final exports, upload, schedule, and update the content calendar. |

For small teams, the initial target should be one pillar recording per week producing at least four publishable assets. Once templates and review rules are stable, move to two pillar recordings per week.

---

## Suggested Folder And Naming Standard

Use the same structure for every production so files are easy to find and hand off.

**Canonical content storage root:** `D:\Projects - To Work On\02. Projects\Video`

**WSL-accessible path:** `/mnt/d/Projects - To Work On/02. Projects/Video`

**Verification:** path exists and was reachable from the current WSL environment on 2026-06-21.

**Existing folder audit:** the root currently contains top-level category folders (`Film/`, `Social/`, `TV/`) and a `Footage Dump/` with `Benji.mp4`. The reusable-looking legacy skeleton `xxxxx - Demo0/` was empty and has been converted into `00 - Production Template - Resolve/`.

**Reusable production template:** `D:\Projects - To Work On\02. Projects\Video\00 - Production Template - Resolve`

**WSL-accessible template path:** `/mnt/d/Projects - To Work On/02. Projects/Video/00 - Production Template - Resolve`

**Automation scripts root:** `D:\Projects - To Work On\02. Projects\Video\scripts`

**Transcript automation inbox:** `D:\Projects - To Work On\02. Projects\Video\00 - Transcript Inbox\01-drop-video-here`

**Automation and template shortlist:** `D:\Projects - To Work On\02. Projects\Video\resources\resolve-automation-and-template-shortlist.md`

**Free Resolve workflow kit:** `D:\Projects - To Work On\02. Projects\Video\resources\free-kit`

| Script | Purpose |
| --- | --- |
| `New-ResolveVideoBatch.ps1` | Creates a dated production folder from the Resolve template and pre-fills the brief/metadata title fields. |
| `Test-ResolveVideoBatch.ps1` | Validates that a batch has the required folders and starter files. |
| `Update-ResolveVideoIndex.ps1` | Scans dated batches and writes `_indexes\video-production-index.csv`. |
| `New-ResolveReviewAssets.sh` | Creates review proxy, sample clip, contact sheet, thumbnail stills, transcript audio, and source diagnostics for a batch. |
| `New-VideoTranscript.sh` | Generates TXT, SRT, VTT, and JSON transcript files for one video/audio source with local ffmpeg and whisper.cpp. |
| `Watch-VideoTranscriptInbox.sh` | Watches the transcript inbox and automatically transcribes dropped long videos after the file size stabilizes. |
| `Sync-FreeResolveKit.ps1` | Clones or updates staged open-source/free Resolve tools. |
| `Open-FreeResolveDownloadQueue.ps1` | Lists or opens free browser-download sources by tag. |

Usage:

```powershell
cd "D:\Projects - To Work On\02. Projects\Video"
.\scripts\New-ResolveVideoBatch.ps1 -Topic "Video Workflow Improvements"
.\scripts\Test-ResolveVideoBatch.ps1 -BatchPath ".\2026-06-21_video-workflow-improvements"
.\scripts\Update-ResolveVideoIndex.ps1
.\scripts\Sync-FreeResolveKit.ps1
.\scripts\Open-FreeResolveDownloadQueue.ps1 -Tag mixkit
```

Run the transcript watcher from WSL/bash:

```bash
"/mnt/d/Projects - To Work On/02. Projects/Video/scripts/Watch-VideoTranscriptInbox.sh"
```

**Script verification:** `New-ResolveVideoBatch.ps1` and `Test-ResolveVideoBatch.ps1` passed against temporary smoke-test copies, including the new `docs\dependencies.md` requirement. `Test-ResolveVideoBatch.ps1` also passed against the real Resolve template. `Update-ResolveVideoIndex.ps1` generated `_indexes\video-production-index.csv` with `BatchCount = 0` and a CSV header row because no dated production batch exists yet. `New-VideoTranscript.sh` and `Watch-VideoTranscriptInbox.sh` passed Bash syntax checks and help output checks. The watcher was tested against a temporary inbox using a 60-second MP4 sample and generated TXT, SRT, VTT, JSON, WAV, ffprobe JSON, report, and logs while moving the source to completed.

Bun transcript commands are available from the video root:

```bash
cd "/mnt/d/Projects - To Work On/02. Projects/Video"
bun run transcripts:watch
bun run transcripts:once
```

**Free kit verification:** `Sync-FreeResolveKit.ps1` updated seven staged repos. `Open-FreeResolveDownloadQueue.ps1 -ListOnly` and `-Tag mixkit -ListOnly` returned queue entries without opening browser tabs. The browser queue has 18 free-resource entries plus the header row.

Recommended automation/template adoption:

| Priority | Item | Decision |
| --- | --- | --- |
| P0 | Resolve-native project templates, Power Bins, Fusion macros, Fairlight presets, and Deliver presets | Build first. |
| P0 | Marker-to-YouTube chapters workflow | Add after first long-form edit uses timeline markers. |
| P1 | MotionVFX, Motion Array, Envato Elements, or Mixkit Resolve templates | Evaluate one source at a time; standardize only the best reusable pieces. |
| P1 | MrAlexTech MagicAnimate/MagicSubtitles | Evaluate for Shorts/Reels captions and motion polish. |
| P2 | Reactor / Reactor Standalone | Evaluate only in a scratch Resolve project first because edition compatibility and package licensing must be verified. |
| P2 | AutoSubs and other local subtitle tools | Evaluate only after Resolve edition/caption needs are confirmed. |

Production folders should be created directly under the canonical content storage root:

```text
D:\Projects - To Work On\02. Projects\Video\
  2026-06-21-topic-slug/
    00-brief.md
    01-raw/
    02-transcript/
    03-project/
    04-review/
    05-exports/
      youtube-long/
      shorts-vertical/
      linkedin/
      thumbnails/
    06-publishing/
      metadata.md
      schedule.md
      performance-notes.md
```

Recommended filename pattern:

```text
YYYY-MM-DD_topic-slug_platform_format_version.ext
```

Example:

```text
2026-06-21_video-workflow_youtube-long_v1.mp4
2026-06-21_video-workflow_short-01_v2.mp4
2026-06-21_video-workflow_thumbnail-a_v1.png
```

---

## Publishing Metadata Template

Each asset should have publishing metadata written before upload.

```markdown
# Publishing Metadata

Title:
Platform:
Format:
Publish Date:
Owner:
Status: Draft | Review | Approved | Scheduled | Published

Hook:
Description:
CTA:
Links:
Tags:
Hashtags:
Thumbnail:
Related Long-Form Video:
Short Clip Source Timecode:
Review Link:
Scheduled URL:
Published URL:
```

---

## KPI Scoreboard

Track workflow performance and content performance separately.

### Workflow Metrics

| Metric | Why It Matters |
| --- | --- |
| Editing hours per finished asset | Primary time-reduction metric. |
| Publishable assets per recording hour | Measures repurposing efficiency. |
| Review cycles per asset | Shows whether approval is slowing production. |
| Days of scheduled content queued | Shows whether the process creates a buffer. |
| Percentage of assets made from templates | Measures repeatability. |
| Time from recording to scheduled | Shows total cycle time. |

### Content Metrics

| Metric | Why It Matters |
| --- | --- |
| First 3-10 second retention | Tests whether the hook works. |
| Average view duration / percentage viewed | Shows whether the edit holds attention. |
| CTR / thumbnail performance | Tests packaging. |
| Saves, shares, comments, and follows | Better signals than raw views for many business channels. |
| Short-to-long clickthrough | Measures whether clips support pillar content. |
| Leads, bookings, demos, or signups | Business outcome metric. |

---

## 30-Day Pilot Plan

### Week 1: Build The System

Week 1 setup artifacts created on `2026-06-21`:

- `D:\Projects - To Work On\02. Projects\Video\resources\week-1-system\resolve-stack-decision.md`
- `D:\Projects - To Work On\02. Projects\Video\resources\week-1-system\resolve-project-template-spec.md`
- `D:\Projects - To Work On\02. Projects\Video\resources\week-1-system\creative-template-build-spec.md`
- `D:\Projects - To Work On\02. Projects\Video\resources\week-1-system\publishing-defaults.md`
- `D:\Projects - To Work On\02. Projects\Video\resources\week-1-system\metadata-kpi-tracking.md`
- `D:\Projects - To Work On\02. Projects\Video\resources\week-1-system\review-and-approval-rules.md`
- `D:\Projects - To Work On\02. Projects\Video\resources\week-1-system\archive-policy.md`
- `D:\Projects - To Work On\02. Projects\Video\10 - Archive\README.md`

#### Stack Decision

- [x] Select DaVinci Resolve as the primary editing platform.
- [x] Confirm installed version and edition working assumption: local install is DaVinci Resolve `21.0.00048`; treat as Free unless Studio activation is confirmed.
- [x] Document the Studio upgrade rule if the pilot requires in-app text-based editing, DaVinci AI Neural Engine features, or AI-assisted reframing.
- [x] Define the Resolve project template spec: timeline resolution, timeline frame rate, color management, audio sample rate, cache/proxy settings, and Deliver presets.
- [x] Choose one AI clipping path for the pilot: CapCut/free candidate discovery first, with selected clips rebuilt in Resolve.
- [x] Choose the review surface rule: local review exports with timestamped comments now; Blackmagic Cloud Presentations if account setup works later.
- [x] Choose native platform scheduling for the pilot, even if Resolve direct upload is available.
- [x] Document the chosen stack, account owner rule, login/access path expectation, and backup options in the team workspace.
- [x] Avoid adding a second tool in the same category until the first four-week pilot is complete.

#### Production Folder System

- [x] Set the canonical content storage root: `D:\Projects - To Work On\02. Projects\Video`.
- [x] Verify the storage root is reachable from WSL at `/mnt/d/Projects - To Work On/02. Projects/Video`.
- [x] Audit the existing folder root for reusable production structure.
- [x] Create the reusable production folder structure.
- [x] Create empty subfolders for `00-brief.md`, `01-raw/`, `02-transcript/`, `03-project/`, `04-review/`, `05-exports/`, and `06-publishing/`.
- [x] Create export subfolders for `youtube-long/`, `shorts-vertical/`, `linkedin/`, and `thumbnails/`.
- [x] Create the filename pattern: `YYYY-MM-DD_topic-slug_platform_format_version.ext`.
- [x] Create a one-line folder creation checklist so each new batch starts the same way.
- [x] Add PowerShell automation scripts for batch creation, validation, and indexing.
- [x] Smoke-test the batch creation and validation scripts against a temporary copy.
- [x] Validate the real Resolve template with the batch validator.
- [x] Generate the first production batch index at `_indexes\video-production-index.csv`.
- [x] Pull in a local free Resolve workflow kit under `resources\free-kit`.
- [x] Add scripts to sync staged free/open-source tools and open the free download queue.
- [x] Add a dependency log to the Resolve production template.
- [x] Confirm where finished assets, source footage, project archives, and published batches are archived.

#### Creative Templates

- [x] Create a researched automation/template shortlist for Resolve quality and speed upgrades.
- [x] Stage free/open-source Resolve tools for evaluation.
- [x] Create a free browser-download queue for Mixkit, MrAlexTech, Blackmagic training, Reactor, and free stock resources.
- [ ] Build a DaVinci Resolve project template for the content batch.
- [ ] Build the long-form intro/outro template in Resolve.
- [ ] Build the short-form hook/title card template in Resolve.
- [ ] Build Fusion lower-third presets for speaker name, title, company, and topic label.
- [ ] Build Resolve subtitle/caption style presets for vertical and horizontal outputs.
- [ ] Build a thumbnail layout with at least two variants.
- [ ] Build Fairlight music bed, voice cleanup, and audio ducking settings.
- [ ] Build Deliver page export presets for long-form horizontal, vertical shorts, square/social, and LinkedIn.
- [ ] Create horizontal, vertical, and square timeline templates.
- [ ] Save reusable assets in Resolve Power Bins or the shared project template.
- [x] Create a mobile readability check for captions, title cards, and lower-thirds.
- [x] Complete desk evaluation of one paid template source: MotionVFX is the first paid source to evaluate if free/native assets are not enough.
- [ ] Test Mixkit free templates in a scratch Resolve project for low-risk title/callout experiments.
- [ ] Test MrAlexTech caption/animation plugins if the selected Resolve edition lacks the caption workflow we need.
- [ ] Test Reactor or Reactor Standalone in a scratch Resolve project before installing any package into the production template.

#### Publishing Defaults

- [ ] Configure YouTube upload defaults.
- [x] Decide whether Resolve will be used for direct upload exports or local file exports only.
- [x] Draft reusable description blocks: CTA, links, disclaimer, social links, and offer text.
- [x] Draft reusable tag and hashtag sets by content category.
- [x] Define default visibility, scheduling, comments, remix, captions, language, and category settings.
- [x] Create a title pattern guide for long-form videos and short clips.
- [x] Create a thumbnail naming and versioning rule.
- [x] Define the publishing status labels: Draft, Edit, Review, Revision, Approved, Scheduled, Published, Archived, Blocked.

#### Metadata And Tracking

- [x] Create the metadata template.
- [x] Add required fields for title, platform, format, publish date, owner, status, hook, description, CTA, links, tags, hashtags, thumbnail, review link, scheduled URL, and published URL.
- [x] Add source fields for source recording filename, source timecode, transcript file, edit project file, export filename, and duration.
- [x] Create a simple time-tracking field for recording, rough cut, polish, review, export, upload, and scheduling.
- [x] Create a weekly KPI sheet or table for editing hours per asset, assets per recording hour, review cycles, queued content days, retention, CTR, and conversions.

#### Review And Approval Rules

- [x] Set the review rule: one owner, one deadline, one revision round.
- [x] Define who can request factual/legal changes after approval.
- [x] Require timestamped comments for video feedback.
- [x] Require consolidated feedback before editing V2.
- [x] Define approval criteria: factual accuracy, hook clarity, audio quality, caption readability, brand fit, CTA clarity, and platform-safe framing.
- [x] Define the handoff point from editing to publishing.

#### Week 1 Readiness Gate

- [x] A new production batch can be created from the folder template.
- [x] The video content storage root exists and is documented.
- [x] The Resolve stack decision is documented.
- [ ] Resolve project template, caption style, lower-third, thumbnail, intro/outro, and export presets exist.
- [x] YouTube defaults and reusable publishing text are documented.
- [x] Metadata and KPI tracking templates exist.
- [x] Review owner, deadline rule, approval criteria, and revision limit are documented.
- [ ] Week 2 should not start until these setup artifacts exist.

### Week 2: Produce One Pillar Batch

Week 2 batch created on `2026-06-21`:

- Batch folder: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session`
- Raw source copy: `01-raw\2026-06-21_benji-pillar-session_source_pillar_v01.mp4`
- Source ingest report: `docs\source-ingest-report.md`
- Resolve import notes: `03-project\davinci-resolve\resolve-import-notes.md`
- Audio for transcript: `02-transcript\2026-06-21_benji-pillar-session_audio-for-transcript_v01.m4a`
- Transcript workbench: `02-transcript\transcript-workbench.md`
- Raw transcript outputs: `02-transcript\2026-06-21_benji-pillar-session_transcript_raw_v01.txt`, `.srt`, `.vtt`, `.json`
- Transcript generation report: `02-transcript\transcript-generation-report.md`
- Review proxy: `04-review\2026-06-21_benji-pillar-session_review-proxy_720p_v01.mp4`
- Contact sheet: `04-review\2026-06-21_benji-pillar-session_contact-sheet_v01.jpg`
- Shot/timecode log: `04-review\shot-timecode-log.md`
- AI clip candidate notes: `04-review\ai-clip-candidate-notes.md`
- Thumbnail still candidates: `05-exports\thumbnails\2026-06-21_benji-pillar-session_youtube_thumb_v01-v03.jpg`
- Publishing metadata: `06-publishing\metadata.md`

#### Prep Before Recording

- [x] Create the production folder from the standard structure.
- [x] Write `00-brief.md` with topic, audience, target platform, CTA, key claims, proof points, and examples to mention.
- [x] Define the pillar asset goal: long-form explainer, interview, demo, walkthrough, webinar, or teardown.
- [x] Define the minimum derivative target: 1 long asset, 3 short clips, 1 thumbnail, and 1 metadata sheet.
- [x] Draft 5-8 hook candidates for edit planning; note that this was post-ingest because the source recording already existed.
- [ ] Confirm full recording settings: camera model, microphone model, lighting, screen capture, resolution, frame rate, storage location, and backup path. File-derived settings and visible mic notes are captured in `00-brief.md`.
- [ ] Confirm the speaker has a simple structure: hook, context, main points, examples, CTA, and recap.

#### Record And Ingest

- [x] Record one pillar session. Existing source file was found and used for the Week 2 batch.
- [x] Save raw video, audio, screen capture, and backup files under `01-raw/`.
- [x] Rename raw files with the standard naming pattern.
- [ ] Import footage into the Resolve project template.
- [x] Generate a lightweight 720p30 proxy/review file and place a proxy copy under `03-project\davinci-resolve\proxies`.
- [x] Add a short source note to `00-brief.md` with recording date, speaker, duration, and any known issues.
- [x] Create a simple shot/timecode log with strong moments, mistakes to cut, and possible short-clip hooks.
- [x] Verify the raw footage opens, audio is usable at the stream/probe level, and backup files exist before deleting or moving any capture-device originals.

#### Transcript And Rough Cut

- [x] Generate the transcript in DaVinci Resolve Studio or an external transcript tool, then save it under `02-transcript/`.
- [ ] Correct names, product terms, URLs, and critical claims in the transcript.
- [ ] Mark transcript sections as keep, cut, maybe, short-clip candidate, or fact-check.
- [ ] Create the rough cut from the Resolve transcript workflow, or use the external transcript as a paper edit with Resolve markers and source timecodes.
- [ ] Remove obvious dead air, false starts, repeated setup, off-topic sections, and unusable audio.
- [ ] Save the first Resolve project/version under `03-project/` with a clear `v1` filename or documented cloud project name.
- [x] Export a low-resolution source-review file under `04-review/`; rough-cut review export is still pending after transcript/edit.

#### AI Clip Candidate Pass

- [ ] Run the long recording or rough cut through one AI clipping tool.
- [x] Save visual clip candidate notes and prepared inputs under `04-review/`.
- [ ] Reject candidates that need too much missing context, overstate claims, have weak hooks, or depend on unclear visuals.
- [ ] Select the best 3-5 short candidates using this rubric: clear hook, standalone context, useful point, accurate claim, good audio, strong visual, and obvious CTA path.
- [ ] Rebuild selected short clips as Resolve vertical timelines instead of relying only on the AI tool's final export.
- [ ] Record selected source timecodes in `06-publishing/metadata.md`.

#### Polish And Package

- [ ] Apply the Resolve long-form intro/outro, Fusion lower-thirds, subtitle style, Fairlight audio cleanup, and brand settings.
- [ ] Create short-form Resolve timelines with platform-safe framing, captions, and readable on-screen text.
- [x] Create raw thumbnail still candidates for the long-form asset. Designed thumbnail/title-card treatment is still pending.
- [x] Write draft title, description, CTA placeholder, links placeholder, tags, hashtags, and related-video notes in `06-publishing/metadata.md`.
- [ ] Run a factual accuracy pass on claims, stats, names, screenshots, and URLs.
- [ ] Run a readability pass on captions and mobile-safe text placement.

#### Export And Handoff

- [ ] Export one long-form asset from Resolve under `05-exports/youtube-long/`.
- [ ] Export at least three short clips from Resolve under `05-exports/shorts-vertical/`.
- [x] Export raw thumbnail still assets under `05-exports/thumbnails/`.
- [ ] Confirm every export opens, has audio, has the expected duration, and uses the intended aspect ratio.
- [ ] Add export filenames, durations, review link, and owner to `06-publishing/metadata.md`.
- [ ] Move the batch to Week 3 only after the long asset, three shorts, thumbnail, and metadata sheet exist.

#### Can Be Prepared Before Footage Exists

- [x] Production folder template.
- [x] Brief template.
- [x] Recording checklist.
- [x] Clip-selection rubric.
- [x] Metadata sheet.
- [x] Export naming rules.
- [x] Review handoff checklist.

#### Requires Actual Source Footage

- [x] Recording ingest proof.
- [x] Transcript generation.
- [ ] Transcript rough cut.
- [ ] AI clip candidate pass.
- [ ] Final clip selection.
- [ ] Factual accuracy pass against the recording.
- [ ] Final exports and review handoff.

### Week 3: Publish And Schedule

Week 3 publishing prep created on `2026-06-21`:

- Review handoff: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session\04-review\week-3-review-handoff.md`
- Review sample: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session\04-review\2026-06-21_benji-pillar-session_review-sample_25m_60s_v01.mp4`
- Publishing prep status: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session\06-publishing\week-3-publishing-prep.md`
- Title/copy options: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session\06-publishing\title-description-options.md`
- Upload checklist: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session\06-publishing\upload-checklist.md`
- Caption/chapter plan: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session\06-publishing\caption-and-chapter-plan.md`
- Related-links plan: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session\06-publishing\related-links-plan.md`
- Export folder placeholders: `05-exports\youtube-long\README.md`, `05-exports\shorts-vertical\README.md`, `05-exports\linkedin\README.md`
- Thumbnail decision notes: `05-exports\thumbnails\thumbnail-decision.md`

- [x] Prepare centralized review packet for Blackmagic Cloud Presentations, Frame.io, or another timestamped review surface.
- [ ] Run one centralized review pass through Blackmagic Cloud Presentations, Frame.io, or the selected timestamped review surface.
- [x] Draft title, description, thumbnail, caption, and chapter options.
- [ ] Finalize titles, descriptions, thumbnails, and captions.
- [ ] Export final approved files from Resolve.
- [ ] Upload and schedule the batch through native platform tools unless direct Resolve upload is intentionally chosen for that asset.
- [x] Prepare related-link plan for shorts, long-form, and LinkedIn.
- [ ] Add related links from shorts to long-form content where supported after URLs exist.
- [x] Record time spent for completed Week 3 prep steps.

### Week 4: Measure And Tighten

Week 4 measurement/tightening prep created on `2026-06-21`:

- Week 4 status: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session\06-publishing\week-4-measure-and-tighten.md`
- Metrics dashboard template: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session\06-publishing\metrics-dashboard-template.md`
- Workflow retrospective: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session\06-publishing\workflow-retrospective.md`
- Bottleneck removal log: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session\06-publishing\bottleneck-removal-log.md`
- Next two-week batch plan: `D:\Projects - To Work On\02. Projects\Video\2026-06-21_benji-pillar-session\06-publishing\next-two-week-batch-plan.md`
- Review-asset automation script: `D:\Projects - To Work On\02. Projects\Video\scripts\New-ResolveReviewAssets.sh`

- [x] Review workflow metrics available so far.
- [ ] Review published content metrics. Blocked until final assets are uploaded/scheduled and analytics exist.
- [x] Prepare content metrics table for views, retention, CTR, engagement, short-to-long clicks, and conversions.
- [ ] Identify the top-performing hooks, topics, titles, and formats from live data. Blocked until content is published.
- [x] Prepare pre-publish hook/title candidates and scoring table.
- [x] Remove one bottleneck from the workflow: reusable review/transcript-prep asset generation is now scripted.
- [x] Remove one bottleneck from the current batch: raw transcript and raw caption files are generated locally with whisper.cpp.
- [x] Plan the next two-week content batch.

---

## Tool Decision Guidance

| Workflow Layer | Selected Tooling |
| --- | --- |
| Editing hub | DaVinci Resolve 21. |
| Recommended Resolve edition | DaVinci Resolve Studio if text-based editing, DaVinci AI Neural Engine features, or Smart Reframe are required. |
| Collaboration | Blackmagic Cloud project library if multiple editors/reviewers need shared project access. |
| Review | Blackmagic Cloud Presentations first; Frame.io or another timestamped review tool as fallback. |
| Proxy workflow | Blackmagic Proxy Generator or Resolve proxy settings. |
| Short-form candidate discovery | One external AI clipping tool: Riverside Magic Clips, CapCut, or OpusClip. |
| Final short-form edit | Rebuild and polish selected clips in Resolve vertical/square timelines. |
| Publishing | Use Resolve exports or direct uploads where useful, but keep final scheduling in native platform tools for calendar control. |

Avoid adding too many tools at once. Start with Resolve, one AI clip generator, one review surface, and native schedulers. Add a cross-platform scheduler only if native scheduling becomes the bottleneck.

---

## Risks And Guardrails

| Risk | Guardrail |
| --- | --- |
| AI clips lose context or overstate the point | Human approval must check context, claims, and brand fit. |
| Publishing gets faster but quality drops | Require a short approval rubric for factual accuracy, hook clarity, audio quality, caption readability, and CTA. |
| Review expands to multiple rounds | One owner, one deadline, one consolidated revision round. |
| Too many tools create more admin work | Pilot with the smallest viable stack before adding a scheduler or analytics suite. |
| Shorts cannibalize long-form effort | Link short clips to long-form videos and measure short-to-long clickthrough. |
| Templates make content feel repetitive | Keep structural templates fixed, but vary hooks, examples, stories, titles, and thumbnails. |

---

## Source Notes

- Blackmagic Design DaVinci Resolve product page: https://www.blackmagicdesign.com/products/davinciresolve
- Blackmagic Design DaVinci Resolve What's New: https://www.blackmagicdesign.com/products/davinciresolve/whatsnew
- Blackmagic Design DaVinci Resolve Edit page: https://www.blackmagicdesign.com/products/davinciresolve/edit
- Blackmagic Design DaVinci Resolve Collaboration page: https://www.blackmagicdesign.com/products/davinciresolve/collaboration
- Adobe Premiere Pro Text-Based Editing: https://helpx.adobe.com/premiere/desktop/edit-projects/edit-video-using-text-based-editing/overview-of-text-based-editing.html
- Adobe Premiere Pro Enhance Speech: https://helpx.adobe.com/premiere/desktop/add-audio-effects/adjust-volume-and-levels/enhance-speech.html
- Adobe Premiere Pro Auto Reframe: https://helpx.adobe.com/premiere/desktop/add-video-effects/commonly-used-effects/add-auto-reframe-effect-to-a-sequence.html
- Descript video editor: https://www.descript.com/tools/video-editor
- Riverside Magic Clips: https://riverside.com/magic-clips
- CapCut long video to short video: https://www.capcut.com/tools/ai-long-video-to-short-video
- OpusClip: https://www.opus.pro/
- Frame.io review and approvals: https://frame.io/features/review-and-approval
- YouTube upload defaults: https://support.google.com/youtube/answer/2660027
- YouTube upload videos and batch upload limit: https://support.google.com/youtube/answer/57407
- YouTube scheduling: https://support.google.com/youtube/answer/1270709
- Create YouTube Shorts from long-form videos: https://support.google.com/youtube/answer/12836917
- Three-minute YouTube Shorts note: https://support.google.com/youtube/answer/15424877
- Add a related video to YouTube Shorts: https://support.google.com/youtube/answer/14075157
- LinkedIn scheduled posts: https://www.linkedin.com/help/linkedin/answer/a1347212
- Meta Business Suite scheduling: https://www.facebook.com/business/help/609176706604372
- TikTok scheduling context should be verified in-account before committing the workflow because eligibility and supported formats vary by account type and surface.
