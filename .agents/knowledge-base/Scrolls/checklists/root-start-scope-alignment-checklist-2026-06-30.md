# Root Start Scope Alignment Checklist

Last updated: 2026-06-30
Status: implemented; live runtime proof blocked by local dependency state
Owner lane: developer tooling / root runtime scripts
Source strategy: `.agents/knowledge-base/Scrolls/strategies/root-start-scope-alignment-strategy-2026-06-30.md`

Burn-down discipline: mark `- [x]` only when the item has evidence attached. Keep dry-run, focused test, generated-doc, and live runtime proof separate.

> Git lane:
> Checklist: `.agents/knowledge-base/Scrolls/checklists/root-start-scope-alignment-checklist-2026-06-30.md`
> Branch: `checklist/devtooling/root-start-scope-alignment`
> Base: `origin/main@pending`
> Worktree: current checkout
> PR: `pending`
> Merge status: `open`

## Status Key

| Status | Meaning |
| --- | --- |
| `[ ]` | Open, not implemented or not proven in the named lane. |
| `[~]` | Partial, some evidence exists but a named lane remains unproven. |
| `[!]` | Blocked by a named environment, dependency, runtime, or decision issue. |
| `[x]` | Complete with evidence attached. |

## Phase 0 - Artifact Chain And Default Decision

- [x] Status: Complete - Preserve the source strategy instead of replacing it with this checklist.
  - Evidence: `.agents/knowledge-base/Scrolls/strategies/root-start-scope-alignment-strategy-2026-06-30.md`.
- [x] Status: Complete - Create this execution checklist in the repo-wide Scrolls checklist lane.
  - Evidence: `.agents/knowledge-base/Scrolls/checklists/root-start-scope-alignment-checklist-2026-06-30.md`.
- [x] Status: Complete - Backlink the strategy to this companion checklist.
  - Evidence: strategy header includes `Companion checklist`.
- [x] Status: Complete - Record the default-scope decision before editing command aliases.
  - Decision: `build/start default = full`.
  - Rationale: `full` is the promoted local App Shell + CRM + backend stack; `build` and `start` now name the same default intent.
- [x] Status: Complete - If the default remains broad legacy, record the exception and still require `start:all` to mean `--scope all`.
  - Evidence: no broad-default exception was taken; `start:all` maps to `--scope all`, and docs distinguish `full`, `all`, `legacy-full` compatibility, and `profile:production`.

## Phase 1 - Root Command Surface

- [x] Status: Complete - Change root `build` to the selected default scope.
  - Evidence: `package.json` maps `build` to `bun --no-install scripts/dev/run-root-build.mjs --scope full`; `bun run build -- --dry-run` showed `Scope: full`.
- [x] Status: Complete - Keep `build:full` mapped to `--scope full`.
  - Evidence: `package.json` maps `build:full` to `--scope full`; `bun run build:full -- --dry-run` showed `Scope: full`.
- [x] Status: Complete - Keep `build:all` mapped to `--scope all`.
  - Evidence: `package.json` maps `build:all` to `--scope all`; `bun run build:all -- --dry-run` showed `Scope: all`.
- [x] Status: Complete - Add `build:legacy-full` for compatibility with the previous broad default.
  - Evidence: `package.json` maps `build:legacy-full` to `--scope all`; `bun run build:legacy-full -- --dry-run` showed `Scope: all`.
  - Note: current `dev-stack-config.mjs` no longer defines a live `profile:legacy-full`.
- [x] Status: Complete - Change root `start` to the selected default scope.
  - Evidence: `package.json` maps `start` to `bun --no-install scripts/dev/start-workspace.mjs --scope full`; `bun run start -- --dry-run` showed `Scope: full`.
- [x] Status: Complete - Keep `start:full` mapped to `--scope full`.
  - Evidence: `package.json` maps `start:full` to `--scope full`; `bun run start:full -- --dry-run` showed `Scope: full`.
- [x] Status: Complete - Change `start:all` to the true `all` scope.
  - Evidence: `package.json` maps `start:all` to `--scope all`; `bun run start:all -- --dry-run` showed `Scope: all`.
- [x] Status: Complete - Add `start:legacy-full` for compatibility with the previous broad default.
  - Evidence: `package.json` maps `start:legacy-full` to `--scope all`; `bun run start:legacy-full -- --dry-run` showed `Scope: all`.
  - Note: current `dev-stack-config.mjs` no longer defines a live `profile:legacy-full`.
- [x] Status: Complete - Preserve focused start aliases.
  - Evidence: `start:backend`, `start:frontend`, and `start:ci` remain in `package.json` and still call `scripts/dev/start-workspace.mjs`.
- [x] Status: Complete - Do not replace root aliases with direct `turbo run ...` commands.
  - Evidence: root `build*` aliases call `run-root-build.mjs`; root `start*` aliases call `start-workspace.mjs`.

