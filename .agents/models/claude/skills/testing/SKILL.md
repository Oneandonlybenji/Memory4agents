---
name: testing
description: >-
  Use when writing or changing tests, choosing unit/integration/E2E coverage,
  fixtures, or wiring test suites; use verify to select commands.
when_to_use: When adding/changing a test, choosing what level of test a change needs, or touching an E2E suite.
allowed-tools: Bash(bun run *), Bash(bun *), Read, Grep, Glob
verified: 2026-06-19
---

# Author a test

This is the *write* side; for *which* checks to run after an edit and which "green" results lie, use
[[verify]]. Source of truth: `scripts/testing/README.md`, the `*.test.ts` files next to the code,
and `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`.

## Where tests live & how they're picked up

- **Unit/integration:** colocated `*.test.ts` next to the unit. The root `test` script runs them via
  turbo; `bun run test:changed` (`scripts/testing/test-changed.mjs`) runs only what your diff
  touched — the fast inner loop. Use app-/package-local `test` scripts where they exist.
- **Coverage:** `scripts/testing/check-coverage-threshold.mjs` enforces the bar — don't drop a
  module below it.
- **Contract tests:** each `contracts/<domain>/src/index.test.ts` guards that domain's surface (see
  [[contracts]]); `scripts/quality/full-ga-contract-test-matrix.mjs` is the cross-domain matrix.

## E2E — know what's actually wired

Playwright suites live in `scripts/testing/` as `playwright.<surface>.config.ts` (app-shell, chat,
crm, finance, projects, creative, calendar, workflow-builder, public-frontend, …), orchestrated by
`scripts/testing/run-e2e-all.mjs`. **Only the offline smoke subset (`playwright.offline.config.ts`)
is wired into CI** — the full suite is 🟡 manual/local. So a passing CI run does **not** mean E2E
passed; run the relevant suite locally for UI-path changes.

## Choosing the level

1. **Logic / data shape** → a colocated unit `*.test.ts`. Cheapest, always run.
2. **Domain contract / API surface** → the domain's `index.test.ts` ([[contracts]]); add a case, don't
   hand-duplicate the type.
3. **User-visible path across a surface** → the matching Playwright suite. Expect to run it locally —
   it won't run in CI unless it's the offline smoke set.
4. **Data-model change** → pair the test with the [[db-change]] / [[contracts]] flow, not a standalone test.

## Verify

`bun run test:changed` (inner loop) → the package's local `test` → `check-coverage-threshold.mjs`
for touched modules → the relevant Playwright suite locally if a UI path changed. Then the [[verify]]
skill's base set.
