# Finance Panel And Modal Model Strategy

Last updated: 2026-06-07

## Objective

Map every Finance SQL source group to the app model, panel owner, modal owner, route owner, and migration role that should own it while Finance moves from snapshot-backed GA routes and preview workflows toward broader backend-owned finance operations.

The current production posture is narrow by design. `/finance/`, `/finance/accounts`, `/finance/cashflow`, `/finance/log`, and `/finance/vendors` are the GA backend-backed panels. Approvals, reports, personal taxes, card management, invoices, income, expenses, payments, and board routes remain preview, lab, or deferred until backend contracts, browser proof, role coverage, and operational evidence are recorded.

## Source Groups

### GA Snapshot Core

Authority paths: `apps/finance-app/db/postgres-schema/010_finance_core.sql`, `030_finance_snapshot_lineage.sql`, `libraries/contracts/finance/src/api-schema.ts`, and backend Finance read repositories.

| SQL source | App model owner | Panel owner | Modal owner | Route owner | Migration status |
| --- | --- | --- | --- | --- | --- |
| `finance_reporting_snapshots` | `FinanceReportingSnapshotRecord`, overview/cash-flow API summaries | Overview, live dashboard, reports summary | None | `/finance/`, `/finance/live-dashboard`, `/finance/reports` | GA snapshot authority for summary and freshness |
| `finance_alerts` | `FinanceAlertDataRecord`, finance runtime alerts | Overview, runtime banner, status/alerts | None | `/finance/`, layout runtime banner | GA alert and stale/unavailable state source |
| `finance_currency_balances` | Currency balance/fx exposure models | Overview, currency tools | None | `/finance/`, `/finance/tools/currency-commodities` | Snapshot-derived read model |
| `finance_bank_accounts` | `FinanceBankAccountDataRecord`, `FinanceApiAccountsResponse` | Accounts list and account health | `BankAccountModal` only after backend write ownership is approved | `/finance/accounts`, `/finance/account-health` | GA read model; management modal remains preview/lab unless write contract is proven |
| `finance_transactions` | `FinanceTransactionDataRecord` | Ledger/log, account detail, cash-flow derivations | None | `/finance/log`, `/finance/live-log`, `/finance/accounts` | GA ledger/read model |
| `finance_cash_flow_periods` | `FinanceApiCashFlowResponse` points and summaries | Cash-flow panel | None | `/finance/cashflow`, `/finance/live-cashflow` | GA cash-flow read model |
| `finance_department_budgets` | Budget/category spend models | Overview, approvals, reports | None | `/finance/`, `/finance/approvals`, `/finance/reports` | Backend read model; promotion requires budget owner and workflow evidence |
| `finance_vendors` | `FinanceVendorDataRecord`, `FinanceApiVendor` | Vendors table | None | `/finance/vendors` | GA vendor list model |
| `finance_vendor_details` | `FinanceApiVendorDetail` | `VendorDetailPanel` | None | `/finance/vendors` | GA detail side panel model |
| `finance_vendor_trends` | Vendor trend records | Vendor detail trend section | None | `/finance/vendors` | GA/vendor-detail supporting read model |
| `finance_vendor_contracts` | Vendor contract records | Vendor detail contracts tab/section | None | `/finance/vendors` | Vendor detail supporting read model |
| `finance_vendor_licenses` | Vendor license records | Vendor detail licenses section | None | `/finance/vendors` | Vendor detail supporting read model |
| `finance_vendor_invoices` | Vendor invoice records | Vendor detail invoice section | None | `/finance/vendors` | Vendor detail supporting read model |
| `finance_vendor_contacts` | Vendor contact records | Vendor detail contacts section | None | `/finance/vendors` | Vendor detail supporting read model |
| `finance_vendor_spend_history` | Vendor spend history records | Vendor detail spend history | None | `/finance/vendors` | Vendor detail supporting read model |
| `finance_vendor_tags` | Vendor tag records | Vendor table filters/detail tags | None | `/finance/vendors` | Vendor classification source |

### Preview Workflow Writes

Authority paths: `apps/finance-app/db/postgres-schema/020_finance_workflows.sql`, shared finance API contracts, and backend Finance write repositories.

