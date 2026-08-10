---
title: "Screen Recording"
description: "Capture screen, webcam, and audio with configurable quality and session controls."
route: "/tools/screen-recording"
category: "tools"
status: "active"
indexable: true
last_reviewed: "2026-04-11"
tags:
  - "screen-recording"
  - "capture"
  - "audio"
  - "webcam"
  - "export"
---

# Screen Recording
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../../README.md): repo overview and top-level workspace map.
- [README index](../../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `apps/sandbox/tools/screen-recording`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- This folder currently contains only generated output or files documented elsewhere.
<!-- readme:auto:folder-contents:end -->
## Overview
A recording studio for running guided capture sessions with session state and export controls.

## Core capabilities
- Live preview and active timer.
- Start, pause, resume, and stop controls.
- Layered input capture (system audio, microphone, webcam).
- Recording mode, quality, bitrate, format, and storage selectors.
- Session history and quick replay/export actions.

## How to use
1. Configure source selections before starting.
2. Start a new recording session.
3. Monitor timer and source indicators.
4. Pause/resume if needed and stop when complete.
5. Review and export in a supported format.

## Inputs
- Video source source type.
- Audio source toggles.
- Compression/quality settings.
- Storage target/path.

## Outputs
- Timestamped recording files.
- Export metadata (format, duration, file size).
- Session activity log.

## Controls and settings
- Source toggles.
- Resolution/FPS/codec options.
- Mic/system/webcam inclusion.
- Save location and naming configuration.

## Recommended workflows
- Use pause to split logical sections before post-production.
- Keep source mix minimal when producing concise demos.
- Save recurring projects with consistent naming for quick retrieval.

## Known limitations
- Encoding and storage limits vary by environment and browser.
- Output availability may be delayed for large recordings.

## Related integrations
- Camera
- Video Editor
- Trigger Links
