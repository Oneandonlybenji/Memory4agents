# Repo Script Index — Report

> Companion report for [`REPO_SCRIPT_INDEX.md`](../../../platform-and-devops/REPO_SCRIPT_INDEX.md).

## Purpose / what it catalogs
A generated inventory (2026-06-30) of every `package.json` script plus standalone script-like files under `scripts`, `script`, `tools`, `tool`, and `bin` directories, with shebangs recorded when present. Covers 187 manifests / 1,683 package scripts / 628 standalone script files (134 of which are cross-referenced from package scripts). Each script is classified by run-class (destructive/heavy/networked/probe/service/unknown), purpose (development/feature/maintenance), runner type (bun/framework/node/native/mixed), and grouped by top-level area (apps/design_system/launch/libraries/root/server-launcher/services/sites), with a full command table per group.

## Source of truth & refresh command
- **Refresh:** `bun run index:refresh -- --only repo-script-index`
- **Check:** `bun run index:refresh:check -- --only repo-script-index`
- **Kind:** generated — the file states its own exact regeneration commands (`node services/App-Shell/scripts/tools/repo-script-index.mjs --md` / `--check`), which line up conceptually with the batch-assigned `index:refresh` commands (likely a wrapper around the same underlying script via `--only`).

## Coverage & known gaps
Scope and exclusions are stated up front (dependency/generated-output dirs excluded; `parseErrorCount: 0` means every manifest parsed cleanly). This is the largest single generated table in this batch (1,683+ rows) — the file itself is a script inventory, not a health check, so a 🟢/🔴 status per script is not part of this index (that's the companion `SCRIPT_TEST_INDEX.md`'s job). Dated 2026-06-30, ~11 days before "today" (2026-07-11) — package.json script counts change fairly often in an active monorepo, so treat the exact totals as approximate until re-run; no fabricated gaps beyond that staleness risk.

## How to use it
Reach for this when you need to find where a specific script lives, what runner/class it is, or get a repo-wide count of destructive vs. safe scripts before writing automation that shells out. Given its size, grep for the script name or package path rather than reading linearly — the summary tables at the top (Purposes, Run Classes, Runner Types, Groups) are the fast way to get aggregate counts without touching the per-script tables.