| SQL source | App model owner | Panel owner | Modal owner | Route owner | Migration status |
| --- | --- | --- | --- | --- | --- |
| `finance_employee_expenses` | `FinanceEmployeeExpenseRecord`, `FinanceApiExpenseRequestRecord` | Approvals, expense log | `ExpenseModal` for submission/editing only where backend mutation is used | `/finance/approvals`, `/finance/expenses`, `/finance/logs/expense` | Backend-backed preview write model |
| `finance_expense_approval_events` | `FinanceApiApprovalEventRecord` | Approvals activity/audit | Approve/reject/request-info confirmation controls | `/finance/approvals` | Preview audit trail; promotion requires RBAC and retention proof |
| `finance_report_exports` | `FinanceApiReportExportJobRecord` | Reports, statements | Export/download confirmation controls | `/finance/reports`, `/finance/live-reports` | Backend-backed preview export model |

Approvals and reports can use panels in navigation, but they should not be treated as GA routes until role enforcement, sensitive-field handling, retention, and browser proof are current.

### Card Program

Authority paths: `apps/finance-app/db/postgres-schema/040_finance_card_program.sql`, `libraries/contracts/finance/src/api-schema.ts`, `apps/finance-app/scrolls/runbooks/CARD_PROGRAM_RUNBOOK.md`, and backend card-program repositories.

| SQL source | App model owner | Panel owner | Modal owner | Route owner | Migration status |
| --- | --- | --- | --- | --- | --- |
| `finance_cards` | `FinanceApiCardRecord` | Card management | `CardModal` for issue/edit/spend-control flows only through backend card endpoints | `/finance/card-management` | Backend-backed preview; no GA without provider sandbox and no-PAN proof |
| `finance_card_spend_controls` | `FinanceApiCardSpendControl` | Card management detail/control section | `CardModal` spend-control controls | `/finance/card-management` | Preview card policy source |
| `finance_card_authorizations` | `FinanceApiCardAuthorizationRecord` | Card authorizations table | Authorization decision controls | `/finance/card-management` | Preview authorization workflow |
| `finance_card_authorization_events` | `FinanceApiCardAuthorizationEventRecord` | Authorization event timeline | None | `/finance/card-management` | Audit/event source |
| `finance_card_transactions` | `FinanceApiCardTransactionRecord` | Card transaction ledger | None | `/finance/card-management` | Card transaction read model |
| `finance_card_lifecycle_events` | `FinanceApiCardLifecycleEventRecord` | Card lifecycle timeline | Freeze/activate/replace/terminate confirmations | `/finance/card-management` | Lifecycle audit source |
| `finance_card_webhook_events` | `FinanceApiCardWebhookEventRecord` | Card webhook diagnostics | None | `/finance/card-management` | Provider webhook evidence source |

Card surfaces must remain preview until provider sandbox webhook signing, authorization decisions, lifecycle transitions, RBAC, audit trails, and browser-visible no-PAN behavior are proved.

### Personal Taxes

Authority paths: `apps/finance-app/db/postgres-schema/040_finance_personal_taxes.sql`, finance API contracts, and `apps/finance-app/scrolls/readiness/PERSONAL_TAXES_WORKSPACE_CHECKLIST.md`.

| SQL source | App model owner | Panel owner | Modal owner | Route owner | Migration status |
| --- | --- | --- | --- | --- | --- |
| `finance_tax_return_workspaces` | `FinanceApiTaxWorkspaceResponse`, tax workspace summary | Personal taxes workspace | Create workspace controls | `/finance/taxes` | Preview-gated tax prep workspace |
| `finance_tax_documents` | Tax document records/upload intents | Personal taxes document checklist | Upload document controls | `/finance/taxes` | Preview upload/intake source |
| `finance_tax_income_items` | Tax income item records | Personal taxes income section | Add income controls | `/finance/taxes` | Preview intake source |
| `finance_tax_deductions_credits` | Deduction/credit records | Personal taxes deduction section | Add deduction/credit controls | `/finance/taxes` | Preview intake source |
| `finance_tax_form_outputs` | Generated form output records | Personal taxes output/review section | None | `/finance/taxes` | Export/review source; compliance approval required |
| `finance_tax_payments` | Tax payment records | Personal taxes payments section | Add payment controls | `/finance/taxes` | Preview payment tracking source |
| `finance_tax_audit_events` | Tax audit/review events | Personal taxes review history | Review complete acknowledgement controls | `/finance/taxes` | Audit source |
| `finance_tax_export_packets` | `FinanceApiTaxExportJobRecord` | Personal taxes export section | Export/download controls | `/finance/taxes` | Export-only until compliance/provider work is approved |

