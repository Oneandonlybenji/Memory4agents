<!-- bucket 0046 -->

#### apps/finance-app/src/app/pages

### CashFlow
- **Path:** `apps/finance-app/src/app/pages/cash-flow.tsx`
- **Kind:** page-level
- **Purpose:** Finance route rendering cash-flow KPIs, a composed/bar chart, and a data table over a date range, using `useFinanceCashFlow` for data and finance route loading/error/empty states.
- **Props:** `none`
- **Variants/State:** date-range filtered via `useDateRange`/`DateRangePills`; loading/error/empty states
- **Uses:** `@wa-aas/ui-kit/primitives` (Card, Badge), shell chart primitives, `FinancePageKit` (FinanceKpiCard/FinancePage/...), `finance_components/animations`

### Dashboard
- **Path:** `apps/finance-app/src/app/pages/dashboard.tsx`
- **Kind:** page-level
- **Purpose:** Finance overview dashboard combining cash-flow/overview/vendor hooks into KPI cards, area/bar charts, and animated counters.
- **Props:** `none`
- **Variants/State:** date-range filtered; loading/error/empty states
- **Uses:** `@wa-aas/ui-kit/primitives`, shell chart primitives, `FinancePageKit`, `finance_components/animations` (incl. `motion`)

### CryptoMarketAnalyzerPage
- **Path:** `apps/finance-app/src/app/pages/finance-tools/CryptoMarketAnalyzerPage.tsx`
- **Kind:** page-level
- **Purpose:** Crypto market analyzer tool page with watchlists, alerts, charts, and market metrics inside the migrated finance-tools page frame.
- **Props:** `none`
- **Variants/State:** tabs, search/filter, alert toggles, favorites (star/unstar)
- **Uses:** `MigratedPageFrame` layout, `@wa-aas/ui-kit/primitives` (Card, Tabs, Select, ScrollArea, Slider, Switch, etc.), shell chart primitives, lucide icons

### CurrencyAndCommoditiesPage
- **Path:** `apps/finance-app/src/app/pages/finance-tools/CurrencyAndCommoditiesPage.tsx`
- **Kind:** page-level
- **Purpose:** Currency and commodities conversion/tracking tool with mock currency data, converter, and watchlist views.
- **Props:** `none`
- **Variants/State:** `selectedCurrency`/`convertAmount`/`targetCurrency` state, grid/list watchlist view toggle
- **Uses:** `MigratedPageFrame` layout, `@wa-aas/ui-kit/primitives`, shell chart primitives (Line/Area charts), `finance-toast` notifications

### HousingMarketAnalyzerPage
- **Path:** `apps/finance-app/src/app/pages/finance-tools/HousingMarketAnalyzerPage.tsx`
- **Kind:** page-level
- **Purpose:** Housing market analyzer tool page with charts, property/market metrics, and search/watchlist controls.
- **Props:** `none`
- **Variants/State:** tabs, search, favorites, switches
- **Uses:** `MigratedPageFrame` layout, `@wa-aas/ui-kit/primitives`, shell chart primitives (Line/Area/Bar/Composed)

### FinanceLog
- **Path:** `apps/finance-app/src/app/pages/log.tsx`
- **Kind:** page-level
- **Purpose:** Activity/audit log route listing finance events (transactions/alerts) with filtering and KPI summary.
- **Props:** `none`
- **Variants/State:** date-range filtered, search/filter bar
- **Uses:** `@wa-aas/ui-kit/primitives`, `@/features/finance/hooks`, `FinancePageKit`, `finance_components/animations`

### FinanceMemory
- **Path:** `apps/finance-app/src/app/pages/memory.tsx`
- **Kind:** page-level
- **Purpose:** Finance "memory" route showing short-term and long-term recorded assistant/agent memory events with relative timestamps.
- **Props:** `none`
- **Variants/State:** tab state `MemoryTab` ("short-term" | "long-term"), search/filter
- **Uses:** `@wa-aas/ui-kit/primitives` (Badge), `FinancePageKit`, local `memory/finance-memory` hooks

