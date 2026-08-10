---
status: active
source-report: .agents/reports/app-game/CONTROLLER_GAME_LINK_REPORT.md
source-basename: CONTROLLER_GAME_LINK_REPORT.md
category: app-game
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/CONTROLLER_GAME_LINK_REPORT_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CONTROLLER_GAME_LINK_REPORT — execution checklist

Source report: `CONTROLLER_GAME_LINK_REPORT.md` (`.agents/reports/app-game/CONTROLLER_GAME_LINK_REPORT.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Controller UI ↔ Game Service — Findings & Improvement Strategy — sections: TL;DR; 1. Findings; 2. Improvement Strategy; Appendix — Key paths.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-game/CONTROLLER_GAME_LINK_REPORT.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. Findings

- [ ] Assess & close: Entry: `App.tsx` (+ `NextApp.tsx`), route registered at `/components/controller/docs/standalone/app` (`route-contract.ts:78`).
- [ ] Assess & close: Components: `XboxController.tsx`, `PS5Controller.tsx`, `KeyboardKeys.tsx`, `CarCockpit.tsx`, `VRGoggles.tsx`, `ThreeDGlasses.tsx`, `Phone.tsx`, `Tablet.tsx`, `SettingsMenu.tsx`.
- [ ] Assess & close: **Interactive but local-only.** `XboxController.tsx` already tracks the exact state a controller needs:
- [ ] Assess & close: **No backend integration.** A grep for `fetch | websocket | /backend | GAME_API | axios` across the controller tree matched only PWA `service-worker.js` boilerplate. No API client, no proxy route, no socket.
- [ ] Assess & close: Controller: `GameController.kt:26` → `@Controller("/backend/game")`.
- [ ] Assess & close: Relevant endpoints (live session loop):
- [ ] Assess & close: `POST /backend/game/sessions` — create session
- [ ] Assess & close: `POST /backend/game/sessions/from-scene` — create from a scene

### Phase 3 — 2. Improvement Strategy

- [ ] Assess & close: **REST step-loop (recommended first):** controller batches input each frame and `POST`s `StepRequest` to `sessions/{id}/step`, then renders the returned `StepResponse`. Lowest risk, reuses everything above, no new infra.
- [ ] Assess & close: **WebSocket (later, if latency matters):** real-time bidirectional channel. Requires new server + edge wiring — defer unless the REST loop proves too laggy.
- [ ] Assess & close: Add `step(id, req: StepRequest): Promise<StepResponse>` to `apps/game/src/app/game/api.ts` (and/or a shared client), mirroring `getSession`. Pure additive, no boundary impact.
- [ ] Assess & close: Verify: `bun run check-types`, `bun run lint`.
- [ ] Assess & close: Add `useGameSession()` under the controller dir: creates a session (`sessions` / `from-scene`), holds `sessionId` + latest `GameSessionView`, exposes `sendStep(StepRequest)`, tears down on unmount.
- [ ] Assess & close: Use `fetchBackendData` (already a shell dependency) — **do not** add a new proxy unless dev testing shows `/backend` isn't reachable from the shell origin.
- [ ] Assess & close: Map the existing controller state to the contract:
- [ ] Assess & close: stick `{x,y}` → `forces[bodyId] = Vec2` (scaled by deadzone + magnitude);

### Phase 4 — Appendix — Key paths

- [ ] Assess & close: Controller UI: `apps/app-shell-app/src/app/components/controller/` (`App.tsx`, `components/XboxController.tsx`)
- [ ] Assess & close: Route: `apps/app-shell-app/.../components/controller/docs/standalone/app/page.tsx`; contract `route-contract.ts:78`
- [ ] Assess & close: Game service: `services/game/game-service/src/.../GameController.kt` (`@Controller("/backend/game")`)
- [ ] Assess & close: Contracts: `libraries/contracts/game/src/index.ts` (`GAME_API_ENDPOINTS:571`, `StepRequest:371`, `GameCommand:212`)
- [ ] Assess & close: Existing client (template): `apps/game/src/app/game/api.ts`
- [ ] Assess & close: Transport: `@wa-aas/static-server/backend-query` (`fetchBackendData`); edge routing `launch/cloudflare/workers/edge-router`

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-game/CONTROLLER_GAME_LINK_REPORT.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
