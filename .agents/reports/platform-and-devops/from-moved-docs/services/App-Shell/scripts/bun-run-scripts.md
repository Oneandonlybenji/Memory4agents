# Bun Run Scripts

Generated: 2026-06-13T03:10:48.907Z

This guide is generated from `package.json` scripts plus `scripts/script-metadata.json`.
Run root scripts from the repo root with `bun run <script>`. Run package scripts with
`bun run --cwd <path> <script>`.

Scope: root `package.json` plus package scripts found under `apps/`, `packages/`, and
`services/`. Generated/vendor paths such as `node_modules`, `.next`, `dist`, and
`packages/objects` are excluded.

For the command-only inventory, run `bun run quality:scripts:inventory` or read
[SCRIPT_INVENTORY.md](SCRIPT_INVENTORY.md).

## Root Scripts

These scripts live in the root `package.json`.

### Build

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs` |
| `build:all` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope all` |
| `build:all-apps` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:all-apps` |
| `build:app-shell` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:app-shell` |
| `build:backend` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope backend` |
| `build:backend:ci` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope backend` |
| `build:cache-report` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/capture-build-cache-reports.mjs` |
| `build:chat` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:chat` |
| `build:ci` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope profile:production` |
| `build:creative` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:creative` |
| `build:crm` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:crm` |
| `build:crm-frontend` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:crm-frontend` |
| `build:e2e:offline` | `safe` | Runs the local `build:frontend:ci` package script. | `bun run build:frontend:ci` |
| `build:finance` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:finance` |
| `build:front-end` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:front-end` |
| `build:frontend` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope frontend` |
| `build:frontend:ci` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope frontend` |
| `build:full` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope full` |
| `build:legacy-full` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:legacy-full` |
| `build:legal` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:legal` |
| `build:linode` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope profile:production` |
| `build:linode:backend` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope backend` |
| `build:linode:frontend` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope frontend` |
| `build:linode:packages` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope packages` |
| `build:local` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope full` |
| `build:local:backend` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope backend` |
| `build:local:frontend` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope frontend` |
| `build:local:packages` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope packages` |
| `build:measure` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/measure-build-times.mjs` |
| `build:mobile` | `safe` | Runs `build` in `apps/app-shell-app/mobile-app/src/app`. | `bun run --cwd apps/app-shell-app/mobile-app/src/app build` |
| `build:model-management` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:model-management` |
| `build:next` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:next` |
| `build:packages` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope packages` |
| `build:product` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:product` |
| `build:production` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:production` |
| `build:projects` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:projects` |
| `build:services` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope services` |
| `build:success` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:success` |
| `build:tech` | `safe` | Runs the root build contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:tech` |

### Dev

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `dev` | `safe` | Starts the full local stack; requires Docker unless using an explicit remote-backed setup. | `bun --no-install scripts/dev/run-root-dev.mjs --scope full --frontend-fallback auto` |
| `dev:all` | `safe` | Alias for `dev`. | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto` |
| `dev:all-apps` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --profile all-apps` |
| `dev:all:fast` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto --skip-build` |
| `dev:all:force` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto --force-build` |
| `dev:app-shell` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --profile app-shell` |
| `dev:apps:all` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --profile all-apps` |
| `dev:apps:prod` | `safe` | Runs a local development workflow. | `bun --no-install run dev:projects` |
| `dev:apps:test` | `safe` | Launches local frontend/backend processes and may connect to configured services. | `bun --no-install scripts/dev/run-dev-stack.mjs --profile app-shell` |
| `dev:backend` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --backend-only` |
| `dev:backend:deps` | `safe`, `networked` | Starts Docker Compose services. | `docker compose -f launch/compose.yaml --profile platform up -d` |
| `dev:bloat:clean` | `safe` | Deletes git-ignored .gradle-local homes and oversized reports unless run with --dry-run. | `node scripts/quality/clean-bloat.mjs` |
| `dev:bloat:clean:all` | `destructive` | Deletes local caches unless run with --dry-run. Then deletes git-ignored .gradle-local homes and oversized reports unless run with --dry-run. | `bun scripts/dev/cache-clean.mjs && node scripts/quality/clean-bloat.mjs` |
| `dev:cache:clean` | `destructive` | Deletes local caches unless run with --dry-run. | `bun scripts/dev/cache-clean.mjs` |
| `dev:chat` | `safe` | Runs the local `dev:focus` package script. | `bun run dev:focus chat --start` |
| `dev:creative` | `safe` | Runs the local `dev:focus` package script. | `bun run dev:focus creative --start` |
| `dev:crm` | `safe` | Runs the local `dev:focus` package script. | `bun run dev:focus crm --start` |
| `dev:crm-frontend` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --profile crm-frontend` |
| `dev:doctor` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/doctor-machine.mjs` |
| `dev:fast` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --scope full --frontend-fallback auto --skip-build` |
| `dev:finance` | `safe` | Runs the local `dev:focus` package script. | `bun run dev:focus finance --start` |
| `dev:focus` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/focus-workspace.mjs` |
| `dev:front-end` | `safe` | Runs the local `dev:focus` package script. | `bun run dev:focus front-end --start` |
| `dev:frontend` | `safe` | Launches local frontend/backend processes and may connect to configured services. | `bun --no-install scripts/dev/run-dev-stack.mjs --profile frontend` |
| `dev:full` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --frontend-fallback auto` |
| `dev:full-cycle` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto --force-build` |
| `dev:legacy-full` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --profile legacy-full` |
| `dev:legal` | `safe` | Runs the local `dev:focus` package script. | `bun run dev:focus legal --start` |
| `dev:linode` | `safe`, `networked` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/dev-with-linode-backend.mjs --skip-build` |
| `dev:linode:db` | `safe`, `networked` | Starts local dev against the Linode database path. | `bun scripts/dev/dev-with-linode-db.mjs` |
| `dev:local` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --scope full --frontend-fallback auto` |
| `dev:mobile` | `safe` | Runs `dev` in `apps/app-shell-app/mobile-app/src/app`. | `bun run --cwd apps/app-shell-app/mobile-app/src/app dev` |
| `dev:model-management` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --profile model-management` |
| `dev:model-management-webapp` | `safe` | Runs `dev` in `services/App-Shell/model-management/webApp`. | `bun run --cwd services/App-Shell/model-management/webApp dev` |
| `dev:next` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --profile next` |
| `dev:optimize` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/wsl-optimizer.mjs` |
| `dev:ports:clear` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/clear-dev-ports.mjs` |
| `dev:ports:clear:sh` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bash scripts/dev/clear-dev-ports.sh` |
| `dev:prepare` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/build-workspace.mjs prepare --scope profile:projects` |
| `dev:prepare:backend` | `safe` | Runs a local development workflow. | `bun --no-install run --cwd services/chat/chat-gateway prepare:dev` |
| `dev:product` | `safe` | Runs the local `dev:focus` package script. | `bun run dev:focus product --start` |
| `dev:production` | `safe` | Runs the root dev contract after checking local prerequisites. | `bun --no-install scripts/dev/run-root-dev.mjs --profile production` |
| `dev:projects` | `safe` | Runs the local `dev:focus` package script. | `bun run dev:focus projects --start` |
| `dev:remote` | `safe`, `networked` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/dev-with-linode-backend.mjs --skip-build` |
| `dev:sandbox` | `safe` | Runs the local `dev:focus` package script. | `bun run dev:focus sandbox --start` |
| `dev:smoke` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/smoke-runtime.mjs` |
| `dev:stack` | `safe` | Launches local frontend/backend processes and may connect to configured services. | `bun --no-install scripts/dev/run-dev-stack.mjs` |
| `dev:success` | `safe` | Runs the local `dev:focus` package script. | `bun run dev:focus success --start` |
| `dev:tech` | `safe` | Runs the local `dev:focus` package script. | `bun run dev:focus tech --start` |
| `dev:urls` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/print-urls.mjs` |
| `dev:verify` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/verify-dev-stack.mjs` |

### Start

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `start` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs` |
| `start:all` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope all` |
| `start:apps` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope apps` |
| `start:backend` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope backend` |
| `start:backend:ci` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope backend` |
| `start:chat` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:chat` |
| `start:ci` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope profile:production` |
| `start:creative` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:creative` |
| `start:crm` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:crm` |
| `start:e2e:offline` | `safe` | Runs the local `start:frontend:ci` package script. | `bun run start:frontend:ci` |
| `start:finance` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:finance` |
| `start:front-end` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:front-end` |
| `start:frontend` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope frontend` |
| `start:frontend:ci` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope frontend` |
| `start:full` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope full` |
| `start:legal` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:legal` |
| `start:product` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:product` |
| `start:projects` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:projects` |
| `start:success` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:success` |
| `start:tech` | `safe` | Starts the built full stack by default and supports scoped runtime overrides. | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:tech` |

