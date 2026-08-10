# Editor Workbench Completion RYG Index

Updated: 2026-06-15

Scope: `apps/creative-app/roadmap/editor-workbench`

## RYG Rules

- Green: tool has source, dependency/bootstrap ownership, passing build/type gate, and browser/runtime proof for its primary workflow.
- Yellow: tool has substantial source and may be useful as a prototype, but build/browser proof is missing or fixture/mock behavior still blocks completion.
- Red: tool is not completion-ready because a build/runtime gate is known to fail or required source/bootstrap assets are missing.

## Current Summary

| Status | Count | Meaning in this pass |
| --- | ---: | --- |
| Green | 0 | No tool has build plus browser proof. |
| Yellow | 0 | No tool can be treated as partially complete until the shared build bootstrap is repaired. |
| Red | 20 | Every tool is blocked at standalone build/runtime readiness. |

## Shared Blockers

1. Dependency bootstrap is missing for standalone tool execution. A sampled build for `180-Degree Product Rotation Viewer (Community)` failed immediately with `vite: command not found`; that tool has no local `node_modules`, and the repo root has no `node_modules/.bin/vite`.
2. Every `src/main.tsx` imports a historical CSS path under `design_system/apps/roadmap/sandbox-apps/editor-workbench/.../src/style/index.css`. That `design_system/apps` tree is absent in this checkout.
3. No tool currently has committed browser proof, screenshot proof, or per-tool smoke tests in this workbench folder.
4. Several larger editor surfaces still expose mock, stub, TODO, or "coming soon" paths. Those can stay as prototype notes, but they block Green completion.

## Completion Index

