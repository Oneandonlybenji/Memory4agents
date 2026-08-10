---
status: complete
created: 2026-07-27
app: Creative
owner: product-growth
tooling-owner: app-shell-platform-ops
scope: DaVinci Resolve MCP color node tree source/test integration
proof-lanes: source, tests, mcp-stdio, live-resolve-status-probe
---

# DaVinci Resolve Node Tree Checklist - 2026-07-27

Goal: expose a compact, repo-owned DaVinci Resolve color node tree surface through the existing Codex MCP bridge without pretending that unavailable live Resolve project proof has passed.

## Checklist

- [x] Restore the named Creative Scrolls checklist file at this exact path and keep it as the live burn-down record.
  - Evidence 2026-07-27: created this checklist in `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/davinci/` after the target directory was present but empty.
- [x] Confirm the official local Blackmagic scripting surface for color node graph work and document the supported boundary.
  - Evidence 2026-07-27: local Blackmagic README at `C:\ProgramData\Blackmagic Design\DaVinci Resolve\Support\Developer\Scripting\README.txt` documents `Timeline.GetCurrentVideoItem()`, `TimelineItem.GetNodeGraph()`, and `Graph` methods for `GetNumNodes`, `SetLUT`, `GetLUT`, `SetNodeCacheMode`, `GetNodeCacheMode`, `GetNodeLabel`, `GetToolsInNode`, `SetNodeEnabled`, `ApplyGradeFromDRX`, and `ResetAllGrades`. No arbitrary color-node creation/wiring API is documented there.
- [x] Add compact MCP contracts for current-clip color node tree reads and bounded writes.
  - Evidence 2026-07-27: `services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs` now advertises `resolve_list_color_nodes`, `resolve_set_color_node_lut`, `resolve_set_color_node_enabled`, `resolve_set_color_node_cache_mode`, `resolve_apply_color_grade_drx`, and `resolve_reset_color_grades`, with 1-based node/layer bounds and `confirm=true` on destructive grade apply/reset.
- [x] Add Python bridge operations for current video item node graph listing, LUT, enabled state, cache mode, DRX grade apply, and grade reset.
  - Evidence 2026-07-27: `services/App-Shell/scripts/tools/davinci-resolve-bridge.py` dispatches `list_color_nodes`, `set_color_node_lut`, `set_color_node_enabled`, `set_color_node_cache_mode`, `apply_color_grade_drx`, and `reset_color_grades` through the current timeline video item's `GetNodeGraph()`.
- [x] Add focused tests for the expanded tool list, argument normalization, bridge dispatch, and confirmation-gated destructive operations.
  - Evidence 2026-07-27: `services/App-Shell/scripts/tools/davinci-resolve-mcp.test.mjs` covers the twelve-tool list, normalized color node LUT bridge dispatch, color node bounds, and `confirm=true` gates for DRX apply/reset.
- [x] Update repo-owned DaVinci Resolve tooling docs and report references.
  - Evidence 2026-07-27: updated `services/App-Shell/scripts/tools/README.md` and `.agents/mcp/davinci/backlog/from-reports/davinci-resolve-mcp-and-api-report-2026-07-16.md`; also updated the related active DaVinci MCP checklist with the new Studio/setup evidence.
- [x] Run source/test verification for the changed MCP and Python bridge files.
  - Evidence 2026-07-27: `node --check services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs`; Python compile for `services/App-Shell/scripts/tools/davinci-resolve-bridge.py`; `bun test services/App-Shell/scripts/tools/davinci-resolve-mcp.test.mjs` (11 pass, 0 fail); stdio `tools/list` smoke returned all twelve tools; targeted `git diff --check -- <changed DaVinci MCP/report/checklist files>` passed.
- [x] Probe live Resolve status and record whether runtime proof is available.
  - Evidence 2026-07-27: sandboxed live status hit a WSL socket error, then the escalated host-bridge rerun reached DaVinci Resolve Studio 21.0.3.7 on project `New Project 2` with `timelineCount: 0` and `currentTimeline: null`. `resolve_list_color_nodes` reached the bridge and failed cleanly with `missing_timeline`; live color node graph behavior remains unclaimed until a timeline item is loaded.

## Runtime Proof Boundary

Live DaVinci Resolve project proof is a separate lane from source/test proof. Today proved the desktop app and scripting bridge are reachable, but the open project has no timeline. This checklist closes the repo-owned MCP contract and source/test integration; live color node graph read/write behavior remains unclaimed until a timeline item is loaded.

## Template Addition - Social Screen Recording Node Trees

