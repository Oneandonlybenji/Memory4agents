# Controller UI Game Link Checklist

Generated: 2026-06-15

Source report: `.agents/reports/app-game/CONTROLLER_GAME_LINK_REPORT.md`

Scope: Connect the app-shell controller UI to the existing game service without crossing app/service boundaries. The controller must use typed contracts and the existing `/backend` transport, never direct imports from `services/**`.

## Current Baseline

| Surface | Status | Evidence |
| --- | --- | --- |
| Controller UI | Exists, local-only | `apps/app-shell-app/src/app/components/controller/` keeps button/stick/trigger state in React. |
| Game service | Exists | `services/game/game-service/` exposes `/backend/game/sessions/{id}/step`. |
| Contracts | Exists | `@wa-aas/game-contracts` exposes `StepRequest`, `StepResponse`, and `GAME_API_ENDPOINTS.sessionStep`. |
| Game app API client | First slice complete | `apps/game/src/app/game/api.ts` now exposes typed `step(id, request)`. |
| Controller session binding | Complete | `apps/app-shell-app/src/app/components/controller/useGameSession.ts` creates a live game session, steps it, and mirrors returned state into the controller UI. |

## Checklist

### Phase 0 - Transport Decision

- [x] Choose REST step-loop as the first control transport.
  - Decision: batch controller input into typed `StepRequest` payloads and `POST` them to `/backend/game/sessions/{id}/step`.
  - Rationale: lowest risk, reuses existing contracts, existing backend endpoints, and existing `fetchBackendData` routing.
  - Deferred: WebSocket transport until the REST loop proves too latent.

### Phase 1 - Complete The Game API Client

- [x] Add `step(id, request)` to `apps/game/src/app/game/api.ts`.
  - Import `StepRequest` and `StepResponse` from `@wa-aas/game-contracts`.
  - Use `GAME_API_ENDPOINTS.sessionStep(id)`.
  - Send JSON through the same `fetchBackendData` pattern used by `generateEngine`, `simulate`, `createSessionFromScene`, and `getSession`.
  - Evidence: implemented in `apps/game/src/app/game/api.ts`.

- [x] Verify the game app client compiles.
  - Run `bun run --cwd apps/game/src/app check-types`.
  - Evidence: command exited 0 on 2026-06-15.

- [x] Verify the game app lint pass.
  - Run `bun run --cwd apps/game/src/app lint`.
  - Evidence: command exited 0 on 2026-06-15. Remaining warnings are pre-existing outside the touched client: unused `useRef` in `App.tsx` and type-only `NextRequest` import in `api/backend-proxy/[...path]/route.next.ts`.

### Phase 2 - Controller Session Hook

- [x] Add `useGameSession()` under `apps/app-shell-app/src/app/components/controller/`.
  - Create or import a session through the game session endpoints.
  - Hold `sessionId` and latest `GameSessionView`.
  - Expose `sendStep(request: StepRequest)`.
  - Tear down or stop updates on unmount.
  - Keep transport on `fetchBackendData`; only add a shell proxy if `/backend/game/**` is proven unreachable from the shell origin.
  - Evidence: `useGameSession.ts` plus `controllerGameApi.ts` use `fetchBackendData` and `GAME_API_ENDPOINTS.sessions/sessionStep`; shell-origin runtime smoke through `http://127.0.0.1:3100/backend/game/...` passed.

### Phase 3 - Input To StepRequest Mapping

- [x] Map controller state into `StepRequest`.
  - Sticks become scaled `forces[bodyId]` vectors with deadzone handling.
  - Triggers become force, torque, or strength-bearing command inputs.
  - Buttons become typed `GameCommand` entries with body ownership.
  - Include `inputSequence` and `baseTick` when known.
  - Evidence: `controllerInput.ts` maps sticks, triggers, d-pad, face buttons, shoulder buttons, and menu/view buttons into typed `StepRequest` payloads.

- [x] Add a fixed-rate step loop.
  - Coalesce frame input into one request per tick.
  - Avoid overlapping requests; drop or queue while a step is in-flight.
  - Keep the loop modest until runtime latency is measured.
  - Evidence: `XboxController.tsx` sends one coalesced request every 125ms while `useGameSession().canStep`; `useGameSession.ts` uses an in-flight guard.

### Phase 4 - Render Feedback

- [x] Reflect game session state in the controller surface.
  - Minimal target: visible session/tick/body feedback.
  - Better target: reuse or mirror the `apps/game/src/app/game/GameCanvas.tsx` state rendering pattern.
  - Evidence: `XboxController.tsx` renders live session id, status, tick, player position, velocity, outcome, and event count.

### Phase 5 - Hardening

