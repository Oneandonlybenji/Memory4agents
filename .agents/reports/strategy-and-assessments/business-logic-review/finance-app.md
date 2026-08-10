# Business Logic Review — finance-app

Repo: WA-AAS monorepo. Path: `apps/finance-app`. Reviewed read-only on 2026-06-26.

## Scope & Coverage

`apps/finance-app` is a **thin Next.js client surface** hosted by the app-shell. It owns **no `route.ts` handlers and no `'use server'` server actions** (verified: `grep` for both returns nothing; there is not even a `package.json` in the app root — it is workspace/turbo-managed). All runtime business logic is one of:

1. A large **client-side API/adapter layer** that calls a backend finance service via `fetchBackendApi` (`@wa-aas/static-server`) against `FINANCE_API_ENDPOINTS` from `@wa-aas/finance-contracts`. Runs in the browser (uses `window.setTimeout`, `document`).
2. **Offline + lab seed-data builders** (mock/hardcoded financial data) used as fallbacks.
3. A standalone **Airtable→finance sync script** (`scripts/sync-airtable-to-finance.mjs`) — a Node CLI, not app runtime.
4. **Generated SQL schema packs** under `db/` (mirrors of backend migrations; not authoritative).

The real financial computation (snapshot aggregation, statements, trial balance, tax packet math) lives in the **backend finance service** (`services/finance`, `services/App-Shell/app-shell`, `services/chat/chat-gateway`) and in the **`@wa-aas/finance-contracts` library** (`buildTaxPacketPreview`, etc.) — both **out of scope** here. Where this app looks like it does finance math, it is mostly reshaping backend payloads or building mock data.

**Files read in full or substantially:** `src/features/finance/api.ts` (3348 lines — read core surface lines 1–1490 + all fetch/mutation signatures + offline/lab builders; lab-seed builder bodies 1491–2400 sampled, same hardcoded-literal pattern), `src/features/finance/adapters.ts` (full), `src/features/finance/hooks/useFinanceMutations.ts` (full), `scripts/sync-airtable-to-finance.mjs` (full), `src/app/operatingMode.ts`, `src/app/runtime-env.ts`, `src/app/logic/runtime-status.ts`, `src/app/logic/format.ts`, `db/postgres-schema/README.md`, `db/postgres-schema/3004_finance_030_finance_snapshot_lineage.sql`.
**Surveyed (grep/structure only):** `src/app/pages/**` (UI render pages — sandbox-finance, finance-tools), `finance_components/**`, remaining `src/app/logic/*` (`vendors.ts`, `query-state.ts`), hooks (`useFinanceQueries`, `useFinanceLog`, `useBankAccountLibrary`, `useVendorLibrary`), test files. **Not line-read:** UI/presentation components and the ~900 lines of additional lab-seed literal builders — low business-logic risk.

## Business Logic Map

### Data sources / runtime modes
Three data-source modes resolved client-side (`operatingMode.ts`, `api.ts`):
- **backend (live):** `fetchBackendApi` → `/backend/finance/*` GET/POST/PUT. Adapter stamps `dataSourceMode: "live"`.
- **offline fallback:** `buildOffline*()` mock builders, gated to **local dev hostnames only** AND env flag `NEXT_PUBLIC_FINANCE_ALLOW_OFFLINE_FALLBACK==="true"` (`runtime-env.ts:5`, `operatingMode.ts:184`).
- **lab seed:** `buildLabFinance*()` hardcoded data, gated behind lab-mode cookie/query + local dev.

### Snapshot model (read path)
Backend serves a **reporting snapshot** (`finance_reporting_snapshots`, 40 cols + lineage cols `source_system`/`source_export_id`/`ingestion_run_id`/`snapshot_timestamp` from V101) plus child tables (`finance_bank_accounts`, `finance_transactions`, `finance_cash_flow_periods`, `finance_vendors`, `finance_currency_balances`, `finance_alerts`, …). The app GETs `overview / accounts / cashFlow / vendors / accounting / close / adjustments / bankReconciliation / intercompany / financialStatements / budgetVersions / forecastAssumptions / employees / reports / taxes / cards / status` and reshapes them via `adaptFinance*Response` (adapters.ts). `runtime-status.ts` builds the staleness/source banner from `status` (`snapshotStale`, `staleAfterDays`, `activeMode`).

### Write surfaces (mutations)
This app **does** write — but only to backend **workflow** endpoints, never to the DB directly and never to the reporting-snapshot tables from the app UI. Mutation client fns in `api.ts` (all via `jsonRequestInit` POST/PUT to contract endpoints): `createFinanceExpense`, `reviewFinanceExpense` (PUT), `createFinanceReportExport`, tax: `createFinanceTaxExport/Workspace/IncomeItem/DeductionCredit/Payment`, `uploadFinanceTaxDocument` (+ upload-intent), `updateFinanceTaxReviewStatus` (PUT), `acknowledgeFinanceTaxReviewComplete` (PUT); cards: `issue/freeze/activate/unfreeze/expire/terminate/updateSpendControls`. React-Query invalidation in `useFinanceMutations.ts`.

