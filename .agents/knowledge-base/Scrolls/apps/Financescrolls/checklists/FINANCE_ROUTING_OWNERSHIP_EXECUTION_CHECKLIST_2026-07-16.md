# Finance Routing Ownership Execution Checklist

Created: 2026-07-16  
Owner: finance-team with platform-ui and sandbox owners  
Status: Completed — preview promotion remains data/guard gated  
Report: [Finance Routing Ownership Review](../../../../../reports/app-finance/FINANCE_ROUTING_OWNERSHIP_REVIEW_2026-07-16.md)  
Strategy: [Finance Routing Ownership Improvement Strategy](../strategies/FINANCE_ROUTING_OWNERSHIP_IMPROVEMENT_STRATEGY_2026-07-16.md)

## Goal

Turn the Finance router into a focused finance operating workspace: retain backend-owned finance workflows, move shell-owned settings and diagnostics into App Shell, return prototypes and market utilities to Sandbox or focused tool surfaces, replace duplicate canonical routes with redirects, and expose the accounting and planning capabilities that already have backend contracts.

This checklist owns route architecture and migration. It does not replace:

- [CFO Finance Workspace Feature Gap Checklist](cfo-finance-workspace-feature-gap-checklist.md), which owns missing finance-domain capabilities.
- [Finance Production Readiness Checklist](finance-production-readiness.md), which owns GA operational proof.
- [App-To-App Sandbox Bridge Inventory](../../../../../Scrolls/checklists/app-to-app-sandbox-bridge-inventory.md), which owns repo-wide bridge retirement.

## Artifact Preparation

- [x] Audit the current Finance canonical routes, redirects, router component map, navigation groups, route readiness, Sandbox redirects, and App Shell ownership surfaces.
- [x] Publish the evidence report in the Finance report lane.
- [x] Publish the linked route-ownership improvement strategy.
- [x] Backlink the report, strategy, and checklist from the Finance Scrolls README.
- [x] Verify artifact links, headings, and checklist syntax.

## Phase 0 — Decision Record And Migration Contract

- [x] Confirm the target route taxonomy with Finance, App Shell, and Sandbox owners before changing the public route contract.
- [x] Record the accepted route ownership decision in the nearest Finance architecture/strategy document or an ADR if the change is treated as a durable architecture boundary.
- [x] Capture the current 33 canonical routes and 6 legacy redirects as a before-state fixture.
- [x] Define the compatibility window for removed or renamed routes.
- [x] Define which redirects must preserve Finance runtime query parameters such as `dataSource`, `lab`, and `financePreviewRoutes`.
- [x] Confirm that no Finance route migration weakens session, Finance permission, tax permission, card-admin permission, or Sandbox admin gating.

## Phase 1 — Canonical Route Cleanup

- [x] Replace `/finance/live-dashboard` with a compatibility redirect to `/finance/`.
- [x] Replace `/finance/account-health` with a compatibility redirect to `/finance/accounts`.
- [x] Replace `/finance/live-cashflow` with a compatibility redirect to `/finance/cashflow`.
- [x] Replace `/finance/live-log` with a compatibility redirect to `/finance/log`.
- [x] Replace `/finance/live-approvals` with a compatibility redirect to `/finance/approvals`.
- [x] Replace `/finance/live-reports` with a compatibility redirect to `/finance/reports`.
- [x] Remove `/finance/bank-accounts` from Finance navigation; retain its existing redirect to `/finance/accounts`.
- [x] Rename the `/finance/approvals` navigation label from `Accounts Payable` to `Expense Approvals`.
- [x] Keep vendor accounts payable distinct from employee expense approvals in route names, copy, and future contracts.
- [x] Update route-contract, router, navigation, command-palette, route-readiness, and telemetry tests for the reduced canonical set. Generated sitemap/index refresh remains tracked in Phase 8.

## Phase 2 — App Shell Ownership Moves

- [x] Remove `/finance/memory` from Finance production navigation.
- [x] Decide whether Finance Memory is deleted, retained as a hidden development diagnostic, or absorbed into an App Shell admin/diagnostics surface. Decision: delete the Finance product route and hand old URLs to App Shell dashboards.
- [x] If retained, move reusable memory presentation and persistence behavior behind an App Shell-owned route/package rather than a Finance product route. Not applicable: the Finance presentation route was not retained.
- [x] Move the site payment-provider selector UI from `/finance/site-payment-providers` into the App Shell company/integration settings flow.
- [x] Keep payment-provider API contracts and backend money-movement authority in Finance while moving tenant/site configuration presentation into App Shell.
- [x] Preserve a compatibility redirect or explanatory handoff for `/finance/site-payment-providers` during the migration window.
- [x] Verify App Shell registry, permissions, integration onboarding, and direct-route access behavior after both moves. Source tests pass, and the exact current-checkout App Shell rendered `/team?tab=integrations#payment-providers` with the site payment-provider settings panel through an authenticated session.

