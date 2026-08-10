---
status: active
source-report: .agents/reports/frontend-and-design/CACHE_OPTIMIZATION_REPORT.md
source-basename: CACHE_OPTIMIZATION_REPORT.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/CACHE_OPTIMIZATION_REPORT_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CACHE_OPTIMIZATION_REPORT — execution checklist

Source report: `CACHE_OPTIMIZATION_REPORT.md` (`.agents/reports/frontend-and-design/CACHE_OPTIMIZATION_REPORT.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** `bun run server` — Build Cache Optimization Report — sections: What I ran; Headline findings (evidence-backed); Suggested order; Evidence appendix.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/CACHE_OPTIMIZATION_REPORT.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — What I ran

- [ ] Assess & close: `bun run build` end-to-end, cold cache (`/usr/bin/time -v`). **Result: FAILED, exit 1, 6m23s.**
- [ ] Assess & close: `turbo run build --dry=json` — full task graph (87 build tasks, 15 app/service targets).
- [ ] Assess & close: Inspected `scripts/dev/run-root-build.mjs`, `build-workspace.mjs`, `turbo-runner.mjs`, `run-next-subapp.mjs`, `launch/turbo.json`.
- [ ] Assess & close: Isolated double-build experiments in a throwaway cache dir to test warm-cache behavior.

### Phase 3 — Suggested order

- [ ] Assess & close: **Fix the lockfile/`rxjs` drift** (#2) — unblocks the build and repairs turbo's graph.
- [ ] Assess & close: **Make app targets writable** (#1) — the dominant rebuild win; validate Next determinism on one app first.
- [ ] Assess & close: **Move the local cache off `/tmp`** (#3) — one-line default change, survives reboots.
- [ ] Assess & close: **Persist `.next/cache`** (#5) — faster single-app rebuilds.
- [ ] Assess & close: **Wire remote cache** (#4) — CI/team scale.
- [ ] Assess & close: **De-duplicate `turbo.json`** (#6) — hygiene.

### Phase 4 — Evidence appendix

- [ ] Assess & close: Cold build: `Elapsed (wall clock) 6:24.04`, `BUILD_EXIT=1`; phases front-end 2m6s / app-shell 1m46s / remaining-apps 2m28s (10 tasks, 0 cached, all failed).
- [ ] Assess & close: Cache after build: `/tmp/wa-aas-turbo/030b4058661a/cache` = 0 entries.
- [ ] Assess & close: Cache args observed (dry-run + live): `--cache=local:rw; app targets read-only`.
- [ ] Assess & close: `--filter=@wa-aas/{ui,realtime,mock-data,permissions} build` → `0 successful, 0 total` (broken graph).

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/CACHE_OPTIMIZATION_REPORT.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
