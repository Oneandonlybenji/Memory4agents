# Creative Resolve Video Improvement Audit - 2026-07-27

Scope: inspect Creative app and repo video surfaces, compare them to current DaVinci Resolve/Fusion template work, and identify practical Resolve improvements.

Derived strategy: `.agents/mcp/davinci/backlog/strategies/creative-resolve-video-finishing-strategy-2026-07-27.md`

- [x] Map current Creative/video surfaces and service pipelines.
- [x] Compare repo video/template concepts to installed Resolve template and mask packs.
- [x] Identify Resolve improvements and repo integration opportunities.
- [x] Record verification/proof gaps and next actions.

Proof notes:
- Repo recon started from `repo.manifest.json`, `launch/boundaries.yml`, `module-catalog.yml`, and Creative app scope.
- Resolve MCP transport was previously unavailable in this session (`Transport closed`), so live Resolve claims must use direct bridge proof or remain marked as gaps.
- Current promoted Creative route `/creative/studios/clip-editor` is a scoped AI promo clip generator, not a full editor. The full editor workbench is in `tool/roadmap/editor-workbench/3. Video Editing Tool`; Creative docs still point at `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool`.
- Motion generation and promo-video generation use `local-dev-video` / `text-to-video` placeholder assets. `animation-export/export-seam.ts` is intentionally a passthrough stub with no real encoder.
- Backend video work is split between `/backend/creative/video-projects` raw-project persistence/render-job queuing and `/backend/creative/video-timeline` normalized timeline persistence. Resolve work should pick one canonical handoff contract before adding more automation.
- The standalone video workbench already has Resolve-like pages, a versioned timeline model, render graph, Fusion node palette, Color page concepts, and Deliver presets. Those concepts are not yet wired to live Resolve or Creative backend render execution.
- `tool/XX.&5. Creative Management - Plugin - Video` is a browser-local Resolve companion. It can generate Resolve Python scripts for media dumps, MediaId-aware swaps, duplicated timelines, grade/Fusion-comp preservation attempts, and clip renaming, but it is not a live MCP integration.
- The design asset pipeline recognizes `video` assets and required MP4/WebM artifacts, but it does not generate Resolve projects, Fusion macros, render jobs, captions, markers, proxies, waveforms, or template-pack manifests.
- Installed Resolve template work exists as local/generated packs: 28 general Fusion templates and 14 mask templates. These need repo-owned source/generator ownership before Creative workflows can depend on them.

Recommended Resolve improvements:
1. Add a repo-owned Resolve template pack generator and manifest, then move the current 28 Fusion templates plus 14 mask templates out of `/tmp` into a durable source path. Output both `.setting` files and `.drfx` archives with install/verify commands.
2. Define `creative-resolve-handoff/v1`: Creative project, sequence, media assets, markers, captions, render settings, naming metadata, swap configs, brand kit, and template-pack references. Use it as the boundary between Creative UI/backend and Resolve automation.
3. Harden the DaVinci MCP bridge first: fix `Transport closed`, then add tools for template-pack install/list, handoff import, timeline creation from handoff, marker/caption import, media pool dump, render-job creation, and render status.
4. Use the video workbench Fusion page as a source taxonomy for real Fusion templates: lower thirds, hero title cards, kinetic captions, branded slates, HUD labels, alpha utilities, subject matte handoff, track-ready blur masks, shape wipes, texture wipes, split-screen reveals, and light wraps.
5. Map backend render-job presets to Resolve render presets. Keep backend P0 MP4 presets as the public contract, but let Resolve produce the actual `h264-1080p`, `h264-4k`, `social-vertical`, `social-square`, and `preview` outputs.
6. Bridge the Resolve companion tool into Creative state. Replace browser-only local storage with Creative asset/timeline APIs, and let generated scripts become MCP actions once the Resolve transport is stable.
7. Add asset-prep jobs for proxy, poster, waveform, captions/SRT, marker CSV/JSON, and naming validation. These are better Resolve handoff inputs than trying to make the browser export final video.

Open proof gaps:
- Live Resolve MCP status still fails with `Transport closed`.
- No live Resolve template-pack listing or timeline import was proven in this audit.
- No browser/runtime proof was run for Creative app pages during this audit.
- Current template packs were verified earlier from local generated manifests, not from repo-owned source.

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Unknown for line 9: Identify Resolve improvements and repo integration opportunities. (no static path or code token evidence)
- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: apps/, tool/, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
