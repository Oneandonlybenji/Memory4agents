# Game Engine Profiling, QA, And Promotion Checklist

Status: active
Created: 2026-08-02
Feature lane: profiler dashboards, QA gates, CI checks, runtime proof, and promotion out of sandbox
Source strategy: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`
Companion final checklist: `GAME_FINAL_CHECKLIST_2026-08-02.md`

## Scope

This checklist owns quality and promotion gates that turn engine features into a supportable product: profiler dashboards, CI gates, browser smokes, route readiness, module-catalog maturity, and production runbooks.

## Checklist

### P0 - Profiler Data Model

- [ ] Define profiler event shapes for frame time, tick time, memory, entity count, network bytes, rollback, prediction correction, and replay mismatch.
- [ ] Add privacy-safe telemetry boundaries and retention expectations.
- [ ] Add local debug overlay for current session profiler data.
- [ ] Add replay report output for profiler-relevant metrics.
- [ ] Add failure thresholds for sample title frame/tick/network budgets.

### P1 - QA Gates

- [ ] Add CI ownership for Go tests/vet.
- [ ] Add CI ownership for Rust check/test and WASM parity once WASM exists.
- [ ] Add generated contract drift checks.
- [ ] Add replay hash checks.
- [ ] Add game app type/build checks.
- [ ] Add browser smoke for live play against a real backend.
- [ ] Add editor smoke for create/edit/play/save/reload once editor exists.

### P1 - Runtime Proof Discipline

- [ ] Record exact checkout and container bind mount before trusting runtime behavior.
- [ ] Prove `/backend/game` authenticated liveness through the owning backend.
- [ ] Prove `/game` route in an authenticated browser, not only source/build.
- [ ] Prove asset download through authenticated runtime.
- [ ] Prove database readback for titles, sessions, assets, and economy paths.

### P2 - Promotion

- [ ] Add `apps/game-app/README.md` with commands, profiles, runtime caveats, and proof expectations.
- [ ] Raise route readiness only after browser/runtime/database proof exists.
- [ ] Move module-catalog status from sandbox/experimental only after default/profile build behavior matches the claim.
- [ ] Remove sandbox-only exclusions only when final checklist gates are satisfied.
- [ ] Refresh final indexes/checklists from a writable checkout after promotion.

## Exit Gate

- [ ] Profiler exposes frame, tick, network, entity, rollback, and replay mismatch data.
- [ ] CI blocks Go/Rust/contract/replay drift.
- [ ] Browser and database proof exist for live play, assets, and economy.
- [ ] Module catalog, route readiness, README, and build-profile behavior agree.
