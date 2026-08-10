# Creative Resolve Video Finishing Strategy - 2026-07-27

Last updated: 2026-07-27
Status: proposed
Owner lane: product-growth + platform-devtools + Creative backend + Resolve tooling
Evidence base: `.agents/mcp/davinci/backlog/checklists/creative-resolve-video-improvement-audit-2026-07-27.md`
Derived checklist: `.agents/mcp/davinci/backlog/checklists/creative-resolve-video-finishing-implementation-checklist-2026-07-27.md`
Related controls:
- `.agents/mcp/davinci/backlog/checklists/DAVINCI_RESOLVE_MCP_AND_API_REPORT_2026_07_16_CHECKLIST_2026-07-23.md`
- `.agents/mcp/davinci/backlog/checklists/DAVINCI_RESOLVE_SCRIPTING_API_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/mcp/davinci/backlog/checklists/VIDEO_EDITING_AND_PUBLISHING_WORKFLOW_REPORT_2026_06_21_CHECKLIST_2026-07-23.md`

## Objective

Make DaVinci Resolve the real finishing and render target for Creative video work while keeping Creative as the system of record for prompts, assets, timelines, naming, swaps, render intent, and proof status.

The near-term goal is not to turn the browser into a full NLE. The current Creative surface generates placeholder video assets, the roadmap editor models timelines, and the Resolve companion tool generates Python scripts. This strategy connects those pieces through a repo-owned handoff and MCP automation path.

## Current State

- `/creative/studios/clip-editor` is a scoped AI promo clip generator, not the full editor.
- `local-dev-video` and the promo-video preset produce deterministic placeholder `video/mp4` outputs.
- `animation-export/export-seam.ts` is intentionally a passthrough stub; no real encoder is wired.
- Backend video work is split between `/backend/creative/video-projects` raw-project persistence/render-job queuing and `/backend/creative/video-timeline` normalized timeline persistence.
- The roadmap video editor in `tool/roadmap/editor-workbench/3. Video Editing Tool` has a Resolve-like page model, timeline validation, render graph, Fusion page concepts, Color page concepts, and Deliver presets.
- `tool/XX.&5. Creative Management - Plugin - Video` can generate Resolve Python scripts for media dumps, MediaId-aware swaps, duplicate timelines, grade/Fusion-comp preservation attempts, and renames, but it is browser-local state and not a live MCP integration.
- Resolve template work exists as generated local packs: 28 general Fusion templates and 14 mask templates. These are not yet repo-owned source artifacts.
- Live MCP proof is currently blocked by `Transport closed` in the Codex-exposed Resolve MCP tool.

## Architecture Decision

Resolve should own final video assembly, Fusion comps, color-grade carryover, captions/subtitles, and delivery renders. Creative should own structured intent:

- campaign, concept, variant, and naming metadata
- source assets and rights metadata
- timeline graph and marker/caption intent
- swap configurations and A/B variants
- selected Resolve template-pack IDs
- render preset requests and output asset records

The bridge between the two should be a versioned handoff contract plus MCP-backed Resolve actions. Do not couple apps directly to service implementation code; use backend APIs, shared contracts, or generated handoff artifacts.

## Non-Goals

- Do not build a browser-side production video encoder before there is a provider decision.
- Do not make app code import Resolve bridge scripts or service implementation code.
- Do not promote `/tmp` generated Fusion templates as product dependencies.
- Do not mark live Resolve automation complete from source inspection or script generation alone.
- Do not replace the Resolve companion tool with a big rewrite before extracting its tested pure script-generation logic.

## Target State

Creative can create or select a video project, assemble assets and variants, queue a render intent, and export a `creative-resolve-handoff/v1` package. The Resolve MCP bridge can import that handoff, create or update a timeline, install/list template packs, add markers and captions, apply selected Fusion templates, execute MediaId-aware swaps, queue render presets, and report status back to Creative.

## Strategy Lanes

### Lane 0 - Restore Live Resolve MCP Proof

