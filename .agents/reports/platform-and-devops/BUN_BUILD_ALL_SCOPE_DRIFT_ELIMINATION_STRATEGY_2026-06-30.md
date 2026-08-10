# Bun Build All-Scope Drift Elimination Strategy

Date: 2026-06-30

Objective: remove the root-script drift around `profile:legacy-full`, make the canonical root build/start path resolve to `--scope all`, and prevent the drift from returning.

Related review: `.agents/reports/platform-and-devops/BUN_TURBO_BUILD_SCRIPT_REVIEW_2026-06-30.md`

## Target Contract

The desired public contract is:

- `bun run build` delegates to `scripts/dev/run-root-build.mjs --scope all`.
- `bun run build:all` stays an explicit synonym for the same all-scope build.
- `bun run start` and `bun run start:all` delegate to `scripts/dev/start-workspace.mjs --scope all` if runtime defaults are part of the same cleanup.
- `legacy-full` is removed from the active root command surface.
- Any remaining historical references to `legacy-full` are either deleted or explicitly marked as old evidence, not current guidance.

Important semantic check: today's `profile:legacy-full` build path is not just a named alias for `--scope all`. In `build-workspace.mjs`, `profile:legacy-full` currently resolves to an empty filter list, which means "all packages with build scripts after exclusions." The current `--scope all` path resolves to managed stack units from `dev-stack-config.mjs`. Before flipping the root default, decide whether the extra legacy-full targets are intentionally excluded or should be promoted into the `all` unit registry.

## Current Drift

Known active drift points:

- `package.json`
  - `build` uses `--scope profile:legacy-full`.
  - `start` and `start:all` use `--scope profile:legacy-full`.
  - `dev:all:force`, `dev:full-cycle`, and `dev:legacy-full` still call `--profile legacy-full`.
- `launch/package.json`
  - Already has `build`, `build:all`, and `start` on `--scope all`.
  - Still exposes compatibility aliases `build:legacy-full` and `dev:legacy-full`.
- `scripts/root-command-aliases.json`
  - Still exposes `build:legacy-full` and `dev:legacy-full`.
- Generated docs
  - `scripts/SCRIPT_INVENTORY.md`
  - `services/App-Shell/scripts/bun-run-scripts.md`
- Planner/tests
  - `run-root-build.test.ts`
  - `run-root-dev.test.ts`
  - `start-workspace.test.ts`
  - `run-root-server.mjs` and `run-root-server.test.ts`
  - `build-workspace.mjs` and `build-workspace.test.ts`
  - `dev-stack-config.mjs` and `dev-stack-config.test.ts`
  - `root-script-matrix.mjs` and `root-script-matrix.test.ts`
  - `check-build-time-plan.mjs`

## Migration Strategy

### Phase 1 - Freeze the Definition of `all`

Goal: make sure `--scope all` is the real intended target set before replacing `legacy-full`.

Tasks:

- Run `bun run build -- --scope all --dry-run --skip-preflight` and capture the target list.
- Run `bun --no-install scripts/dev/run-root-build.mjs --scope profile:legacy-full --dry-run --skip-preflight` and capture the target list.
- Compare the delta.
- For each extra `legacy-full` target, decide one of:
  - promote it into `STACK_PROFILES.all` or the managed unit registry;
  - keep it as an explicit focused alias outside the default;
  - retire it from root orchestration.

Decision rule:

- If the target is part of the product runtime or release artifact set, it belongs in `all`.
- If the target is a launcher, mobile companion, internal-only app, or legacy transitional app, it should get an explicit named command and should not keep the root default tied to `legacy-full`.

### Phase 2 - Switch Root Aliases to All-Scope

Goal: make the active root command surface match the desired contract.

Required edits:

- In root `package.json`:
  - change `build` to `bun --no-install scripts/dev/run-root-build.mjs --scope all`.
  - change `start` and `start:all` to `bun --no-install scripts/dev/start-workspace.mjs --scope all` if runtime defaults are included.
  - change `dev:all:force` and `dev:full-cycle` to `--scope all --force-build`.
  - remove `dev:legacy-full`, or temporarily redirect it to `--scope all --skip-build` with a deprecation note in docs.
- In `launch/package.json` and `server-launcher/launch/package.json`:
  - remove or redirect `build:legacy-full`.
  - remove or redirect `dev:legacy-full`.
- In `scripts/root-command-aliases.json`:
  - remove or redirect `build:legacy-full`.
  - remove or redirect `dev:legacy-full`.

Recommended hard stance:

- Remove `build:legacy-full` from active aliases instead of redirecting it. A redirect keeps the old name alive and weakens the cleanup.
- If compatibility is needed for one release, redirect it to `--scope all` and add a removal ticket with a date.

### Phase 3 - Remove Planner-Level Special Cases

Goal: eliminate `profile:legacy-full` as a separate planning path after command callers are gone.

Required edits:

