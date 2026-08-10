---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/18-color-physics-simulation-other.md
source-basename: 18-color-physics-simulation-other.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/18_COLOR_PHYSICS_SIMULATION_OTHER_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# 18_COLOR_PHYSICS_SIMULATION_OTHER — execution checklist

Source report: `18-color-physics-simulation-other.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/18-color-physics-simulation-other.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — color / physics / simulation / other.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/18-color-physics-simulation-other.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Add NaN/Inf guards and a test that **Replenishment / reorder-point planner (MRP)** never emits non-finite output
- [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
- [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
- [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
- [ ] Locate or create the test that covers **Replenishment / reorder-point planner (MRP)**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add NaN/Inf guards and a test that **Telephony CIDR + number matching** never emits non-finite output
- [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
- [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
- [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
- [ ] Locate or create the test that covers **Telephony CIDR + number matching**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add NaN/Inf guards and a test that **Deterministic LCG RNG + weighted choice** never emits non-finite output
- [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
- [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
- [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
- [ ] Pin determinism with a seeded golden-sequence test (same seed → same stream) so replays/netcode stay reproducible
- [ ] Locate or create the test that covers **Deterministic LCG RNG + weighted choice**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add NaN/Inf guards and a test that **Game command runtime (forces/clamps)** never emits non-finite output
- [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
- [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
- [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
- [ ] Locate or create the test that covers **Game command runtime (forces/clamps)**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add NaN/Inf guards and a test that **Voice waveform / speech capture** never emits non-finite output

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/18-color-physics-simulation-other.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
