---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUN_RUN_DEV.md
source-basename: BUN_RUN_DEV.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/BUN_RUN_DEV_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# BUN_RUN_DEV — execution checklist

Source report: `BUN_RUN_DEV.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUN_RUN_DEV.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Bun Run Dev — sections: Quick start; Core modes; Useful options; Desktop launcher contract; Docker and port prerequisites; Recommended flows; Notes; Related scripts.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/bun-run-dev-improvement-checklist-2026-06-30.md` — 69/113 done (61%), name-overlap score 3
  - `.agents/Scrolls/checklists/bun-run-start-sites-checklist-2026-07-03.md` — 6/8 done (75%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### 2026-08-02 `bun run dev:all` end-to-end recheck

- [x] Confirm exact root alias and planner scope.
  - Evidence: root `package.json` maps `dev:all` to `bun --no-install scripts/dev/run-root-dev.mjs --scope all`.
- [x] Run the named wrapper's dry-run plan.
  - Evidence: `bun run dev:all -- --dry-run --skip-preflight --verbose` exited 0, resolved `Profile: all`, `Starts: 12 managed units`, and planned package prepare, backend/backend-deps prepare, then the managed all dev stack.
- [x] Run exact repo-root `bun run dev:all` until it reaches readiness or exposes the first true blocker.
  - Evidence: exact repo-root `bun run dev:all` pruned stale Next locks, skipped current package prepare, rebuilt stale `chat-gateway` backend artifacts successfully (`BUILD SUCCESSFUL in 14m 49s`), then reached `READY 12/12 services healthy` and `Green coin: clean run`.
- [x] Probe local app routes and backend session health while the foreground dev process is running.
  - Evidence: independent route probe returned `200` from shell `/`, chat `/chat/`, CRM `/crm/`, projects `/projects/`, finance `/finance/`, creative `/creative/`, product `/product/`, legal `/legal/`, tech `/tech/`, game `/game/`, and model-management `/`; shell and backend `/backend/session/check` returned `401`, which is expected unauthenticated liveness.
- [x] Leave the verified foreground dev process running after proof and record the stop path.
  - Evidence: `bun run dev:all` remained running after proof for local use. Stop with Ctrl-C in the foreground session or `bun run dev:ports:clear`.

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUN_RUN_DEV.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Core modes

- [ ] Assess & close: Default mode: promoted full stack, ordered public frontend, App Shell, CRM, then backend.
- [x] Assess & close: `bun run dev:all`: all managed units, including routed product apps, sandbox, backend, and model-management.
  - Evidence 2026-08-02: exact repo-root `bun run dev:all` reached `READY 12/12 services healthy`; routed product apps returned `200`; backend and shell session checks returned expected unauthenticated `401`; model-management returned `200`.
- [ ] Assess & close: `bun run dev:production` / `bun run dev:full`: promoted production surface, matching the default full-stack intent.
- [ ] Assess & close: `bun run dev:all-apps`: public frontend, App Shell, every non-sandbox routed app, and backend.
- [ ] Assess & close: `bun run dev:legacy-full`: every routed app plus sandbox-only and model-management units.
- [ ] Assess & close: `bun run dev:next`: public frontend, App Shell, and every Next-based routed app.
- [ ] Assess & close: `bun run dev:app-shell`, `bun run dev:crm-frontend`, `bun run dev:model-management`: focused root-managed profiles for common non-app scopes.
- [ ] Assess & close: `--profile <name>`: start one managed profile (`app-shell`, `full`, `production`, `all-apps`, `all`, `legacy-full`, `next`, `frontend`, `crm-frontend`, `backend`, `model-management`, or any routed app id).

### Phase 3 — Useful options

- [ ] Assess & close: `WA_AAS_DEV_FRONTEND_FALLBACK=auto` enables automatic `frontend` fallback when invoking scripts directly.
- [ ] Assess & close: `WA_AAS_SKIP_START=true` skips managed stack process startup while keeping prepare/validation behavior.
- [ ] Assess & close: `WA_AAS_SKIP_PORT_BINDING_CHECK=true` skips local socket listener verification before startup.
- [ ] Assess & close: `WA_AAS_DEV_DEGRADE_NONCRITICAL_BUILDS=true` enables optional profile build degradation for direct profile launches.

### Phase 4 — Recommended flows

- [ ] Assess & close: Start every managed unit and open each managed URL in browser:
- [ ] Assess & close: `bun run dev:all -- --open`
- [ ] Assess & close: Start every routed app without sandbox-only/model-management units:
- [ ] Assess & close: `bun run dev:all-apps -- --open`
- [ ] Assess & close: `bun run dev:apps:all -- --open`
- [ ] Assess & close: App-scoped focused flow:
- [ ] Assess & close: `bun run dev -- --profile app-shell`
- [ ] Assess & close: `bun run dev:chat`

### Phase 5 — Notes

- [ ] Assess & close: `bun run dev` and `bun run dev:stack` automatically switch to `--skip-start` in socket-restricted environments
- [ ] Assess & close: `bun run dev`, `bun run dev:all`, and `bun run dev:apps:all` default to opening nothing until startup succeeds.
- [ ] Assess & close: Selected frontend app processes start in deterministic order: public `front-end` first, App Shell second, selected product apps next, and `sandbox` last among apps.
- [ ] Assess & close: In Docker-hostile or socket-restricted environments, backend-dependent profiles can fail with dependency/port errors unless `SKIP_DOCKER_DEPS=true` is set for a remote-backed workflow.
- [ ] Assess & close: `bun run dev` now passes `--scope full --frontend-fallback auto` by default, so full-stack fallback lands in frontend-only mode automatically when Docker dependencies are unavailable.
- [ ] Assess & close: For startup failures, use `bun run dev:doctor` and `bun run dev:ports:clear` from your local shell.

### Phase 6 — Related scripts

- [ ] Assess & close: `bun run dev:focus`
- [ ] Assess & close: `bun run dev:stack`
- [x] Assess & close: `bun run dev:all`
  - Evidence 2026-08-02: covered by the end-to-end recheck above.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUN_RUN_DEV.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: apps/, app shell, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
