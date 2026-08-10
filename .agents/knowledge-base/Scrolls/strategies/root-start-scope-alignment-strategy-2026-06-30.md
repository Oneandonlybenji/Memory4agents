# Root Start Scope Alignment Strategy

Last updated: 2026-06-30
Status: implemented; live runtime proof blocked by local dependency state
Owner lane: developer tooling / root runtime scripts
Related commands: `bun run build`, `bun run start`, `bun run start:all`, `bun run start:full`
Companion checklist: `.agents/knowledge-base/Scrolls/checklists/root-start-scope-alignment-checklist-2026-06-30.md`

Implementation result: root `build` and `start` now default to `--scope full`; `build:all` and `start:all` use `--scope all`; `build:legacy-full` and `start:legacy-full` are compatibility aliases for `--scope all`. Dry-run, planner test, matrix, generated inventory, and build-plan guard proof are recorded in the companion checklist. Live `bun run start` reached the correct wrapper/scope but stopped in the build phase because `app-shell-app` could not find an installed `next` package.

## Goal

Make root build/start scripts read like the runtime intent they execute, while keeping the existing Bun coordinator and Turbo runtime model intact.

The implementation should align three things:

- Default local command intent: `build` and `start` should point at the same promoted local stack.
- Exhaustive command intent: `*:all` should mean the `all` scope.
- Legacy compatibility: the previous broad root default should remain reachable through an explicit `legacy-full` alias that resolves to the current `all` scope.

## Original Drift Snapshot

Historical command-surface drift that motivated this strategy:

- `package.json` maps `build` to `bun --no-install scripts/dev/run-root-build.mjs --scope profile:legacy-full`.
- `package.json` maps both `start` and `start:all` to `bun --no-install scripts/dev/start-workspace.mjs --scope profile:legacy-full`.
- `package.json` maps `start:full` to `bun --no-install scripts/dev/start-workspace.mjs --scope full`.
- `scripts/dev/start-workspace.mjs` has `DEFAULT_START_SCOPE = "full"`.
- Earlier planner docs described `full` as App Shell, CRM, and backend, `legacy-full` as the broad legacy surface, and `all` as all locally available managed units. Current execution found `legacy-full` is retired in this checkout, so compatibility aliases should target `all`.
- `turbo.json` correctly marks `dev`, `start`, and `start:ci` as `persistent: true` and `cache: false`.
- Package-local `turbo.json` files define build outputs close to owning packages, including Next `.next/**` outputs and service `build/**` outputs.

Dry-run evidence:

- `bun run start -- --dry-run` resolves to `profile:legacy-full`.
- `bun run start:full -- --dry-run` resolves to `full`.
- `bun run start:all -- --dry-run` resolves to `profile:legacy-full`, not `all`.
- `bun run start -- --scope all --dry-run` resolves to the true `all` scope.

During checklist execution, the root package had already drifted to `build` and `start` both using `--scope all`. The current `dev-stack-config.mjs` also no longer defines a live `profile:legacy-full`. The same target model still applies: root defaults should use `full`, `*:all` should use `all`, and the old broad command name should be an explicit compatibility alias to `all`.

## Strategy

Keep the current architecture:

- Root `package.json` should stay a thin command surface.
- `start-workspace.mjs` should remain the coordinator for scope parsing, build/start parity, artifact checks, preflight, Cloudflare opt-in sync, and Turbo invocation.
- Turbo should continue to own graph execution for package scripts.
- Runtime tasks should remain persistent and non-cached.
- Bun commands should continue using `--no-install` so runtime startup does not mutate dependencies.

Change the command contract:

```json
"build": "bun --no-install scripts/dev/run-root-build.mjs --scope full",
"build:full": "bun --no-install scripts/dev/run-root-build.mjs --scope full",
"build:all": "bun --no-install scripts/dev/run-root-build.mjs --scope all",
"build:legacy-full": "bun --no-install scripts/dev/run-root-build.mjs --scope all",
"start": "bun --no-install scripts/dev/start-workspace.mjs --scope full",
"start:full": "bun --no-install scripts/dev/start-workspace.mjs --scope full",
"start:all": "bun --no-install scripts/dev/start-workspace.mjs --scope all",
"start:legacy-full": "bun --no-install scripts/dev/start-workspace.mjs --scope all",
"start:backend": "bun --no-install scripts/dev/start-workspace.mjs --scope backend",
"start:frontend": "bun --no-install scripts/dev/start-workspace.mjs --scope frontend",
"start:ci": "bun --no-install scripts/dev/start-workspace.mjs --env ci --scope profile:production"
```

This preserves every useful surface while removing the surprising alias behavior.

## Implementation Phases

### Phase 0 - Snapshot And Decide Defaults

Status: Open

Confirm the team wants the promoted local surface as the default:

- `build` / `start`: promoted local `full`.
- `build:all` / `start:all`: exhaustive local `all`.
- `build:legacy-full` / `start:legacy-full`: compatibility names for the previous broad root default, resolving to `all`.

