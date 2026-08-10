# Finance Routing Ownership Improvement Strategy

Created: 2026-07-16  
Owner: finance-team with platform-ui and sandbox owners  
Status: Implemented and exact-runtime proven; preview promotion remains data-gated  
Source report: [Finance Routing Ownership Review](../../../../../reports/app-finance/FINANCE_ROUTING_OWNERSHIP_REVIEW_2026-07-16.md)  
Execution checklist: [Finance Routing Ownership Execution Checklist](../checklists/FINANCE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md)

## Objective

Reshape the Finance app into a coherent finance operating workspace with one canonical route per real workflow, explicit ownership boundaries, and native pages for backend capabilities that already exist.

The strategy reduces route surface before adding new pages:

1. Collapse duplicate aliases.
2. Move shell-owned and tool-owned surfaces to their owners.
3. Retire direct Sandbox page bridges.
4. Add native accounting and planning pages.
5. Promote only with separate source/test, browser, runtime, API, and database proof.

## Accepted Decision Record

Accepted: 2026-07-16  
Decision owners: finance-team, platform-ui, and sandbox owners  
Implementation authority: user-directed execution of the linked checklist

The route taxonomy and ownership boundary in this strategy are accepted as the
repository migration contract:

- Finance owns money-domain workflows, Finance contracts, Finance permissions,
  and Finance API-backed pages.
- App Shell owns tenant/site integration configuration and cross-app
  diagnostics presentation.
- Sandbox owns board, log, market-radar, and other prototype surfaces until a
  promoted app has an approved backend-owned workflow.
- Removed and renamed Finance URLs receive compatibility handling through
  2026-10-14, a 90-day review window.
- Redirects preserve the approved runtime keys `dataSource`, `lab`, `seed`,
  `labData`, `allowLocalLabData`, and `financePreviewRoutes`.
- Finance session and permission checks remain in force for Finance pages;
  tax and card routes retain their specialized gates; Sandbox destinations
  remain admin-only; App Shell settings remain session-protected.

This acceptance authorizes source migration. It does not promote preview routes
to GA or substitute for browser, API, runtime, or database evidence.

## Execution Status — 2026-07-16

Waves 0 through 6 are implemented at the source-contract level:

- Finance now has 21 canonical routes instead of the 33-route before state.
- Duplicate `live-*`, health, and alternate-name paths are compatibility
  redirects with approved runtime-query preservation.
- App Shell owns payment-provider configuration presentation.
- Sandbox owns the removed board, Finance-log prototype, and market-radar
  surfaces.
- Finance production code no longer imports Sandbox pages directly.
- Merchants and Card Management use Finance-owned source pages.
- Native preview pages exist for Accounting, Close, Adjustments,
  Reconciliation, Intercompany, Statements, Budgets, and Forecast.
- Sidebar, command palette, route readiness, telemetry, permissions, generated
  indexes, and compatibility tests align with the reduced contract.

Focused proof is green:

- Finance routing/ownership suite: 57 pass.
- App Shell route/payment-provider suite: 20 pass.
- Sandbox route-contract suite: 8 pass.
- Finance production build and `quality:shell`: pass.
- Scoped route indexes: current.

The default Docker App Shell mounts a different checkout, so exact proof used a
current-checkout App Shell build on port 3120 and Finance build on port 3004.
That runtime produced an active authenticated admin backend session, rendered
all seven retained GA routes, and followed Finance compatibility URLs to the
real App Shell and Sandbox owner surfaces. A CSP-hostile realtime loader found
during this proof was replaced with a normal Ably dynamic import and verified by
tests, typecheck, rebuild, and browser rerun.

The strategy remains promotion-gated only because accounting/planning requests
return authenticated no-snapshot `503` responses and the representative tables
are empty. That is a data/freshness gate, not a reason to restore the removed
Finance routes or promote preview pages.

## Desired Outcome

Finance navigation should answer a simple user question: where do I go to understand, control, plan, and report the company’s money?

The target groups are:

- Overview.
- Cash & Treasury.
- Accounting.
- Working Capital.
- Planning.
- Reporting.
- Payments.
- Tax.

App Shell should own:

- Workspace and integration onboarding.
- Tenant/site configuration.
- Cross-app diagnostics.
- Generic shell memory and platform-event inspection.

Sandbox or focused tool surfaces should own:

- Mock prototypes.
- Design explorations.
- Market radars without a finance-system-of-record workflow.
- Board prototypes that do not yet read Finance-owned, signed-off data.

## Strategic Principles

### One workflow, one canonical route

Do not keep `live-*`, health, or alternate-name routes canonical when they render the same component. Keep old URLs as redirects during a compatibility window.

