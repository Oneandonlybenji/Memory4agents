# Finance — Builders / Workflows / Nodes Checklist

Created: 2026-07-10 · App: finance-app
Strategy: `.agents/knowledge-base/Scrolls/strategies/builders-workflows-nodes-consolidation-strategy-2026-07-10.md`
Report: `.agents/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md` (systems A27–A28)

## A27 — Accounting Adjustment Workflow (partial: schema + read plumbing, NO UI)
- [ ] Decide: build a UI surface for the prepare→review→approve→post stage machine, or explicitly defer and mark the schema as reserved
- [ ] `useFinanceAdjustments` (`src/features/finance/hooks/useFinanceQueries.ts`) is defined but consumed by ZERO components — wire it into a page or remove until needed
- [ ] Add a write / stage-transition endpoint — the `accountAdjustments` contract (`apps/app-shell-app/contracts/finance/src/api-contract.ts`) is read-only today
- [ ] Prove the real-data path — only the lab seed (`buildLabFinanceAdjustments`, `sourceSystem: "lab-seed-finance-adjustment-workflows"`) has been observed
- [ ] Reference schema: `db/postgres-schema/3004_finance_070_finance_adjustment_workflows.sql` (tables `finance_accounting_adjustments` / `_lines` / `_events`)

## A28 — Employee Expense Approval Workflow (real, lab-seed fallback)
- [ ] Verify live-vs-seed runtime flags — `approvals.tsx` uses real `POST /finance/employees/expenses` + `PUT /finance/approvals/{id}` behind `useShellWriteActionGuard`, but falls back to `buildLabFinanceEmployees` in dev/lab
- [ ] Confirm this is intentionally a fixed two-step approval (not a user-configurable builder) — no action needed if so; document the decision
- [ ] Reference schema: `db/postgres-schema/3004_finance_020_finance_workflows.sql`
