# Bun Run Dev Commands

> **Source of truth for command definitions:** [`bun-run-scripts.md`](./bun-run-scripts.md).
> This file keeps the verified **load-time** and **health-URL** data for the
> all-stack run; that file lists *what every `dev*` script maps to today.
>
> **Defaults changed 2026-06-28:** `bun run dev` now starts the promoted **`full`**
> profile (App Shell + CRM + backend, 3 units), **not** the all-managed-unit stack.
> The all-stack timings below now apply to `bun run dev:all` and `dev:full-cycle`.

This file summarizes expected load times from the verified local all-stack run.

## Expected Load Times

| Mode | Command | Expected time |
| --- | --- | --- |
| Promoted default (light) | `bun run dev` | Starts the `full` profile: App Shell, CRM, backend (3 units). Much faster than the all stack. |
| Full cold/all stack | `bun run dev:all` or `bun run dev:full-cycle` | About 38-40 minutes total from the verified all-stack run. The verified run spent about 31m 47s in prepare/build, then about 7m in startup/readiness. |
| Warm default stack | `bun run dev:fast` | Skips prepare/build and starts the `full` profile from existing artifacts. |
| Warm all stack | `bun run dev:all:fast` | About 7-8 minutes after all-stack build artifacts already exist. |
| Focused app profile | `bun run dev:crm`, `bun run dev:chat`, etc. | Usually much faster than full all-stack startup because only one app profile is prepared and launched. |
| Frontend stack | `bun run dev:frontend` | Starts the managed frontend profile without backend Docker dependencies. |
| Backend stack | `bun run dev:backend` | Starts backend-focused local dev flow and Docker dependencies. |

The verified all-stack startup reached `READY 14/14 services healthy` with:

| Unit | Health URL |
| --- | --- |
| Public Frontend | `http://localhost:3010/` |
| App shell | `http://localhost:3000/` |
| Chat gateway | `http://localhost:8080/backend/session/check` |
| Model generation web app | `http://localhost:8081/GraphViewer.html` |
| Chat | `http://localhost:3001/chat/` |
| CRM | `http://localhost:3002/crm/` |
| Projects | `http://localhost:3003/projects/` |
| Customer Success | `http://localhost:3007/success/` |
| Finance | `http://localhost:3004/finance/` |
| Creative | `http://localhost:3005/creative/` |
| Product | `http://localhost:3006/product/` |
| Legal | `http://localhost:3008/legal/` |
| Tools/Sandbox | `http://localhost:3069/sandbox/` |
| Tech | `http://localhost:3009/tech/` |

## Primary Commands

