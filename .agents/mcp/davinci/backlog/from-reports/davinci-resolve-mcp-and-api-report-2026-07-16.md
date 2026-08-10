# DaVinci Resolve — MCP Server & API Options

**Date:** 2026-07-16
**Context:** Evaluating automation surfaces available for the DaVinci Resolve plugin we're building — specifically whether an MCP server and/or a first-party API exist that we can use *in addition to* the plugin.
**Bottom line:** Yes to both. Resolve ships an official **Scripting API** (first-party), and several mature **community MCP servers** exist that wrap that same API. There is **no official Blackmagic MCP server**.

---

## 1. The Scripting API (official, first-party)

DaVinci Resolve ships an official **Python + Lua Scripting API** — the real, Blackmagic-supported surface that everything else is built on.

- **Entry point:** obtain the `resolve` object, then drill through Project Manager → Project → MediaPool → Timeline → color / Fusion / Fairlight pages.
- **Studio requirement:** external-process control (driving Resolve from a separate script/app) requires **DaVinci Resolve *Studio***. The free edition only permits scripting from *within* Resolve's own console — not from an outside process.
- **Setup:** enable scripting in Preferences (**Local** mode) and set `RESOLVE_SCRIPT_API`, `RESOLVE_SCRIPT_LIB`, and `PYTHONPATH` so Python picks up the bridge.

