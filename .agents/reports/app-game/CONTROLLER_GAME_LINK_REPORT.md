# Controller UI ↔ Game Service — Findings & Improvement Strategy

_Generated 2026-06-15. Scope: determine whether the app-shell "controller" UI is wired to the game service, and define a strategy to connect them._

## TL;DR

The **controller UI** (app-shell) and the **game service** (backend) both exist and are mature, but **there is no code linking them**. The controller is a self-contained visual gallery with local React state and zero network calls. The game service exposes a full live-session REST API (already consumed by a *different* surface, `apps/game`). Closing the gap means giving the controller a typed API client and mapping its input state to the session `step` endpoint — reusing the exact pattern `apps/game` already uses.

---

## 1. Findings

### 1.1 Controller UI — `apps/app-shell-app/src/app/components/controller/`

- Entry: `App.tsx` (+ `NextApp.tsx`), route registered at `/components/controller/docs/standalone/app` (`route-contract.ts:78`).
- Components: `XboxController.tsx`, `PS5Controller.tsx`, `KeyboardKeys.tsx`, `CarCockpit.tsx`, `VRGoggles.tsx`, `ThreeDGlasses.tsx`, `Phone.tsx`, `Tablet.tsx`, `SettingsMenu.tsx`.
- **Interactive but local-only.** `XboxController.tsx` already tracks the exact state a controller needs:
  ```ts
  const [activeButton, setActiveButton] = useState<string | null>(null);
  const [leftStickPos, setLeftStickPos]   = useState({ x: 0, y: 0 });
  const [rightStickPos, setRightStickPos] = useState({ x: 0, y: 0 });
  const [leftTrigger, setLeftTrigger]     = useState(0);
  const [rightTrigger, setRightTrigger]   = useState(0);
  // onMouseDown={() => handleButtonPress('A')} … etc.
  ```
- **No backend integration.** A grep for `fetch | websocket | /backend | GAME_API | axios` across the controller tree matched only PWA `service-worker.js` boilerplate. No API client, no proxy route, no socket.

### 1.2 Game service — `services/game/game-service/` (Kotlin / Micronaut)

- Controller: `GameController.kt:26` → `@Controller("/backend/game")`.
- Relevant endpoints (live session loop):
  - `POST /backend/game/sessions` — create session
  - `POST /backend/game/sessions/from-scene` — create from a scene
  - `GET  /backend/game/sessions/{id}` — read session state
  - `POST /backend/game/sessions/{id}/step` — **advance simulation with input** (the control hook)
  - plus `engine/generate`, `engine/simulate`, players/runtime, leaderboards, economy.

### 1.3 Contracts — `libraries/contracts/game/src/index.ts` (`@wa-aas/game-contracts`)

- `GAME_API_ENDPOINTS` (line 571) centralizes every path, incl. `sessionStep: (id) => .../sessions/${id}/step`.
- `StepRequest` (line 371) is exactly the input envelope a controller produces:
  ```ts
  export interface StepRequest {
    ticks?: number;
    forces?: Record<string, Vec2>;     // stick magnitude → body force
    torques?: Record<string, number>;
    commands?: GameCommand[];          // button presses → typed commands
    spawns?; despawns?; lifecycleCommands?;
    inputSequence?: number | null;
    baseTick?: number | null;
  }
  export interface GameCommand { type: GameCommandType; bodyId: string; direction?: Vec2; strength?: number; … }
  ```

### 1.4 The existing (working) pattern — `apps/game`

- Client `apps/game/src/app/game/api.ts` is the template to copy: it imports `GAME_API_ENDPOINTS` + types from `@wa-aas/game-contracts` and calls `fetchBackendData()` from `@wa-aas/static-server/backend-query`. It already implements `createSessionFromScene()`, `getSession()`, `simulate()`, `generateEngine()` — it is **missing only a `step()` call**.
- Transport: `fetchBackendData` issues requests against `/backend/**` relative to the app origin; the edge router (`launch/cloudflare/workers/edge-router`) routes `/backend/**` to the tenant origin (dev default `http://127.0.0.1:8080`). `apps/game` additionally has a dev proxy at `apps/game/src/app/api/backend-proxy/[...path]/route.next.ts`.

### 1.5 Key reuse fact

The app-shell **already uses the same backend transport** — `@wa-aas/static-server/backend-query` (`fetchBackendData`) is imported across `apps/app-shell-app/src/app-shell/settings/features/*/api.ts`. So the controller can adopt the identical client pattern **without inventing new infrastructure or a new proxy**.