Fix the current `Transport closed` failure before treating MCP automation as live. The repo already has a Resolve bridge under `services/App-Shell/scripts/tools`; keep that as the single local Resolve automation owner.

Deliverables:
- `resolve_status` works through the Codex MCP namespace.
- Existing bridge `--check` remains green.
- Live project/timeline/media-pool smoke proves read access.
- Write smoke proves a harmless marker or scratch timeline operation.

Proof gate:
- MCP status, timeline list, media pool list, and one non-destructive write against a scratch timeline.

### Lane 1 - Make Resolve Template Packs Repo-Owned

Move the generated Fusion and mask templates into a durable source/generator lane. The final dependency should be a generated `.drfx` archive plus install verification, not manual files in `/tmp` or Windows AppData.

Deliverables:
- A template-pack source directory under an owned tooling/artifact path.
- A generator that emits `.setting` files and `.drfx` archives.
- A manifest with pack ID, version, template count, category, and install target.
- A verifier that confirms pack contents and installed Resolve template visibility.

Initial pack scope:
- 28 general Fusion templates.
- 14 mask templates.
- Creative-focused additions from the roadmap Fusion page: lower thirds, hero title cards, kinetic captions, branded slates, HUD labels, alpha utilities, subject matte handoff, track-ready blur masks, shape wipes, texture wipes, split-screen reveals, and light wraps.

Proof gate:
- Source generator run, archive created, install location verified, and Resolve template list or filesystem readback captured.

### Lane 2 - Define `creative-resolve-handoff/v1`

Create the explicit boundary artifact before adding more automation. This lets Creative, backend render jobs, the Resolve companion, and MCP tools agree on the same shape.

Required handoff sections:
- `project`: record key, name, campaign, concept, owner, workspace, status.
- `sequence`: active sequence ID, width, height, fps, duration, render range.
- `assets`: media ID, asset record key, source URL/path, file hash, type, duration, poster/proxy/waveform refs, rights metadata.
- `timeline`: tracks, clips, trim, speed, opacity, volume, markers, captions, effects.
- `resolve`: target project/timeline names, template packs, selected Fusion template IDs, swap mode, grade preservation policy.
- `render`: format, preset, output name, naming convention fields, destination policy.
- `proof`: source/test status, MCP status, Resolve live status, browser/runtime status.

Placement:
- Contract types belong in a shared contract/library lane if consumed by multiple apps/tools.
- Generated handoff examples and fixtures belong under reports/artifacts or the owning tool lane, not app source.

Proof gate:
- Schema validation tests, fixture round-trip tests, and boundary checks.

### Lane 3 - Pick the Canonical Creative Video Project Contract

Creative has two backend shapes today: raw-project video editor persistence and normalized timeline persistence. Resolve automation should not target both independently.

Decision path:
1. Compare `/backend/creative/video-projects` and `/backend/creative/video-timeline` against the handoff requirements.
2. Choose one canonical public authoring contract.
3. Keep the other as an adapter, migration source, or deprecated compatibility layer.
4. Document the decision in an ADR if it changes ownership or runtime policy.

Recommendation:
- Use the richer raw-project contract for near-term workbench compatibility if render jobs stay there.
- Use the normalized timeline contract as the long-term stable persistence model only after it supports markers, captions, effects, asset variants, and render references.

Proof gate:
- One sample Creative project can serialize to `creative-resolve-handoff/v1` without losing media assets, tracks, clips, markers, render settings, or naming metadata.

### Lane 4 - Promote the Resolve Companion Logic Without Promoting Browser-Local State

The Resolve companion tool has valuable tested script generation. Preserve those pure functions, but move durable project state to Creative APIs.

Work items:
- Extract reusable Resolve script builders or adapters.
- Replace localStorage-only project state with Creative asset/timeline reads and writes.
- Convert media dump import into an MCP/API-backed sync flow.
- Convert generated Python script downloads into MCP actions where live Resolve is available.
- Keep script download fallback for manual/offline Resolve use.

Proof gate:
- Existing `resolveScript` tests still pass.
- A Creative-backed project produces the same swap/rename plan as the browser-local tool.
- MCP execution path and manual script fallback are tested separately.

