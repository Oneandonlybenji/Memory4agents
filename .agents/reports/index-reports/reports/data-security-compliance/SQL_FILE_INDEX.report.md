# SQL File Index — Report

> Companion report for [`SQL_FILE_INDEX.md`](../../../data-security-compliance/SQL_FILE_INDEX.md).

## Purpose / what it catalogs
A complete listing of all 418 `*.sql` files tracked in the repo (git ls-files), grouped into 27
directories with per-area counts and every filename listed under its directory heading (Flyway
migrations under `services/chat` and `services/App-Shell`, plus per-app schema packs like
`3001_chat_*`, `3002_crm_*`, `3004_finance_*`, etc.). Serves anyone auditing migration history,
looking for a specific `V###__*.sql`, or checking schema-pack mirror consistency across apps and
`libraries/artifacts/schema-packs`.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write` (batch-assigned command; the file's own self-documented
  regenerate step is simply `git ls-files '*.sql'`)
- **Check:** `bun run index:check`
- **Kind:** generated-mirror — a straight `git ls-files` dump grouped/counted, not hand-authored
  prose. Trivially reproducible and low-drift-risk as long as it's re-run after adding/removing SQL
  files; the doc says so explicitly ("Regenerate with: git ls-files '*.sql'").

## Coverage & known gaps
Exhaustive over tracked `.sql` files at generation time (2026-06-25) — 418 files, 27 directories,
summarized by area and then listed in full per directory. Because it's a raw filesystem dump rather
than curated content, its main drift risk is simply being stale relative to new/removed/renamed
migrations added after 2026-06-25 (about two weeks before this pass) — this report did not re-run
`git ls-files '*.sql'` to diff against the live tree, so treat the exact file list/counts as
point-in-time. No structural gaps observed; the schema-pack duplication pattern (same migrations
appearing under both an app's local `db/postgres-schema/` and `libraries/artifacts/schema-packs/`)
is visible in the data itself, not a flaw in the index.

## How to use it
Grep this file for a specific migration number (`V###`) or table name rather than reading it whole —
it's a long flat list. Use the "Summary by area" table at the top to orient on which service owns
the most migrations (services/chat leads at 174) before diving into a directory section.
