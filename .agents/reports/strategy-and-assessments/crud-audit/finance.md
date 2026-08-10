# Finance-App CRUD Audit (UI → DB matrix)

**Legend:** ✅ full UI-to-DB · 🟡 backend-only (no UI trigger) · ❌ none

## Summary

The finance-app owns **77 distinct tables** (62 normalized in `apps/finance-app/db/postgres-schema/`, 15 raw in `apps/finance-app/db/airtable-raw-postgres/` under the `finance_airtable_raw` schema). The `~154` `CREATE TABLE` count in the brief is exactly **2×** because every table is re-declared in a `*_999_*-pack.sql` concat pack; deduped, there are 77. The owning backend is **not** `services/finance/` (that tree is JS/TS tooling + the snapshot sync scripts only) — all SQL-bearing Kotlin repositories live in the single aggregated Micronaut app at `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/` (`FinanceReadRepository`, `FinanceWriteRepository`, `FinanceCardRepository`, `FinanceTaxRepository`), exposed under `@Controller("/backend/finance")`. The frontend reaches them over HTTP via the contract in `apps/app-shell-app/contracts/finance/src/api-contract.ts` (`FINANCE_API_ENDPOINTS`), consumed by `apps/finance-app/src/features/finance/api.ts`.

Finance has a **raw → normalized split with no bridge**: the 15 raw tables are upserted only by the `sync:airtable` agent (`apps/finance-app/scripts/sync-airtable-to-finance.mjs`) and are never read by the Kotlin backend or the UI. The normalized reporting tables (vendors, transactions, balances, cash-flow, dept-budgets, alerts) are written **only** by the `PUT /backend/finance/snapshot` ingestion endpoint, which is called by the sync/ingestion script (`services/finance/db/personal-db/scripts/finance/ingest-snapshot.ts`), **not** by any UI code. Genuine UI-to-DB write paths exist only for **employee expenses, report exports, personal-tax workspaces/documents/items, and card lifecycle/spend-controls**.

**Headline gaps:** (1) Only **1 table has true full CRUD** (`finance_tax_form_outputs`). (2) **27 normalized tables** (the entire accounting/close/financial-statements/budget/forecast/journal/intercompany/entities stack) have a UI **read endpoint but no writer anywhere** — not in Kotlin, not in the snapshot payload, not in any seed SQL — so those screens render empty/aspirational data. (3) **`finance_cards` is backed by an in-memory sandbox store**, not a DB INSERT: issuing a card never persists a row; only status `UPDATE`s hit `finance_cards`. (4) The 15 raw tables are **orphan from the normalized backend** (zero Kotlin SQL references).

## CRUD matrix

### Normalized tables (`finance_*`, 62)

