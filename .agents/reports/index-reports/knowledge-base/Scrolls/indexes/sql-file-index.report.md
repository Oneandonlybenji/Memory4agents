# SQL File Index — Report

> Companion report for [`sql-file-index.md`](../../../../../knowledge-base/Scrolls/indexes/sql-file-index.md).

## Purpose / what it catalogs

A full inventory of every source-like SQL file under `apps`, `services`, and `libraries` (build
outputs excluded): 418 files as of generation time (2026-06-24), grouped by a "Directory Summary"
(file counts per directory) and a "Source File Index" (per-file line count, file kind — schema /
combined pack / Flyway migration / Drizzle migration / seed / bootstrap — and create/alter table
counts). It spans app-local schema sources, `libraries/artifacts/schema-packs/*` generated mirrors,
and the two live backend Flyway migration roots (App-Shell, chat-gateway). It links out to the
naming-cleanup strategy and the Phase 1 mapping JSON.

## Source of truth & refresh command

- **Refresh:** `bun run index:sql:phase1`
- **Check:** `bun run index:sql:phase1:check`
- **Kind:** generated. The file's own header ("Generated from the source tree on
  2026-06-24T21:15:12.511Z... Total source-like SQL files: 418") confirms a script produces it; the
  given refresh/check commands match that generator/checker pair (not the generic master-index
  checker used elsewhere in this batch).

## Coverage & known gaps

The header timestamp (2026-06-24) predates today (2026-07-11) by over two weeks, and the sibling
`sql-file-port-app-reference-index.md`'s "Latest Phase 1 check result" reports **310** current
source-like SQL files as of its last recorded run — a different count than this file's stated 418.
Whether that's a real count drift (files added since generation) or a scope difference (this index's
418 vs. the reference doc's narrower/later 310) is not resolvable from this pass alone; re-running
`bun run index:sql:phase1:check` would settle it. Flag this to whoever owns the SQL naming cleanup
before trusting either count as current.

## How to use it

Use this to find every SQL file for a given app/service/pack by grepping the directory heading
(e.g. `### apps/crm-app/db/postgres-schema`) rather than reading linearly — the file is large
(500+ lines). Use the create/alter-table counts to spot combined `999_*` packs vs. their member
files at a glance. Re-run the refresh command before relying on counts for planning work.
