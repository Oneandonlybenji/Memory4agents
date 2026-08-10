---
status: active
source-report: .agents/mcp/davinci/backlog/from-reports/davinci-resolve-mcp-and-api-report-2026-07-16.md
source-basename: davinci-resolve-mcp-and-api-report-2026-07-16.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/DAVINCI_RESOLVE_MCP_AND_API_REPORT_2026_07_16_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# DAVINCI_RESOLVE_MCP_AND_API_REPORT_2026_07_16 — execution checklist

Source report: `davinci-resolve-mcp-and-api-report-2026-07-16.md` (`.agents/mcp/davinci/backlog/from-reports/davinci-resolve-mcp-and-api-report-2026-07-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** DaVinci Resolve — MCP Server & API Options — sections: 1. The Scripting API (official, first-party); 2. MCP servers (community, wrap the API); 3. What this means for our plugin; Sources.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/mcp/davinci/backlog/from-reports/davinci-resolve-mcp-and-api-report-2026-07-16.md` and confirm which findings are still true in the current repo.
  - Evidence 2026-07-26: report re-read against local Blackmagic scripting docs at `C:\ProgramData\Blackmagic Design\DaVinci Resolve\Support\Developer\Scripting\README.txt`; local install exposes `DaVinciResolveScript.py` and `fusionscript.dll`, and Codex already exposes a live `mcp__figma` tool namespace. The "no official Blackmagic MCP server, wrap the first-party scripting API" finding still holds for this repo.
- [x] Decide scope: execute / partially execute / retire the report (record the decision here).
  - Decision 2026-07-26: partially execute. Add a repo-owned compact Codex MCP bridge for Resolve scripting plus Codex config installer, while leaving live Resolve smoke and production/plugin serialization proof open until Resolve is running with scripting enabled.

### Phase 2 — 1. The Scripting API (official, first-party)

- [x] Assess & close: **Entry point:** obtain the `resolve` object, then drill through Project Manager → Project → MediaPool → Timeline → color / Fusion / Fairlight pages.
  - Evidence 2026-07-26: `services/App-Shell/scripts/tools/davinci-resolve-bridge.py` centralizes `scriptapp("Resolve")`, `GetProjectManager()`, `GetCurrentProject()`, `GetMediaPool()`, current timeline reads, media pool traversal, timeline listing, media import, timeline creation, and timeline marker writes.
- [x] Assess & close: **Studio requirement:** external-process control (driving Resolve from a separate script/app) requires **DaVinci Resolve *Studio***. The free edition only permits scripting from *within* Resolve's own console — not from an outside process.
  - Evidence 2026-07-27: live `resolve_status` through the repo-owned bridge returned `productName: "DaVinci Resolve Studio"` and `version: "21.0.3.7"` for current project `New Project 2`.
- [x] Assess & close: **Setup:** enable scripting in Preferences (**Local** mode) and set `RESOLVE_SCRIPT_API`, `RESOLVE_SCRIPT_LIB`, and `PYTHONPATH` so Python picks up the bridge.
  - Evidence 2026-07-26: `bun --no-install services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs --check` found the local Windows Blackmagic `DaVinciResolveScript.py` and `fusionscript.dll`, selected the Windows runner, and confirmed the bridge file exists. Live `resolve_status` still returned `resolve_not_running_or_scripting_disabled`, so Resolve-open/preferences proof remains open.
  - Evidence 2026-07-27: `bun --no-install services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs --check` again found the Windows scripting module/library and selected the Windows runner; sandboxed live status hit a WSL socket error, then the escalated host-bridge rerun succeeded against Resolve Studio 21.0.3.7.

### Phase 3 — 3. What this means for our plugin

- [x] Assess & close: Designate a **single owner of write operations**, or
  - Evidence 2026-07-26: for Codex-exposed operations, `services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs` is the single write owner. It exposes only `resolve_import_media`, `resolve_create_timeline_from_media`, and `resolve_add_timeline_marker` as write tools; it does not register a generic one-method-per-Resolve-API surface.
  - Evidence 2026-07-27: the same repo-owned bridge now also owns bounded color-node writes (`resolve_set_color_node_lut`, `resolve_set_color_node_enabled`, `resolve_set_color_node_cache_mode`, `resolve_apply_color_grade_drx`, `resolve_reset_color_grades`); destructive grade apply/reset require `confirm=true`, and no generic one-method-per-API surface is exposed.
- [ ] Assess & close: Route all mutations **through the plugin** so there's one serialization point.
  - Not closed 2026-07-26: plugin-side serialization and concurrent plugin/MCP write ownership remain a product/runtime design gate.

### Phase 4 — Wrap-up

- [x] Verify the executed changes with the smallest relevant checks.
  - Evidence 2026-07-26: `node --check services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs`; `node --check services/App-Shell/scripts/tools/install-codex-davinci-resolve-mcp.mjs`; Python bridge compile via `python3 -c "from pathlib import Path; p=Path('services/App-Shell/scripts/tools/davinci-resolve-bridge.py'); compile(p.read_text(), str(p), 'exec')"`; `bun test services/App-Shell/scripts/tools/davinci-resolve-mcp.test.mjs` (8 pass, 0 fail); MCP stdio `initialize` and `tools/list` smoke passed; redacted Codex config verification found `[mcp_servers.davinci_resolve]`. `git diff --check` was stopped after it did not return in this dirty checkout.
  - Evidence 2026-07-27: color-node extension checks passed: `node --check services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs`; Python bridge compile; `bun test services/App-Shell/scripts/tools/davinci-resolve-mcp.test.mjs` (11 pass, 0 fail); `bun --no-install services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs --check`; targeted `git diff --check -- <changed DaVinci MCP/report/checklist files>`. Live `resolve_list_color_nodes` reached Resolve but returned `missing_timeline` because `New Project 2` has `timelineCount: 0`.
- [x] Update `.agents/mcp/davinci/backlog/from-reports/davinci-resolve-mcp-and-api-report-2026-07-16.md` so it reflects reality (or mark it retired).
  - Evidence 2026-07-26: report now includes "Current Codex MCP connection" with Figma connector status, DaVinci MCP files, config entry, tool list, verification, and remaining live-runtime gates.
  - Evidence 2026-07-27: report now includes the twelve-tool MCP surface, the color node tree boundary, source/test proof, live Resolve Studio status, and the remaining open-timeline node graph proof gap.
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
