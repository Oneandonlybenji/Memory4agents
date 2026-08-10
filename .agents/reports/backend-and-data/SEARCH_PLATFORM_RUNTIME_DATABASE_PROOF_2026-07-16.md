# Search Platform Runtime and Database Proof

Date: 2026-07-16  
Checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/f52571e0ca12f5866d0780d5b42223489121b1eee40ca363999d3ccd09ad495e`  
Disposable database: `search_platform_proof_20260716_0320`

## Current disposition

Reviewed: 2026-07-24
Status: retained historical proof; no pending implementation queue

The proof remains valid only for the named 2026-07-16 checkout and disposable database. It was not rerun on 2026-07-24 and must not be cited as current staging, production, browser, authorization, or public-host proof.

Static continuity was rechecked in the current workspace: `scripts/repo/search-platform-fts-proof.sql` remains available as the fail-closed 27-branch runner, while the owning CRM, Projects, Finance, Product, Customer Success, and Legal search repositories still document their matching V237/V238/V240/V241/V242/V243 index-expression contracts and carry focused parity tests. The SQL runner is not currently tracked, so its presence is not promoted into a source-state claim. Canonical execution ownership already lives in `.agents/knowledge-base/Scrolls/checklists/search-platform-rollout-checklist-2026-06-29.md`: Phase 10 rows 151–152 own this proof, while rows 153–160 retain the authorization, browser, lockfile, release, and completion work. The generated duplicate queue is therefore retired rather than manufacturing a second implementation backlog.

## Proof boundary

This artifact closes only the Phase 10 migration/validation and representative FTS/index-performance lanes. It does not claim authenticated browser, public-host, authorization, lockfile, or release-lane proof.

The backend was rebuilt from the exact checkout and started against the disposable database with `DB_NAME=search_platform_proof_20260716_0320`. Host/container SHA-256 comparisons for `package.json` and `scripts/repo/generate-search-local-filter-inventory.mjs` matched before the proof run, avoiding the recurring stale-bind-mount failure mode. The backend reached healthy status, and a second start against the already-migrated database also reached healthy status with no pending migration failure.

## Flyway application and validation

Fresh-database Flyway history:

| Version | Description | Success |
| --- | --- | --- |
| 237 | add crm search fts indexes | true |
| 238 | add project management search fts indexes | true |
| 239 | add stripe connect merchant orders | true |
| 240 | add finance search fts indexes | true |
| 241 | add product search fts indexes | true |
| 242 | add customer success search fts indexes | true |
| 243 | add legal search fts indexes | true |

The unrelated orphaned V202 history from the reused environment was avoided by using a new disposable database. V239 is an unrelated Stripe migration in the globally ordered migration chain; Chat remains the intentionally scoped `ILIKE` implementation and does not own a migration in this range.

## Representative fixture and index proof

Repo-owned runner: `scripts/repo/search-platform-fts-proof.sql`

The deterministic runner creates 5,000 tenant-scoped rows for each of 27 indexed search branches (135,000 searchable records total), makes 5% of each branch match `searchneedle`, analyzes the tables, and executes the production-shaped `websearch_to_tsquery`/`ts_rank` query with `ORDER BY rank DESC`. Each `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)` result is checked for the intended index name. A final fail-closed assertion aborts if any branch misses its intended GIN index.

| Branch | Records | Intended index used | Execution ms |
| --- | ---: | :---: | ---: |
| crm_companies | 5,000 | yes | 2.246 |
| crm_contacts | 5,000 | yes | 2.661 |
| crm_deals | 5,000 | yes | 2.068 |
| crm_notes | 5,000 | yes | 1.000 |
| finance_chart_accounts | 5,000 | yes | 3.807 |
| finance_journal_entries | 5,000 | yes | 3.875 |
| finance_merchants | 5,000 | yes | 4.416 |
| legal_clause_library | 5,000 | yes | 1.686 |
| legal_contract_records | 5,000 | yes | 4.549 |
| legal_ip_assets | 5,000 | yes | 1.587 |
| legal_litigation_matters | 5,000 | yes | 4.059 |
| legal_matters | 5,000 | yes | 3.369 |
| legal_requests | 5,000 | yes | 3.082 |
| product_catalogs | 5,000 | yes | 1.690 |
| product_reviews | 5,000 | yes | 1.980 |
| product_seasonal_offers | 5,000 | yes | 2.791 |
| product_skus | 5,000 | yes | 2.264 |
| project_collaboration_approval_requests | 5,000 | yes | 2.306 |
| project_collaboration_docs | 5,000 | yes | 2.198 |
| project_collaboration_whiteboards | 5,000 | yes | 2.763 |
| project_management_projects | 5,000 | yes | 6.819 |
| project_management_tasks | 5,000 | yes | 2.636 |
| success_accounts | 5,000 | yes | 4.003 |
| success_escalations | 5,000 | yes | 2.993 |
| success_feedback | 5,000 | yes | 2.238 |
| success_qbrs | 5,000 | yes | 2.383 |
| success_stakeholders | 5,000 | yes | 2.787 |

Observed execution range: **1.000–6.819 ms**. All 27 branches used the intended GIN index and the fail-closed assertion completed successfully. These are disposable local-environment measurements, not production SLO claims.

## Reproduction

1. Start the backend and dependencies against a uniquely named disposable database:
   `env DB_NAME=<disposable-db> docker compose -f launch/compose.yaml up -d --build backend postgres cold-postgres hot-redis redpanda minio`
2. Wait for the backend health check to become healthy, then restart it once against the same database to validate the already-applied migration state.
3. Run the proof SQL with `ON_ERROR_STOP=1` against the disposable database.
4. Require 27 result rows, `index_used = true` for every row, and successful completion of the final assertion.