### Test

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `test` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs test --continue=always` |
| `test:backend:contract` | `safe` | Runs `test:contract` in `services/chat/chat-gateway`. | `bun run --cwd services/chat/chat-gateway test:contract` |
| `test:changed` | `safe` | Test planner and Playwright configuration. | `bun scripts/testing/test-changed.mjs` |
| `test:coverage` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. Then test planner and Playwright configuration. | `bun --no-install scripts/dev/run-turbo-task.mjs test --continue=always -- --coverage --coverage-reporter=lcov && node scripts/testing/check-coverage-threshold.mjs --min-lines 1` |
| `test:e2e:all` | `safe` | Test planner and Playwright configuration. | `node scripts/testing/run-e2e-all.mjs` |
| `test:e2e:all:headed` | `safe` | Test planner and Playwright configuration. | `node scripts/testing/run-e2e-all.mjs --headed` |
| `test:e2e:app-shell` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts` |
| `test:e2e:app-shell:headed` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts --headed` |
| `test:e2e:calendar` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.calendar.config.ts` |
| `test:e2e:calendar:headed` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.calendar.config.ts --headed` |
| `test:e2e:chat` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.chat.config.ts` |
| `test:e2e:chat:headed` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.chat.config.ts --headed` |
| `test:e2e:creative` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative.config.ts` |
| `test:e2e:creative:create` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-create.config.ts` |
| `test:e2e:creative:create:headed` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-create.config.ts --headed` |
| `test:e2e:creative:headed` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative.config.ts --headed` |
| `test:e2e:creative:publish` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-publish.config.ts` |
| `test:e2e:creative:publish:headed` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-publish.config.ts --headed` |
| `test:e2e:crm` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.crm.config.ts` |
| `test:e2e:crm:headed` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.crm.config.ts --headed` |
| `test:e2e:finance` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts` |
| `test:e2e:finance:headed` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts --headed` |
| `test:e2e:finance:live` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.finance-live.config.ts` |
| `test:e2e:install` | `safe`, `networked` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright install chromium` |
| `test:e2e:launchpad-visual` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.launchpad-visual.config.ts` |
| `test:e2e:legal:staging` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.legal-staging.config.ts` |
| `test:e2e:offline` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.offline.config.ts` |
| `test:e2e:offline:headed` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.offline.config.ts --headed` |
| `test:e2e:projects` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts` |
| `test:e2e:projects:headed` | `safe` | Runs a scoped test workflow. | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts --headed` |

### Check Types

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always` |
| `check-types:backend` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --filter=chat-gateway` |
| `check-types:chat` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=chat-app` |
| `check-types:creative` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=creative-app` |
| `check-types:crm` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=crm-tool` |
| `check-types:finance` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=finance-app` |
| `check-types:legal` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=legal-app` |
| `check-types:mobile` | `safe` | Runs `check-types` in `apps/app-shell-app/mobile-app/src/app`. | `bun run --cwd apps/app-shell-app/mobile-app/src/app check-types` |
| `check-types:next` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=app-shell-app` |
| `check-types:product` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=product-app` |
| `check-types:projects` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=project-management` |
| `check-types:success` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=customer-success` |
| `check-types:tech` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=tech` |

### Database

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `db:crm:smoke` | `destructive`, `dry-run` | Runs the crm schema smoke helper. | `bun apps/app-shell-app/platform-ops/scripts/db/crm-schema-smoke.mjs` |
| `db:data-authority` | `destructive`, `dry-run` | Runs the check data authority helper. | `node apps/app-shell-app/platform-ops/scripts/db/check-data-authority.mjs` |
| `db:docker:migrate` | `destructive`, `dry-run` | Runs the flyway docker helper. | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs migrate` |
| `db:flyway` | `destructive`, `dry-run` | Runs the flyway docker helper. | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs` |
| `db:flyway:info` | `destructive`, `dry-run` | Runs the flyway docker helper. | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs info` |
| `db:flyway:validate` | `destructive`, `dry-run` | Runs the flyway docker helper. | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs validate` |
| `db:local:apply` | `destructive`, `dry-run` | Runs the apply local data targets helper. | `bun apps/app-shell-app/platform-ops/scripts/db/apply-local-data-targets.mjs` |
| `db:migrations:applied-edit-check` | `destructive`, `dry-run` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-applied-migration-edits.mjs` |
| `db:migrations:doctor` | `destructive`, `dry-run` | Runs the migration doctor helper. | `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs` |
| `db:migrations:smoke` | `destructive`, `dry-run` | Runs the flyway smoke helper. | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-smoke.mjs` |
| `db:migrations:source-check` | `destructive`, `dry-run` | Runs the migration doctor helper. | `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs --source-only --compat` |
| `db:schema:contracts` | `destructive`, `dry-run` | Verifies generated schema catalogs against selected shared TypeScript record contracts. | `node scripts/db/check-schema-model-contracts.mjs` |
| `db:schema:generate` | `destructive`, `dry-run` | Runs the generate schema packs helper. | `bun apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` |
| `db:schema:sync` | `destructive`, `dry-run` | Runs the sync schema packs helper. | `bun apps/app-shell-app/platform-ops/scripts/db/sync-schema-packs.mjs` |
| `db:sql:docker-connectivity` | `destructive`, `dry-run` | Runs the sql docker connectivity helper. | `bun apps/app-shell-app/platform-ops/scripts/db/sql-docker-connectivity.mjs` |
| `db:sql:naming-guard` | `destructive`, `dry-run` | Runs the sql port app filename guard helper. | `node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-filename-guard.mjs` |
| `db:sql:ownership-guard` | `destructive`, `dry-run` | Runs the sql ownership drift guard helper. | `node apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs --strict-triggers` |

### Quality

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `quality:accessible-tokens` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/check-accessible-tokens.mjs` |
| `quality:app-service-boundaries` | `safe` | Audits app/service separation concerns and reports current boundary debt without failing by default. | `node scripts/quality/check-app-service-boundaries.mjs` |
| `quality:app-shell-data` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/check-app-shell-data-readiness.mjs` |
| `quality:app-style-contracts` | `safe` | Runs the check app style contracts helper. | `node services/App-Shell/app-style-contracts/check-app-style-contracts.mjs` |
| `quality:asset-storage` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-asset-storage.mjs` |
| `quality:asset-storage:public-readiness` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/report-public-asset-readiness.mjs` |
| `quality:asset-storage:report` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/report-asset-storage.mjs` |
| `quality:backend-actions` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-backend-action-inventory.mjs` |
| `quality:backend-boundaries` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-backend-boundaries.mjs` |
| `quality:boundaries` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-boundaries-yml.mjs` |
| `quality:build-cache-plan` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/check-build-time-plan.mjs` |
| `quality:content-schemas` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-content-schemas.mjs` |
| `quality:content-schemas:changelog` | `destructive` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/content-schema-changelog.mjs --write` |
| `quality:content-schemas:write` | `destructive` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-content-schemas.mjs --write` |
| `quality:contracts` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/validate-chat-webhook-contract.mjs` |
| `quality:crm-e2e` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/check-crm-end-to-end.mjs` |
| `quality:crm-e2e-stack` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/run-crm-e2e-stack.mjs` |
| `quality:crm-launch` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/check-crm-launch-readiness.mjs` |
| `quality:design-system-intake` | `safe` | Runs the local `design-system:intake` package script. Then runs `--no-install` in `design_system/three-system`. | `bun run design-system:intake && bun run --cwd design_system/three-system --no-install check:catalog` |
| `quality:design-tokens` | `safe` | Runs `audit:design-tokens` in `apps/app-shell-app/model-inventory`. | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens -- --check --fail-on-debt` |
| `quality:device-surfaces` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/check-device-surfaces.mjs` |
| `quality:disk` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-disk-budget.mjs` |
| `quality:disk:strict` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-disk-budget.mjs --strict` |
| `quality:endpoints` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/check-backend-sitemap.mjs --fail-on-drift` |
| `quality:finance-card-runtime` | `safe` | Collects Finance card-management runtime proof: auth probes, card table row counts, provider sandbox evidence, and no-PAN artifact scans. | `bun scripts/quality/check-finance-card-runtime-proof.mjs` |
| `quality:git:clean` | `safe` | Fails when the working tree contains tracked or untracked changes. | `node scripts/quality/check-git-hygiene.mjs` |
| `quality:github-actions` | `safe` | Runs a repository quality check. | `docker run --rm -v "$PWD:/repo" --workdir /repo rhysd/actionlint@sha256:b1934ee5f1c509618f2508e6eb47ee0d3520686341fec936f3b79331f9315667 -color .github/workflows/*.yml` |
| `quality:github-actions:required-checks` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-github-actions-required-checks.mjs` |
| `quality:github-actions:runtime` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/report-github-actions-runtime.mjs` |
| `quality:json-files:check` | `safe` | Alias for `quality:objects:check`. | `node scripts/quality/check-objects.mjs` |
| `quality:memory` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-memory.mjs` |
| `quality:objects:check` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-objects.mjs` |
| `quality:package-build-policy` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-package-build-policy.mjs` |
| `quality:packages` | `safe` | Checks package workspace inventory and can refresh generated package inventory files with --write. | `node scripts/quality/check-package-inventory.mjs` |
| `quality:packages:write` | `destructive`, `dry-run` | Checks package workspace inventory and can refresh generated package inventory files with --write. | `node scripts/quality/check-package-inventory.mjs --write` |
| `quality:readmes` | `safe` | Checks README backlinks, folder snapshots, and relative links, and can refresh them with --write. | `node scripts/quality/check-readmes.mjs` |
| `quality:readmes:write` | `destructive`, `dry-run` | Refreshes README backlinks, folder snapshots, and the generated README index. | `node scripts/quality/check-readmes.mjs --write` |
| `quality:repo-metadata` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-repo-metadata.mjs` |
| `quality:responsive:smoke` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/smoke-subapp-responsive.mjs` |
| `quality:routes:smoke` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/smoke-workspace-routes.mjs` |
| `quality:scripts:check` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/check-scripts.mjs` |
| `quality:scripts:check:local` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/check-scripts.mjs --tier local` |
| `quality:scripts:inventory` | `safe` | Prints inventory by default and writes scripts/SCRIPT_INVENTORY.md with --write. | `bun scripts/quality/script-inventory.mjs` |
| `quality:scripts:inventory:check` | `safe` | Fails when generated script inventory docs are stale. | `bun scripts/quality/script-inventory.mjs --check` |
| `quality:scripts:inventory:write` | `destructive`, `dry-run` | Refreshes the generated script inventory docs. | `bun scripts/quality/script-inventory.mjs --write` |
| `quality:scripts:test-index` | `safe` | Quality orchestration and repository utility wrappers. | `bun scripts/tools/script-test-index.mjs` |
| `quality:scripts:test-index:run` | `safe` | Quality orchestration and repository utility wrappers. | `bun scripts/tools/script-test-index.mjs --run-safe --md` |
| `quality:service-require-paths` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-service-require-paths.mjs` |
| `quality:shell` | `safe` | Runs the local `quality:shell-boundaries` package script. Then runs the local `quality:shell-cross-app` package script. Then runs the local `quality:shell-manifest` package script. Then runs the local `quality:shell-css` package script. Then runs the local `quality:shell-routes` package script. | `bun run quality:shell-boundaries && bun run quality:shell-cross-app && bun run quality:shell-manifest && bun run quality:shell-css && bun run quality:shell-routes` |
| `quality:shell-boundaries` | `safe` | Runs the check app shell boundaries helper. | `node services/App-Shell/app-shell-guards/check-app-shell-boundaries.mjs` |
| `quality:shell-cross-app` | `safe` | Runs the check cross app dependencies helper. | `node services/App-Shell/app-shell-guards/check-cross-app-dependencies.mjs` |
| `quality:shell-css` | `safe` | Runs the check css ownership helper. | `node services/App-Shell/app-shell-guards/check-css-ownership.mjs` |
| `quality:shell-manifest` | `safe` | Runs the check subapp manifest helper. | `node services/App-Shell/app-shell-guards/check-subapp-manifest.mjs` |
| `quality:shell-routes` | `safe` | Runs the check route generation helper. | `node services/App-Shell/app-shell-guards/check-route-generation.mjs` |

### Audit

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `audit:design-tokens` | `safe` | Runs `audit:design-tokens` in `apps/app-shell-app/model-inventory`. | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens` |
| `audit:design-tokens:experience` | `safe` | Runs `audit:design-tokens:experience` in `apps/app-shell-app/model-inventory`. | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens:experience` |

### Run

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `run:app:doctor` | `safe` | Runs the check local runtime helper. | `bun apps/app-shell-app/platform-ops/scripts/dev/check-local-runtime.mjs` |

### Email

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `email:send-test` | `networked` | Sends email through configured provider credentials. | `bun scripts/dev/send-test-email.mjs` |
| `email:send-warmup` | `networked` | Sends email through configured provider credentials. | `bun scripts/dev/send-warmup-email.mjs` |

### Agent

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `agent:hardening` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/agent-hardening-check.cjs` |