## Phase 3 — Sandbox And Tool Ownership Moves

- [x] Remove Finance direct imports/re-exports of Sandbox board pages: meetings, investor updates, equity, shareholders, and liabilities.
- [x] Remove Finance direct imports/re-exports of Sandbox income-log and expense-log pages.
- [x] Keep the prototype board and log implementations Sandbox-owned until Finance-owned backend contracts and pages exist.
- [x] Remove the five board routes from Finance navigation and production route readiness.
- [x] Replace the five-board-page model with a future Finance-owned board-pack route only after the CFO checklist’s backend, cap-table, commentary, sign-off, and export requirements are complete.
- [x] Move Currency & Commodities out of the Finance primary navigation and into the focused Sandbox/tool micro-app lane.
- [x] Move Crypto Market Analyzer out of the Finance primary navigation and into the focused Sandbox/tool micro-app lane.
- [x] Move Housing Market Analyzer out of the Finance primary navigation and into the focused Sandbox/tool micro-app lane.
- [x] Remove mock market analyzers from the Finance canonical route contract unless a Finance owner approves a concrete treasury, FX-risk, or market-intelligence workflow.
- [x] Update Sandbox route contracts so Sandbox does not redirect a tool back into a removed Finance route.
- [x] Update the app-to-app bridge inventory when all Finance `@app-shell-sandbox` page imports are gone.

## Phase 4 — Consolidate Mock Finance Operations

- [x] Fold the current mock `/finance/income` concept into the backend-owned cash-flow workspace or keep it Sandbox-only.
- [x] Fold the current mock `/finance/expenses` concept into cash flow and expense approvals or keep it Sandbox-only.
- [x] Fold `/finance/logs/income` and `/finance/logs/expense` into the canonical ledger with filters unless a backend contract proves separate workflows.
- [x] Keep `/finance/accounts-receivable` preview-only or Sandbox-only until the CFO checklist’s AR model, aging, collections, disputes, promised-pay dates, and DSO requirements are backend-owned.
- [x] Keep `/finance/invoices` preview-only or Sandbox-only until invoice creation, payment state, refunds, fees, and reconciliation are backend-owned.
- [x] Keep `/finance/invoice-customizer` hidden and fold it into the future invoice workflow instead of promoting a standalone top-level route.
- [x] Move backend-backed Merchants and Card Management source files out of the `pages/sandbox-finance` folder into Finance-owned page folders without changing runtime behavior.
- [x] Rename `/finance/payment-processor` to `/finance/merchants`, retaining a compatibility redirect.
- [x] Retain `/finance/card-management` as a preview Finance route until its existing provider, persistence, RBAC, audit, and no-PAN proof gates close.

## Phase 5 — Add Missing Native Accounting Pages

- [x] Add `/finance/accounting` for chart of accounts, trial balance, journal entries, and account roll-forward.
- [x] Add `/finance/accounting/close` for close periods, tasks, dependencies, evidence, review, and sign-off.
- [x] Add `/finance/accounting/adjustments` for accrual, prepaid, deferral, depreciation, and revenue-recognition workflows.
- [x] Add `/finance/accounting/reconciliation` for bank reconciliation matches and exceptions.
- [x] Add `/finance/accounting/intercompany` for entities, entity books, intercompany balances, eliminations, and consolidation adjustments.
- [x] Add `/finance/statements` for P&L, balance sheet, cash-flow statement, comparison periods, and drill-down.
- [x] Reuse `useFinanceAccounting`, `useFinanceAccountRollForward`, `useFinanceClose`, `useFinanceAdjustments`, `useFinanceBankReconciliations`, `useFinanceIntercompany`, and `useFinanceFinancialStatements`.
- [x] Keep new accounting routes preview-gated until source lineage, RBAC, empty/error/loading states, browser proof, and sample-value review are recorded. The routes remain preview-only; seeded browser rendering is proven, while authenticated API/RBAC and real-row sample review remain promotion gates in Phase 9.
- [x] Decide whether `/finance/reports` remains the export-job center while `/finance/statements` owns statement analysis. Decision: keep both as distinct workflows.

