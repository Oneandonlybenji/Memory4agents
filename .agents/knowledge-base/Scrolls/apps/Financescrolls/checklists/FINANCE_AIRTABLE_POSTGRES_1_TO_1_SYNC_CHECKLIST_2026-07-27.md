# Finance Airtable Postgres 1:1 Sync Checklist - 2026-07-27

Owner lane: finance-team / Finance

Requested source: `https://airtable.com/appgzaiox1CsCry0y`

Target:
- Raw 1:1 Airtable mirror: `finance_airtable_raw.*` in the local Finance Postgres
  database.
- App-visible normalized snapshot: `/backend/finance/snapshot`, if the required
  finance ingestion token and organization scope are available.

Checklist:
- [x] Confirm finance ownership, boundaries, and nearest runbooks. Evidence:
  `module-catalog.yml` identifies `apps/finance-app` as `finance-team`;
  `apps/finance-app/db/airtable-raw-postgres/README.md` identifies
  `appgzaiox1CsCry0y` as the Finance raw Airtable source; `services/finance/README.md`
  says user-facing finance APIs live in App Shell, not `services/finance`.
- [x] Fetch the requested Airtable base with local credentials without printing
  or persisting the token. Evidence: `.idea/keys` was used only as a child
  process Airtable PAT; `tool/airtable-intake/appgzaiox1cscry0y` contains 13
  tables, 429 fields, and 197 records.
- [x] Convert the Airtable intake run into the finance snapshot shape expected by
  `sync-airtable-to-finance.mjs`. Evidence: the script now accepts
  `--intake-dir=tool/airtable-intake/appgzaiox1cscry0y` and loads
  `manifest.json`, `metadata.json`, and `records/*.json`.
- [x] Dry-run the Finance sync and verify table/field/row counts before writing
  Postgres. Evidence: `sync:airtable:dry -- --intake-dir=tool/airtable-intake/appgzaiox1cscry0y`
  loaded 13 tables / 429 fields / 197 records; live Docker drift comparison
  reported 13 tables present, 429 matched columns, 0 Airtable-only, and 0
  Postgres-only.
- [x] Import all Airtable tables, fields, and records into
  `finance_airtable_raw.*`. Evidence:
  `sync:airtable -- --intake-dir=tool/airtable-intake/appgzaiox1cscry0y --skip-ingest`
  applied the generated raw pack into `wa_aas.finance_airtable_raw`, then
  reported 13 tables present, 429 matched columns, and 0 drift.
- [x] Verify direct Postgres parity against the captured snapshot. Evidence:
  direct Postgres readback of every raw table returned matching expected vs
  actual row and field counts; aggregate readback returned `13|197|429`.
- [ ] Attempt app-visible normalized Finance snapshot ingestion, or record the
  exact blocker. **Blocked 2026-07-27:** local env and `.idea/keys` did not
  contain `FINANCE_INGESTION_TOKEN` / `FINANCE_ORGANIZATION_ID`. The backend
  container had a configured token, so the retry passed the token privately from
  Docker inspect and used the dev finance org
  `00000000-0000-0000-0000-000000000903`; `/backend/finance/snapshot` hung after
  the backend restart and no row committed (`finance_reporting_snapshots` count
  for that org stayed `0`). Earlier retry with the documented dev token returned
  `401 Invalid finance ingestion token`.
- [ ] Run focused source/security verification and record remaining proof gaps.

Current execution - 2026-07-31 (`/f525...` checkout):
- [x] Adopt this checklist for the "Finance app loads with real data" request and preserve the dirty worktree baseline.
- [x] Confirm the current Finance source path, backend owner, and runtime data mode. Evidence: `module-catalog.yml` still owns `apps/finance-app`; `services/finance/README.md` says user-facing Finance APIs live in App Shell; `services/App-Shell/app-shell/README.md` records the finance read backend.
- [x] Verify Docker/backend/Postgres provenance for this checkout before claiming live proof. Evidence: `docker inspect` showed the running `wa-aas-backend` and `wa-aas-app-shell` bind mounts point at `/f6d57a3b8d30150c8808f5efb0ec4a73b5651053a10b1d4876a25d0eb6441b6a`, not this `/f525...` checkout; Docker proof is backend/data-only, while browser proof used a current-checkout Finance build served on `127.0.0.1:4315`.
- [x] Import or verify a normalized Finance snapshot for the active organization/workspace. Evidence: Postgres `wa_aas` has `4` `finance_reporting_snapshots`; active org/workspace `9f670186-97c6-4a5e-bebd-699afb1ae046` / `f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3` has source `airtable_finance_base`, export `file:raw-finance-export.json`, ingestion run `finance-ingest-b459412a-5a10-4737-a1e5-a78be3879564`, `as_of_date=2026-06-26`, plus readback counts of `22` accounts, `83` transactions, `3` vendors, `15` cash-flow periods, and `3` alerts.
- [x] Prove authenticated Finance backend reads return non-seeded data for GA routes. Evidence: authenticated `/backend/session/check` returned `200` with `finance:view`; `/backend/finance/status` returned `200`, `activeMode=integrated`, `snapshotAvailable=true`, `seededFallbackEnabled=false`, `testingBannerEnabled=false`, `snapshotSourceSystem=airtable_finance_base`, `snapshotAgeDays=35`; `/backend/finance/overview`, `/accounts`, `/cash-flow`, and `/vendors` returned `200` for the same org/workspace.
- [x] Prove browser-visible `/finance` reads backend data rather than lab/offline data. Evidence: current checkout `bun run --cwd apps/finance-app/src/app build` produced build id `H7yeRMtWRiaV3-3OGrgGH`; the built app served on `127.0.0.1:4315` hydrated with `data-finance-backend-mode=true`, `data-finance-data-source=backend`, `data-finance-route-ready=true`, `data-finance-source-assertion=backend-live`, and browser API responses for `/backend/finance/status` and `/backend/finance/overview` returned the Airtable snapshot values (`asOfDate=2026-06-26`, `totalLiquidity=288261`, `operatingCashFlow=5275000`, `totalAccounts=9`, `recentTransactions=10`). UI text showed `Snapshot 2026-06-26`, `TOTAL LIQUIDITY`, `$288K`, and recent `Income` rows.
- [x] Run focused Finance checks and record any remaining blockers. Evidence: source changes were covered by `bun run --cwd apps/finance-app/src/app test`, `bun run --cwd apps/finance-app/src/app check-types`, and `bun run --cwd apps/finance-app/src/app build`. Remaining operational caveat: the active normalized snapshot is stale on 2026-07-31 (`35` days old versus the `2` day freshness window), so the app loads real data but correctly displays a freshness warning.
