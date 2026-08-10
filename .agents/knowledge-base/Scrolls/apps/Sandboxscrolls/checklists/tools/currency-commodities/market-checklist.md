# Currency & Commodities Completion Checklist

Status 2026-07-01: **functional-mock** — `apps/finance-app/src/app/pages/finance-tools/CurrencyAndCommoditiesPage.tsx` (805 L); sandbox `/currency-commodities` redirects to `/finance/tools/currency-commodities`. Sibling of the `currency-commodities-desk` micro-app spec (see its own checklist). Source assessment: `.agents/reports/strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md`.

- [ ] Wire a live FX/commodities data source (shared provider decision with crypto-analyzer).
- [ ] Replace hardcoded rate/price arrays with fetched snapshots.
- [ ] Persist watchlists and conversion history server-side.
- [ ] Reconcile with `currency-commodities-desk` (tech-app micro-app spec) — one should own the roadmap.
- [ ] Browser smoke proof with live data on the built finance app.
