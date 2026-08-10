---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/11-parsing-tokenizing-state-machine.md
source-basename: 11-parsing-tokenizing-state-machine.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/11_PARSING_TOKENIZING_STATE_MACHINE_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# 11_PARSING_TOKENIZING_STATE_MACHINE — execution checklist

Source report: `11-parsing-tokenizing-state-machine.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/11-parsing-tokenizing-state-machine.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — parsing / tokenizing / state machine.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/11-parsing-tokenizing-state-machine.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Add malformed/adversarial input tests for **TS→Kotlin model generator / TS inventory parser** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
- [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
- [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
- [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
- [ ] Locate or create the test that covers **TS→Kotlin model generator / TS inventory parser**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add malformed/adversarial input tests for **Webhook endpoint SSRF URL/IP parser** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
- [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
- [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
- [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
- [ ] Locate or create the test that covers **Webhook endpoint SSRF URL/IP parser**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add malformed/adversarial input tests for **Automation side-effect update parser** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
- [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
- [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
- [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
- [ ] Locate or create the test that covers **Automation side-effect update parser**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add malformed/adversarial input tests for **Signing session lifecycle FSM** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
- [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting
- [ ] For untrusted input (URLs, webhooks, LLM output): add a fuzz or property test
- [ ] Pin behavior with golden vectors if a sibling impl exists in another language (cross-language parity)
- [ ] Locate or create the test that covers **Signing session lifecycle FSM**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add malformed/adversarial input tests for **Copy generation / AI data-URL field parsers** (truncated, oversized, injection, unexpected tokens) — must not throw uncaught
- [ ] Enumerate the grammar/state transitions and test each, including illegal transitions rejecting

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/11-parsing-tokenizing-state-machine.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
