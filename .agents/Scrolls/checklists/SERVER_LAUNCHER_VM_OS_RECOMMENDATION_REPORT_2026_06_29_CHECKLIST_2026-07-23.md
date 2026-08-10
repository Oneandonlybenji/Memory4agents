---
status: active
source-report: .agents/reports/platform-and-devops/SERVER_LAUNCHER_VM_OS_RECOMMENDATION_REPORT_2026-06-29.md
source-basename: SERVER_LAUNCHER_VM_OS_RECOMMENDATION_REPORT_2026-06-29.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/SERVER_LAUNCHER_VM_OS_RECOMMENDATION_REPORT_2026_06_29_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# SERVER_LAUNCHER_VM_OS_RECOMMENDATION_REPORT_2026_06_29 — execution checklist

Source report: `SERVER_LAUNCHER_VM_OS_RECOMMENDATION_REPORT_2026-06-29.md` (`.agents/reports/platform-and-devops/SERVER_LAUNCHER_VM_OS_RECOMMENDATION_REPORT_2026-06-29.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Server Launcher VM OS Recommendation Report — sections: Executive Recommendation; Why Ubuntu 26.04 LTS; Repo Evidence; Recommended VM Profile; Package Baseline; Current Gaps Before Baking The VM Image; Recommended Implementation Sequence; Decision Record.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/server-launcher-shell-ux-checklist-2026-06-21.md` — 24/47 done (51%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/server-launcher-cleanup-checklist-2026-06-17.md` — 33/41 done (80%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/server-launcher-p0-p1-p2-checklist-2026-06-12.md` — 22/34 done (65%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/SERVER_LAUNCHER_VM_OS_RECOMMENDATION_REPORT_2026-06-29.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Repo Evidence

- [ ] Assess & close: Bun must be on `PATH`, or `BUN_EXECUTABLE` must be set.
- [ ] Assess & close: Docker must be on `PATH`, or `DOCKER_EXECUTABLE` must be set.
- [ ] Assess & close: WSL-specific browser/log opening is handled separately through Windows-side openers.
- [ ] Assess & close: Bun version from root `packageManager`, currently `bun@1.3.14`
- [ ] Assess & close: Node minimum from root `engines.node`, currently `>=20.9`
- [ ] Assess & close: Java minimum `25.0.0` when Java is required
- [ ] Assess & close: Docker runtime required for dev unless backend env intentionally skips Docker deps
- [ ] Assess & close: `postgres:16`

### Phase 3 — Package Baseline

- [ ] Assess & close: Bun `1.3.14`
- [ ] Assess & close: Node 22 or 24
- [ ] Assess & close: JDK 25, preferably Temurin 25 or the Ubuntu 26.04 OpenJDK 25 package if available in the chosen image
- [ ] Assess & close: Rust/Cargo only if the `69. Browser` Rust shell is in scope

### Phase 4 — Recommended Implementation Sequence

- [ ] Assess & close: Add/repair the root aliases expected by the launcher docs and tests:
- [ ] Assess & close: `server`
- [ ] Assess & close: `launcher:dev`
- [ ] Assess & close: `launcher:smoke`
- [ ] Assess & close: `launcher:logs:summary`
- [ ] Assess & close: `launcher:build:win`
- [ ] Assess & close: Refresh `run-root-server.test.ts` expected package names to match the current planner.
- [ ] Assess & close: Build a disposable Ubuntu 26.04 LTS Desktop VM with the package baseline above.

### Phase 5 — External References To Recheck Before Image Bake

- [ ] Assess & close: Ubuntu 26.04 release notes: https://documentation.ubuntu.com/release-notes/26.04/
- [ ] Assess & close: Ubuntu 24.04 release notes: https://discourse.ubuntu.com/t/noble-numbat-release-notes/39890
- [ ] Assess & close: Docker Engine on Ubuntu: https://docs.docker.com/engine/install/ubuntu/
- [ ] Assess & close: Bun installation: https://bun.com/docs/installation

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/SERVER_LAUNCHER_VM_OS_RECOMMENDATION_REPORT_2026-06-29.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
