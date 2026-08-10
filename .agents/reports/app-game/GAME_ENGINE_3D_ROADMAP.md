# Roadmap: From a 2D server-authoritative engine toward a 3D, editor-first, Unity/UE5-class engine

## Context

The repo today has a **real but narrowly-scoped 2D engine**: a deterministic, server-authoritative
2D rigid-body simulator in Kotlin (`services/game/game-service`, ~8.3k LOC) and a dependency-free
**Canvas2D** rendering client that interpolates server state (`libraries/game/client-engine`, ~4k LOC).
It is competent (Box2D-lite: spatial-hash broadphase, box/circle/capsule collision, joints/springs,
impulse resolution) but it is **2D-only, has no visual editor, no GPU rendering, and ~12k LOC total
vs. tens of millions in UE5.**

The user wants to move toward Unity/UE5-class capability. Decisions confirmed up front:

- **Target = pivot to 3D** (WebGPU/WebGL2 rendering, 3D physics, GLTF scenes) — most of the current
  Canvas2D *rendering* is replaced; the *sim architecture* is evolved, not thrown away.
- **#1 priority = a visual editor** (scene composer, inspector, asset browser, play-in-editor).
- **Keep server-authoritative**: the Kotlin backend owns the simulation; the client renders +
  interpolates + (new) predicts. This is unlike UE5's local sim — closer to a competitive-multiplayer
  / Roblox authority model.
- **Deliverable = the complete map**: full gap + phased roadmap so funding can be decided per phase.

**Honest framing this plan commits to:** Full UE5 *parity* is hundreds of engineer-years and is not a
realistic target — UE5's editor, renderer, and toolchain are each larger than this whole repo. The
achievable and worthwhile target is **"engine-class for the game types this product needs"**: a 3D,
networked, editor-driven engine on par with **Godot-3D / PlayCanvas / early-multiplayer-Unity**, not
feature-parity with shipping-AAA UE5. Each phase below is sized so you can stop at any "good enough"
line.

---

## What's reusable vs. net-new (grounded in the codebase)

**Reusable as-is (do NOT rebuild):**
- Session lifecycle, tick advancement, striped per-session locking, input reconciliation
  (`GameSessionService.kt` — `baseTick`/`inputSequence`, 120-tick replay window), tick worker
  (`GameSessionTickWorker.kt`, 20 Hz). Physics-shape-agnostic.
- RNG (`DeterministicRng`), entity attributes, command runtime, lifecycle spawn/despawn, rules engine
  triggers (`GameRulesEngine.kt`) — all dimension-agnostic except a few `Vec2` region fields.
- Persistence interface (`GameSessionStore`) — generic over session blob shape.
- **Asset pipeline already emits 3D GLB** (`libraries/game/asset-pipeline`, Blender→glTF→R2 + catalog
  `GameAssetService`). `GameAssetType.SCENE` is wired. Reusable unchanged.
- **Three.js 0.184 + R3F 9.6 already approved + adopted** (`design_system/three-system/`, POC
  `apps/app-shell-app/platform/public-ui/src/HomePageThreeScene.tsx`).
- Client-engine's renderer-agnostic layers: `WorldRenderer` (interpolation/reconciliation),
  `Camera`, `EventBinder`, `ParticleSystem`, animation graph (`animation/`), audio — all decoupled
  from Canvas2D via the `bodyViewFactory` option and `RenderContext`.