If the team wants the broad legacy surface to remain the default, still change `start:all` to `--scope all` and add `start:legacy-full`; the name `start:all` should not mean `legacy-full`.

### Phase 1 - Update Root Command Surface

Status: Open

Edit `package.json` only for the root alias matrix:

- Change `build` to `--scope full`.
- Add `build:legacy-full`.
- Change `start` to `--scope full`.
- Change `start:all` to `--scope all`.
- Add `start:legacy-full`.
- Keep `start:full`, `start:frontend`, `start:backend`, and `start:ci`.

Do not replace root scripts with direct `turbo run ...` commands. The coordinator exists because this repo needs scope registry resolution, preflight, artifact checks, backend dependency handling, runtime logs, and local fallback behavior.

### Phase 2 - Align Planner Tests And Root Script Matrix

Status: Open

Update focused tests that assert root aliases or planned commands:

- `scripts/dev/start-workspace.test.ts`
- `scripts/dev/run-root-build.test.ts`
- `scripts/dev/run-root-server.test.ts` if server dry-run expectations include the old start command
- `apps/app-shell-app/platform-ops/scripts/quality/root-script-matrix.mjs` if it carries an explicit allowlist or expected command map

`scripts/dev` is a symlink into the platform-ops script tree, so verify edits through the root path and the canonical platform path stay identical.

### Phase 3 - Update Documentation And Generated Inventories

Status: Open

Update durable command docs in the same change:

- `.agents/knowledge-base/build/bun-run-start.md`
- `apps/app-shell-app/platform-ops/scripts/dev/README.md`
- Any assistant-facing quick guide that names old start defaults

Refresh generated script inventories after the package script changes:

```bash
bun run quality:scripts:inventory:write
bun run quality:scripts:inventory:check
```

Generated outputs to expect:

- `scripts/SCRIPT_INVENTORY.md`
- `services/App-Shell/scripts/bun-run-scripts.md`

### Phase 4 - Dry-Run Proof

Status: Open

Dry-run proof is the first success gate because it verifies planner intent without launching long-lived processes:

```bash
bun run build -- --dry-run
bun run build:full -- --dry-run
bun run build:all -- --dry-run
bun run build:legacy-full -- --dry-run
bun run start -- --dry-run
bun run start:full -- --dry-run
bun run start:all -- --dry-run
bun run start:legacy-full -- --dry-run
bun run start:ci -- --dry-run
```

Expected outcomes:

- `build` and `start` both resolve to `full`.
- `build:all` and `start:all` both resolve to `all`.
- `build:legacy-full` and `start:legacy-full` both resolve to `all`.
- `start:ci` resolves to `env ci` and `profile:production`.

### Phase 5 - Focused Test Proof

Status: Open

Run the focused planner and inventory checks:

```bash
bun test scripts/dev/start-workspace.test.ts
bun test scripts/dev/run-root-build.test.ts
bun test scripts/dev/run-root-server.test.ts
bun run quality:scripts:inventory:check
```

If `run-root-server.test.ts` is unrelated in this checkout, document that it was inspected and not affected rather than forcing a broad test run.

### Phase 6 - Runtime Proof

Status: Open

After dry-runs and focused tests are green, prove the exact root wrapper in a live lane:

```bash
bun run start
```

Runtime proof should record:

- exact command
- resolved scope
- build phase status
- Turbo filters
- backend health probe result
- App Shell route result
- remaining app-specific route errors, if any

Do not mark runtime proof complete based only on source inspection or dry-runs.

## Risk Controls

- Default narrowing risk: moving `start` from the previous broad default to `full` starts fewer surfaces by default. Mitigation: add `start:legacy-full`, keep `start:all`, and update docs clearly.
- Build/start mismatch risk: changing only `start` would leave default `build` broader than default `start`. Mitigation: update `build` and `start` together or explicitly choose not to change the default build in Phase 0.
- Generated docs drift: root script inventories will be stale after package script edits. Mitigation: run `quality:scripts:inventory:write` and then `quality:scripts:inventory:check`.
- Test drift: older tests asserted `start` and `start:all` mapped to the broad legacy/default surface. Mitigation: update expected aliases in the same patch.
- User muscle memory: existing users may expect `bun run start` to launch the previous broad stack. Mitigation: document `bun run start:legacy-full` and `bun run start:all` as the explicit broad choices.

## Stop Rules

- Do not remove `start-workspace.mjs` or bypass it with direct Turbo commands.
- Do not make `start:all` a synonym for any profile other than the true `all` scope.
- Do not update package aliases without updating tests and generated command docs.
- Do not claim live runtime success from dry-run proof.
- Do not collapse `full`, `all`, and the `legacy-full` compatibility alias into one term in docs.

## Success Criteria

- Root default `build` and `start` resolve to the same promoted local stack, or a written Phase 0 decision explains why not.
- `start:all` resolves to `--scope all`.
- Legacy broad coverage remains available through `start:legacy-full`.
- Focused planner tests pass.
- Generated script inventory check passes.
- The final implementation note lists dry-run proof and, if attempted, live root-wrapper runtime proof separately.