### Lint

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `lint` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun --no-install scripts/dev/run-turbo-task.mjs lint --continue=always` |

### Check

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check:large-files` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-large-files.mjs --tracked` |
| `check:no-foreign-artifacts` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-no-foreign-artifacts.mjs --tracked` |
| `check:projects-launch-readiness` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/check-projects-launch-readiness.mjs` |
| `check:repo-structure` | `safe` | Validates high-level repo structure and required repository manifest files. | `node apps/app-shell-app/platform-ops/scripts/quality/check-repo-structure.mjs` |

### Other

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `bill-boy` | `safe` | Runs the index helper. | `node services/finance/bill-boy/src/index.js` |
| `changed` | `safe` | Alias for `test:changed`. | `bun scripts/testing/test-changed.mjs` |
| `preinstall` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `node scripts/dev/guard-root-install.mjs` |
| `qa` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/run-qa.mjs` |
| `server` | `safe` | Runs the local `build` package script. Then runs the local `start` package script. | `bun run build && bun run start` |
| `spreadsheet_2_Logic` | `safe` | Runs the index helper. | `node services/finance/spreadsheet_2_Logic/src/index.js` |
| `backup:scheduled` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/scheduled-main-postgres-backup.mjs` |
| `backup:scheduled:plan` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/scheduled-main-postgres-backup.mjs --plan` |
| `backup:scheduled:verify` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/scheduled-main-postgres-backup.mjs --verify-latest` |
| `backup:verify` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/verify-main-postgres-backup.mjs` |
| `bill-boy:bill` | `safe` | Runs the index helper. | `node services/finance/bill-boy/src/index.js bill` |
| `bill-boy:preview` | `safe` | Runs the index helper. | `node services/finance/bill-boy/src/index.js preview` |
| `campaign:page-view` | `safe` | Runs the page view helper. | `bun services/crm/data-pipeline/scripts/page-view/campaign/page-view.mjs` |
| `cf:audit` | `safe` | Runs the cf audit.sh helper. | `bash launch/cloudflare/scripts/cf-audit.sh` |
| `changed:build` | `safe` | Test planner and Playwright configuration. | `bun scripts/testing/test-changed.mjs --tasks lint,check-types,build` |
| `changed:test` | `safe` | Test planner and Playwright configuration. | `bun scripts/testing/test-changed.mjs --tasks test` |
| `checklists:claude` | `destructive` | Runs the claude checklist coordinator helper. | `node services/App-Shell/repo-markdown-ingestor/scripts/claude-checklist-coordinator.js --write --spawn-terminals --max-terminals 5` |
| `checklists:claude:plan` | `destructive` | Runs the claude checklist coordinator helper. | `node services/App-Shell/repo-markdown-ingestor/scripts/claude-checklist-coordinator.js --write --max-terminals 5` |
| `checklists:codex` | `destructive` | Runs the checklist codex helper. | `node services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --write --spawn-terminals` |
| `checklists:codex:plan` | `destructive` | Runs the checklist codex helper. | `node services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --write` |
| `checklists:codex:usage` | `destructive` | Runs the codex usage snapshot helper. | `node services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-snapshot.js --write` |
| `checklists:daily` | `safe` | Builds a daily execution plan from the checklist next-day bucket. | `node services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js` |
| `checklists:daily:spawn` | `destructive` | Writes the daily checklist execution plan and spawns worker terminals. | `node services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js --write --spawn-terminals` |
| `checklists:daily:write` | `destructive` | Writes the daily checklist execution plan. | `node services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js --write` |
| `checklists:delegate` | `safe` | Builds checklist work delegation from the Checklist RYG index. | `node services/App-Shell/repo-markdown-ingestor/scripts/plan-markdown-work.js` |
| `checklists:delegate:write` | `destructive` | Writes checklist work delegation reports from the Checklist RYG index. | `node services/App-Shell/repo-markdown-ingestor/scripts/plan-markdown-work.js --write` |
| `checklists:forecast:tasks` | `safe` | Ranks checklist tasks extracted from the Checklist RYG index. | `node services/App-Shell/repo-markdown-ingestor/scripts/forecast-tasks.js` |
| `checklists:forecast:work` | `safe` | Selects the top worthwhile checklist task and prepares a one-task work forecast. | `node services/App-Shell/repo-markdown-ingestor/scripts/forecast-work.js` |
| `checklists:forecast:work:spawn` | `destructive` | Selects the top worthwhile checklist task and spawns one worker terminal. | `node services/App-Shell/repo-markdown-ingestor/scripts/forecast-work.js --write --spawn-terminal` |
| `checklists:refresh` | `safe` | Refreshes the Checklist RYG index. | `node services/project-management/checklist-refresh/src/index.js` |
| `checklists:refresh:dry-run` | `safe`, `dry-run` | Prints the Checklist RYG index without writing it. | `node services/project-management/checklist-refresh/src/index.js --dry-run` |
| `checklists:verify` | `safe` | Runs static verification for a single checklist. | `node services/project-management/checklist-refresh/src/verify.js` |
| `clean:build-node-modules` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/clean-build-node-modules.mjs` |
| `code:pipeline` | `safe` | Runs the index helper. | `node services/project-management/code-pipeline/src/index.js` |
| `code:pipeline:spend` | `safe` | Runs the index helper. | `node services/project-management/code-pipeline/src/index.js spend` |
| `code:pipeline:usage` | `safe` | Runs the print token usage helper. | `node services/project-management/code-pipeline/scripts/print-token-usage.js` |
| `cold:backup` | `destructive`, `networked` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/backup-cold-data.mjs` |
| `cold:down` | `destructive`, `networked` | Stops Docker Compose services. | `docker compose stop cold-postgres` |
| `cold:up` | `destructive`, `networked` | Starts Docker Compose services. | `docker compose up -d cold-postgres` |
| `company:page-view` | `safe` | Runs the page view helper. | `bun services/crm/data-pipeline/scripts/page-view/company/page-view.mjs` |
| `contact:page-view` | `safe` | Runs the page view helper. | `bun services/crm/data-pipeline/scripts/page-view/contact/page-view.mjs` |
| `crm:e2e:stack` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/run-crm-e2e-stack.mjs` |
| `crm:listener` | `safe` | Runs the index helper. | `node services/crm/job-post-listener/src/index.js` |
| `deploy:cloudflare` | `safe` | Runs the cloudflare frontend.sh helper. | `bash apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-frontend.sh` |
| `deploy:edge-router` | `safe` | Runs `deploy` in `launch/cloudflare/workers/edge-router`. | `bun run --cwd launch/cloudflare/workers/edge-router deploy` |
| `deploy:linode` | `safe`, `networked` | Runs the deploy linode.sh helper. | `bash apps/app-shell-app/platform-ops/scripts/deploy/deploy-linode.sh` |
| `design-system:intake` | `safe` | Runs the check design system intake helper. | `node design_system/scripts/check-design-system-intake.mjs` |
| `design:breakpoint-verify` | `safe` | Runs the index helper. | `node services/creative/design-pipeline/src/index.js breakpoint-verify` |
| `design:class-agent` | `safe` | Runs the index helper. | `node services/creative/design-pipeline/src/index.js class-agent` |
| `design:pipeline` | `safe` | Runs the index helper. | `node services/creative/design-pipeline/src/index.js` |
| `design:sandbox-micro-agent` | `safe` | Runs the index helper. | `node services/creative/design-pipeline/src/index.js sandbox-micro-agent` |
| `docker:crm:backfill` | `destructive`, `networked` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/backfill-docker-crm-data.mjs` |
| `docker:crm:backfill:solar-installers` | `destructive`, `networked` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/backfill-solar-installer-companies.mjs` |
| `docker:dev` | `destructive`, `networked` | Runs `docker:dev` in `apps/app-shell-app/src/app`. | `bun run --cwd apps/app-shell-app/src/app docker:dev` |
| `docker:down` | `destructive`, `networked` | Runs `docker:down` in `apps/app-shell-app/src/app`. | `bun run --cwd apps/app-shell-app/src/app docker:down` |
| `docker:projects` | `destructive`, `networked` | Starts Docker Compose services. | `docker compose -f launch/compose.yaml --profile platform --profile backend --profile subapps up --build project-management` |
| `e2e:offline:serve` | `safe` | Builds and starts the offline e2e frontend targets. | `bun run build:e2e:offline && bun run start:e2e:offline` |
| `env:check` | `safe` | Validates root and workspace environment example files against repository expectations. | `bun scripts/environment/check-env-contract.mjs` |
| `env:doctor` | `safe` | Checks a local env profile and prints redacted file, required-name, and Docker value presence. | `bun scripts/environment/env-doctor.mjs` |
| `env:generate` | `destructive` | Regenerates root and workspace environment contract files. | `bun scripts/environment/generate-env-contracts.mjs --write` |
| `env:generate:check` | `safe` | Checks generated environment contract files are current. | `bun scripts/environment/generate-env-contracts.mjs --check` |
| `env:probe` | `safe` | Checks redacted environment variable presence for a tier and runtime target. | `bun scripts/environment/probe-env-presence.mjs` |
| `env:run` | `safe` | Runs a command with ignored tier and target environment files loaded. | `bun scripts/environment/run-with-env.mjs` |
| `events:down` | `destructive`, `networked` | Stops Docker Compose services. | `docker compose stop redpanda` |
| `events:up` | `destructive`, `networked` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/start-redpanda.mjs` |
| `finance:ingest:scheduled` | `safe` | Runs the scheduled ingestion helper. | `bun services/finance/personal-db/scripts/finance/scheduled-ingestion.ts` |
| `format:check` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-biome-format-changed.mjs` |
| `front:man` | `safe` | Runs the index helper. | `node services/finance/front-man/src/index.js` |
| `front:man:optimize` | `safe` | Runs the index helper. | `node services/finance/front-man/src/index.js optimize` |
| `front:man:report` | `safe` | Runs the index helper. | `node services/finance/front-man/src/index.js report` |
| `hooks:install` | `safe` | Runs the hooks install workflow for root. | `git config core.hooksPath .githooks` |
| `hot:down` | `destructive`, `networked` | Stops Docker Compose services. | `docker compose stop hot-redis` |
| `hot:up` | `destructive`, `networked` | Starts Docker Compose services. | `docker compose up -d hot-redis` |
| `import:packs` | `destructive`, `dry-run` | Runs the run import packs helper. | `bun apps/app-shell-app/platform-ops/scripts/import/run-import-packs.mjs` |
| `install:app-shell` | `safe` | Runs the install app shell workflow for root. | `WA_AAS_INSTALL_TARGET=app-shell BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --cwd apps/app-shell-app/src/app` |
| `job-posts:listen` | `safe` | Runs the index helper. | `node services/crm/job-post-listener/src/index.js` |
| `language:page-view` | `safe` | Runs the page view helper. | `bun services/crm/data-pipeline/scripts/page-view/language/page-view.mjs` |
| `launch:linode:vm` | `safe`, `networked` | Runs the launch linode vm.sh helper. | `bash apps/app-shell-app/platform-ops/scripts/deploy/launch-linode-vm.sh` |
| `launcher:build:win` | `safe` | Runs `build:win` in `server-launcher/src/app`. | `bun run --cwd server-launcher/src/app build:win` |
| `launcher:dev` | `safe` | Runs `dev` in `server-launcher/src/app`. | `bun run --cwd server-launcher/src/app dev` |
| `launcher:logs:summary` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/summarize-server-launcher-log.mjs` |
| `launcher:smoke` | `safe` | Runs `test` in `server-launcher/src/app`. Then local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. Then local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun run --cwd server-launcher/src/app test && bun test scripts/dev/launcher-delivery-checks.test.ts scripts/dev/summarize-server-launcher-log.test.ts scripts/dev/smoke-server-launcher-package.test.ts && bun scripts/dev/smoke-server-launcher-package.mjs` |
| `launcher:smoke:win` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/smoke-server-launcher-package.mjs --expect-artifacts` |
| `location:page-view` | `safe` | Runs the page view helper. | `bun services/crm/data-pipeline/scripts/page-view/location/page-view.mjs` |
| `media:management` | `safe` | Runs the index helper. | `node services/creative/media-management/src/index.js` |
| `memory:refresh` | `safe` | Runs the index helper. | `node services/project-management/memory-refresh/src/index.js` |
| `memory:refresh:dry-run` | `safe`, `dry-run` | Runs the index helper. | `node services/project-management/memory-refresh/src/index.js --dry-run` |
| `migration:import-packs` | `destructive`, `dry-run` | Alias for `import:packs`. | `bun apps/app-shell-app/platform-ops/scripts/import/run-import-packs.mjs` |
| `migration:schema-packs` | `destructive`, `dry-run` | Alias for `db:schema:generate`. | `bun apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` |
| `mobile:android` | `safe` | Runs `android` in `apps/app-shell-app/mobile-app/src/app`. | `bun run --cwd apps/app-shell-app/mobile-app/src/app android` |
| `mobile:ios` | `safe` | Runs `ios` in `apps/app-shell-app/mobile-app/src/app`. | `bun run --cwd apps/app-shell-app/mobile-app/src/app ios` |
| `mobile:web` | `safe` | Runs `web` in `apps/app-shell-app/mobile-app/src/app`. | `bun run --cwd apps/app-shell-app/mobile-app/src/app web` |
| `offer:page-view` | `safe` | Runs the page view helper. | `bun services/crm/data-pipeline/scripts/page-view/offer/page-view.mjs` |
| `pins:linode` | `safe`, `networked` | Runs the fetch linode pins.sh helper. | `bash apps/app-shell-app/platform-ops/scripts/deploy/fetch-linode-pins.sh` |
| `preflight:linode` | `safe`, `networked` | Runs the linode preflight.sh helper. | `bash apps/app-shell-app/platform-ops/scripts/deploy/linode-preflight.sh` |
| `property:page-view` | `safe` | Runs the page view helper. | `bun services/crm/data-pipeline/scripts/page-view/property/page-view.mjs` |
| `push:linode:updates` | `safe`, `networked` | Runs the push linode updates.sh helper. | `bash apps/app-shell-app/platform-ops/scripts/deploy/push-linode-updates.sh` |
| `qa:app` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/run-app-qa.mjs` |
| `qa:fast` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `bun scripts/quality/run-qa-fast.mjs` |
| `qa:frontend` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/qa-frontend-stack.mjs` |
| `qa:frontend:full` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/qa-frontend-stack.mjs --with-backend` |
| `qa:live` | `safe` | Runs the local `qa` package script. | `bun run qa --skip-build --live` |
| `report:cycler` | `safe` | Runs the index helper. | `node services/project-management/report-cycler/src/index.js` |
| `sales:pipeline` | `safe` | Runs the index helper. | `node services/crm/sales-pipeline/src/index.js` |
| `security:identity-surface` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. Then runs the index.test helper. | `node scripts/quality/check-identity-surface.mjs && bun test services/App-Shell/identity/src/index.test.ts` |
| `security:permission-catalog` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-permission-catalog.mjs` |
| `security:rls` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-rls-policy-coverage.mjs` |
| `security:role-bundles` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-role-bundle-permissions.mjs` |
| `security:sbom` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/generate-release-sbom.mjs` |
| `security:secrets` | `safe` | Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags. | `node scripts/quality/check-secret-hygiene.mjs` |
| `shell:build` | `safe` | Runs `build` in `apps/app-shell-app/src/app`. | `bun run --cwd apps/app-shell-app/src/app build` |
| `shell:build:ci` | `safe` | Runs `build:ci` in `apps/app-shell-app/src/app`. | `bun run --cwd apps/app-shell-app/src/app build:ci` |
| `shell:check-types` | `safe` | Runs `check-types` in `apps/app-shell-app/src/app`. | `bun run --cwd apps/app-shell-app/src/app check-types` |
| `shell:dev` | `safe` | Runs `dev` in `apps/app-shell-app/src/app`. | `bun run --cwd apps/app-shell-app/src/app dev` |
| `shell:healthcheck` | `safe` | Runs `healthcheck` in `apps/app-shell-app/src/app`. | `bun run --cwd apps/app-shell-app/src/app healthcheck` |
| `shell:logs` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/tail-shell-stack-logs.mjs` |
| `shell:start` | `safe` | Runs `start` in `apps/app-shell-app/src/app`. | `bun run --cwd apps/app-shell-app/src/app start` |
| `shell:start:ci` | `safe` | Runs `start:ci` in `apps/app-shell-app/src/app`. | `bun run --cwd apps/app-shell-app/src/app start:ci` |
| `smoke:restart-p0` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/restart-p0-smoke.mjs` |
| `smoke:restart-p0:plan` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun scripts/dev/restart-p0-smoke.mjs --plan` |
| `source:page-view` | `safe` | Runs the page view helper. | `bun services/crm/data-pipeline/scripts/page-view/source/page-view.mjs` |
| `token:manager` | `safe` | Runs the index helper. | `node services/finance/token-manager/src/index.js` |
| `token:manager:approve` | `safe` | Runs the index helper. | `node services/finance/token-manager/src/index.js approve` |
| `token:manager:bill` | `safe` | Runs the index helper. | `node services/finance/token-manager/src/index.js bill` |
| `tunnel:cloudflare` | `safe` | Runs the cloudflare tunnel.sh helper. | `bash apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-tunnel.sh` |
| `tunnel:logs` | `safe`, `networked` | Follows Docker Compose service logs. | `docker compose -f launch/compose.yaml --profile platform --profile backend --profile shell --profile edge logs --tail=120 -f cloudflared cloudflared-2` |
| `tunnel:ps` | `safe`, `networked` | Runs a Docker Compose command. | `docker compose -f launch/compose.yaml --profile platform --profile backend --profile shell --profile edge ps cloudflared cloudflared-2` |
| `tunnel:up` | `safe`, `networked` | Starts Docker Compose services. | `docker compose -f launch/compose.yaml --profile platform --profile backend --profile shell --profile edge up -d cloudflared cloudflared-2` |

