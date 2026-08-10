# Game Engine — Feature Gap vs. Unreal 5 / Unity

**Date:** 2026-06-20
**Scope:** WA-AAS game engine (`services/game/game-service`, `@wa-aas/game-client-engine`, `@wa-aas/game-contracts`, `apps/game-app`, `@wa-aas/game-asset-pipeline`).
**See also:** [`libraries/game/INDEX.md`](../../../libraries/game/INDEX.md) (engine jump table), [`GAME_ENGINE_3D_ROADMAP.md`](GAME_ENGINE_3D_ROADMAP.md) (a 3D direction — note this report argues *against* chasing 3D/Unreal-parity).

## Framing

This is a **2D, web (Canvas2D), server-authoritative** engine. Unreal 5 and Unity are general-purpose **3D, native, client-authoritative** engines with large editor toolchains. So "what it needs to match Unreal" splits into two buckets: genuine gaps *within its own design lane*, vs. things that are **out-of-scope by design** (matching them would make it a different engine).

Legend: ✅ has it · 🟡 partial · ❌ missing · ⬛ out-of-scope-by-design

## Core architecture / scene model
| Capability | Unreal/Unity | This engine | Gap |
|---|---|---|---|
| Entity/scene model | Actor/Component, GameObject/Component | `WorldState` + `BodyState` list (flat, server-owned) | 🟡 No general entity graph, no parent/child transforms, no client-side component composition |
| Reusable templates | Blueprints / Prefabs | `BodyBlueprint`, `GameDefinition` presets | 🟡 Data-only; no nesting/inheritance/overrides |
| Scene serialization | `.umap`/`.unity` + asset refs | Scene JSON | 🟡 Ad-hoc; no schema versioning/migration |
| Scene graph transforms (hierarchy) | Full | Flat bodies, no transform hierarchy | ❌ |
| Hot reload of content/code | Yes | No | ❌ |

## Rendering
| Capability | Unreal/Unity | This engine | Gap |
|---|---|---|---|
| 2D sprites/atlas/meshes | Yes | Yes | ✅ |
| Tilemaps | Yes | Yes | ✅ |
| Particles | Niagara / VFX Graph | Pooled emitter, basic | 🟡 No GPU particles, curves editor, sub-emitters/trails |
| Camera | Yes | 2D pan/zoom/rotate/follow | ✅ (2D) |
| Shaders / materials | Full material graph | None | ❌ Canvas2D has no shader layer — biggest rendering gap |
| 2D dynamic lighting / shadows | Yes | None | ❌ |
| Post-processing (bloom, vignette…) | Yes | None | ❌ |
| 3D rendering, PBR, GI/Lumen, Nanite | Yes | — | ⬛ It's a 2D Canvas engine |
| WebGL/WebGPU backend | — | Canvas2D only | 🟡 Caps perf/effects; WebGL would unlock shaders + batching |

## Physics
| Capability | Unreal/Unity | This engine | Gap |
|---|---|---|---|
| Rigid bodies + collisions | Chaos / PhysX | Server sim: Box/Circle/Capsule | 🟡 Polygon colliders unsupported; no compound shapes |
| Physics materials | Yes | `material` field on bodies | 🟡 |
| Joints / constraints | Yes | None | ❌ |
| Raycasts / queries / triggers | Yes | Regions/events only | 🟡 No general spatial query API for authors |
| Client-side prediction / reconciliation | (netcode) | Interpolation only | ❌ Client lerps but doesn't predict — input latency visible |
| Continuous collision (CCD) | Yes | Likely no | 🟡 |

## Animation
| Capability | Unreal/Unity | This engine | Gap |
|---|---|---|---|
| Skeletal animation | Yes | 2D FK skeleton | ✅ (2D) |
| Blend trees / state machines | AnimGraph / Animator | Yes (1D/weighted + controller) | ✅ |
| Sprite-sheet clips | Yes | Yes | ✅ |
| IK | Yes | None | ❌ |
| Root motion | Yes | None | ❌ |
| Visual anim graph editor | Yes | Code-only | ❌ |

