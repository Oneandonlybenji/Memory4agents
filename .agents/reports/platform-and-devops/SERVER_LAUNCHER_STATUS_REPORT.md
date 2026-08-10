# Server Launcher Status Report

**Date:** 2026-06-17
**Scope:** The active Electron desktop launcher at `server-launcher/src/app` and its ability to start, observe, and stop the WA-AAS local dev stack.
**Execution checklist:** [server-launcher-p0-p1-p2-checklist-2026-06-12.md](../../Scrolls/checklists/server-launcher-p0-p1-p2-checklist-2026-06-12.md)
**Cleanup tracker:** [server-launcher-cleanup-checklist-2026-06-17.md](../../Scrolls/checklists/server-launcher-cleanup-checklist-2026-06-17.md)

## TL;DR

Launcher source/manifest cleanup is now aligned with the locally available repo layout:

- `full` is the dependable default: App Shell public routes, CRM, and backend. It starts 3 managed units and plans 8 delivery checks.
- `all-apps` is the exhaustive locally available non-sandbox app set: App Shell, Chat, CRM, Projects, Finance, Creative, Product, Legal, and backend. It starts 9 managed units and plans 20 delivery checks.
- `front-end` and `success` remain in the shared App Shell manifest as historical/transitional routed app ids, but the launcher delivery manifest and default/all-apps stack profiles exclude them because this checkout does not contain usable local workspaces for those units.
- `legacy-full` remains the explicit compatibility profile for historical broad runs.

Live Electron click-through proof is still open. The latest host-managed `full` run reached App Shell and CRM readiness, then the backend failed during Micronaut startup because Flyway validation found checksum mismatches in the local Postgres schema history for migrations 70, 126, 129, 130, and 131. That database-state issue blocks end-to-end `full`, `all-apps`, and Electron Launch/Stop proof until the local database history is repaired or reset intentionally.

## Current State

| Area | Status | Current evidence |
| --- | --- | --- |
| Active app path | Green | `server-launcher/src/app` is the root workspace package; `server-launcher/` is still untracked in this checkout. |
| Root launcher aliases | Green | Root `package.json` exposes `launcher:dev`, `launcher:smoke`, `launcher:logs:summary`, `launcher:build:win`, and `launcher:smoke:win`. |
| Launch command assembly | Green | `launcher-core.buildLaunchArgs()` spawns `bun --no-install scripts/dev/run-root-dev.mjs --profile <profile> --frontend-fallback auto` and only adds `--build-profile` when `WA_AAS_LAUNCHER_BUILD_PROFILE` is set. |
| Default launcher profile | Green | `full` is App Shell + CRM + backend; no missing standalone public frontend workspace is selected by the default launcher profile. |
| Full manifest shape | Green | `bun scripts/dev/launcher-delivery-checks.mjs --profile full --json` returned appIds `["crm"]` and 8 checks. |
| All Apps manifest shape | Green | `bun scripts/dev/launcher-delivery-checks.mjs --profile all-apps --json` returned appIds `["chat","crm","projects","finance","creative","product","legal"]` and 20 checks. |
| Platform dependency containers | Green | `dev:backend:deps` uses `launch/compose.yaml --profile platform`; `docker compose -f launch/compose.yaml ps` showed Postgres, cold Postgres, hot Redis, Redpanda, and MinIO healthy on 2026-06-17. |
| Port cleanup | Green | `bun run dev:ports:clear` now stops repo-owned host dev listeners and Docker containers publishing app/backend ports; final cleanup stopped `wa-aas-app-shell(3000)` and reported no listeners on WA-AAS dev ports. |
| UI/UX readiness | Green | Renderer shows next action, profile selection, browser/log/failure actions, grouped delivery checks, logs, terminal palette, run scripts, env vars, and model usage. |
| Local verification | Green | 2026-06-17 app tests, typecheck, delivery manifests, dry-runs, focused root-dev tests, and root `launcher:smoke` passed. |
| Live app/service readiness | Red | Host-managed `full` run starts App Shell `3000` and CRM `3002`, but backend `8080` exits during Flyway validation with checksum mismatches for migrations 70, 126, 129, 130, and 131. |
| Live desktop launch/control proof | Red | Not closeable yet; it must be rerun after the backend database-state blocker is resolved. |
| Git durability | Yellow | `package.json` is modified, `server-launcher/` is untracked, and the real target behind `scripts/dev` is under an untracked App Shell platform-ops script tree in this checkout. |

## Delivery Checks

The launcher delivery checks are manifest-driven from `scripts/dev/launcher-delivery-manifest.json` plus `libraries/platform/app-shell/src/manifest/subapps.json`.

| Profile | Intent | Current planned checks |
| --- | --- | --- |
| `full` | Promoted local product path: App Shell public routes, CRM, backend | 8 checks across backend, App Shell, CRM app port, and CRM shell route |
| `all-apps` | Exhaustive locally available non-sandbox routed apps plus backend | 20 checks across backend, App Shell, 7 app ports, and 7 shell routes |

## Verification Results - 2026-06-17

