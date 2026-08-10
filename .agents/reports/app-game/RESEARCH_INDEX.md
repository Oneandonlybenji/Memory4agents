# Game — Research Index

> **What this is.** A jump table for all *research, reports, roadmaps, gap
> analyses, ADRs, and checklists* produced for the WA-AAS game engine + game
> app. For the **code/architecture** jump table (where each subsystem lives in
> source), read [`libraries/game/INDEX.md`](../../../libraries/game/INDEX.md)
> instead — this index is about the thinking, not the code.
>
> **Status flags.** 🟢 complete/verified · 🟡 partial/manual · 🔴 gap/blocked.
> Dates are last-touched, newest-relevant first.

## The game stack in one line

A **server-authoritative** Kotlin simulation (`services/game/game-service`) owns
world state; a dependency-free **Canvas2D** client (`@wa-aas/game-client-engine`)
interpolates and renders it; a **Rust** core is starting to own deterministic
math/timing/prediction; a **Go** logic engine is starting to own high-level
rules/orchestration; shared **TypeScript contracts** (`@wa-aas/game-contracts`,
mirrored in Kotlin) remain the contract spine; a Next.js **studio app**
(`apps/game-app`) authors and replays games; a **Blender CLI**
(`@wa-aas/game-asset-pipeline`) produces art. Backend 🟢 · client 🟢 (not yet
mounted) · Rust 🟡 (native only) · Go 🟡 (toolchain missing locally) · app 🟡
(build-excluded) · pipeline 🟡 (publisher pending).

---

## 1. Strategy, roadmaps & gap analyses

| Doc | What it covers | Date |
| --- | --- | --- |
| [`game-engine-upgrade-strategy-2026-08-02.md`](../../knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md) | Durable execution strategy for upgrading the Kotlin/Go/Rust/TypeScript game engine into the focused competitive lane from the UE5 supplement. Defines phase order, owners, proof gates, and first implementation PRs. | 2026-08-02 |
| [`GAME_ENGINE_UE5_COMPETITIVENESS_SUPPLEMENT_2026-08-02.md`](GAME_ENGINE_UE5_COMPETITIVENESS_SUPPLEMENT_2026-08-02.md) | Supplemental assessment after adding Rust deterministic-core direction and Go high-level logic orchestration. Reframes competitiveness away from full UE5 parity and toward a server-authoritative, browser-native, editor-assisted live-service engine. | 2026-08-02 |
| [`GAME_ENGINE_3D_ROADMAP.md`](GAME_ENGINE_3D_ROADMAP.md) | Phased roadmap from the 2D server-authoritative engine toward a 3D, editor-first, Unity/UE5-class engine (WebGPU/WebGL2 rendering + visual editor). Charts achievable "engine-class" stages; explicit that full UE5 parity is not the goal. | 2026-06-15 |
| [`GAME_ENGINE_FEATURE_GAP_VS_UNREAL_UNITY.md`](GAME_ENGINE_FEATURE_GAP_VS_UNREAL_UNITY.md) | Comparative gap analysis of the WA-AAS 2D Canvas engine vs. Unreal 5 / Unity across 9 categories (architecture, rendering, physics, animation, input, audio, VFX, networking, tooling), each rated ✅/🟡/❌/⬛. | 2026-06-20 |
| [`CONTROLLER_GAME_LINK_REPORT.md`](CONTROLLER_GAME_LINK_REPORT.md) | Findings + strategy to connect the app-shell controller UI to the game service backend — both exist but there's no typed API client or network wiring yet. The integration-gap report. | 2026-06-15 |

## 2. Architecture Decision Records (ADRs)

| ADR | Decision | Date |
| --- | --- | --- |
| [`adr-2026-06-15-blender-game-asset-pipeline.md`](from-moved-docs/libraries/game/asset-pipeline/docs/adr-2026-06-15-blender-game-asset-pipeline.md) | Adopt **Blender 4.2.x LTS (headless/CLI)** as the build-time asset tool — produces GLB + sprite sheets, version-pinned, with the offline **producer** decoupled from the R2-upload + catalog-registration **publisher**. | 2026-06-15 |

## 3. Execution checklists (live record of what's built)

The authoritative record of implementation progress lives in the Scrolls
checklist lanes. Search before adding a new plan:
`rg -ni "game" .agents/Scrolls/checklists .agents/apps/*scrolls/checklists`

