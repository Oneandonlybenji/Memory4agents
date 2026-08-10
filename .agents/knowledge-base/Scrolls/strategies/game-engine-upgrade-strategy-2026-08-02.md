# Game Engine Upgrade Strategy

Last updated: 2026-08-02
Status: active strategy
Owner lane: Game app + game service + game libraries
Source report: `.agents/reports/app-game/GAME_ENGINE_UE5_COMPETITIVENESS_SUPPLEMENT_2026-08-02.md`
Companion roadmap checklist: `.agents/Scrolls/checklists/GAME_ENGINE_3D_ROADMAP_CHECKLIST_2026-07-23.md`
Companion product checklist: `.agents/knowledge-base/Scrolls/apps/Gamescrolls/checklists/GAME_PRODUCT_COMPLETION_CHECKLIST_2026-07-20.md`
Companion app-final checklist: `.agents/knowledge-base/Scrolls/apps/Gamescrolls/checklists/GAME.final.md`
Companion dated final checklist: `.agents/knowledge-base/Scrolls/apps/Gamescrolls/checklists/GAME_FINAL_CHECKLIST_2026-08-02.md`

## Goal

Upgrade the WA-AAS game engine into a credible, competitive engine for browser-native, server-authoritative, live-service games. The target is not full Unreal Engine 5 parity. The target is a narrower product advantage:

- designers can create and iterate games in the browser;
- the backend remains authoritative and tenant-safe;
- deterministic simulation can be replayed and verified across languages;
- multiplayer/netcode, economy, catalog, and deployment are built into the engine rather than bolted on per title;
- 3D rendering and editor workflows grow from the current 2D engine without breaking the existing playable path.

## Strategic Position

Unreal Engine 5 wins on AAA rendering, animation/VFX tooling, world scale, ecosystem, and export breadth. This engine can win in a different lane: fast browser delivery, multi-tenant live operations, server authority, deterministic replay, and business-ready game systems.

The language split is the strategy:

| Layer | Runtime | Responsibility | Rule |
| --- | --- | --- | --- |
| Trust and live runtime | Kotlin, `services/game/game-service` | auth, access policy, title catalog, session lifecycle, persistence, economy, WebSocket gateway, authoritative commits | Never move trust or tenant isolation into client/editor code. |
| Deterministic core | Rust, `libraries/game/client-engine/rust-core` | math, fixed-step timing, prediction/reconciliation primitives, replay hashes, future physics/WASM | Rust becomes the shared simulation kernel, not a separate product. |
| Gameplay orchestration | Go, `libraries/game/logic-engine` | designer-safe rules, triggers, actions, abilities, state trees, plan generation | Go emits inspectable plans; Kotlin validates and commits them. |
| Browser runtime/editor | TypeScript, `apps/game-app`, `libraries/game/client-engine` | editor UI, Canvas2D/3D renderer host, asset browser, graph editor, replay/profiler UI | TypeScript hosts the experience and consumes generated contracts. |
| Contracts/assets | `libraries/contracts/game`, `libraries/game/asset-pipeline` | shared schemas, title manifests, assets, import validation, catalog metadata | Generate contracts; do not hand-sync Kotlin/TS/Go/Rust shapes. |

## Non-Negotiable Architecture Guardrails

1. Keep `apps/**` out of `services/**`. The Game app calls APIs and generated clients; it must not import service implementation.
2. Keep the Kotlin game service authoritative for user/session/economy mutations.
3. Keep Go pure and deterministic. The Go logic engine should not write databases, call remote services, or bypass Kotlin policy.
4. Keep Rust deterministic and embeddable. Browser WASM and server/native execution must converge on the same replay hashes.
5. Keep Canvas2D working until the renderer abstraction has a verified 3D backend.
6. Do not build bespoke 3D physics. Adopt Rapier or another proven Rust-compatible physics engine behind the Rust core.
7. Every phase exits with source, test, runtime/browser, database, or replay proof explicitly named. Source review alone is not live proof.

## Dependency Spine

The upgrade order is fixed by dependency, not by visual ambition:

```text
toolchains
  -> generated contracts
  -> golden replay harness
  -> live browser session proof
  -> entity/component schema
  -> Rust WASM core
  -> streaming/binary netcode
  -> editor skeleton
  -> asset import/catalog loop
  -> 3D renderer path
  -> higher gameplay systems
  -> promotion out of sandbox
```

Skipping the early spine creates expensive rework. A 3D renderer before contracts/replays/editor proof would look better in screenshots and still not be a stronger engine.

## Phase 0 - Stabilize The Current Engine

Objective: prove the engine is real end to end before expanding it.

Deliverables:

1. Standardize the Go toolchain in local/dev/CI and make `libraries/game/logic-engine` tests run through package scripts.
2. Add a source-owned contract generation lane for inputs, snapshots, titles, logic plans, assets, and replay records across Kotlin, TypeScript, Go, and Rust.
3. Create one canonical sample title with deterministic input logs and expected output hashes.
4. Wire the browser client to a live Kotlin session in `apps/game-app` with a real title, not only package-local demos.
5. Prove the current WebSocket path end to end, then switch `EngineGameView` from polling to the transport seam.
6. Record a replay artifact that includes Kotlin session output, Rust deterministic hashes, and Go logic plans.

Exit gate:

- Go tests and vet run locally or in CI.
- Rust check/test still pass.
- Game app starts with a sample title.
- Browser proof shows session create, input, step/stream, HUD event, and terminal outcome.
- Replay proof can be re-run and hash-compared.

## Phase 1 - Build The Shared Engine Spine

Objective: make the engine extensible before adding 3D/editor complexity.

Deliverables:

1. Define a component/entity schema covering transform, renderable, collider, rigid body, input, ability set, tags, owner, lifetime, and network interest.
2. Add binary snapshot/delta encoding behind the session transport seam.
3. Extend the Rust core for transforms, Vec3/quaternions, deterministic hash outputs, and WASM packaging.
4. Add a Rapier spike behind a narrow physics interface. Start with 2D parity, then add 3D transforms.
5. Implement prediction/reconciliation diagnostics: accepted input sequence, rollback applied, correction magnitude, and mismatch reason.
6. Add interest management hooks before increasing entity counts or world size.

Exit gate:

- One sample title runs through the component schema.
- Native Rust and WASM produce matching deterministic hashes for the same input log.
- Kotlin accepts and commits state transitions through generated contracts.
- Binary deltas are measured against JSON payloads.
- Prediction/reconciliation diagnostics are visible in app-local debug UI.

## Phase 2 - Make The Editor The Product

Objective: compete where UE5 actually wins day to day: iteration speed and authoring workflow.

Deliverables:

1. Add a Game Editor route/surface in `apps/game-app` with scene hierarchy, inspector, asset browser, play-in-editor, and replay timeline.
2. Add visual editing for entities/components against the generated schema.
3. Add a Go-backed visual logic editor for rules, triggers, abilities, state trees, and score/outcome directives.
4. Add static validation for designer-authored logic: no unbounded loops, deterministic-only calls, explicit budgets, no unauthorized economy writes.
5. Add asset import validation and catalog registration for GLB, sprites, collision metadata, materials, and title manifests.
6. Add play-in-editor mode that runs against a Kotlin authoritative session rather than a local-only mock.

Exit gate:

- A designer can create/edit a scene, attach logic, press Play, and save/reload it.
- Invalid logic is blocked before publishing.
- Asset imports produce catalog entries and render in the editor.
- Replay timeline can scrub a saved run and show Go/Kotlin/Rust outputs.

## Phase 3 - Add 3D Rendering Competitively, Not Prematurely

Objective: raise visual capability while preserving deterministic server authority.

Deliverables:

1. Introduce a renderer interface that keeps Canvas2D and adds a Three.js/WebGL2 backend.
2. Load GLB scenes from the game asset catalog with transforms, cameras, lights, materials, and collision metadata.
3. Add PBR materials, shadows, post-processing, debug draw layers, and render budgets.
4. Add instancing and LOD metadata before large-scene authoring.
5. Add world chunk/streaming metadata for browser-scale worlds.
6. Evaluate WebGPU only after the WebGL2/Three path is shippable and profiled.

