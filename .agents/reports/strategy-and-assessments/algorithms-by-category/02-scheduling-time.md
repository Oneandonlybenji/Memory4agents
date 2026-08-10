# Algorithm Hardening — scheduling / time

**Generated:** 2026-07-10 · **Category 2/19** · **6 algorithms · 44 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category scheduling-time`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Time is the classic bug farm: timezones, DST transitions, month lengths, and leap years. Every scheduler must be tested against a fixed clock (never wall-clock in the algorithm) and exercised across boundary dates.

---

### Recurring task scheduler (RRULE-like)

- **Location:** `services/project-management/.../ProjectRecurringTaskScheduler.kt:198` · **Layer:** svc
- **Strategy:** Bring **Recurring task scheduler (RRULE-like)** to the scheduling / time hardening bar below.
- **Checklist:**
  - [ ] Confirm **Recurring task scheduler (RRULE-like)** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
  - [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
  - [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
  - [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
  - [ ] Locate or create the test that covers **Recurring task scheduler (RRULE-like)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Cron evaluator + occurrence enumeration

- **Location:** `apps/project-management-app/src/app/lib/recurringSchedule.ts:31` · **Layer:** app
- **Strategy:** Bring **Cron evaluator + occurrence enumeration** to the scheduling / time hardening bar below.
- **Checklist:**
  - [ ] Confirm **Cron evaluator + occurrence enumeration** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
  - [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
  - [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
  - [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
  - [ ] RISK: a second simplified-cron impl exists (tech-app ↔ project-management-app) — consolidate to one canonical parser or document why two exist, and share the test suite
  - [ ] Locate or create the test that covers **Cron evaluator + occurrence enumeration**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Cron scheduler (dup)

- **Location:** `apps/tech-app/src/lib/cronScheduler.ts:36` · **Layer:** app
- **Strategy:** Bring **Cron scheduler (dup)** to the scheduling / time hardening bar below.
- **Checklist:**
  - [ ] Confirm **Cron scheduler (dup)** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
  - [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
  - [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
  - [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
  - [ ] RISK: a second simplified-cron impl exists (tech-app ↔ project-management-app) — consolidate to one canonical parser or document why two exist, and share the test suite
  - [ ] Locate or create the test that covers **Cron scheduler (dup)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Planning-pressure signal computation

- **Location:** `apps/project-management-app/src/app/logic/planningPressure.ts:71` · **Layer:** app
- **Strategy:** Bring **Planning-pressure signal computation** to the scheduling / time hardening bar below.
- **Checklist:**
  - [ ] Confirm **Planning-pressure signal computation** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
  - [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
  - [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
  - [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
  - [ ] Locate or create the test that covers **Planning-pressure signal computation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Google all-day date parsing

- **Location:** `apps/creative-app/.../useCreativeGoogleCalendar.ts:22` · **Layer:** app
- **Strategy:** Bring **Google all-day date parsing** to the scheduling / time hardening bar below.
- **Checklist:**
  - [ ] Confirm **Google all-day date parsing** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
  - [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
  - [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
  - [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
  - [ ] Locate or create the test that covers **Google all-day date parsing**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Fixed-timestep render loop

- **Location:** `libraries/game/client-engine/src/core/render-loop.ts:60` · **Layer:** lib
- **Strategy:** Bring **Fixed-timestep render loop** to the scheduling / time hardening bar below.
- **Checklist:**
  - [ ] Confirm **Fixed-timestep render loop** takes an injectable/fixed clock and never reads wall-clock time internally (determinism)
  - [ ] Add boundary tests: month-end (28/29/30/31), DST spring-forward & fall-back, year rollover, leap day
  - [ ] Test the empty/degenerate cadence (no allowed days, interval 0, past end-date) fails safe
  - [ ] Document the timezone contract (UTC vs local) and the day-of-week/day-of-month anchor rules
  - [ ] Locate or create the test that covers **Fixed-timestep render loop**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change
