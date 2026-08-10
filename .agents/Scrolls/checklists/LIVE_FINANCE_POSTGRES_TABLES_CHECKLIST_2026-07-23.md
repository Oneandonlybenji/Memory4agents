---
status: active
source-report: .agents/reports/app-finance/from-moved-docs/apps/finance-app/db/postgres-schema/live-finance-postgres-tables.md
source-basename: live-finance-postgres-tables.md
category: app-finance
lane: Financescrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36
queued-from: .agents/Scrolls/checklists-queue/LIVE_FINANCE_POSTGRES_TABLES_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# LIVE_FINANCE_POSTGRES_TABLES — execution checklist

Source report: `live-finance-postgres-tables.md` (`.agents/reports/app-finance/from-moved-docs/apps/finance-app/db/postgres-schema/live-finance-postgres-tables.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Live Finance Postgres Table Catalog — sections: finance_airtable_raw.account_payables; finance_airtable_raw.account_recivables; finance_airtable_raw.bank_accounts; finance_airtable_raw.base_fields; finance_airtable_raw.base_tables; finance_airtable_raw.cards; finance_airtable_raw.commissons; finance_airtable_raw.entity.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-finance/from-moved-docs/apps/finance-app/db/postgres-schema/live-finance-postgres-tables.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — finance_airtable_raw.account_payables

- [ ] Assess & close: Columns: 20

### Phase 3 — finance_airtable_raw.account_recivables

- [ ] Assess & close: Columns: 19

### Phase 4 — finance_airtable_raw.bank_accounts

- [ ] Assess & close: Columns: 50

### Phase 5 — finance_airtable_raw.base_fields

- [ ] Assess & close: Columns: 10

### Phase 6 — finance_airtable_raw.base_tables

- [ ] Assess & close: Columns: 8

### Phase 7 — finance_airtable_raw.cards

- [ ] Assess & close: Columns: 44

### Phase 8 — finance_airtable_raw.commissons

- [ ] Assess & close: Columns: 53

### Phase 9 — finance_airtable_raw.entity

- [ ] Assess & close: Columns: 25

### Phase 10 — finance_airtable_raw.expense_log

- [ ] Assess & close: Columns: 43

### Phase 11 — finance_airtable_raw.expense_source

- [ ] Assess & close: Columns: 29

### Phase 12 — finance_airtable_raw.income_log

- [ ] Assess & close: Columns: 58

### Phase 13 — finance_airtable_raw.income_source

- [ ] Assess & close: Columns: 27

### Phase 14 — finance_airtable_raw.ledger

- [ ] Assess & close: Columns: 25

### Phase 15 — finance_airtable_raw.payment_issues

- [ ] Assess & close: Columns: 43

### Phase 16 — finance_airtable_raw.payment_processors

- [ ] Assess & close: Columns: 32

### Phase 17 — public.finance_alerts

- [ ] Assess & close: Columns: 9

### Phase 18 — public.finance_bank_accounts

- [ ] Assess & close: Columns: 14

### Phase 19 — public.finance_cash_flow_periods

- [ ] Assess & close: Columns: 11

### Phase 20 — public.finance_currency_balances

- [ ] Assess & close: Columns: 6

### Phase 21 — public.finance_department_budgets

- [ ] Assess & close: Columns: 7

### Phase 22 — public.finance_employee_expenses

- [ ] Assess & close: Columns: 24

### Phase 23 — public.finance_expense_approval_events

- [ ] Assess & close: Columns: 10

### Phase 24 — public.finance_report_exports

- [ ] Assess & close: Columns: 18

### Phase 25 — public.finance_reporting_snapshots

- [ ] Assess & close: Columns: 36

### Phase 26 — public.finance_transactions

- [ ] Assess & close: Columns: 13

### Phase 27 — public.finance_vendor_contacts

- [ ] Assess & close: Columns: 9

### Phase 28 — public.finance_vendor_contracts

- [ ] Assess & close: Columns: 10

### Phase 29 — public.finance_vendor_details

- [ ] Assess & close: Columns: 5

### Phase 30 — public.finance_vendor_invoices

- [ ] Assess & close: Columns: 9

### Phase 31 — public.finance_vendor_licenses

- [ ] Assess & close: Columns: 6

### Phase 32 — public.finance_vendor_spend_history

- [ ] Assess & close: Columns: 8

### Phase 33 — public.finance_vendor_tags

- [ ] Assess & close: Columns: 3

### Phase 34 — public.finance_vendor_trends

- [ ] Assess & close: Columns: 6

### Phase 35 — public.finance_vendors

- [ ] Assess & close: Columns: 12

### Phase 36 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-finance/from-moved-docs/apps/finance-app/db/postgres-schema/live-finance-postgres-tables.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
