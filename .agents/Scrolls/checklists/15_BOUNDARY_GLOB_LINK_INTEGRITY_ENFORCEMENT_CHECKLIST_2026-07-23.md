---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/15-boundary-glob-link-integrity-enforcement.md
source-basename: 15-boundary-glob-link-integrity-enforcement.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/15_BOUNDARY_GLOB_LINK_INTEGRITY_ENFORCEMENT_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# 15_BOUNDARY_GLOB_LINK_INTEGRITY_ENFORCEMENT — execution checklist

Source report: `15-boundary-glob-link-integrity-enforcement.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/15-boundary-glob-link-integrity-enforcement.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — boundary / glob / link-integrity enforcement.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/cto-move-9-boundary-rules-enforcement-checklist.md` — 9/25 done (36%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/15-boundary-glob-link-integrity-enforcement.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Add positive AND negative fixtures for **check-boundaries (glob→regex)** (a known violation must fail; a known-good path must pass)
- [ ] Pin the glob→regex semantics with tests: `*` (single segment) vs `**` (multi), anchoring, escaping
- [ ] Confirm the allowlist/baseline can't silently swallow new violations (test a fresh violation is caught)
- [ ] If a sibling impl exists, add a parity test so the two matchers agree
- [ ] RISK: glob→regex is reimplemented ~3× with subtly different `*`/`**` handling — add a cross-impl parity test or consolidate behind one helper
- [ ] Locate or create the test that covers **check-boundaries (glob→regex)**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add positive AND negative fixtures for **check-boundaries-yml (dup impl)** (a known violation must fail; a known-good path must pass)
- [ ] Pin the glob→regex semantics with tests: `*` (single segment) vs `**` (multi), anchoring, escaping
- [ ] Confirm the allowlist/baseline can't silently swallow new violations (test a fresh violation is caught)
- [ ] If a sibling impl exists, add a parity test so the two matchers agree
- [ ] RISK: glob→regex is reimplemented ~3× with subtly different `*`/`**` handling — add a cross-impl parity test or consolidate behind one helper
- [ ] Locate or create the test that covers **check-boundaries-yml (dup impl)**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add positive AND negative fixtures for **check-backend-boundaries** (a known violation must fail; a known-good path must pass)
- [ ] Pin the glob→regex semantics with tests: `*` (single segment) vs `**` (multi), anchoring, escaping
- [ ] Confirm the allowlist/baseline can't silently swallow new violations (test a fresh violation is caught)
- [ ] If a sibling impl exists, add a parity test so the two matchers agree
- [ ] RISK: glob→regex is reimplemented ~3× with subtly different `*`/`**` handling — add a cross-impl parity test or consolidate behind one helper
- [ ] Locate or create the test that covers **check-backend-boundaries**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Add positive AND negative fixtures for **check-app-service-boundaries** (a known violation must fail; a known-good path must pass)
- [ ] Pin the glob→regex semantics with tests: `*` (single segment) vs `**` (multi), anchoring, escaping
- [ ] Confirm the allowlist/baseline can't silently swallow new violations (test a fresh violation is caught)
- [ ] If a sibling impl exists, add a parity test so the two matchers agree
- [ ] RISK: glob→regex is reimplemented ~3× with subtly different `*`/`**` handling — add a cross-impl parity test or consolidate behind one helper
- [ ] Locate or create the test that covers **check-app-service-boundaries**; confirm it runs in the owning package's test suite

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/15-boundary-glob-link-integrity-enforcement.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
