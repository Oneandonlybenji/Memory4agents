# CFO Finance Workspace Feature Gap Checklist

Generated: 2026-06-22
Owner: finance-team
Status: open
Target: turn `apps/finance-app` from a finance-ops snapshot workspace into a CFO-grade finance operating system.

This checklist converts the 2026-06-22 source audit into execution work. It is intentionally separate from
`finance-production-readiness.md`: production readiness proves the current GA surface; this checklist tracks the
larger CFO feature set that is still missing or too thin.

## Current Baseline Evidence

- [x] Confirm current GA route surface is narrow: `/finance/`, `/finance/accounts`, `/finance/cashflow`, `/finance/log`, `/finance/vendors`, `/finance/approvals`, and `/finance/reports` are ready routes in `libraries/contracts/finance/src/routes.ts`.
- [x] Confirm broader routes exist but are preview, transition, hidden, or lab-backed: taxes, income, payment processor, invoices, invoice customizer, expenses, card management, accounts receivable, board routes, income log, expense log, and market analyzer tools.
- [x] Confirm backend Finance APIs currently cover snapshot reads, bank accounts, cash flow, vendors, employee expenses/approvals, report exports, personal taxes, card program, card webhooks, card authorization decisions, runtime status, and snapshot ingestion in `FinanceController.kt`.
- [x] Confirm canonical data model is snapshot-first: `finance_reporting_snapshots`, alerts, currency balances, bank accounts, transactions, cash-flow periods, department budgets, vendors, employee expenses, approval events, report exports, personal taxes, and card-program tables.
- [x] Confirm the first-screen overview still contains synthetic financial metrics and randomized chart data in `apps/finance-app/src/app/finance_components/overview.tsx`.
- [x] Replace the synthetic overview with the backend-backed dashboard path or remove the synthetic widgets from the production-visible route. Evidence 2026-06-22: `apps/finance-app/src/app/finance_components/overview.tsx` now delegates to `pages/dashboard`; `rg -n "Mock financial overview|Generate quick overview|financialOverview|Math\\.random|Math.random" apps/finance-app/src/app/finance_components/overview.tsx apps/finance-app/src/app/pages/dashboard.tsx` returned no matches; `bun run --cwd apps/finance-app/src/app check-types` passed; `bun --cwd apps/finance-app/src/app test finance-ga-route-smoke.test.ts route-visibility.test.ts route-contract.test.ts finance-api-contract.test.ts` passed 64 tests.

## Definition of Done

- [ ] Every CFO-grade route has a backend-owned contract, database schema, source-of-truth owner, RBAC model, audit behavior, empty/error/loading states, and browser proof before promotion.
- [ ] Every dashboard number can be traced to source lineage: source system, source export ID, ingestion run ID, snapshot timestamp, and reporting period.
- [ ] No CFO-facing route depends on frontend mock data, random chart generation, seeded fallback, or lab-only local state outside explicit development mode.
- [ ] Finance owner signs off on representative values for liquidity, cash flow, account balances, vendor spend, AR/AP aging, forecast, and financial statements.

## P0 - Trusted Data Foundation

- [ ] Choose and document the production upstream finance source export for scheduled ingestion.
- [ ] Assign and record the operational owner for scheduled finance ingestion.
- [ ] Verify `/backend/finance/status` reports `activeMode=integrated`, `snapshotAvailable=true`, and `snapshotStale=false` after a scheduled staging run.
- [ ] Record staging and production table row counts for all GA finance tables.
- [x] Add a deployed authenticated smoke test for `/finance`, `/backend/finance/status`, and at least one known snapshot-backed value. *(2026-07-11: authored/fixed `scripts/e2e/finance-live-backend-smoke.spec.ts` — corrected a stale `"Finance owner watchlist"` marker to the real `/As of YYYY-MM-DD/` snapshot badge; live-target run still needs a deployed backend + creds.)*
- [ ] Disable or clearly gate seeded/offline fallback outside local development.
- [x] Route ingestion failures, stale snapshots, and route-load failures into actionable alerting. *(2026-07-11: ingestion + stale already fired; added the missing route-load-failure alert `finance.route.load_failed` in FinanceController + test; compiled in the consolidated build.)*

## P1 - Accounting And Close Core

