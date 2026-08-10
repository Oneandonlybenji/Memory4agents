---
title: "Voice Assistant"
description: "Run actions and workflows through natural-language speech input."
route: "/tools/voice-assistant"
category: "tools"
status: "active"
indexable: true
last_reviewed: "2026-04-11"
tags:
  - "voice"
  - "automation"
  - "assistant"
  - "transcription"
---

# Voice Assistant
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../../README.md): repo overview and top-level workspace map.
- [README index](../../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `apps/sandbox/tools/voice-assistant`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- This folder currently contains only generated output or files documented elsewhere.
<!-- readme:auto:folder-contents:end -->
## Overview
Use spoken input to trigger in-app actions, workflow runs, and routine task execution.

## Core capabilities
- Start/stop session-based voice capture.
- Transcribe speech and convert it into structured intents.
- Route recognized commands to workflow builders and utility modules.
- Support multilingual operation where the active environment provides language support.
- Show action status and execution results for visibility.

## How to use
1. Open **Voice Assistant** and grant mic permissions.
2. Select language and assistant profile if multiple are available.
3. Record commands naturally in one sentence.
4. Review interpreted intent and confirm the operation if required.
5. Run linked workflows and optionally save the interaction for reuse.

## Inputs
- Microphone audio stream.
- Optional wake phrase and assistant profile.
- Command context parameters from active tool state.

## Outputs
- Transcript text.
- Parsed command intent.
- Execution result summary (success/failure and affected target).
- Optional generated workflow artifacts (tasks, saved templates).

## Controls and settings
- Language/profile selector.
- Permission and privacy status.
- Session state controls for recording.
- Confirmation/auto-run mode (where available).

## Recommended workflows
- Use it for quick retrieval of dashboard or status actions.
- Pair with workflow automations to reduce manual navigation.
- Keep command phrasing short and explicit for higher intent resolution.

## Known limitations
- Recognition quality depends on environment noise and device permissions.
- Ambiguous commands may require confirmation before execution.

## Related integrations
- Workflow Builder
- Agent Builder
- Trigger Links