## App Package Scripts

### `apps/app-shell-app/content/audiences`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/campaigns`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/chat`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `test` | `safe` | Runs package tests. | `bun test src` |

### `apps/app-shell-app/content/creative-assets`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/decks`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/documents`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/email-templates`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `lint` | `safe` | Runs Biome lint. | `biome lint .` |
| `email:dev` | `networked` | Starts the email template development server. | `email dev` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --write .` |
| `render:cli` | `safe` | Runs the cli helper. | `bun run src/cli.ts` |

### `apps/app-shell-app/content/finance`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/integrations`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `generate:credential-matrix` | `safe` | Runs the generate credential matrix helper. | `node scripts/generate-credential-matrix.mjs` |

### `apps/app-shell-app/content/landers`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/lead-magnets`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/notifications`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/offers`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/outbound`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/paid-traffic`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/posts`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/projects`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/research`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/schema-core`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/site-templates`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `test` | `safe` | Runs package tests. | `bun test src` |

### `apps/app-shell-app/content/templates`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/content/tracking`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-platform-event-catalog` | `safe` | Runs the generate platform event catalog helper. | `node ./scripts/generate-platform-event-catalog.mjs --check` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `generate-platform-event-catalog` | `safe` | Runs the generate platform event catalog helper. | `node ./scripts/generate-platform-event-catalog.mjs` |

### `apps/app-shell-app/content/workflows`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/mobile-app/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `android` | `safe` | Starts the Android mobile app workflow. | `node_modules/.bin/expo start --android` |
| `build` | `safe` | Builds package artifacts. | `node_modules/.bin/expo export --platform all --output-dir dist` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `node_modules/.bin/tsc --noEmit` |
| `dev` | `safe` | Starts the package development server or process. | `node_modules/.bin/expo start` |
| `ios` | `safe` | Starts the iOS mobile app workflow. | `node_modules/.bin/expo start --ios` |
| `web` | `safe` | Starts the web mobile app workflow. | `node_modules/.bin/expo start --web` |

