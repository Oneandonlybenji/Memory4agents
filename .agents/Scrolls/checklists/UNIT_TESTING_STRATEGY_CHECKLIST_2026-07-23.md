---
status: active
source-report: .agents/reports/strategy-and-assessments/UNIT_TESTING_STRATEGY.md
source-basename: UNIT_TESTING_STRATEGY.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/UNIT_TESTING_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# UNIT_TESTING_STRATEGY — execution checklist

Source report: `UNIT_TESTING_STRATEGY.md` (`.agents/reports/strategy-and-assessments/UNIT_TESTING_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Unit Testing Strategy — WA-AAS — sections: 1. TL;DR — what to do; 2. Current state (verified); 3. Myth-bust: the backend is not the bare layer; 4. Testability map → where tests pay off; 5. Conventions (codify what exists); 6. Concrete cleanups (recommendations, not yet applied); 7. Priority gap list (ranked, do top-down); 8. Coverage policy — ratchet, don't cliff.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/UNIT_TESTING_STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. TL;DR — what to do

- [x] Assess & close: **Keep `bun:test` as the one unit-test standard.** Do not introduce Vitest/Jest/@testing-library. 2026-08-04 pass introduced no new test framework; existing Vitest packages remain pre-existing worker/desktop exceptions.
- [x] Assess & close: **Close the real gap: TypeScript pipeline services.** ~18 of them run `node scripts/smoke-test.js`. 2026-08-04 pass split smoke-only service packages to explicit `test:smoke`; packages with existing unit+smoke coverage now run both from `test`.
- [x] Assess & close: **Make the coverage gate real, gradually.** It's currently `--min-lines 1` (off). Move to a. 2026-08-04 pass added the first targeted package threshold: `test:coverage:forms-schema` at 80% line coverage.
- [ ] Assess & close: **Stop double-running the `ui-kit` mirror.** `design_system/base/mirrored-components` is a vendored
- [x] Assess & close: **Standardize the per-package `test` script** so `changed:test` and coverage behave uniformly. Policy recorded in `scripts/testing/README.md`; 65 tracked package `test` scripts classified in `PACKAGE_TEST_SCRIPT_CLASSIFICATION_2026-08-04.md`.

### Phase 3 — 5. Conventions (codify what exists)

- [x] Assess & close: **Framework:** `bun:test` only. `import { describe, expect, it, mock } from "bun:test"`.
- [ ] Assess & close: **File naming:** co-locate as `<unit>.test.ts(x)` next to the source. Reserve `*.spec.ts` for
- [ ] Assess & close: **One unit per file's behavior, not per file.** Name describe blocks after behavior.
- [ ] Assess & close: **Determinism:** no real network, no real clock, no `Date.now()`/`Math.random()` in assertions —
- [x] Assess & close: **Per-package `test` script — standardize on `bun test src` (or `bun test .`).** Today it's a mix. 2026-08-04 policy now allows `test` as the default deterministic package gate and requires named subcommands for smoke, live, E2E, and compound lanes.
- [ ] Assess & close: **Kotlin:** `src/test/kotlin/...Test.kt`, JUnit5 + Micronaut test; mirror the package of the unit.
- [ ] Assess & close: **What NOT to unit-test:** generated code, the `ui-kit` mirror, third-party demos, full HTTP

### Phase 4 — 6. Concrete cleanups (recommendations, not yet applied)

- [ ] Assess & close: **Exclude the `ui-kit` mirror from test/coverage.** Add `**/mirrored-components/**` to the test
- [x] Assess & close: **Standardize service `test` scripts.** For TS pipeline services, replace. 2026-08-04 pass split smoke-only defaults into `test:smoke` plus documented `test` compatibility aliases.
- [ ] Assess & close: **Keep generated dirs out of coverage** explicitly (`build/generated/**`, `**/*.generated.*`,

### Phase 5 — 7. Priority gap list (ranked, do top-down)

- [ ] Assess & close: **TS pipeline services → real unit tests.** Convert smoke-only services (chat: `llm-plugin`,
- [ ] Assess & close: **Contracts coverage to ~complete.** `libraries/contracts` is pure logic and only ~20 files have
- [ ] Assess & close: **App business logic in `lib/utils`.** Audit `apps/*/src/{lib,utils}` for untested
- [ ] Assess & close: **Thin Kotlin domain services** (game/legal/product/tech/customer-success). Low surface today —
- [ ] Assess & close: **Don't chase app component counts.** Refactor logic out of components and test that, rather than

### Phase 6 — 8. Coverage policy — ratchet, don't cliff

- [ ] Assess & close: **Baseline:** run `bun run test:coverage`, record per-package line-% from the LCOV output.
- [ ] Assess & close: **Ratchet:** change `check-coverage-threshold.mjs` to compare against a committed
- [ ] Assess & close: **Targets (aspirational, by category):** pure-logic (`contracts`, `lib/utils`) → 85%+;
- [x] Assess & close: **Exclude** generated, `.next`, mirror, and demo dirs from the denominator (§6.3) so the number. 2026-08-04 testing policy records the coverage denominator rule; the initial `forms-schema` threshold uses package-local source coverage.
- [ ] Assess & close: Wire the ratchet into the existing CI `changed:test` step once baselines are committed.

### Phase 7 — 9. What this strategy deliberately does NOT do

- [x] Assess & close: No new test framework, no `@testing-library` rollout, no Vitest expansion.
- [ ] Assess & close: No mass snapshot tests.
- [ ] Assess & close: No backend "rescue" — it doesn't need one.
- [x] Assess & close: No config/threshold changes applied yet — §6 and §8 are proposals to land in a follow-up PR once. Superseded by the 2026-08-04 targeted `forms-schema` coverage threshold.

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/UNIT_TESTING_STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Unknown for line 53: Assess & close: **Per-package `test` script — standardize on `bun test src` (or `bun test .`).** Today it's a mix. 2026-08-04 policy now allows `te... (no static path or code token evidence)
- [ ] Recheck verifier Missing for line 76: Assess & close: **Exclude** generated, `.next`, mirror, and demo dirs from the denominator (§6.3) so the number. 2026-08-04 testing policy records ... (missing path: .next)
- [ ] Recheck verifier Unknown for line 81: Assess & close: No new test framework, no `@testing-library` rollout, no Vitest expansion. (no static path or code token evidence)
- [ ] Recheck verifier Unknown for line 84: Assess & close: No config/threshold changes applied yet — §6 and §8 are proposals to land in a follow-up PR once. Superseded by the 2026-08-04 targ... (no static path or code token evidence)
- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: apps/, design_system/, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
