---
status: active
source-report: .agents/reports/checklists/CHECKLIST_RYG_24-7_STRATEGY.md
source-basename: CHECKLIST_RYG_24-7_STRATEGY.md
category: checklists
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/CHECKLIST_RYG_24_7_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CHECKLIST_RYG_24_7_STRATEGY — execution checklist

Source report: `CHECKLIST_RYG_24-7_STRATEGY.md` (`.agents/reports/checklists/CHECKLIST_RYG_24-7_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Checklist RYG — 24/7 Agent Strategy & Schedule — sections: 1. The pieces (source of truth); 2. RYG → cadence mapping; 3. The schedule; 4. Runtime — both, by design; 5. Guardrails; 6. Operating it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/checklists/CHECKLIST_RYG_24-7_STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 2. RYG → cadence mapping

- [ ] Assess & close: 🔴 **Red** (never touched) → grouped into roadmap milestones M1–M5. Surfaced by
- [ ] Assess & close: 🟡 **Yellow** (in-flight) → "Roadmap 1 – active" (edited <7d) + 5 work categories.
- [ ] Assess & close: 🟢 **Green** (done) → archived. The **daily/monthly** `--archive` pass sweeps

### Phase 3 — 5. Guardrails

- [ ] Assess & close: **Plan + report only by default.** No commits, no merges, no product-code edits
- [ ] Assess & close: **Refresh is the gate.** If `checklists:refresh` fails, the cycle aborts before
- [ ] Assess & close: **Best-effort forecasts.** A failing forecast step is logged to the digest and
- [ ] Assess & close: **Append-only history.** Every run leaves a dated entry in the digest, so 24/7
- [ ] Assess & close: **Token awareness.** `checklists:claude` reads usage/reset env and targets ~50%

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/checklists/CHECKLIST_RYG_24-7_STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
