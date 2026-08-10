# Finance Desktop and Mobile QA Checklist

Use this checklist after `bun run --cwd apps/finance-app build:ci`, `bun run --cwd apps/finance-app check-types`, the Finance route smoke tests, and deployed e2e smoke pass.

## Viewport Matrix

- Desktop wide: 1440 x 900
- Laptop: 1280 x 800
- Tablet: 834 x 1112
- Mobile portrait: 393 x 852
- Mobile landscape: 852 x 393

## Core Route Smoke

- Static contract smoke: `bun test apps/finance-app/src/app/finance-ga-route-smoke.test.ts`
- `/finance/`: dashboard heading, KPI cards, cash flow chart, alerts, vendors, transactions, and currency balances render.
- `/finance/accounts`: filters, sortable account table, pagination, and account detail slide-over render.
- `/finance/cashflow`: overview and budget tabs render charts, legends, and budget table.
- `/finance/log`: summary cards, search, event type filter, and feed render.
- `/finance/vendors`: filters, spend chart, vendor table, and vendor detail slide-over render.

## Responsive Checks

- Header controls do not overlap or clip on mobile.
- Date range selector and pills remain tappable on narrow screens.
- Tables scroll horizontally where needed and do not shrink columns into unreadable text.
- Charts stay nonblank and legends wrap cleanly.
- Slide-over panels fit mobile width, scroll vertically, and close by backdrop, close button, and Escape.
- Sidebar opens and closes on mobile without covering content after dismissal.

## Data State Checks

- Offline fallback mode loads all five finance routes.
- Dashboard handles empty alerts, vendors, transactions, balances, and cash-flow trend without blank panels.
- Filtered bank accounts, vendors, cash flow, and finance log show empty states instead of empty tables.
- Runtime banner states are readable for live, offline fallback, stale snapshot, and no snapshot.

## Accessibility Checks

- Icon-only buttons have accessible names.
- Dialogs expose `role="dialog"` and close with Escape.
- Keyboard users can open and close account/vendor detail panels.
- Search fields and filters are reachable by Tab.
- Text remains readable in light and dark theme modes.

## Pass Criteria

- No route shows `Unable to load` under normal offline-fallback development conditions.
- No visible text overlap at any viewport in the matrix.
- No horizontal page scroll except inside intentional table scrollers.
- Smoke tests pass on desktop and mobile Playwright projects.
