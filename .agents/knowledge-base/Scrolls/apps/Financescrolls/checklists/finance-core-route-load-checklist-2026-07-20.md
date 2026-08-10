# Finance Core Route Load Checklist - 2026-07-20

Goal: get the Finance app overview, bank accounts, cash flow, ledger, expense approvals, and vendors routes to load, with source, test, and runtime proof kept separate.

- [x] Read repo guidance, Finance app ownership, runtime-proof guidance, and current route/checklist context.
- [x] Confirm the requested routes are canonical Finance routes and are not blocked by readiness gating: `/finance/`, `/finance/accounts`, `/finance/cashflow`, `/finance/log`, `/finance/approvals`, and `/finance/vendors`.
- [x] Repair the data/bootstrap path that prevents the requested Finance routes from loading.
- [x] Add or update focused tests for the requested route data dependencies.
- [x] Run focused Finance tests/type checks for the changed surface.
- [x] Collect local route/browser proof for the requested Finance routes, or record the exact runtime blocker.

Notes:

- `2026-07-20`: backend login succeeds for `test@test.com`; `/backend/session/check` confirms `app.finance.access` and `finance:view`.
- `2026-07-20`: backend reads return `200` for `/backend/finance/overview`, `/accounts`, `/cash-flow`, `/employees`, and `/vendors`; `/backend/finance/status` is integrated and snapshot-backed but reports `snapshotStale: true` with snapshot date `2026-06-26`.
- `2026-07-20`: overview route shell expected the canonical `Overview` heading while the page rendered `Dashboard`; updated the heading and added approvals route coverage to Finance smoke specs.
- `2026-07-20`: `bun run --cwd apps/finance-app/src/app check-types` passed.
- `2026-07-20`: `bun test apps/finance-app/src/app/finance-ga-route-smoke.test.ts apps/finance-app/src/app/routes-access-gate.test.ts apps/finance-app/src/app/route-visibility.test.ts apps/finance-app/src/app/finance-route-visibility.test.ts` passed, 18 tests.
- `2026-07-20`: sandboxed Playwright browser launch failed with `sandbox_host_linux.cc:41 ... Operation not permitted`; reran outside the sandbox per approval.
- `2026-07-20`: `WA_AAS_E2E_NO_WEBSERVER=1 node_modules/.bin/playwright test -c scripts/testing/playwright.finance-live.config.ts --project=desktop-chrome --reporter=list` passed outside the sandbox, 7 tests. Requested live route cases passed for Overview, Bank Accounts, Cash Flow, Finance Log, Expense Approvals, and Vendors.
- `2026-07-20`: public target `https://app.leadcaravan.com/finance` redirects unauthenticated users to `/login?returnTo=%2Ffinance&proxyAlert=no_session`; authenticated live-smoke session can read `/backend/session/check` and Finance status/data endpoints through the public backend rewrite.
- `2026-07-20`: public Finance snapshot status is linked to the Lead Caravan workspace: `/backend/finance/status` returns `activeMode: "integrated"`, `snapshotAvailable: true`, `snapshotStale: true`, and `snapshotAsOfDate: "2026-06-26"` for workspace `f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`.
- `2026-07-20`: tightened live browser smoke to require a rendered integrated/stale snapshot state and reject the exact `Finance data unavailable` error on every Finance route.
- `2026-07-20`: `WA_AAS_E2E_BASE_URL=https://app.leadcaravan.com FINANCE_LIVE_BACKEND_ORIGIN=https://app.leadcaravan.com node_modules/.bin/playwright test -c scripts/testing/playwright.finance-live.config.ts --project=desktop-chrome --reporter=list` passed outside the sandbox, 7 tests. Public route cases passed for Overview, Bank Accounts, Cash Flow, Finance Log, Expense Approvals, and Vendors with snapshot-state visible and no `Finance data unavailable` error.