| Table | C | R | U | D | Notes |
| --- | --- | --- | --- | --- | --- |
| finance_alerts | 🟡 | ✅ | ❌ | ❌ | Written by snapshot PUT (sync); read via `/overview`. |
| finance_bank_accounts | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; read via `/accounts`. |
| finance_cash_flow_periods | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; read via `/cash-flow`. |
| finance_currency_balances | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; read via `/overview`/`/accounts`. |
| finance_department_budgets | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; read via `/overview`. |
| finance_transactions | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; read via `/overview`. |
| finance_vendors | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; read via `/vendors`. |
| finance_vendor_contacts | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; joined into `/vendors`. |
| finance_vendor_contracts | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; joined into `/vendors`. |
| finance_vendor_details | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; joined into `/vendors`. |
| finance_vendor_invoices | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; read via `/vendors`. |
| finance_vendor_licenses | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; joined into `/vendors`. |
| finance_vendor_spend_history | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; read via `/vendors`. |
| finance_vendor_tags | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; read via `/vendors`. |
| finance_vendor_trends | 🟡 | ✅ | ❌ | ❌ | Snapshot-fed; read via `/vendors`. |
| finance_reporting_snapshots | 🟡 | ✅ | ❌ | 🟡 | Written + pruned (DELETE) by snapshot ingestion; read across summary endpoints. No UI write/delete. |
| finance_accounting_adjustment_events | ❌ | ✅ | ❌ | ❌ | Read-only, **no writer anywhere** (`/accounting/adjustments`). |
| finance_accounting_adjustment_lines | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/adjustments`). |
| finance_accounting_adjustments | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/adjustments`). |
| finance_bank_reconciliation_exceptions | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/bank-reconciliation`). |
| finance_bank_reconciliation_matches | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/bank-reconciliation`). |
| finance_bank_reconciliations | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/bank-reconciliation`). |
| finance_budget_version_approvals | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/planning/budget-versions`). |
| finance_budget_version_lines | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/planning/budget-versions`). |
| finance_budget_versions | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/planning/budget-versions`). |
| finance_chart_accounts | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/roll-forward`). |
| finance_close_evidence_attachments | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/close`). |
| finance_close_periods | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/close`). |
| finance_close_signoffs | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/close`). |
| finance_close_task_dependencies | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/close`). |
| finance_close_tasks | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/close`). |
| finance_consolidation_adjustments | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/intercompany`). |
| finance_entities | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/intercompany`). |
| finance_entity_books | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/intercompany`). |
| finance_financial_statement_drilldowns | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/statements`). |
| finance_financial_statement_lines | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/statements`). |
| finance_financial_statements | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/statements`). |
| finance_forecast_assumption_sets | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/planning/forecast-assumptions`). |
| finance_forecast_driver_assumptions | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/planning/forecast-assumptions`). |
| finance_intercompany_balances | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/intercompany`). |
| finance_intercompany_eliminations | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/intercompany`). |
| finance_journal_entries | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/roll-forward`). |
| finance_journal_lines | ❌ | ✅ | ❌ | ❌ | Read-only, no writer (`/accounting/roll-forward`). |
| finance_employee_expenses | ✅ | ✅ | ✅ | ❌ | UI create (`POST /employees/expenses`) + review update (`PUT /approvals/{id}`); read `/employees`. No delete. |
| finance_expense_approval_events | ✅ | ✅ | ❌ | ❌ | Appended on UI expense review; read `/employees`. |
| finance_report_exports | ✅ | ✅ | ✅ | 🟡 | UI create (`POST /reports/exports`) + download; status UPDATE during generation; DELETE is backend cleanup only (no UI delete endpoint). |
| finance_cards | ❌ | ✅ | ✅ | ❌ | **In-memory sandbox**: `issueCard` appends to a Kotlin map, never INSERTs. Only status `UPDATE` (freeze/activate/expire/terminate/replace, UI) hits DB; read `/cards`. |
| finance_card_transactions | ❌ | ✅ | 🟡 | ❌ | No INSERT; UPDATE on settlement via authorization/webhook (backend, no UI); read `/cards`. |
| finance_card_spend_controls | ✅ | ✅ | ❌ | ✅ | `PUT /cards/{id}/spend-controls` (UI) replaces controls (DELETE+INSERT); read `/cards`. |
| finance_card_lifecycle_events | ✅ | ✅ | ❌ | ❌ | Appended on UI card lifecycle ops; read `/cards`/`/cards/operations`. |
| finance_card_audit_events | ✅ | ✅ | ❌ | ❌ | Appended on UI card ops; read `/cards/operations`. |
| finance_card_authorizations | 🟡 | ✅ | ❌ | ❌ | Written by `POST /card-authorizations` (no UI caller); read `/cards`. |
| finance_card_authorization_events | 🟡 | ✅ | ❌ | ❌ | Written by authorization flow (no UI); read `/cards`. |
| finance_card_webhook_events | 🟡 | ✅ | ❌ | ❌ | Written by `POST /cards/webhooks/{provider}` (provider webhook, no UI); read `/cards/operations`. |
| finance_tax_return_workspaces | ✅ | ✅ | ✅ | ❌ | UI create + review-status update; read `/taxes`. |
| finance_tax_documents | ✅ | ✅ | ✅ | ❌ | UI upload/create + update; read `/taxes`. |
| finance_tax_income_items | ✅ | ✅ | ❌ | ❌ | UI create (`POST /taxes/income-items`); read `/taxes`. |
| finance_tax_deductions_credits | ✅ | ✅ | ✅ | ❌ | UI create + update; read `/taxes`. |
| finance_tax_payments | ✅ | ✅ | ❌ | ❌ | UI create (`POST /taxes/payments`); read `/taxes`. |
| finance_tax_export_packets | ✅ | ✅ | ✅ | ❌ | UI create (`POST /taxes/exports`) + status update + download; read `/taxes`. |
| finance_tax_form_outputs | ✅ | ✅ | ✅ | ✅ | **Full CRUD** — written/updated/regenerated (DELETE) during UI-triggered tax export generation; read `/taxes`. |
| finance_tax_audit_events | ✅ | ✅ | ❌ | ❌ | Appended on UI tax ops; read `/taxes`. |

### Raw tables (`finance_airtable_raw.*`, 15) — sync-only / orphan from normalized backend

All 15 are upserted by the `sync:airtable` agent (`apps/finance-app/scripts/sync-airtable-to-finance.mjs`, dynamic SQL). **Zero** Kotlin SQL references and **no** UI trigger. They are not read by the normalized backend or the finance UI (no raw→normalized bridge).

| Table | C | R | U | D | Notes |
| --- | --- | --- | --- | --- | --- |
| finance_airtable_raw.account_payables | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan from app/backend. |
| finance_airtable_raw.account_recivables | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan. |
| finance_airtable_raw.bank_accounts | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan. |
| finance_airtable_raw.base_fields | 🟡 | 🟡 | 🟡 | ❌ | Airtable metadata; sync only; orphan. |
| finance_airtable_raw.base_tables | 🟡 | 🟡 | 🟡 | ❌ | Airtable metadata; sync only; orphan. |
| finance_airtable_raw.cards | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan. |
| finance_airtable_raw.commissons | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan (note: misspelled source name). |
| finance_airtable_raw.entity | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan. |
| finance_airtable_raw.expense_log | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan. |
| finance_airtable_raw.expense_source | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan. |
| finance_airtable_raw.income_log | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan. |
| finance_airtable_raw.income_source | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan. |
| finance_airtable_raw.ledger | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan. |
| finance_airtable_raw.payment_issues | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan. |
| finance_airtable_raw.payment_processors | 🟡 | 🟡 | 🟡 | ❌ | Sync upsert only; orphan. |

## Gaps & observations

- **Full CRUD: 1 table.** Only `finance_tax_form_outputs` has all four ops UI-reachable. The personal-tax feature area is by far the most complete UI-to-DB surface (workspaces, documents, income items, deductions/credits, payments, export packets, form outputs, audit events — all UI-created).

- **Read-only with no writer: 27 tables.** The entire accounting/close/financial-statements/budget/forecast/journal/intercompany/entities stack has a GET endpoint and `FinanceReadRepository` SELECTs, but **nothing writes them** — not Kotlin, not the snapshot payload (`put-snapshot.sample.json` carries only overview/alerts/transactions/balances/accounts/cash-flow/dept-budgets/vendors), not seed SQL. These screens are effectively aspirational/empty. This is the largest structural gap.

- **Snapshot-fed reporting (sync-only writes): 16 tables.** Vendors (+ 8 sub-tables), transactions, balances, cash-flow periods, bank accounts, dept budgets, alerts, and `finance_reporting_snapshots` are written **only** by `PUT /backend/finance/snapshot`, which is driven by the ingestion script, not the UI. C = 🟡 throughout. No UI update/delete path.

- **Card management is a sandbox.** `finance_cards` and `finance_card_transactions` have **no INSERT** — `issueCard` writes to an in-memory `cardStateByScope` map; only status `UPDATE`s reach the DB. Card authorizations/authorization-events/webhook-events are written by backend authorization/webhook endpoints with no UI caller (C = 🟡). Only `finance_card_spend_controls` and the lifecycle/audit event logs are genuine UI-triggered DB writes.

- **No-delete is the norm.** Across 77 tables, real delete paths are rare: `finance_card_spend_controls` (replace), `finance_tax_form_outputs` (regenerate), and backend-only retention/prune on `finance_report_exports` and `finance_reporting_snapshots`. No table exposes a UI-driven row delete.

- **Orphan tables: 15 (all raw).** The `finance_airtable_raw.*` schema has zero references in `services/App-Shell` Kotlin and zero UI callers. It is a sync landing zone with no consumer in the normalized app — the missing raw→normalized bridge means this data never reaches the finance UI.

- **Count reconciliation:** 77 distinct tables, not 154. The 154 figure double-counts every table via the `_999_*-pack.sql` concat packs (62 normalized ×2 + 15 raw ×2 = 154).

### Tallies
- Full UI CRUD (4/4 ✅): **1** (`finance_tax_form_outputs`).
- Read-only, no writer (R only): **27**.
- Backend-only / sync writes (C or writes 🟡, no UI trigger): **34** — 16 snapshot-fed normalized + 3 card auth/webhook + 15 raw.
- Orphan (no `services/**` SQL refs): **15** (all `finance_airtable_raw.*`).
- Genuine UI write surfaces: personal taxes (8 tables), employee expenses + approval events (2), report exports (1), card spend-controls/lifecycle/audit (3).
