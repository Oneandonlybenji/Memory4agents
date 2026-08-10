# Unit Testing Strategy — WA-AAS

_Generated 2026-06-12. Status: proposal. Lives in `.agents/reports/` (gitignored); `git add -f` if it should be tracked._

This is a **strategy doc**, not a config change. It codifies the testing standard that already
exists, maps the testable surface, sets a coverage policy, and ranks the real gaps. Counts below
were verified directly (`rg --files`), not estimated.

---

## 1. TL;DR — what to do

1. **Keep `bun:test` as the one unit-test standard.** Do not introduce Vitest/Jest/@testing-library
   broadly. Vitest stays scoped to the one place it's justified (Cloudflare Workers / `edge-router`).
2. **Close the real gap: TypeScript pipeline services.** ~18 of them run `node scripts/smoke-test.js`
   (config validation) as their entire "test" — no logic unit tests. This is the worst-covered
   _meaningful_ layer. (Kotlin backend is **fine** — see §3, the earlier assumption it was bare is false.)
3. **Make the coverage gate real, gradually.** It's currently `--min-lines 1` (off). Move to a
   ratchet that can only go up, starting from per-package baselines.
4. **Stop double-running the `ui-kit` mirror.** `design_system/base/mirrored-components` is a vendored
   **copy** (27 test files) that drifts by design — exclude it from test/coverage runs.
5. **Standardize the per-package `test` script** so `changed:test` and coverage behave uniformly.

---

## 2. Current state (verified)

**Runner:** Bun's native `bun:test` (`import { describe, expect, it } from "bun:test"`) is the
standard across apps, libraries, and the Kotlin services' TS tooling. Root `bunfig.toml` ignores
`*.spec.*`, reserving `.spec.ts` for Playwright/Vitest. **Vitest** appears in exactly one place:
`launch/cloudflare/workers/edge-router` (Workers/Node env). **Kotlin** services test with JUnit5 +
Micronaut test wiring under `src/test/kotlin/`. **Playwright** owns e2e (`scripts/testing/playwright.*`).

**Unit test files (excluding the `ui-kit` mirror): 626** `.test.{ts,tsx,mjs}`

| Area | Test files | Notes |
|---|---:|---|
| `apps/app-shell-app` | 209 | shell routing, content, platform SDK/UI |
| `apps/creative-app` | 93 | |
| `apps/chat-app` | 82 | |
| `apps/crm-tool` | 72 | |
| `apps/project-management` | 43 | |
| `apps/product-app` | 22 | |
| `apps/customer-success` | 21 | |
| `libraries/contracts` | 20 | pure-logic — best ROI per test |
| `apps/finance-app` | 17 | |
| `apps/legal-app` | 14 | |
| `services/App-Shell` (TS tooling) | 14 | gradle/ksp/env helper tests |
| `apps/tech` | 13 | |
| `services/finance`, `services/chat` (TS) | 3 + 3 | |

**Kotlin tests: 185** files over ~760 source files:

| Service | Src `.kt` | Test `.kt` | Read |
|---|---:|---:|---|
| `services/chat/chat-gateway` | 343 | 80 | well covered |
| `services/App-Shell/app-shell` | 310 | 83 | well covered |
| `services/App-Shell/model-management` (generator) | 75 | 13 | generator logic tested |
| `tech / product / legal / game / customer-success` | 5–12 each | 1–3 each | thin scaffolds, low surface |

**CI (`.github/workflows/ci.yml`):** PRs run `test:env` (env contracts), `changed:test` (only
affected packages + dependents, via `scripts/testing/test-changed.mjs`), and `test:backend:contract`
(chat-gateway). A Playwright offline smoke runs separately. Push to main/development mirrors this.

**Coverage:** `test:coverage` emits LCOV then runs `check-coverage-threshold.mjs --min-lines 1` —
i.e. a gate that **cannot fail**. Coverage is collected but not enforced.

> ⚠️ **File count ≠ coverage.** 209 test files in `app-shell-app` means tests _exist_, not that
> behavior is well-asserted. Treat the table as "where attention has gone," not a quality score.
> Use `test:coverage` LCOV output to find genuinely cold modules before celebrating counts.

---

## 3. Myth-bust: the backend is **not** the bare layer

An earlier scan claimed "~10 Kotlin tests for a huge backend." That is wrong: there are **185**
Kotlin test files; the two large services (chat-gateway, app-shell) carry 80+ each. The Kotlin
backend does **not** need a rescue effort. Spend the effort where it's actually missing (§4).

---

## 4. Testability map → where tests pay off

| Layer | Kind | Category | Strategy |
|---|---|---|---|
| `libraries/contracts/**` | enums, route/path builders, event catalogs, type guards | **PURE-LOGIC** | Highest ROI. Pure, deterministic, no framework. Target every hand-written helper here. |
| `apps/**/src/{lib,utils}` | formatters, validators, business calculators (checkout/orders/admin-state) | **PURE-LOGIC** | Test directly with `bun:test`. No DOM needed. |
| `apps/**/src/{components,features,hooks}` | React components, hooks, Next routes/API | **COMPONENT / INTEGRATION** | Don't snapshot-spam. Extract logic into pure helpers and test those; reserve render tests for genuinely stateful UI. Leave route/journey coverage to Playwright. |
| `services/*` **Kotlin** (`src/main/kotlin`) | controllers, services, repos | **INTEGRATION-ISH** | JUnit5 + Micronaut `@MicronautTest`; mock beans / test DB. Already healthy — maintain, don't expand framework. |
| `services/*` **TypeScript pipelines** (chat/crm/finance/creative/project-mgmt workers) | LLM plugins, ingestors, handlers | **UNDER-TESTED — focus here** | Replace `smoke-test.js` with real `bun:test` over the pure parts: payload parsing, planning, transform/validate. Keep network/LLM behind seams. |
| `services/App-Shell/model-management/generator` | Kotlin codegen | **GENERATOR (test the generator)** | Test the generator, never its output. Already has 13 tests. |
| `**/*.generated.ts`, `build/generated/ksp/**` | codegen output | **SKIP** | Never unit-test generated artifacts. Test the generator + a contract/round-trip check instead. |
| `design_system/base/mirrored-components` (`@wa-aas/ui-kit`) | vendored **copy** of app UI | **SKIP / DEDUPE** | A drift-by-design copy. Exclude its 27 test files from runs (see §6). |