- [x] Add a chart-of-accounts model with account type, normal balance, entity, department, class, currency, active state, and audit metadata. Evidence 2026-06-22: `V188__add_finance_accounting_core.sql` adds `finance_chart_accounts` with scoped account keys/numbers, account type, normal balance, entity, department, class, currency, active state, source lineage, creator/updater, and timestamps; `FinanceAccountingResponse`/`FinanceChartAccount` expose the backend contract; the Finance Postgres schema pack regenerated with 38 tables; focused frontend, contract, and backend tests passed.
- [x] Add journal-entry and journal-line tables with draft, submitted, approved, posted, reversed, and locked states. Evidence 2026-06-22: `V188__add_finance_accounting_core.sql` adds `finance_journal_entries` with the full status set and `finance_journal_lines` with debit/credit direction checks; `/backend/finance/accounting` reads them through `FinanceService.getAccounting` and `JdbcFinanceReadRepository.findAccounting`; focused frontend, contract, and backend tests passed.
- [x] Add trial balance and account roll-forward APIs. Evidence 2026-06-22: `/backend/finance/accounting` returns computed `trialBalance`; `/backend/finance/accounting/roll-forward?period=YYYY-MM` returns posted/locked account roll-forward rows with beginning balance, debit activity, credit activity, and ending balance; shared contracts expose `accountRollForward`; `FinanceServiceTest`, `JdbcFinanceReadRepositoryTest`, finance contract tests, and finance app type/route tests passed.
- [x] Add month-end close periods with task ownership, due dates, dependencies, evidence attachments, review status, and sign-off history. Evidence 2026-06-22: `V193__add_finance_close_core.sql` adds `finance_close_periods`, `finance_close_tasks`, `finance_close_task_dependencies`, `finance_close_evidence_attachments`, and `finance_close_signoffs`; `/backend/finance/accounting/close` returns close periods with task owners, due dates, dependencies, evidence review status, and sign-off history through `FinanceService.getClose` and `JdbcFinanceReadRepository.findClose`; finance schema packs regenerated with 43 tables; focused frontend, contract, migration, service, and repository tests passed.
- [x] Add accrual, prepaid, deferral, depreciation, and revenue-recognition adjustment workflows. Evidence 2026-06-22: `V194__add_finance_adjustment_workflows.sql` adds `finance_accounting_adjustments`, `finance_accounting_adjustment_lines`, and `finance_accounting_adjustment_events` with constrained adjustment types, workflow statuses/stages, evidence hashes, journal-entry linkage, and event history; `/backend/finance/accounting/adjustments` returns all five adjustment types through `FinanceService.getAdjustments` and `JdbcFinanceReadRepository.findAdjustments`; shared contracts expose `accountAdjustments`; `useFinanceAdjustments` and `fetchFinanceAdjustments` wire the frontend client; finance schema packs regenerated with 46 tables; focused frontend, contract, migration, service, and repository tests passed.
- [x] Add bank reconciliation workflow that matches bank transactions to ledger entries and flags unmatched or duplicate items. Evidence 2026-06-22: `V192__add_finance_bank_reconciliation.sql` adds `finance_bank_reconciliations`, `finance_bank_reconciliation_matches`, and `finance_bank_reconciliation_exceptions` with matched, unmatched-bank, unmatched-ledger, duplicate, amount-mismatch, timing-difference, and manual-review states; `/backend/finance/accounting/bank-reconciliation` returns reconciliation headers with matched bank-to-ledger rows and exception flags through `FinanceService.getBankReconciliations` and `JdbcFinanceReadRepository.findBankReconciliations`; shared contracts expose `accountBankReconciliation`; `useFinanceBankReconciliations` and `fetchFinanceBankReconciliations` wire the frontend client; finance schema packs regenerated with 49 tables; focused frontend, contract, migration, service, and repository tests passed.
- [x] Add multi-entity and intercompany support: entity books, eliminations, intercompany receivables/payables, and consolidation adjustments. Evidence 2026-06-22: `V199__add_finance_multi_entity_intercompany.sql` adds `finance_entities`, `finance_entity_books`, `finance_intercompany_balances`, `finance_intercompany_eliminations`, and `finance_consolidation_adjustments`; `/backend/finance/accounting/intercompany` returns entity books, intercompany AR/AP balances, eliminations, and consolidation adjustments through `FinanceService.getIntercompany` and `JdbcFinanceReadRepository.findIntercompany`; shared contracts expose `accountIntercompany`; `useFinanceIntercompany` and `fetchFinanceIntercompany` wire the frontend client; finance schema packs regenerated with 54 tables; focused frontend, contract, migration, service, and repository tests passed.
- [x] Add financial statement routes for P&L, balance sheet, and statement of cash flows with period compare and drill-down. Evidence 2026-06-22: `V200__add_finance_financial_statements.sql` adds `finance_financial_statements`, `finance_financial_statement_lines`, and `finance_financial_statement_drilldowns` with statement type, period/compare period, source export, ingestion run, line variance, and drill-down trace fields; `/backend/finance/accounting/statements?period=YYYY-MM&comparePeriod=YYYY-MM` returns P&L, balance sheet, and cash-flow statement lines with comparison values and drill-downs through `FinanceService.getFinancialStatements` and `JdbcFinanceReadRepository.findFinancialStatements`; shared contracts expose `accountFinancialStatements`; `useFinanceFinancialStatements` and `fetchFinanceFinancialStatements` wire the frontend client; finance schema packs regenerated with 57 tables; focused frontend, contract, migration, service, and repository tests passed.
- [ ] Prove close data with backend tests, browser proof, and a finance-owner sample-value review.

