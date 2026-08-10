# Game Completion Checklist Master Index

Status: active master burn-down
Owner lane: Game app + game service + game libraries
Updated: 2026-08-02
Canonical app: `apps/game-app`
Current final checklist: `GAME_FINAL_CHECKLIST_2026-08-02.md`
Source strategy: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`

This is the Game completion checklist entry point. Use the dated final checklist for acceptance gates, and burn down the feature-specific engine checklists before promoting Game out of sandbox/experimental status.

## 2026-08-02 Upgrade Fanout

- [x] Create feature checklist: `GAME_ENGINE_FOUNDATION_CONTRACTS_REPLAY_CHECKLIST_2026-08-02.md`
- [x] Create feature checklist: `GAME_ENGINE_LIVE_SESSION_TRANSPORT_CHECKLIST_2026-08-02.md`
- [x] Create feature checklist: `GAME_ENGINE_ENTITY_RUST_PHYSICS_CHECKLIST_2026-08-02.md`
- [x] Create feature checklist: `GAME_ENGINE_EDITOR_AUTHORING_CHECKLIST_2026-08-02.md`
- [x] Create feature checklist: `GAME_ENGINE_ASSETS_TITLES_CATALOG_CHECKLIST_2026-08-02.md`
- [x] Create feature checklist: `GAME_ENGINE_3D_RENDERING_CHECKLIST_2026-08-02.md`
- [x] Create feature checklist: `GAME_ENGINE_GAMEPLAY_SYSTEMS_CHECKLIST_2026-08-02.md`
- [x] Create feature checklist: `GAME_ENGINE_ECONOMY_LIVEOPS_CHECKLIST_2026-08-02.md`
- [x] Create feature checklist: `GAME_ENGINE_PROFILING_QA_PROMOTION_CHECKLIST_2026-08-02.md`
- [x] Create final acceptance checklist: `GAME_FINAL_CHECKLIST_2026-08-02.md`

## Final Burn-Down

- [ ] Complete the foundation/contracts/replay checklist.
- [ ] Complete the live session and transport checklist.
- [ ] Complete the entity/Rust/physics checklist.
- [ ] Complete the editor and authoring checklist.
- [ ] Complete the assets/titles/catalog checklist.
- [ ] Complete the 3D rendering checklist for any 3D-ready claim.
- [ ] Complete the gameplay systems checklist for any engine-complete claim.
- [ ] Complete the economy and LiveOps checklist before real users.
- [ ] Complete the profiling/QA/promotion checklist.
- [ ] Complete `GAME_FINAL_CHECKLIST_2026-08-02.md` and attach the final proof packet.

## Promotion Guard

- [ ] Do not promote `apps/game-app` out of sandbox-only status until the final proof packet exists.
- [ ] Do not claim full UE5 parity; the accepted target is browser-native, server-authoritative, editor-assisted live-service competitiveness.
- [ ] Do not treat source review as browser, runtime, database, or replay proof.
