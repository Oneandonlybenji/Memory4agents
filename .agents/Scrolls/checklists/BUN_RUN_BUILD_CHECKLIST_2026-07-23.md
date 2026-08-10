---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUN_RUN_BUILD.md
source-basename: BUN_RUN_BUILD.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/BUN_RUN_BUILD_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# BUN_RUN_BUILD — execution checklist

Source report: `BUN_RUN_BUILD.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUN_RUN_BUILD.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Bun Run Build — sections: Quick start; Core options; Recommended flows; Notes; Related scripts.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/bun-run-dev-improvement-checklist-2026-06-30.md` — 69/113 done (61%), name-overlap score 2
  - `.agents/Scrolls/checklists/bun-build-all-scope-drift-elimination-checklist-2026-06-30.md` — 72/99 done (73%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/BUN_BUILD_SPEED_CHECKLIST.md` — 1/16 done (6%), name-overlap score 2
  - `.agents/Scrolls/checklists/bun-run-start-sites-checklist-2026-07-03.md` — 6/8 done (75%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUN_RUN_BUILD.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Core options

- [ ] Assess & close: `all` (default): all managed units (including sandbox/model-management targets).
- [ ] Assess & close: `full`: public frontend, shell, CRM, and backend production surface (`front-end`, `app-shell-app`, `crm-tool`, `chat-gateway`).
- [ ] Assess & close: `frontend`: public frontend + shell + promoted routed frontend runtime (`front-end`, `app-shell-app`, `crm-tool`).
- [ ] Assess & close: `backend`: backend-only build (`chat-gateway`).
- [ ] Assess & close: `apps`: all managed app build targets.
- [ ] Assess & close: `services`: managed services build targets.
- [ ] Assess & close: `packages`: only shared built-package artifacts.
- [ ] Assess & close: `profile:<name>`: any named profile from `dev-stack-config.mjs` (`profile:app-shell`, `profile:full`, `profile:production`, `profile:all-apps`, `profile:all`, `profile:legacy-full`, `profile:next`, `profile:frontend`, `profile:crm-frontend`, `profile:backend`, `profile:model-management`, or any routed app id).

### Phase 3 — Recommended flows

- [ ] Assess & close: Build every managed unit:
- [ ] Assess & close: `bun run build`
- [ ] Assess & close: `bun run build -- --scope all`
- [ ] Assess & close: Build the promoted local stack:
- [ ] Assess & close: `bun run build:full`
- [ ] Assess & close: `bun run build:production`
- [ ] Assess & close: `bun run build -- --scope full`
- [ ] Assess & close: Build every non-sandbox routed app with backend:

### Phase 4 — Notes

- [ ] Assess & close: `local` builds may omit restricted Gradle workspaces when local network/sockets are unavailable.
- [ ] Assess & close: `ci` and `release` builds are strict and fail fast for restricted or missing required targets.
- [ ] Assess & close: `build-workspace.mjs` enforces artifact coverage expectations used by `bun run start` parity checks.
- [ ] Assess & close: App build execution is ordered as public `front-end` first, `app-shell-app` second, then the remaining selected app workspaces with `sandbox` after the other apps.
- [ ] Assess & close: Use this with the corresponding start scope when you want clean bootstrap parity:
- [ ] Assess & close: `bun run build -- --scope all`
- [ ] Assess & close: `bun run start -- --scope all`

### Phase 5 — Related scripts

- [ ] Assess & close: `bun run start`
- [ ] Assess & close: `bun run dev`

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUN_RUN_BUILD.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