---

## 5. Conventions (codify what exists)

- **Framework:** `bun:test` only. `import { describe, expect, it, mock } from "bun:test"`.
- **File naming:** co-locate as `<unit>.test.ts(x)` next to the source. Reserve `*.spec.ts` for
  Playwright/Vitest (`bunfig.toml` already ignores `.spec.*` from `bun test`).
- **One unit per file's behavior, not per file.** Name describe blocks after behavior.
- **Determinism:** no real network, no real clock, no `Date.now()`/`Math.random()` in assertions —
  inject them. Pure functions need no mocks; that's the point of pushing logic into `lib/utils`.
- **Per-package `test` script — standardize on `bun test src` (or `bun test .`).** Today it's a mix
  of `bun test`, `bun test src`, `bun test .`, custom wrappers, and `node scripts/smoke-test.js`.
  Uniformity lets `changed:test` and `--coverage` work the same everywhere.
- **Kotlin:** `src/test/kotlin/...Test.kt`, JUnit5 + Micronaut test; mirror the package of the unit.
- **What NOT to unit-test:** generated code, the `ui-kit` mirror, third-party demos, full HTTP
  journeys (Playwright owns those).

---

## 6. Concrete cleanups (recommendations, not yet applied)

1. **Exclude the `ui-kit` mirror from test/coverage.** Add `**/mirrored-components/**` to the test
   runner's ignore (root `bunfig.toml` `pathIgnorePatterns`, alongside the existing `.spec.*` entry)
   so its 27 copied tests don't double-run or pollute coverage. The originals stay authoritative.
2. **Standardize service `test` scripts.** For TS pipeline services, replace
   `node scripts/smoke-test.js` with `bun test src` (keep the smoke check as `test:smoke` if still
   wanted). This is the unlock for §7.
3. **Keep generated dirs out of coverage** explicitly (`build/generated/**`, `**/*.generated.*`,
   `.next/**`) so the ratchet (§8) measures hand-written code only.

---

## 7. Priority gap list (ranked, do top-down)

1. **TS pipeline services → real unit tests.** Convert smoke-only services (chat: `llm-plugin`,
   `communication-matrix`, `chatgpt-sync-pipeline`; crm: `data-pipeline`, `sales-pipeline`,
   `job-post-listener`; finance: `bill-boy`, `front-man`, `spreadsheet_2_Logic`, `token-manager`;
   creative: `design-pipeline`, `media-management`; project-mgmt: `code-pipeline`, `report-cycler`).
   Start with pure parsing/planning/transform logic behind a seam. **Highest impact.**
2. **Contracts coverage to ~complete.** `libraries/contracts` is pure logic and only ~20 files have
   tests — every path builder / catalog / guard should be covered. Cheap, high-signal.
3. **App business logic in `lib/utils`.** Audit `apps/*/src/{lib,utils}` for untested
   calculators/validators (orders, checkout, admin state) via the coverage report; fill cold spots.
4. **Thin Kotlin domain services** (game/legal/product/tech/customer-success). Low surface today —
   add tests as they grow real logic, not preemptively.
5. **Don't chase app component counts.** Refactor logic out of components and test that, rather than
   adding render/snapshot tests for coverage's sake.

---

## 8. Coverage policy — ratchet, don't cliff

A single repo-wide threshold will either be too low to matter or break half the packages. Instead:

1. **Baseline:** run `bun run test:coverage`, record per-package line-% from the LCOV output.
2. **Ratchet:** change `check-coverage-threshold.mjs` to compare against a committed
   `coverage-baseline.json` per package — **fail only if a package drops below its baseline.**
   New/changed code can't lower coverage; existing debt isn't an emergency.
3. **Targets (aspirational, by category):** pure-logic (`contracts`, `lib/utils`) → 85%+;
   TS services logic → 70%+; app components → no line target (logic extracted and tested instead).
4. **Exclude** generated, `.next`, mirror, and demo dirs from the denominator (§6.3) so the number
   reflects code you actually own.
5. Wire the ratchet into the existing CI `changed:test` step once baselines are committed.

---

## 9. What this strategy deliberately does NOT do

- No new test framework, no `@testing-library` rollout, no Vitest expansion.
- No mass snapshot tests.
- No backend "rescue" — it doesn't need one.
- No config/threshold changes applied yet — §6 and §8 are proposals to land in a follow-up PR once
  you've picked the ratchet vs. flat-threshold approach.

---

### Sources
Verified via `rg --files` counts, `bunfig.toml`, root + `launch/package.json` scripts,
`services/**/package.json` test scripts, `.github/workflows/ci.yml`,
`scripts/testing/{test-changed,check-coverage-threshold}.mjs`, and
`design_system/base/mirrored-components/README.md`.