### Sync flow (Airtable → reporting snapshot) — the snapshot WRITE path
`scripts/sync-airtable-to-finance.mjs`, 5 stages: **PULL** Airtable base (live REST or snapshot JSON) → **SEED RAW** regenerate+apply `finance_airtable_raw` pack into Docker Postgres (one table/field per Airtable table) → **MATCH** drift report vs live raw columns → **MAP** raw → `RawFinanceExport` (only `Bank Accounts`→accounts, `Income - Log`/`Expense - Log`→transactions, transactions→monthly cashFlow) → **INGEST** shell out to `services/finance/db/personal-db/scripts/finance/ingest-snapshot.ts --raw-export` which adapts+validates and **PUTs `/backend/finance/snapshot`**.

### Auth / tenancy
No auth logic in this app — backend-enforced. Sync requires `--organization-id` + `--token` (`x-finance-ingest-token`) to ingest (`sync...mjs:750-757`). `actorEmail` on approval events is documented as row-level gated by backend (`api.ts:418-428`).

## Findings (severity-tagged, file:line)

### F1 — MEDIUM (stubbed-as-real): dashboard top-vendor "last month spend" is a fabricated placeholder stamped `live`
`src/features/finance/adapters.ts:94` — `adaptFinanceOverviewResponse` sets each top vendor's `lastMonthSpend` to `Math.round(vendor.monthlySpend * 0.92)`. Verified against the contract: the overview wire type **`FinanceApiTopVendor` (`apps/app-shell-app/contracts/finance/src/api-schema.ts:59-66`) carries only `monthlySpend` and has NO `lastMonthSpend`** — so the backend does not supply this field; the adapter **synthesizes** it (not "discards real data"). The output is nonetheless stamped `dataSourceMode: "live"` (line 83), so the dashboard overview widget shows a synthetic, always-exactly-8%-lower prior-month figure as if it were real, and any MoM delta/trend the UI derives from it is fictitious. Note the dedicated vendors page uses a different wire type (`FinanceApiVendor`, api-schema.ts:159-169) that **does** carry a real `lastMonthSpend`, so the two surfaces are not comparable and the dashboard's number is the only fabricated one. Verified.

### F2 — HIGH (data fidelity / missing bridge): no automatic raw→normalized bridge; the only path is a manual, lossy script
Confirmed the hypothesis. Backend has **no raw→normalized bootstrap** for finance (explicitly noted at `sync-airtable-to-finance.mjs:28-31` and `82`). `finance_airtable_raw` (full 13-table mirror) is **not** read by the app; the **only** thing that populates the app-visible `finance_reporting_snapshots` from Airtable is the MAP stage of this script (`:563-735`) followed by the snapshot PUT. Implications: (a) the raw mirror and the live snapshot drift independently — refreshing one does nothing to the other; (b) the mapping is **partial** — only accounts + income/expense transactions + derived monthly cash flow are mapped; **vendors, vendorDetails, departmentBudgets, and forecast are NOT mapped** and stay empty unless someone opts into "synthesized placeholders" (`:716-721`); (c) the whole pipeline is **manual / human-run**, so "live" finance data is only as fresh as the last hand-run sync. Verified.

### F3 — MEDIUM (currency correctness): sync hardcodes a single currency, then aggregates across true currencies as if uniform
`sync-airtable-to-finance.mjs` forces `currencyCode: options.defaultCurrency` (default `"USD"`) on **every** account (`:594`) and **every** transaction (`:662`), because "the Airtable base carries no explicit currency" (`:714`). The monthly cash-flow aggregation (`:698-711`) then sums `amountMinor` across all transactions regardless of their real currency. If the source data is multi-currency, balances and inflow/outflow totals are **silently wrong** (mixed currencies added as one). Documented as a note in-code but still a real fidelity gap. Verified.

### F4 — MEDIUM (parsing correctness): `toMinor()` mishandles accounting-negative and locale-formatted amounts
`sync-airtable-to-finance.mjs:859-872` strips everything except `[0-9.-]` then `parseFloat`. Failure modes: (a) parenthesized negatives `"(500)"` → `"500"` → **positive** (sign lost); (b) European format `"1.234,56"` → `"1.234"` → wrong magnitude; (c) embedded dash `"1-2"` → `parseFloat("1-2")` = `1`; (d) thousands-with-decimal handled only for `,`-thousands `.`-decimal locale. Feeds account balances and transaction amounts into the ingested snapshot. Note transactions also force `Math.abs(amountMinor)` (`:660`) keyed only on the table's Credit/Debit direction, so a genuine refund (negative income) is coerced to a positive credit. Verified.

