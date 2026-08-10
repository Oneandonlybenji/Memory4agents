---
title: "Macro Recorder"
description: "Capture UI actions and replay them as repeatable automation scripts."
route: "/tools/macro-recorder"
category: "tools"
status: "active"
indexable: true
last_reviewed: "2026-04-11"
tags:
  - "macro"
  - "automation"
  - "recording"
  - "playback"
---

# Macro Recorder
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../../README.md): repo overview and top-level workspace map.
- [README index](../../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `apps/sandbox/tools/macro-recorder`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- This folder currently contains only generated output or files documented elsewhere.
<!-- readme:auto:folder-contents:end -->
## Overview
Macro Recorder converts manual interaction sequences into reusable scripts for repeat execution.

## Core capabilities
- Start/stop recording actions.
- View a captured action timeline.
- Save named scripts and run history.
- Playback and test captured flows.
- Advanced recorder tuning for timing and behavior.

## How to use
1. Start a recording session.
2. Perform the target interaction sequence.
3. Review captured actions and clean noise.
4. Save as a named macro.
5. Replay to verify deterministic behavior.

## Inputs
- Interaction stream during capture.
- Script metadata and tags.
- Timing/sensitivity options.

## Outputs
- Saved macro script.
- Runtime history with pass/fail indicators.

## Controls and settings
- Record, pause, and stop controls.
- Script naming/tagging.
- Run/history panel.
- Timing or loop-related options.

## Recommended workflows
- Replace repetitive manual tasks with single-click reruns.
- Keep each macro atomic (single intent only).

## Known limitations
- UI changes can invalidate older macro paths.
- Multi-step scripts may require maintenance as systems evolve.

## Related integrations
- Workflow Builder
- Agent Builder
- Short Key