### Backend ownership precedes product promotion

A polished page is not a Finance product workflow until the backend contract, persistence, source lineage, permissions, audit behavior, and failure states are owned.

### Cross-app imports are migration debt

Finance must not load App Shell Sandbox pages as production page implementations. Shared contracts and shared UI packages are valid seams; sibling-app page imports are not.

### Configuration belongs at the shell boundary

Selecting a site integration or inspecting cross-app memory is a shell-level concern even when the affected API belongs to Finance.

### Route readiness remains explicit

New accounting and planning pages should start preview-gated. Route visibility should continue to derive from the Finance route-readiness contract and permission checks.

### Compatibility is designed, not improvised

Every removal or rename needs a deliberate redirect, unavailable state, or access-aware handoff. Redirects must preserve the approved Finance runtime query parameters and must not create loops.

## Target Route Model

### Canonical routes

| Group | Canonical route | Purpose | Initial readiness |
| --- | --- | --- | --- |
| Overview | `/finance/` | Liquidity, alerts, snapshot freshness, operating summary | Ready |
| Cash & Treasury | `/finance/accounts` | Bank accounts, balances, source health | Ready |
| Cash & Treasury | `/finance/cashflow` | Cash position, inflows, outflows, runway inputs | Ready |
| Cash & Treasury | `/finance/accounting/reconciliation` | Bank-to-ledger reconciliation and exceptions | Preview |
| Accounting | `/finance/log` | Canonical transaction ledger | Ready |
| Accounting | `/finance/accounting` | Chart of accounts, trial balance, journals, roll-forward | Preview |
| Accounting | `/finance/accounting/close` | Close periods, tasks, evidence, review, sign-off | Preview |
| Accounting | `/finance/accounting/adjustments` | Accrual and adjustment workflows | Preview |
| Accounting | `/finance/accounting/intercompany` | Entity books, balances, eliminations, consolidation | Preview |
| Working Capital | `/finance/approvals` | Employee expense approvals | Ready |
| Working Capital | `/finance/vendors` | Vendor records, contracts, invoices, spend | Ready |
| Working Capital | `/finance/accounts-receivable` | Seeded AR and collections preview | Preview; do not promote until backend-owned |
| Working Capital | `/finance/invoices` | Seeded invoice lifecycle preview | Preview; do not promote until backend-owned |
| Working Capital | `/finance/payables` | Vendor AP, bill approval, payment runs | Deferred until backend-owned |
| Planning | `/finance/planning/budgets` | Budget versions, locked baseline, approvals | Preview |
| Planning | `/finance/planning/forecast` | Forecast assumptions and later scenarios | Preview |
| Reporting | `/finance/statements` | P&L, balance sheet, cash-flow statement, drill-down | Preview |
| Reporting | `/finance/reports` | Templates, export jobs, downloads, retention/audit | Ready |
| Payments | `/finance/merchants` | Merchant onboarding, balances, payouts, fees, disputes, risk | Preview |
| Payments | `/finance/card-management` | Card program and controls | Preview |
| Tax | `/finance/taxes` | Personal tax intake, review, and export | Preview |

### Compatibility redirects

| Old path | Target |
| --- | --- |
| `/finance/live-dashboard` | `/finance/` |
| `/finance/account-health` | `/finance/accounts` |
| `/finance/live-cashflow` | `/finance/cashflow` |
| `/finance/live-log` | `/finance/log` |
| `/finance/live-approvals` | `/finance/approvals` |
| `/finance/live-reports` | `/finance/reports` |
| `/finance/payment-processor` | `/finance/merchants` |
| `/finance/bank-accounts` | `/finance/accounts` |
| `/finance/ledger` | `/finance/log` |
| `/finance/accounts-payable` | `/finance/approvals` during the compatibility window; later reserve AP naming for vendor payables |

`/finance/statements` should stop redirecting to `/finance/reports` once the native financial-statements page lands.

## Route Ownership Decisions

### Keep and strengthen in Finance

- Snapshot-backed overview, accounts, cash flow, ledger, vendors, expense approvals, and report exports.
- Personal taxes and card management as preview workflows.
- Merchant/payfac functionality under the clearer `/finance/merchants` route.
- Future backend-owned AR, invoices, payables, treasury, planning, and accounting pages.

### Move to App Shell

#### Finance Memory

Preferred decision:

- Remove it from Finance navigation immediately.
- Retain it temporarily as a hidden development route only if current debugging depends on it.
- Later absorb its useful event-viewing behavior into an App Shell diagnostics surface.

The App Shell route should own storage, cross-app event selection, retention controls, and operator access. Finance can contribute Finance event metadata without owning the page.