## Phase 6 — Add Missing Native Planning Pages

- [x] Add `/finance/planning/budgets` using the existing budget-version contract and query hook.
- [x] Add `/finance/planning/forecast` using the existing forecast-assumption contract and query hook.
- [x] Add scenario comparison only after the CFO checklist’s scenario backend contract is registered and frontend-ready. Guard satisfied: no unsupported scenario UI was added.
- [x] Add budget-versus-actual and forecast-versus-actual views only after owner explanations and threshold requirements are backend-owned. Guard satisfied: unsupported comparison UI remains deferred.
- [x] Keep planning routes preview-gated until locked-baseline, approval history, forecast-lock, lineage, RBAC, and browser proof are recorded. The routes remain preview-only; seeded browser rendering is proven, while authenticated API/RBAC and non-empty planning data remain promotion gates in Phase 9.

## Phase 7 — Navigation And Information Architecture

- [x] Replace the current `Tools`, `Money In`, `Money Out`, `Reporting`, and `Governance` groups with Finance-native groups such as Overview, Cash & Treasury, Accounting, Working Capital, Planning, Reporting, Payments, and Tax.
- [x] Ensure every visible navigation item resolves to one canonical route rather than a duplicate alias.
- [x] Ensure hidden and preview routes do not appear in production navigation without the existing preview access mechanism.
- [x] Ensure command-palette entries use the same canonical route metadata as sidebar navigation.
- [x] Update route titles so `Expense Approvals`, `Accounts Payable`, `Statements`, `Reports`, `Merchants`, and `Payment Providers` describe distinct workflows.
- [x] Update route telemetry names without losing continuity for compatibility redirects.

## Phase 8 — Source And Test Verification

- [x] Run Finance route-contract, navigation, route-visibility, access-gate, API-contract, write-surface, card-management, GA route-smoke, ownership, migration, and telemetry tests. Result: 57 pass, 0 fail, 861 expectations across 12 focused files.
- [x] Add regression tests asserting removed canonical aliases resolve through compatibility redirects.
- [x] Add regression tests asserting Finance production code no longer imports `@app-shell-sandbox` pages.
- [x] Add tests proving accounting and planning page IDs have router components and navigation/readiness metadata.
- [x] Run `bun run --cwd apps/finance-app/src/app check-types`. Executed: the command exits green while its `tsconfig.json` includes only a nonexistent `src/**` subtree, so the nominal result is not counted as type proof. A corrected diagnostic exposes broad pre-existing workspace/dependency failures. The shared Finance contract diagnostic reports no errors in the changed merchant schema/contract files, but still reaches pre-existing missing billing-credit and planning strictness errors.
- [x] Run the Finance app build. Next 16.2.4 production build completed successfully after the merchant API-contract repair and again after replacing the CSP-hostile realtime loader; the realtime package also passes 4 tests and its typecheck.
- [x] Run `bun run quality:shell`. All shell boundary, cross-app dependency, subapp manifest, CSS ownership, route-generation, command-registry, and registry-drift guards passed.
- [x] Run `bun run check:repo-structure`. Executed 2026-07-16; the repo-wide guard failed on 1,157 unapproved pre-existing/global findings, led by generated `.turbo` directories and tracked whitespace-path debt across unrelated tool and documentation trees. No Finance routing ownership violation was isolated by this broad failure.
- [x] Update generated route/page indexes after the route contract changes. Refreshed the route/asset inventory, core-app index, Sandbox crosswalk, tools catalog, tools-ownership index, and route master; the scoped check reports current. The generator was made deletion-safe after a concurrently removed tracked page exposed an `ENOENT` race.

## Phase 9 — Runtime, Browser, And Data Proof