- [x] Add the five social screen-recording node tree templates as repo-owned data.
  - Evidence 2026-07-27: added `services/App-Shell/scripts/tools/davinci-resolve-node-tree-templates.mjs` with `clean-saas-screen-demo`, `social-punch-scroll-stopper`, `tutorial-text-first`, `brand-led-promo`, and `score-overlay-before-after`.
- [x] Expose the templates through the DaVinci MCP surface for display/use by Codex.
  - Evidence 2026-07-27: added read-only `resolve_list_color_node_templates` to `services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs`, including `templateIds`, `socialUseCase`, and `includeNodeTree` filters.
- [x] Cover template IDs, social use cases, and graph steps with focused tests.
  - Evidence 2026-07-27: `services/App-Shell/scripts/tools/davinci-resolve-mcp.test.mjs` asserts the five template IDs, minimum node counts, summary mode without `nodeTree`, and filtering by `screen-score` and `tutorial-text-first`.
- [x] Update DaVinci tooling docs with the new template registry.
  - Evidence 2026-07-27: updated `services/App-Shell/scripts/tools/README.md` and `.agents/mcp/davinci/backlog/from-reports/davinci-resolve-mcp-and-api-report-2026-07-16.md` with the template registry and automation boundary.
- [x] Run focused verification and record evidence.
  - Evidence 2026-07-27: `node --check services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs`; `node --check services/App-Shell/scripts/tools/davinci-resolve-node-tree-templates.mjs`; `bun test services/App-Shell/scripts/tools/davinci-resolve-mcp.test.mjs` (13 pass, 0 fail); stdio `resolve_list_color_node_templates` smoke returned `total: 5`, `returned: 5`; targeted `git diff --check -- <changed DaVinci template/MCP/report/checklist files>` passed.

## Tooling Completion - Scripts, Macros, Render QA

- [x] Add a schema validator for the DaVinci social node-tree template registry.
  - Evidence 2026-07-27: `services/App-Shell/scripts/tools/davinci-resolve-node-tree-templates.mjs` exports `validateDavinciColorNodeTemplates()`, and the MCP stdio `resolve_validate_color_node_templates` smoke returned `ok: true`, `templateCount: 5`, `renderPresetCount: 3`, `fusionMacroCount: 2`, and `errors: []`.
- [x] Add DRX/Fusion/render preset metadata fields to every template without claiming unexported live DRX assets.
  - Evidence 2026-07-27: all five records in `services/App-Shell/scripts/tools/davinci-resolve-node-tree-templates.mjs` now include `recommendedRenderPresetIds` and `assets` metadata; `drxPath` remains `null` with `drxStatus: "operator-export-required"`.
- [x] Add repo-owned Fusion macro placeholders for score overlays and social callouts.
  - Evidence 2026-07-27: added `services/App-Shell/scripts/tools/davinci-resolve-assets/fusion-macros/social-callout-box.setting` and `services/App-Shell/scripts/tools/davinci-resolve-assets/fusion-macros/score-overlay-badge.setting`.
- [x] Add a generated Resolve operator script for applying/displaying a selected template.
  - Evidence 2026-07-27: `generateDavinciColorNodeTemplateScript()` emits a Resolve Python operator guide/marker script for a selected template; tests cover `score-overlay-before-after` and MCP generation for `clean-saas-screen-demo`.
- [x] Add social render preset metadata and an ffprobe-based export QA plan.
  - Evidence 2026-07-27: `DAVINCI_SOCIAL_RENDER_PRESETS` defines vertical, square, and landscape social export presets, and `generateSocialExportQaPlan()` emits `ffprobe` plus `ffmpeg` command arguments for rendered export QA.
- [x] Expose the new validator, script generator, render preset, and QA helpers through the MCP surface.
  - Evidence 2026-07-27: `services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs` now advertises `resolve_validate_color_node_templates`, `resolve_generate_color_node_template_script`, `resolve_list_social_render_presets`, and `resolve_generate_social_export_qa`.
- [x] Update docs/report/checklist evidence.
  - Evidence 2026-07-27: updated `services/App-Shell/scripts/tools/README.md`, `.agents/mcp/davinci/backlog/from-reports/davinci-resolve-mcp-and-api-report-2026-07-16.md`, and this checklist with the 17-tool surface and source/test proof.
- [x] Run focused verification.
  - Evidence 2026-07-27: `node --check services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs`; `node --check services/App-Shell/scripts/tools/davinci-resolve-node-tree-templates.mjs`; `bun test services/App-Shell/scripts/tools/davinci-resolve-mcp.test.mjs` (16 pass, 0 fail); stdio `resolve_validate_color_node_templates` smoke returned `ok: true`.