| Tool | RYG | Static evidence | Completion blockers | Green gate |
| --- | --- | --- | --- | --- |
| `180-Degree Product Rotation Viewer (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 63 files, 50 TSX files. | Sampled build fails before compilation because `vite` is unavailable; missing historical design-system CSS import; no browser proof. | Install/own toolchain, repair CSS import, pass build to `/tmp`, verify rotation interaction in browser. |
| `2. Graphic Editing App` | Red | Substantial editor source; `build` and `dev` scripts; 74 files, 62 TSX files. | Missing toolchain and historical CSS import; export actions and command palette include "coming soon"; AI asset generation uses mock URLs. | Pass build, prove canvas/edit/export happy path, replace or clearly gate mock AI/export flows. |
| `3. Video Editing Tool` | Red | Large video editor source; `build` and `dev` scripts; 82 files, 69 TSX files; FFmpeg and Hugging Face dependencies declared. | Missing toolchain and historical CSS import; TODO remains in media-bin selection; media library includes mock file state; no encode/browser proof. | Pass build, prove timeline/media import/render path, prove FFmpeg/Hugging Face paths or mark them disabled with tests. |
| `4. Sound Editing App` | Red | DAW-style source present; `build` and `dev` scripts; 78 files, 69 TSX files. | Missing toolchain and historical CSS import; MIDI devices/mappings and media pools are mock; upload delivery stubs remain. | Pass build, prove session playback/edit workflow, replace upload/MIDI mocks or isolate them behind lab labels. |
| `5. 3D Object Editor App` | Red | Large 3D editor source; `build` and `dev` scripts; 77 files, 68 TSX files; Three/R3F dependencies declared. | Missing toolchain and historical CSS import; UV/assets/object-selection paths include mock behavior; no canvas/browser proof. | Pass build, prove nonblank 3D viewport and transform controls in browser, document asset import limits. |
| `99. Comprehensive IDE for Code Editing` | Red | Large IDE source; `build` and `dev` scripts; 74 files, 63 TSX files; CodeMirror dependencies declared. | Missing toolchain and historical CSS import; highest mock/TODO marker count in the workbench; no file/edit/search terminal proof. | Pass build, prove file explorer/editor/search/settings flows, separate mocked API/store behavior from real workflow claims. |
| `ASCII GEN 0.1 (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 78 files, 61 TSX files. | Missing toolchain and historical CSS import; no build/browser proof. | Pass build and prove image/text-to-ASCII generation workflow in browser. |
| `Animated Gradient Video Generator (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 65 files, 55 TSX files; shader audit paths now point at this Creative-owned source. | Missing toolchain and historical CSS import; no video export/browser proof. | Pass build, prove animated gradient preview and export path, keep shader-tokenization check green. |
| `Color Compass (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 71 files, 61 TSX files. | Missing toolchain and historical CSS import; no browser proof. | Pass build and prove color-selection/palette workflow in browser. |
| `Custom Suit Designer Tool` | Red | Vite app scaffold present; `build` and `dev` scripts; 62 files, 54 TSX files. | Missing toolchain and historical CSS import; preview code uses placeholder drawing; no browser proof. | Pass build, prove suit configuration and preview rendering workflow. |
| `FigPals Filters (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 89 files, 66 TSX files. | Missing toolchain and historical CSS import; no filter/browser proof. | Pass build and prove image/filter application workflow in browser. |
| `Glow Effect CSS Editor (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 65 files, 54 TSX files. | Missing toolchain and historical CSS import; no generated-CSS/browser proof. | Pass build and prove glow parameter editing plus CSS output workflow. |
| `Halftone Image Converter (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 62 files, 51 TSX files. | Missing toolchain and historical CSS import; no image-conversion/browser proof. | Pass build and prove image upload/conversion/export workflow. |
| `Pattern Generator Tool (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 59 files, 51 TSX files. | Missing toolchain and historical CSS import; no browser proof. | Pass build and prove pattern generation and export/copy workflow. |
| `Pixel Pal Maker (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 60 files, 50 TSX files. | Missing toolchain and historical CSS import; no pixel-edit/browser proof. | Pass build and prove draw/select/export workflow. |
| `QR Code Generator 二维码生成器 (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 79 files, 69 TSX files. | Missing toolchain and historical CSS import; no QR generation/browser proof. | Pass build and prove QR generation, option controls, and export/download workflow. |
| `Razi's 3D ASCII & Dither Lab (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 89 files, 69 TSX files; shader audit paths now point at this Creative-owned source. | Missing toolchain and historical CSS import; no 3D/canvas/browser proof. | Pass build, prove nonblank 3D/canvas output and dither controls, keep shader-tokenization check green. |
| `Tonal Pattern Generator (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 72 files, 61 TSX files. | Missing toolchain and historical CSS import; no browser proof. | Pass build and prove tonal pattern controls and output workflow. |
| `Video Storyboard Generator (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 62 files, 52 TSX files. | Missing toolchain and historical CSS import; no storyboard/browser proof. | Pass build and prove storyboard creation/edit/export workflow. |
| `Wave Animation Generator (Community)` | Red | Vite app scaffold present; `build` and `dev` scripts; 62 files, 51 TSX files. | Missing toolchain and historical CSS import; no animation/browser proof. | Pass build and prove wave animation preview plus export/copy workflow. |

## Completion Plan

1. Add a workbench-level package/toolchain plan so `vite`, React, and shared dependencies are available without installing separately inside 20 prototype folders.
2. Replace the historical `design_system/apps/roadmap/sandbox-apps/editor-workbench/.../src/style/index.css` imports with Creative-owned local or shared CSS.
3. Add a repeatable build smoke that runs each tool with output directed to `/tmp/editor-workbench-build-smoke/<slug>`.
4. Add a browser smoke checklist for each tool's primary workflow. Canvas/WebGL tools must prove nonblank pixels and correct framing.
5. Promote a row to Yellow only after build passes but browser proof or product integration remains incomplete.
6. Promote a row to Green only after build and browser proof pass and any mock/stub behavior is either replaced or explicitly scoped as intentional lab functionality.

## Verification Log

- `find apps/creative-app/roadmap/editor-workbench -mindepth 1 -maxdepth 1 -type d | wc -l` -> `20`.
- Static package/source audit found all 20 tools have `build` and `dev` scripts plus source trees.
- `rg "design_system/apps/roadmap/sandbox-apps/editor-workbench/.*/src/style/index.css" apps/creative-app/roadmap/editor-workbench/*/src/main.tsx` found 20 historical CSS imports.
- Sampled build: `bun run --cwd "apps/creative-app/roadmap/editor-workbench/180-Degree Product Rotation Viewer (Community)" build --outDir /tmp/editor-workbench-build-smoke/180-degree-product-rotation-viewer` failed with `vite: command not found`.
