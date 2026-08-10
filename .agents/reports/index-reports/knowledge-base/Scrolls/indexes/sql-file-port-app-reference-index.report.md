# SQL File Port-App Naming Reference Index — Report

> Companion report for [`sql-file-port-app-reference-index.md`](../../../../../knowledge-base/Scrolls/indexes/sql-file-port-app-reference-index.md).

## Purpose / what it catalogs

A reference doc for the `{port}_{app-name}_{sql-file-name}.sql` naming cleanup: the app→port slug
table (shell/3000 … personal-db/5433), the rename classification policy (app-local schema, generated
mirror, combined pack, Flyway migration root, provider bootstrap, Drizzle migration,
reference-only), a hard alias-only rule for the two live backend Flyway migration roots, and a
running verification log across **10 completed phases** (Phase 1 inventory through Phase 10 table
comments), each with the exact commands to re-run and the last recorded pass/fail counts. It closes
with an "Open Decisions" checklist — all three items already checked off.

## Source of truth & refresh command

- **Refresh:** edit `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-reference-index.md`,
  then run `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-maintained reference/log — each phase's "Verification" section is appended by
  hand after running the listed guard/check commands, not auto-generated. `index:check:write` only
  refreshes the master `.agents/INDEX.md` link-integrity entry for this file.

## Coverage & known gaps

Internally consistent across all 10 phases (same file/mapping counts — 310 SQL files, 310 mapping
rows — repeated and re-verified phase over phase, with 0 collisions/unclassified/guard-failures at
each checkpoint). One drift worth flagging: this doc's last recorded counts (310 SQL files) disagree
with the sibling `sql-file-index.md`'s stated total (418, generated 2026-06-24) — see that file's
report for the same discrepancy from the other side. Also note this doc's phase log links to several
JSON/mapping artifacts (`sql-file-port-app-phase1-mapping.json`, phase2–4 report JSONs) that were not
verified to exist in this pass — only the markdown was read.

## How to use it

Reach for this before touching any SQL filename, a Flyway migration root, or the naming-cleanup
checklist — it has the authoritative alias-only policy (never rename/edit applied `V...__*.sql`) and
the exact re-verification command sequence per phase. If you complete a new phase, append a new
`## Phase N Verification` section by hand following the existing format, then run
`bun run index:check:write` so the master index reflects the edit.
