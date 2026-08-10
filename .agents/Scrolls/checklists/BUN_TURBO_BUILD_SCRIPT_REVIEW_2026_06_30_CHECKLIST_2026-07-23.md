---
status: active
source-report: .agents/reports/platform-and-devops/BUN_TURBO_BUILD_SCRIPT_REVIEW_2026-06-30.md
source-basename: BUN_TURBO_BUILD_SCRIPT_REVIEW_2026-06-30.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10
queued-from: .agents/Scrolls/checklists-queue/BUN_TURBO_BUILD_SCRIPT_REVIEW_2026_06_30_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# BUN_TURBO_BUILD_SCRIPT_REVIEW_2026_06_30 — execution checklist

Source report: `BUN_TURBO_BUILD_SCRIPT_REVIEW_2026-06-30.md` (`.agents/reports/platform-and-devops/BUN_TURBO_BUILD_SCRIPT_REVIEW_2026-06-30.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Bun + Turborepo Build Script Review — sections: Executive Finding; Current Shape; Dry-Run Evidence; What Is Good; Best-Practice Gaps; Recommended Cleanup Order; Verification Run; References.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/bun-build-all-scope-drift-elimination-checklist-2026-06-30.md` — 72/99 done (73%), name-overlap score 2
  - `.agents/Scrolls/checklists/bun-script-runner-normalization-checklist-2026-06-29.md` — 49/65 done (75%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/BUN_BUILD_SPEED_CHECKLIST.md` — 1/16 done (6%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/root-bun-script-improvement-checklist-2026-06-07.md` — 14/14 done (100%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/BUN_TURBO_BUILD_SCRIPT_REVIEW_2026-06-30.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Executive Finding

- [ ] Assess & close: Root docs and tests say `bun run build` defaults to `--scope all`.
- [ ] Assess & close: The current root `package.json` maps `build` to `--scope profile:legacy-full`.
- [ ] Assess & close: The focused `run-root-build` tests fail today because they still expect `--scope all` and a hardcoded `--concurrency 8`, while this machine resolves concurrency to `6`.

### Phase 3 — Current Shape

- [ ] Assess & close: Root scripts are Bun-first and guarded with `--no-install`, which is good for reproducible build execution after an explicit install.
- [ ] Assess & close: `packageManager` is pinned to `bun@1.3.14`.
- [ ] Assess & close: The root workspace list is explicit, but large: 221 discovered `package.json` files in app/service/library/design-system areas.
- [ ] Assess & close: Root `build`, `build:all`, `build:full`, `build:ci`, `build:backend`, `build:frontend`, and `build:services` all delegate to `scripts/dev/run-root-build.mjs`.
- [ ] Assess & close: Root `lint`, `check-types`, and `test` delegate directly through `scripts/dev/run-turbo-task.mjs`.
- [ ] Assess & close: `turbo.json` defines `build`, `build:ci`, `lint`, `check-types`, `test`, `dev`, `start`, and `start:ci`.
- [ ] Assess & close: Local Turbo cache is centralized outside the repo at `/tmp/wa-aas-turbo/<checkout-hash>/cache`, with logs under `apps/app-shell-app/.turbo/runtime/logs`.
- [ ] Assess & close: Remote cache env keys are recognized (`TURBO_TOKEN`, `TURBO_TEAM`, `TURBO_API`, `TURBO_REMOTE_ONLY`), and writes are restricted to trusted CI/release contexts.

### Phase 4 — Dry-Run Evidence

- [ ] Assess & close: Scope: `profile:legacy-full`
- [ ] Assess & close: Targets: `server-launcher`, all app workspaces including `front-end` and `customer-success-app`, `mobile-app`, `chat-gateway`, `model-management`, and `webApp`
- [ ] Assess & close: Command: `bun --no-install scripts/dev/build-workspace.mjs build --env local --scope profile:legacy-full --concurrency 6`
- [ ] Assess & close: Scope: `all`
- [ ] Assess & close: Targets: `app-shell-app`, `chat-app`, `crm-app`, `project-management-app`, `finance-app`, `creative-app`, `product-app`, `legal-app`, `tech-app`, `game-app`, `chat-gateway`, `model-management`, `webApp`
- [ ] Assess & close: Command: `bun --no-install scripts/dev/build-workspace.mjs build --env local --scope all --concurrency 6`
- [ ] Assess & close: Scope: `services`
- [ ] Assess & close: Targets: `chat-gateway`, `model-management`, `webApp`

### Phase 5 — What Is Good

- [ ] Assess & close: Keep Bun as the root command surface.
- [ ] Assess & close: Keep Turbo as the task graph/cache engine.
- [ ] Assess & close: Keep custom root orchestration for this repo's special cases.
- [ ] Assess & close: Keep `dev` and `start` non-cacheable/persistent in Turbo.
- [ ] Assess & close: Keep app/package-specific `turbo.json` overrides.

### Phase 6 — Best-Practice Gaps

- [ ] Assess & close: Fix the root command contract drift first.
- [ ] Assess & close: root `package.json`
- [ ] Assess & close: `README.md`
- [ ] Assess & close: `launch/README.md`
- [ ] Assess & close: `services/App-Shell/platform-ops/scripts/dev/README.md`
- [ ] Assess & close: `run-root-build.test.ts`
- [ ] Assess & close: any root command alias inventories
- [ ] Assess & close: Stop hardcoding machine-dependent default concurrency in tests.

### Phase 7 — Recommended Cleanup Order

- [ ] Assess & close: Resolve the `build` default contract (`all` vs `legacy-full`) and update tests/docs together.
- [ ] Assess & close: Make default concurrency tests deterministic.
- [ ] Assess & close: Add or audit package-level `turbo.json` outputs for every workspace with a `build` script.
- [ ] Assess & close: Add phase-level dry-run output to `build-workspace.mjs`.
- [ ] Assess & close: Reduce `--env-mode=loose` by moving task-affecting vars into Turbo config.
- [ ] Assess & close: Add a one-page ADR documenting the Bun wrapper/Turbo responsibility split.

### Phase 8 — Verification Run

- [ ] Assess & close: `bun run build -- --dry-run`
- [ ] Assess & close: `bun run build:all -- --dry-run`
- [ ] Assess & close: `bun run build:services -- --dry-run`
- [ ] Assess & close: `bun run check-types -- --dry-run`
- [ ] Assess & close: `bun run test -- --dry-run`
- [ ] Assess & close: `bun test services/App-Shell/platform-ops/scripts/dev/run-root-build.test.ts` - failed: 6 stale expectations around concurrency and `build` alias
- [ ] Assess & close: `bun test services/App-Shell/platform-ops/scripts/dev/build-workspace.test.mjs services/App-Shell/platform-ops/scripts/dev/run-turbo-task.test.ts services/App-Shell/platform-ops/scripts/dev/turbo-runner.test.ts` - passed: 17 tests
- [ ] Assess & close: `bun --version` - `1.3.14`

### Phase 9 — References

- [ ] Assess & close: Turborepo task configuration and `turbo.json`: https://turborepo.com/docs/crafting-your-repository/configuring-tasks
- [ ] Assess & close: Turborepo configuration reference: https://turborepo.com/docs/reference/configuration
- [ ] Assess & close: Turborepo run reference: https://turborepo.com/docs/reference/run
- [ ] Assess & close: Bun workspaces: https://bun.sh/docs/pm/workspaces

### Phase 10 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/BUN_TURBO_BUILD_SCRIPT_REVIEW_2026-06-30.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