- In `build-workspace.mjs`, remove the `scope === "profile:legacy-full"` special case that returns an empty filter list.
- In `dev-stack-config.mjs`, remove the `legacy-full` profile only after no start/dev/server tests or aliases depend on it.
- In `run-root-server.mjs`, change `DEFAULT_SERVER_SCOPE` from `profile:legacy-full` to `all` and update help text.
- If any launcher still needs an exhaustive "old everything" mode, name it explicitly as `exhaustive` and implement it through `--scope all` plus named additions, not through `legacy-full`.

### Phase 4 - Update Tests to Prove the New Contract

Goal: make tests catch future root/default drift.

Required test changes:

- `run-root-build.test.ts`
  - assert root `build` and `build:all` both use `--scope all`.
  - remove `build:legacy-full` expectations.
  - remove `buildScopeRequiresJava("profile:legacy-full")`.
  - make default concurrency deterministic by setting `TURBO_BUILD_CONCURRENCY` inside tests or passing `--concurrency`.
- `start-workspace.test.ts`
  - assert root `start` and `start:all` use `--scope all`.
  - update pre-start build examples from `profile:legacy-full` to `all`.
  - remove `resolveUnitIds("profile:legacy-full")` and `buildFilters("profile:legacy-full")` expectations.
- `run-root-dev.test.ts`
  - update `dev:all:force` and `dev:full-cycle` to `--scope all --force-build`.
  - remove or redirect `dev:legacy-full` assertions.
  - update startup command expectations to say `all`, not `legacy-full`.
- `run-root-server.test.ts`
  - assert server defaults to `all`.
  - remove "legacy-full server coordinator" wording.
- `build-workspace.test.ts`
  - replace legacy-full plan checks with `all` and any new explicitly named exhaustive mode if created.
- `dev-stack-config.test.ts`
  - remove `resolveProfileUnitIds("legacy-full")` expectations.
- `root-script-matrix.test.ts`
  - update expected root script matrix commands.

### Phase 5 - Refresh Generated Script Docs

Goal: remove stale generated references without hand-editing generated files.

Commands:

```bash
bun run quality:scripts:inventory:write
bun run quality:scripts:inventory:check
```

Expected generated outputs:

- `scripts/SCRIPT_INVENTORY.md`
- `services/App-Shell/scripts/bun-run-scripts.md`

Then search:

```bash
rg -n "legacy-full|profile:legacy-full" package.json launch/package.json server-launcher/launch/package.json scripts services/App-Shell apps/app-shell-app
```

Allowed hits after cleanup:

- historical reports or old evidence files only;
- no active root script aliases;
- no active planner defaults;
- no current README guidance;
- no tests asserting legacy-full as current behavior.

### Phase 6 - Verification

Fast planner proof:

```bash
bun run build -- --dry-run --skip-preflight
bun run build:all -- --dry-run --skip-preflight
bun run start -- --dry-run --skip-preflight
bun run dev:all -- --dry-run --skip-preflight
```

Expected:

- `build` and `build:all` resolve to identical `--scope all` plans.
- `start` and `start:all` resolve to `--scope all` if runtime defaults are part of the change.
- no dry-run output says `profile:legacy-full`.

Focused tests:

```bash
bun test services/App-Shell/platform-ops/scripts/dev/run-root-build.test.ts
bun test services/App-Shell/platform-ops/scripts/dev/start-workspace.test.ts
bun test services/App-Shell/platform-ops/scripts/dev/run-root-dev.test.ts
bun test services/App-Shell/platform-ops/scripts/dev/run-root-server.test.ts
bun test services/App-Shell/platform-ops/scripts/dev/build-workspace.test.mjs
bun test services/App-Shell/platform-ops/scripts/dev/dev-stack-config.test.ts
bun test services/App-Shell/platform-ops/scripts/quality/root-script-matrix.test.ts
```

Quality checks:

```bash
bun run quality:scripts:inventory:check
bun run quality:build-cache-plan
```

Full proof after planner tests are green:

```bash
bun run build
```

## Acceptance Criteria

- `package.json` root `build` is exactly `bun --no-install scripts/dev/run-root-build.mjs --scope all`.
- `bun run build -- --dry-run --skip-preflight` reports `Scope: all`.
- `bun run build:all -- --dry-run --skip-preflight` reports the same target set as `bun run build`.
- No active root command, planner default, or current script test references `profile:legacy-full`.
- Generated script inventories are current.
- Focused root-script tests pass.
- The final full `bun run build` either succeeds or exposes a downstream build blocker that is separate from scope/default drift.

## Rollback Plan

If `--scope all` drops a target that must remain in the default build:

1. Do not restore `profile:legacy-full`.
2. Add the missing target to the managed `all` unit registry or create an explicit named alias for that target.
3. Re-run dry-run comparison.
4. Keep the root default on `--scope all`.

Restoring `profile:legacy-full` should be treated as a failed migration because it recreates the naming ambiguity this strategy is meant to remove.