## Gameplay systems
| Capability | Unreal/Unity | This engine | Gap |
|---|---|---|---|
| Input system | Action maps, gamepad, touch, rebinding | Keyboard (arrows/WASD) capture | ❌ No gamepad/touch, no rebindable action maps |
| AI / navigation | NavMesh, behavior trees, pathfinding | None | ❌ No nav, steering, or BT |
| Scripting / visual scripting | Blueprints, C#/C++ | `GameRules` DSL (conditions→effects) | 🟡 Declarative rules only; no general scripting hooks |
| Networking / multiplayer | Replication, RPCs, sessions | Server-authoritative + sessions + tick worker | 🟡 Strong base; missing prediction, rollback, lobby/matchmaking, interest management |
| Save/load | Yes | Session/persistence store (backend) | ✅ (server-side) |
| UI framework | UMG / UI Toolkit (layout, data-binding) | Retained HUD widgets (Panel/Label/Bar/Button) | 🟡 No layout engine, anchors, theming, data binding |
| Audio mixer/DSP | Full mixer, reverb, occlusion | Web Audio buses + spatial pan/attenuation | 🟡 No DSP graph or occlusion |
| Localization | Yes | None | ❌ |

## Editor & tooling (largest delta)
| Capability | Unreal/Unity | This engine | Gap |
|---|---|---|---|
| Visual scene editor | Full WYSIWYG | `game-app`: JSON editor + sim runner + playback | ❌ No drag-place, gizmos, viewport manipulation |
| Inspector / property panels | Yes | None | ❌ |
| Asset browser/import | Yes | Blender build-time CLI pipeline | 🟡 No in-editor import/browse |
| Profiler / debug overlays | Yes | None | ❌ No frame profiler, draw-call stats, collider debug draw |
| Play-in-editor / live preview | Yes | Sim playback + scrubbing | ✅ (a real strength) |
| Asset streaming / LOD / addressables | Yes | Preload/lazy phases, manifest | 🟡 No streaming/LOD |

## Production / platform
| Capability | Unreal/Unity | This engine | Gap |
|---|---|---|---|
| Multi-platform export | Console/PC/mobile/web | Web only | ⬛ Web-targeted by design |
| Build wired into CI | Yes | `game-app` **build-excluded** from root | ❌ Blocker (on launch checklist) |
| Economy / monetization | Store/IAP plugins | `game-economy` service (built-in) | ✅ Ahead of stock Unreal here |
| Telemetry/analytics hooks | Yes | Repo-wide platform event catalog exists | 🟡 Not wired to engine events |

## Bottom line

**Don't chase Unreal 5.** Shaders, 3D, Nanite/Lumen, NavMesh, a full WYSIWYG editor — matching those means a different engine. What this codebase actually is: a clean, well-tested, **networked 2D game framework** with an unusually strong server-authoritative core and a built-in economy layer.

### Priority gaps (for what it's trying to be)

1. **🔴 Wire the client into `game-app` + fix the root build exclusion.** Nothing else matters until the engine renders a live session end-to-end. (Already the two open items in `libraries/game/INDEX.md` and the launch checklist.)
2. **Client-side prediction / reconciliation.** Interpolation-only means visible input lag — the #1 *engine-quality* gap for a real-time networked game.
3. **A real input system.** Action maps, gamepad, touch, rebinding. Cheap, high-impact.
4. **Editor leap: viewport manipulation + inspector + collider/debug draw.** The JSON-editor → WYSIWYG jump is the biggest productivity multiplier.
5. **WebGL/WebGPU renderer path.** Unlocks shaders, 2D lighting, post-FX, and batching Canvas2D can't do.
6. **AI / navigation primitives.** Even basic pathfinding + steering, if games need NPCs.
7. **UI layout engine, audio DSP/mixer, localization.** Rounding-out work.

### Explicitly out-of-scope (don't build)

3D/PBR/GI, Nanite-class geometry, native console/PC export, a from-scratch general visual-scripting VM. These contradict the web + 2D + server-authoritative design; pursuing them would fork the engine's identity. (Contrast `GAME_ENGINE_3D_ROADMAP.md`, which proposes a 3D direction — reconcile the two before committing engineering time.)
