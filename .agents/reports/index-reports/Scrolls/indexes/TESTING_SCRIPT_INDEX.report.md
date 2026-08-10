# Testing Script Index — Report

> Companion report for [`TESTING_SCRIPT_INDEX.md`](../../../../Scrolls/indexes/TESTING_SCRIPT_INDEX.md).

## Purpose / what it catalogs
A map of the repo's testing/verification script surface: the symlink chain from root `scripts/` down to the real source (`apps/app-shell-next/platform-ops/scripts`), a scan summary (186 package.json manifests, 37 with a test command, 72 with check-types, 529 test/spec source files), root command families (changed-file routing, Playwright e2e, QA runners, quality smoke/readiness, script-surface checks, lint/typecheck), a full root E2E suite index, shared testing script files, package-level test entrypoints grouped by apps/libraries/services, CI touchpoints, and an explicit "Findings To Track" section of known drift.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** Hand-curated (dated "Last reviewed: 2026-06-02", ~5.5 weeks stale vs today 2026-07-11); no dedicated generator scans `package.json` files live — the scan-summary numbers are a manual snapshot.

## Coverage & known gaps
The doc self-reports its own gaps in a "Findings To Track" section — worth trusting since it's the author's own admission, not inferred: CI references `env:generate:check`/`env:check`/`test:env` root aliases that the doc says don't exist in root `package.json` (worth spot-checking against current `package.json` since this repo has grown scripts since 2026-06-02); `turbo.json` has no `test` task; `test-changed.mjs` only routes `lint`/`check-types`/`build`, not unit tests. Given app names elsewhere in this batch have shifted (e.g. `apps/crm-tool` vs `apps/crm-app`), and this doc is 5+ weeks old, the per-app test-entrypoint paths and script counts should be treated as approximate, not exact.

## How to use it
Use to find which command covers a given test surface (root E2E suite, package-local test, or CI-wired check) without grepping every `package.json`. Re-verify the "Findings To Track" items against the current root `package.json`/`turbo.json` before citing them as still-true, since the doc predates recent churn; if a finding is now resolved, note that as fixed drift rather than propagating it.