Exit gate:

- The same authoritative session can render through Canvas2D and the 3D backend where applicable.
- A cataloged GLB scene loads from the real asset path.
- A browser screenshot and canvas-pixel check prove the 3D scene is nonblank, framed, and interactive.
- Frame budget and entity budget are recorded in the profiler UI.

## Phase 4 - Add Competitive Game Systems

Objective: provide reusable systems so new games do not rebuild core gameplay infrastructure.

Deliverables:

1. Ability/effect/tag/resource-cost system built on Go plans and Kotlin validation.
2. AI state trees and simple navigation hooks.
3. VFX primitives and particle authoring, with deterministic server events driving client effects.
4. Audio event graph tied to gameplay tags.
5. Save/load, title versioning, migration checks, and compatibility warnings.
6. Economy-to-session integration: loadouts/items affect gameplay through explicit generated contracts.
7. Profiler dashboards for frame, tick, memory, entity count, network bytes, rollback, and replay mismatch.

Exit gate:

- One complete sample game uses abilities, state logic, assets, economy/loadout, and save/load.
- The profiler can identify frame, network, and tick bottlenecks.
- Versioned title changes can migrate or reject old sessions safely.

## Phase 5 - Promote And Productize

Objective: move from experimental engine surface to supported game product.

Deliverables:

1. Add `apps/game-app` README and promotion criteria.
2. Raise route readiness and module-catalog maturity only after live/browser/database proof exists.
3. Add focused frontend tests for editor flows and smoke tests for live play.
4. Add CI gates for Go, Rust, contract generation, replay hashes, and game app type/build checks.
5. Add production runbooks: title publishing, asset rollback, session recovery, replay collection, and incident debugging.

Exit gate:

- Game app is no longer sandbox-only by claim or configuration.
- Default/profile build behavior matches module-catalog status.
- CI blocks drift in generated contracts, Go logic plans, Rust replay hashes, and editor/browser smoke coverage.

## First Ten Implementation PRs

1. `game-logic-engine` toolchain lane: install/standardize Go, run `go:test`/`go:vet`, and add CI ownership.
2. Contract generation spike: one source schema for `StepRequest`, `StepResponse`, `WorldState`, `LogicPlan`, and replay records.
3. Golden replay fixture: sample title, input log, expected Kotlin output, Rust hash, and Go plan output.
4. Browser live proof: mount sample title, run against Kotlin session, collect screenshot/runtime proof.
5. WebSocket transport switch: consume existing `SessionTransport` in `EngineGameView` after runtime proof.
6. Entity/component schema: add generated component definitions and migrate the sample title.
7. Rust WASM adapter: load deterministic core in the browser and compare hashes against native.
8. Binary delta spike: encode/decode snapshots and measure payload savings.
9. Editor skeleton: scene tree, inspector, asset picker, play button, replay timeline.
10. Go visual logic graph skeleton: rules/triggers/actions editor with static validation and compiled plan preview.

## Feature Checklist Fanout

The execution work is split into Game-owned feature checklists under `.agents/knowledge-base/Scrolls/apps/Gamescrolls/checklists/`:

| Feature lane | Checklist |
| --- | --- |
| Foundation, contracts, replay | `GAME_ENGINE_FOUNDATION_CONTRACTS_REPLAY_CHECKLIST_2026-08-02.md` |
| Live session and transport | `GAME_ENGINE_LIVE_SESSION_TRANSPORT_CHECKLIST_2026-08-02.md` |
| Entity schema, Rust core, physics | `GAME_ENGINE_ENTITY_RUST_PHYSICS_CHECKLIST_2026-08-02.md` |
| Editor and authoring | `GAME_ENGINE_EDITOR_AUTHORING_CHECKLIST_2026-08-02.md` |
| Assets, titles, catalog | `GAME_ENGINE_ASSETS_TITLES_CATALOG_CHECKLIST_2026-08-02.md` |
| 3D rendering | `GAME_ENGINE_3D_RENDERING_CHECKLIST_2026-08-02.md` |
| Gameplay systems | `GAME_ENGINE_GAMEPLAY_SYSTEMS_CHECKLIST_2026-08-02.md` |
| Economy and LiveOps | `GAME_ENGINE_ECONOMY_LIVEOPS_CHECKLIST_2026-08-02.md` |
| Profiling, QA, promotion | `GAME_ENGINE_PROFILING_QA_PROMOTION_CHECKLIST_2026-08-02.md` |
| App-final master | `GAME.final.md` |
| Final acceptance | `GAME_FINAL_CHECKLIST_2026-08-02.md` |