| Command | Result |
| --- | --- |
| `bun test scripts/dev/run-root-dev.test.ts scripts/dev/prepare-dev-scope.test.mjs scripts/dev/build-workspace.test.ts` | Passed: 71 tests, 332 assertions |
| `bun test scripts/dev/dev-stack-config.test.ts scripts/dev/start-workspace.test.ts scripts/dev/dev-cache-targets.test.ts scripts/dev/launcher-delivery-checks.test.ts server-launcher/src/app/src/main/launcher-core.test.ts` | Passed: 70 tests, 273 assertions |
| `bun run --cwd server-launcher/src/app check-types` | Passed |
| `bun run launcher:smoke` | Passed: app tests, delivery/log/package tests, and package metadata smoke |
| `bun scripts/dev/launcher-delivery-checks.mjs --profile full --json` | Passed: `crm` only; 8 planned checks |
| `bun scripts/dev/launcher-delivery-checks.mjs --profile all-apps --json` | Passed: `chat`, `crm`, `projects`, `finance`, `creative`, `product`, `legal`; 20 planned checks |
| `bun --no-install scripts/dev/run-root-dev.mjs --profile full --frontend-fallback auto --skip-start --dry-run` | Passed: 3 managed units; root runner selected `local-safe` |
| `bun --no-install scripts/dev/run-dev-stack.mjs --profile all --skip-build --skip-start --dry-run --verbose` | Passed: 13 locally available managed units; excludes missing `front-end` and `success` |
| `docker compose -f launch/compose.yaml ps` | Platform dependencies healthy during the live attempt; a leftover app-shell container was removed by final port cleanup |
| `bun --no-install scripts/dev/run-root-dev.mjs --profile full --frontend-fallback auto --skip-build --plain` | Live attempt failed at backend startup: Flyway checksum mismatches for migrations 70, 126, 129, 130, and 131 |
| `bun run dev:ports:clear` | Final cleanup stopped `wa-aas-app-shell(3000)` and reported no listeners on WA-AAS dev ports |

## Live Blocker

The current live blocker is not a launcher manifest/source issue. The backend starts, connects to local Postgres, and fails Flyway validation:

- Migration 70: applied `-507971847`, resolved `379570920`
- Migration 126: applied `-1674123228`, resolved `-76478750`
- Migration 129: applied `251203389`, resolved `-1658545248`
- Migration 130: applied `2107865284`, resolved `-1417629119`
- Migration 131: applied `-1374265027`, resolved `-537640309`

Do not close live launcher proof until this local database history is intentionally repaired/reset and the verifier passes.

## Verification Commands

Use these for local-code proof after launcher changes:

```sh
bun test scripts/dev/run-root-dev.test.ts scripts/dev/prepare-dev-scope.test.mjs scripts/dev/build-workspace.test.ts
bun test scripts/dev/dev-stack-config.test.ts scripts/dev/start-workspace.test.ts scripts/dev/dev-cache-targets.test.ts scripts/dev/launcher-delivery-checks.test.ts server-launcher/src/app/src/main/launcher-core.test.ts
bun run --cwd server-launcher/src/app check-types
bun scripts/dev/launcher-delivery-checks.mjs --profile full --json
bun scripts/dev/launcher-delivery-checks.mjs --profile all-apps --json
bun --no-install scripts/dev/run-root-dev.mjs --profile full --frontend-fallback auto --skip-start --dry-run
bun run launcher:smoke
```

Use these after the local database-state blocker is resolved:

```sh
bun --no-install scripts/dev/run-root-dev.mjs --profile full --frontend-fallback auto --skip-build --plain
bun scripts/dev/verify-dev-stack.mjs --profile full --host 127.0.0.1 --timeout-ms 180000 --json
bun scripts/dev/verify-dev-stack.mjs --profile all-apps --host 127.0.0.1 --timeout-ms 180000 --json
bun run launcher:dev
```

For the desktop pass, click **Launch Server** on the `full` profile, wait for delivery checks to settle, use **Open Browser** and **Open Log**, then click **Stop Server**. Record the result here before calling the launcher end-to-end complete.

## Open Items

1. Resolve the local Postgres Flyway checksum mismatch intentionally, either by repairing schema history or resetting the local dev database.
2. Rerun live `full` CLI verification and then the Electron Launch/Stop flow.
3. Run one separate live `all-apps` proof after `full` passes.
4. Decide whether the untracked `server-launcher/` tree and untracked App Shell platform-ops script tree are intended branch scope.
5. Keep historical `front-end`/`success` ids out of default launcher proof unless their source workspaces are restored.

## Key Paths

- Desktop app: `server-launcher/src/app/`
- Main process: `server-launcher/src/app/src/main/main.ts`
- Launcher core: `server-launcher/src/app/src/main/launcher-core.ts`
- Renderer: `server-launcher/src/app/src/renderer/`
- Launcher manifest: `scripts/dev/launcher-delivery-manifest.json`
- Delivery checks: `scripts/dev/launcher-delivery-checks.mjs`
- Stack config: `scripts/dev/dev-stack-config.mjs`
- Port cleanup: `scripts/dev/clear-dev-ports.mjs`
- Root dev target: `scripts/dev/run-root-dev.mjs`
