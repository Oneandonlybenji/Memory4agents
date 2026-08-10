---
status: active
source-report: .agents/reports/app-finance/FINANCE_APP_SURFACES_REVIEW_2026-06-25.md
source-basename: FINANCE_APP_SURFACES_REVIEW_2026-06-25.md
category: app-finance
lane: Financescrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/FINANCE_APP_SURFACES_REVIEW_2026_06_25_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# FINANCE_APP_SURFACES_REVIEW_2026_06_25 — execution checklist

Source report: `FINANCE_APP_SURFACES_REVIEW_2026-06-25.md` (`.agents/reports/app-finance/FINANCE_APP_SURFACES_REVIEW_2026-06-25.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Finance App Surfaces Review - 2026-06-25 — sections: Scope; Current Verdict; Surface Inventory; Findings; Proof Run; Recommended Finish Order.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-finance/FINANCE_APP_SURFACES_REVIEW_2026-06-25.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Recommended Finish Order

- [ ] Assess & close: Resolve the approvals/reports promotion mismatch: either promote the matching API contracts with proof or return those web routes to preview.
- [ ] Assess & close: Run live Finance smoke against a real session and record `/backend/finance/status` with integrated, non-stale snapshot data.
- [ ] Assess & close: Run card-management live proof with row counts, provider webhook evidence, RBAC/audit rows, and no-PAN browser artifact checks.
- [ ] Assess & close: Keep `/finance/taxes` preview-only until the compliance/provider and document-retention decisions are explicit.
- [ ] Assess & close: Audit the migrated sandbox-finance pages one by one and either connect them to App Shell finance APIs or leave them preview/hidden with seeded labels.
- [ ] Assess & close: Reconcile finance schema-pack mirror drift against backend migrations before using schema packs as proof artifacts.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-finance/FINANCE_APP_SURFACES_REVIEW_2026-06-25.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
