# Script Test Index (Red / Yellow / Green) — Report

> Companion report for [`SCRIPT_TEST_INDEX.md`](../../../platform-and-devops/SCRIPT_TEST_INDEX.md).

## Purpose / what it catalogs
A generated GYR (green/yellow/red) health matrix for every root `bun run <script>` (2026-06-30), rating each on two independent axes: **Test** (did the last recorded run pass — 🟢 ran+passed / 🔴 ran+failed / 🟡 not auto-run, needs manual verification / ⚪ never attempted) and **Use** (how safe it is to invoke at all, derived purely from run-class — 🟢 safe read-only probe / 🟡 run deliberately / 🔴 authorize first, destructive). Summary: of 170 scripts, only 11 are Test-green and 16 are Use-green; the rest are yellow/red/grey, grouped into per-category tables (agent, browser, build, …) with purpose/runner/class/notes/command columns.

## Source of truth & refresh command
- **Refresh:** `bun run index:refresh -- --only script-test-index`
- **Check:** `bun run index:refresh:check -- --only script-test-index`
- **Kind:** generated — the file documents its own three regeneration modes (`--run-safe --md` to run all safe probes and rewrite, `--run <name>` to verify one script, `--md` to rewrite from cache without running anything), via `bun scripts/tools/script-test-index.mjs`.

## Coverage & known gaps
This index is explicit that most of its rows are *not* empirically verified — 147 of 170 scripts are Test-🟡 ("not auto-run — needs manual verification") by design, because they're destructive, networked, launch a server, or are long builds. That's not a gap so much as the index's stated policy: it only auto-runs the safe subset. The real risk is staleness of the 11 Test-green results, since they're "from the last recorded run" (2026-06-30, ~11 days old relative to 2026-07-11) and nothing here re-verifies them without an explicit `--run-safe` pass. No fabricated gaps beyond that.

## How to use it
Reach for this before running an unfamiliar root `bun run` script — check its Use badge first (don't run a 🔴 without deliberate intent) and its Test badge second (a 🟡/⚪ means nobody's confirmed it passes, so budget for surprises). Grep by script name/category rather than reading linearly; if you need current pass/fail truth rather than a June snapshot, re-run `bun scripts/tools/script-test-index.mjs --run-safe --md` (or `--run <name>` for one script) before trusting the badge.
