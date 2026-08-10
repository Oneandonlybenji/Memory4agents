# Finance Routing Ownership Review

Date: 2026-07-16  
Checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/f6d57a3b8d30150c8808f5efb0ec4a73b5651053a10b1d4876a25d0eb6441b6a`  
Owner: finance-team  
Status: Route ownership and exact-runtime proof complete; preview promotion data-gated  
Strategy: [Finance Routing Ownership Improvement Strategy](../../knowledge-base/Scrolls/apps/Financescrolls/strategies/FINANCE_ROUTING_OWNERSHIP_IMPROVEMENT_STRATEGY_2026-07-16.md)  
Execution checklist: [Finance Routing Ownership Execution Checklist](../../knowledge-base/Scrolls/apps/Financescrolls/checklists/FINANCE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md)

## Scope

This review answers three questions:

1. Which pages belong in the Finance app?
2. Which current Finance pages belong in App Shell, Sandbox, or focused tool surfaces?
3. Which Finance-native pages are missing despite already having backend contracts and frontend query hooks?

The review inspected:

- Finance route ownership and readiness in `apps/app-shell-app/contracts/finance/src/routes.ts`.
- Finance router wiring in `apps/finance-app/src/app/routes.ts`.
- Finance sidebar and group construction in `apps/finance-app/src/app/finance_components/layout.tsx`.
- Finance route visibility and permission gates in `apps/finance-app/src/app/route-visibility.ts`.
- Finance API contracts in `apps/app-shell-app/contracts/finance/src/api-contract.ts`.
- Finance query hooks in `apps/finance-app/src/features/finance/hooks/useFinanceQueries.ts`.
- Finance migrated pages under `apps/finance-app/src/app/pages/sandbox-finance`.
- Finance market tools under `apps/finance-app/src/app/pages/finance-tools`.
- App Shell Sandbox redirects and ownership metadata under `apps/app-shell-app/src/sandbox/src`.
- App Shell registry, workspace, integration, and memory ownership surfaces.
- Existing Finance readiness, CFO-gap, bridge-retirement, and page-index artifacts.

The initial review was a source-and-test audit. The implementation pass then
changed the route ownership model, ran focused source tests and builds, refreshed
the generated indexes, exercised the exact Finance production build in a
browser, inspected the mounted App Shell checkout, checked backend session
behavior, and recorded accounting/planning database counts. Those proof lanes
remain separated below.

## Implementation Update — 2026-07-16

The accepted strategy has now been implemented at the source-contract level.
The Finance contract has 21 canonical routes: 7 ready, 13 preview, and 1 hidden.
Six former `live-*`/health aliases and the existing alternate-name routes are
centralized as compatibility redirects. Cross-app owner handoffs are explicit
compatibility entries rather than Finance canonical routes.

Completed source changes:

- Added one shared Finance navigation model consumed by the sidebar and command
  palette.
- Removed Finance canonical/navigation ownership for memory, site payment
  providers, board prototypes, Sandbox log prototypes, and market-radar tools.
- Moved market-radar implementations to Sandbox tool ownership and registered
  their Sandbox routes as admin-only internal surfaces.
- Moved site payment-provider presentation into the App Shell integrations
  workspace while keeping the Finance API contract and backend authority.
- Moved Merchants and Card Management into Finance-owned page files and renamed
  the canonical merchant route to `/finance/merchants`.
- Added native preview pages for Accounting, Close, Adjustments,
  Reconciliation, Intercompany, Statements, Budgets, and Forecast using the
  existing Finance query hooks.
- Added before-state, redirect/telemetry, ownership-boundary, navigation, and
  native-page regression tests.

Current focused proof:

```text
Finance focused routing/ownership suite: 57 pass, 0 fail, 861 expectations
App Shell route/payment-provider suite: 20 pass, 0 fail
Sandbox route-contract suite: 8 pass, 0 fail
Route-index master selection suite: 6 pass, 0 fail
Realtime package suite: 4 pass, 0 fail; typecheck pass
Finance production build: pass
App Shell production build: pass with two unrelated import warnings
App Shell shell-quality suite: pass
Scoped generated-index check: current
```

Finance `check-types` is not a valid green closure lane in this checkout because
its `tsconfig.json` includes only a nonexistent `src/**` subtree. A corrected
diagnostic reaches broad pre-existing workspace/dependency errors. The
repo-structure guard also remains red on 1,157 broad pre-existing/global
findings. Neither result isolated a Finance routing-ownership regression.

The generated route-index scanner was hardened to skip a source file that is
deleted between directory enumeration and reading. That was required after a
concurrently removed tracked Chat page caused an `ENOENT` during refresh. This
did not change whether the route-index guard gates; no guardrail status flag was
promoted.

## Final Route Ownership Outcome

The source migration now matches the recommended architecture:

- 21 canonical Finance routes replace the 33-route before state.
- Duplicate `live-*` and health aliases are compatibility redirects.
- Finance navigation is organized around Overview, Cash & Treasury,
  Accounting, Working Capital, Planning, Reporting, Payments, and Tax.
- Memory diagnostics and site payment-provider presentation are no longer
  Finance product routes.
- Board, Finance-log prototypes, and market-radar tools are Sandbox-owned.
- Merchants and Card Management are Finance-owned source pages.
- Accounting, Close, Adjustments, Reconciliation, Intercompany, Statements,
  Budgets, and Forecast are native Finance preview pages.
- The merchant frontend/API drift was repaired by registering merchant,
  onboarding, ledger, balance, fee, payout, dispute, risk, and webhook
  operations in the shared Finance API contract and schema.
- The shared realtime client now uses a normal dynamic `import("ably")` instead
  of `new Function`, so the Finance production bundle complies with the App
  Shell's no-`unsafe-eval` content-security policy.

## Before-State Executive Verdict

The Finance router is internally consistent but product-architecturally unfocused.

The current contract has:

- 33 canonical Finance routes.
- 7 ready routes.
- 25 preview routes.
- 1 hidden route.
- 6 legacy redirects.

The route contract currently combines three different surface classes:

1. Real Finance workflows backed by Finance APIs.
2. Migrated Sandbox prototypes and direct Sandbox page bridges.
3. General-purpose market-analysis and diagnostic tools.

At the same time, Finance already has backend contracts and frontend query hooks for accounting, close, adjustments, bank reconciliation, intercompany accounting, financial statements, budget versions, and forecast assumptions, but none of those capabilities has a native Finance page.

The recommended correction is:

- Keep Finance focused on finance-domain workflows.
- Move shell-wide settings and diagnostics to App Shell.
- Return prototypes and market utilities to Sandbox or focused tool surfaces.
- Replace duplicate canonical routes with redirects.
- Add native preview pages for the accounting and planning capabilities that already exist.

## Before-State Route Inventory

### Ready Finance routes

| Route | Current role | Recommended disposition |
| --- | --- | --- |
| `/finance/` | Snapshot-backed overview | Keep as canonical Finance home. |
| `/finance/accounts` | Bank-account read model | Keep. Expand with integration health and reconciliation drill-downs over time. |
| `/finance/cashflow` | Cash-flow trends and position | Keep. Consolidate mock income/expense summaries into this workspace where appropriate. |
| `/finance/log` | Transaction ledger | Keep. Consolidate income/expense log prototypes into filters or views here. |
| `/finance/approvals` | Employee expense approvals, currently labeled Accounts Payable | Keep, but rename the navigation label to `Expense Approvals`. Do not imply vendor AP coverage. |
| `/finance/reports` | Report templates, export jobs, and downloads | Keep as report/export center. Separate it from statement analysis. |
| `/finance/vendors` | Vendor list and vendor detail | Keep. |

### Backend-backed preview routes worth keeping in Finance

| Route | Current role | Recommended disposition |
| --- | --- | --- |
| `/finance/taxes` | Personal tax intake, review, and export | Keep preview-gated until compliance/provider decisions and proof close. |
| `/finance/card-management` | Card program, controls, authorizations, lifecycle, audit | Keep preview-gated. Move its source out of `pages/sandbox-finance` once stable. |
| `/finance/payment-processor` | Merchant/payfac workflow despite the route name | Keep the Finance workflow, rename to `/finance/merchants`, and retain a redirect. |

### Duplicate canonical routes

The following routes are canonical even though the router maps them to the same components as existing routes:

| Duplicate route | Existing canonical component owner | Recommended disposition |
| --- | --- | --- |
| `/finance/live-dashboard` | `/finance/` | Convert to redirect. |
| `/finance/account-health` | `/finance/accounts` | Convert to redirect. |
| `/finance/live-cashflow` | `/finance/cashflow` | Convert to redirect. |
| `/finance/live-log` | `/finance/log` | Convert to redirect. |
| `/finance/live-approvals` | `/finance/approvals` | Convert to redirect. |
| `/finance/live-reports` | `/finance/reports` | Convert to redirect. |

These routes add contract, readiness, telemetry, and test surface without adding a distinct workflow.

The sidebar also includes `/finance/bank-accounts`, even though it is already a legacy redirect to `/finance/accounts`. It should not appear as a separate navigation item.

## Ownership Findings

### 1. App Shell-owned surfaces are exposed as Finance product routes

#### Finance Memory

`/finance/memory` presents browser-stored short-term and long-term event memory. App Shell already owns the general shell-memory persistence infrastructure and platform-event bootstrap behavior.

The Finance page does not represent a finance-domain record or workflow. It is an internal diagnostic/operator concept.

Recommendation:

- Remove it from Finance production navigation.
- Either delete it, keep it as a hidden development diagnostic, or move the presentation into an App Shell admin/diagnostics surface.
- If Finance-specific event filtering remains useful, express it as a filter over an App Shell-owned memory/event viewer rather than a Finance product route.

#### Site Payment Providers

`/finance/site-payment-providers` changes which processor a site uses. The underlying money-movement and provider contract belongs to Finance, but choosing tenant/site integrations belongs with App Shell company settings and integration onboarding.

Recommendation:

- Move the presentation into the App Shell company/integration settings flow, such as the existing team integrations surface.
- Keep the backend endpoint, provider rules, and financial authority in the Finance domain.
- Preserve a temporary compatibility handoff from the old Finance route.

### 2. Finance directly imports Sandbox pages

Finance directly re-exports seven App Shell Sandbox pages:

- Board meetings.
- Investor updates.
- Equity.
- Shareholders.
- Liabilities.
- Income log.
- Expense log.

This is already recorded as bridge debt in `.agents/Scrolls/checklists/app-to-app-sandbox-bridge-inventory.md`.

Recommendation:

- Remove direct `@app-shell-sandbox` page imports from Finance production code.
- Keep prototype implementations Sandbox-owned until Finance-owned backend contracts and pages exist.
- Do not promote the five board routes until signed financial statements, cap-table/equity data, CFO commentary, sign-off, and board-pack export behavior are backend-owned.
- Consolidate income/expense logs into the canonical Finance ledger unless distinct backend workflows justify separate pages.

### 3. Several Finance routes remain mock prototypes

The following current Finance pages contain hardcoded or mock data:

- Income.
- Expenses.
- Accounts Receivable.
- Invoices.
- Parts of the invoice-customizer workflow.
- Currency & Commodities.
- Crypto Market Analyzer.
- Housing Market Analyzer.

The Accounts Receivable page includes hardcoded KPI behavior, and the market tools are explicitly mock-data analyzers.

Recommendation:

- Keep mock AR, invoice, income, and expense implementations Sandbox-only or preview-only until their CFO checklist backend requirements are complete.
- Fold income and expense analysis into cash flow and expense approvals when no distinct persisted workflow exists.
- Fold invoice customization into a future backend-owned invoice workflow instead of promoting it as a standalone top-level route.

### 4. Market analyzers are not core Finance routes

Currency & Commodities, Crypto Market Analyzer, and Housing Market Analyzer behave as focused tools, not finance-system-of-record pages.

Existing Sandbox ownership metadata already classifies them as focused micro-app candidates.

Recommendation:

- Move them out of Finance primary navigation.
- Host them in Sandbox/tools or dedicated micro-app routes.
- Only return a tool to Finance if an owner maps it to a concrete Finance workflow such as FX exposure, treasury risk, investment policy, or market-linked forecasting.

### 5. Current labels overstate workflow coverage

`/finance/approvals` is labeled `Accounts Payable`, but the current GA workflow is employee expense submission and approval. Vendor bills, AP aging, payment scheduling, payment runs, and DPO are still CFO-gap work.

Recommendation:

- Rename the route label to `Expense Approvals`.
- Reserve `Accounts Payable` or `/finance/payables` for a real vendor-bill and payment-run workflow.

`/finance/reports` is labeled `Statements`, but it currently owns report templates, export jobs, download authorization, and retention.

Recommendation:

- Keep `/finance/reports` for reports and exports.
- Add `/finance/statements` for actual P&L, balance-sheet, cash-flow-statement, period comparison, and drill-down analysis.

`/finance/payment-processor` now represents a merchant/payfac workflow.

Recommendation:

- Rename it to `/finance/merchants`.
- Keep `/finance/payment-processor` as a compatibility redirect.

## Missing Finance-Native Pages

The backend contract and frontend query layer already support the following surfaces:

| Missing page | Existing API/query substrate | Recommended route |
| --- | --- | --- |
| Accounting overview | `accounting`, `useFinanceAccounting` | `/finance/accounting` |
| Account roll-forward | `accountRollForward`, `useFinanceAccountRollForward` | Detail within `/finance/accounting` |
| Month-end close | `accountClose`, `useFinanceClose` | `/finance/accounting/close` |
| Accounting adjustments | `accountAdjustments`, `useFinanceAdjustments` | `/finance/accounting/adjustments` |
| Bank reconciliation | `accountBankReconciliation`, `useFinanceBankReconciliations` | `/finance/accounting/reconciliation` |
| Intercompany and consolidation | `accountIntercompany`, `useFinanceIntercompany` | `/finance/accounting/intercompany` |
| Financial statements | `accountFinancialStatements`, `useFinanceFinancialStatements` | `/finance/statements` |
| Budget versions | `planningBudgetVersions`, `useFinanceBudgetVersions` | `/finance/planning/budgets` |
| Forecast assumptions | `planningForecastAssumptions`, `useFinanceForecastAssumptions` | `/finance/planning/forecast` |

These are higher-priority Finance pages than duplicate `live-*` routes, board prototypes, or mock market analyzers because their ownership and backend substrate already exist.

## Target Information Architecture

| Group | Target routes |
| --- | --- |
| Overview | `/finance/` |
| Cash & Treasury | `/finance/accounts`, `/finance/cashflow`, `/finance/accounting/reconciliation` |
| Accounting | `/finance/log`, `/finance/accounting`, `/finance/accounting/close`, `/finance/accounting/adjustments`, `/finance/accounting/intercompany` |
| Working Capital | `/finance/receivables`, `/finance/invoices`, `/finance/expenses`, `/finance/approvals`, `/finance/vendors` |
| Planning | `/finance/planning/budgets`, `/finance/planning/forecast` |
| Reporting | `/finance/statements`, `/finance/reports` |
| Payments | `/finance/merchants`, `/finance/card-management` |
| Tax | `/finance/taxes` |

Working-capital routes should not be promoted merely because a prototype exists. AR, invoices, vendor AP, collections, payment scheduling, and reconciliation must satisfy the existing CFO feature checklist first.

## Recommended Route Disposition

### Keep in Finance

- `/finance/`
- `/finance/accounts`
- `/finance/cashflow`
- `/finance/log`
- `/finance/approvals`, renamed in navigation to Expense Approvals
- `/finance/reports`
- `/finance/vendors`
- `/finance/taxes`, preview
- `/finance/card-management`, preview
- `/finance/payment-processor`, renamed to `/finance/merchants`

### Add to Finance

- `/finance/accounting`
- `/finance/accounting/close`
- `/finance/accounting/adjustments`
- `/finance/accounting/reconciliation`
- `/finance/accounting/intercompany`
- `/finance/statements`
- `/finance/planning/budgets`
- `/finance/planning/forecast`

### Move to App Shell

- Finance Memory presentation, if retained.
- Site payment-provider selection UI.

### Return to Sandbox or focused tools

- Board prototype pages.
- Income and expense log prototype pages.
- Mock income, expense, AR, and invoice pages until backend-owned replacements exist.
- Currency & Commodities.
- Crypto Market Analyzer.
- Housing Market Analyzer.

### Convert to redirects

- `/finance/live-dashboard`
- `/finance/account-health`
- `/finance/live-cashflow`
- `/finance/live-log`
- `/finance/live-approvals`
- `/finance/live-reports`
- `/finance/payment-processor` after `/finance/merchants` becomes canonical
- Existing aliases such as `/finance/bank-accounts`, `/finance/ledger`, and `/finance/statements` must be reconciled carefully because `/finance/statements` is recommended to become a real canonical analysis page rather than remain a redirect to reports.

## Migration Risks

### Existing links and saved URLs

The route contract, Sandbox redirect table, route indexes, launch surfaces, command palette, tests, and possible user bookmarks may refer to current paths. Renames and removals require a compatibility window.

### Permission mismatches

Sandbox is admin-gated while Finance uses Finance permissions. Redirecting a Finance user to a Sandbox prototype can create a denial that did not previously exist. Removed Finance routes need a deliberate unavailable state or an access-aware handoff rather than an unconditional cross-app redirect.

### Telemetry continuity

Changing canonical route paths changes telemetry event names generated from route paths. Compatibility redirects and old-to-new event interpretation should be documented.

### Dirty working tree

The Finance app already contains user changes across layout and page files. Any implementation should use scoped diffs and avoid overwriting unrelated edits.

### Source proof is not runtime proof

The route tests prove internal contract consistency. They do not prove that the live App Shell proxy, Finance runtime, authentication, permissions, backend data, or browser rendering works.

## Proof Collected

### Source and test lane

```bash
bun test route-contract.test.ts navigation.test.ts route-visibility.test.ts \
  finance-route-visibility.test.ts routes-access-gate.test.ts \
  finance-api-contract.test.ts finance-write-surfaces.test.ts \
  finance-card-management.test.ts finance-ga-route-smoke.test.ts \
  finance-routing-ownership.test.ts route-migration.test.ts \
  observability/platform-events.test.ts
```

Result:

```text
57 pass
0 fail
861 expectations
```

Additional source proof:

- App Shell route and payment-provider ownership tests: 20 pass.
- Sandbox route-contract tests: 8 pass.
- Route-index master selection tests: 6 pass.
- `bun run quality:shell`: pass.
- Finance Next 16.2.4 production build: pass.
- Scoped route-index refresh and check: current.

### Browser and frontend-runtime lane

The exact current-checkout Finance production build was served on
`127.0.0.1:3114`. With the staged preview and seeded lab runtime enabled, the
browser rendered:

- `/finance/`.
- `/finance/accounting`.
- `/finance/accounting/close`.
- `/finance/statements`.
- `/finance/planning/budgets`.
- `/finance/planning/forecast`.

After the final rebuild and merchant API-contract repair, a fresh browser session
reached the Merchants access-required `401` state. Reusing the App Shell's local
test-login cookie then rendered the current-checkout `/finance/merchants` page
with:

- `Local Test Organization`.
- A 20-day-old integrated snapshot warning.
- The empty Merchants table.
- Write access paused because live shell state could not be verified.

This proves the rebuilt route, access gate, stale state, empty state, and
read-only fallback. It is not healthy authenticated backend proof.

Compatibility proof:

- `/finance/live-cashflow?lab=true&labData=seed&financePreviewRoutes=staged&debug=1`
  reached `/finance/cashflow?lab=true&labData=seed&financePreviewRoutes=staged`.
  Approved runtime keys survived, `debug` was discarded, and the target rendered
  without a redirect loop.
- `/finance/payment-processor` reached `/finance/merchants`.
- Through the exact authenticated App Shell, the removed
  `/finance/site-payment-providers`, `/finance/board/meetings`, and
  `/finance/tools/crypto-analyzer` URLs returned `200` and rendered the App
  Shell payment-provider integrations panel, Sandbox Board Meetings, and
  Sandbox Crypto Market Analyzer respectively.

### Exact App Shell and authentication lane

The default Docker App Shell on port 3000 mounts:

```text
/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send
```

It was not used as current-checkout proof. Instead, the exact checkout was built
and served as:

- App Shell: `127.0.0.1:3120`.
- Finance: `127.0.0.1:3004`, the shell's configured Finance origin.

The exact shell's local test login created an active admin backend session:
`/backend/session/check` returned `200`. Through that session, all seven
retained GA Finance routes returned `200` and hydrated:

- Overview.
- Accounts.
- Cash Flow.
- Finance Log.
- Expense Approvals.
- Reports.
- Vendors.

The run showed integrated snapshot values where available and deliberate empty
states where the source collections contained no rows. The snapshot was 20 days
old, so this is authenticated integrated proof, not freshness/promotion proof.

The first exact shell-to-Finance attempt exposed a production CSP failure:
`@wa-aas/realtime` created its Ably import with `new Function`. Replacing that
with `import("ably")`, rebuilding Finance, and rerunning the route removed the
`unsafe-eval` failure. The realtime tests and typecheck pass.

### API-contract lane

The focused API-contract test exposed missing shared merchant operations. The
contract/schema now covers merchant list/detail/create/update/transition,
owners, bank accounts, onboarding, ledger, balances, fee schedules and
previews, payouts and settings, disputes, chargeback ratios, risk review, and
Stripe payfac webhook ingestion. The focused contract suite passes after the
repair.

Authenticated API proof through the exact shell:

- `/backend/session/check`: `200`.
- `/backend/finance/accounting`: `503`, with the deliberate no-snapshot error.
- `/backend/finance/planning/budget-versions`: `503`, same no-snapshot state.
- `/backend/finance/planning/forecast-assumptions`: `503`, same no-snapshot
  state.

The accounting page rendered the matching unavailable state. These responses
prove authentication and failure-state handling, while the empty database keeps
accounting/planning promotion blocked.

### Database lane

The inspected PostgreSQL schema contains the accounting and planning tables.
All 18 representative tables contained zero rows:

- Accounting adjustments, bank reconciliations/exceptions, chart accounts,
  close periods/tasks, entity books, financial statements/lines, intercompany
  balances/eliminations, and journal entries.
- Budget versions/lines/approvals and forecast assumption sets/driver
  assumptions.

No real sample-value comparison is possible from empty tables. Keeping the new
accounting and planning routes preview-only is therefore the correct result.

### Broad guard lanes

- `bun run check:repo-structure` failed on 1,157 broad pre-existing/global
  findings, led by generated `.turbo` directories and whitespace-path debt
  outside this Finance migration.
- Finance `check-types` exits green without checking the app source because its
  include pattern targets a nonexistent subtree. A corrected diagnostic reaches
  broad pre-existing dependency/type debt, so the nominal green command is not
  recorded as proof.

## Conclusion

The route and ownership correction is implemented. Finance now has a narrower
canonical contract, explicit App Shell and Sandbox handoffs, native preview
accounting/planning pages, and focused regression coverage.

The route architecture, exact authenticated shell path, owner destinations, GA
routes, and preview failure states are proven. Remaining work is promotion data
and broad guard debt: populate or otherwise obtain representative
accounting/planning data, record a fresh healthy-integrated state, repair the
Finance typecheck scope, and address repo-wide structure findings outside this
migration before promoting preview routes.
