# Finance App — Production Readiness Index — Report

> Companion report for [`FINANCE_PRODUCTION_READINESS_INDEX.md`](../../../app-finance/FINANCE_PRODUCTION_READINESS_INDEX.md).

## Purpose / what it catalogs
A gap inventory (not a checklist) from a production-readiness assessment of `apps/finance-app`:
architecture map, a P0–P3 ranked list of remaining gaps (runtime posture unconfigured, no upstream
ingestion schedule, unproven failure-state UX, a blocked backend test, deferred promotion decisions
for preview routes, and low-risk cleanup items), plus cross-references to the actionable checklist
that tracks the real work. Serves anyone deciding whether finance-app is ready to go live and what's
left.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated assessment snapshot (dated "Generated 2026-06-08"), explicitly a companion
  to the checkbox-tracked checklist at `.agents/apps/Financescrolls/checklists/finance-production-readiness.md`.
  The batch's refresh/check commands are the generic index-integrity tooling, not a generator for
  this doc's content.

## Coverage & known gaps
Covers architecture layers, a ~85%-ready overall estimate, and 7 numbered gap items with concrete
remediation steps. It correctly defers the live burn-down record to the companion checklist rather
than duplicating checkbox state here — good separation. Risk: this snapshot is over a month old
(2026-06-08) relative to the current date (2026-07-11); items like "backend route-inventory test
blocked" or the P0 runtime-posture gap may have moved since — this pass did not re-verify against
the checklist or current backend state, so treat the P0/P1 status as possibly stale.

## How to use it
Reach for this when scoping finance-app release work or writing a go/no-go summary — it's the
narrative "why" behind the checklist's "what." Read the Gap Inventory section directly (it's short);
for current burn-down status, cross the referenced checklist (`FINANCE_DATA_READINESS_CHECKLIST.md`)
rather than trusting this doc's ~85% figure as current.
