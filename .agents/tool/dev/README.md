---
title: "Dev"
description: "AI-assisted code and preview workspace for fast development iterations."
route: "/tools/dev"
category: "tools"
status: "active"
indexable: true
last_reviewed: "2026-04-11"
tags:
  - "development"
  - "preview"
  - "code-generation"
  - "ai-assistant"
---

# Dev
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../../README.md): repo overview and top-level workspace map.
- [README index](../../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `apps/sandbox/tools/dev`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- This folder currently contains only generated output or files documented elsewhere.
<!-- readme:auto:folder-contents:end -->
## Overview
Dev provides a dual-mode environment for writing code and previewing output with assistant feedback loops.

## Core capabilities
- Prompt-driven generation in a coding context.
- Toggle between source view and preview.
- Save, refresh, and publish controls.
- Integration hooks for domain and messaging modules.

## How to use
1. Open the Dev workspace.
2. Enter your coding request in chat prompt mode.
3. Inspect generated output in preview or code mode.
4. Iterate by sending follow-up prompts.
5. Save and publish finalized output.

## Inputs
- Requirement prompt.
- Environment context/module references.
- Existing project context.

## Outputs
- Generated/edited code or configuration blocks.
- Preview render of generated content.
- Saveable artifact output.

## Controls and settings
- Preview / code toggle.
- Publish and save actions.
- Refresh/runtime controls.
- Context selectors (where available).

## Recommended workflows
- Use short prompts for stable diffs.
- Validate in preview before save.
- Publish only after integration checks.

## Known limitations
- Large generated diffs may need manual review.
- External modules may require separate config to enable.

## Related integrations
- AI Studio
- Workflow Builder
- Agent Builder