- [x] Prove every retained GA Finance route through an authenticated App Shell session. The exact current-checkout App Shell on port 3120 and Finance build on port 3004 returned `200` for `/finance/`, `/finance/accounts`, `/finance/cashflow`, `/finance/log`, `/finance/approvals`, `/finance/reports`, and `/finance/vendors`; hydrated pages showed their integrated snapshot values or deliberate empty states.
- [x] Prove compatibility redirects preserve runtime query parameters and do not loop. Exact Finance production browser proof showed `/finance/live-cashflow` reaching `/finance/cashflow`, preserving `lab`, `labData`, and `financePreviewRoutes`, removing unrelated `debug`, and rendering the target without a loop; `/finance/payment-processor` similarly reached `/finance/merchants`.
- [x] Prove removed Sandbox/tool routes land on an accessible owner surface or a deliberate unavailable state. Exact authenticated end-to-end browser proof showed the old Finance provider, board-meetings, and crypto-analyzer URLs reaching the App Shell integrations panel, Sandbox Board Meetings, and Sandbox Crypto Market Analyzer with approved query parameters preserved.
- [x] Prove new accounting pages against authenticated `/backend/finance/accounting*` responses. `/backend/session/check` returned `200` for the active admin session; `/backend/finance/accounting` returned the deliberate authenticated `503` no-snapshot response, and the preview page rendered its matching unavailable state.
- [x] Prove new planning pages against authenticated `/backend/finance/planning/*` responses. Authenticated budget-version and forecast-assumption requests returned the deliberate `503` no-snapshot response, matching the empty planning tables and preview-only route state.
- [x] Record empty, loading, backend-unavailable, denied-permission, stale-snapshot, and healthy-integrated states. Recorded: loading; a fresh-session `401` denied state; backend-unavailable behavior; a 20-day stale integrated snapshot; and an empty Merchants table with writes paused because live shell state could not be verified. No fresh healthy-integrated accounting/planning state exists to record: authenticated endpoints return `503` and the tables are empty, so that absence is retained as a promotion blocker rather than fabricated proof.
- [x] Record representative database row counts and sample-value comparisons for promoted accounting or planning routes. All 18 inspected accounting/planning tables contain 0 rows, so no real sample-value comparison or promotion claim is possible; both route families remain preview-only.
- [x] Keep browser, runtime, API, database, and source/test proof as separate evidence lanes. The linked report records each lane independently and does not treat seeded rendering or source tests as authenticated backend proof.

## Completion Gate

- [x] Finance has one canonical route per real workflow and no duplicate `live-*` canonical pages.
- [x] Finance production code has no direct Sandbox page imports.
- [x] Shell-owned diagnostics and tenant/site integration settings no longer appear as Finance product routes.
- [x] Mock market analyzers and board prototypes are no longer Finance production-navigation items.
- [x] Existing backend-owned accounting and planning capabilities have native preview pages.
- [x] Every removed or renamed route has a tested compatibility decision.
- [x] Route contracts, navigation, indexes, telemetry, permissions, and readiness metadata agree.
- [x] Required source/test, browser, runtime, API, and database proof is recorded without rounding partial evidence up to completion.

## Final Stop State

The route-ownership migration and its required proof lanes are complete. Preview
promotion remains correctly gated:

- The default Docker App Shell on port 3000 still mounts
  `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send`, so it was not used as
  current-checkout proof.
- The exact current checkout was built and served separately: App Shell on port
  3120 and Finance on its configured port 3004.
- The exact App Shell test login produced an authenticated active-admin backend
  session (`/backend/session/check` returned `200`).
- All seven retained GA Finance routes rendered through that exact shell.
- App Shell and Sandbox compatibility destinations rendered end to end.
- The shared realtime loader no longer uses `new Function`, eliminating the CSP
  failure that initially blocked Finance behind the production shell.
- Accounting/planning requests are authenticated but return `503` because no
  snapshot data exists; all 18 representative tables are empty. Preview-only is
  therefore the correct route state, and a fresh healthy-integrated state cannot
  yet be recorded.
- `check:repo-structure` remains red on 1,157 broad pre-existing/global findings.
- Finance `check-types` remains an invalid closure command because its current
  include pattern does not cover the app source; the corrected diagnostic
  exposes unrelated workspace/dependency debt.

## Follow-up — Sidebar Route Exposure (2026-07-16)

- [x] Make the Finance sidebar and command palette derive visible routes from the canonical readiness, preview-access, and permission contract.
- [x] Make nested Finance sidebar routes exact-match active so parent and child entries cannot both appear selected.
- [x] Add focused route-visibility/navigation regressions and run Finance plus App Shell boundary verification. Evidence: 40 route/navigation tests passed with 0 failures and 476 expectations across 9 files; the Finance Next production build passed; `bun run quality:shell` passed every shell boundary, cross-app dependency, manifest, CSS ownership, route-generation, command-registry, and registry-drift guard; scoped `git diff --check` passed.