## P1 - Planning, Forecasting, And Variance

- [x] Add budget versions with status, owner, effective period, locked baseline, and approval history. Evidence 2026-06-22: `V201__add_finance_budget_versions.sql` adds `finance_budget_versions`, `finance_budget_version_lines`, and `finance_budget_version_approvals` with status, owner, effective period, locked baseline, locked-at/by, baseline lines, source export, and approval history fields; `/backend/finance/planning/budget-versions` returns submitted/approved budget versions with owner email, effective period, locked baseline, line owners, and approval history through `FinanceService.getBudgetVersions` and `JdbcFinanceReadRepository.findBudgetVersions`; shared contracts expose `planningBudgetVersions`; `useFinanceBudgetVersions` and `fetchFinanceBudgetVersions` wire the frontend client; finance schema packs regenerated with 60 tables; focused frontend, contract, migration, service, and repository tests passed.
- [x] Add driver-based forecast assumptions for revenue, headcount, payroll, vendor spend, payment timing, churn, collections, and working capital. Evidence 2026-06-22: `V206__add_finance_forecast_assumptions.sql` adds `finance_forecast_assumption_sets` and `finance_forecast_driver_assumptions` with scenario/status/owner, forecast period, source export, ingestion run, driver type, value/unit, cadence, confidence, rationale, source metric, and source record fields; `/backend/finance/planning/forecast-assumptions` returns revenue, headcount, payroll, vendor spend, payment timing, churn, collections, and working-capital drivers through `FinanceService.getForecastAssumptions` and `JdbcFinanceReadRepository.findForecastAssumptions`; shared contracts expose `planningForecastAssumptions`; `useFinanceForecastAssumptions` and `fetchFinanceForecastAssumptions` wire the frontend client; finance schema packs regenerated with 62 tables; focused frontend, contract, migration, service, and repository tests passed.
- [ ] Add scenario planning: base, upside, downside, custom scenarios, and side-by-side variance.
- [ ] Add budget-vs-actual and forecast-vs-actual variance APIs with owner explanations and required-comment thresholds.
- [ ] Add department budget submission and approval workflow.
- [ ] Add rolling cash runway model tied to current liquidity, burn rate, booked revenue, pipeline, collections, debt, and payables.
- [ ] Add forecast lock and board-approved-plan markers so historic forecasts cannot be silently rewritten.

## P2 - Working Capital, AR, AP, And Procurement

- [ ] Backend-own accounts receivable instead of leaving AR in preview/mock state.
- [ ] Add AR aging, invoice status, customer balance, collection owner, promised-pay date, dispute state, and DSO metrics.
- [ ] Add collection workflow with notes, reminders, escalations, and cash forecast impact.
- [ ] Backend-own invoices and payment processor data, including invoice creation, payment links/status, refunds, fees, and reconciliation.
- [ ] Backend-own accounts payable instead of limiting GA payables to employee expense approvals.
- [ ] Add AP aging, vendor bill intake, bill approval, payment scheduling, payment run approval, and DPO metrics.
- [ ] Add purchase orders, commitments, renewals, contract obligations, and budget encumbrance.
- [ ] Connect vendor contract savings opportunities to renewal dates, usage, procurement decisions, and realized savings.

## P2 - Treasury

- [ ] Add bank integration health, sync status, stale account detection, and source-system diagnostics.
- [ ] Add transfer requests, transfer approvals, account funding rules, and cash sweep policies.
- [ ] Add debt schedules with principal, interest, maturity, covenant thresholds, and covenant status.
- [ ] Add liquidity scenarios with minimum cash, payroll coverage, debt-service coverage, and vendor-payment constraints.
- [ ] Expand FX exposure from a snapshot KPI into currency risk by account, entity, payable, receivable, and forecast period.
- [ ] Add hedge or manual FX action tracking if a finance owner confirms this is in scope.

## P2 - Controls, Audit, And Governance

- [ ] Define CFO-grade roles: viewer, preparer, approver, controller, treasury admin, tax admin, card admin, auditor, and CFO.
- [ ] Add delegated authority matrix by amount, department, entity, vendor, payment type, and spend category.
- [ ] Add segregation-of-duties checks for journal posting, payment approval, card issuance, vendor changes, and report exports.
- [ ] Add immutable audit trails for close sign-off, journal posting, payment approval, forecast locks, report downloads, and permission changes.
- [ ] Add policy exception workflow with owner, rationale, expiry, compensating control, and review status.
- [ ] Add evidence retention rules for exports, attachments, tax records, close evidence, and card-program records.

