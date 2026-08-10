# Build Optimization Checklist

This checklist tracks the incremental build-surface cleanup for the App-Shell monorepo. The goal is to reduce default build cost without hiding production regressions or breaking focused `bun run dev` / `bun run start` flows.

## Phase 1 - Stabilize Current Build Surface

- [x] Capture the current resolved target matrix for `build`, `frontend`, `apps`, `backend`, `services`, `packages`, `units:shell`, `dev`, and `start`.
- [x] Remove stale `@wa-aas/ui#build` Turbo dependencies now that `@wa-aas/ui` is source-linked through App-Shell.
- [x] Update `launch/package.json` build aliases so legacy local, CI, Linode, and profile builds delegate to `run-root-build.mjs`.
- [x] Verify root and launch dry-runs for representative build scopes.
- [x] Document any Phase 1 residual risk before changing default scope semantics.

Phase 1 notes:

- Root and launch local full dry-runs resolve the same broad legacy target list: all routed apps plus `webApp`, with local backend/model-management Gradle targets excluded when sandbox network/socket capability is unavailable.
- Launch `build:frontend:ci` dry-run resolves through the root planner and targets all current frontend apps.
- Strict CI full/backend dry-runs require a normal host or CI runtime with network interface enumeration and local listener sockets. This is expected before scope semantics change and should be rechecked in CI or a non-sandbox shell.

## Phase 2 - Add Explicit Optimized Profiles

- [x] Add a `core` or `production` stack profile for promoted surfaces only.
- [x] Keep `legacy-full` or equivalent as the all-workspaces compatibility profile.
- [x] Add planner tests for the new profile target list and ordering.
- [x] Add start/dev dry-run tests for the new profile.
- [x] Update platform-ops docs with profile selection guidance.

Phase 2 notes:

- `profile:production` selects App Shell, chat-gateway backend, and CRM only.
- `profile:legacy-full` preserves the current broad managed unit inventory while later phases experiment with narrower defaults.
- Root dev can exercise the optimized profile with `bun run dev -- --profile production`; build/start use `--scope profile:production`.

## Phase 3 - Move Sandbox-Only Targets Out Of Defaults

- [x] Remove standalone `model-management` / `webApp` from default frontend/full builds unless explicitly requested.
- [x] Keep `model-management` available through `profile:model-management` or `units:model-management`.
- [x] Move `sandbox` and `tech` out of optimized default builds and starts.
- [x] Keep `sandbox` and `tech` reachable through focused profiles.
- [x] Update start artifact checks for the revised default target set.

Phase 3 notes:

- Default `full` now resolves to App Shell, chat-gateway backend, and the non-sandbox routed app set: chat, CRM, projects, success, finance, creative, product, and legal.
- Default `frontend` mirrors that app set without the backend.
- `profile:legacy-full` keeps the previous broad inventory, including `model-management`, `webApp`, `sandbox`, and `tech`.
- `profile:model-management` and `units:model-management` build both the Gradle package and the Next `webApp`; start/dev target the runnable `webApp` process.

## Phase 4 - Classify Transitional Apps

- [x] Decide which transitional apps are default-runtime candidates: `chat`, `projects`, `success`, `finance`, `creative`, `product`, and `legal`.
- [x] Move non-default transitional apps behind explicit profiles or an all-apps profile.
- [x] Keep promoted app coverage for `app-shell-next` and `crm-tool` in the optimized default.
- [x] Update module catalog statuses when an app moves in or out of the optimized default.
- [x] Add tests that prevent accidental re-expansion of the optimized default profile.

Phase 4 notes:

- No transitional routed app is a default-runtime candidate yet. The optimized default now matches the promoted runtime surface: App Shell, chat-gateway backend, and CRM.
- `frontend` and `apps` default to App Shell plus CRM only.
- `profile:all-apps` covers all non-sandbox routed apps: chat, CRM, projects, success, finance, creative, product, and legal.
- Individual transitional apps remain reachable through focused profiles like `profile:chat`, `profile:projects`, `profile:success`, `profile:finance`, `profile:creative`, `profile:product`, and `profile:legal`.
- Module catalog notes now record which apps are excluded from optimized defaults until promotion.

## Phase 5 - Tighten Release And CI Contracts

- [x] Make CI/release scripts use the optimized default or an explicitly named production/all profile.
- [x] Keep strict CI failure behavior for required backend/model-management targets when those targets are selected.
- [x] Remove remaining duplicate build command surfaces from launch, deploy, and generated script inventories.
- [ ] Run full release-path dry-runs and one full release build in an environment with backend network/socket requirements.
- [x] Record the final build strategy in platform-ops documentation or an ADR if default semantics change.

Phase 5 notes:

- Root and launch `build:ci` / `build:linode` now select `profile:production` explicitly. Frontend/backend/package aliases keep their narrower scopes.
- Root focused build aliases now route through `run-root-build.mjs`, and root/launch start aliases route through `start-workspace.mjs` instead of carrying duplicate Turbo filter lists.
- GitHub Actions release validation uses `bun run build -- --env release --scope profile:production`.
- Local dry-runs verify the release-path command surface. A full release build was attempted outside the sandbox and reached the selected `app-shell-next`, `chat-gateway`, and `crm-tool` target set, but this shared workspace had concurrent dev/build Gradle and Next writers active. The remaining full-build gate should be run from a clean shell, main CI, or workflow dispatch where backend generated outputs are not being written by another process.
- The backend CI wrapper now clears project-local Gradle task history and disables Gradle build-cache writes for release builds, which prevents stale KSP/cache state from surviving failed local attempts.
- 2026-06-04 local evidence: `bun run build:production -- --dry-run` passed and resolved `front-end`, `app-shell-next`, and `crm-tool` with `chat-gateway` excluded because this sandbox cannot enumerate network interfaces or open local listener sockets.
- 2026-06-04 local evidence: `bun run build:production` passed for the closest available local production profile in 11m 7s across `front-end`, `app-shell-next`, and `crm-tool`; the backend release gate remains owned by the release/CI operator in a normal host or CI runner with backend network/socket requirements.
