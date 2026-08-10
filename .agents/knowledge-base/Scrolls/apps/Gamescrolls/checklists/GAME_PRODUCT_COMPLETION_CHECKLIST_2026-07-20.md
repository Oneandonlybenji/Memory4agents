# Game — Product Completion Checklist

> **Created:** 2026-07-20 · **Scope:** `apps/game-app`, `services/game/game-service`, `libraries/game/client-engine`
> **Target:** full product for real users — playable surface + economy UI + production hardening, promoted out of `experimental`.
> **Reconcile with (don't duplicate):** [`GAME_DS_GAP_CLOSURE_2026-07-11.md`](GAME_DS_GAP_CLOSURE_2026-07-11.md) — its 4 open items are folded in as Phase 6.
> **Context:** [App Group Capability Comparison Index](../../../indexes/APP_GROUP_CAPABILITY_COMPARISON_INDEX_2026-07-20.md)
> **2026-08-02 upgrade fanout:** the UE5-competitiveness upgrade is now split into feature lanes under this same directory. Start with [`GAME.final.md`](GAME.final.md), then use [`GAME_FINAL_CHECKLIST_2026-08-02.md`](GAME_FINAL_CHECKLIST_2026-08-02.md) for final acceptance.

## Assumption to confirm or correct

The economy is modelled as **in-game play money** — `balance_cents`, escrow, bids and buyouts move a virtual currency between players inside one organization. Nothing in the schema or service touches a payment processor, and there is no KYC/PCI surface.

**If real money is ever intended, stop and rescope.** That pulls in payment rails, refunds, chargebacks, KYC and compliance review, and roughly triples this plan. Everything below assumes play money.

## Where it actually stands

The unusual shape of this app: the backend is substantially complete and the frontend consumes almost none of it.

| Layer | Built | Consumed |
| --- | --- | --- |
| `services/game/game-service` | 43 Kotlin files · 4 controllers · 7 test suites · 15 tables | ~15% |
| `libraries/game/client-engine` | 5,933 LOC · 12 modules · 8 test files | one entry point |
| `apps/game-app` | 1,918 LOC · 1 route · 1 test file | — |

Backend tiers that are done: engine generator, deterministic physics, live sessions with lifecycle, gameplay rules, the 9-table economy, the 3-table asset catalog, and the titles catalog. Platform wiring is also done — `apps.yml` registers Game with `requiredPermissions: [app.game.access, game:read]`, `featureFlag: game.enabled`, `policyOwner: GameAccessPolicy`, `tenantScope: organization-workspace`.

**Two findings that set the sequence:**

1. **There is no *live* play loop — but the input channel is not unused.** This was mis-stated in the first draft of this checklist and is corrected here:
   - The shipped `/game` surface **does** drive the simulation with real input. `App.tsx` samples held keys for `ticks` frames, converts them to `InputFrame[]` with `commands: [{ type: "MOVE", bodyId, direction }]` (`App.tsx:43-61`), posts them to `/engine/simulate`, and replays the returned trajectory through `requestAnimationFrame`. That is **record-then-replay**: server-authoritative and genuinely input-driven, but you watch the outcome after the fact rather than playing in real time.
   - `EngineGameView.tsx` is the real-time path — it opens a live session and steps it at 20fps. Two problems: it posts `{ ticks: 1 }` with no `commands`/`forces` (so nothing responds to input), and more importantly **it is imported by nothing**. `rg EngineGameView` matches only its own declaration. It is 171 lines of dead code.

   So the gap is not "input was never wired" — it is that the live-session surface is unmounted and inputless, while the mounted surface is a replay viewer. Making the game *playable in real time* means promoting the live path, not inventing an input channel.
2. **Five money/membership mutations are parent-scoped only.** Reads in `GameEconomyRepository` are consistently `WHERE ... organization_id = ?`. But these five carry no org predicate of their own and rely on the service having loaded the parent org-scoped first:
   - `GameEconomyRepository.kt:564` — `UPDATE game_auctions SET current_bid_cents = ?, current_bidder_user_id = ? WHERE id = ?`
   - `GameEconomyRepository.kt:575` — `UPDATE game_auctions SET status = ? WHERE id = ?`
   - `GameEconomyRepository.kt:505` — `UPDATE game_guild_members SET role = ? WHERE guild_id = ? AND member_user_id = ?`
   - `GameEconomyRepository.kt:516` — `DELETE FROM game_guild_members WHERE guild_id = ? AND member_user_id = ?`
   - `GameEconomyRepository.kt:422` — `SELECT ... FROM game_loadout_slots WHERE loadout_id = ?`

   That pattern is only safe while every caller pre-loads org-scoped. Because RLS on these tables is **forward/dormant** (`V153`) and the app connects as table owner, there is no second line of defence if a future caller skips the pre-load. This is a hardening item, not a demonstrated live leak — verify before building more surface on top.

## Phase 1 — De-risk what is already reachable (P0) — ✅ complete 2026-07-20

The economy API is mounted and authenticated today, with or without a UI. Done before building anything on top of it.

- [x] Audit every `GameEconomyService` caller of the five statements above; confirm each resolves its parent org-scoped first. Record the call paths. — ✅ **No live cross-tenant leak.** All 13 call sites pre-load an org-scoped parent inside the same transaction before mutating: loadouts via `findLoadoutById(orgId, …)` (`GameEconomyService.kt:194`, `:225`, `:243`), guilds via `findGuildById(orgId, …)` (`:328`, `:357`), auctions via `findAuctionById(orgId, …)` (`:420`, `:462`, `:502`, `:541`). The exposure was defence-in-depth only, exactly as scoped.
- [x] Add an explicit `organization_id = ?` predicate to all five as defence-in-depth, so correctness does not depend on caller discipline. — ✅ Widened to **six** methods, since `findGuildMember` had the same unscoped shape and is the read that gates guild permission checks. `listLoadoutSlots`, `findGuildMember`, `updateGuildMemberRole`, `deleteGuildMember`, `updateAuctionBid`, `updateAuctionStatus` now all take `organizationId` as their first parameter and carry the predicate in SQL. Both `GameEconomyTx` implementors updated (`JdbcGameEconomyTx`, `InMemoryGameEconomyTx`) — the fake now enforces the same scoping, so a regression is actually detectable rather than passing silently.
- [x] Add a cross-tenant negative test per money path (bid, buyout, settle, cancel, guild role change) asserting org B cannot mutate org A's row — against the in-memory fake at minimum. — ✅ Six tests added to `GameEconomyServiceTest.kt` in two layers: three service-level tests proving the caller discipline returns `404` rather than touching org A's row, and three repository-level tests that bypass the service entirely and prove the **predicate itself** is inert under a mismatched org — then assert the same call with the correct org does apply, so the guard is proven scoped rather than trivially dead.
- [x] Decide and record whether game tables should join the RLS activation lane or stay app-scoped; link the decision to the existing RLS posture rather than inventing a new one. — ✅ **Decision: join the existing lane, add nothing game-specific.** The game tables already ship forward RLS in the standard repo shape (`V153` economy, `V157` assets, `V271` titles), each policy using `wa_aas_security.is_platform_admin() / current_organization_id() / current_workspace_id()`. They are dormant for the same repo-wide reason every other domain's are — the app connects as table owner, so policies are inert. Activation belongs to [`cto-move-14-dr-rls-productionization-checklist.md`](../../../../Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md) (23 open / 8 done), which owns the GUC-propagation and non-owner-role cutover for all domains. Game needs no separate mechanism; it inherits the cutover. Until then the app-layer predicates hardened above are the only live isolation — which is precisely why they were worth adding.

**Verification status:** review-only. There is no local Gradle for app-shell/chat-gateway, so these changes compile and run in CI. Every API shape used in the new tests was verified by reading the models (`CreateGuildRequest`, `CreateLoadoutRequest`, `AssignLoadoutSlotRequest`, `BuyoutAuctionRequest`, `PlaceBidRequest`) and the nesting convention cross-checked against the existing guild tests — one nesting bug (`guild.guild.id` → `guild.guild.guild.id`) was caught and fixed this way.

## Phase 2 — Prove the money paths against real Postgres (P0) — ⏸ deferred: needs infra

> **Not skipped, blocked.** This phase needs a real Postgres with the game migrations applied and a way to run the Kotlin suite — neither exists locally (no local Gradle for app-shell/chat-gateway; the sandbox cannot reach host ports). It stays P0 and must land before real users touch the economy: the rollback safety of every money path is currently review-verified only. Phase 4 was taken first because it is code-verifiable here, not because it outranks this.

The README is explicit that escrow/bid/settle rollback is **review-verified only**: the module compiles in CI, no local Postgres runs, and the in-memory fake does not model partial rollback. For real users the atomic-rollback safety of the money operations has never actually executed.

- [ ] Stand up an integration lane that runs `GameEconomyService` against a real Postgres with the `V152`/`V153` migrations applied.
- [ ] Prove partial-rollback: force a failure mid-`inTransaction` on bid and on buyout, assert wallet + inventory + auction all revert together.
- [ ] Prove the race guards under real concurrency — the atomic `WHERE balance_cents >= ?` and `quantity` predicates, plus the `CHECK` backstop mapping to `409` and never `500`.
- [ ] Prove auction settle both ways: with a standing bidder (award) and with none (return escrow).

## Phase 3 — Durable session store (P1) — ⏸ deferred: needs infra + a platform migration

> **Blocked on the same environment as Phase 2**, plus a platform-owned Flyway migration if Postgres is chosen. Batch it with Phase 2 so the ~16-minute cold KSP build is paid once rather than per change.

`InMemoryGameSessionStore` is an access-ordered LRU. Sessions evaporate on gateway restart, and are node-local if chat-gateway ever runs more than one replica — a real user's session would 404 against the wrong instance. `GameSessionStore` is already the seam; the session value is `@Serdeable` and carries the id allocator, so a durable store can restore without reusing a despawned id.

- [ ] Choose the backing store (Redis vs Postgres) and record the trade-off; sessions are hot-path read-modify-write per tick.
- [ ] Write the platform-owned migration if Postgres — game migrations live in chat-gateway's Flyway dir, not in this module.
- [ ] Implement behind `GameSessionStore`; keep the striped-lock serialization semantics.
- [ ] Prove restart survival and multi-replica correctness; assert step determinism still holds across a store round-trip.

## Phase 4 — Make it playable (P1)

The point of the whole engine tier. Scope is "one complete title, played end to end."

- [x] **Decide which surface is authoritative.** — ✅ **Decision: keep both, with distinct jobs.** The live session becomes the real-time play surface (new "Live Play" section); record-then-replay stays as the capture/inspection tool it already is. Retiring the replay path was rejected — it is the only surface that exercises `/engine/simulate` with `inputs`, and it is genuinely useful for deterministic inspection of a run. They now share **one input encoding** (`GameCommand` `MOVE`) rather than diverging.
- [x] Mount the live surface. — ✅ `EngineGameView` is mounted in `App.tsx` as the `game-studio-live` section, with a matching sidebar nav entry (the scrollspy tracks nav sections, so an untracked section would have desynced the sidebar highlight).
- [x] Feed held-direction state into the live step. — ✅ Held keys → `buildMoveCommands` → `StepRequest.commands`, reusing the `MOVE` shape `App.tsx:43-61` already builds. Input is gated behind an explicit **Take control / Release control** toggle: an always-on key listener would swallow arrow-key page scrolling for every visitor, including keyboard-only users who never open Live Play.
- [x] **Pick the latency architecture explicitly.** — ✅ **Batched ticks.** `TICKS_PER_STEP = 3` at `TICK_MS = 50` → one round trip per 150ms instead of per frame, with the server applying commands across every tick of the call and the client engine interpolating between returned worlds. An in-flight guard skips a tick rather than queueing steps the server would serialize anyway. Client-side prediction is deliberately **not** attempted — it is the larger follow-on, and `StepRequest.inputSequence` / `baseTick` exist for it.
- [ ] Author one complete title in `game_titles`: `GameDefinition` + `GameRules` + an asset bundle + a resolving manifest. — ⏸ needs a DB. Land it as a seed script or migration so it is verifiable as code rather than as manual data entry.
- [ ] Seed the catalog — verify `game_titles` is non-empty in a real org. A studio catalog with zero titles ships an empty shell. — ⏸ needs a DB. **This is the likeliest thing to slip**: it is content work, not code, and nothing in CI will fail if it is skipped.
- [ ] Exercise the asset path end to end: bundle → `GET /asset-bundles/{key}/manifest` → client `AssetManager` → rendered sprites/tilemap. — ⏸ needs a DB + a live backend.
- [ ] Surface the HUD, score, and win/lose events from `StepResponse.events` in the real UI, not just the demo mount. — partially standing: `createGameClient` already renders a HUD and maps `WON`/`SCORE_CHANGED` to sounds inside the live view, but the surrounding page shows no score/outcome readout for the live session the way Playback does.
- [x] Handle session lifecycle in the UI: terminal state (`409`), per-owner cap (`429`), and teardown on unmount. — ✅ Already correct and left intact: the step loop stops on a non-`ONGOING` outcome and on any error, and the effect's cleanup disposes the client and clears the timer. The in-flight guard added this pass also prevents piling requests onto a stalled session.

### Phase 4b — Browser-platform capability layer (added 2026-08-01)

Prompted by "how could video games be in the browser" — the engine was already browser-native and
already mounted, but it had **no input layer at all**: `rg` for `Gamepad|requestPointerLock|
requestFullscreen|visibilitychange|ResizeObserver` across `libraries/game/client-engine/src` returned
nothing. The only input in the product was `apps/game-app`'s app-local `useHeldDirectionKeys` hook.

- [x] Keyboard state with held + press/release **edges**, `code`-based (layout-independent), auto-repeat suppressed, blur-clears-held. — ✅ `input/keyboard.ts`.
- [x] Pointer: absolute canvas-CSS position, accumulated relative `movement` (the pointer-lock channel), wheel, buttons, multi-touch + pinch, primary touch mirrored onto the mouse channel. — ✅ `input/pointer.ts`.
- [x] **Pointer lock** request/exit + lock-loss button release. — ✅ `input/input-system.ts`.
- [x] Gamepad: poll-based (the API has no events), edges by diffing consecutive polls, connect/disconnect, analog triggers, **radial** stick deadzone with rescale, dual-rumble. — ✅ `input/gamepad.ts`. Polled on the *fixed step*, not the render frame, so edges don't track refresh rate.
- [x] Named **actions** over all three devices, bindings as data, analog-aware `value`/`axis`/`vector` with unit-circle clamp (the diagonal-speed bug). — ✅ `input/input-map.ts`.
- [x] **Fullscreen** + canvas auto-resize (`ResizeObserver`, `fullscreenchange`, self-re-arming dpr media query). Shipped together: `Renderer.resize()` already existed and nothing was calling it, so fullscreen without it would render wrong. — ✅ `platform/presentation.ts`.
- [x] **Visibility pause**, reason-counted so overlapping pauses don't let the last resume win; stops the loop, releases held input, suspends audio. — ✅ `platform/lifecycle.ts` + new `AudioEngine.suspend()`.
- [x] **Audio unlock** on first user gesture — Web Audio starts suspended and game sounds are fired by world events, not gestures. — ✅ `InputSystem.onFirstGesture`, wired in `GameClient.start()`.
- [x] Device vibration for touch play. — ✅ `platform/haptics.ts`.
- [x] Kill the parallel input model: `useHeldDirectionKeys` now delegates to the engine's `KeyboardState` + `InputMap` instead of keeping its own key map and blur logic. Side effect — gamepad/d-pad/stick now drive **both** app surfaces (capture and live) for free. — ✅
- [x] Close the pause/network gap: the engine pauses rendering and audio but knows nothing about the host's `/step` polling, so `EngineGameView` subscribes to `onPause`/`onResume` and stops the timer with it. — ✅ Previously a hidden tab stopped drawing and kept issuing a round trip every 150ms.
- [ ] **WebGPU/WebGL2 render backend.** Deliberately not attempted. Not a capability addition: `Renderer`/`RenderContext` and every draw path (sprites, meshes, tilemap, particles, UI) assume an immediate-mode Canvas2D context, so this is a backend seam plus a reimplementation of each. Canvas2D is adequate for the current 2D server-authoritative titles; revisit when a title needs the fill rate.
- [x] **Adopt `InputSystem` itself on the live surface.** — ✅ `EngineGameView` now creates the client with `inputEnabled: false` and a new `GameClient.setInputEnabled()` toggle driven by a `takingControl` prop, so the Take-control gate lives in the engine's attach lifecycle instead of a parallel app listener. `App.tsx` passes `takingControl={isLiveDriving}` and no longer wires `getLiveKeys`. The step loop reads `client.input.actions.vector()` — analog-aware and unit-clamped, so a stick sends proportional movement and diagonals are no longer ~41% faster. `useHeldDirectionKeys` survives **only** for the record-then-replay capture path, which samples at its own cadence and has no canvas to attach to.
- [ ] Prove the layer in a live browser — gamepad, fullscreen, pointer lock, and tab-hide pause are all runtime-only behaviours. Belongs with the Phase 7 smoke; blocked by the same sandbox-only/`profile:all` constraint. Pointer lock, touch and the audio-unlock gesture hook remain shipped-but-unexercised: Live Play is keyboard/pad only.

### Phase 4c — Lag compensation (added 2026-08-01)

The 150ms round trip (`TICKS_PER_STEP=3` × 50ms) was the biggest felt-quality gap. **The server half already existed** and was simply never called: `GameSessionService.replayLateInput` does full rollback-and-replay over `frameHistory`/`inputHistory` with deterministic ordering, `validateInputSequence` guards reuse, and `AuthoritativeSnapshot.acceptedInputSequence` / `lastInputSequenceByPlayer` are the ack channel. The client sent neither field.

- [x] `InputSequencer` (`netcode/input-sequencer.ts`) — monotonic `inputSequence` + windowed `baseTick`, pure and injectable-free. — ✅
- [x] Send `baseTick` in the *normal* path, not only when input already looks late. — ✅ **This was the subtle one.** Sessions default to `autoTick: true`, so the tick worker has advanced past whatever tick we last received; gating on "does it look late from here" would have disabled compensation in exactly the common case. Sending it is safe regardless — the server only takes the replay path on `baseTick < world.tick`.
- [x] Clamp `baseTick` to the replay window with a safety margin. — ✅ `RECONCILIATION_WINDOW_TICKS = 120` (6s), and the server enforces it with a bare `require` → **500**, not a graceful 409. The margin exists because the server compares against *its* current tick, which is ahead of the last one the client saw. A tab paused >6s and resumed is the realistic trigger.
- [x] Recover from a 409 stale-sequence instead of killing the session. — ✅ `fetchBackendData` flattens every non-2xx into a bare `Error`, so the step loop now calls `fetchBackendApi` directly to read `response.status` (CSRF still applied — it lives in `fetchBackendApi`, not the wrapper). A stale conflict parses the server's "last accepted was N" and resyncs; anything else still stops. Previously *any* error permanently ended the session.
- [x] Consume `acceptedInputSequence` from the response snapshot. — ✅ `acceptedSequenceOf()`, tolerant of the optional/absent `snapshot`.
- [x] `MovePredictor` (`netcode/move-predictor.ts`) — opt-in horizontal input-lag hiding. — ✅ **Horizontal-only by design**: this demo is a body falling onto a floor, so predicting vertical motion would rubber-band on every landing. Bounded offset, exponential decay back into authority, no physics port — it publishes through the new `WorldRenderer.setRenderOffset`, so authoritative state, `bodyPosition`, and the event stream all still report server truth. Off unless `predictMovement` is passed.
- [ ] Turn `predictMovement` on by default — deliberately left off. Whether the lead *feels* better, and whether `correctionSeconds` matches the real round trip, cannot be judged without a browser and a live backend.
- [ ] Verify replay actually fires end to end — needs a live gateway; watch `snapshot.rollbackApplied` on responses to confirm the server took the replay path rather than the plain advance.

**Phase 4c verification.** Engine `check-types` clean, `bun test src/` **254 pass / 0 fail** (+37 for netcode and the render-offset seam). App type-checks clean via `tsc -p apps/game-app/src/app/tsconfig.json`. Biome clean on every touched file. Not proven at runtime — no browser, and `game` is sandbox-only.

**Phase 4b verification.** `bun run check-types` clean in both `libraries/game/client-engine` and
`apps/game-app`; `bun test src/` **224 pass / 0 fail** in the engine (was 150 — 74 new input/platform
tests); `bun test .` 4 pass / 0 fail in the app; biome clean on every touched file (the one remaining
warning is on an import line unchanged from HEAD). This proves the semantics and the wiring, **not**
the browser behaviour — the DOM listener binding is review-only, as with the Canvas2D draw calls.

### Phase 4d — WebSocket transport (added 2026-08-01)

Replaces one HTTP round trip per 150ms tick with a single authenticated socket. **User explicitly chose the full four-piece scope knowing none of it is runtime-verifiable here.**

- [x] `GameSessionWebSocketController` (`@ServerWebSocket /backend/game/sessions/{sessionId}/ws`). — ✅ Modelled on `ChatTerminalWebSocketController`. Cookie-based auth (a browser cannot set headers on a WS handshake), `requireReadAccess` at open and `requirePlayAccess` per step frame, so a revoked capability stops applying on the next message rather than at reconnect. Every frame routes through the **same** `GameSessionService.step` — no second implementation of stepping, so ownership checks, `inputSequence` validation and the `baseTick` replay path are inherited.
- [x] `onOpen` sends a **read-only** snapshot, not a step. — ✅ Caught in review: the first draft called `sessionService.step(..., ticks = 1)` to get an initial world, which meant *connecting advanced the simulation*. Every reconnect would have silently mutated session state, and a finished session could not be attached to at all (stepping a terminal session throws), so a spectator could never open a socket to look at a completed game. Now `sessionService.get(session, id)` — the same call `GET /sessions/{id}` uses — emitted as a distinct `snapshot` frame that settles no pending step client-side.
- [x] Socket frame models (`GameSessionSocketModels.kt`) — a thin tagged envelope around the existing `StepRequest`/`StepResponse`, deliberately not a new wire format. Error frames carry the service's own message, so the client's stale-sequence resync parses identically over WS and REST.
- [x] `micronaut-websocket` added to `game-service/build.gradle.kts` — chat-gateway already pulls it in, but a library module must declare what it compiles against.
- [x] Client `SessionTransport` seam + `WebSocketTransport` (`netcode/`). — ✅ Injectable socket factory, so the ordering/queueing/failure state machine is unit-tested with no browser. `StepFailure` classifies `stale-sequence` vs `fatal` via one parser shared with the REST path.
- [x] `game-next-facade-server.mjs` + `api/backend/websocket-upgrade.mjs`. — ✅ A Next App Router route handler **cannot** perform a WS upgrade, so the socket cannot go through `api/backend-proxy/[...path]`. The facade runs Next on an internal port and takes the `upgrade` event: session-socket path → gateway, everything else → Next (so dev HMR still works). Security posture mirrors chat's rather than inventing a looser one: path allowlist, encoded-slash rejection, **same-origin check** (WebSockets bypass CORS but do carry cookies — without it any site could open an authenticated socket for a signed-in user), cookie narrowed to the session cookie, spoofable `x-forwarded-*` stripped.
- [x] Generalize the launcher (`scripts/dev/run-next-subapp.mjs`). — ✅ `shouldUseChatNextFacadeServer()` (hardcoded `appId === "chat"`) → `shouldUseNextFacadeServer()`, selecting by the existence of `<appId>-next-facade-server.mjs`. **Strictly additive**: chat and game are the only two apps with such a file, so every other app takes the identical path as before. `CHAT_APP_INTERNAL_NEXT_PORT` still honoured for chat so existing envs/compose need no edit; other apps get `<APPID>_APP_INTERNAL_NEXT_PORT`.
- [ ] **Switch `EngineGameView` to the WS transport.** Not done — the polling loop is still the live path. The transport is built and tested but unconsumed, deliberately: flipping it without being able to run the gateway would replace a working path with an unverifiable one.
- [ ] **Compile the Kotlin.** Not done. No local Gradle for chat-gateway, JDK-21 requirement, ~16 min cold — and per the two-tree note the containers mount a *separate* checkout, so a build here would not even land where the runtime reads. The controller is **review-only**, like Phase 1's service changes.
- [ ] **Cloudflared ingress bypass.** The shell proxy cannot upgrade websockets (same failure that produced blank client-only subapps via the HMR socket). Reaching this socket through the tunnel needs a per-app ingress bypass, as the HMR fix did. Untouched here.
- [ ] Server-initiated push. `autoTick` advances still require a client frame to observe; streaming them needs a subscription seam on `GameSessionTickWorker` that does not exist. Request/response over a persistent socket is where the round-trip saving is anyway.

**Phase 4d verification.** Engine `check-types` clean, `bun test src/` **268 pass / 0 fail** (+14 for the transport). App: **12/12** on the new `websocket-upgrade.test.mjs`, which covers the security-sensitive proxy logic (path allowlist, encoded slash, origin check, cookie narrowing, header stripping) — that part is genuinely verified. `node --check` passes on all three `.mjs` files. Biome clean on every new file; the launcher shows the same 3 warnings as its pre-edit baseline, so the edit added none. **The Kotlin is uncompiled and the end-to-end socket is unproven.**

### Phase 4e — Rust client-engine core (added 2026-08-02)

Prompted by "make the game engine coded in Rust instead." Scope for this pass: move the deterministic
client-engine core into a Rust-owned crate while keeping the browser-facing TypeScript API stable.
Canvas2D drawing, DOM input attachment, Web Audio, and React/Next hosting stay TypeScript until a
WASM bundling lane exists; the Rust core owns pure math/netcode/prediction/timing logic first.

- [x] Add a package-local Rust crate under `libraries/game/client-engine/rust-core`.
- [x] Port deterministic engine primitives into Rust: vector math, fixed-step timing, input
  sequencing/baseTick safety, and horizontal move prediction.
- [x] Add package scripts and docs so the Rust core is checked with the engine package.
- [x] Update ownership/catalog notes to make the Rust boundary visible.
- [x] Run focused Rust and TypeScript verification. — ✅ 2026-08-02: `bun run rust:check`
  passed; `bun run rust:test` passed with 20 Rust unit tests; `bun run check-types` passed; focused
  TypeScript parity surface `bun test src/netcode/netcode.test.ts` passed with 25 tests / 50
  assertions; full existing client-engine suite `bun test src/` passed with 268 tests / 611
  assertions. Formatting could not run because this environment has Cargo but no `cargo-fmt`
  subcommand and no standalone `rustfmt`.

### Phase 4f — Go game-logic orchestration engine (added 2026-08-02)

Prompted by "make a Go engine for the higher orchestrating language for game logic." Scope for this
pass: add a package-local Go module for high-level game-logic programs that produce planned commands,
spawns/despawns, score changes, and outcomes from authoritative world/events. This stays above the
Rust deterministic core and below app UI; it does not replace the Kotlin server authority.

- [x] Add a Go workspace package under `libraries/game/logic-engine`.
- [x] Implement the high-level orchestration model: program, trigger, action, tick input, and plan.
- [x] Add Go unit tests for control commands, event/tick triggers, score/outcome actions, validation,
  and input immutability.
- [x] Add package scripts/docs and ownership/catalog notes.
- [x] Run focused verification, or record the local Go toolchain blocker honestly. — ⚠️ 2026-08-02:
  package metadata parses (`bun -e` confirmed `go:test`); `bun run go:test` and `bun run go:vet`
  both invoke the intended commands but fail with `go: command not found`; standalone `gofmt` is also
  unavailable. Go unit tests are authored but not executed in this environment. Root
  `bun run check:repo-structure` was attempted for placement coverage and stopped after ~60s with no
  output.

**Phase 4 verification — wiring only, not playability.** `bun run check-types` clean, `bun test .` 4 pass / 0 fail, `bun run lint` clean apart from one pre-existing warning in an untouched file. That proves the input channel is wired and the request shape type-checks against the contract. It does **not** prove the game is playable: that needs a browser plus a running chat-gateway, and the sandbox cannot reach host ports. Mark this "input channel wired and shape-verified" — playability remains unproven until the Phase 7 live browser smoke.

## Phase 5 — Economy UI (P1)

The largest built-but-invisible surface: 9 tables, a full transactional service, 38 passing service tests, and zero frontend.

- [ ] Decide the route shape first — `/game` is a single canonical route today with an explicit 404 catch-all. Economy needs either in-page sections or new contracted routes; update `route-contract.ts` and the page index either way.
- [ ] Inventory + wallet: balance, item list, stack limits.
- [ ] Auction house: browse active, create (escrow), bid, buyout, cancel, settle — surfacing `409` conflict states honestly.
- [ ] Loadouts: slots, equip/unequip, active-loadout switch, unowned-item rejection.
- [ ] Guilds: roster, join/leave, role changes gated by the permission model.
- [ ] Connect the economy to play — a loadout should affect a session, or the economy is a separate app wearing a game's name.

## Phase 6 — Design-system adoption

Folded in from [`GAME_DS_GAP_CLOSURE_2026-07-11.md`](GAME_DS_GAP_CLOSURE_2026-07-11.md); do this alongside Phase 4/5 UI work rather than as a separate pass, since both phases add components.

- [x] Replace hand-rolled CSS chrome with `@wa-aas/ui-kit/primitives` where a DS component exists. — ✅ **The 2026-07-11 baseline is stale.** It recorded "declares `@wa-aas/ui-kit` but imports ~0 components"; game now imports `Button` in `App.tsx`, `TitleCatalog.tsx` and `Sidebar.tsx`, plus `LaunchpadBrand` in `Sidebar.tsx`. The Live Play controls added this pass use DS `Button` too.
- [x] Confirm the app CSS entrypoint `@import`s `@wa-aas/design-system-base` primitives and the cascade reaches semantic + component CSS. — ✅ Verified end to end: `style/index.css` imports `@wa-aas/app-shell/style/game/index.css` then `./app.css`, and that DS entrypoint chains fonts → shell-tokens → tailwind → palettes → baseline → base-typography → **semantic-theme** → game `tokens`/`semantic`/`theme` → dark-mode overrides. The cascade reaches semantic and component CSS.
- [x] `bun run check:handrolled-buttons` — no increase. — ⚠️ **Reports `game-app: 0 → 1 (+1)`, but not from this work.** The single hand-rolled `<button>` is in `src/app/global-error.next.tsx`, an **untracked new file** from the concurrent agent. Left alone deliberately: it is someone's in-flight file, and a raw button in a global error boundary is defensible anyway — an error boundary should not depend on the design system when the design system may be what failed. Every file touched this pass adds zero hand-rolled buttons.
- [x] `bun run quality:design-tokens` — game bucket = 0 debt. — ✅ **Script does not exist**; the command was inherited from the older DS checklist and no `quality:design-tokens` entry is in `package.json`. Verified the underlying property directly instead: `app.css` contains only four raw values — one `880px` media-query breakpoint and three `999px` pill radii — and is otherwise entirely `var(--game-semantic-*)`. Zero token debt. **The stale command should be corrected in `GAME_DS_GAP_CLOSURE_2026-07-11.md` rather than left to fail for whoever runs it next.**

## Phase 7 — Promote

- [ ] Raise per-route readiness from `preview` and update `subapps.json` `maturity.status` off `experimental`.
- [ ] Move `status: experimental` → `transitional` → `promoted` in `launch/module-catalog.yml`; promotion is what gates inclusion in the optimized default build.
- [ ] Add the app-root `README.md` — `apps/game-app` has none.
- [ ] Raise frontend test coverage: 1 test file for 1,918 LOC is the thinnest in either app group.
- [ ] Live browser smoke against a real backend: session create, play, win, economy round trip.

## Explicitly deferred — not gaps

The README marks these out of scope by design. Listing them so this checklist does not read as incomplete when they are intentional.

- **Ably realtime push of `GameEvent`** — a deliberate Tier-3 follow-up. In-band events in `StepResponse` are the right shape for the gateway's request/response model. Only needed if spectators must see events without stepping.
- **Polygon colliders** — `POLYGON_UNSUPPORTED` is an explicit validation-time marker, not a latent bug.
- **Discrete collision detection** — a fast/thin body can tunnel; the documented remedy is raising the kind's timestep, not a solver rewrite.

## Fix while in here — ✅ complete 2026-07-20

- [x] `launch/module-catalog.yml` claims `apps/game-app` is build-excluded via `HARD_EXCLUDED_WORKSPACE_DIRS` and that the subapp pass is deferred. Both are stale. — ✅ Rewritten to describe what the backend actually ships, note that the create-subapp pass has landed, state the real frontend limitation (sessions + titles only), use the correct exclusion reason (not promoted), and point at this checklist.
- [x] `services/App-Shell/app-shell-guards/route-generation-baseline.json` still lists game-app as missing a subapp entrypoint. — ✅ **Half stale, half real** — worth recording, because the index's drift note was only partly right. The `createSubAppNextConfig` violation was genuinely stale. But "missing a recognized subapp entrypoint" was **real**: the guard's candidate list did not know the `src/app/ClientRoot.tsx` shape (peers keep it at `src/next/ClientRoot.tsx`), and once recognised, game failed a second assertion because it bootstrapped with `appId: GAME_APP_ID` rather than the literal `appId: "game"` the guard requires. Fixed on both sides — candidate list extended, `ClientRoot.tsx` now uses the literal. Moving the file to `src/next/` was rejected as the fix: that path sits outside the Next project root, so the move risked the build to satisfy a cosmetic match. Baseline regenerated **7 → 3 violations**; the 3 remaining are sandbox-only and out of scope. The guard is now strictly tighter than before.
- [x] `services/game/game-service/README.md` still opens by calling the module a skeleton "to flesh out (auction, loadout, inventory, guilds)". — ✅ Opening rewritten: records that the skeleton was built out, and adds a "**The gap is on the client**" paragraph naming the unconsumed endpoints and the missing `forces` input channel.

**Verified:** `check-route-generation.mjs` passes with the tightened baseline and reports **zero** game violations under `--no-baseline`; `bun run check-types` clean; `bun test .` 4 pass / 0 fail; `bun run lint` clean apart from one pre-existing warning in an untouched file.

## Uncommitted state — read before continuing

Phase 4's **mount is not committed**. `apps/game-app/src/app/App.tsx` and `game_components/navigation.ts` carry a concurrent agent's in-flight work (a title-catalog feature), interleaved with mine to the point that the `GameSectionId` line holds *both* their `"catalog"` edit and my `"live"` edit on one line. Committing those files would have taken their unfinished work, so the Live Play section + nav entry sit in the working tree only.

Committed so far: `08e51b28c` (Phase 1 + doc/guard fixes), `56a8e7451` (Phase 4 `EngineGameView` wiring), `534ed10b9` (DS checklist closure).

**Do not `git restore` those two files to clean the tree.** The working-tree version holds *both* the other agent's edits and mine; `HEAD` has neither, so a restore would destroy their uncommitted work.

The mount is reproduced verbatim below so it survives a `git reset --hard` (a concurrent agent in this checkout has been observed running one). Re-apply by hand if it disappears.

**`App.tsx`** — three additions:

```tsx
// 1. with the other imports
import { EngineGameView } from "./game/EngineGameView";

// 2. immediately after `const getHeldKeys = useHeldDirectionKeys(isCapturing);`
  // Live play listens for arrow/WASD only while the player has explicitly taken
  // control. An always-on listener would swallow arrow-key page scrolling for
  // every visitor, including keyboard-only users who never touch Live Play.
  const [isLiveDriving, setIsLiveDriving] = useState(false);
  const getLiveKeys = useHeldDirectionKeys(isLiveDriving);
```

```tsx
// 3. a new <section> immediately after the closing </section> of game-studio-playback
            <section
              className="game-panel"
              id="game-studio-live"
              tabIndex={-1}
              aria-label="Live play"
            >
              <h2>Live Play</h2>
              <p className="game-readout">
                A server-authoritative session stepped in real time — hold the arrow keys
                or WASD to drive. Unlike Playback above, which replays a recorded run, the
                server owns the world here and only ever receives your input.
              </p>
              <div className="game-transport">
                <Button
                  type="button"
                  className="game-button"
                  aria-pressed={isLiveDriving}
                  onClick={() => setIsLiveDriving((value) => !value)}
                >
                  {isLiveDriving ? "Release control" : "Take control"}
                </Button>
                <span className="game-readout">
                  {isLiveDriving
                    ? "Arrow keys / WASD are driving the live session."
                    : "Keyboard control is off — page scrolling behaves normally."}
                </span>
              </div>
              <div className="game-canvas-wrap">
                <EngineGameView
                  getHeldKeys={getLiveKeys}
                  playerBodyId={preset.playerBodyId ?? undefined}
                />
              </div>
            </section>
```

**`game_components/navigation.ts`** — add `"live"` to the `GameSectionId` union (keeping whatever other members exist by then), ensure `Gamepad2` is imported from `lucide-react`, and append to `gameNavItems`:

```ts
  {
    id: "live",
    label: "Live Play",
    description: "Real-time server-authoritative session",
    icon: Gamepad2,
    targetId: "game-studio-live",
  },
```

## Working notes

- Cut a dedicated branch and commit early. A concurrent agent in this checkout has been observed running `git reset --hard HEAD`; never `git stash` here.
- Backend changes trigger a KSP build of roughly 16 minutes cold — batch Phase 1–3 edits before verifying rather than iterating one at a time.
- There is no local Gradle for app-shell/chat-gateway; backend verification is review + CI, which is exactly why Phase 2 needs a real integration lane.
