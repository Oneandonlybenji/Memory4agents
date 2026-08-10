# SOC 1 Out-Of-Scope Memo

> Status: Approved internal scope gate, not an audit opinion.
> Date: 2026-06-15
> Owner: WA-AAS control owner
> Scope reviewed: WA-AAS monorepo finance surfaces, finance service tools, module catalog, and SOC readiness checklist evidence.

## Decision

SOC 1 remains out of scope for WA-AAS as of 2026-06-15.

The reviewed repo evidence does not show that WA-AAS is a customer financial-statement system of record or that WA-AAS processes customer transactions used for customer ICFR assertions. The finance surfaces reviewed are internal/transitional finance reporting, personal tax prep preview, expense/report workflows, provider-neutral card-program controls, local token-spend billing artifacts, credit allocation optimization, and spreadsheet formula compilation.

## Applicability Gate

| Gate | Decision | Evidence |
| --- | --- | --- |
| Customer contract, procurement request, or auditor request requires SOC 1 | Not identified in repo evidence | `rg -uu -n "SOC 1\|SOC1\|ICFR\|Scope Gate\|Checklist 2" .` only located the readiness assessment section; no external customer contract or auditor demand was identified in the reviewed repo evidence. |
| WA-AAS processes transactions customers rely on for their own financial statements | No | Finance app readiness states the app remains transitional and still has external production/staging and scheduled ingestion gaps: `apps/finance-app/FINANCE_DATA_READINESS_CHECKLIST.md`. |
| WA-AAS performs money movement, payouts, disbursements, payment processing, payroll, tax reporting, claims processing, or billing on behalf of customers | No customer-on-behalf-of path identified | Finance controller/service expose internal authenticated finance APIs, preview tax workspace actions, report exports, and provider-neutral card controls: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceController.kt`, `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceService.kt`. |
| Customer-facing WA-AAS reports are source evidence for customer ICFR assertions | No | Available finance reports are authenticated app exports over WA-AAS finance snapshots/expenses/card data and are transitional or preview-gated, not documented as customer ICFR source reports: `apps/finance-app/FINANCE_DATA_READINESS_CHECKLIST.md`, `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceService.kt`. |
| Finance service tools post ledger/invoice/payment data to an external customer system of record | No | `bill-boy`, `token-manager`, and `front-man` smoke tests passed and write local artifacts/reports under temp output directories; no external money movement or customer ledger posting was exercised. |

## Evidence Commands

Completed on 2026-06-15:

```text
node services/finance/bill-boy/scripts/smoke-test.js
bill-boy smoke test passed

node services/finance/token-manager/scripts/smoke-test.js
token-manager smoke test passed

node services/finance/front-man/scripts/smoke-test.js
front-man smoke test passed

node services/finance/spreadsheet_2_Logic/scripts/smoke-test.js
spreadsheet_2_Logic smoke test passed
```

## Product Triggers For Re-Review

Re-open SOC 1 scoping before any of these changes ship:

- A customer contract, procurement request, or auditor asks for SOC 1.
- WA-AAS becomes the system of record for customer financial-statement transactions.
- WA-AAS initiates, settles, disburses, pays out, processes payroll, processes claims, or files tax reports on behalf of customers.
- WA-AAS customer reports are marketed or contractually relied on as customer ICFR source evidence.
- Finance card, ledger, invoice, payment-processor, billing, tax, or report-export features are promoted from internal/preview/transitional posture into customer production transaction processing.

## Conditional SOC 1 Work

Because the applicability gate is negative, the SOC 1 finance-system production gate, transaction-processing controls, SOC 1 ITGC dependencies, and SOC 1 evidence window are not started. If a trigger above fires, the next step is a CPA scoping call and a SOC 1 control matrix before Type I or Type II readiness work.