Tax modals and inline forms must stay scoped to intake, review, and export. They must not imply tax filing, payment submission, or compliance approval unless those provider/legal workflows are explicitly implemented and verified.

### Operational And Lab Finance Surfaces

Authority paths: app-local preview pages under `apps/finance-app/src/app/pages/sandbox-finance`, finance API contracts where available, and future backend contracts.

| Source surface | App model owner | Panel owner | Modal owner | Route owner | Migration status |
| --- | --- | --- | --- | --- | --- |
| Airtable raw `bank_accounts` | Raw Airtable bank account shape | Bank account management lab | `BankAccountModal` | `/finance/accounts`, `/finance/bank-accounts` legacy/lab surfaces | Transition source only |
| Airtable raw `cards` | Raw Airtable card shape | Card management lab | `CardModal` | `/finance/card-management` | Replace with backend card-program tables before promotion |
| Airtable raw `income_log`, `income_source`, `commissons` | Raw income records | Income and income log | `IncomeModal` | `/finance/income`, `/finance/logs/income` | Lab/transition until backend income contract exists |
| Airtable raw `expense_log`, `expense_source`, `account_payables` | Raw expense/AP records | Expenses, expense log, accounts payable | `ExpenseModal`, `BillModal` | `/finance/expenses`, `/finance/logs/expense`, `/finance/approvals` | Preview only where backend workflow writes exist; raw source is transition-only |
| Airtable raw `account_recivables` | Raw receivable/invoice records | Accounts receivable, invoices | `InvoiceModal` | `/finance/accounts-receivable`, `/finance/invoices` | Lab/transition until backend invoice/AR contract exists |
| Airtable raw `payment_processors`, `payment_issues` | Payment processor comparison records | Payment processor panel | `ProcessorComparisonModal`, add-processor dialog | `/finance/payment-processor` | Research/lab until provider contract is approved |
| Airtable raw `ledger` | Raw ledger records | Ledger/lab log | None | `/finance/log` and lab ledger route | Transition diagnostics only; GA ledger uses backend transactions |
| Airtable raw `entity` | Entity metadata | Account/entity context | None | `/finance/accounts`, board/entity routes | Transition metadata only |

Airtable raw data is useful for parity and diagnostics. It should not become a new product ownership layer.

## Panel Ownership

| Panel | Owned model surface |
| --- | --- |
| `/finance/` | Reporting snapshot, alerts, liquidity, operating cash flow, pending workflow rollups |
| `/finance/accounts` | Bank account read model, account detail side panel, account health signals |
| `/finance/cashflow` | Cash-flow periods, inflow/outflow summaries, trend visualization |
| `/finance/log` | Transaction ledger and transaction filters |
| `/finance/vendors` | Vendor list, `VendorDetailPanel`, vendor details, contracts, licenses, invoices, contacts, spend history, tags |
| `/finance/approvals` | Employee expenses and approval events; preview workflow owner |
| `/finance/reports` | Report templates, export jobs, download audit; preview workflow owner |
| `/finance/taxes` | Personal tax workspace, documents, income, deductions, payments, review, export packets; preview only |
| `/finance/card-management` | Card records, spend controls, authorizations, transactions, lifecycle, webhook events; preview only |
| `/finance/income`, `/finance/expenses`, `/finance/invoices`, `/finance/accounts-receivable` | Lab/transition finance operations until backend contracts exist |
| `/finance/payment-processor` | Processor comparison/research; lab until provider integration is approved |
| `/finance/board/*` | Board finance artifacts and cap-table-adjacent views; preview/lab until backend model ownership is selected |
| `/finance/tools/*` | Market analysis utilities; external/tool data, not core finance persistence |
| `/finance/memory` | Finance app memory/status notes; diagnostics only |

## Modal Ownership