### `apps/app-shell-app/model-inventory`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `test` | `safe` | Runs package tests. | `bun test src/*.test.mjs` |
| `audit:all` | `safe` | Runs `./apps/app-shell-app/model-inventory/src/audit-all.ts` in `../../..`. | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-all.ts` |
| `audit:data-sources` | `safe` | Runs `./apps/app-shell-app/model-inventory/src/audit-app-data-inventory.ts` in `../../..`. | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-app-data-inventory.ts -- --all-apps` |
| `audit:design-tokens` | `safe` | Runs `./apps/app-shell-app/model-inventory/src/audit-design-tokenization.ts` in `../../..`. | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-design-tokenization.ts` |
| `audit:design-tokens:experience` | `safe` | Runs `./apps/app-shell-app/model-inventory/src/audit-design-tokenization-by-experience.ts` in `../../..`. | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-design-tokenization-by-experience.ts` |
| `audit:entities` | `safe` | Runs `./apps/app-shell-app/model-inventory/src/audit-cross-app-entities.ts` in `../../..`. | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-cross-app-entities.ts -- --all-apps` |
| `audit:imports` | `safe` | Runs `./apps/app-shell-app/model-inventory/src/audit-js-imports.ts` in `../../..`. | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-js-imports.ts` |
| `audit:priorities` | `safe` | Runs `./apps/app-shell-app/model-inventory/src/audit-app-improvement-priorities.ts` in `../../..`. | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-app-improvement-priorities.ts` |
| `audit:route-data` | `safe` | Runs `./apps/app-shell-app/model-inventory/src/audit-route-data-coverage.ts` in `../../..`. | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-route-data-coverage.ts -- --all-apps` |
| `audit:ui-components` | `safe` | Runs `./apps/app-shell-app/model-inventory/src/audit-ui-components.ts` in `../../..`. | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-ui-components.ts -- --all-apps` |
| `inventory:mocks` | `safe` | Runs `./apps/app-shell-app/model-inventory/src/inventory-potential-mocks.ts` in `../../..`. | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/inventory-potential-mocks.ts -- --all-apps` |
| `inventory:models` | `safe` | Runs `./apps/app-shell-app/model-inventory/src/model-extractor/index.ts` in `../../..`. | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/model-extractor/index.ts -- --all-apps` |

### `apps/app-shell-app/platform/app-shell`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/platform/app-shell-sdk`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `test` | `safe` | Runs package tests. | `bun test src` |

### `apps/app-shell-app/platform/contracts`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.cjs` |

### `apps/app-shell-app/platform/control-plane-services`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `test` | `safe` | Runs package tests. | `bun test src` |

### `apps/app-shell-app/platform/public-ui`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `test` | `safe` | Runs package tests. | `bun test src` |

### `apps/app-shell-app/platform/realtime`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |

### `apps/app-shell-app/platform/static-server`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `lint` | `safe` | Runs Biome lint. | `biome lint .` |
| `serve` | `safe` | Runs the server helper. | `bun run src/server.ts` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --write .` |

### `apps/app-shell-app/platform/ui`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `test` | `safe` | Runs the package contract.test helper. | `bun test package-contract.test.ts` |

### `apps/app-shell-app/platform/workspace-ui`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `build:types` | `safe` | Runs TypeScript without emitting output. | `tsc -p tsconfig.json --declaration --emitDeclarationOnly --noEmit false --rootDir src --outDir dist` |

### `apps/app-shell-app/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Runs the run next helper. | `node ../../scripts/run-next.mjs build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit --incremental false` |
| `dev` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-workspace-dev.mjs shell` |
| `healthcheck` | `safe` | Runs the healthcheck helper. | `bun ../../scripts/healthcheck.mjs` |
| `lint` | `safe` | Runs Biome lint. | `biome lint --vcs-enabled=true --vcs-use-ignore-file=true --vcs-root=../../../.. .` |
| `start` | `safe` | Runs the run next helper. | `node ../../scripts/run-next.mjs start` |
| `test` | `safe` | Runs package tests. | `bun test` |
| `build:ci` | `safe` | Runs the run next helper. | `node ../../scripts/run-next.mjs build:ci` |
| `clean:next-locks` | `safe` | Runs the clear stale next locks helper. | `node ../../scripts/clear-stale-next-locks.mjs` |
| `db:generate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit generate` |
| `db:migrate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit migrate` |
| `db:push` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit push` |
| `db:studio` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit studio` |
| `dev:raw` | `safe` | Runs the dev helper. | `node ./dev.mjs` |
| `docker:dev` | `destructive`, `networked` | Starts Docker Compose services. | `docker compose -f ../../../../compose.yaml --profile platform --profile backend --profile shell up --build app-shell` |
| `docker:down` | `destructive`, `networked` | Stops and removes Docker Compose services. | `docker compose -f ../../../../compose.yaml down` |
| `env:dev` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `node ../../../../scripts/dev/ports.mjs shell-env dev` |
| `env:prod` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `node ../../../../scripts/dev/ports.mjs shell-env prod` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --vcs-enabled=true --vcs-use-ignore-file=true --vcs-root=../../../.. --write .` |
| `start:ci` | `safe` | Runs the run next helper. | `node ../../scripts/run-next.mjs start:ci` |

### `apps/app-shell-app/src/app/components/controller/docs/standalone`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `next build --webpack` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Starts the package development server or process. | `next dev --webpack` |
| `start` | `safe` | Starts the built package output or runtime service. | `next start` |

### `apps/chat-app/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Runs the run next subapp helper. | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Runs the run workspace dev helper. | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-workspace-dev.mjs chat` |
| `lint` | `safe` | Runs Biome lint. | `biome lint .` |
| `start` | `safe` | Runs the run next subapp helper. | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat start` |
| `test` | `safe` | Runs package tests. | `bun test .` |
| `build:ci` | `safe` | Runs the run next subapp helper. | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat build:ci` |
| `db:generate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit generate` |
| `db:migrate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit migrate` |
| `db:push` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit push` |
| `db:studio` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit studio` |
| `dev:raw` | `safe` | Runs the run next subapp helper. | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat dev` |
| `import:airtable-chat` | `destructive`, `dry-run` | Runs the import airtable chat data helper. | `node ../../scripts/import-airtable-chat-data.mjs` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --write .` |
| `schema:postgres` | `destructive` | Runs the generate postgres schema pack helper. | `node ../../scripts/generate-postgres-schema-pack.mjs` |
| `start:ci` | `safe` | Runs the run next subapp helper. | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat start:ci` |

### `apps/creative-app/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs creative build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-workspace-dev.mjs creative` |
| `lint` | `safe` | Runs Biome lint. | `biome lint .` |
| `start` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs creative start` |
| `test` | `safe` | Runs package tests. | `bun test .` |
| `build:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs creative build:ci` |
| `db:generate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit generate` |
| `db:migrate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit migrate` |
| `db:push` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit push` |
| `db:studio` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit studio` |
| `dev:raw` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs creative dev` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --write .` |
| `schema:postgres` | `destructive` | Runs the generate postgres schema pack helper. | `node ../../scripts/generate-postgres-schema-pack.mjs` |
| `seed:postgres` | `destructive` | Runs the seed postgres helper. | `bun ../../scripts/seed-postgres.ts` |
| `start:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs creative start:ci` |
| `sync:client-success-sites` | `safe` | Runs the sync client success sites helper. | `bun run ../../scripts/sync-client-success-sites.ts` |

### `apps/creative-app/XX.&4. Creative Manager Plugin - Figma`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `next build --webpack` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Starts the package development server or process. | `next dev --webpack` |
| `start` | `safe` | Starts the built package output or runtime service. | `next start` |

### `apps/creative-app/XX.&5. Creative Management - Plugin - Video`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `next build --webpack` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Starts the package development server or process. | `next dev --webpack` |
| `start` | `safe` | Starts the built package output or runtime service. | `next start` |

### `apps/crm-app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../scripts/dev/run-next-subapp.mjs crm build` |
| `check-types` | `safe` | Runs `check-types` in `src/app`. | `bun run --cwd src/app check-types` |
| `dev` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../scripts/dev/run-workspace-dev.mjs crm` |
| `lint` | `safe` | Runs `lint` in `src/app`. | `bun run --cwd src/app lint` |
| `start` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../scripts/dev/run-next-subapp.mjs crm start` |
| `test` | `safe` | Runs `test` in `src/app`. | `bun run --cwd src/app test` |
| `build:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../scripts/dev/run-next-subapp.mjs crm build:ci` |
| `crm:class-audit` | `safe` | Runs the check crm classes helper. | `node ./scripts/check-crm-classes.mjs` |
| `crm:tooltip-audit` | `safe` | Runs the check crm tooltips helper. | `node ./scripts/check-crm-tooltips.mjs` |
| `crm:tooltip-refactor` | `safe` | Runs the refactor crm tooltips helper. | `node ./scripts/refactor-crm-tooltips.mjs` |
| `db:generate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit generate` |
| `db:migrate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit migrate` |
| `db:push` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit push` |
| `db:studio` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit studio` |
| `dev:raw` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../scripts/dev/run-next-subapp.mjs crm dev` |
| `lint:fix` | `destructive` | Runs `lint:fix` in `src/app`. | `bun run --cwd src/app lint:fix` |
| `quality:production` | `safe` | Runs `quality:production` in `src/app`. | `bun run --cwd src/app quality:production` |
| `schema:postgres` | `destructive` | Runs the generate postgres schema pack helper. | `node ./scripts/generate-postgres-schema-pack.mjs` |
| `start:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../scripts/dev/run-next-subapp.mjs crm start:ci` |
| `test:production` | `safe` | Runs `test:production` in `src/app`. | `bun run --cwd src/app test:production` |
| `test:readiness` | `safe` | Runs `test:readiness` in `src/app`. | `bun run --cwd src/app test:readiness` |

### `apps/crm-app/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs crm build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-workspace-dev.mjs crm` |
| `lint` | `safe` | Runs Biome lint. | `biome lint .` |
| `start` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs crm start` |
| `test` | `safe` | Runs the local `test:production` package script. | `bun run test:production` |
| `build:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs crm build:ci` |
| `crm:class-audit` | `safe` | Runs the check crm classes helper. | `node ../../scripts/check-crm-classes.mjs` |
| `crm:tooltip-audit` | `safe` | Runs the check crm tooltips helper. | `node ../../scripts/check-crm-tooltips.mjs` |
| `crm:tooltip-refactor` | `safe` | Runs the refactor crm tooltips helper. | `node ../../scripts/refactor-crm-tooltips.mjs` |
| `db:generate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit generate` |
| `db:migrate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit migrate` |
| `db:push` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit push` |
| `db:studio` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit studio` |
| `dev:raw` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs crm dev` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --write .` |
| `quality:production` | `safe` | Runs the local `test:production` package script. Then runs the local `build:ci` package script. | `bun run test:production && bun run build:ci` |
| `schema:postgres` | `destructive` | Runs the generate postgres schema pack helper. | `node ../../scripts/generate-postgres-schema-pack.mjs` |
| `start:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs crm start:ci` |
| `test:production` | `safe` | Runs the local `lint` package script. Then runs the local `check-types` package script. Then runs the local `test:readiness` package script. | `bun run lint && bun run check-types && bun run test:readiness` |
| `test:readiness` | `safe` | Runs the crm alpha readiness.test helper. | `bun test crm-alpha-readiness.test.ts crm-production-scope.test.ts crm-rollout.test.ts crm-backend-parity.test.ts crm-data-ownership.test.ts crm-production-real-data.test.ts crm-token-usage.test.ts crm-ux-hardening.test.ts crm-production-readiness.test.ts crm-operational-observability.test.ts crm-entity-registry.test.ts crm-route-manifest.test.ts features/crm-core/api.test.ts features/crm-core/dev-auth.test.ts features/crm-core/workspace-writes-api.test.ts features/people/hooks/useCrmEnrichmentMutations.test.ts features/ops/pages/integrations-page-logic.test.ts` |