| Checklist | Scope | Status | Last audited |
| --- | --- | --- | --- |
| [`game-spawn-launch-checklist.md`](../../Scrolls/checklists/game-spawn-launch-checklist.md) | Launch readiness — store presence (Steam, Epic, Play, App Store, Nintendo, PlayStation), ratings (IARC/ESRB), compliance (COPPA, FTC dark patterns, EU/DSA), accessibility, post-launch ops. Carries the open root-build decision. | 🟡 Active — blocked by build exclusion | 2026-06-11 |
| [`game-gameplay-state-commands-rng-checklist.md`](../../Scrolls/checklists/game-gameplay-state-commands-rng-checklist.md) | Gameplay layer — entity attributes (health/ammo), intent/command input (move/jump/fire), seeded deterministic RNG, timers/cooldowns. | 🟡 Landed — Kotlin verification blocked | 2026-06-15 |
| [`game-live-multiplayer-content-persistence-checklist.md`](../../Scrolls/checklists/game-live-multiplayer-content-persistence-checklist.md) | Tier-3 live runtime — autonomous server tick loop, multiplayer ownership/reconciliation, prefabs/levels, save/checkpoint persistence, leaderboards. | 🟢 Local verify passed · 🟡 Docker smoke untested | 2026-06-15 |
| [`game-runtime-entity-lifecycle-checklist.md`](../../Scrolls/archive/checklists/game-runtime-entity-lifecycle-checklist.md) *(archived)* | Mutable body membership — spawn/despawn, identity allocation, force validation, rule-state cleanup. | 🟢 Complete | 2026-06-15 |
| [`game-simulation-depth-scale-checklist.md`](../../Scrolls/archive/checklists/game-simulation-depth-scale-checklist.md) *(archived)* | Tier-4 physics — dynamic-vs-dynamic collision, non-AABB shapes (circle/capsule), rotation/angular dynamics, friction/damping, joints/springs, broadphase scaling. | 🟢 Complete | 2026-06-15 |
| [`Shellscrolls/checklists/game.md`](../../knowledge-base/Scrolls/apps/Shellscrolls/checklists/game.md) | Design-system tokenization for the game app (color/surface/spacing/radius/shadow/type/motion/z/opacity). | 🟢 Tokenization complete · 🟡 visual-parity pending build | recent |

## 4. Reference docs & source indexes

| Doc | Use |
| --- | --- |
| [`libraries/game/INDEX.md`](../../../libraries/game/INDEX.md) | **Master code jump table** — all five layers, per-file roles, test coverage, integration gaps. Start here for "where does X live". |
| [`services/game/game-service/README.md`](../../../services/game/game-service/README.md) | Backend architecture — engine generator, server-authoritative physics, endpoints, authoring model. |
| [`libraries/game/client-engine/README.md`](../../../libraries/game/client-engine/README.md) | Canvas2D client runtime — renderer, animation, particles, tilemaps, HUD, audio, asset manager, backend binding. |
| [`libraries/game/logic-engine/README.md`](../../../libraries/game/logic-engine/README.md) | Go high-level orchestration runtime — programs, rules, triggers, actions, and deterministic plans for game logic. |
| [`libraries/game/asset-pipeline/README.md`](../../../libraries/game/asset-pipeline/README.md) | Blender pipeline — version pinning, Cycles CPU rendering, producer/publisher separation, build commands. |
| `design_system/game/README.md` *(surface removed from the repo)* | Design-system game surface status + where the Figma mockups live (`design_system/game/Game - *`, `game-interactive/`). |
| [`.agents/knowledge-base/KOTLIN_SOURCE_INDEX.md`](../../knowledge-base/KOTLIN_SOURCE_INDEX.md) | Indexes the `game/game-service` Kotlin subsystem (~34 files, 20+ `Game*` classes). Grep for `game`. |
| [`.agents/knowledge-base/SERVICE_DB_STRATEGY.md`](../../knowledge-base/SERVICE_DB_STRATEGY.md) | `db/` folder convention; notes `game` SQL lives in the chat-gateway migrations, not a service-local `db/`. |

**DB schema** (Flyway, in `services/chat/chat-gateway/src/main/resources/db/migration/game/`): `V152` economy tables · `V153` economy RLS · `V154` session persistence · `V155` session RLS · `V156` asset catalog · `V157` asset RLS · `V162` SYSTEM_ORG + global-asset manifest function. All `organization_id`-scoped (multi-tenant).

---

## Open work (top of mind)

1. 🔴 **Wire the client engine into `apps/game-app`** — thin React `useEffect` mount forwarding `StepResponse`s; verify the asset-auth seam end-to-end. *(CONTROLLER_GAME_LINK_REPORT)*
2. 🔴 **Resolve the root build exclusion** — decide if `game-app` joins root `all`; if yes, prove `game#build` and remove the hard exclusion in `apps/app-shell-app/platform-ops/scripts/dev/build-workspace.mjs`. *(launch checklist)*
3. 🟡 **Asset pipeline publisher** — wire producer → R2 upload + catalog registration in CI. *(asset-pipeline ADR/README)*
4. 🟡 **Live Docker smoke** for the multiplayer/persistence tier (local verify passed, container path untested).

> **Note.** The `.agents/reports/` tree is gitignored (local/regenerable). This
> index is a discovery aid for the game research lane; the authoritative
> implementation record is the Scrolls checklists in §3.
