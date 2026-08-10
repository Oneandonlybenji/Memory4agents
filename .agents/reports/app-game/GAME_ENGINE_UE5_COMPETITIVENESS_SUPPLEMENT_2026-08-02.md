# Game Engine UE5 Competitiveness Supplement

Date: 2026-08-02

Scope: reassess the WA-AAS game engine after the Kotlin service, Rust deterministic core, and Go high-level logic engine work. This supplements `GAME_ENGINE_3D_ROADMAP.md` and `GAME_ENGINE_FEATURE_GAP_VS_UNREAL_UNITY.md`; it does not replace them.

Companion strategy: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`

## Decision

Do not chase full Unreal Engine 5 parity. UE5's lead is deepest in renderer scale, offline content workflows, animation/VFX tooling, console/mobile export depth, and ecosystem gravity. The WA-AAS engine can still become competitive by taking a narrower lane:

- Kotlin owns server authority, tenant policy, persistence, economy, title catalog, sessions, and trusted runtime APIs.
- Rust owns deterministic math, fixed-step simulation primitives, prediction/reconciliation helpers, and eventually physics through a browser/server-shared WASM or native core.
- Go owns high-level game orchestration: rules, triggers, ability graphs, state machines, content compilation, and designer-safe plan generation.
- TypeScript owns the browser client, editor shell, asset browser, visual graph editing, and renderer host.

The competitive wedge is a web-first, server-authoritative, live-service engine where multiplayer correctness, game economy, deployability, and editor-guided gameplay logic are first-class. Unreal remains the visual benchmark; this engine should compete on operational multiplayer game creation, fast browser delivery, and deterministic backend trust.

## UE5 Baseline To Measure Against

Official UE5 docs highlight the benchmark surface:

- Nanite virtualized geometry targets pixel-scale detail, large object counts, cluster streaming, and automatic LOD reduction pressure: <https://dev.epicgames.com/documentation/en-us/unreal-engine/nanite-virtualized-geometry-in-unreal-engine>
- Lumen provides dynamic global illumination and reflections integrated with UE5's virtualized geometry/world systems: <https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-global-illumination-and-reflections-in-unreal-engine>
- MegaLights is a direct lighting path for many dynamic, shadowed area lights with a fixed sample budget tradeoff: <https://dev.epicgames.com/documentation/en-us/unreal-engine/megalights-in-unreal-engine>
- World Partition automatically partitions large worlds into streamable grid cells with one-file-per-actor collaboration: <https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition-in-unreal-engine>
- Blueprints give designers node-based gameplay authoring, construction scripts, HUD logic, and event graphs: <https://dev.epicgames.com/documentation/en-us/unreal-engine/introduction-to-blueprints-visual-scripting-in-unreal-engine>
- Gameplay Ability System centers attributes, abilities, effects, tasks, and data-driven gameplay building blocks: <https://dev.epicgames.com/documentation/unreal-engine/gameplay-ability-system-for-unreal-engine?lang=en-US>
- StateTree combines hierarchical state machines with behavior-tree style selectors and tasks: <https://dev.epicgames.com/documentation/en-us/unreal-engine/statetree-quick-start-guide>
- Mass Entity provides data-oriented entity fragments, archetypes, chunks, processors, and deferred command buffers: <https://dev.epicgames.com/documentation/unreal-engine/overview-of-mass-entity-in-unreal-engine?lang=en-US>
- Niagara is UE5's primary real-time VFX authoring system, including script editing, debugging, fluids, and GPU collision features: <https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-visual-effects-in-niagara-for-unreal-engine>
- Unreal Insights, Stats, RenderDoc, and Perfetto form a mature profiling toolchain: <https://dev.epicgames.com/documentation/en-us/unreal-engine/introduction-to-performance-profiling-and-configuration-in-unreal-engine>

## Current Engine Position

| Area | Current state | UE5 competitiveness gap | Direction |
| --- | --- | --- | --- |
| Authority and sessions | Kotlin game service owns authoritative session stepping, title catalog direction, policies, and persistence seams. | Needs durable live proof, browser consumption, binary/streaming transport, and stronger replay verification. | Keep Kotlin as the trust boundary. |
| Determinism core | Rust core now covers deterministic vector math, fixed-step timing, input sequencing, and basic prediction primitives. | Not yet compiled to WASM or integrated into Kotlin/client runtime; no 3D physics library. | Promote Rust to the shared simulation kernel. |
| Logic orchestration | Go logic engine can represent programs, rules, triggers, actions, plans, spawns, despawns, score, and outcome. | Toolchain is missing locally, tests have not run, and the model is still not a designer/editor workflow. | Turn Go into the compiler/runtime for safe gameplay graphs. |
| Browser runtime | TypeScript Canvas2D client renders/interpolates world snapshots with input/audio/particles/tilemaps. | No real app mount proof, no 3D renderer, no material/shader/lighting pipeline. | Keep 2D working while adding renderer abstraction and WebGPU/Three path. |
| Entity model | Current state is world/body oriented, with server logic and client rendering concepts separated. | UE5-class systems expect components, archetypes/fragments, prefabs, tags, abilities, effects, and editor-owned entity graphs. | Add a component/entity schema before deep 3D work. |
| Physics | Current local physics is useful for 2D/server demos. | Hand-rolled 3D physics is a trap; UE5 has Chaos and years of tooling. | Adopt a proven physics core. Rapier is a Rust 2D/3D option with determinism and WASM paths: <https://rapier.rs/docs/> |
| Netcode | The architecture is server-authoritative, which is the right strategic base. | Needs WebSocket/WebTransport consumption, binary deltas, interest management, prediction/reconciliation, and golden replays. | Treat netcode as a first-class engine subsystem. |
| Editor | Game app exists as an experimental/sandbox surface. | UE5's biggest productivity edge is the editor: visual scene editing, graph scripting, inspectors, play-in-editor, profiler overlays. | Prioritize editor scaffolding before fancy rendering. |
| Asset pipeline | Blender/GLB pipeline and catalog direction exist. | Needs browser asset browser, import validation, versioning, hot reload, LOD/variant metadata, and material binding. | Make assets discoverable and editable from the Game app. |
| Profiling | Tests exist in pockets; no unified engine profiler lane. | UE5 ships deep frame/thread/memory/network tooling. | Add frame, tick, memory, entity, network, and replay dashboards early. |

## Architecture Target

### Kotlin: authoritative service layer

Kotlin should stay responsible for:

- tenant and access policy checks;
- session creation, membership, persistence, and durable state;
- economy, inventory, entitlement, matchmaking, leaderboards, and title catalog APIs;
- live session orchestration and WebSocket/WebTransport gateways;
- authoritative commit of Rust/Go-produced state transitions.

Kotlin should not become the place where every gameplay rule is hand-coded. Its job is to validate, host, persist, and authorize the engine.

### Rust: deterministic simulation kernel

Rust should become the shared low-level runtime for:

- Vec2/Vec3, quaternions, transforms, AABBs, rays, and deterministic numeric helpers;
- fixed-step clocks, input sequencing, rollback/prediction, and snapshot interpolation helpers;
- physics integration through Rapier or another proven engine, not a bespoke 3D solver;
- WASM builds for browser parity and native builds for server-side validation;
- golden replay serialization and deterministic hash outputs.

The next technical milestone is not "more math"; it is loading the Rust core from the browser and proving the same input stream produces the same hashes across native and WASM.

### Go: high-level game logic orchestration

Go should become the content compiler and orchestrator for:

- rule graphs, trigger/action programs, cooldowns, timers, and win/loss conditions;
- ability/effect/tag/resource-cost systems inspired by UE's Gameplay Ability System, but constrained for server authority;
- hierarchical state trees for AI and game phase logic;
- generation of deterministic command plans that Kotlin can validate and Rust can simulate;
- static checks for designer-authored logic before it reaches a live title.

The Go layer should not own trust or persistence. It should produce inspectable plans and compiled logic artifacts.

### TypeScript: editor and web runtime

TypeScript should own:

- the React/Next game app, editor panels, asset browser, graph editor, inspector, and play-in-editor;
- renderer abstraction over Canvas2D, Three.js/WebGL2, and later WebGPU;
- visual diffing, debug overlays, replay controls, and profiler UI;
- contract-generated clients rather than hand-synced types.

## Prioritized Roadmap

### P0 - Make the current engine real

1. Mount the existing browser client into `apps/game-app` with a sample title and authenticated session.
2. Consume the Kotlin live/session/title APIs from the client instead of relying on isolated package examples.
3. Install/standardize the Go toolchain and run the `libraries/game/logic-engine` tests in local and CI lanes.
4. Add contract/schema generation across Kotlin, TypeScript, Go, and Rust for world snapshots, inputs, plans, assets, and titles.
5. Add a golden replay harness that records inputs, snapshots, Rust hashes, Go plans, and Kotlin authoritative commits.

### P1 - Build the engine spine

1. Introduce a component/entity schema: transform, renderable, collider, rigid body, input, ability set, tags, owner, lifetime, network interest.
2. Promote Rust to WASM and load it from the TypeScript client.
3. Add a Rapier spike behind the Rust core for 2D first, then 3D transforms.
4. Replace REST stepping for live play with WebSocket or WebTransport streaming plus binary deltas.
5. Implement client prediction, reconciliation, server rewind hooks, and deterministic mismatch diagnostics.

### P2 - Make the editor the product

1. Build a Game Editor surface with scene hierarchy, inspector, asset browser, transform gizmos, and play-in-editor.
2. Add a Go-backed visual logic graph editor for rules, abilities, triggers, state trees, and score/outcome logic.
3. Add static validation: no unbounded loops, no unauthorized economy writes, deterministic-only runtime calls, and explicit resource budgets.
4. Add asset import validation for GLB, sprites, collision shapes, materials, metadata, and catalog registration.
5. Add replay timeline UI for stepping, scrubbing, comparing hashes, and inspecting command plans.

### P3 - Raise visual competitiveness

1. Add a renderer interface that keeps Canvas2D while enabling Three.js/WebGL2.
2. Add GLB scene loading from the catalog with instancing, materials, lights, cameras, and collision metadata.
3. Add PBR material support, shadows, post-processing, and debug render layers.
4. Add LOD/streaming metadata and world chunk loading for browser-scale worlds.
5. Investigate WebGPU only after the WebGL2/Three path is shippable and profiled.

### P4 - Add engine systems

1. Ability/effect/tag/resource systems.
2. AI state trees and navigation.
3. VFX graph primitives and particle authoring.
4. Audio graph/mixer/events tied to gameplay tags.
5. Save/load, title versioning, migrations, and compatibility checks.
6. Frame, tick, memory, entity, network, and replay profiler dashboards.

## First Five PRs

1. **Go toolchain and CI lane**: make `libraries/game/logic-engine` executable, testable, and owned by a package script.
2. **Shared contract codegen**: generate schemas/types for Kotlin, TypeScript, Go, and Rust from one source, starting with inputs, snapshots, and logic plans.
3. **Golden replay harness**: one sample title, one deterministic input log, one authoritative output log, and cross-language hash checks.
4. **Live transport proof**: browser client consumes the Kotlin session gateway over WebSocket/WebTransport with binary snapshot deltas.
5. **Editor skeleton**: entity tree, inspector, asset picker, play-in-editor, replay controls, and current Canvas2D viewport.

## Things Not To Do Yet

- Do not attempt a Nanite clone.
- Do not attempt a Lumen clone.
- Do not build a custom 3D physics engine from scratch.
- Do not clone Blueprints wholesale before the simpler Go logic graph has deterministic validation.
- Do not chase console export before the browser/live-service path is credible.
- Do not rewrite Kotlin authority into Go or Rust; the value comes from the split, not from collapsing it.

## Success Criteria

The engine becomes meaningfully competitive when a designer can:

1. create a title in the Game app;
2. import a GLB/sprite asset into the catalog;
3. place entities in an editor scene;
4. author rules/abilities/state logic through a graph backed by Go;
5. press Play and run against a Kotlin authoritative session;
6. stream state to a browser renderer;
7. replay the session with deterministic Rust/Kotlin/Go hashes;
8. inspect network, tick, frame, entity, and memory budgets.

That is a realistic competitive lane. It will not beat UE5 at AAA visual fidelity, but it can beat general-purpose engines for fast, browser-native, server-authoritative, multi-tenant game deployment.