### `apps/customer-success-app/Active/bookwithbenji`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4321` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview` |

### `apps/customer-success-app/Active/leadcarvan`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4321` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview` |

### `apps/customer-success-app/Active/oneandonlybenji`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4321` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview` |

### `apps/customer-success-app/Active/wa-aas`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Runs the run next subapp helper. | `bun ../../scripts/dev/run-next-subapp.mjs front-end build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Runs the run workspace dev helper. | `bun ../../scripts/dev/run-workspace-dev.mjs front-end` |
| `start` | `safe` | Runs the run next subapp helper. | `bun ../../scripts/dev/run-next-subapp.mjs front-end start` |
| `test` | `safe` | Runs package tests. | `bun test src` |
| `build:ci` | `safe` | Runs the run next subapp helper. | `bun ../../scripts/dev/run-next-subapp.mjs front-end build:ci` |
| `dev:raw` | `safe` | Runs the run next subapp helper. | `bun ../../scripts/dev/run-next-subapp.mjs front-end dev` |
| `start:ci` | `safe` | Runs the run next subapp helper. | `bun ../../scripts/dev/run-next-subapp.mjs front-end start:ci` |

### `apps/customer-success-app/Active/wa-aas/src`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 3000` |
| `start` | `safe` | Starts the built package output or runtime service. | `HOST=localhost PORT=3000 node ./dist/server/entry.mjs` |
| `test` | `safe` | Runs package tests. | `bun test src` |
| `dev:raw` | `safe` | Runs a local development workflow. | `astro dev --host localhost --port 3000` |

### `apps/customer-success-app/Active/wa-aas/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Runs the run next subapp helper. | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Runs the run workspace dev helper. | `bun ../../../../scripts/dev/run-workspace-dev.mjs front-end` |
| `lint` | `safe` | Runs Biome lint. | `biome lint .` |
| `start` | `safe` | Runs the run next subapp helper. | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end start` |
| `test` | `safe` | Runs package tests. | `bun test --path-ignore-patterns '**/node_modules/**' --path-ignore-patterns '**/_next-build-node_modules-*' .` |
| `build:ci` | `safe` | Runs the run next subapp helper. | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end build:ci` |
| `dev:raw` | `safe` | Runs the run next subapp helper. | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end dev` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --write .` |
| `start:ci` | `safe` | Runs the run next subapp helper. | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end start:ci` |

### `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4342` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview --host localhost --port 4342` |

### `apps/customer-success-app/Active/wa-aas/templates/Template - Cabinet Maker`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4337` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview --host localhost --port 4337` |

### `apps/customer-success-app/Active/wa-aas/templates/Template - Digital Product`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4340` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview --host localhost --port 4340` |

### `apps/customer-success-app/Active/wa-aas/templates/Template - Electrician`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4335` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview --host localhost --port 4335` |

### `apps/customer-success-app/Active/wa-aas/templates/Template - HVAC`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4333` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview --host localhost --port 4333` |

### `apps/customer-success-app/Active/wa-aas/templates/Template - Landscaping`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4336` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview --host localhost --port 4336` |

### `apps/customer-success-app/Active/wa-aas/templates/Template - M&A`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4339` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview --host localhost --port 4339` |

### `apps/customer-success-app/Active/wa-aas/templates/Template - Plumbing`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4334` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview --host localhost --port 4334` |

### `apps/customer-success-app/Active/wa-aas/templates/Template - Real Estate`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4338` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview --host localhost --port 4338` |

### `apps/customer-success-app/Active/wa-aas/templates/Template - Roofing`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4332` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview --host localhost --port 4332` |

### `apps/customer-success-app/Active/wa-aas/templates/Template - Solar`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4331` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview --host localhost --port 4331` |

### `apps/customer-success-app/Active/wa-aas/templates/Template - Suppliment`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4341` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview --host localhost --port 4341` |

### `apps/customer-success-app/Active/yourhvacinfo`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4322` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview` |

### `apps/customer-success-app/Active/yoursolarinfo`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `astro build` |
| `check-types` | `safe` | Runs TypeScript checks without emitting output. | `astro check` |
| `dev` | `safe` | Starts the package development server or process. | `astro dev --host localhost --port 4321` |
| `preview` | `safe` | Serves or previews the built package locally. | `astro preview` |

### `apps/customer-success-app/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs success build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-workspace-dev.mjs success` |
| `lint` | `safe` | Runs Biome lint. | `biome lint .` |
| `start` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs success start` |
| `test` | `safe` | Runs package tests. | `bun test .` |
| `build:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs success build:ci` |
| `db:generate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit generate` |
| `db:migrate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit migrate` |
| `db:push` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit push` |
| `db:studio` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit studio` |
| `dev:raw` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs success dev` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --write .` |
| `start:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs success start:ci` |

### `apps/finance-app/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs finance build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-workspace-dev.mjs finance` |
| `lint` | `safe` | Runs Biome lint. | `biome lint .` |
| `start` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs finance start` |
| `test` | `safe` | Runs package tests. | `bun test .` |
| `build:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs finance build:ci` |
| `db:generate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit generate` |
| `db:migrate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit migrate` |
| `db:push` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit push` |
| `db:studio` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit studio` |
| `dev:raw` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs finance dev` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --write .` |
| `schema:airtable-raw:apply` | `destructive` | Runs the apply airtable raw schema pack helper. | `bun ../../scripts/apply-airtable-raw-schema-pack.mjs` |
| `schema:airtable-raw:postgres` | `destructive` | Runs the generate airtable raw postgres pack helper. | `node ../../scripts/generate-airtable-raw-postgres-pack.mjs` |
| `schema:postgres` | `destructive` | Runs the generate postgres schema pack helper. | `node ../../scripts/generate-postgres-schema-pack.mjs` |
| `start:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs finance start:ci` |

### `apps/game-app/game/Game - Auction`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/game-app/game/Game - game`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/game-app/game/Game - Loadout`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/game-app/game/Game - Map_ Inventory_ Guild`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/game-app/game/Game - Vehicle`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/game-app/game/Genshin Impact TCG (Community)`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/game-app/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs game build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-workspace-dev.mjs game` |
| `lint` | `safe` | Runs Biome lint. | `biome lint .` |
| `start` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs game start` |
| `test` | `safe` | Runs package tests. | `bun test .` |
| `build:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs game build:ci` |
| `dev:raw` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs game dev` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --write .` |
| `start:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs game start:ci` |

### `apps/legal-app/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs legal build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-workspace-dev.mjs legal` |
| `lint` | `safe` | Runs Biome lint. | `biome lint .` |
| `start` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs legal start` |
| `test` | `safe` | Runs package tests. | `bun test .` |
| `build:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs legal build:ci` |
| `db:generate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit generate` |
| `db:migrate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit migrate` |
| `db:push` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit push` |
| `db:studio` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit studio` |
| `dev:raw` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs legal dev` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --write .` |
| `start:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs legal start:ci` |

