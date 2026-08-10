# Game Engine Foundation, Contracts, And Replay Checklist

Status: active
Created: 2026-08-02
Feature lane: toolchains, generated contracts, canonical sample title, and golden replay proof
Source strategy: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`
Companion final checklist: `GAME_FINAL_CHECKLIST_2026-08-02.md`

## Scope

This checklist owns the foundation required before larger rendering/editor work: Go toolchain verification, generated contracts across Kotlin/TypeScript/Go/Rust, and deterministic replay artifacts. It is the first dependency lane for the game-engine upgrade.

## Checklist

### P0 - Toolchains And Ownership

- [ ] Confirm `libraries/game/logic-engine` has a supported Go toolchain in local dev and CI.
- [ ] Run `bun run go:test` from `libraries/game/logic-engine` and record pass/fail output.
- [ ] Run `bun run go:vet` from `libraries/game/logic-engine` and record pass/fail output.
- [ ] Confirm `libraries/game/client-engine/rust-core` still passes `bun run rust:check`.
- [ ] Confirm `libraries/game/client-engine/rust-core` still passes `bun run rust:test`.
- [ ] Record any missing formatter/toolchain blocker explicitly instead of silently skipping it.

### P0 - Contract Generation

- [ ] Select the source-owned schema location for game contracts without violating `launch/boundaries.yml`.
- [ ] Generate or validate shared shapes for `StepRequest`, `StepResponse`, `WorldState`, `BodyState`, input frames, title manifests, asset references, logic plans, and replay records.
- [ ] Replace hand-sync-only paths with generated outputs or add a documented interim drift guard.
- [ ] Add a drift check that fails when Kotlin, TypeScript, Go, and Rust contract shapes diverge.
- [ ] Record generated-file ownership in the relevant README or index.

### P0 - Canonical Sample Title

- [ ] Define one canonical sample title with `GameDefinition`, `GameRules`, title metadata, and a resolving asset manifest.
- [ ] Store the sample title as code, seed data, or migration-backed data; do not rely on manual DB entry.
- [ ] Add one deterministic input log for the sample title.
- [ ] Add expected authoritative output for the input log.
- [ ] Confirm the sample title can be loaded through the title catalog path used by `apps/game-app`.

### P0 - Golden Replay Harness

- [ ] Build a replay runner that consumes the sample title and deterministic input log.
- [ ] Record Kotlin authoritative session output.
- [ ] Record Rust deterministic hash output.
- [ ] Record Go logic plan output.
- [ ] Fail the replay check on mismatched tick, entity state, accepted input sequence, outcome, or hash.
- [ ] Store replay artifacts under an owned evidence/artifact path with secrets excluded.

## Exit Gate

- [ ] Go tests and vet are verified or blocked with exact missing-toolchain evidence.
- [ ] Rust checks remain green.
- [ ] Generated contract or drift-guard lane exists.
- [ ] One sample title can be replayed deterministically.
- [ ] Replay proof names Kotlin, Rust, Go, and TypeScript boundaries separately.