| Modal | Owned model surface | Allowed owner route | Promotion stance |
| --- | --- | --- | --- |
| `BankAccountModal` | Bank account create/edit fields | Bank account management lab; future `/finance/accounts` write flow | Do not promote until bank-account write endpoint, audit, masking, and role rules exist |
| `ExpenseModal` | Employee expense submission/edit | `/finance/approvals`, `/finance/expenses` | Preview allowed through `createFinanceExpense`; GA requires RBAC and sensitive-field review |
| `BillModal` | Account payable bill editing | `/finance/approvals` or AP lab route | Lab unless mapped to backend AP/bill contract |
| `InvoiceModal` | Invoice/AR editing | `/finance/invoices`, `/finance/accounts-receivable` | Lab unless mapped to backend invoice/AR contract |
| `IncomeModal` | Income record editing | `/finance/income`, `/finance/logs/income` | Lab unless mapped to backend income contract |
| `CardModal` | Card issue/edit/spend controls | `/finance/card-management` | Preview only through backend card endpoints; no PAN display/storage |
| `ProcessorComparisonModal` | Processor comparison selection | `/finance/payment-processor` | Research/lab; no provider configuration ownership |
| Add processor dialog | Payment processor draft input | `/finance/payment-processor` | Lab until provider onboarding contract exists |
| `CommandPalette` | Navigation/search commands | Finance layout | UI shell only; no data ownership |
| Delete confirmation dialogs | Delete/destructive action confirmation | Entity-specific preview/lab routes | Must require backend delete/audit contract before promotion |
| Date range selector popover | Read filter state | GA and preview analytics routes | Query/filter state only; no persistence ownership |

Modals should never become the source of finance truth. A modal owns input state and validation only; durable ownership belongs to the backend endpoint and SQL source that persists the mutation.

## Registry Recommendation

Add a Finance panel/modal registry or extend existing route metadata with:

- `sqlSource`: concrete SQL table, grouped SQL source, Airtable raw source, or derived source.
- `schemaStatus`: GA snapshot core, preview workflow, card program, personal taxes, Airtable transition, lab, tool, or diagnostics.
- `modelOwner`: shared API schema, persisted data record, app adapter, or lab-local model.
- `panelOwner`: canonical panel route.
- `modalOwner`: modal/dialog/popover component when record mutation or focused inspection happens outside the panel.
- `routeOwner`: canonical route that owns the user-visible workflow.
- `writeAuthority`: GA backend, preview backend, lab-local, derived/read-only, or none.
- `promotionEvidence`: row counts, authenticated endpoint proof, browser proof, RBAC/audit proof, and sensitive-data handling proof required before promotion.

The registry should preserve `financeRouteReadiness` as the route-promotion authority. A modal becoming polished does not make its route GA.

## Endpoint Contract

No public API change is required for this strategy. Future implementation should preserve and make ownership visible for:

- `/backend/finance/overview`
- `/backend/finance/accounts`
- `/backend/finance/cash-flow`
- `/backend/finance/vendors`
- `/backend/finance/status`
- `/backend/finance/snapshot`
- `/backend/finance/employees/expenses`
- `/backend/finance/approvals/:expenseId`
- `/backend/finance/reports/exports`
- `/backend/finance/reports/exports/:exportId/download`
- `/backend/finance/taxes/*`
- `/backend/finance/cards/*`

New invoice, bill, income, payment-processor, board, or bank-account write endpoints should start preview-gated and must be added to shared finance API contracts before UI promotion.

## Migration Stance

- Do not change SQL in the first pass.
- Treat backend Finance API contracts as the runtime source of truth.
- Keep Airtable raw tables as transition diagnostics, not product ownership.
- Keep modal state local until a backend endpoint owns persistence.
- Promote only route by route, using `financeRouteReadiness` and backend API contract tests.
- Keep card and tax workflows preview-gated until provider/compliance evidence is recorded.
- Close any panel or modal strategy item only with authenticated runtime proof and browser-visible behavior.

## Verification Plan

- `bun --cwd apps/finance-app/src/app test route-contract.test.ts finance-api-contract.test.ts route-visibility.test.ts finance-write-surfaces.test.ts finance-card-management.test.ts`
- `bun run --cwd apps/finance-app/src/app check-types`
- `bun run --cwd apps/finance-app/src/app build`
- `node services/sandbox/scripts/db/check-data-authority.mjs --domain finance`
- `node services/sandbox/scripts/db/check-schema-model-contracts.mjs`
- Finance registry tests confirming panel and modal owners for every SQL-backed or mutation-capable route.
- Browser smoke `/finance/`, `/finance/accounts`, `/finance/cashflow`, `/finance/log`, `/finance/vendors`, `/finance/approvals`, `/finance/reports`, `/finance/taxes`, and `/finance/card-management`.
- Modal smoke for `BankAccountModal`, `ExpenseModal`, `BillModal`, `InvoiceModal`, `IncomeModal`, `CardModal`, and `ProcessorComparisonModal`, with expected backend/no-backend ownership labels visible in test assertions.
