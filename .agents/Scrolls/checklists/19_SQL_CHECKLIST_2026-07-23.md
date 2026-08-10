---
status: active
source-report: .agents/reports/strategy-and-assessments/algorithms-by-category/19-sql.md
source-basename: 19-sql.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/19_SQL_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# 19_SQL — execution checklist

Source report: `19-sql.md` (`.agents/reports/strategy-and-assessments/algorithms-by-category/19-sql.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Hardening — SQL.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/19-sql.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Confirm **User access-membership backfill (chained CTEs)** is idempotent / re-runnable (ON CONFLICT, NOT EXISTS anti-joins) and test double-application
- [ ] Run against an ephemeral Postgres with representative fixtures — assert row-level outcomes, not just "it parsed"
- [ ] For RLS: add a test proving a foreign-tenant actor is denied (not just that the policy exists)
- [ ] Document the derivation/backfill assumptions and the rollback story
- [ ] Locate or create the test that covers **User access-membership backfill (chained CTEs)**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **RBAC permission set-diff (JSONB WITH ORDINALITY)** is idempotent / re-runnable (ON CONFLICT, NOT EXISTS anti-joins) and test double-application
- [ ] Run against an ephemeral Postgres with representative fixtures — assert row-level outcomes, not just "it parsed"
- [ ] For RLS: add a test proving a foreign-tenant actor is denied (not just that the policy exists)
- [ ] Document the derivation/backfill assumptions and the rollback story
- [ ] Locate or create the test that covers **RBAC permission set-diff (JSONB WITH ORDINALITY)**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **Generated FTS tsvector column** is idempotent / re-runnable (ON CONFLICT, NOT EXISTS anti-joins) and test double-application
- [ ] Run against an ephemeral Postgres with representative fixtures — assert row-level outcomes, not just "it parsed"
- [ ] For RLS: add a test proving a foreign-tenant actor is denied (not just that the policy exists)
- [ ] Document the derivation/backfill assumptions and the rollback story
- [ ] Locate or create the test that covers **Generated FTS tsvector column**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Confirm **RLS multi-tenant scoping predicates** is idempotent / re-runnable (ON CONFLICT, NOT EXISTS anti-joins) and test double-application
- [ ] Run against an ephemeral Postgres with representative fixtures — assert row-level outcomes, not just "it parsed"
- [ ] For RLS: add a test proving a foreign-tenant actor is denied (not just that the policy exists)
- [ ] Document the derivation/backfill assumptions and the rollback story
- [ ] Locate or create the test that covers **RLS multi-tenant scoping predicates**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/19-sql.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