- [x] Add deadzone, normalization, and debounce behavior.
  - Evidence: `controllerInput.ts` applies a 0.12 deadzone and vector normalization; `XboxController.tsx` debounces repeated button sends.
- [x] Add error and disconnect UI states.
  - Evidence: `useGameSession.ts` exposes `connecting`, `ready`, and `error`; `XboxController.tsx` renders error text and a reconnect button.
- [x] Bind participant identity and controlled `bodyId` explicitly at session creation.
  - Evidence: `controllerGameApi.ts` resolves `/backend/session/check` and sends `bodyOwners: [{ bodyId: "player", ownerId: userId }]` when authenticated.
- [x] Confirm no app code imports from `services/**`.
  - Evidence: forbidden import `rg` guard returned no matches.
- [x] Add runtime proof with backend and shell/game dev surfaces running.
  - Evidence: current backend on `8180`, App Shell on `3100`, shell-origin create/step smoke, and focused browser smoke all passed on 2026-06-15.

## Acceptance Criteria

- [x] The controller can create or join a live game session from the app-shell surface.
- [x] Controller input produces typed `StepRequest` payloads and advances `/backend/game/sessions/{id}/step`.
- [x] The UI visibly reflects returned `StepResponse` or `GameSessionView` state.
- [x] App code uses contracts plus `/backend` transport only; no direct service imports.
- [x] Type, lint, and runtime smoke proof are recorded in this checklist.

## Verification Log

- Passed: `bun run --cwd apps/game/src/app check-types`.
- Passed with warnings: `bun run --cwd apps/game/src/app lint`.
  - `App.tsx`: unused `useRef` import.
  - `api/backend-proxy/[...path]/route.next.ts`: `NextRequest` can be imported with `import type`.
- Passed: `bun run --cwd libraries/contracts/game check-types`.
- Passed: focused controller TypeScript check with a temporary `tmp-controller-game-link.tsconfig.json`.
- Passed: `bun run --cwd design_system/base/mirrored-components check:drift`.
  - Result: `OK - ui-kit source ownership is consistent.`
- Passed: forbidden import guard returned no matches:
  - `rg -n "from ['\"].*services/|from ['\"]services/|require\(['\"].*services/|@Controller\(" apps/app-shell-app/src/app/components/controller design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller apps/game/src/app/game/api.ts`
- Passed: direct backend runtime smoke against the current source on `http://127.0.0.1:8180`.
  - Login: `POST /backend/auth/login` returned `200`.
  - Create: `POST /backend/game/sessions` returned `200`.
  - Step: `POST /backend/game/sessions/{id}/step` returned `200`.
  - Evidence payload: session `c9c48167-aa0f-49f1-b8fa-158008fc44a3`, tick `0 -> 1`, step count `1`, player velocity `{ x: 0.2986, y: 0 }`, body owner `040ab84a-716d-41b0-b0ef-5034c942a444`.
- Passed: App Shell proxy/runtime smoke through `http://127.0.0.1:3100`.
  - `GET /components/controller/docs/standalone/app` returned `200` after Next compilation.
  - `POST /backend/auth/login` through the shell proxy returned `200` and rewrote to `http://127.0.0.1:8180/backend/auth/login`.
  - Shell-origin create/step proof: session `a03b5aec-367b-4187-980b-20deb42e757d`, tick `0 -> 1`, step count `1`, player velocity `{ x: 0.2986, y: 0 }`, body owner `040ab84a-716d-41b0-b0ef-5034c942a444`.
- Passed: focused headless browser smoke with a temporary Playwright spec/config.
  - Assertion: controller page loaded through App Shell, logged in through `/backend/auth/login`, rendered `Live game link`, and the visible tick advanced beyond `0`.
  - Result: `1 passed`.
- Fixed during runtime proof: `services/game/game-service/src/main/kotlin/chat/gateway/game/GamePersistenceStore.kt` now injects `io.micronaut.serde.ObjectMapper`; the previous Jackson mapper type prevented `GameSessionService`/`GameSessionTickWorker` from instantiating in this Micronaut serde app.
- Fixed during runtime proof: `libraries/contracts/game/src/index.ts` now models `StepResponse.events`, `lifecycleEvents`, and `membershipDelta` as optional because Micronaut omits empty default lists/maps from the JSON response.
- Known unrelated blockers:
  - Broad `bun run --cwd apps/app-shell-app/src/app check-types` still fails on existing app-shell issues outside this controller slice, including missing contract modules/exports and existing `proxy.ts` type errors.
  - Broad app-shell lint remains blocked by the existing nested Biome root configuration and unrelated existing diagnostics outside this controller slice.