### PersonalTaxes
- **Path:** `apps/finance-app/src/app/pages/personal-taxes.tsx`
- **Kind:** page-level
- **Purpose:** Personal tax workspace: document upload/classification, tax income items, review status, and export generation/download.
- **Props:** `none`
- **Variants/State:** upload state, review acknowledgement, document type classification
- **Uses:** `@wa-aas/ui-kit/primitives`, `@wa-aas/finance-contracts/personal-taxes` types/helpers, `@/features/finance/hooks`, `FinancePageKit`

### Reports
- **Path:** `apps/finance-app/src/app/pages/reports.tsx`
- **Kind:** page-level
- **Purpose:** Finance reports route listing generated report exports with status coloring, create/download export actions.
- **Props:** `none`
- **Variants/State:** export status coloring (complete/failed/pending) via `exportStatusClassName`
- **Uses:** `@wa-aas/ui-kit/primitives`, `@/features/finance/hooks`, `FinancePageKit`

### SitePaymentProviders
- **Path:** `apps/finance-app/src/app/pages/site-payment-providers.tsx`
- **Kind:** page-level
- **Purpose:** Admin page listing/editing site payment provider settings (Square/Authorize.Net/NMI) per site with save guard.
- **Props:** `none`
- **Variants/State:** provider label lookup, write-action guard (`useShellWriteActionGuard`)
- **Uses:** `@wa-aas/ui-kit/primitives`, `@wa-aas/app-shell/offline/routeStateBoundary`, `@/features/finance/hooks`, `FinancePageKit`

### Vendors
- **Path:** `apps/finance-app/src/app/pages/vendors.tsx`
- **Kind:** page-level
- **Purpose:** Vendors route with spend charts, vendor list/search, and a lazily-loaded vendor detail panel.
- **Props:** `none`
- **Variants/State:** search/filter, lazy-loaded `VendorDetailPanel` with `Suspense`/`StableLoadingFallback`
- **Uses:** `@wa-aas/ui-kit/primitives`, shell chart primitives, `@/features/finance/hooks`, `FinancePageKit`, `finance-workspace-context`

#### apps/finance-app/src/app/pages/sandbox-finance

### AccountsPayablePage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/AccountsPayablePage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox finance page for managing accounts-payable records (bills, due dates, statuses).
- **Props:** `none`
- **Variants/State:** local table/filter state (large ~847 line file)
- **Uses:** finance sandbox UI patterns (not fully enumerated — large file)

### AccountsReceivablePage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/AccountsReceivablePage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox finance page for managing accounts-receivable records (invoices owed to the business).
- **Props:** `none`
- **Variants/State:** local table/filter state
- **Uses:** finance sandbox UI patterns

### BankAccountManagementPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/BankAccountManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox finance page for managing linked bank accounts.
- **Props:** `none`
- **Variants/State:** local state (large ~813 line file)
- **Uses:** finance sandbox UI patterns

### BoardMeetingsPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/BoardMeetingsPage.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** One-line re-export of `BoardMeetingsPage` from the app-shell sandbox `board-management` module as this route's default.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@app-shell-sandbox/pages/board-management/BoardMeetingsPage`

### CardManagementPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/CardManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox finance page for managing company/employee cards.
- **Props:** `none`
- **Variants/State:** local state (large ~943 line file)
- **Uses:** finance sandbox UI patterns

### EquityPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/EquityPage.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** One-line re-export of `EquityPage` from the app-shell sandbox `board-management` module as this route's default.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@app-shell-sandbox/pages/board-management/EquityPage`

### ExpenseLogPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/ExpenseLogPage.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** One-line re-export of the default `ExpenseLogPage` from the app-shell sandbox `logs` module.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@app-shell-sandbox/pages/logs/ExpenseLogPage`

### ExpensesPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/ExpensesPage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox finance page listing/managing expense records.
- **Props:** `none`
- **Variants/State:** local state (~430 lines)
- **Uses:** finance sandbox UI patterns

### FinanceDashboardPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/FinanceDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox finance overview dashboard (default export), distinct from the production `dashboard.tsx`.
- **Props:** `none`
- **Variants/State:** local state (~512 lines)
- **Uses:** finance sandbox UI patterns

### IncomeLogPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/IncomeLogPage.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** One-line re-export of the default `IncomeLogPage` from the app-shell sandbox `logs` module.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@app-shell-sandbox/pages/logs/IncomeLogPage`

### IncomePage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/IncomePage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox finance page listing/tracking income records.
- **Props:** `none`
- **Variants/State:** local state (~355 lines)
- **Uses:** finance sandbox UI patterns

### InvestorUpdatesPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/InvestorUpdatesPage.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** One-line re-export of `InvestorUpdatesPage` from the app-shell sandbox `board-management` module as this route's default.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@app-shell-sandbox/pages/board-management/InvestorUpdatesPage`

### InvoiceCustomizerPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/InvoiceCustomizerPage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox invoice template customizer/editor (largest file in bucket, ~1148 lines) for styling and configuring invoice output.
- **Props:** `none`
- **Variants/State:** local editor state
- **Uses:** finance sandbox UI patterns

### InvoicesPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/InvoicesPage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox finance page listing/managing invoices.
- **Props:** `none`
- **Variants/State:** local state (~857 lines)
- **Uses:** finance sandbox UI patterns

### LedgerPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/LedgerPage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox finance general-ledger page listing ledger entries.
- **Props:** `none`
- **Variants/State:** local state (~276 lines)
- **Uses:** finance sandbox UI patterns

### LiabilitiesPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/LiabilitiesPage.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** One-line re-export of `LiabilitiesPage` from the app-shell sandbox `board-management` module as this route's default.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@app-shell-sandbox/pages/board-management/LiabilitiesPage`

### MerchantsPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/MerchantsPage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox finance page listing/managing merchant accounts.
- **Props:** `none`
- **Variants/State:** local state (~321 lines)
- **Uses:** finance sandbox UI patterns

### PaymentProcessorPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/PaymentProcessorPage.tsx`
- **Kind:** page-level
- **Purpose:** Small (29-line) sandbox page/default export for payment-processor settings, likely a thin wrapper.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** finance sandbox UI patterns

### ShareholdersPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/ShareholdersPage.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** One-line re-export of `ShareholdersPage` from the app-shell sandbox `board-management` module as this route's default.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@app-shell-sandbox/pages/board-management/ShareholdersPage`

### StatementsPage
- **Path:** `apps/finance-app/src/app/pages/sandbox-finance/StatementsPage.tsx`
- **Kind:** page-level
- **Purpose:** Sandbox finance page listing/generating account statements.
- **Props:** `none`
- **Variants/State:** local state (~459 lines)
- **Uses:** finance sandbox UI patterns

#### apps/finance-app/src (other)

### site-payment-providers.tsx
(see `SitePaymentProviders` above under pages)

### vendors.tsx
(see `Vendors` above under pages)

### ClientRoot
- **Path:** `apps/finance-app/src/next/ClientRoot.tsx`
- **Kind:** react (client bootstrap component)
- **Purpose:** Client-side entry component that bootstraps the finance-app sub-app (analytics/lab-runtime metadata, tracking config) and wraps the app tree in `QueryClientProvider`.
- **Props:** `none`
- **Variants/State:** one-time bootstrap guarded by `bootstrappedRef`; labs vs production `releaseLevel` from `getFinanceLabRuntimeConfig`
- **Uses:** `@tanstack/react-query`, `@wa-aas/app-shell/bootstrap/subApp`, `@wa-aas/app-shell/tracking/next`, local `App`, `queryClient`