## Workstream Backlog

### Kotlin service

- Durable session store with restart and multi-replica proof.
- WebSocket streaming beyond request/response, if auto-tick observation needs server push.
- Contract-generated DTOs or schema validation at API boundaries.
- Economy/loadout hooks into session startup and gameplay effects.
- Replay collection and operational debugging endpoints.

### Rust core

- WASM bundling and TypeScript adapter.
- Deterministic transform math and replay hash API.
- Rapier integration behind an engine-owned physics interface.
- Snapshot interpolation/prediction APIs shared by browser and replay tooling.
- Native/server validation path if Kotlin needs to invoke Rust for replay verification.

### Go logic engine

- Toolchain and CI verification.
- Ability/effect/tag/resource schema.
- State tree model and evaluator.
- Logic compiler output that Kotlin can validate and store.
- Static validator for deterministic/runtime-safe designer programs.

### TypeScript client/editor

- Live engine surface on WebSocket transport.
- Editor panels and play-in-editor.
- Visual logic graph and plan preview.
- Asset browser and import validation UI.
- Profiler/replay/mismatch overlays.

### Contracts/assets

- Generated schemas across Kotlin, TypeScript, Go, and Rust.
- Asset manifest validation and catalog registration.
- Title versioning, migrations, and compatibility checks.
- Import metadata for render, collision, LOD, chunks, materials, and tags.

## Proof Standard

Each completed row must name its proof lane:

- Source proof: file references and diffs.
- Test proof: package-local tests, type checks, Rust tests, Go tests, Kotlin tests.
- Runtime proof: local service process/container and exact URL/API used.
- Browser proof: authenticated route, screenshot/canvas checks, user input path.
- Database proof: real Postgres readback or migration execution.
- Replay proof: input log, output log, deterministic hashes, mismatch diagnostics.

Do not mark a phase complete from source inspection alone when the claim is runtime, browser, database, or replay behavior.

## Risks And Mitigations

| Risk | Mitigation |
| --- | --- |
| Building a flashy 3D demo before the engine spine exists | Gate 3D work behind contracts, replay, live browser proof, and editor skeleton. |
| Splitting logic authority across Kotlin/Go/Rust | Kotlin validates and commits; Go plans; Rust simulates deterministic primitives. |
| Hand-syncing contracts across four languages | Add generated schemas before broad feature work. |
| Hand-rolling 3D physics | Adopt Rapier or another proven physics engine behind a narrow interface. |
| Breaking existing Canvas2D titles | Keep Canvas2D as the compatibility backend until 3D parity is proven. |
| Shipping editor-only mock behavior | Play-in-editor must use Kotlin authoritative sessions before promotion. |
| Claiming multiplayer quality without netcode proof | Require WebSocket, binary delta, prediction/reconciliation, interest management, and replay mismatch evidence. |

## Strategy Success Criteria

The upgrade strategy is working when the repo can demonstrate this sequence end to end:

1. Create a title in the Game app.
2. Import an asset into the catalog.
3. Place entities/components in the editor.
4. Author Go-backed rules/abilities/state logic.
5. Press Play against a Kotlin authoritative session.
6. Render in browser through the engine client.
7. Replay the session with matching Rust/Go/Kotlin proof.
8. Inspect frame, tick, network, entity, and replay budgets.
9. Publish/version the title without manual data edits.

That is the competitive engine lane. Everything else should be prioritized only if it strengthens that loop.