### Lane 5 - Add Asset Prep Jobs Before Final Render

Do not ask Resolve to compensate for missing asset hygiene. Creative should prepare handoff-ready asset metadata and derivatives.

Jobs:
- poster generation
- proxy generation
- waveform extraction
- caption/SRT/VTT generation or import
- marker CSV/JSON generation
- export-name validation
- rights/public-publish validation
- file hash and duration validation

Proof gate:
- A handoff package lists required derivatives and blocks final render when required video, audio, captions, or rights metadata are missing.

### Lane 6 - Map Creative Render Jobs to Resolve Render Presets

Keep the backend P0 render contract narrow while using Resolve as the real render executor.

Initial preset map:
- `h264-1080p` -> Resolve MP4/H.264 1920x1080.
- `h264-4k` -> Resolve MP4/H.264 3840x2160.
- `social-vertical` -> Resolve MP4/H.264 1080x1920.
- `social-square` -> Resolve MP4/H.264 1080x1080.
- `preview` -> Resolve MP4/H.264 low-bitrate review output.

Later presets:
- ProRes master.
- YouTube/Vimeo delivery presets.
- WebM fallback if the selected render provider supports it outside Resolve.

Proof gate:
- A queued Creative render job maps to a Resolve render settings object, enqueues in Resolve, and records output asset status back in Creative.

## Sequencing

1. Lane 0: restore MCP proof.
2. Lane 1: make template packs repo-owned.
3. Lane 2: define and validate handoff contract.
4. Lane 3: choose canonical Creative video contract.
5. Lane 4: bridge companion logic into Creative state and MCP actions.
6. Lane 5: add asset prep jobs.
7. Lane 6: execute Resolve render presets and return output assets.

Lane 0 and Lane 1 can run in parallel. Lane 2 must land before broad automation. Lane 3 must be decided before backend render execution work scales. Lane 6 must wait for at least one live Resolve MCP write path or a deliberate manual-script fallback.

## Risks

- MCP remains unstable: keep manual Python script fallback and direct bridge proof separate from MCP proof.
- Template packs drift from Resolve install behavior: generator must include install verification and category readback.
- Raw-project and normalized timeline contracts diverge further: choose one public handoff source before adding render automation.
- Browser-local companion state becomes another shadow data store: move durable state to Creative APIs early.
- Grade/Fusion preservation is best-effort: only run it on duplicate timelines and keep dry-run mode.
- App/service boundary violations: contracts and generated handoff files must mediate Creative-to-Resolve flows.

## Verification Matrix

| Claim | Minimum proof |
| --- | --- |
| Template pack source exists | generator run + archive manifest |
| Templates installed | Resolve filesystem readback or MCP/template listing |
| MCP works | `resolve_status` + timeline/media pool read |
| MCP write works | scratch marker or scratch timeline creation |
| Handoff schema works | schema tests + fixture round trip |
| Creative project maps to Resolve | sample project -> handoff -> Resolve timeline |
| Render preset works | queued render job -> Resolve render queue -> output asset record |
| Browser surface works | authenticated Creative browser proof, separate from backend/API proof |

## Immediate Next Steps

- Fix the Resolve MCP transport and prove status/timeline/media-pool reads.
- Create the repo-owned template-pack generator from the current 28 + 14 template inventory.
- Draft `creative-resolve-handoff/v1` schema and fixtures.
- Decide whether `/backend/creative/video-projects` or `/backend/creative/video-timeline` is the canonical handoff source.
- Backfill the Creative video README path drift: current roadmap workbench is under `tool/roadmap/editor-workbench/3. Video Editing Tool`, not `apps/creative-app/roadmap/...`.

## Completion Criteria

This strategy is complete when a Creative video project can produce a validated handoff package, Resolve can consume it through MCP or the documented script fallback, a scratch timeline can be created with assets, markers, captions, template selections, and swaps, and a mapped render preset can produce an output asset whose status is recorded back in Creative.