## Phase 2 - Planner Tests And Script Matrix

- [x] Status: Complete - Update start planner tests for the new root alias contract.
  - Evidence: `scripts/dev/start-workspace.test.ts` expects `start = full`, `start:all = all`, `start:full = full`, and `start:legacy-full = all`.
- [x] Status: Complete - Update build planner tests for the new root alias contract.
  - Evidence: `scripts/dev/run-root-build.test.ts` expects `build = full`, `build:all = all`, `build:full = full`, and `build:legacy-full = all`.
- [x] Status: Complete - Inspect server planner tests for old embedded start commands.
  - Evidence: `bun test scripts/dev/run-root-server.test.ts` passed: 4 pass, 0 fail.
- [x] Status: Complete - Inspect the root script matrix allowlist/expected command map.
  - Evidence: `apps/app-shell-app/platform-ops/scripts/quality/root-script-matrix.mjs` includes `build:legacy-full` and `start:legacy-full`, both mapped to `--scope all`, and default `build`/`start` mapped to `--scope full`.
- [x] Status: Complete - Verify root `scripts/dev` and canonical platform paths remain equivalent.
  - Evidence: `cmp -s scripts/dev/start-workspace.test.ts apps/app-shell-app/platform-ops/scripts/dev/start-workspace.test.ts` exited `0`; `cmp -s scripts/dev/run-root-build.test.ts apps/app-shell-app/platform-ops/scripts/dev/run-root-build.test.ts` exited `0`; matching inode output confirmed hard-linked files.

## Phase 3 - Docs And Generated Inventories

- [x] Status: Complete - Update the root start guide.
  - Evidence: `.agents/knowledge-base/build/bun-run-start.md` states `start = full`, `start:all = all`, `start:full = full`, and `start:legacy-full` is a compatibility alias for `all`.
- [x] Status: Complete - Update platform dev script docs.
  - Evidence: `apps/app-shell-app/platform-ops/scripts/dev/README.md` states `build`/`start` default to `full`, `*:all` is exhaustive `all`, `*:legacy-full` resolves to `all`, and `profile:production` remains CI/release intent.
- [x] Status: Complete - Search for old `start:all` or `profile:legacy-full` default language in durable docs.
  - Evidence: `rg -n "build:legacy-full|start:legacy-full|\"build\":|\"start\":|profile:legacy-full|--scope profile:legacy-full" ...` reviewed. Remaining `profile:legacy-full` matches are historical strategy snapshot lines or explicit notes that no live profile exists.
- [x] Status: Complete - Refresh generated script inventory docs.
  - Evidence: `bun run quality:scripts:inventory:write` wrote `scripts/SCRIPT_INVENTORY.md` and `services/App-Shell/scripts/bun-run-scripts.md`; `bun run quality:scripts:inventory:check` passed.
- [x] Status: Complete - Confirm generated inventory outputs changed only as expected.
  - Evidence: generated docs show `build:legacy-full` and `start:legacy-full` commands as `--scope all`; scoped status shows generated output change in `services/App-Shell/scripts/bun-run-scripts.md`.

## Phase 4 - Dry-Run Proof

- [x] Status: Complete - Prove default build dry-run.
  - Evidence: `bun run build -- --dry-run` exited `0`, resolved `Scope: full`, and planned `run-root-build.mjs --scope full`.
- [x] Status: Complete - Prove full build dry-run.
  - Evidence: `bun run build:full -- --dry-run` exited `0` and resolved `Scope: full`.
- [x] Status: Complete - Prove all build dry-run.
  - Evidence: `bun run build:all -- --dry-run` exited `0` and resolved `Scope: all`.
- [x] Status: Complete - Prove legacy-full build dry-run.
  - Evidence: `bun run build:legacy-full -- --dry-run` exited `0` and resolved `Scope: all`.
- [x] Status: Complete - Prove default start dry-run.
  - Evidence: `bun run start -- --dry-run` exited `0`, resolved `Scope: full`, target set `app-shell-app, crm-app, chat-gateway`, and build command `run-root-build.mjs --env local --scope full`.
- [x] Status: Complete - Prove full start dry-run.
  - Evidence: `bun run start:full -- --dry-run` exited `0`, resolved `Scope: full`, and selected the same full target set.
- [x] Status: Complete - Prove all start dry-run.
  - Evidence: `bun run start:all -- --dry-run` exited `0`, resolved `Scope: all`, and selected the all managed runtime target set.
- [x] Status: Complete - Prove legacy-full start dry-run.
  - Evidence: `bun run start:legacy-full -- --dry-run` exited `0` and resolved `Scope: all`.
- [x] Status: Complete - Prove CI start dry-run.
  - Evidence: `bun run start:ci -- --dry-run` exited `0`, showed `Environment: ci`, `Task: start:ci`, and `Scope: profile:production`.

## Phase 5 - Focused Test Proof

