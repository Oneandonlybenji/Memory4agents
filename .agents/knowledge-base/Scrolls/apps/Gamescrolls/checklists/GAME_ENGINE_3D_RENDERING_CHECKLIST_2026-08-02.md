# Game Engine 3D Rendering Checklist

Status: active
Created: 2026-08-02
Feature lane: renderer abstraction, Three.js/WebGL2 backend, GLB scenes, materials, lighting, and frame budgets
Source strategy: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`
Companion final checklist: `GAME_FINAL_CHECKLIST_2026-08-02.md`

## Scope

This checklist owns visual upgrade work after the engine spine is proven. It deliberately keeps Canvas2D alive while adding a 3D backend and avoids premature WebGPU/Nanite/Lumen-style scope.

## Checklist

### P0 - Renderer Abstraction

- [ ] Define a renderer interface that can host Canvas2D and Three.js/WebGL2 backends.
- [ ] Keep existing Canvas2D titles and tests passing through the abstraction.
- [ ] Identify every current draw path: sprites, tilemaps, particles, meshes, UI/HUD, debug layers.
- [ ] Add renderer capability flags so unsupported 3D-only features fail cleanly.
- [ ] Add screenshot/canvas-pixel smoke for the current Canvas2D path before migration.

### P1 - Three.js/WebGL2 Backend

- [ ] Add a Three.js/WebGL2 backend only after the renderer abstraction lands.
- [ ] Load GLB scene data from the asset catalog.
- [ ] Bind transforms, cameras, lights, and materials from generated metadata.
- [ ] Add debug draw for bounds, collision shapes, velocity, and network interest.
- [ ] Prove a nonblank, correctly framed, interactive 3D scene in desktop and mobile browser viewports.

### P1 - Visual Quality Features

- [ ] Add PBR material support for cataloged GLB assets.
- [ ] Add basic shadows and lighting controls.
- [ ] Add post-processing only after frame budget instrumentation exists.
- [ ] Add instancing for repeated renderables.
- [ ] Add LOD metadata before supporting large scenes.

### P2 - World Scale

- [ ] Define world chunk/streaming metadata.
- [ ] Add chunk load/unload behavior tied to camera/player interest.
- [ ] Measure network and render impact of chunked worlds.
- [ ] Add browser proof for chunk transitions without visual blanking.
- [ ] Evaluate WebGPU only after WebGL2/Three is shippable and profiled.

## Exit Gate

- [ ] Canvas2D remains compatible through the renderer abstraction.
- [ ] One cataloged GLB scene renders in the browser from the real asset path.
- [ ] Desktop and mobile screenshots/canvas checks prove nonblank interactive output.
- [ ] Frame/entity budgets are recorded before claiming 3D readiness.