| Command | Package script target |
| --- | --- |
| `bun run dev` | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --skip-build` |
| `bun run dev:local` | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --skip-build` |
| `bun run dev:fast` | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --skip-build` |
| `bun run dev:all` | `bun --no-install scripts/dev/run-root-dev.mjs --scope all` |
| `bun run dev:all:fast` | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --skip-build` |
| `bun run dev:full-cycle` | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --force-build` |
| `bun run dev:stack` | `bun --no-install scripts/dev/run-dev-stack.mjs` |
| `bun run dev:frontend` | `bun --no-install scripts/dev/run-dev-stack.mjs --profile frontend` |
| `bun run dev:backend` | `bun --no-install scripts/dev/run-root-dev.mjs --backend-only` |
| `bun run dev:app-shell` | `bun run dev -- --profile app-shell` |

## Focused App Commands

Use these for day-to-day app work instead of the full `all` stack.

| Command | Package script target |
| --- | --- |
| `bun run dev:front-end` | `bun run dev:focus front-end --start` |
| `bun run dev:chat` | `bun run dev:focus chat --start` |
| `bun run dev:crm` | `bun run dev:focus crm --start` |
| `bun run dev:success` | `bun run dev:focus success --start` |
| `bun run dev:projects` | `bun run dev:focus projects --start` |
| `bun run dev:finance` | `bun run dev:focus finance --start` |
| `bun run dev:creative` | `bun run dev:focus creative --start` |
| `bun run dev:product` | `bun run dev:focus product --start` |
| `bun run dev:legal` | `bun run dev:focus legal --start` |
| `bun run dev:tech` | `bun run dev:focus tech --start` |
| `bun run dev:sandbox` | `bun run dev:focus sandbox --start` |

## App Group Commands

| Command | Package script target |
| --- | --- |
| `bun run dev:apps:prod` | `bun --no-install run dev:frontend` |
| `bun run dev:apps:test` | `bun --no-install scripts/dev/run-dev-stack.mjs --profile sandbox` |
| `bun run dev:apps:all` | `bun run dev -- --profile all-apps` |

## Backend, Docker, And Remote Commands

| Command | Package script target |
| --- | --- |
| `bun run dev:prepare:backend` | `bun --no-install run --cwd services/chat-app/chat-gateway prepare:dev` |
| `bun run dev:backend:deps` | `bun --no-install run --cwd services/chat-app/chat-gateway docker:up` |
| `bun run dev:remote` | `bun scripts/dev/dev-with-linode-backend.mjs --skip-build` |
| `bun run dev:linode` | `bun scripts/dev/dev-with-linode-backend.mjs --skip-build` |
| `bun run dev:linode:db` | `bun scripts/dev/dev-with-linode-db.mjs` |
| `bun run dev:model-management-webapp` | `bun run --cwd services/sandbox/model-management/webApp dev` |

## Prepare And Verification Commands

| Command | Package script target |
| --- | --- |
| `bun run dev:prepare` | `bun --no-install scripts/dev/build-workspace.mjs prepare --scope frontend` |
| `bun run dev:verify` | `bun scripts/dev/verify-dev-stack.mjs` |
| `bun run dev:smoke` | `bun scripts/dev/smoke-runtime.mjs` |
| `bun run dev:doctor` | `bun scripts/dev/doctor-machine.mjs` |
| `bun run dev:urls` | `bun scripts/dev/print-urls.mjs` |

## Utility Commands

| Command | Package script target |
| --- | --- |
| `bun run dev:ports:clear` | `bun scripts/dev/clear-dev-ports.mjs` |
| `bun run dev:ports:clear:sh` | `bash scripts/dev/clear-dev-ports.sh` |
| `bun run dev:optimize` | `bun scripts/dev/wsl-optimizer.mjs` |
| `bun run dev:focus` | `bun scripts/dev/focus-workspace.mjs` |
| `bun run dev:cache:clean` | `bun scripts/dev/cache-clean.mjs` |
| `bun run dev:bloat:clean` | `node scripts/quality/clean-bloat.mjs` |
| `bun run dev:bloat:clean:all` | `bun scripts/dev/cache-clean.mjs && node scripts/quality/clean-bloat.mjs` |
| `bun run quality:disk` | `node scripts/quality/check-disk-budget.mjs` |

## Practical Guidance

- `dev:cache:clean` sweeps build caches (`.next`, `.turbo`, `dist`, `build`, `.gradle`, `.gradle-local`) under mapped workspace dirs — but it roots at each workspace's `src/app`, so it cannot reach app-root `.next` caches or service dirs missing from the workspace map. `dev:bloat:clean` reclaims git-ignored `.gradle-local` Gradle homes anywhere in the tree plus oversized `reports/` files (always safe); add `--include-caches` to also sweep `.next`/`.turbo`/`build`/`dist`/`.gradle` anywhere — but only when **no build or dev process is running**, since deleting those out from under an active build corrupts it. Use `--dry-run` first.
- Keep Gradle homes out of the working tree: the backend runners default `GRADLE_USER_HOME` to `os.tmpdir()/wa-aas-gradle/<service>` (`services/chat/chat-gateway/scripts/gradle-runner.mjs`, `services/App-Shell/model-management/scripts/run-gradle.mjs`). Do **not** point `GRADLE_USER_HOME` at an in-repo `.gradle-local` — that is what produced multi-GB duplicated JDK/jar bloat. `bun run quality:disk` flags it if it returns.

- Prefer `bun run dev -- --profile full` for promoted public Frontend/App Shell/CRM/backend work.
- Prefer focused commands such as `bun run dev:crm`, `bun run dev:chat`, or `bun run dev:finance` for single-app feature work.
- Use `bun run dev:fast` or `bun run dev:all:fast` after a successful build when artifacts are current.
- Use `bun run dev:full-cycle` when you intentionally want to force-build and verify the exhaustive all-stack path.
- Use `bun run dev:ports:clear` when a previous run was interrupted or ports are still occupied.
- Use `bun run dev:doctor` when Docker, ports, or local runtime prerequisites look wrong.
- Full `bun run dev:all` is the broadest local verification path and should be treated as a long-running command.
