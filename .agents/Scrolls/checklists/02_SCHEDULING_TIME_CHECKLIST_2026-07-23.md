---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/02-scheduling-time.md
source-basename: 02-scheduling-time.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/02_SCHEDULING_TIME_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# 02_SCHEDULING_TIME — execution checklist

Source report: `02-scheduling-time.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/02-scheduling-time.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — scheduling / time.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/02-scheduling-time.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Confirm **Recurring task scheduler (RRULE-like)** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
- [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
- [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
- [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
- [ ] Locate or create the test that covers **Recurring task scheduler (RRULE-like)**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **Cron evaluator + occurrence enumeration** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
- [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
- [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
- [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
- [ ] RISK: a second simplified-cron impl exists (tech-app ↔ project-management-app) — consolidate to one canonical parser or document why two exist, and share the test suite
- [ ] Locate or create the test that covers **Cron evaluator + occurrence enumeration**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **Cron scheduler (dup)** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
- [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
- [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
- [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
- [ ] RISK: a second simplified-cron impl exists (tech-app ↔ project-management-app) — consolidate to one canonical parser or document why two exist, and share the test suite
- [ ] Locate or create the test that covers **Cron scheduler (dup)**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **Planning-pressure signal computation** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
- [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
- [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
- [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
- [ ] Locate or create the test that covers **Planning-pressure signal computation**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/02-scheduling-time.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