### Documentation
| Source | Notes |
| --- | --- |
| Official `README.txt` — Help → Documentation → Developer | Plain text, no examples, no formatting |
| [X-Raym formatted docs](https://extremraym.com/cloud/resolve-scripting-doc/) | De facto standard reference; version diffs preserved |
| [Unofficial API docs (deric)](https://deric.github.io/DaVinciResolve-API-Docs/) | Formatted HTML |
| [ResolveDevDoc](https://resolvedevdoc.readthedocs.io/) | API intro + readme |
| `pydavinci`, `pybmd` | Typed Python wrappers with IDE autocomplete |

---

## 2. MCP servers (community, wrap the API)

No official Blackmagic MCP server exists, but several mature community servers do. **They all wrap the same official Scripting API** — they expose no capability the API lacks; they just surface it as MCP tools. All require **Python 3.10+, Resolve Studio 18.5+, scripting in Local mode.**

| Server | Scope | Notes |
| --- | --- | --- |
| [samuelgursky/davinci-resolve-mcp](https://github.com/samuelgursky/davinci-resolve-mcp) | Most complete | Two modes: **compound (34 tools)** groups ops to keep context low; **granular (341 tools)** = one tool per API method. Also an **offline/file-level mode** editing `.drp`/`.drt`/`.drx` via DB/XML with Resolve *not* running (cloud-capable). |
| [resolve-mcp (PyPI)](https://pypi.org/project/resolve-mcp/) | 215+ tools | Tracks API v20.3 |
| [apvlv/davinci-resolve-mcp](https://github.com/apvlv/davinci-resolve-mcp) | Project/timeline/media-pool + Fusion | |
| [barckley75/resolve-claude-mcp](https://github.com/barckley75/resolve-claude-mcp) | Claude-specific | |

---

## 3. What this means for our plugin

| Layer | Use it when |
| --- | --- |
| **Scripting API directly** | The plugin runs inside the same environment and needs deterministic, first-party control. This is what we'd embed. |
| **Existing MCP server** | We want an AI assistant (Claude) to drive Resolve conversationally *alongside* the plugin, without writing the MCP transport ourselves. |
| **Our own MCP wrapper** | We want AI control tailored to our plugin's specific workflows rather than a generic 341-tool dump. |

### Key trap — shared bridge contention
An MCP server and our plugin **both talk to the same single Resolve scripting bridge** in Local mode. Run concurrently, they can contend on the same project/timeline state. Design for this up front:
- Designate a **single owner of write operations**, or
- Route all mutations **through the plugin** so there's one serialization point.

### Second constraint — Studio-only for external control
Any external automation (API or MCP) needs **Resolve Studio**. If the plugin must support free-edition users, external-process automation is off the table for them — only in-console scripting works.

---

## 4. Current Codex MCP connection (2026-07-26)

### Figma

Codex already has Figma MCP connectivity in this environment:

- User Codex config contains an existing `[mcp_servers.figma]` entry.
- Current tool discovery exposes `mcp__figma.get_figma_data` and `mcp__figma.download_figma_images`.
- Repo-owned Figma workflows remain available through `figma:urlgrab`, `figma:tokens:*`, and `figma:library:sync`.

No Figma secret values should be copied into repo files or reports.

### DaVinci Resolve

This report is now partially executed with a repo-owned compact MCP bridge:

- `services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs` - MCP stdio server for Codex.
- `services/App-Shell/scripts/tools/davinci-resolve-bridge.py` - JSON bridge into Blackmagic's `DaVinciResolveScript.py`.
- `services/App-Shell/scripts/tools/install-codex-davinci-resolve-mcp.mjs` - no-secret installer for `/home/benjamin/.codex/config.toml`.
- `services/App-Shell/scripts/tools/davinci-resolve-mcp.test.mjs` - focused MCP contract and installer smoke tests.

The Codex config now has:

- `[mcp_servers.davinci_resolve]`
- `command = "bun"`
- `args = ["--no-install", "<repo>/services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs"]`

The server exposes seventeen workflow tools:

- `resolve_status`
- `resolve_list_media_pool`
- `resolve_list_timelines`
- `resolve_list_color_nodes`
- `resolve_list_color_node_templates`
- `resolve_validate_color_node_templates`
- `resolve_generate_color_node_template_script`
- `resolve_list_social_render_presets`
- `resolve_generate_social_export_qa`
- `resolve_set_color_node_lut`
- `resolve_set_color_node_enabled`
- `resolve_set_color_node_cache_mode`
- `resolve_apply_color_grade_drx`
- `resolve_reset_color_grades`
- `resolve_import_media`
- `resolve_create_timeline_from_media`
- `resolve_add_timeline_marker`

#### Color node tree surface (2026-07-27)

The bridge now includes a compact current-clip color node tree surface backed by Blackmagic's documented `Timeline.GetCurrentVideoItem()`, `TimelineItem.GetNodeGraph()`, and `Graph` methods:

- Read node count, labels, LUTs, cache modes, and tools in each current-clip node.
- Set a LUT on a 1-based node index after optional `Project.RefreshLUTList()`.
- Enable or disable a node by 1-based index.
- Set node cache mode using Resolve's documented enum values: `-1` auto, `0` disabled, `1` enabled.
- Apply a `.drx` grade file to the graph with `confirm=true`.
- Reset all grades in the active graph with `confirm=true`.

The documented API does **not** expose a general create/wire arbitrary color nodes primitive, so the MCP bridge does not advertise one.

#### Social screen recording node tree templates (2026-07-27)

The bridge now exposes five built-in social screen recording templates through the read-only `resolve_list_color_node_templates` tool:

- `clean-saas-screen-demo`
- `social-punch-scroll-stopper`
- `tutorial-text-first`
- `brand-led-promo`
- `score-overlay-before-after`

These are display and planning templates for reusable node order, social use cases, aspect ratios, and overlay/display guidance. They do not claim live Resolve can automatically create or wire arbitrary nodes; applying the looks still requires manual node setup, DRX-based workflows, or future tool support within Blackmagic's documented scripting boundary.

#### Social scripting and export QA helpers (2026-07-27)

The template registry now includes source-owned production metadata and local MCP helpers for social screen recording workflow:

- `resolve_validate_color_node_templates` checks template ids, node order, render preset references, Fusion macro references, and DRX placeholder status.
- `resolve_generate_color_node_template_script` emits a Resolve Python operator guide/marker script for a selected template.
- `resolve_list_social_render_presets` lists the built-in vertical, square, and landscape social export presets.
- `resolve_generate_social_export_qa` emits `ffprobe` and `ffmpeg` command arguments for rendered export QA.

The five template records now carry `recommendedRenderPresetIds` and `assets` metadata. `assets.drxPath` remains `null` and `assets.drxStatus` remains `operator-export-required` until a Resolve operator exports real DRX/PowerGrade assets from a loaded project. The repo owns two Fusion macro placeholder assets for the overlay layer:

- `services/App-Shell/scripts/tools/davinci-resolve-assets/fusion-macros/social-callout-box.setting`
- `services/App-Shell/scripts/tools/davinci-resolve-assets/fusion-macros/score-overlay-badge.setting`

### Verification

Passed on 2026-07-26:

- `node --check services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs`
- `node --check services/App-Shell/scripts/tools/install-codex-davinci-resolve-mcp.mjs`
- `python3 -c "from pathlib import Path; p=Path('services/App-Shell/scripts/tools/davinci-resolve-bridge.py'); compile(p.read_text(), str(p), 'exec')"`
- `bun test services/App-Shell/scripts/tools/davinci-resolve-mcp.test.mjs` - 8 pass, 0 fail
- `bun --no-install services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs --check`
- MCP stdio smoke: `initialize` and `tools/list` both returned valid JSON-RPC responses.
- Redacted config verification showed both `[mcp_servers.figma]` and `[mcp_servers.davinci_resolve]`.

Additional source/test proof passed on 2026-07-27 for the color node tree extension:

- `node --check services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs`
- Python bridge compile via `python3 -c "from pathlib import Path; p=Path('services/App-Shell/scripts/tools/davinci-resolve-bridge.py'); compile(p.read_text(), str(p), 'exec')"`
- `bun test services/App-Shell/scripts/tools/davinci-resolve-mcp.test.mjs` with the expanded seventeen-tool contract, template validation, generated script, render preset, QA helper, and confirmation-gated destructive color grade operation coverage.
- MCP stdio `resolve_validate_color_node_templates` smoke returned `ok: true`, `templateCount: 5`, `renderPresetCount: 3`, `fusionMacroCount: 2`, and `errors: []`.
- `bun --no-install services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs --check` found the Windows Blackmagic scripting module/library and selected the Windows runner.
- Targeted `git diff --check -- <changed DaVinci MCP/report/checklist files>` passed.

Live Resolve status proof on 2026-07-27 reached the desktop app when rerun outside the sandbox after a sandboxed WSL socket failure:

- Product: `DaVinci Resolve Studio`
- Version: `21.0.3.7`
- Current project: `New Project 2`
- Current page: `media`
- Timeline count: `0`
- Current timeline: `null`

The new read-only `resolve_list_color_nodes` tool was also live-probed and failed cleanly with `missing_timeline`, which is expected for the current project state because no timeline is loaded.

Not completed:

- Live color node graph read/write smoke against an open Resolve timeline item.
- Product/plugin serialization proof for concurrent plugin and MCP writes.

---

## Sources
- [samuelgursky/davinci-resolve-mcp](https://github.com/samuelgursky/davinci-resolve-mcp)
- [resolve-mcp (PyPI)](https://pypi.org/project/resolve-mcp/)
- [apvlv/davinci-resolve-mcp](https://github.com/apvlv/davinci-resolve-mcp)
- [barckley75/resolve-claude-mcp](https://github.com/barckley75/resolve-claude-mcp)
- [X-Raym scripting docs](https://extremraym.com/cloud/resolve-scripting-doc/)
- [Unofficial API docs (deric)](https://deric.github.io/DaVinciResolve-API-Docs/)
- [ResolveDevDoc](https://resolvedevdoc.readthedocs.io/)
