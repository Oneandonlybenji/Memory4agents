# Game Engine Gameplay Systems Checklist

Status: active
Created: 2026-08-02
Feature lane: abilities, effects, tags, resources, AI state trees, VFX/audio events, and save/load
Source strategy: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`
Companion final checklist: `GAME_FINAL_CHECKLIST_2026-08-02.md`

## Scope

This checklist owns reusable gameplay systems that make the engine competitive beyond one demo title. These systems should build on Go plans, Kotlin validation, Rust deterministic primitives, and generated contracts.

## Checklist

### P1 - Ability/Effect/Tag System

- [ ] Define ability, effect, tag, resource-cost, cooldown, duration, and target-selection schemas.
- [ ] Implement Go plan generation for abilities/effects without direct persistence or remote calls.
- [ ] Implement Kotlin validation/commit for ability/effect plans.
- [ ] Add contract tests for invalid tags, invalid resources, cooldown conflicts, and unauthorized effects.
- [ ] Add replay tests proving ability outcomes are deterministic.

### P1 - AI State Trees

- [ ] Define state tree schema for game phase logic and simple AI behavior.
- [ ] Add Go evaluator for state transitions and task outputs.
- [ ] Add deterministic validation for guards, timers, and event-triggered transitions.
- [ ] Add editor graph representation for state trees.
- [ ] Add replay proof for one AI/state-tree-driven sample encounter.

### P2 - VFX And Audio Events

- [ ] Define gameplay event tags for VFX and audio triggers.
- [ ] Keep VFX/audio client-side while authoritative causes come from Kotlin/Go events.
- [ ] Add particle/VFX authoring primitives tied to catalog assets.
- [ ] Add audio event graph or mapping tied to gameplay tags.
- [ ] Add browser proof that events trigger without breaking deterministic replay.

### P2 - Save/Load And Versioning

- [ ] Define save-state boundaries: session state, title version, player inventory/loadout, and replay references.
- [ ] Add title migration/compatibility checks before loading old saves/sessions.
- [ ] Add save/load tests for deterministic state restoration.
- [ ] Prove restart survival once durable session storage exists.
- [ ] Surface compatibility warnings in the Game app.

## Exit Gate

- [ ] One sample title uses abilities/effects/tags through Go plans and Kotlin validation.
- [ ] One state-tree-driven behavior is authored, run, and replayed.
- [ ] VFX/audio are driven by authoritative events, not local-only guesses.
- [ ] Save/load and title version checks prevent silent corrupt state.
