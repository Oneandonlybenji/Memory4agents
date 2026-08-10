---
title: "Video Editor"
description: "Edit captured footage with timeline tools, tracks, and clip operations."
route: "/creative/studios/clip-editor"
category: "tools"
status: "creative-lab"
indexable: true
last_reviewed: "2026-06-15"
tags:
  - "video-editing"
  - "timeline"
  - "media-project"
  - "effects"
  - "trim"
---

# Video Editor
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../../README.md): repo overview and top-level workspace map.
- [README index](../../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Creative route wrapper: `apps/creative-app/src/app/features/video-editor/CreativeVideoEditorPage.tsx`.
- Standalone workbench package: `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- This folder currently contains only generated output or files documented elsewhere.
<!-- readme:auto:folder-contents:end -->
## Overview
Video Editor is owned by the Creative app at `/creative/studios/clip-editor`. The legacy `/tools/video-editor` path redirects into that Creative route.

The current route wrapper still mounts the sandbox video editor page, while the richer standalone workbench package is being hardened under the Creative app roadmap tree. The workbench package now has a buildable Vite app, a versioned timeline model, timeline validation, a render graph, and focused tests.

## Core capabilities
- Creative-owned route wrapper.
- Project-based media organization.
- Clip timeline with tracks.
- Tool modes: select, cut/split (razor), move.
- Delete, duplicate, and reorder clip sections.
- Media browser and effect/audio inspector tabs.
- Standalone workbench timeline model with source in/out, validation, render graph, and build/test commands.

## How to use
1. Import or add source media to a project.
2. Build track order on timeline.
3. Use split/delete for scene edits.
4. Apply media/effect actions as needed.
5. Export or forward the edited result to other workflows where enabled.

## Inputs
- Source media files.
- Tool mode selection.
- Clip timing and effect settings.

## Outputs
- Edited timeline output.
- Clip-level updates and action logs.
- Media ready for publishing or sharing.

## Controls and settings
- Track management.
- Clip split and move controls.
- Inspector controls for media properties.
- Project tabs (media, effects, audio, inspector).

## Build and test

From `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool`:

```sh
bun run test
bun run build
```

## Recommended workflows
- Perform rough cuts first, then apply effects.
- Keep each project name tied to a unique campaign or task.
- Use duplicate+split for experimenting with alternate cuts.

## Known limitations
- The main Creative route still wraps the existing sandbox editor while the workbench is hardened.
- Backend project persistence, central asset pipeline integration, and production render jobs are still P0 checklist work.
- Browser-side provider tokens and direct Hugging Face execution are disabled; AI generation must use the backend Creative AI provider layer.
- Deep color grading and cinematic effects are beyond current production depth.
- Large timelines can slow interactions in constrained environments.

## Related integrations
- Camera
- Screen Recording
- AI Studio