### `apps/product-app/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs product build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-workspace-dev.mjs product` |
| `diagnostics` | `safe` | Runs the run product diagnostics helper. | `bun ../../scripts/run-product-diagnostics.mjs` |
| `lint` | `safe` | Runs Biome lint. | `biome lint .` |
| `start` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs product start` |
| `test` | `safe` | Runs package tests. | `bun test .` |
| `build:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs product build:ci` |
| `db:generate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit generate` |
| `db:migrate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit migrate` |
| `db:push` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit push` |
| `db:studio` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit studio` |
| `dev:raw` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs product dev` |
| `diagnostics:print-cron` | `safe` | Runs the run product diagnostics helper. | `bun ../../scripts/run-product-diagnostics.mjs --print-cron` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --write .` |
| `seed:seasonal-offers` | `safe` | Runs the seed seasonal offers helper. | `bun ../../scripts/seed-seasonal-offers.ts` |
| `start:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs product start:ci` |

### `apps/product-app/templates/Project - Integrated Factoring`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Runs the prerender routes helper. | `vite build && node scripts/prerender-routes.mjs` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |
| `smoke` | `safe` | Runs Playwright tests. | `playwright test tests/integrated-factoring.smoke.spec.ts --config=playwright.config.ts` |
| `check:compliance` | `safe` | Runs the check compliance packet helper. | `node scripts/check-compliance-packet.mjs` |
| `proof:automation` | `safe` | Runs the prove local crm automation helper. | `node scripts/prove-local-crm-automation.mjs` |
| `smoke:static` | `safe` | Runs the check integrated factoring static helper. | `node scripts/check-integrated-factoring-static.mjs` |

### `apps/product-app/templates/Template - Cabinet Maker`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/product-app/templates/Template - Digital Product`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/product-app/templates/Template - Electrician`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/product-app/templates/Template - HVAC`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/product-app/templates/Template - Landscaping`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/product-app/templates/Template - M&A`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/product-app/templates/Template - Plumbing`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/product-app/templates/Template - Real Estate`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/product-app/templates/Template - Roofing`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/product-app/templates/Template - Solar`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/product-app/templates/Template - Suppliment`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `vite build` |
| `dev` | `safe` | Starts the package development server or process. | `vite` |

### `apps/project-management-app/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs projects build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-workspace-dev.mjs projects` |
| `lint` | `safe` | Runs Biome lint. | `cd .. && biome lint --files-ignore-unknown=true app/*.ts app/*.tsx app/data app/hooks app/lib app/logic app/memory app/models app/observability app/project_mangement_components app/realtime app/store 'app/[[...path]]' features` |
| `start` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs projects start` |
| `test` | `safe` | Runs package tests. | `cd .. && bun test --path-ignore-patterns '**/node_modules/**' --path-ignore-patterns '**/_next-build-node_modules-*' --path-ignore-patterns '**/*.spec.ts' app features` |
| `build:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs projects build:ci` |
| `build:scrolls-manifest` | `safe` | Runs the build scrolls manifest helper. | `bun scripts/build-scrolls-manifest.mjs` |
| `db:generate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit generate` |
| `db:migrate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit migrate` |
| `db:push` | `destructive`, `dry-run` | Runs the guarded drizzle push helper. | `node ../../scripts/guarded-drizzle-push.mjs` |
| `db:studio` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit studio` |
| `dev:raw` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs projects dev` |
| `ingest:scrolls-postgres` | `safe` | Runs the ingest scrolls postgres helper. | `bun scripts/ingest-scrolls-postgres.mjs` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `cd .. && biome lint --write --files-ignore-unknown=true app/*.ts app/*.tsx app/data app/hooks app/lib app/logic app/memory app/models app/observability app/project_mangement_components app/realtime app/store 'app/[[...path]]' features` |
| `schema:postgres` | `destructive` | Runs the generate postgres schema pack helper. | `node ../../scripts/generate-postgres-schema-pack.mjs` |
| `start:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs projects start:ci` |

### `server-launcher/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Runs the TypeScript compiler. | `tsc -p tsconfig.json` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Runs the local `build` package script. | `bun run build && electron .` |
| `test` | `safe` | Runs the launcher core.test helper. | `bun test src/main/launcher-core.test.ts src/renderer/renderer.test.js` |
| `build:win` | `safe` | Runs a scoped or specialized build task. | `bun run build && electron-builder --win --config electron-builder.json --publish never && bun run smoke:win -- --expect-artifacts` |
| `smoke:win` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../scripts/dev/smoke-server-launcher-package.mjs` |

### `apps/tech-app/local-codebase-assistant`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `ask` | `safe` | Runs the cli helper. | `bun src/cli.ts ask` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `index` | `safe` | Runs the cli helper. | `bun src/cli.ts index` |
| `search` | `safe` | Runs the cli helper. | `bun src/cli.ts search` |

### `apps/tech-app/src/app`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs tech build` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-workspace-dev.mjs tech` |
| `lint` | `safe` | Runs Biome lint. | `biome lint .` |
| `start` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs tech start` |
| `test` | `safe` | Runs package tests. | `bun test .` |
| `build:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs tech build:ci` |
| `check:style-contract` | `safe` | Runs the check style contract helper. | `bun run ../../scripts/check-style-contract.mjs` |
| `db:generate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit generate` |
| `db:migrate` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit migrate` |
| `db:push` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit push` |
| `db:studio` | `destructive`, `dry-run` | Runs a database or schema maintenance workflow. | `drizzle-kit studio` |
| `desktop:build` | `safe` | Runs the desktop build workflow for tech. | `bun run build && node ../../../../scripts/desktop/prepare-next-standalone.mjs . && electron-builder --config desktop/electron-builder.json --publish never` |
| `desktop:dev` | `safe` | Desktop packaging helpers that prepare Electron/Next standalone outputs. | `node ../../../../scripts/desktop/run-next-electron-dev.mjs apps/tech-app tech 4123 /tech desktop/main.cjs` |
| `dev:raw` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs tech dev` |
| `lint:fix` | `destructive` | Applies Biome lint fixes. | `biome lint --write .` |
| `start:ci` | `safe` | Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts. | `bun ../../../../scripts/dev/run-next-subapp.mjs tech start:ci` |

## Service Scripts

### `services/App-Shell/agent-evals-local`

Local-only evaluation harness outside the root Bun workspace set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `compare` | `safe` | Runs the run comparison helper. | `node ./scripts/run-comparison.mjs` |
| `smoke` | `safe` | Runs the local `smoke:openclaw` package script. Then runs the local `smoke:agent-browser` package script. Then runs the local `smoke:goose` package script. Then runs the local `smoke:browser-use` package script. | `npm run smoke:openclaw && npm run smoke:agent-browser && npm run smoke:goose && npm run smoke:browser-use` |
| `setup:agent-browser` | `safe`, `networked` | Installs or runs the agent-browser tool. | `npx agent-browser install` |
| `setup:browser-use` | `safe` | Runs the setup browser use.sh helper. | `bash ./scripts/setup-browser-use.sh` |
| `setup:goose` | `safe` | Runs the setup goose.sh helper. | `bash ./scripts/setup-goose.sh` |
| `setup:node` | `safe` | Installs npm dependencies. | `npm install` |
| `setup:uv` | `safe` | Runs the setup uv.sh helper. | `bash ./scripts/setup-uv.sh` |
| `smoke:agent-browser` | `safe` | Runs the agent browser smoke helper. | `node ./scripts/agent-browser-smoke.mjs` |
| `smoke:browser-use` | `safe` | Runs the browser use smoke.sh helper. | `bash ./scripts/browser-use-smoke.sh` |
| `smoke:goose` | `safe` | Runs the goose smoke.sh helper. | `bash ./scripts/goose-smoke.sh` |
| `smoke:openclaw` | `safe` | Runs the openclaw smoke helper. | `node ./scripts/openclaw-smoke.mjs` |

### `services/App-Shell/model-management`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Runs the run gradle helper. | `bun ./scripts/run-gradle.mjs build` |
| `clean` | `safe` | Runs the run gradle helper. | `bun ./scripts/run-gradle.mjs clean` |
| `gradle` | `safe` | Runs the run gradle helper. | `bun ./scripts/run-gradle.mjs` |
| `build:ci` | `safe` | Runs the run gradle helper. | `bun ./scripts/run-gradle.mjs build` |
| `clean:build` | `safe` | Runs the run gradle helper. | `bun ./scripts/run-gradle.mjs clean build` |

### `services/App-Shell/model-management/.gradle-local/yarn/yarn-v1.22.17`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `preinstall` | `safe` | No description metadata matched. | `:; (node ./preinstall.js > /dev/null 2>&1 \|\| true)` |

### `services/App-Shell/model-management/webApp`

Nested web app under the model management service.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Builds package artifacts. | `next build --webpack` |
| `check-types` | `safe` | Runs TypeScript without emitting output. | `tsc --noEmit` |
| `dev` | `safe` | Starts the package development server or process. | `next dev --webpack --hostname localhost --port 8081` |
| `start` | `safe` | Starts the built package output or runtime service. | `next start --hostname localhost --port 8081` |
| `build:ci` | `safe` | Builds package artifacts for CI. | `next build --webpack` |

### `services/App-Shell/repo-markdown-ingestor`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `smoke` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `checklists:claude` | `destructive` | Runs the claude checklist coordinator helper. | `node scripts/claude-checklist-coordinator.js --write --spawn-terminals --max-terminals 5` |
| `checklists:claude:plan` | `destructive` | Runs the claude checklist coordinator helper. | `node scripts/claude-checklist-coordinator.js --write --max-terminals 5` |
| `checklists:codex` | `destructive` | Runs the checklist codex helper. | `node scripts/checklist-codex.js --write --spawn-terminals` |
| `checklists:codex:plan` | `destructive` | Runs the checklist codex helper. | `node scripts/checklist-codex.js --write` |
| `checklists:codex:usage` | `destructive` | Runs the codex usage snapshot helper. | `node scripts/codex-usage-snapshot.js --write` |
| `checklists:daily` | `safe` | Builds a daily execution plan from the checklist next-day bucket. | `node scripts/plan-daily-work.js` |
| `checklists:daily:spawn` | `destructive` | Writes the daily checklist execution plan and spawns worker terminals. | `node scripts/plan-daily-work.js --write --spawn-terminals` |
| `checklists:daily:write` | `destructive` | Writes the daily checklist execution plan. | `node scripts/plan-daily-work.js --write` |
| `checklists:delegate` | `safe` | Builds checklist work delegation from the Checklist RYG index. | `node scripts/plan-markdown-work.js` |
| `checklists:delegate:write` | `destructive` | Writes checklist work delegation reports from the Checklist RYG index. | `node scripts/plan-markdown-work.js --write` |
| `checklists:forecast:tasks` | `safe` | Ranks checklist tasks extracted from the Checklist RYG index. | `node scripts/forecast-tasks.js` |
| `checklists:forecast:work` | `safe` | Selects the top worthwhile checklist task and prepares a one-task work forecast. | `node scripts/forecast-work.js` |
| `checklists:forecast:work:spawn` | `destructive` | Selects the top worthwhile checklist task and spawns one worker terminal. | `node scripts/forecast-work.js --write --spawn-terminal` |

### `services/chat/chat-gateway`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `build` | `safe` | Runs the build helper. | `bun ../../App-Shell/app-shell/scripts/build.mjs` |
| `check-types` | `safe` | Runs the check types helper. | `bun ../../App-Shell/app-shell/scripts/check-types.mjs` |
| `dev` | `safe` | Runs the dev helper. | `bun ./dev.mjs` |
| `start` | `safe` | Runs the run helper. | `bun ./scripts/run.mjs` |
| `test` | `safe` | Runs the test helper. | `bun ../../App-Shell/app-shell/scripts/test.mjs` |
| `build:ci` | `safe` | Runs the build helper. | `bun ../../App-Shell/app-shell/scripts/build.mjs --ci` |
| `docker:up` | `destructive`, `networked` | Runs the docker up helper. | `bun ./scripts/docker-up.mjs` |
| `prepare:dev` | `safe` | Runs the prepare dev helper. | `bun ../../App-Shell/app-shell/scripts/prepare-dev.mjs` |
| `start:ci` | `safe` | Runs the start ci helper. | `bun ./scripts/start-ci.mjs` |
| `test:contract` | `safe` | Runs the test helper. | `bun ../../App-Shell/app-shell/scripts/test.mjs --tests chat.gateway.appdomains.AppDomainApiServiceTest` |

### `services/chat/chatgpt-sync-pipeline`

Local-only desktop sync utility outside the root Bun workspace set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `discover` | `safe` | Discovers available ChatGPT desktop sync data. | `node src/index.js discover` |
| `exportAuth` | `safe` | Exports auth data for the sync pipeline. | `node src/index.js export-auth` |
| `recoverCache` | `safe` | Recovers cache data into `examples/outbox`. | `node src/index.js recover-cache --output ./examples/outbox` |
| `status` | `safe` | Prints sync pipeline status. | `node src/index.js status` |
| `sync` | `safe` | Runs a sync. | `node src/index.js sync` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `watch` | `safe` | Watches for sync changes. | `node src/index.js watch` |

### `services/chat/communication-matrix`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `analyze` | `safe` | Runs the index helper. | `node src/index.js analyze` |
| `plan` | `safe` | Runs the index helper. | `node src/index.js plan` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `transcribe` | `safe` | Runs the index helper. | `node src/index.js transcribe` |
| `validate` | `safe` | Runs the index helper. | `node src/index.js validate` |
| `test:unit` | `safe` | Runs the library test helper. | `node scripts/library-test.js` |

### `services/chat/external-mcp-handler`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `catalog` | `safe` | Runs the index helper. | `node src/index.js catalog` |
| `create` | `safe` | Runs the index helper. | `node src/index.js create` |
| `improve` | `safe` | Runs the index helper. | `node src/index.js improve` |
| `manage` | `safe` | Runs the index helper. | `node src/index.js manage` |
| `plan` | `safe` | Runs the index helper. | `node src/index.js plan` |
| `smoke` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `test` | `safe` | Runs the index helper. | `node src/index.js test` |
| `tools` | `safe` | Runs the index helper. | `node src/index.js tools` |
| `validate` | `safe` | Runs the index helper. | `node src/index.js validate` |
| `test:smoke` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `test:unit` | `safe` | Runs the library test helper. | `node scripts/library-test.js` |

### `services/chat/llm-plugin`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `ask` | `safe` | Runs the index helper. | `node src/index.js ask` |
| `plan` | `safe` | Runs the index helper. | `node src/index.js plan` |
| `providers` | `safe` | Runs the index helper. | `node src/index.js providers` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `tools` | `safe` | Runs the index helper. | `node src/index.js tools` |
| `validate` | `safe` | Runs the index helper. | `node src/index.js validate` |
| `test:unit` | `safe` | Runs the library test helper. | `node scripts/library-test.js` |

### `services/creative/design-pipeline`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `breakpoint-verify` | `safe` | Runs the index helper. | `node src/index.js breakpoint-verify` |
| `class-agent` | `safe` | Runs the index helper. | `node src/index.js class-agent` |
| `extract-tokens` | `safe` | Runs the index helper. | `node src/index.js extract-tokens` |
| `import-front-end-template` | `safe` | Runs the index helper. | `node src/index.js import-front-end-template` |
| `plan` | `safe` | Runs the index helper. | `node src/index.js plan` |
| `qa` | `safe` | Runs the index helper. | `node src/index.js qa` |
| `readiness` | `safe` | Runs the index helper. | `node src/index.js readiness` |
| `sandbox-micro-agent` | `safe` | Runs the index helper. | `node src/index.js sandbox-micro-agent` |
| `serve-plugin` | `safe` | Runs the index helper. | `node src/index.js serve-plugin` |
| `status` | `safe` | Runs the index helper. | `node src/index.js status` |
| `sync` | `safe` | Runs the index helper. | `node src/index.js sync` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `validate` | `safe` | Runs the index helper. | `node src/index.js validate` |
| `write-templates` | `safe` | Runs the index helper. | `node src/index.js write-templates` |

### `services/creative/media-management`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `audit` | `safe` | Runs the index helper. | `node src/index.js audit` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `validate` | `safe` | Runs the index helper. | `node src/index.js validate` |

### `services/crm/data-pipeline`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `apply-provider-results` | `destructive` | Runs the index helper. | `node src/index.js apply-provider-results` |
| `enrich` | `safe` | Runs the index helper. | `node src/index.js enrich` |
| `family-tree` | `safe` | Runs the index helper. | `node src/index.js family-tree` |
| `plan` | `safe` | Runs the index helper. | `node src/index.js plan` |
| `providers` | `safe` | Runs the index helper. | `node src/index.js providers` |
| `run-providers` | `safe` | Runs the index helper. | `node src/index.js run-providers` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `validate` | `safe` | Runs the index helper. | `node src/index.js validate` |
| `validate-schema` | `safe` | Runs the index helper. | `node src/index.js validate-schema` |
| `campaign:page-view` | `safe` | Runs the page view helper. | `bun scripts/page-view/campaign/page-view.mjs` |
| `company:page-view` | `safe` | Runs the page view helper. | `bun scripts/page-view/company/page-view.mjs` |
| `contact:page-view` | `safe` | Runs the page view helper. | `bun scripts/page-view/contact/page-view.mjs` |
| `language:page-view` | `safe` | Runs the page view helper. | `bun scripts/page-view/language/page-view.mjs` |
| `location:page-view` | `safe` | Runs the page view helper. | `bun scripts/page-view/location/page-view.mjs` |
| `offer:page-view` | `safe` | Runs the page view helper. | `bun scripts/page-view/offer/page-view.mjs` |
| `property:page-view` | `safe` | Runs the page view helper. | `bun scripts/page-view/property/page-view.mjs` |
| `source:page-view` | `safe` | Runs the page view helper. | `bun scripts/page-view/source/page-view.mjs` |

### `services/crm/external-api-handler`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `catalog` | `safe` | Runs the index helper. | `node src/index.js catalog` |
| `create` | `safe` | Runs the index helper. | `node src/index.js create` |
| `improve` | `safe` | Runs the index helper. | `node src/index.js improve` |
| `manage` | `safe` | Runs the index helper. | `node src/index.js manage` |
| `plan` | `safe` | Runs the index helper. | `node src/index.js plan` |
| `smoke` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `test` | `safe` | Runs the index helper. | `node src/index.js test` |
| `tools` | `safe` | Runs the index helper. | `node src/index.js tools` |
| `validate` | `safe` | Runs the index helper. | `node src/index.js validate` |
| `test:smoke` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |

### `services/crm/job-post-listener`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `apply` | `destructive` | Runs the index helper. | `node src/index.js apply` |
| `listen` | `safe` | Runs the index helper. | `node src/index.js listen` |
| `plan` | `safe` | Runs the index helper. | `node src/index.js plan` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `validate` | `safe` | Runs the index helper. | `node src/index.js validate` |

### `services/crm/sales-pipeline`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `plan` | `safe` | Runs the index helper. | `node src/index.js plan` |
| `route` | `safe` | Runs the index helper. | `node src/index.js route` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `validate` | `safe` | Runs the index helper. | `node src/index.js validate` |
| `lead:plan` | `safe` | Runs the index helper. | `node src/index.js lead-plan` |
| `lead:route` | `safe` | Runs the index helper. | `node src/index.js lead-route` |
| `lead:validate` | `safe` | Runs the index helper. | `node src/index.js lead-validate` |

### `services/finance/bill-boy`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `bill` | `safe` | Runs the index helper. | `node src/index.js bill` |
| `preview` | `safe` | Runs the index helper. | `node src/index.js preview` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |

### `services/finance/front-man`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `optimize` | `safe` | Runs the index helper. | `node src/index.js optimize` |
| `report` | `safe` | Runs the index helper. | `node src/index.js report` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |

### `services/finance/personal-db`

Local personal DB helper service outside the root Bun workspace set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `schema:apply` | `destructive` | Runs the apply schema pack helper. | `bun scripts/apply-schema-pack.mjs` |
| `schema:postgres` | `destructive` | Runs the generate postgres schema pack helper. | `node scripts/generate-postgres-schema-pack.mjs` |
| `snapshot:export-local` | `safe` | Runs the export local snapshot helper. | `bun scripts/export-local-snapshot.mjs` |

### `services/finance/spreadsheet_2_Logic`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `compile` | `safe` | Runs the index helper. | `node src/index.js compile` |
| `fetch` | `safe` | Runs the index helper. | `node src/index.js fetch` |
| `inspect` | `safe` | Runs the index helper. | `node src/index.js inspect` |
| `run` | `safe` | Runs the index helper. | `node src/index.js run` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |

### `services/finance/token-manager`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `approve` | `safe` | Runs the index helper. | `node src/index.js approve` |
| `bill` | `safe` | Runs the index helper. | `node src/index.js bill` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |

### `services/project-management/checklist-refresh`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `archive-complete` | `safe` | Runs the index helper. | `node src/index.js --archive-complete` |
| `dry-run` | `safe`, `dry-run` | Runs the index helper. | `node src/index.js --dry-run` |
| `refresh` | `safe` | Runs the index helper. | `node src/index.js` |
| `smoke` | `safe` | Runs the smoke test helper. Then runs the verify smoke test helper. | `node scripts/smoke-test.js && node scripts/verify-smoke-test.js` |
| `verify` | `safe` | Runs the verify helper. | `node src/verify.js` |

### `services/project-management/code-pipeline`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `plan` | `safe` | Runs the index helper. | `node src/index.js plan` |
| `run` | `safe` | Runs the index helper. | `node src/index.js run` |
| `spend` | `safe` | Runs the index helper. | `node src/index.js spend` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `usage` | `safe` | Runs the print token usage helper. | `node scripts/print-token-usage.js` |
| `validate` | `safe` | Runs the index helper. | `node src/index.js validate` |
| `test:model-profiles` | `safe` | Runs the test model profile map helper. | `node scripts/test-model-profile-map.js` |

### `services/project-management/driver-license-renewal`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `plan` | `safe` | Runs the index helper. | `node src/index.js plan` |
| `smoke` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `print:pa` | `safe` | Runs the index helper. | `node src/index.js print:pa` |

### `services/project-management/memory-refresh`

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `dry-run` | `safe`, `dry-run` | Runs the index helper. | `node src/index.js --dry-run` |
| `refresh` | `safe` | Runs the index helper. | `node src/index.js` |
| `smoke` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |

### `services/project-management/report-cycler`

Non-workspace package with service-local command set.

| Script | Tags | What it does | Command |
| --- | --- | --- | --- |
| `plan` | `safe` | Runs the index helper. | `node src/index.js plan` |
| `run` | `safe` | Runs the index helper. | `node src/index.js run` |
| `test` | `safe` | Runs the smoke test helper. | `node scripts/smoke-test.js` |
| `validate` | `safe` | Runs the index helper. | `node src/index.js validate` |

## Exit Code and Troubleshooting

Use [TROUBLESHOOTING_CHECKLIST.md](../platform-ops/scripts/TROUBLESHOOTING_CHECKLIST.md) for script Purpose, Invocation, Inputs, Outputs,
exit-code expectations, and recovery flow.

### Standard exit code map

| Exit code | Meaning | Why it matters |
| --- | --- | --- |
| `0` | Success. The script completed as expected. | No recovery action required. |
| `1` | General failure. | Check script logs and the checklist section for recovery. |
| `2` | Bad command-line usage or invalid flags. | Re-run with `--help` and check required positional arguments. |
| `64` | Command-line usage error for repo-authored scripts. | Verify wrapper usage and required flags for the script. |
| `65` | Invalid input data. | Validate input files and required command arguments. |
| `66` | Missing or unreadable input. | Check required file paths and read permissions. |
| `69` | A required service is unavailable. | Ensure required local/remotely-hosted services are running and reachable. |
| `70` | Internal script bug. | Collect logs and report to platform-ops maintainers. |
| `71` | Problem with the operating system process. | Check process environment and command prerequisites. |
| `73` | Cannot create or write required output. | Check disk access, directory path, and target permissions. |
| `74` | Input/output error. | Verify the target path and file permissions. |
| `75` | Temporary condition; retryable. | Retry after checking network, rate limits, or service readiness. |
| `77` | Permission or credential failure. | Verify credentials and environment variable presence. |
| `78` | Configuration or environment error. | Run `env:doctor` and refresh required config contract files. |
| `126` | Command found but not executable. | Check shebang, executable bit, or PATH/WSL line-ending issues. |
| `127` | Command not found / missing dependency. | Run `bun install`, verify PATH, and confirm referenced binary exists. |
| `130` | Process interrupted (Ctrl+C). | The wrapper process was interrupted by the user. |
| `137` | Process terminated with SIGKILL/OOM-style termination. | Check local memory pressure and runtime supervisor logs. |

- Script wrappers should preserve child-tool exit status unless the wrapper adds explicit diagnostics.
- For `turbo run --continue=always`, Turbo exits with the highest failed task code; inspect the first failed task in `apps/app-shell-app/.turbo/runtime/logs`.
- Signal-based exits (`>=128`) indicate process-level termination; check runtime health and host resource pressure.
