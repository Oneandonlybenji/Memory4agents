---
title: "Agent Tool Docs Mirror"
description: "Tracked assistant-facing snapshot of tool documentation; repo-root tool/ is current."
category: "meta"
status: "legacy"
indexable: false
last_reviewed: "2026-07-24"
---

# Agent Tool Docs Mirror
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../README.md): repo overview and top-level workspace map.
- Folder path: `.agents/tool`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [_template/README.md](_template/README.md): nested files and supporting assets for this area.
- [agent-builder/README.md](agent-builder/README.md): nested files and supporting assets for this area.
- [ai-studio/README.md](ai-studio/README.md): nested files and supporting assets for this area.
- [camera/README.md](camera/README.md): nested files and supporting assets for this area.
- [characters/README.md](characters/README.md): nested files and supporting assets for this area.
- [creative-builder/README.md](creative-builder/README.md): nested files and supporting assets for this area.
- [crypto-analyzer/README.md](crypto-analyzer/README.md): nested files and supporting assets for this area.
- [currency-commodities/README.md](currency-commodities/README.md): nested files and supporting assets for this area.
- [currency-commodities-desk/README.md](currency-commodities-desk/README.md): nested files and supporting assets for this area.
- [dev/README.md](dev/README.md): nested files and supporting assets for this area.
- [finance/README.md](finance/README.md): nested files and supporting assets for this area.
- [hiring-signal-monitor/README.md](hiring-signal-monitor/README.md): nested files and supporting assets for this area.
- [housing-analyzer/README.md](housing-analyzer/README.md): nested files and supporting assets for this area.
- [lead-scoring/README.md](lead-scoring/README.md): nested files and supporting assets for this area.
- [macro-recorder/README.md](macro-recorder/README.md): nested files and supporting assets for this area.
- [metahuman-studio/README.md](metahuman-studio/README.md): nested files and supporting assets for this area.
- [micro-app-template/README.md](micro-app-template/README.md): nested files and supporting assets for this area.
- [responsive-qa-lab/README.md](responsive-qa-lab/README.md): nested files and supporting assets for this area.
- [screen-recording/README.md](screen-recording/README.md): nested files and supporting assets for this area.
- [short-key/README.md](short-key/README.md): nested files and supporting assets for this area.
- [social-accounts/README.md](social-accounts/README.md): nested files and supporting assets for this area.
- [tokeneyesyou-com/README.md](tokeneyesyou-com/README.md): nested files and supporting assets for this area.
- [trigger-links/README.md](trigger-links/README.md): nested files and supporting assets for this area.
- [utilities-status/README.md](utilities-status/README.md): nested files and supporting assets for this area.
- [video-editor/README.md](video-editor/README.md): nested files and supporting assets for this area.
- [voice-assistant/README.md](voice-assistant/README.md): nested files and supporting assets for this area.
- [workflow-builder/README.md](workflow-builder/README.md): nested files and supporting assets for this area.
- [world-builder/README.md](world-builder/README.md): nested files and supporting assets for this area.
- [TEMPLATE.md](TEMPLATE.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
This tracked assistant-facing snapshot preserves older tool documentation and
support files. The current product, runtime, and provenance owner is the
repo-root [`tool/`](../../tool/); the former `apps/sandbox/tools` and
`services/sandbox/tools` sources no longer exist.

## Catalog

- **[tools.final.md](tools.final.md)** — curated, plain-English catalog of every user-facing tool app here, grouped by purpose with status + capabilities. Start here to see what tools exist. (For the dev/ops CLI + bun-script tools, see the auto-generated [`TOOLS_INDEX.md`](../Scrolls/indexes/TOOLS_INDEX.md).)

## Mirrored tool docs

- [TEMPLATE.md](TEMPLATE.md)
- [Sandbox micro app mini repo](../../apps/app-shell-app/src/sandbox/src/micro-apps/README.md)
- [agent-builder](agent-builder/README.md)
- [ai-studio](ai-studio/README.md)
- [camera](camera/README.md)
- [characters](characters/README.md)
- [creative-builder](creative-builder/README.md)
- [crypto-analyzer](crypto-analyzer/README.md)
- [currency-commodities](currency-commodities/README.md)
- [dev](dev/README.md)
- [finance](finance/README.md)
- [housing-analyzer](housing-analyzer/README.md)
- [lead-scoring](lead-scoring/README.md)
- [macro-recorder](macro-recorder/README.md)
- [micro-app-template](micro-app-template/README.md)
- [metahuman-studio](metahuman-studio/README.md)
- [screen-recording](screen-recording/README.md)
- [short-key](short-key/README.md)
- [social-accounts](social-accounts/README.md)
- [tokeneyesyou-com](tokeneyesyou-com/README.md)
- [trigger-links](trigger-links/README.md)
- [utilities-status](utilities-status/README.md)
- [video-editor](video-editor/README.md)
- [voice-assistant](voice-assistant/README.md)
- [workflow-builder](workflow-builder/README.md)
- [world-builder](world-builder/README.md)

## Maintenance

- Edit current tool facts and runtime wiring under repo-root [`tool/`](../../tool/).
- No active generator owns this `.agents/tool/` snapshot. Reconcile or retire
  individual mirror files deliberately after preserving unique content.
- Do not run `scripts/quality/sync-tool-readmes.mjs` for this lane; that legacy
  script still targets the removed `apps/sandbox/tools` and
  `services/sandbox/tools` trees.
