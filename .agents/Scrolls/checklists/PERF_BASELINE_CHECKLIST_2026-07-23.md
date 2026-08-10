---
status: active
source-report: .agents/reports/frontend-and-design/PERF_BASELINE.md
source-basename: PERF_BASELINE.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/PERF_BASELINE_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# PERF_BASELINE — execution checklist

Source report: `PERF_BASELINE.md` (`.agents/reports/frontend-and-design/PERF_BASELINE.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** PERF_BASELINE.md — Phase 1 measurement (the gate) — sections: Runtime — TS/JS batch pipelines (measured); Phase 0 results — DB foreign-key indexes (applied); Phase 2 results (applied); Gate verdicts; Build / CI baseline (measured); Kotlin runtime latency — NOT measured (needs a running stack); How to read this going forward.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/PERF_BASELINE.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Phase 0 results — DB foreign-key indexes (applied)

- [ ] Assess & close: **app-shell** `V121__add_finance_card_fk_indexes.sql` —
- [ ] Assess & close: **chat-gateway** `V125__add_crm_creative_fk_indexes.sql` —

### Phase 3 — Phase 2 results (applied)

- [ ] Assess & close: `compactObject` rewritten from `Object.entries().filter() ->
- [ ] Assess & close: `crmContext` (pipeline.js): hoisted the `refFields` `Set` to module scope

### Phase 4 — Build / CI baseline (measured)

- [ ] Assess & close: `turbo run build --dry=json`: **87 packages, 87 build tasks, 100% cache MISS**
- [ ] Assess & close: **BLOCKER found — lockfile drift breaks filtered/affected builds.** Any
- [ ] Assess & close: `./gradlew :help` (cold daemon start + config): **10.8 s**.
- [ ] Assess & close: **Cold `compileKotlin`** (KSP + ~900 `.kt`, incl. `:app-shell` subproject):
- [ ] Assess & close: **Warm / incremental re-run: ❌ FAILS (not just a cache miss).** The second

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/PERF_BASELINE.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
