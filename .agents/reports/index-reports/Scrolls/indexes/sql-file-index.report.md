# SQL File Index — Report

> Companion report for [`sql-file-index.md`](../../../../Scrolls/indexes/sql-file-index.md).

## Purpose / what it catalogs

A full source-SQL file inventory (generated 2026-06-13T06:30:00Z, 310 files) covering every `.sql` file under `apps`, `services`, and `libraries` excluding build/generated output dirs (`.git`, `node_modules`, `.next`, `build`, `dist`, `out`, `.turbo`, `.gradle-local`). It gives a per-directory summary count plus a full per-file listing with file type (schema / extension bootstrap / seed / combined pack / Flyway migration / Drizzle migration / database bootstrap), line count, and create/alter table counts — spanning app-local schema packs, `libraries/artifacts/schema-packs/*` mirrors, backend Flyway migration roots (`services/App-Shell/...migration` 23 files, `services/chat/chat-gateway/...migration` 128 files), and service-local packs. It links out to a naming-cleanup strategy doc and a Phase-1 mapping JSON.

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated — mechanically produced from a filesystem scan with explicit exclusion rules stated in the header; this is the sibling/companion index that `database-migration-tooling-index.md` explicitly defers to for raw file inventory.

## Coverage & known gaps

Exhaustive per-directory and per-file coverage with concrete metrics (line counts, table create/alter counts) for every matched file, so it's easy to spot outliers (e.g. `V121__add_rls_policy_baseline.sql` at 4490 lines / 278 alters, or the multi-thousand-line generated Airtable-metadata packs). Dated 2026-06-13 — any SQL file added, renamed, or removed since then (including new Flyway `V*` migrations) will not appear; the directory-summary counts at the top are only as fresh as that scan. No other gaps observed; the file is explicit about its own exclusion scope so it shouldn't be mistaken for including build artifacts.

## How to use it

Reach for this to answer "how many SQL files does app/service X own" or "which file created table Y" without crawling the tree by hand — grep by directory heading or filename pattern (e.g. `V1[234]\d__` for a migration-number range) rather than reading the full listing. Cross-check against `database-migration-tooling-index.md` for the ownership/authority classification of a given SQL family, since this index only inventories files, it does not judge which ones are production-authoritative.