#### Site Payment Providers

Preferred decision:

- Put site/provider selection in the App Shell integration settings experience.
- Keep Finance contracts and backend enforcement for provider choice and money movement.
- Link from Finance merchant/payment areas to App Shell settings when configuration is required.

### Move to Sandbox or focused tools

#### Board pages

Keep meetings, investor updates, equity, shareholders, and liabilities as Sandbox prototypes until the Finance domain owns:

- Signed financial statements.
- Board-approved plans and forecast locks.
- Cap-table/equity data.
- CFO commentary and version history.
- Sign-off history.
- Board-pack generation and audited exports.

When those capabilities exist, build one Finance board-pack workflow rather than copying five Sandbox pages back into Finance.

#### Logs and mock operating pages

- Consolidate income and expense logs into the Finance ledger using filters.
- Consolidate mock income and expense analysis into cash flow and approvals where possible.
- Keep AR and invoice prototypes outside production navigation until backend contracts exist.
- Keep invoice customization nested inside the future invoice workflow.

#### Market tools

- Move Currency & Commodities to a focused tool/micro-app.
- Move Crypto Market Analyzer to a focused tool/micro-app.
- Move Housing Market Analyzer to a focused tool/micro-app.

Finance may deep-link to these tools later, but they should not be canonical Finance workspace routes without an approved treasury or forecasting use case.

## Delivery Waves

### Wave 0 — Freeze and decision record

Purpose: prevent more route sprawl while the ownership model changes.

Actions:

- Approve the target route table.
- Record the before-state route fixture.
- Define redirect duration and runtime-query preservation rules.
- Define permission behavior for routes leaving Finance.
- Stop adding new canonical Finance routes until the cleanup contract is accepted.

Exit criteria:

- Finance, App Shell, and Sandbox owners agree on every current route’s destination.
- The execution checklist is the single migration record.

### Wave 1 — Low-risk canonical cleanup

Purpose: shrink the contract without changing page behavior.

Actions:

- Convert the six duplicate canonical routes to redirects.
- Remove the sidebar’s redirected `/finance/bank-accounts` item.
- Rename Accounts Payable to Expense Approvals.
- Update tests, indexes, command-palette entries, readiness metadata, and telemetry handling.

Exit criteria:

- One canonical route remains for each existing duplicate component.
- Redirect tests prove query preservation and no loops.

### Wave 2 — Shell ownership handoff

Purpose: remove non-finance product concepts from Finance navigation.

Actions:

- Remove Finance Memory from production navigation.
- Move site payment-provider configuration into App Shell integrations.
- Preserve Finance backend authority.
- Add access-aware compatibility handoffs.

Exit criteria:

- Shell-owned surfaces are reachable through App Shell.
- Finance no longer presents generic diagnostics or site integration settings as Finance product pages.

### Wave 3 — Sandbox bridge retirement

Purpose: enforce the app boundary.

Actions:

- Remove all Finance `@app-shell-sandbox` page imports.
- Return board and log prototypes to Sandbox ownership.
- Reconcile Sandbox redirects that currently point to Finance.
- Update the repo-wide bridge inventory.

Exit criteria:

- Finance production source has no direct Sandbox page imports.
- Sandbox and Finance route contracts do not redirect users in circles.

### Wave 4 — Mock and tool cleanup

Purpose: remove prototype breadth from the Finance primary experience.

Actions:

- Move market analyzers into focused tools.
- Consolidate mock income/expense/log pages.
- Keep AR, invoices, and invoice customization hidden or Sandbox-only until backend readiness.
- Move backend-backed Merchant and Card pages out of the `sandbox-finance` source directory.

Exit criteria:

- Finance navigation contains only owned workflows.
- The `sandbox-finance` directory no longer hides production-owned Finance pages.

### Wave 5 — Accounting pages

Purpose: expose the strongest missing backend-owned Finance capability.

Actions:

- Build Accounting, Close, Adjustments, Reconciliation, Intercompany, and Statements pages.
- Reuse the existing query hooks and API schemas.
- Add loading, empty, error, unavailable, stale, and denied states.
- Keep routes preview-gated.

Exit criteria:

- Every existing accounting query hook is consumed by an intentional page or explicitly deferred.
- Browser proof shows backend-owned values and lineage on representative accounting routes.

### Wave 6 — Planning pages

Purpose: expose existing budget and forecast contracts.

Actions:

- Build Budgets and Forecast pages.
- Add scenario and variance views only when their contracts are ready.
- Preserve locked-baseline, approval-history, source-lineage, and forecast-lock semantics.

Exit criteria:

