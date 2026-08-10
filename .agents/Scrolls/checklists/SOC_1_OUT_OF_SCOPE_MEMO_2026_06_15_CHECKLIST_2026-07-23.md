---
status: active
source-report: .agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md
source-basename: SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md
category: data-security-compliance
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15 — execution checklist

Source report: `SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md` (`.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** SOC 1 Out-Of-Scope Memo — sections: Decision; Applicability Gate; Evidence Commands; Product Triggers For Re-Review; Conditional SOC 1 Work.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Product Triggers For Re-Review

- [ ] Assess & close: A customer contract, procurement request, or auditor asks for SOC 1.
- [ ] Assess & close: WA-AAS becomes the system of record for customer financial-statement transactions.
- [ ] Assess & close: WA-AAS initiates, settles, disburses, pays out, processes payroll, processes claims, or files tax reports on behalf of customers.
- [ ] Assess & close: WA-AAS customer reports are marketed or contractually relied on as customer ICFR source evidence.
- [ ] Assess & close: Finance card, ledger, invoice, payment-processor, billing, tax, or report-export features are promoted from internal/preview/transitional posture into customer production transaction processing.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