**Net-new or heavy rewrite:**
- 3D physics core (Vec2→Vec3, quaternions, inertia tensor, 3D broadphase, 3D narrowphase).
- GPU 3D renderer (replaces `core/renderer.ts` Canvas2D; new `BodyView` impls).
- The visual editor app (does not exist).
- Contract codegen (today hand-written TS mirror — `apps/app-shell-next/contracts/game/src/index.ts`).
- Streaming/binary netcode (today REST JSON polling — won't carry a 3D world).
- All "engine breadth" systems: navmesh/AI, prefabs, scripting, terrain, PBR/lighting, GPU VFX.

---

## Cross-cutting foundations (must land early — they gate everything)

These are not a phase you finish; they are infrastructure that, if skipped, makes every later phase
2–3× more expensive.

1. **Contract codegen (kill the hand-written mirror).** Generate `@wa-aas/game-contracts` TS types
   from the Kotlin models (Micronaut/Kotlin → JSON Schema/OpenAPI → TS, or shared protobuf). Without
   this, the Vec2→Vec3 migration alone is a manual two-sided audit, and every later model change
   re-introduces drift. **Do this before the 3D data-model change.**
2. **Streaming transport.** Replace REST-poll `POST /sessions/{id}/step` with a WebSocket/WebTransport
   channel carrying **delta-compressed binary snapshots**. A 3D world of thousands of bodies over JSON
   polling is a non-starter. The reconciliation hooks already exist; the wire format is what's missing.
3. **Client-side prediction + reconciliation.** Server-authoritative + 3D + acceptable feel *requires*
   the client to predict locally and reconcile against authoritative snapshots. This means a **shared
   physics core** (see Phase 2) so client and server agree. Budget this as a first-class subsystem, not
   a tweak.
4. **Determinism & golden-replay test harness.** The engine's value is determinism; every physics
   change needs golden-tick regression tests (the pattern exists in `GameEngineGeneratorTest.kt`).

---

## Phased roadmap

Effort tiers below are order-of-magnitude for funding decisions, assuming competent engineers:
**S ≈ weeks, M ≈ 1–2 quarters, L ≈ 2–4 quarters, XL ≈ multiple engineer-years.**

### Phase 0 — Stand up the surfaces & foundations (M)
*Goal: make the engine buildable, networked, and editor-hostable before adding 3D.*
- Promote the 3D stack into a real library: new `libraries/game/render-3d` (or `@wa-aas/three-ui`)
  per the `three-system` catalog rules.
- Un-exclude and properly register `apps/game` (today `HARD_EXCLUDED_WORKSPACE_DIRS`, experimental in
  `module-catalog.yml`) via the `create-subapp` flow; create a sibling **`game-editor`** subapp shell
  (`apps/subapps/game/game-editor`) — boundaries allow `apps → libraries`, backend only via REST.
- Land **contract codegen** and **streaming transport** foundations (cross-cutting #1, #2).
- *Exit:* `game` and `game-editor` subapps build and load in the shell; a session streams to the client
  over the new transport; TS contracts are generated, not hand-written.

### Phase 1 — 3D rendering client (L)
*Goal: the existing server world renders in 3D. The first visible "it's an engine now" milestone.*
- Introduce a `Renderer` abstraction over the current Canvas2D one; implement a Three.js/WebGL2
  `Renderer3D` + GLB-loading `BodyView` (`ThreeBodyView`) plugged via the existing `bodyViewFactory`.
- Reuse `WorldRenderer` interpolation, `Camera` (extend to 3D orbit/fly), `EventBinder`, particles.
- Load GLB from the asset catalog (`GameAssetType.SCENE`) — pipeline already produces these.
- Keep the 2D path working behind the abstraction during migration.
- *Exit:* a server-driven session renders as interpolated 3D meshes at display rate; GLB assets show up.

### Phase 2 — 3D server simulation + shared core (L→XL)
*Goal: real 3D gameplay under server authority, with a client mirror for prediction.*
- Backend `GameEngineModels.kt` / `GameEngineGenerator.kt` (the `Physics` object): `Vec2→Vec3`,
  scalar orientation→quaternion, scalar inertia→inertia tensor, scalar torque→`Vec3`; 3D broadphase
  (octree / 3D spatial hash), 3D narrowphase (SAT + GJK/EPA for sphere/box/capsule/cylinder/convex),
  3D constraints (+ hinge later). The mechanical Vec2→Vec3 part is ~weeks; correct, stable 3D
  collision + tuning is the long pole.
- Extract a **shared deterministic physics core** so the client can predict and reconcile (cross-cutting
  #3) — either a TS port kept in lockstep via golden replays, or a single core compiled to both (e.g.
  Kotlin/JS or Wasm). This decision is itself a spike.
- Update rules-engine 3D regions (`GameRulesModels.kt` `Vec2→Vec3`).
- *Exit:* a 3D scene simulates server-side, streams, and the client predicts/reconciles with no visible
  rubber-banding under normal latency; golden-replay determinism tests pass.

### Phase 3 — The visual editor (L) — *the headline priority*
*Goal: author 3D scenes visually and play them in-editor against the live backend.*
- Built in `game-editor` on the Phase 1 renderer + R3F panels:
  - **Scene composer**: drag/drop GLB from the asset catalog, transform gizmos (translate/rotate/scale),
    hierarchy/outliner, multi-select, snapping.
  - **Inspector**: edit body/collider/material/attributes/constraints → these map to `GameDefinition` /
    `BodyBlueprint` contract fields.
  - **Asset browser**: backed by `GameAssetService` catalog + R2.
  - **Play-in-editor**: serialize the scene to a `GameDefinition`, `POST /backend/game/sessions`,
    stream + step it live, then stop and restore the edit state.
  - **Save/load**: scenes persisted as versioned `GameDefinition` documents.
- *Exit:* a non-engineer can compose a 3D scene, press Play, see it simulate on the backend, and save it.

### Phase 4 — Engine breadth (XL)
*Goal: the systems that make it a general engine rather than a physics demo.*
- Animation: promote the client `animation/` graph to skeletal 3D (glTF skins), state machines, blend
  trees, IK; server-side animation events.
- AI: navmesh generation + pathfinding; steering; behavior trees feeding `GameCommand`s.
- Authoring: prefabs/instancing, scene composition/nesting, undo/redo, multi-scene.
- Scripting: a visual/scripted rules layer extending `GameRulesEngine` (event→condition→action) so
  designers express gameplay without Kotlin; sandbox + determinism guarantees.
- More physics: hinge/motor/6-DOF joints, triggers/sensors, continuous collision (CCD), ragdolls.
- Terrain/heightfields, lighting/probes authoring in the editor.
- *Exit:* multiple distinct game genres ship end-to-end through the editor.

### Phase 5 — Rendering fidelity & scale (XL)
*Goal: it looks and performs like a modern engine.*
- PBR materials, real-time lighting + shadow maps, image-based lighting, post-processing stack
  (the `three-system` catalog already lists postprocessing/shader tooling).
- GPU particles/VFX, decals, LOD, frustum/occlusion culling, instanced rendering.
- Scale: thousands of authoritative bodies via spatial partitioning + interest management
  (area-of-interest streaming so clients only receive nearby state); binary delta netcode tuning.
- Profiling/diagnostics tooling in-editor.
- *Exit:* a populated 3D scene runs at 60 fps client-side with many networked entities.

### Phase 6 — Platform & polish (L, ongoing)
- Asset import (FBX/USD/OBJ → GLB), collaboration/multi-user editing, project packaging/export,
  documentation, samples/templates, an asset marketplace hook.

---

## Honest caveats (what stays out of reach / what the architecture costs)

- **No UE5 parity.** Nanite, Lumen, MetaHuman, Chaos destruction, world-partition streaming at AAA
  scale, console export — out of scope. Target is Godot-3D/PlayCanvas-class, networked.
- **Server-authoritative tax.** Anything inherently client-physics (cloth, soft-body, destruction,
  high-count GPU-driven gameplay particles) fights the authority model. Either approximate them as
  client-only cosmetic effects (no gameplay impact) or accept latency. This is the direct cost of the
  "keep server-authoritative" choice — Phase 2's shared-core/prediction work is what makes it bearable.
- **Bandwidth is the real ceiling.** 3D authoritative state for many entities is a netcode problem
  before it's a rendering problem; interest management (Phase 5) is mandatory, not optional.
- **Sequencing reality:** "editor first" is the *priority*, but an editor needs a 3D renderer (Phase 1)
  and a 3D data model (start of Phase 2) to edit against — hence Phase 3, not Phase 1. Phase 0–1 are the
  unavoidable runway to the editor.

---

## Verification (per phase)

- **Phase 0:** `bun run check:repo-structure` + `app-shell-structure` guards pass; both subapps load in
  the shell; a session round-trips over the new transport (manual + integration test).
- **Phase 1:** visual diff / screenshot of a known session rendered in 3D; `apps/game` build green;
  `client-engine` tests still pass behind the renderer abstraction.
- **Phase 2:** golden-replay determinism suite (extend `GameEngineGeneratorTest.kt`); client/server
  prediction-divergence assertions under simulated latency; `bun run check-types` across regenerated
  contracts.
- **Phase 3:** end-to-end editor test — compose → Play → step → save → reload reproduces the scene.
- **Phases 4–5:** per-system unit/golden tests + in-editor profiler budgets (frame time, entity count,
  bandwidth/tick).
- Run the smallest relevant checks per change (`lint`, `check-types`, package-local `test`), widening to
  `qa` when contracts/boundaries/routing change, per repo conventions.

---

## First concrete step if approved

Phase 0, item 1+2 in parallel: (a) spike contract codegen from the Kotlin game models, and (b) scaffold
the `game-editor` subapp + promote the 3D render stack into `libraries/game/render-3d`. These are the
two foundations everything else sits on, and both are independently verifiable in days, not quarters.