- Budget and forecast query hooks are consumed.
- Preview browser proof and sample-value review are recorded.

### Wave 7 — Working-capital promotion

Purpose: replace prototypes with real AR, invoice, and AP workflows.

Dependency:

- Complete the matching rows in the CFO Finance Workspace Feature Gap Checklist.

Actions:

- Add receivables, invoices, and vendor payables only after backend persistence and workflow contracts exist.
- Add collections, aging, payment scheduling, payment runs, refunds, fees, and reconciliation as required.

Exit criteria:

- No mock-only working-capital page remains in Finance production navigation.

### Wave 8 — Executive reporting

Purpose: replace board prototypes with one coherent board reporting workflow.

Dependency:

- Backend-owned statements, planning, cap-table/equity, commentary, sign-off, and export packages.

Actions:

- Add a board-pack workflow.
- Deep-link to statement, variance, cash, runway, vendor-risk, and plan evidence.

Exit criteria:

- Board reporting reads signed Finance data rather than Sandbox-local arrays.

## Navigation Strategy

Replace the current broad group model:

- Tools.
- Money In.
- Money Out.
- Reporting.
- Governance.

With:

- Overview.
- Cash & Treasury.
- Accounting.
- Working Capital.
- Planning.
- Reporting.
- Payments.
- Tax.

Navigation should be generated or validated against the route contract so sidebar, command palette, readiness, and telemetry cannot drift independently.

## Contract And Source Strategy

### Route contract

`apps/app-shell-app/contracts/finance/src/routes.ts` remains the canonical route/readiness contract.

Improve it by:

- Keeping only real workflow routes canonical.
- Representing compatibility paths only as redirects.
- Adding route metadata for owner group and required Finance capability when useful.
- Keeping preview/hidden states explicit.

### Router

`apps/finance-app/src/app/routes.ts` should:

- Map one page ID to one workflow.
- Avoid alternate page IDs that render the same component.
- Load only Finance-owned pages or shared packages.
- Keep migration redirects centralized.

### Navigation

`apps/finance-app/src/app/finance_components/layout.tsx` should consume a canonical navigation model rather than maintain an independent route list with redirected and hidden paths.

### App Shell

App Shell should own:

- Integration and site-provider configuration pages.
- Cross-app diagnostic/memory pages.
- Registry and access handoffs.

Finance should own:

- Finance contracts.
- Finance API calls.
- Finance permissions.
- Finance-specific domain screens.

### Sandbox

Sandbox should own:

- Prototype pages.
- Focused tools and micro-app experiments.
- Internal galleries and unpromoted workflows.

It should use explicit cross-app links only after the target route is real and accessible.

## Verification Strategy

### Source and tests

- Route-contract tests.
- Navigation and runtime-query preservation tests.
- Route-visibility and permission tests.
- Router component coverage.
- Finance API-contract tests.
- App-to-app boundary tests.
- Finance typecheck and build.
- App Shell route/manifest guards.

### Browser

- Canonical route rendering.
- Compatibility redirects.
- Preview-gated route access.
- Denied permission states.
- App Shell handoffs.
- Sandbox/tool destinations.
- Mobile and desktop navigation.

### Runtime and API

- Authenticated Finance status.
- Accounting endpoints.
- Planning endpoints.
- Merchant, card, tax, approval, report, and snapshot endpoints as applicable.

### Database

- Row counts for promoted data families.
- Representative sample-value comparisons.
- Source export, ingestion run, period, and snapshot lineage.

### Proof policy

Do not close a route merely because:

- Its component renders with lab data.
- Its query hook exists.
- Its backend test passes.
- Its redirect is present in source.

Close each lane only with the evidence named by that lane.

## Dependencies And Coordination

- CFO feature work: `checklists/cfo-finance-workspace-feature-gap-checklist.md`.
- Production promotion: `checklists/finance-production-readiness.md`.
- Card program proof: `checklists/card-management-service-checklist.md`.
- Sandbox bridge retirement: `.agents/Scrolls/checklists/app-to-app-sandbox-bridge-inventory.md`.
- Shell route and settings ownership: App Shell registry, route contract, team/integration settings, and shell quality guards.

## Success Measures

- Canonical Finance routes decrease before new accounting/planning routes are added.
- No canonical alias renders the same component as another canonical route.
- No Finance production page imports an App Shell Sandbox page.
- Finance navigation contains no mock market analyzer.
- Accounting and planning query hooks have native page consumers.
- App Shell owns tenant/site integration configuration and cross-app diagnostics.
- Route contract, router, navigation, readiness, telemetry, page indexes, and redirects agree.
- Runtime and browser proof remains separate from source/test proof.