## P3 - Executive And Board Reporting

- [ ] Add board-pack generator for monthly/quarterly finance packets.
- [ ] Include P&L, balance sheet, cash-flow statement, runway, budget variance, forecast variance, revenue bridge, margin bridge, working-capital bridge, and vendor risk.
- [ ] Add CFO commentary fields with required owner sign-off and historical versioning.
- [ ] Add variance narrative workflow with thresholds that require explanation.
- [ ] Add board/investor routes only after they read from backend-owned finance statements, cap table/equity data, and signed-off commentary.
- [ ] Add export packages with audit metadata, download counts, retention policy, and watermark/source lineage.

## P3 - Tax And Compliance

- [ ] Keep personal taxes preview-gated unless compliance/provider sign-off approves promotion.
- [ ] Add company tax calendar for federal, state, local, sales tax, VAT/GST, payroll tax, and estimated payment obligations.
- [ ] Add sales tax/VAT nexus and filing status by jurisdiction.
- [ ] Add corporate tax provision inputs, book-to-tax adjustments, NOLs/credits, and estimate tracking if in scope.
- [ ] Add audit-support package generation with source evidence, reviewer sign-off, and retention policy.

## P3 - Unit Economics And Growth Finance

- [ ] Add revenue by product, customer, segment, channel, and cohort.
- [ ] Add gross margin bridge with COGS, hosting, labor, payment fees, support, and implementation costs.
- [ ] Add CAC, LTV, payback, retention, churn, expansion, and contribution-margin views.
- [ ] Add headcount and payroll planning tied to departments, hiring plan, start dates, compensation bands, taxes, benefits, and forecast periods.
- [ ] Link CRM pipeline forecast to bookings, billings, collections, cash forecast, and board reporting.

## P4 - Route Promotion And Cleanup

- [ ] Decide which existing preview/lab routes are CFO-core and which should stay hidden: income, expenses, invoices, accounts receivable, payment processor, card management, board routes, market analyzers, and personal taxes.
- [ ] For each CFO-core route, add a promotion checklist with backend contract, schema, runtime data, RBAC, audit, browser proof, and route-readiness update.
- [ ] Keep `invoice-customizer` hidden until a Finance-owned backend contract exists.
- [ ] Treat crypto, housing, and generic market analyzer tools as non-core unless a finance owner explicitly maps them to a CFO workflow.
- [ ] Remove or archive mock-only panels after their backend-owned replacements are live.

## Verification To Collect

- [ ] Focused backend tests for new Finance controller/repository/service paths. Partial evidence 2026-06-22: `FinanceServiceTest`, `JdbcFinanceReadRepositoryTest`, and `AppShellMigrationResourceTest` passed for the accounting-core chart/accounting/roll-forward/close/adjustment-workflow/bank-reconciliation/multi-entity-intercompany/financial-statement/budget-version/forecast-assumption slices; future CFO paths still need focused backend tests.
- [ ] Finance contract tests for every new route and payload. Partial evidence 2026-06-22: `apps/app-shell-app/contracts/finance/src/index.test.ts` and `apps/finance-app/src/app/finance-api-contract.test.ts` passed for the preview `/backend/finance/accounting`, `/backend/finance/accounting/roll-forward`, `/backend/finance/accounting/close`, `/backend/finance/accounting/adjustments`, `/backend/finance/accounting/bank-reconciliation`, `/backend/finance/accounting/intercompany`, `/backend/finance/accounting/statements`, `/backend/finance/planning/budget-versions`, and `/backend/finance/planning/forecast-assumptions` routes and payloads; future route payloads still need coverage.
- [ ] Frontend type checks and route tests for each promoted route. Partial evidence 2026-06-22: `bun run --cwd apps/finance-app/src/app check-types` and finance route/contract tests passed after adding `useFinanceAccounting`, `useFinanceAccountRollForward`, `useFinanceClose`, `useFinanceAdjustments`, `useFinanceBankReconciliations`, `useFinanceIntercompany`, `useFinanceFinancialStatements`, `useFinanceBudgetVersions`, and `useFinanceForecastAssumptions`; no accounting or planning UI route has been promoted yet.
- [ ] Authenticated browser smoke for desktop and mobile.
- [ ] Runtime source proof: `GET /backend/finance/status`, table row counts, and sample-value comparison against the source export.
- [ ] `rg -n "\\[ \\]" .agents/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md` reviewed before any milestone is called complete.