- [x] Status: Complete - Run the start planner test.
  - Evidence: `bun test scripts/dev/start-workspace.test.ts` passed sequentially: 33 pass, 0 fail. A prior parallel run hit ENOMEM in Bun while multiple focused checks ran together; sequential rerun is the accepted result.
- [x] Status: Complete - Run the build planner test.
  - Evidence: `bun test scripts/dev/run-root-build.test.ts` passed: 15 pass, 0 fail.
- [x] Status: Complete - Run or explicitly waive the server planner test.
  - Evidence: `bun test scripts/dev/run-root-server.test.ts` passed: 4 pass, 0 fail.
- [x] Status: Complete - Run generated script inventory check.
  - Evidence: `bun run quality:scripts:inventory:check` passed after inventory refresh.
- [x] Status: Complete - Run `git diff --check` over touched files.
  - Evidence: `git diff --check -- <touched paths>` exited `0`.
- [x] Status: Complete - Run related root script and build-plan guards.
  - Evidence: `bun test scripts/quality/root-script-matrix.test.ts` passed through the root path: 9 pass, 0 fail; `bun run quality:build-cache-plan` passed.

## Phase 6 - Live Root Runtime Proof

- [!] Status: Blocked - Prove the exact default root start wrapper after dry-runs and tests pass.
  - Evidence: `timeout 120 bun run start` executed the exact root wrapper, resolved `Scope: full`, target set `app-shell-app, crm-app, chat-gateway`, and started the pre-start build phase.
  - Blocker: build phase failed before runtime launch because `app-shell-app` could not find Next: `Could not find Next. Run \`bun run install:app-shell\` before building app-shell-app.`
  - Classification: dependency/build artifact state. `rg -n "install:app-shell|next\"" package.json apps/app-shell-app/src/app/package.json` found `next` in `apps/app-shell-app/src/app/package.json` but no root `install:app-shell` alias; `ls node_modules/next apps/app-shell-app/src/app/node_modules/next ...` found no installed Next package.
  - Next verification command after dependency install: `bun run start`.
- [!] Status: Blocked - Probe backend health if backend is selected.
  - Evidence: `curl --max-time 8 --include --silent --show-error http://127.0.0.1:8080/backend/session/check` failed with `curl: (7) Failed to connect to 127.0.0.1 port 8080`; backend never launched because the build phase failed first.
- [!] Status: Blocked - Probe App Shell proxy/session route if shell is selected.
  - Evidence: `curl --max-time 8 --include --silent --show-error http://127.0.0.1:3000/backend/session/check` failed with `curl: (7) Failed to connect to 127.0.0.1 port 3000`; App Shell never launched because the build phase failed first.
- [!] Status: Blocked - Probe a user-visible route for the selected default stack.
  - Evidence: `curl --max-time 8 --include --silent --show-error http://127.0.0.1:3000/launchpad` failed with `curl: (7) Failed to connect to 127.0.0.1 port 3000`; App Shell never launched because the build phase failed first.
- [x] Status: Complete - Keep app-level route failures separate from root wrapper health.
  - Evidence: no route-specific runtime failure was reached. The first true blocker is dependency/build artifact state before runtime launch.

## Phase 7 - Closeout

- [x] Status: Complete - Update this checklist statuses with exact evidence after implementation.
  - Evidence: this checklist now records command/file proof for source, docs, dry-runs, focused tests, generated inventory, live-start blocker, probes, and scoped status.
- [x] Status: Complete - Add a final implementation note to the source strategy or nearby docs if the default decision differs from the recommended `full` default.
  - Evidence: no differing decision; strategy and docs record `build/start default = full`.
- [x] Status: Complete - Confirm `git status --short` on touched paths is understood.
  - Evidence: scoped status showed modified tracked files: `apps/app-shell-app/platform-ops/scripts/dev/README.md`, `apps/app-shell-app/platform-ops/scripts/quality/check-build-time-plan.mjs`, `apps/app-shell-app/platform-ops/scripts/quality/root-script-matrix.mjs`, `apps/app-shell-app/platform-ops/scripts/quality/root-script-matrix.test.ts`, `package.json`, and `services/App-Shell/scripts/bun-run-scripts.md`; untracked artifacts: this checklist and the companion strategy.
- [x] Status: Complete - If runtime proof is blocked, record the first true blocker and the next verification command.
  - Evidence: first true blocker is dependency/build artifact state, specifically missing Next for `app-shell-app`; next command after installing dependencies is `bun run start`.

## Closeout Criteria

- [x] Root default `build` and `start` resolve to the same intended local scope, or a written Phase 0 decision explains why not.
- [x] `start:all` resolves to `--scope all`.
- [x] Legacy broad coverage remains available through `start:legacy-full`.
- [x] Focused planner tests pass or unrelated failures are documented with first failure evidence.
- [x] Generated script inventory check passes.
- [x] Live root-wrapper proof is collected, or the first blocker and next command are written into this checklist.