### F5 — LOW/MEDIUM (misattribution): transactions with an unresolvable account are silently attributed to `accounts[0]`
`sync-airtable-to-finance.mjs:644` — `resolveAccount(...) ?? fallbackAccountId` where `fallbackAccountId = accounts[0]?.externalId`. A transaction whose `Bank Accounts` link can't be resolved is booked against the **first** account rather than dropped or flagged, distorting per-account balances/activity. Only truly dropped when there are zero accounts. Verified.

### F6 — LOW (stubbed-as-real, gated): seed/offline data is labeled `dataSourceMode: "live"`
`withLabDataSource()` (`api.ts:756-764`) and every `buildLabFinance*` builder set `dataSourceMode: "live"`, so hardcoded lab numbers (e.g. `$11,400,000` collections, `adapters.ts`/`api.ts` literals) present to the UI as live data. Gated behind lab-mode + local-dev, so not a production exposure, but the "live" label on fabricated data is misleading for anyone testing. Verified.

### F7 — LOW (gated): failed mutations return fabricated "success" records in seed-fallback mode
`createFinanceExpense` (`api.ts:2900-2934`) and peers catch a backend failure and, if `shouldUseFinanceSeedFallback()`, **return a synthetic created record** (`LAB-EXP-...`) as if the write succeeded. The UI would show an expense that was never persisted. Gated to seed/lab/dev. Verified.

### F8 — LOW (validation hole): no client-side validation on mutation inputs
No mutation client fn validates `amount` (negative/zero/NaN), currency, or dates before POST/PUT (`grep` for guards in `api.ts` mutations finds none). Entirely reliant on backend validation (plausible, but unverified here). Forms may validate upstream; not confirmed in this pass.

### F9 — LOW (completeness): card mutations have no React-Query invalidation hook
`useFinanceMutations.ts` wires invalidation for expense/report/tax mutations but **not** for the seven card mutations (`issue/freeze/...`); `grep` shows no card hook in `hooks/`. Card pages must refetch manually or the cards list can show stale state after a status change. Verified (absence).

## Gaps & Risks

- **Snapshot overwrite / data-loss:** the app never PUTs the snapshot itself, so no in-app overwrite race. The sync script's PUT is a **full snapshot replace** per org — re-running with a partial MAP (F2) would replace a richer snapshot with accounts+transactions only, **dropping** vendors/budgets/forecast. The ingest validation/merge semantics live in `ingest-snapshot.ts` (out of scope) and should be confirmed.
- **"Snapshot PUT is the only writer" — clarified:** TRUE for the reporting-snapshot tables (`finance_reporting_snapshots` + children). It is NOT true that the app makes no other writes — expense/card/tax/report-export mutations write to separate backend **workflow** tables. So the snapshot is read-only-from-the-app for reporting data, but the app is far from read-only overall.
- **Freshness:** entire Airtable→app pipeline is manual; staleness is surfaced (`runtime-status.ts`) but nothing auto-refreshes.
- **Out-of-scope dependencies the correctness of this app rests on:** `services/finance/.../ingest-snapshot.ts` (adapt+validate+PUT), the backend snapshot aggregation, and `@wa-aas/finance-contracts` (`buildTaxPacketPreview`, API schema). None reviewed here.
- No TODO/FIXME of substance found in the reviewed runtime files.

## Summary

`apps/finance-app` is a thin client: no route handlers, no server actions, no in-app financial computation of record — it reshapes backend payloads, falls back to gated mock/lab data, and ships a standalone Airtable→snapshot sync script. The genuinely load-bearing logic is the sync script's MAP/INGEST and the adapter layer, and that is where the real risks sit. The "no raw→normalized bridge / snapshot PUT is the only snapshot writer" hypothesis is **confirmed** — with the nuance that the app still writes to separate workflow endpoints. Top 3 findings: **(1) MEDIUM** `adapters.ts:94` fabricates dashboard top-vendor `lastMonthSpend` as `monthlySpend*0.92` — a placeholder the overview contract (`FinanceApiTopVendor`) never supplies, stamped `dataSourceMode:"live"`, inventing a fake MoM trend; **(2) HIGH** the only Airtable→snapshot bridge is a manual, partial, lossy script (`sync-airtable-to-finance.mjs:563-735`) that omits vendors/budgets/forecast and never auto-runs; **(3) MEDIUM** that same script hardcodes one currency on all accounts/transactions and then aggregates cash flow across true currencies as if uniform (`:594,:662,:698-711`), with `toMinor()` (`:859`) additionally dropping accounting-negative and locale-formatted amounts.
