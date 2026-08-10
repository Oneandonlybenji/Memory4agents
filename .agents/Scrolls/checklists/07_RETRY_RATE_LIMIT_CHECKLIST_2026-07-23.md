---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/07-retry-rate-limit.md
source-basename: 07-retry-rate-limit.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/07_RETRY_RATE_LIMIT_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# 07_RETRY_RATE_LIMIT — execution checklist

Source report: `07-retry-rate-limit.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/07-retry-rate-limit.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — retry / rate-limit.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/07-retry-rate-limit.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Document and test the fail-open vs fail-closed behavior of **Fixed-window API rate limiter** when the counter store is unavailable
- [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
- [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
- [ ] Consider jitter to avoid thundering-herd on synchronized retries
- [ ] Locate or create the test that covers **Fixed-window API rate limiter**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Document and test the fail-open vs fail-closed behavior of **Webhook exponential backoff** when the counter store is unavailable
- [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
- [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
- [ ] Consider jitter to avoid thundering-herd on synchronized retries
- [ ] Locate or create the test that covers **Webhook exponential backoff**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Document and test the fail-open vs fail-closed behavior of **AI generation rate-limit + backpressure** when the counter store is unavailable
- [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
- [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
- [ ] Consider jitter to avoid thundering-herd on synchronized retries
- [ ] Locate or create the test that covers **AI generation rate-limit + backpressure**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Document and test the fail-open vs fail-closed behavior of **Signing failed-attempt lockout** when the counter store is unavailable
- [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path
- [ ] Test the exact boundary: request N allowed, N+1 denied, retry-after value correct
- [ ] Consider jitter to avoid thundering-herd on synchronized retries
- [ ] Locate or create the test that covers **Signing failed-attempt lockout**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Document and test the fail-open vs fail-closed behavior of **Conversation-control cooldown windows** when the counter store is unavailable
- [ ] Assert backoff is capped and lockout/cooldown windows have a defined reset path

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/07-retry-rate-limit.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
