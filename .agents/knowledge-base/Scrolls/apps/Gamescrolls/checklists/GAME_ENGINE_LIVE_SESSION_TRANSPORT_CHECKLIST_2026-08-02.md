# Game Engine Live Session And Transport Checklist

Status: active
Created: 2026-08-02
Feature lane: live browser play, WebSocket transport, prediction/reconciliation, and runtime proof
Source strategy: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`
Companion final checklist: `GAME_FINAL_CHECKLIST_2026-08-02.md`

## Scope

This checklist owns the live play path from `apps/game-app` to `services/game/game-service`: authenticated session creation, WebSocket consumption, browser input, prediction/reconciliation diagnostics, and proof that the game is playable against the real backend.

## Checklist

### P0 - Live Session Consumption

- [ ] Confirm `apps/game-app` starts a real title-backed session instead of a package-local demo.
- [ ] Confirm the browser client calls the Kotlin session/title APIs through allowed API boundaries.
- [ ] Confirm the game app does not import `services/**` directly.
- [ ] Surface session lifecycle states in UI: creating, connected, playing, terminal, conflict, cap exceeded, and error.
- [ ] Record exact API routes used for session create/read/step/close.

### P0 - WebSocket Transport Switch

- [ ] Prove the Kotlin WebSocket controller compiles in the owning backend build lane.
- [ ] Prove the Next facade upgrade path reaches `/backend/game/sessions/{sessionId}/ws`.
- [ ] Switch `EngineGameView` from REST polling to `SessionTransport`/`WebSocketTransport` only after runtime proof.
- [ ] Keep a fallback path or documented rollback if WebSocket runtime proof fails.
- [ ] Verify same-origin, encoded-slash rejection, cookie narrowing, and header stripping remain covered by tests.

### P1 - Prediction And Reconciliation

- [ ] Turn on `inputSequence` and `baseTick` over the consumed live transport.
- [ ] Display accepted input sequence and last authoritative tick in debug UI.
- [ ] Display rollback-applied state from authoritative snapshots.
- [ ] Display correction magnitude and reason when client prediction diverges.
- [ ] Decide whether `predictMovement` becomes default after live browser testing.

### P1 - Browser Runtime Proof

- [ ] Run a real browser smoke against a live backend in the correct checkout/container mount.
- [ ] Prove keyboard input changes the authoritative session.
- [ ] Prove gamepad input changes the authoritative session.
- [ ] Prove tab-hide pause stops render/audio and host network stepping.
- [ ] Prove terminal outcome and HUD event display.
- [ ] Capture screenshot or trace evidence for play start, active input, and terminal outcome.

## Exit Gate

- [ ] Authenticated browser proof shows a real title-backed session played through the live transport.
- [ ] Runtime proof distinguishes REST fallback from WebSocket success.
- [ ] Prediction/reconciliation telemetry is visible and tied to authoritative snapshots.
- [ ] The proof records exact host, route, command, and checkout/mount used.
