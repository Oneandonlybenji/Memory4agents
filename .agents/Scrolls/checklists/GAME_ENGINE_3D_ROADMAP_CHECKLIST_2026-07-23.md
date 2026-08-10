---
status: active
source-report: .agents/reports/app-game/GAME_ENGINE_3D_ROADMAP.md
source-basename: GAME_ENGINE_3D_ROADMAP.md
category: app-game
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/GAME_ENGINE_3D_ROADMAP_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# GAME_ENGINE_3D_ROADMAP — execution checklist

Source report: `GAME_ENGINE_3D_ROADMAP.md` (`.agents/reports/app-game/GAME_ENGINE_3D_ROADMAP.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Roadmap: From a 2D server-authoritative engine toward a 3D, editor-first, Unity/UE5-class engine — sections: Context; What's reusable vs. net-new (grounded in the codebase); Cross-cutting foundations (must land early — they gate everything); Phased roadmap; Honest caveats (what stays out of reach / what the architecture costs); Verification (per phase); First concrete step if approved.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.
- **2026-08-02 triage supplement:** `.agents/reports/app-game/GAME_ENGINE_UE5_COMPETITIVENESS_SUPPLEMENT_2026-08-02.md` records the current Kotlin/Go/Rust split and narrows the competitive target to a server-authoritative, browser-native, editor-assisted live-service engine rather than full UE5 parity.
- **2026-08-02 execution strategy:** `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md` turns the supplement into a phase-gated upgrade plan with owners, dependency order, proof gates, and first implementation PRs.
- **2026-08-02 checklist fanout:** `.agents/knowledge-base/Scrolls/apps/Gamescrolls/checklists/GAME.final.md` is the app-final entry point; `.agents/knowledge-base/Scrolls/apps/Gamescrolls/checklists/GAME_FINAL_CHECKLIST_2026-08-02.md` rolls up the per-feature engine upgrade checklists.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/app-game/GAME_ENGINE_3D_ROADMAP.md` and confirm which findings are still true in the current repo
  - 2026-08-02: Still true: no full UE5 parity target; editor-first 3D path remains the useful direction; contract codegen, streaming transport, prediction/reconciliation, and golden replays still gate credible engine work. Updated context now includes a Rust deterministic core and Go high-level logic engine.
- [x] Decide scope: execute / partially execute / retire the report (record the decision here)
  - 2026-08-02 decision: partially execute. Keep the roadmap active, but pursue the narrower competitive wedge from `GAME_ENGINE_UE5_COMPETITIVENESS_SUPPLEMENT_2026-08-02.md`: Kotlin authority, Rust deterministic/WASM kernel, Go designer-safe logic orchestration, and TypeScript editor/browser host.
- [x] Adopt this checklist for the 2026-08-02 engine-upgrade strategy pass.
- [x] Create a durable strategy artifact from the UE5 competitiveness supplement: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`.
- [x] Cross-link the strategy from the relevant game discovery surface: `.agents/reports/app-game/RESEARCH_INDEX.md`, `.agents/reports/app-game/GAME_ENGINE_UE5_COMPETITIVENESS_SUPPLEMENT_2026-08-02.md`, and `.agents/Scrolls/checklists/GAME_ENGINE_3D_ROADMAP_CHECKLIST_2026-07-23.md`.
- [x] Run the smallest relevant strategy/document verification and record gaps.
  - 2026-08-02: `bun run strategy:verify` passed in report-only mode and found the current strategy population, including this new strategy. `bun run strategy:verify:write` failed with `EROFS` while writing `.agents/Scrolls/indexes/STRATEGY_DOC_INDEX.md`; `findmnt -T` shows `.agents` is mounted as read-only 9p. Targeted `rg` confirmed the generated strategy index does not list `game-engine-upgrade-strategy-2026-08-02.md`, so rerun the write verifier from a writable checkout.
- [x] Create per-feature upgrade checklists and a Game final checklist from the execution strategy.
  - 2026-08-02: Added Game-owned feature checklists under `.agents/knowledge-base/Scrolls/apps/Gamescrolls/checklists/`: `GAME_ENGINE_FOUNDATION_CONTRACTS_REPLAY_CHECKLIST_2026-08-02.md`, `GAME_ENGINE_LIVE_SESSION_TRANSPORT_CHECKLIST_2026-08-02.md`, `GAME_ENGINE_ENTITY_RUST_PHYSICS_CHECKLIST_2026-08-02.md`, `GAME_ENGINE_EDITOR_AUTHORING_CHECKLIST_2026-08-02.md`, `GAME_ENGINE_ASSETS_TITLES_CATALOG_CHECKLIST_2026-08-02.md`, `GAME_ENGINE_3D_RENDERING_CHECKLIST_2026-08-02.md`, `GAME_ENGINE_GAMEPLAY_SYSTEMS_CHECKLIST_2026-08-02.md`, `GAME_ENGINE_ECONOMY_LIVEOPS_CHECKLIST_2026-08-02.md`, `GAME_ENGINE_PROFILING_QA_PROMOTION_CHECKLIST_2026-08-02.md`, `GAME_FINAL_CHECKLIST_2026-08-02.md`, and app-final entry point `GAME.final.md`.

### Phase 2 — Context

- [ ] Assess & close: **Target = pivot to 3D** (WebGPU/WebGL2 rendering, 3D physics, GLTF scenes) — most of the current
- [ ] Assess & close: **#1 priority = a visual editor** (scene composer, inspector, asset browser, play-in-editor).
- [ ] Assess & close: **Keep server-authoritative**: the Kotlin backend owns the simulation; the client renders +
- [ ] Assess & close: **Deliverable = the complete map**: full gap + phased roadmap so funding can be decided per phase.

### Phase 3 — What's reusable vs. net-new (grounded in the codebase)

- [ ] Assess & close: Session lifecycle, tick advancement, striped per-session locking, input reconciliation
- [ ] Assess & close: RNG (`DeterministicRng`), entity attributes, command runtime, lifecycle spawn/despawn, rules engine
- [ ] Assess & close: Persistence interface (`GameSessionStore`) — generic over session blob shape.
- [ ] Assess & close: **Asset pipeline already emits 3D GLB** (`libraries/game/asset-pipeline`, Blender→glTF→R2 + catalog
- [ ] Assess & close: **Three.js 0.184 + R3F 9.6 already approved + adopted** (`design_system/three-system/`, POC
- [ ] Assess & close: Client-engine's renderer-agnostic layers: `WorldRenderer` (interpolation/reconciliation),
- [ ] Assess & close: 3D physics core (Vec2→Vec3, quaternions, inertia tensor, 3D broadphase, 3D narrowphase).
- [ ] Assess & close: GPU 3D renderer (replaces `core/renderer.ts` Canvas2D; new `BodyView` impls).

### Phase 4 — Cross-cutting foundations (must land early — they gate everything)

- [ ] Assess & close: **Contract codegen (kill the hand-written mirror).** Generate `@wa-aas/game-contracts` TS types
- [ ] Assess & close: **Streaming transport.** Replace REST-poll `POST /sessions/{id}/step` with a WebSocket/WebTransport
- [ ] Assess & close: **Client-side prediction + reconciliation.** Server-authoritative + 3D + acceptable feel *requires*
- [ ] Assess & close: **Determinism & golden-replay test harness.** The engine's value is determinism; every physics

### Phase 5 — Phased roadmap

- [ ] Assess & close: Promote the 3D stack into a real library: new `libraries/game/render-3d` (or `@wa-aas/three-ui`)
- [ ] Assess & close: Un-exclude and properly register `apps/game` (today `HARD_EXCLUDED_WORKSPACE_DIRS`, experimental in
- [ ] Assess & close: Land **contract codegen** and **streaming transport** foundations (cross-cutting #1, #2).
- [ ] Assess & close: *Exit:* `game` and `game-editor` subapps build and load in the shell; a session streams to the client
- [ ] Assess & close: Introduce a `Renderer` abstraction over the current Canvas2D one; implement a Three.js/WebGL2
- [ ] Assess & close: Reuse `WorldRenderer` interpolation, `Camera` (extend to 3D orbit/fly), `EventBinder`, particles.
- [ ] Assess & close: Load GLB from the asset catalog (`GameAssetType.SCENE`) — pipeline already produces these.
- [ ] Assess & close: Keep the 2D path working behind the abstraction during migration.

### Phase 6 — Honest caveats (what stays out of reach / what the architecture costs)

- [ ] Assess & close: **No UE5 parity.** Nanite, Lumen, MetaHuman, Chaos destruction, world-partition streaming at AAA
- [ ] Assess & close: **Server-authoritative tax.** Anything inherently client-physics (cloth, soft-body, destruction,
- [ ] Assess & close: **Bandwidth is the real ceiling.** 3D authoritative state for many entities is a netcode problem
- [ ] Assess & close: **Sequencing reality:** "editor first" is the *priority*, but an editor needs a 3D renderer (Phase 1)

### Phase 7 — Verification (per phase)

- [ ] Assess & close: **Phase 0:** `bun run check:repo-structure` + `app-shell-structure` guards pass; both subapps load in
- [ ] Assess & close: **Phase 1:** visual diff / screenshot of a known session rendered in 3D; `apps/game` build green;
- [ ] Assess & close: **Phase 2:** golden-replay determinism suite (extend `GameEngineGeneratorTest.kt`); client/server
- [ ] Assess & close: **Phase 3:** end-to-end editor test — compose → Play → step → save → reload reproduces the scene.
- [ ] Assess & close: **Phases 4–5:** per-system unit/golden tests + in-editor profiler budgets (frame time, entity count,
- [ ] Assess & close: Run the smallest relevant checks per change (`lint`, `check-types`, package-local `test`), widening to

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-game/GAME_ENGINE_3D_ROADMAP.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: apps/, design_system/, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
