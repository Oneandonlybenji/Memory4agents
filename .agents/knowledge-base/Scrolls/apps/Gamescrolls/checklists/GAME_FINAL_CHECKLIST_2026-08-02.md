# Game Final Checklist

Status: active
Created: 2026-08-02
Scope: final acceptance rollup for the WA-AAS game engine and game app upgrade
Source strategy: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`
Source report: `.agents/reports/app-game/GAME_ENGINE_UE5_COMPETITIVENESS_SUPPLEMENT_2026-08-02.md`
Companion roadmap checklist: `.agents/Scrolls/checklists/GAME_ENGINE_3D_ROADMAP_CHECKLIST_2026-07-23.md`

## Feature Checklist Rollup

| Feature lane | Checklist | Required before final |
| --- | --- | --- |
| Foundation, contracts, replay | `GAME_ENGINE_FOUNDATION_CONTRACTS_REPLAY_CHECKLIST_2026-08-02.md` | Yes |
| Live session and transport | `GAME_ENGINE_LIVE_SESSION_TRANSPORT_CHECKLIST_2026-08-02.md` | Yes |
| Entity schema, Rust core, physics | `GAME_ENGINE_ENTITY_RUST_PHYSICS_CHECKLIST_2026-08-02.md` | Yes |
| Editor and authoring | `GAME_ENGINE_EDITOR_AUTHORING_CHECKLIST_2026-08-02.md` | Yes |
| Assets, titles, catalog | `GAME_ENGINE_ASSETS_TITLES_CATALOG_CHECKLIST_2026-08-02.md` | Yes |
| 3D rendering | `GAME_ENGINE_3D_RENDERING_CHECKLIST_2026-08-02.md` | Yes for 3D promotion; no for 2D-only launch |
| Gameplay systems | `GAME_ENGINE_GAMEPLAY_SYSTEMS_CHECKLIST_2026-08-02.md` | Yes for engine-complete claim |
| Economy and LiveOps | `GAME_ENGINE_ECONOMY_LIVEOPS_CHECKLIST_2026-08-02.md` | Yes before real users |
| Profiling, QA, promotion | `GAME_ENGINE_PROFILING_QA_PROMOTION_CHECKLIST_2026-08-02.md` | Yes |

## Final Acceptance Checklist

### Product Loop

- [ ] A user can open `/game` in an authenticated browser session.
- [ ] The app can list and load at least one real title from the title catalog.
- [ ] The user can play a title through a Kotlin authoritative session.
- [ ] Input, HUD, score/outcome, terminal state, and error states are visible.
- [ ] The same run can be replayed from saved input/output artifacts.

### Engine Loop

- [ ] Generated contracts or drift guards cover Kotlin, TypeScript, Go, and Rust game shapes.
- [ ] Rust deterministic native and WASM paths match on replay hashes.
- [ ] Go logic plans are generated, validated, and committed only through Kotlin authority.
- [ ] Entity/component schema backs the sample title and editor.
- [ ] Prediction/reconciliation diagnostics expose accepted input, rollback, and correction state.

### Editor Loop

- [ ] A designer can create or edit a title scene in the Game Editor.
- [ ] A designer can attach visual Go-backed logic and see compile/validation results.
- [ ] Play-in-editor runs against a Kotlin authoritative session.
- [ ] Save/reload reproduces the same scene and logic.
- [ ] Replay timeline can inspect Kotlin output, Go plan output, and Rust hashes.

### Content Loop

- [ ] Asset pipeline output can be validated and registered in the game catalog.
- [ ] A sprite/tilemap asset renders through the current runtime.
- [ ] A GLB scene renders through the 3D runtime before any 3D-ready claim.
- [ ] Asset failures surface in editor/UI and can be rolled back or deprecated.
- [ ] Title versioning and compatibility checks prevent silent stale-session corruption.

### Economy And LiveOps

- [ ] Real Postgres proof covers wallet, inventory, auction, loadout, and guild paths.
- [ ] Loadout/item state can affect gameplay through explicit generated contracts.
- [ ] Economy errors and conflicts are visible and do not return generic failure UI.
- [ ] Title publishing, rollback, asset rollback, replay collection, and incident runbooks exist.
- [ ] Audit/metrics cover sessions, title publishes, asset failures, economy operations, and replay mismatches.

### Accessibility And UX

- [ ] Game controls do not trap focus outside explicit play/editor modes.
- [ ] Keyboard-only users can navigate editor and UI controls.
- [ ] Buttons and controls use design-system primitives where available.
- [ ] Focus-visible, forced-colors, reduced-motion, and responsive states are verified for editor and play surfaces.
- [ ] Text and controls do not overlap at mobile and desktop viewports.

### Runtime And Promotion

- [ ] `apps/game-app/README.md` documents commands, profiles, runtime constraints, and proof expectations.
- [ ] Route readiness is raised only after authenticated browser proof exists.
- [ ] Module-catalog status matches actual build/profile inclusion.
- [ ] Sandbox-only exclusions are removed only after final proof gates pass.
- [ ] Generated strategy/checklist/report indexes are refreshed from a writable checkout.

## Final Proof Packet

- [ ] Source proof: changed files, owners, and boundary checks recorded.
- [ ] Test proof: Kotlin, TypeScript, Go, Rust, contract, replay, and browser smoke checks recorded.
- [ ] Runtime proof: exact service/container/process and route evidence recorded.
- [ ] Browser proof: authenticated screenshots/traces for play, editor, asset, and economy paths recorded.
- [ ] Database proof: title, asset, session, and economy readback recorded from real Postgres.
- [ ] Replay proof: input log, output log, Rust hash, Go plan, Kotlin authoritative result, and mismatch diagnostics recorded.

## Final Decision Gate

- [ ] Decide launch level: 2D-live, editor-preview, 3D-preview, or engine-complete.
- [ ] Record known non-goals: no full UE5 parity, no Nanite/Lumen clone, no custom 3D physics engine.
- [ ] Confirm real-money economy is still out of scope or rescope before launch.
- [ ] Confirm all feature checklist blockers have been closed or explicitly accepted.
- [ ] Mark the Game app promoted only after the final proof packet exists.
