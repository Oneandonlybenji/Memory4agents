# Game Engine Entity, Rust Core, And Physics Checklist

Status: active
Created: 2026-08-02
Feature lane: component/entity schema, Rust WASM/native determinism, physics abstraction, and interest management
Source strategy: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`
Companion final checklist: `GAME_FINAL_CHECKLIST_2026-08-02.md`

## Scope

This checklist owns the shared engine spine that future 3D rendering and editor features depend on: component/entity shape, Rust deterministic core promotion, physics abstraction, replay hashes, and interest management.

## Checklist

### P0 - Component/Entity Schema

- [ ] Define component shapes for transform, renderable, collider, rigid body, input, ability set, tags, owner, lifetime, and network interest.
- [ ] Decide schema ownership and generation path across `libraries/contracts/game`, Kotlin models, Go plans, and Rust types.
- [ ] Migrate the canonical sample title to the component/entity schema.
- [ ] Add validation for missing required components and invalid component combinations.
- [ ] Add snapshot serialization and diff coverage for component state.

### P1 - Rust Core Promotion

- [ ] Add Vec3, quaternion, transform, AABB/ray, and deterministic hash APIs to the Rust core.
- [ ] Add WASM packaging for the Rust core.
- [ ] Add a TypeScript adapter that loads the WASM core without changing the public `createGameClient(canvas)` host API prematurely.
- [ ] Prove native Rust and browser WASM produce matching hashes for the canonical input log.
- [ ] Document when Kotlin should invoke Rust directly versus validate Rust-generated replay artifacts offline.

### P1 - Physics Interface

- [ ] Define an engine-owned physics interface before selecting implementation details.
- [ ] Spike Rapier or another proven Rust-compatible physics engine behind the interface.
- [ ] Start with 2D parity against current movement/collision expectations.
- [ ] Add 3D transforms only after 2D parity and replay hashes are stable.
- [ ] Add deterministic-mode documentation and proof requirements for the chosen physics engine.

### P2 - Interest Management

- [ ] Define per-player interest rules for entity snapshots.
- [ ] Add server-side filtering hooks without weakening authoritative state.
- [ ] Measure payload savings against full snapshots.
- [ ] Add replay coverage that confirms hidden entities do not alter deterministic simulation.
- [ ] Add browser debug UI for visible/interested entity counts.

## Exit Gate

- [ ] One sample title runs through the component/entity schema.
- [ ] Rust native and WASM hashes match for the same input log.
- [ ] Physics implementation is behind a narrow interface and covered by replay tests.
- [ ] Interest management is measured and does not change authoritative outcomes.