### 1.6 Gap summary

| Piece | Status |
|---|---|
| Controller UI with input state | ✅ exists, local-only |
| Game service session/step API | ✅ exists |
| Typed contracts (`StepRequest`, endpoints) | ✅ exists |
| `step()` client function | ❌ missing (even `apps/game` lacks it) |
| Controller → session binding (state → `StepRequest`) | ❌ missing |
| Input→command/force mapping | ❌ missing |
| Session lifecycle in controller (create/poll/teardown) | ❌ missing |

---

## 2. Improvement Strategy

Phased so each step is independently verifiable and respects `launch/boundaries.yml` (`apps/**` must not import `services/**` — we go through contracts + the `/backend` transport, never a direct service import).

### Phase 0 — Decide control transport (one decision, blocks the rest)
- **REST step-loop (recommended first):** controller batches input each frame and `POST`s `StepRequest` to `sessions/{id}/step`, then renders the returned `StepResponse`. Lowest risk, reuses everything above, no new infra.
- **WebSocket (later, if latency matters):** real-time bidirectional channel. Requires new server + edge wiring — defer unless the REST loop proves too laggy.

### Phase 1 — Complete the contract client (shared)
- Add `step(id, req: StepRequest): Promise<StepResponse>` to `apps/game/src/app/game/api.ts` (and/or a shared client), mirroring `getSession`. Pure additive, no boundary impact.
- Verify: `bun run check-types`, `bun run lint`.

### Phase 2 — Controller session hook (app-shell)
- Add `useGameSession()` under the controller dir: creates a session (`sessions` / `from-scene`), holds `sessionId` + latest `GameSessionView`, exposes `sendStep(StepRequest)`, tears down on unmount.
- Use `fetchBackendData` (already a shell dependency) — **do not** add a new proxy unless dev testing shows `/backend` isn't reachable from the shell origin.

### Phase 3 — Input → StepRequest mapping
- Map the existing controller state to the contract:
  - stick `{x,y}` → `forces[bodyId] = Vec2` (scaled by deadzone + magnitude);
  - triggers → `forces`/`torques` or a `strength` command;
  - button press → `GameCommand { type, bodyId, direction }`.
- Drive a fixed-rate loop (e.g. `requestAnimationFrame` throttled to N Hz) that coalesces input into one `StepRequest` per tick; set `inputSequence` for ordering.

### Phase 4 — Render feedback
- Reflect `StepResponse`/`GameSessionView` back into the UI (active body position, score) so the controller visibly drives something. Minimal first target: log/echo or a small canvas; reuse `apps/game/src/app/game/GameCanvas.tsx` as reference.

### Phase 5 — Hardening
- Deadzone/normalization on sticks; debounce buttons; backpressure (drop or queue if a step is in-flight); error/disconnect UI; auth/participant identity via `SessionParticipantRequest`.

### Verification per phase
Smallest-relevant checks (per repo `verify` skill): `bun run check-types` + `bun run lint` after each phase; `bun run dev:frontend` (or the game/shell dev surface) with the backend running for the manual control loop; widen to `qa:fast` once the cross-surface wiring lands.

### Risks / watch-items
- **Boundary:** never `import services/**` from the controller — only `@wa-aas/game-contracts` + `/backend` transport.
- **Transport reachability from shell origin:** the shell has no `game/backend-proxy`; confirm `fetchBackendData` reaches `/backend/game/**` in dev, else add a proxy route mirroring `apps/game`.
- **Frame rate vs REST latency:** start at a modest step rate; only escalate to WebSocket if needed.
- **bodyId binding:** the controller must know which body/participant it drives — define this when the session is created.

---

## Appendix — Key paths
- Controller UI: `apps/app-shell-app/src/app/components/controller/` (`App.tsx`, `components/XboxController.tsx`)
- Route: `apps/app-shell-app/.../components/controller/docs/standalone/app/page.tsx`; contract `route-contract.ts:78`
- Game service: `services/game/game-service/src/.../GameController.kt` (`@Controller("/backend/game")`)
- Contracts: `libraries/contracts/game/src/index.ts` (`GAME_API_ENDPOINTS:571`, `StepRequest:371`, `GameCommand:212`)
- Existing client (template): `apps/game/src/app/game/api.ts`
- Transport: `@wa-aas/static-server/backend-query` (`fetchBackendData`); edge routing `launch/cloudflare/workers/edge-router`
