---
status: active
source-report: .agents/reports/app-finance/from-moved-docs/apps/finance-app/db/airtable-raw-postgres/live-finance-airtable-fields.md
source-basename: live-finance-airtable-fields.md
category: app-finance
lane: Financescrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15
queued-from: .agents/Scrolls/checklists-queue/LIVE_FINANCE_AIRTABLE_FIELDS_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# LIVE_FINANCE_AIRTABLE_FIELDS — execution checklist

Source report: `live-finance-airtable-fields.md` (`.agents/reports/app-finance/from-moved-docs/apps/finance-app/db/airtable-raw-postgres/live-finance-airtable-fields.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Live Finance Airtable Field Catalog — sections: Account Payables (tblYKANL0YbWmovfd); Account Recivables (tblXGqG0k50sIcqNT); Bank Accounts (tblKnfqizsTGdbvuf); Cards (tblQMA8QRxarbeAvX); Commissons (tblk3pZnkrLrJnioY); Entity (tblhN2xTdZzuK0J3q); Expense - Log (tblomTf98CfG55Mqc); Expense - Source (tbl1wrsChesCZvJ03).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-finance/from-moved-docs/apps/finance-app/db/airtable-raw-postgres/live-finance-airtable-fields.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Account Payables (tblYKANL0YbWmovfd)

- [ ] Assess & close: Slug: `account_payables`
- [ ] Assess & close: Postgres table: `account_payables`
- [ ] Assess & close: Primary field ID: `fld0i0GFvoeVwiFj6`
- [ ] Assess & close: Fields: 17
- [ ] Assess & close: Records: 3

### Phase 3 — Account Recivables (tblXGqG0k50sIcqNT)

- [ ] Assess & close: Slug: `account_recivables`
- [ ] Assess & close: Postgres table: `account_recivables`
- [ ] Assess & close: Primary field ID: `fldZeQzUPv3rS6ARM`
- [ ] Assess & close: Fields: 16
- [ ] Assess & close: Records: 1

### Phase 4 — Bank Accounts (tblKnfqizsTGdbvuf)

- [ ] Assess & close: Slug: `bank_accounts`
- [ ] Assess & close: Postgres table: `bank_accounts`
- [ ] Assess & close: Primary field ID: `fldnDuiThVSs8wmtR`
- [ ] Assess & close: Fields: 47
- [ ] Assess & close: Records: 9

### Phase 5 — Cards (tblQMA8QRxarbeAvX)

- [ ] Assess & close: Slug: `cards`
- [ ] Assess & close: Postgres table: `cards`
- [ ] Assess & close: Primary field ID: `fldgLgnbRbBWnC5dl`
- [ ] Assess & close: Fields: 41
- [ ] Assess & close: Records: 7

### Phase 6 — Commissons (tblk3pZnkrLrJnioY)

- [ ] Assess & close: Slug: `commissons`
- [ ] Assess & close: Postgres table: `commissons`
- [ ] Assess & close: Primary field ID: `fldSwYXdBl7XSn4KG`
- [ ] Assess & close: Fields: 50
- [ ] Assess & close: Records: 1

### Phase 7 — Entity (tblhN2xTdZzuK0J3q)

- [ ] Assess & close: Slug: `entity`
- [ ] Assess & close: Postgres table: `entity`
- [ ] Assess & close: Primary field ID: `fldgLCoP1eOh2omck`
- [ ] Assess & close: Fields: 22
- [ ] Assess & close: Records: 3

### Phase 8 — Expense - Log (tblomTf98CfG55Mqc)

- [ ] Assess & close: Slug: `expense_log`
- [ ] Assess & close: Postgres table: `expense_log`
- [ ] Assess & close: Primary field ID: `fldoGE7GXVeTaqwSI`
- [ ] Assess & close: Fields: 40
- [ ] Assess & close: Records: 37

### Phase 9 — Expense - Source (tbl1wrsChesCZvJ03)

- [ ] Assess & close: Slug: `expense_source`
- [ ] Assess & close: Postgres table: `expense_source`
- [ ] Assess & close: Primary field ID: `fld6qxiWF6yQdxEXA`
- [ ] Assess & close: Fields: 26
- [ ] Assess & close: Records: 54

### Phase 10 — Income - Log (tblCyzZpL5dqB2fdR)

- [ ] Assess & close: Slug: `income_log`
- [ ] Assess & close: Postgres table: `income_log`
- [ ] Assess & close: Primary field ID: `fldYB1E2KhTTiWO87`
- [ ] Assess & close: Fields: 55
- [ ] Assess & close: Records: 54

### Phase 11 — Income - Source (tbl1BsEVShZxymkTy)

- [ ] Assess & close: Slug: `income_source`
- [ ] Assess & close: Postgres table: `income_source`
- [ ] Assess & close: Primary field ID: `fldMhW5p2ZEonmDFL`
- [ ] Assess & close: Fields: 24
- [ ] Assess & close: Records: 11

### Phase 12 — Ledger (tbl5Z5l8Bn9rFv7ZX)

- [ ] Assess & close: Slug: `ledger`
- [ ] Assess & close: Postgres table: `ledger`
- [ ] Assess & close: Primary field ID: `fldZROzzn4wBLqCJw`
- [ ] Assess & close: Fields: 22
- [ ] Assess & close: Records: 3

### Phase 13 — Payment Issues (tblTZD1rDI5R83WH7)

- [ ] Assess & close: Slug: `payment_issues`
- [ ] Assess & close: Postgres table: `payment_issues`
- [ ] Assess & close: Primary field ID: `fldbo48YIh0ltVQ8Y`
- [ ] Assess & close: Fields: 40
- [ ] Assess & close: Records: 1

### Phase 14 — Payment Processors (tblDy3wopXph8G1hG)

- [ ] Assess & close: Slug: `payment_processors`
- [ ] Assess & close: Postgres table: `payment_processors`
- [ ] Assess & close: Primary field ID: `fldD6m1XVy6kxvfvb`
- [ ] Assess & close: Fields: 29
- [ ] Assess & close: Records: 13

### Phase 15 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-finance/from-moved-docs/apps/finance-app/db/airtable-raw-postgres/live-finance-airtable-fields.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
