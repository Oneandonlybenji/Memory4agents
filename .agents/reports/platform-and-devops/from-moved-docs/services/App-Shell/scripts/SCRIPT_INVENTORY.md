# Script Inventory

Generated: 2026-06-13T03:10:48.907Z

## Summary

| Section | Entries | Notes |
| --- | ---: | --- |
| Root package commands | 363 | Commands from the root `package.json` grouped by workflow. |
| Repo script categories | 23 | Compatibility categories exposed through root `scripts/`. |
| Workspace packages with scripts | 117 | Package-level scripts under `apps/`, `packages/`, and `services/`. |
| Local script directories | 55 | Concrete script folders discovered in the workspace. |

## Root Package Commands

| Group | Script Count |
| --- | ---: |
| Build | 39 |
| Dev | 51 |
| Start | 20 |
| Test | 30 |
| Check Types | 13 |
| Database | 17 |
| Quality | 54 |
| Audit | 2 |
| Run | 1 |
| Email | 2 |
| Agent | 1 |
| Lint | 1 |
| Check | 4 |
| Other | 128 |

### Build

| Script | Command |
| --- | --- |
| `build` | `bun --no-install scripts/dev/run-root-build.mjs` |
| `build:all` | `bun --no-install scripts/dev/run-root-build.mjs --scope all` |
| `build:all-apps` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:all-apps` |
| `build:app-shell` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:app-shell` |
| `build:backend` | `bun --no-install scripts/dev/run-root-build.mjs --scope backend` |
| `build:backend:ci` | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope backend` |
| `build:cache-report` | `bun scripts/dev/capture-build-cache-reports.mjs` |
| `build:chat` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:chat` |
| `build:ci` | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope profile:production` |
| `build:creative` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:creative` |
| `build:crm` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:crm` |
| `build:crm-frontend` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:crm-frontend` |
| `build:e2e:offline` | `bun run build:frontend:ci` |
| `build:finance` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:finance` |
| `build:front-end` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:front-end` |
| `build:frontend` | `bun --no-install scripts/dev/run-root-build.mjs --scope frontend` |
| `build:frontend:ci` | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope frontend` |
| `build:full` | `bun --no-install scripts/dev/run-root-build.mjs --scope full` |
| `build:legacy-full` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:legacy-full` |
| `build:legal` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:legal` |
| `build:linode` | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope profile:production` |
| `build:linode:backend` | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope backend` |
| `build:linode:frontend` | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope frontend` |
| `build:linode:packages` | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope packages` |
| `build:local` | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope full` |
| `build:local:backend` | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope backend` |
| `build:local:frontend` | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope frontend` |
| `build:local:packages` | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope packages` |
| `build:measure` | `bun scripts/dev/measure-build-times.mjs` |
| `build:mobile` | `bun run --cwd apps/app-shell-app/mobile-app/src/app build` |
| `build:model-management` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:model-management` |
| `build:next` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:next` |
| `build:packages` | `bun --no-install scripts/dev/run-root-build.mjs --scope packages` |
| `build:product` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:product` |
| `build:production` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:production` |
| `build:projects` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:projects` |
| `build:services` | `bun --no-install scripts/dev/run-root-build.mjs --scope services` |
| `build:success` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:success` |
| `build:tech` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:tech` |

### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun --no-install scripts/dev/run-root-dev.mjs --scope full --frontend-fallback auto` |
| `dev:all` | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto` |
| `dev:all-apps` | `bun --no-install scripts/dev/run-root-dev.mjs --profile all-apps` |
| `dev:all:fast` | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto --skip-build` |
| `dev:all:force` | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto --force-build` |
| `dev:app-shell` | `bun --no-install scripts/dev/run-root-dev.mjs --profile app-shell` |
| `dev:apps:all` | `bun --no-install scripts/dev/run-root-dev.mjs --profile all-apps` |
| `dev:apps:prod` | `bun --no-install run dev:projects` |
| `dev:apps:test` | `bun --no-install scripts/dev/run-dev-stack.mjs --profile app-shell` |
| `dev:backend` | `bun --no-install scripts/dev/run-root-dev.mjs --backend-only` |
| `dev:backend:deps` | `docker compose -f launch/compose.yaml --profile platform up -d` |
| `dev:bloat:clean` | `node scripts/quality/clean-bloat.mjs` |
| `dev:bloat:clean:all` | `bun scripts/dev/cache-clean.mjs && node scripts/quality/clean-bloat.mjs` |
| `dev:cache:clean` | `bun scripts/dev/cache-clean.mjs` |
| `dev:chat` | `bun run dev:focus chat --start` |
| `dev:creative` | `bun run dev:focus creative --start` |
| `dev:crm` | `bun run dev:focus crm --start` |
| `dev:crm-frontend` | `bun --no-install scripts/dev/run-root-dev.mjs --profile crm-frontend` |
| `dev:doctor` | `bun scripts/dev/doctor-machine.mjs` |
| `dev:fast` | `bun --no-install scripts/dev/run-root-dev.mjs --scope full --frontend-fallback auto --skip-build` |
| `dev:finance` | `bun run dev:focus finance --start` |
| `dev:focus` | `bun scripts/dev/focus-workspace.mjs` |
| `dev:front-end` | `bun run dev:focus front-end --start` |
| `dev:frontend` | `bun --no-install scripts/dev/run-dev-stack.mjs --profile frontend` |
| `dev:full` | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --frontend-fallback auto` |
| `dev:full-cycle` | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto --force-build` |
| `dev:legacy-full` | `bun --no-install scripts/dev/run-root-dev.mjs --profile legacy-full` |
| `dev:legal` | `bun run dev:focus legal --start` |
| `dev:linode` | `bun scripts/dev/dev-with-linode-backend.mjs --skip-build` |
| `dev:linode:db` | `bun scripts/dev/dev-with-linode-db.mjs` |
| `dev:local` | `bun --no-install scripts/dev/run-root-dev.mjs --scope full --frontend-fallback auto` |
| `dev:mobile` | `bun run --cwd apps/app-shell-app/mobile-app/src/app dev` |
| `dev:model-management` | `bun --no-install scripts/dev/run-root-dev.mjs --profile model-management` |
| `dev:model-management-webapp` | `bun run --cwd services/App-Shell/model-management/webApp dev` |
| `dev:next` | `bun --no-install scripts/dev/run-root-dev.mjs --profile next` |
| `dev:optimize` | `bun scripts/dev/wsl-optimizer.mjs` |
| `dev:ports:clear` | `bun scripts/dev/clear-dev-ports.mjs` |
| `dev:ports:clear:sh` | `bash scripts/dev/clear-dev-ports.sh` |
| `dev:prepare` | `bun --no-install scripts/dev/build-workspace.mjs prepare --scope profile:projects` |
| `dev:prepare:backend` | `bun --no-install run --cwd services/chat/chat-gateway prepare:dev` |
| `dev:product` | `bun run dev:focus product --start` |
| `dev:production` | `bun --no-install scripts/dev/run-root-dev.mjs --profile production` |
| `dev:projects` | `bun run dev:focus projects --start` |
| `dev:remote` | `bun scripts/dev/dev-with-linode-backend.mjs --skip-build` |
| `dev:sandbox` | `bun run dev:focus sandbox --start` |
| `dev:smoke` | `bun scripts/dev/smoke-runtime.mjs` |
| `dev:stack` | `bun --no-install scripts/dev/run-dev-stack.mjs` |
| `dev:success` | `bun run dev:focus success --start` |
| `dev:tech` | `bun run dev:focus tech --start` |
| `dev:urls` | `bun scripts/dev/print-urls.mjs` |
| `dev:verify` | `bun scripts/dev/verify-dev-stack.mjs` |

### Start

| Script | Command |
| --- | --- |
| `start` | `bun --no-install scripts/dev/start-workspace.mjs` |
| `start:all` | `bun --no-install scripts/dev/start-workspace.mjs --scope all` |
| `start:apps` | `bun --no-install scripts/dev/start-workspace.mjs --scope apps` |
| `start:backend` | `bun --no-install scripts/dev/start-workspace.mjs --scope backend` |
| `start:backend:ci` | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope backend` |
| `start:chat` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:chat` |
| `start:ci` | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope profile:production` |
| `start:creative` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:creative` |
| `start:crm` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:crm` |
| `start:e2e:offline` | `bun run start:frontend:ci` |
| `start:finance` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:finance` |
| `start:front-end` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:front-end` |
| `start:frontend` | `bun --no-install scripts/dev/start-workspace.mjs --scope frontend` |
| `start:frontend:ci` | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope frontend` |
| `start:full` | `bun --no-install scripts/dev/start-workspace.mjs --scope full` |
| `start:legal` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:legal` |
| `start:product` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:product` |
| `start:projects` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:projects` |
| `start:success` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:success` |
| `start:tech` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:tech` |

### Test

| Script | Command |
| --- | --- |
| `test` | `bun --no-install scripts/dev/run-turbo-task.mjs test --continue=always` |
| `test:backend:contract` | `bun run --cwd services/chat/chat-gateway test:contract` |
| `test:changed` | `bun scripts/testing/test-changed.mjs` |
| `test:coverage` | `bun --no-install scripts/dev/run-turbo-task.mjs test --continue=always -- --coverage --coverage-reporter=lcov && node scripts/testing/check-coverage-threshold.mjs --min-lines 1` |
| `test:e2e:all` | `node scripts/testing/run-e2e-all.mjs` |
| `test:e2e:all:headed` | `node scripts/testing/run-e2e-all.mjs --headed` |
| `test:e2e:app-shell` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts` |
| `test:e2e:app-shell:headed` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts --headed` |
| `test:e2e:calendar` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.calendar.config.ts` |
| `test:e2e:calendar:headed` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.calendar.config.ts --headed` |
| `test:e2e:chat` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.chat.config.ts` |
| `test:e2e:chat:headed` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.chat.config.ts --headed` |
| `test:e2e:creative` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative.config.ts` |
| `test:e2e:creative:create` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-create.config.ts` |
| `test:e2e:creative:create:headed` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-create.config.ts --headed` |
| `test:e2e:creative:headed` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative.config.ts --headed` |
| `test:e2e:creative:publish` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-publish.config.ts` |
| `test:e2e:creative:publish:headed` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-publish.config.ts --headed` |
| `test:e2e:crm` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.crm.config.ts` |
| `test:e2e:crm:headed` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.crm.config.ts --headed` |
| `test:e2e:finance` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts` |
| `test:e2e:finance:headed` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts --headed` |
| `test:e2e:finance:live` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.finance-live.config.ts` |
| `test:e2e:install` | `apps/app-shell-app/src/app/node_modules/.bin/playwright install chromium` |
| `test:e2e:launchpad-visual` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.launchpad-visual.config.ts` |
| `test:e2e:legal:staging` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.legal-staging.config.ts` |
| `test:e2e:offline` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.offline.config.ts` |
| `test:e2e:offline:headed` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.offline.config.ts --headed` |
| `test:e2e:projects` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts` |
| `test:e2e:projects:headed` | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts --headed` |

### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always` |
| `check-types:backend` | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --filter=chat-gateway` |
| `check-types:chat` | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=chat-app` |
| `check-types:creative` | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=creative-app` |
| `check-types:crm` | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=crm-tool` |
| `check-types:finance` | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=finance-app` |
| `check-types:legal` | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=legal-app` |
| `check-types:mobile` | `bun run --cwd apps/app-shell-app/mobile-app/src/app check-types` |
| `check-types:next` | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=app-shell-app` |
| `check-types:product` | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=product-app` |
| `check-types:projects` | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=project-management` |
| `check-types:success` | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=customer-success` |
| `check-types:tech` | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=tech` |

### Database

| Script | Command |
| --- | --- |
| `db:crm:smoke` | `bun apps/app-shell-app/platform-ops/scripts/db/crm-schema-smoke.mjs` |
| `db:data-authority` | `node apps/app-shell-app/platform-ops/scripts/db/check-data-authority.mjs` |
| `db:docker:migrate` | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs migrate` |
| `db:flyway` | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs` |
| `db:flyway:info` | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs info` |
| `db:flyway:validate` | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs validate` |
| `db:local:apply` | `bun apps/app-shell-app/platform-ops/scripts/db/apply-local-data-targets.mjs` |
| `db:migrations:applied-edit-check` | `node scripts/quality/check-applied-migration-edits.mjs` |
| `db:migrations:doctor` | `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs` |
| `db:migrations:smoke` | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-smoke.mjs` |
| `db:migrations:source-check` | `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs --source-only --compat` |
| `db:schema:contracts` | `node scripts/db/check-schema-model-contracts.mjs` |
| `db:schema:generate` | `bun apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` |
| `db:schema:sync` | `bun apps/app-shell-app/platform-ops/scripts/db/sync-schema-packs.mjs` |
| `db:sql:docker-connectivity` | `bun apps/app-shell-app/platform-ops/scripts/db/sql-docker-connectivity.mjs` |
| `db:sql:naming-guard` | `node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-filename-guard.mjs` |
| `db:sql:ownership-guard` | `node apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs --strict-triggers` |

### Quality

| Script | Command |
| --- | --- |
| `quality:accessible-tokens` | `bun scripts/quality/check-accessible-tokens.mjs` |
| `quality:app-service-boundaries` | `node scripts/quality/check-app-service-boundaries.mjs` |
| `quality:app-shell-data` | `bun scripts/quality/check-app-shell-data-readiness.mjs` |
| `quality:app-style-contracts` | `node services/App-Shell/app-style-contracts/check-app-style-contracts.mjs` |
| `quality:asset-storage` | `node scripts/quality/check-asset-storage.mjs` |
| `quality:asset-storage:public-readiness` | `node scripts/quality/report-public-asset-readiness.mjs` |
| `quality:asset-storage:report` | `node scripts/quality/report-asset-storage.mjs` |
| `quality:backend-actions` | `node scripts/quality/check-backend-action-inventory.mjs` |
| `quality:backend-boundaries` | `node scripts/quality/check-backend-boundaries.mjs` |
| `quality:boundaries` | `node scripts/quality/check-boundaries-yml.mjs` |
| `quality:build-cache-plan` | `bun scripts/quality/check-build-time-plan.mjs` |
| `quality:content-schemas` | `node scripts/quality/check-content-schemas.mjs` |
| `quality:content-schemas:changelog` | `node scripts/quality/content-schema-changelog.mjs --write` |
| `quality:content-schemas:write` | `node scripts/quality/check-content-schemas.mjs --write` |
| `quality:contracts` | `node scripts/quality/validate-chat-webhook-contract.mjs` |
| `quality:crm-e2e` | `bun scripts/quality/check-crm-end-to-end.mjs` |
| `quality:crm-e2e-stack` | `bun scripts/quality/run-crm-e2e-stack.mjs` |
| `quality:crm-launch` | `bun scripts/quality/check-crm-launch-readiness.mjs` |
| `quality:design-system-intake` | `bun run design-system:intake && bun run --cwd design_system/three-system --no-install check:catalog` |
| `quality:design-tokens` | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens -- --check --fail-on-debt` |
| `quality:device-surfaces` | `bun scripts/quality/check-device-surfaces.mjs` |
| `quality:disk` | `node scripts/quality/check-disk-budget.mjs` |
| `quality:disk:strict` | `node scripts/quality/check-disk-budget.mjs --strict` |
| `quality:endpoints` | `bun scripts/quality/check-backend-sitemap.mjs --fail-on-drift` |
| `quality:finance-card-runtime` | `bun scripts/quality/check-finance-card-runtime-proof.mjs` |
| `quality:git:clean` | `node scripts/quality/check-git-hygiene.mjs` |
| `quality:github-actions` | `docker run --rm -v "$PWD:/repo" --workdir /repo rhysd/actionlint@sha256:b1934ee5f1c509618f2508e6eb47ee0d3520686341fec936f3b79331f9315667 -color .github/workflows/*.yml` |
| `quality:github-actions:required-checks` | `node scripts/quality/check-github-actions-required-checks.mjs` |
| `quality:github-actions:runtime` | `node scripts/quality/report-github-actions-runtime.mjs` |
| `quality:json-files:check` | `node scripts/quality/check-objects.mjs` |
| `quality:memory` | `node scripts/quality/check-memory.mjs` |
| `quality:objects:check` | `node scripts/quality/check-objects.mjs` |
| `quality:package-build-policy` | `node scripts/quality/check-package-build-policy.mjs` |
| `quality:packages` | `node scripts/quality/check-package-inventory.mjs` |
| `quality:packages:write` | `node scripts/quality/check-package-inventory.mjs --write` |
| `quality:readmes` | `node scripts/quality/check-readmes.mjs` |
| `quality:readmes:write` | `node scripts/quality/check-readmes.mjs --write` |
| `quality:repo-metadata` | `node scripts/quality/check-repo-metadata.mjs` |
| `quality:responsive:smoke` | `bun scripts/quality/smoke-subapp-responsive.mjs` |
| `quality:routes:smoke` | `bun scripts/quality/smoke-workspace-routes.mjs` |
| `quality:scripts:check` | `bun scripts/quality/check-scripts.mjs` |
| `quality:scripts:check:local` | `bun scripts/quality/check-scripts.mjs --tier local` |
| `quality:scripts:inventory` | `bun scripts/quality/script-inventory.mjs` |
| `quality:scripts:inventory:check` | `bun scripts/quality/script-inventory.mjs --check` |
| `quality:scripts:inventory:write` | `bun scripts/quality/script-inventory.mjs --write` |
| `quality:scripts:test-index` | `bun scripts/tools/script-test-index.mjs` |
| `quality:scripts:test-index:run` | `bun scripts/tools/script-test-index.mjs --run-safe --md` |
| `quality:service-require-paths` | `node scripts/quality/check-service-require-paths.mjs` |
| `quality:shell` | `bun run quality:shell-boundaries && bun run quality:shell-cross-app && bun run quality:shell-manifest && bun run quality:shell-css && bun run quality:shell-routes` |
| `quality:shell-boundaries` | `node services/App-Shell/app-shell-guards/check-app-shell-boundaries.mjs` |
| `quality:shell-cross-app` | `node services/App-Shell/app-shell-guards/check-cross-app-dependencies.mjs` |
| `quality:shell-css` | `node services/App-Shell/app-shell-guards/check-css-ownership.mjs` |
| `quality:shell-manifest` | `node services/App-Shell/app-shell-guards/check-subapp-manifest.mjs` |
| `quality:shell-routes` | `node services/App-Shell/app-shell-guards/check-route-generation.mjs` |

### Audit

| Script | Command |
| --- | --- |
| `audit:design-tokens` | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens` |
| `audit:design-tokens:experience` | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens:experience` |

### Run

| Script | Command |
| --- | --- |
| `run:app:doctor` | `bun apps/app-shell-app/platform-ops/scripts/dev/check-local-runtime.mjs` |

### Email

| Script | Command |
| --- | --- |
| `email:send-test` | `bun scripts/dev/send-test-email.mjs` |
| `email:send-warmup` | `bun scripts/dev/send-warmup-email.mjs` |

### Agent

| Script | Command |
| --- | --- |
| `agent:hardening` | `node scripts/quality/agent-hardening-check.cjs` |

### Lint

| Script | Command |
| --- | --- |
| `lint` | `bun --no-install scripts/dev/run-turbo-task.mjs lint --continue=always` |

### Check

| Script | Command |
| --- | --- |
| `check:large-files` | `node scripts/quality/check-large-files.mjs --tracked` |
| `check:no-foreign-artifacts` | `node scripts/quality/check-no-foreign-artifacts.mjs --tracked` |
| `check:projects-launch-readiness` | `bun scripts/quality/check-projects-launch-readiness.mjs` |
| `check:repo-structure` | `node apps/app-shell-app/platform-ops/scripts/quality/check-repo-structure.mjs` |

### Other

| Script | Command |
| --- | --- |
| `bill-boy` | `node services/finance/bill-boy/src/index.js` |
| `changed` | `bun scripts/testing/test-changed.mjs` |
| `preinstall` | `node scripts/dev/guard-root-install.mjs` |
| `qa` | `bun scripts/quality/run-qa.mjs` |
| `server` | `bun run build && bun run start` |
| `spreadsheet_2_Logic` | `node services/finance/spreadsheet_2_Logic/src/index.js` |
| `backup:scheduled` | `bun scripts/dev/scheduled-main-postgres-backup.mjs` |
| `backup:scheduled:plan` | `bun scripts/dev/scheduled-main-postgres-backup.mjs --plan` |
| `backup:scheduled:verify` | `bun scripts/dev/scheduled-main-postgres-backup.mjs --verify-latest` |
| `backup:verify` | `bun scripts/dev/verify-main-postgres-backup.mjs` |
| `bill-boy:bill` | `node services/finance/bill-boy/src/index.js bill` |
| `bill-boy:preview` | `node services/finance/bill-boy/src/index.js preview` |
| `campaign:page-view` | `bun services/crm/data-pipeline/scripts/page-view/campaign/page-view.mjs` |
| `cf:audit` | `bash launch/cloudflare/scripts/cf-audit.sh` |
| `changed:build` | `bun scripts/testing/test-changed.mjs --tasks lint,check-types,build` |
| `changed:test` | `bun scripts/testing/test-changed.mjs --tasks test` |
| `checklists:claude` | `node services/App-Shell/repo-markdown-ingestor/scripts/claude-checklist-coordinator.js --write --spawn-terminals --max-terminals 5` |
| `checklists:claude:plan` | `node services/App-Shell/repo-markdown-ingestor/scripts/claude-checklist-coordinator.js --write --max-terminals 5` |
| `checklists:codex` | `node services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --write --spawn-terminals` |
| `checklists:codex:plan` | `node services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --write` |
| `checklists:codex:usage` | `node services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-snapshot.js --write` |
| `checklists:daily` | `node services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js` |
| `checklists:daily:spawn` | `node services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js --write --spawn-terminals` |
| `checklists:daily:write` | `node services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js --write` |
| `checklists:delegate` | `node services/App-Shell/repo-markdown-ingestor/scripts/plan-markdown-work.js` |
| `checklists:delegate:write` | `node services/App-Shell/repo-markdown-ingestor/scripts/plan-markdown-work.js --write` |
| `checklists:forecast:tasks` | `node services/App-Shell/repo-markdown-ingestor/scripts/forecast-tasks.js` |
| `checklists:forecast:work` | `node services/App-Shell/repo-markdown-ingestor/scripts/forecast-work.js` |
| `checklists:forecast:work:spawn` | `node services/App-Shell/repo-markdown-ingestor/scripts/forecast-work.js --write --spawn-terminal` |
| `checklists:refresh` | `node services/project-management/checklist-refresh/src/index.js` |
| `checklists:refresh:dry-run` | `node services/project-management/checklist-refresh/src/index.js --dry-run` |
| `checklists:verify` | `node services/project-management/checklist-refresh/src/verify.js` |
| `clean:build-node-modules` | `node scripts/quality/clean-build-node-modules.mjs` |
| `code:pipeline` | `node services/project-management/code-pipeline/src/index.js` |
| `code:pipeline:spend` | `node services/project-management/code-pipeline/src/index.js spend` |
| `code:pipeline:usage` | `node services/project-management/code-pipeline/scripts/print-token-usage.js` |
| `cold:backup` | `bun scripts/dev/backup-cold-data.mjs` |
| `cold:down` | `docker compose stop cold-postgres` |
| `cold:up` | `docker compose up -d cold-postgres` |
| `company:page-view` | `bun services/crm/data-pipeline/scripts/page-view/company/page-view.mjs` |
| `contact:page-view` | `bun services/crm/data-pipeline/scripts/page-view/contact/page-view.mjs` |
| `crm:e2e:stack` | `bun scripts/quality/run-crm-e2e-stack.mjs` |
| `crm:listener` | `node services/crm/job-post-listener/src/index.js` |
| `deploy:cloudflare` | `bash apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-frontend.sh` |
| `deploy:edge-router` | `bun run --cwd launch/cloudflare/workers/edge-router deploy` |
| `deploy:linode` | `bash apps/app-shell-app/platform-ops/scripts/deploy/deploy-linode.sh` |
| `design-system:intake` | `node design_system/scripts/check-design-system-intake.mjs` |
| `design:breakpoint-verify` | `node services/creative/design-pipeline/src/index.js breakpoint-verify` |
| `design:class-agent` | `node services/creative/design-pipeline/src/index.js class-agent` |
| `design:pipeline` | `node services/creative/design-pipeline/src/index.js` |
| `design:sandbox-micro-agent` | `node services/creative/design-pipeline/src/index.js sandbox-micro-agent` |
| `docker:crm:backfill` | `bun scripts/dev/backfill-docker-crm-data.mjs` |
| `docker:crm:backfill:solar-installers` | `bun scripts/dev/backfill-solar-installer-companies.mjs` |
| `docker:dev` | `bun run --cwd apps/app-shell-app/src/app docker:dev` |
| `docker:down` | `bun run --cwd apps/app-shell-app/src/app docker:down` |
| `docker:projects` | `docker compose -f launch/compose.yaml --profile platform --profile backend --profile subapps up --build project-management` |
| `e2e:offline:serve` | `bun run build:e2e:offline && bun run start:e2e:offline` |
| `env:check` | `bun scripts/environment/check-env-contract.mjs` |
| `env:doctor` | `bun scripts/environment/env-doctor.mjs` |
| `env:generate` | `bun scripts/environment/generate-env-contracts.mjs --write` |
| `env:generate:check` | `bun scripts/environment/generate-env-contracts.mjs --check` |
| `env:probe` | `bun scripts/environment/probe-env-presence.mjs` |
| `env:run` | `bun scripts/environment/run-with-env.mjs` |
| `events:down` | `docker compose stop redpanda` |
| `events:up` | `bun scripts/dev/start-redpanda.mjs` |
| `finance:ingest:scheduled` | `bun services/finance/personal-db/scripts/finance/scheduled-ingestion.ts` |
| `format:check` | `node scripts/quality/check-biome-format-changed.mjs` |
| `front:man` | `node services/finance/front-man/src/index.js` |
| `front:man:optimize` | `node services/finance/front-man/src/index.js optimize` |
| `front:man:report` | `node services/finance/front-man/src/index.js report` |
| `hooks:install` | `git config core.hooksPath .githooks` |
| `hot:down` | `docker compose stop hot-redis` |
| `hot:up` | `docker compose up -d hot-redis` |
| `import:packs` | `bun apps/app-shell-app/platform-ops/scripts/import/run-import-packs.mjs` |
| `install:app-shell` | `WA_AAS_INSTALL_TARGET=app-shell BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --cwd apps/app-shell-app/src/app` |
| `job-posts:listen` | `node services/crm/job-post-listener/src/index.js` |
| `language:page-view` | `bun services/crm/data-pipeline/scripts/page-view/language/page-view.mjs` |
| `launch:linode:vm` | `bash apps/app-shell-app/platform-ops/scripts/deploy/launch-linode-vm.sh` |
| `launcher:build:win` | `bun run --cwd server-launcher/src/app build:win` |
| `launcher:dev` | `bun run --cwd server-launcher/src/app dev` |
| `launcher:logs:summary` | `bun scripts/dev/summarize-server-launcher-log.mjs` |
| `launcher:smoke` | `bun run --cwd server-launcher/src/app test && bun test scripts/dev/launcher-delivery-checks.test.ts scripts/dev/summarize-server-launcher-log.test.ts scripts/dev/smoke-server-launcher-package.test.ts && bun scripts/dev/smoke-server-launcher-package.mjs` |
| `launcher:smoke:win` | `bun scripts/dev/smoke-server-launcher-package.mjs --expect-artifacts` |
| `location:page-view` | `bun services/crm/data-pipeline/scripts/page-view/location/page-view.mjs` |
| `media:management` | `node services/creative/media-management/src/index.js` |
| `memory:refresh` | `node services/project-management/memory-refresh/src/index.js` |
| `memory:refresh:dry-run` | `node services/project-management/memory-refresh/src/index.js --dry-run` |
| `migration:import-packs` | `bun apps/app-shell-app/platform-ops/scripts/import/run-import-packs.mjs` |
| `migration:schema-packs` | `bun apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` |
| `mobile:android` | `bun run --cwd apps/app-shell-app/mobile-app/src/app android` |
| `mobile:ios` | `bun run --cwd apps/app-shell-app/mobile-app/src/app ios` |
| `mobile:web` | `bun run --cwd apps/app-shell-app/mobile-app/src/app web` |
| `offer:page-view` | `bun services/crm/data-pipeline/scripts/page-view/offer/page-view.mjs` |
| `pins:linode` | `bash apps/app-shell-app/platform-ops/scripts/deploy/fetch-linode-pins.sh` |
| `preflight:linode` | `bash apps/app-shell-app/platform-ops/scripts/deploy/linode-preflight.sh` |
| `property:page-view` | `bun services/crm/data-pipeline/scripts/page-view/property/page-view.mjs` |
| `push:linode:updates` | `bash apps/app-shell-app/platform-ops/scripts/deploy/push-linode-updates.sh` |
| `qa:app` | `bun scripts/quality/run-app-qa.mjs` |
| `qa:fast` | `bun scripts/quality/run-qa-fast.mjs` |
| `qa:frontend` | `bun scripts/dev/qa-frontend-stack.mjs` |
| `qa:frontend:full` | `bun scripts/dev/qa-frontend-stack.mjs --with-backend` |
| `qa:live` | `bun run qa --skip-build --live` |
| `report:cycler` | `node services/project-management/report-cycler/src/index.js` |
| `sales:pipeline` | `node services/crm/sales-pipeline/src/index.js` |
| `security:identity-surface` | `node scripts/quality/check-identity-surface.mjs && bun test services/App-Shell/identity/src/index.test.ts` |
| `security:permission-catalog` | `node scripts/quality/check-permission-catalog.mjs` |
| `security:rls` | `node scripts/quality/check-rls-policy-coverage.mjs` |
| `security:role-bundles` | `node scripts/quality/check-role-bundle-permissions.mjs` |
| `security:sbom` | `node scripts/quality/generate-release-sbom.mjs` |
| `security:secrets` | `node scripts/quality/check-secret-hygiene.mjs` |
| `shell:build` | `bun run --cwd apps/app-shell-app/src/app build` |
| `shell:build:ci` | `bun run --cwd apps/app-shell-app/src/app build:ci` |
| `shell:check-types` | `bun run --cwd apps/app-shell-app/src/app check-types` |
| `shell:dev` | `bun run --cwd apps/app-shell-app/src/app dev` |
| `shell:healthcheck` | `bun run --cwd apps/app-shell-app/src/app healthcheck` |
| `shell:logs` | `bun scripts/dev/tail-shell-stack-logs.mjs` |
| `shell:start` | `bun run --cwd apps/app-shell-app/src/app start` |
| `shell:start:ci` | `bun run --cwd apps/app-shell-app/src/app start:ci` |
| `smoke:restart-p0` | `bun scripts/dev/restart-p0-smoke.mjs` |
| `smoke:restart-p0:plan` | `bun scripts/dev/restart-p0-smoke.mjs --plan` |
| `source:page-view` | `bun services/crm/data-pipeline/scripts/page-view/source/page-view.mjs` |
| `token:manager` | `node services/finance/token-manager/src/index.js` |
| `token:manager:approve` | `node services/finance/token-manager/src/index.js approve` |
| `token:manager:bill` | `node services/finance/token-manager/src/index.js bill` |
| `tunnel:cloudflare` | `bash apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-tunnel.sh` |
| `tunnel:logs` | `docker compose -f launch/compose.yaml --profile platform --profile backend --profile shell --profile edge logs --tail=120 -f cloudflared cloudflared-2` |
| `tunnel:ps` | `docker compose -f launch/compose.yaml --profile platform --profile backend --profile shell --profile edge ps cloudflared cloudflared-2` |
| `tunnel:up` | `docker compose -f launch/compose.yaml --profile platform --profile backend --profile shell --profile edge up -d cloudflared cloudflared-2` |

## Repo Script Files

| Category | Path | File Count |
| --- | --- | ---: |
| `campaign` | `scripts/campaign` | 2 |
| `company` | `scripts/company` | 2 |
| `config` | `scripts/config` | 10 |
| `contact` | `scripts/contact` | 2 |
| `db` | `scripts/db` | 25 |
| `deploy` | `scripts/deploy` | 41 |
| `desktop` | `scripts/desktop` | 4 |
| `dev` | `scripts/dev` | 83 |
| `e2e` | `scripts/e2e` | 22 |
| `environment` | `scripts/environment` | 7 |
| `finance` | `scripts/finance` | 9 |
| `import` | `scripts/import` | 2 |
| `language` | `scripts/language` | 2 |
| `location` | `scripts/location` | 2 |
| `offer` | `scripts/offer` | 2 |
| `perf` | `scripts/perf` | 1 |
| `property` | `scripts/property` | 2 |
| `quality` | `scripts/quality` | 89 |
| `repo` | `scripts/repo` | 1 |
| `shared` | `scripts/shared` | 9 |
| `source` | `scripts/source` | 2 |
| `testing` | `scripts/testing` | 24 |
| `tools` | `scripts/tools` | 8 |

### [scripts/campaign](campaign/README.md)

Creative workspace campaign page-view helpers that can inspect submitted URLs, read first-party event exports, and optionally write campaigns, assets, and audiences.

- [README.md](campaign/README.md)
- [page-view.mjs](campaign/page-view.mjs)

### [scripts/company](company/README.md)

Company website research helpers that can crawl submitted public URLs and write local reports.

- [README.md](company/README.md)
- [page-view.mjs](company/page-view.mjs)

### [scripts/config](config/README.md)

Runtime configuration helpers and tests.

- [README.md](config/README.md)
- [browser-mutation.d.ts](config/browser-mutation.d.ts)
- [browser-mutation.test.ts](config/browser-mutation.test.ts)
- [browser-mutation.ts](config/browser-mutation.ts)
- [offline-mode.spec.ts](config/offline-mode.spec.ts)
- [offline-runtime.d.ts](config/offline-runtime.d.ts)
- [offline-runtime.test.ts](config/offline-runtime.test.ts)
- [offline-runtime.ts](config/offline-runtime.ts)
- [ports.mjs](config/ports.mjs)
- [ports.test.ts](config/ports.test.ts)

### [scripts/contact](contact/README.md)

Contact visit/session helpers that can inspect submitted URLs, read first-party event exports, and optionally write CRM contacts.

- [README.md](contact/README.md)
- [page-view.mjs](contact/page-view.mjs)

### [scripts/db](db/README.md)

Database apply, schema sync, and migration inspection scripts.

- [README.md](db/README.md)
- [apply-local-data-targets.mjs](db/apply-local-data-targets.mjs)
- [chat-schema-smoke.mjs](db/chat-schema-smoke.mjs)
- [check-data-authority.mjs](db/check-data-authority.mjs)
- [check-packed-drizzle-contracts.mjs](db/check-packed-drizzle-contracts.mjs)
- [check-schema-model-contracts.mjs](db/check-schema-model-contracts.mjs)
- [creative-schema-smoke.mjs](db/creative-schema-smoke.mjs)
- [crm-schema-smoke.mjs](db/crm-schema-smoke.mjs)
- [finance-schema-smoke.mjs](db/finance-schema-smoke.mjs)
- [flyway-docker.mjs](db/flyway-docker.mjs)
- [flyway-smoke.mjs](db/flyway-smoke.mjs)
- [generate-platform-schema-pack.mjs](db/generate-platform-schema-pack.mjs)
- [generate-schema-packs.mjs](db/generate-schema-packs.mjs)
- [migration-compat-allowlist.json](db/migration-compat-allowlist.json)
- [migration-doctor.mjs](db/migration-doctor.mjs)
- [migration-duplicate-body-allowlist.json](db/migration-duplicate-body-allowlist.json)
- [platform-schema-smoke.mjs](db/platform-schema-smoke.mjs)
- [projects-schema-smoke.mjs](db/projects-schema-smoke.mjs)
- [schema-smoke-utils.mjs](db/schema-smoke-utils.mjs)
- [sql-docker-connectivity.mjs](db/sql-docker-connectivity.mjs)
- [sql-ownership-drift-guard.mjs](db/sql-ownership-drift-guard.mjs)
- [sql-port-app-filename-guard.mjs](db/sql-port-app-filename-guard.mjs)
- [sql-port-app-phase1-inventory.mjs](db/sql-port-app-phase1-inventory.mjs)
- [sync-schema-packs.mjs](db/sync-schema-packs.mjs)
- [verify-packed-drizzle.mjs](db/verify-packed-drizzle.mjs)

### [scripts/deploy](deploy/README.md)

Provisioning and deployment scripts that can modify remote infrastructure.

- [README.md](deploy/README.md)
- [SECRET_ROTATION.md](deploy/SECRET_ROTATION.md)
- [WA_AAS_CLOUDFLARE_502_FIX_CHECKLIST.md](deploy/WA_AAS_CLOUDFLARE_502_FIX_CHECKLIST.md)
- [WA_AAS_ENV_PATCH_CHECKLIST.md](deploy/WA_AAS_ENV_PATCH_CHECKLIST.md)
- [blue-green-deploy.sh](deploy/blue-green-deploy.sh)
- [bluegreen-common.sh](deploy/bluegreen-common.sh)
- [canary-rollout.sh](deploy/canary-rollout.sh)
- [check-encrypted-secrets.sh](deploy/check-encrypted-secrets.sh)
- [cloudflare-frontend.sh](deploy/cloudflare-frontend.sh)
- [cloudflare-tunnel.sh](deploy/cloudflare-tunnel.sh)
- [create-integration-runtime-scaffold.mjs](deploy/create-integration-runtime-scaffold.mjs)
- [create-integration-runtime-scaffold.test.ts](deploy/create-integration-runtime-scaffold.test.ts)
- [deploy-all.sh](deploy/deploy-all.sh)
- [deploy-all.test.ts](deploy/deploy-all.test.ts)
- [deploy-linode.sh](deploy/deploy-linode.sh)
- [deploy.js](deploy/deploy.js)
- [deploy.local.example.sh](deploy/deploy.local.example.sh)
- [deploy.local.sh](deploy/deploy.local.sh)
- [error-budget.sh](deploy/error-budget.sh)
- [fetch-linode-pins.sh](deploy/fetch-linode-pins.sh)
- [flip-active-color.sh](deploy/flip-active-color.sh)
- [launch-linode-vm.sh](deploy/launch-linode-vm.sh)
- [linode-preflight.sh](deploy/linode-preflight.sh)
- [migrate-postgres-to-linode.sh](deploy/migrate-postgres-to-linode.sh)
- [notify-alert.sh](deploy/notify-alert.sh)
- [preview-env.sh](deploy/preview-env.sh)
- [promote.sh](deploy/promote.sh)
- [provision-vps-manual.sh](deploy/provision-vps-manual.sh)
- [provision-vps.sh](deploy/provision-vps.sh)
- [push-linode-updates.sh](deploy/push-linode-updates.sh)
- [reconcile.sh](deploy/reconcile.sh)
- [release-manifest.sh](deploy/release-manifest.sh)
- [release-policy.sh](deploy/release-policy.sh)
- [rsync-excludes.txt](deploy/rsync-excludes.txt)
- [sbom-diff.sh](deploy/sbom-diff.sh)
- [scaffold-release.sh](deploy/scaffold-release.sh)
- [secrets-loader.sh](deploy/secrets-loader.sh)
- [slo-check.sh](deploy/slo-check.sh)
- [user-testing-runbook.md](deploy/user-testing-runbook.md)
- [verify-image.sh](deploy/verify-image.sh)
- [write-github-actions-deploy-config.sh](deploy/write-github-actions-deploy-config.sh)

### [scripts/desktop](desktop/README.md)

Desktop packaging helpers that prepare Electron/Next standalone outputs.

- [create-next-desktop-main.cjs](desktop/create-next-desktop-main.cjs)
- [desktop-preload.cjs](desktop/desktop-preload.cjs)
- [prepare-next-standalone.mjs](desktop/prepare-next-standalone.mjs)
- [run-next-electron-dev.mjs](desktop/run-next-electron-dev.mjs)

### [scripts/dev](dev/README.md)

Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts.

- [BUILD.md](dev/BUILD.md)
- [BUN_RUN_BUILD.md](dev/BUN_RUN_BUILD.md)
- [BUN_RUN_DEV.md](dev/BUN_RUN_DEV.md)
- [README.md](dev/README.md)
- [backfill-docker-crm-data.mjs](dev/backfill-docker-crm-data.mjs)
- [backfill-solar-installer-companies.mjs](dev/backfill-solar-installer-companies.mjs)
- [backup-cold-data.mjs](dev/backup-cold-data.mjs)
- [build-workspace.mjs](dev/build-workspace.mjs)
- [build-workspace.test.mjs](dev/build-workspace.test.mjs)
- [build-workspace.test.ts](dev/build-workspace.test.ts)
- [cache-clean.mjs](dev/cache-clean.mjs)
- [capture-build-cache-reports.mjs](dev/capture-build-cache-reports.mjs)
- [check-local-runtime.mjs](dev/check-local-runtime.mjs)
- [clean-all-projects.sh](dev/clean-all-projects.sh)
- [clear-dev-ports.mjs](dev/clear-dev-ports.mjs)
- [clear-dev-ports.sh](dev/clear-dev-ports.sh)
- [dev-artifacts.mjs](dev/dev-artifacts.mjs)
- [dev-cache-targets.mjs](dev/dev-cache-targets.mjs)
- [dev-cache-targets.test.ts](dev/dev-cache-targets.test.ts)
- [dev-environment-animation.mjs](dev/dev-environment-animation.mjs)
- [dev-environment-animation.styles.mjs](dev/dev-environment-animation.styles.mjs)
- [dev-session.mjs](dev/dev-session.mjs)
- [dev-stack-config.mjs](dev/dev-stack-config.mjs)
- [dev-stack-config.test.ts](dev/dev-stack-config.test.ts)
- [dev-ui.mjs](dev/dev-ui.mjs)
- [dev-ui.test.ts](dev/dev-ui.test.ts)
- [dev-with-linode-backend.mjs](dev/dev-with-linode-backend.mjs)
- [dev-with-linode-db.mjs](dev/dev-with-linode-db.mjs)
- [docker-runtime.mjs](dev/docker-runtime.mjs)
- [docker-runtime.test.ts](dev/docker-runtime.test.ts)
- [doctor-machine.mjs](dev/doctor-machine.mjs)
- [focus-workspace.mjs](dev/focus-workspace.mjs)
- [focus-workspace.test.ts](dev/focus-workspace.test.ts)
- [guard-root-install.mjs](dev/guard-root-install.mjs)
- [launcher-delivery-checks.mjs](dev/launcher-delivery-checks.mjs)
- [launcher-delivery-checks.test.ts](dev/launcher-delivery-checks.test.ts)
- [launcher-delivery-manifest.json](dev/launcher-delivery-manifest.json)
- [measure-build-times.mjs](dev/measure-build-times.mjs)
- [next-locks.mjs](dev/next-locks.mjs)
- [next-locks.test.ts](dev/next-locks.test.ts)
- [port-guard.mjs](dev/port-guard.mjs)
- [ports.mjs](dev/ports.mjs)
- [preflight-runtime.mjs](dev/preflight-runtime.mjs)
- [preflight-runtime.test.ts](dev/preflight-runtime.test.ts)
- [prepare-dev-scope.mjs](dev/prepare-dev-scope.mjs)
- [prepare-dev-scope.test.mjs](dev/prepare-dev-scope.test.mjs)
- [print-urls.mjs](dev/print-urls.mjs)
- [qa-frontend-stack.mjs](dev/qa-frontend-stack.mjs)
- [restart-p0-smoke.mjs](dev/restart-p0-smoke.mjs)
- [run-dev-stack.mjs](dev/run-dev-stack.mjs)
- [run-dev-stack.test.ts](dev/run-dev-stack.test.ts)
- [run-next-subapp.mjs](dev/run-next-subapp.mjs)
- [run-root-build.mjs](dev/run-root-build.mjs)
- [run-root-build.test.ts](dev/run-root-build.test.ts)
- [run-root-dev.mjs](dev/run-root-dev.mjs)
- [run-root-dev.test.ts](dev/run-root-dev.test.ts)
- [run-static-server.mjs](dev/run-static-server.mjs)
- [run-turbo-dev.mjs](dev/run-turbo-dev.mjs)
- [run-turbo-task.mjs](dev/run-turbo-task.mjs)
- [run-turbo-task.test.ts](dev/run-turbo-task.test.ts)
- [run-workspace-dev.mjs](dev/run-workspace-dev.mjs)
- [scheduled-main-postgres-backup.mjs](dev/scheduled-main-postgres-backup.mjs)
- [send-test-email.mjs](dev/send-test-email.mjs)
- [send-warmup-email.mjs](dev/send-warmup-email.mjs)
- [setup-local-machine.sh](dev/setup-local-machine.sh)
- [smoke-runtime.mjs](dev/smoke-runtime.mjs)
- [smoke-server-launcher-package.mjs](dev/smoke-server-launcher-package.mjs)
- [smoke-server-launcher-package.test.ts](dev/smoke-server-launcher-package.test.ts)
- [start-docker-crm.sh](dev/start-docker-crm.sh)
- [start-frontend-stack.mjs](dev/start-frontend-stack.mjs)
- [start-redpanda.mjs](dev/start-redpanda.mjs)
- [start-workspace.mjs](dev/start-workspace.mjs)
- [start-workspace.test.ts](dev/start-workspace.test.ts)
- [summarize-server-launcher-log.mjs](dev/summarize-server-launcher-log.mjs)
- [summarize-server-launcher-log.test.ts](dev/summarize-server-launcher-log.test.ts)
- [tail-shell-stack-logs.mjs](dev/tail-shell-stack-logs.mjs)
- [train-animation.mjs](dev/train-animation.mjs)
- [turbo-runner.mjs](dev/turbo-runner.mjs)
- [turbo-runner.test.ts](dev/turbo-runner.test.ts)
- [verify-dev-stack.mjs](dev/verify-dev-stack.mjs)
- [verify-main-postgres-backup.mjs](dev/verify-main-postgres-backup.mjs)
- [verify-root-runtime.mjs](dev/verify-root-runtime.mjs)
- [wsl-optimizer.mjs](dev/wsl-optimizer.mjs)

### [scripts/e2e](e2e/README.md)

Playwright specs and end-to-end test assets.

- [README.md](e2e/README.md)
- [app-shell-master.spec.ts](e2e/app-shell-master.spec.ts)
- [app-shell-route-state.spec.ts](e2e/app-shell-route-state.spec.ts)
- [calendar-integration-smoke.spec.ts](e2e/calendar-integration-smoke.spec.ts)
- [chat-production-smoke.spec.ts](e2e/chat-production-smoke.spec.ts)
- [chat-smoke.spec.ts](e2e/chat-smoke.spec.ts)
- [creative-create.spec.ts](e2e/creative-create.spec.ts)
- [creative-publish.spec.ts](e2e/creative-publish.spec.ts)
- [creative-smoke.spec.ts](e2e/creative-smoke.spec.ts)
- [crm-launch.spec.ts](e2e/crm-launch.spec.ts)
- [finance-live-backend-smoke.spec.ts](e2e/finance-live-backend-smoke.spec.ts)
- [finance-smoke.spec.ts](e2e/finance-smoke.spec.ts)
- [launchpad-visual.spec.ts](e2e/launchpad-visual.spec.ts)
- [legal-production-smoke.spec.ts](e2e/legal-production-smoke.spec.ts)
- [offline-mode.spec.ts](e2e/offline-mode.spec.ts)
- [project-management-smoke.spec.ts](e2e/project-management-smoke.spec.ts)
- [public-auth-smoke.spec.ts](e2e/public-auth-smoke.spec.ts)
- [public-frontend-accessibility.spec.ts](e2e/public-frontend-accessibility.spec.ts)
- [public-frontend-screenshot.spec.ts](e2e/public-frontend-screenshot.spec.ts)
- [sandbox-smoke.spec.ts](e2e/sandbox-smoke.spec.ts)
- [solar-product-handoff.spec.ts](e2e/solar-product-handoff.spec.ts)
- [workflow-builder.spec.ts](e2e/workflow-builder.spec.ts)

### [scripts/environment](environment/README.md)

Environment contract helpers and checks used by root validation scripts.

- [check-env-contract.mjs](environment/check-env-contract.mjs)
- [check-env-contract.test.mjs](environment/check-env-contract.test.mjs)
- [env-doctor.mjs](environment/env-doctor.mjs)
- [env-runtime.mjs](environment/env-runtime.mjs)
- [generate-env-contracts.mjs](environment/generate-env-contracts.mjs)
- [probe-env-presence.mjs](environment/probe-env-presence.mjs)
- [run-with-env.mjs](environment/run-with-env.mjs)

### [scripts/finance](finance/README.md)

Finance ingestion and transformation helpers.

- [README.md](finance/README.md)
- [adapt-raw-export.ts](finance/adapt-raw-export.ts)
- [ingest-snapshot.test.ts](finance/ingest-snapshot.test.ts)
- [ingest-snapshot.ts](finance/ingest-snapshot.ts)
- [raw-export.sample.json](finance/raw-export.sample.json)
- [scheduled-ingestion.test.ts](finance/scheduled-ingestion.test.ts)
- [scheduled-ingestion.ts](finance/scheduled-ingestion.ts)
- [snapshot-adapter.test.ts](finance/snapshot-adapter.test.ts)
- [snapshot-adapter.ts](finance/snapshot-adapter.ts)

### [scripts/import](import/README.md)

Migration and import pack runners. Scripts default to dry-run mode unless explicitly executed.

- [README.md](import/README.md)
- [run-import-packs.mjs](import/run-import-packs.mjs)

### [scripts/language](language/README.md)

Language page-view helpers that inspect submitted URLs and write local CRM-formatted language reports.

- [README.md](language/README.md)
- [page-view.mjs](language/page-view.mjs)

### [scripts/location](location/README.md)

Location page-view helpers that can inspect submitted URLs, read first-party event exports, and optionally write CRM locations.

- [README.md](location/README.md)
- [page-view.mjs](location/page-view.mjs)

### [scripts/offer](offer/README.md)

Offer page-view helpers that can inspect submitted URLs, read first-party event exports, and optionally write CRM offers.

- [README.md](offer/README.md)
- [page-view.mjs](offer/page-view.mjs)

### [scripts/perf](perf/README.md)

Performance measurement and profiling helpers.

- [benchmark-hotspots.cjs](perf/benchmark-hotspots.cjs)

### [scripts/property](property/README.md)

Property page research helpers that can inspect submitted listing URLs, read first-party event exports, and optionally write CRM properties.

- [README.md](property/README.md)
- [page-view.mjs](property/page-view.mjs)

### [scripts/quality](quality/README.md)

Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags.

- [README.md](quality/README.md)
- [agent-hardening-check.cjs](quality/agent-hardening-check.cjs)
- [app-service-boundary-baseline.json](quality/app-service-boundary-baseline.json)
- [backend-boundary-allowlist.json](quality/backend-boundary-allowlist.json)
- [boundaries-allowlist.json](quality/boundaries-allowlist.json)
- [check-accessible-tokens.mjs](quality/check-accessible-tokens.mjs)
- [check-app-service-boundaries.mjs](quality/check-app-service-boundaries.mjs)
- [check-app-shell-data-readiness.mjs](quality/check-app-shell-data-readiness.mjs)
- [check-app-shell-data-readiness.test.mjs](quality/check-app-shell-data-readiness.test.mjs)
- [check-applied-migration-edits.mjs](quality/check-applied-migration-edits.mjs)
- [check-asset-storage.mjs](quality/check-asset-storage.mjs)
- [check-backend-action-inventory.mjs](quality/check-backend-action-inventory.mjs)
- [check-backend-boundaries.mjs](quality/check-backend-boundaries.mjs)
- [check-backend-sitemap.mjs](quality/check-backend-sitemap.mjs)
- [check-biome-format-changed.mjs](quality/check-biome-format-changed.mjs)
- [check-boundaries-yml.mjs](quality/check-boundaries-yml.mjs)
- [check-boundaries.mjs](quality/check-boundaries.mjs)
- [check-build-time-plan.mjs](quality/check-build-time-plan.mjs)
- [check-content-schemas.mjs](quality/check-content-schemas.mjs)
- [check-crm-end-to-end.mjs](quality/check-crm-end-to-end.mjs)
- [check-crm-launch-readiness.mjs](quality/check-crm-launch-readiness.mjs)
- [check-device-surfaces.mjs](quality/check-device-surfaces.mjs)
- [check-device-surfaces.test.ts](quality/check-device-surfaces.test.ts)
- [check-disk-budget.mjs](quality/check-disk-budget.mjs)
- [check-finance-card-runtime-proof.mjs](quality/check-finance-card-runtime-proof.mjs)
- [check-flyway-applied-migrations.mjs](quality/check-flyway-applied-migrations.mjs)
- [check-git-hygiene.mjs](quality/check-git-hygiene.mjs)
- [check-github-actions-required-checks.mjs](quality/check-github-actions-required-checks.mjs)
- [check-identity-surface.mjs](quality/check-identity-surface.mjs)
- [check-large-files.mjs](quality/check-large-files.mjs)
- [check-memory.mjs](quality/check-memory.mjs)
- [check-no-foreign-artifacts.mjs](quality/check-no-foreign-artifacts.mjs)
- [check-objects.mjs](quality/check-objects.mjs)
- [check-package-build-policy.mjs](quality/check-package-build-policy.mjs)
- [check-package-inventory.mjs](quality/check-package-inventory.mjs)
- [check-permission-catalog.mjs](quality/check-permission-catalog.mjs)
- [check-postcss-config-variants.mjs](quality/check-postcss-config-variants.mjs)
- [check-projects-google-oauth-readiness.mjs](quality/check-projects-google-oauth-readiness.mjs)
- [check-projects-launch-readiness.mjs](quality/check-projects-launch-readiness.mjs)
- [check-projects-launch-readiness.test.ts](quality/check-projects-launch-readiness.test.ts)
- [check-readme-links.mjs](quality/check-readme-links.mjs)
- [check-readmes.mjs](quality/check-readmes.mjs)
- [check-repo-metadata.mjs](quality/check-repo-metadata.mjs)
- [check-repo-structure.mjs](quality/check-repo-structure.mjs)
- [check-rls-policy-coverage.mjs](quality/check-rls-policy-coverage.mjs)
- [check-role-bundle-permissions.mjs](quality/check-role-bundle-permissions.mjs)
- [check-scripts.mjs](quality/check-scripts.mjs)
- [check-secret-hygiene.mjs](quality/check-secret-hygiene.mjs)
- [check-service-require-paths.mjs](quality/check-service-require-paths.mjs)
- [check-telephony-p0-safety.mjs](quality/check-telephony-p0-safety.mjs)
- [clean-bloat.mjs](quality/clean-bloat.mjs)
- [clean-build-node-modules.mjs](quality/clean-build-node-modules.mjs)
- [content-schema-changelog.mjs](quality/content-schema-changelog.mjs)
- [full-ga-api-ownership-list.mjs](quality/full-ga-api-ownership-list.mjs)
- [full-ga-api-ownership-list.test.ts](quality/full-ga-api-ownership-list.test.ts)
- [full-ga-backend-controller-list.mjs](quality/full-ga-backend-controller-list.mjs)
- [full-ga-backend-controller-list.test.ts](quality/full-ga-backend-controller-list.test.ts)
- [full-ga-contract-test-matrix.mjs](quality/full-ga-contract-test-matrix.mjs)
- [full-ga-contract-test-matrix.test.ts](quality/full-ga-contract-test-matrix.test.ts)
- [full-ga-fallback-inventory.mjs](quality/full-ga-fallback-inventory.mjs)
- [full-ga-fallback-inventory.test.ts](quality/full-ga-fallback-inventory.test.ts)
- [full-ga-mobile-smoke-list.mjs](quality/full-ga-mobile-smoke-list.mjs)
- [full-ga-mobile-smoke-list.test.ts](quality/full-ga-mobile-smoke-list.test.ts)
- [full-ga-route-smoke-list.mjs](quality/full-ga-route-smoke-list.mjs)
- [full-ga-route-smoke-list.test.ts](quality/full-ga-route-smoke-list.test.ts)
- [full-ga-source-fallback-audit.mjs](quality/full-ga-source-fallback-audit.mjs)
- [full-ga-source-fallback-audit.test.ts](quality/full-ga-source-fallback-audit.test.ts)
- [generate-niche-client-optimization-report.mjs](quality/generate-niche-client-optimization-report.mjs)
- [generate-release-sbom.mjs](quality/generate-release-sbom.mjs)
- [generate-rls-policy-baseline.mjs](quality/generate-rls-policy-baseline.mjs)
- [repo-structure-baseline.json](quality/repo-structure-baseline.json)
- [report-asset-storage.mjs](quality/report-asset-storage.mjs)
- [report-github-actions-runtime.mjs](quality/report-github-actions-runtime.mjs)
- [report-public-asset-readiness.mjs](quality/report-public-asset-readiness.mjs)
- [root-script-matrix.mjs](quality/root-script-matrix.mjs)
- [root-script-matrix.test.ts](quality/root-script-matrix.test.ts)
- [run-app-qa.mjs](quality/run-app-qa.mjs)
- [run-crm-e2e-stack.mjs](quality/run-crm-e2e-stack.mjs)
- [run-qa-fast.mjs](quality/run-qa-fast.mjs)
- [run-qa.mjs](quality/run-qa.mjs)
- [run-wcag-audit.mjs](quality/run-wcag-audit.mjs)
- [script-inventory.mjs](quality/script-inventory.mjs)
- [script-inventory.test.ts](quality/script-inventory.test.ts)
- [service-workspace-runner.mjs](quality/service-workspace-runner.mjs)
- [service-workspace-runner.test.ts](quality/service-workspace-runner.test.ts)
- [smoke-subapp-responsive.mjs](quality/smoke-subapp-responsive.mjs)
- [smoke-workspace-routes.mjs](quality/smoke-workspace-routes.mjs)
- [sync-tool-readmes.mjs](quality/sync-tool-readmes.mjs)
- [validate-chat-webhook-contract.mjs](quality/validate-chat-webhook-contract.mjs)

### [scripts/repo](repo/README.md)

Repository metadata, manifest, and app discovery helpers.

- [cli.mjs](repo/cli.mjs)

### [scripts/shared](shared/README.md)

Reusable process and workspace helpers.

- [README.md](shared/README.md)
- [data-authority.mjs](shared/data-authority.mjs)
- [delete-path-guard.mjs](shared/delete-path-guard.mjs)
- [exit-codes.mjs](shared/exit-codes.mjs)
- [exit-codes.test.ts](shared/exit-codes.test.ts)
- [page-view-helpers.mjs](shared/page-view-helpers.mjs)
- [process-utils.mjs](shared/process-utils.mjs)
- [script-descriptions.mjs](shared/script-descriptions.mjs)
- [workspace-map.mjs](shared/workspace-map.mjs)

### [scripts/source](source/README.md)

Source page-view helpers that can inspect submitted URLs, read first-party event exports, and optionally write CRM sources.

- [README.md](source/README.md)
- [page-view.mjs](source/page-view.mjs)

### [scripts/testing](testing/README.md)

Test planner and Playwright configuration.

- [README.md](testing/README.md)
- [check-coverage-threshold.mjs](testing/check-coverage-threshold.mjs)
- [e2e-runtime.test.ts](testing/e2e-runtime.test.ts)
- [e2e-runtime.ts](testing/e2e-runtime.ts)
- [playwright.app-shell.config.ts](testing/playwright.app-shell.config.ts)
- [playwright.calendar.config.ts](testing/playwright.calendar.config.ts)
- [playwright.chat.config.ts](testing/playwright.chat.config.ts)
- [playwright.creative-create.config.ts](testing/playwright.creative-create.config.ts)
- [playwright.creative-publish.config.ts](testing/playwright.creative-publish.config.ts)
- [playwright.creative.config.ts](testing/playwright.creative.config.ts)
- [playwright.crm.config.ts](testing/playwright.crm.config.ts)
- [playwright.finance-live.config.ts](testing/playwright.finance-live.config.ts)
- [playwright.finance.config.ts](testing/playwright.finance.config.ts)
- [playwright.launchpad-visual.config.ts](testing/playwright.launchpad-visual.config.ts)
- [playwright.legal-staging.config.ts](testing/playwright.legal-staging.config.ts)
- [playwright.offline.config.ts](testing/playwright.offline.config.ts)
- [playwright.projects.config.ts](testing/playwright.projects.config.ts)
- [playwright.public-frontend.config.ts](testing/playwright.public-frontend.config.ts)
- [playwright.sandbox.config.ts](testing/playwright.sandbox.config.ts)
- [playwright.solar-product-handoff.config.ts](testing/playwright.solar-product-handoff.config.ts)
- [playwright.workflow-builder.config.ts](testing/playwright.workflow-builder.config.ts)
- [run-e2e-all.mjs](testing/run-e2e-all.mjs)
- [test-changed.mjs](testing/test-changed.mjs)
- [test-changed.test.ts](testing/test-changed.test.ts)

### [scripts/tools](tools/README.md)

Quality orchestration and repository utility wrappers.

- [check-internal-sip-p2-readiness.mjs](tools/check-internal-sip-p2-readiness.mjs)
- [lint.mjs](tools/lint.mjs)
- [migrate-vite-to-next.mjs](tools/migrate-vite-to-next.mjs)
- [script-inventory.mjs](tools/script-inventory.mjs)
- [script-test-index.mjs](tools/script-test-index.mjs)
- [site-breakdown.mjs](tools/site-breakdown.mjs)
- [site-breakdown.test.mjs](tools/site-breakdown.test.mjs)
- [telephony-call-trace.mjs](tools/telephony-call-trace.mjs)

## Workspace Package Scripts

| Kind | Workspace Count | Script Count |
| --- | ---: | ---: |
| Apps | 89 | 424 |
| Services | 26 | 173 |

### Apps

| Workspace | Path | Script Count |
| --- | --- | ---: |
| `@wa-aas/content-audiences` | `apps/app-shell-app/content/audiences` | 1 |
| `@wa-aas/content-campaigns` | `apps/app-shell-app/content/campaigns` | 1 |
| `@wa-aas/content-chat` | `apps/app-shell-app/content/chat` | 2 |
| `@wa-aas/content-creative-assets` | `apps/app-shell-app/content/creative-assets` | 1 |
| `@wa-aas/content-decks` | `apps/app-shell-app/content/decks` | 1 |
| `@wa-aas/content-documents` | `apps/app-shell-app/content/documents` | 1 |
| `@wa-aas/content-email-templates` | `apps/app-shell-app/content/email-templates` | 5 |
| `@wa-aas/content-finance` | `apps/app-shell-app/content/finance` | 1 |
| `@wa-aas/content-integrations` | `apps/app-shell-app/content/integrations` | 2 |
| `@wa-aas/content-landers` | `apps/app-shell-app/content/landers` | 1 |
| `@wa-aas/content-lead-magnets` | `apps/app-shell-app/content/lead-magnets` | 1 |
| `@wa-aas/content-notifications` | `apps/app-shell-app/content/notifications` | 1 |
| `@wa-aas/content-offers` | `apps/app-shell-app/content/offers` | 1 |
| `@wa-aas/content-outbound` | `apps/app-shell-app/content/outbound` | 1 |
| `@wa-aas/content-paid-traffic` | `apps/app-shell-app/content/paid-traffic` | 1 |
| `@wa-aas/content-posts` | `apps/app-shell-app/content/posts` | 1 |
| `@wa-aas/content-projects` | `apps/app-shell-app/content/projects` | 1 |
| `@wa-aas/content-research` | `apps/app-shell-app/content/research` | 1 |
| `@wa-aas/content-schema-core` | `apps/app-shell-app/content/schema-core` | 1 |
| `@wa-aas/content-site-templates` | `apps/app-shell-app/content/site-templates` | 2 |
| `@wa-aas/content-templates` | `apps/app-shell-app/content/templates` | 1 |
| `@wa-aas/content-tracking` | `apps/app-shell-app/content/tracking` | 3 |
| `@wa-aas/content-workflows` | `apps/app-shell-app/content/workflows` | 1 |
| `mobile-app` | `apps/app-shell-app/mobile-app/src/app` | 6 |
| `@wa-aas/model-inventory` | `apps/app-shell-app/model-inventory` | 13 |
| `@wa-aas/app-shell` | `apps/app-shell-app/platform/app-shell` | 1 |
| `@wa-aas/app-shell-sdk` | `apps/app-shell-app/platform/app-shell-sdk` | 2 |
| `@wa-aas/contracts` | `apps/app-shell-app/platform/contracts` | 2 |
| `@wa-aas/control-plane-services` | `apps/app-shell-app/platform/control-plane-services` | 2 |
| `@wa-aas/public-ui` | `apps/app-shell-app/platform/public-ui` | 2 |
| `@wa-aas/realtime` | `apps/app-shell-app/platform/realtime` | 1 |
| `@wa-aas/static-server` | `apps/app-shell-app/platform/static-server` | 4 |
| `@wa-aas/ui` | `apps/app-shell-app/platform/ui` | 2 |
| `@wa-aas/workspace-ui` | `apps/app-shell-app/platform/workspace-ui` | 2 |
| `app-shell-app` | `apps/app-shell-app/src/app` | 20 |
| `@wa-aas/next-app-shell-next-68-controller` | `apps/app-shell-app/src/app/components/controller/docs/standalone` | 4 |
| `chat-app` | `apps/chat-app/src/app` | 16 |
| `creative-app` | `apps/creative-app/src/app` | 17 |
| `@wa-aas/next-creative-app-xx-and-4-creative-manager-plugin-figma` | `apps/creative-app/XX.&4. Creative Manager Plugin - Figma` | 4 |
| `@wa-aas/next-creative-app-xx-and-5-creative-management-plugin-video` | `apps/creative-app/XX.&5. Creative Management - Plugin - Video` | 4 |
| `crm-tool` | `apps/crm-app` | 21 |
| `crm-tool` | `apps/crm-app/src/app` | 21 |
| `bookwithbenji` | `apps/customer-success-app/Active/bookwithbenji` | 4 |
| `leadcarvan` | `apps/customer-success-app/Active/leadcarvan` | 4 |
| `oneandonlybenji` | `apps/customer-success-app/Active/oneandonlybenji` | 4 |
| `front-end` | `apps/customer-success-app/Active/wa-aas` | 8 |
| `front-end-astro` | `apps/customer-success-app/Active/wa-aas/src` | 6 |
| `front-end` | `apps/customer-success-app/Active/wa-aas/src/app` | 10 |
| `@wa-aas/template-integrated-factoring` | `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring` | 4 |
| `@wa-aas/template-cabinet-maker` | `apps/customer-success-app/Active/wa-aas/templates/Template - Cabinet Maker` | 4 |
| `@wa-aas/template-digital-product` | `apps/customer-success-app/Active/wa-aas/templates/Template - Digital Product` | 4 |
| `@wa-aas/template-electrician` | `apps/customer-success-app/Active/wa-aas/templates/Template - Electrician` | 4 |
| `@wa-aas/template-hvac` | `apps/customer-success-app/Active/wa-aas/templates/Template - HVAC` | 4 |
| `@wa-aas/template-landscaping` | `apps/customer-success-app/Active/wa-aas/templates/Template - Landscaping` | 4 |
| `@wa-aas/template-ma-advisory` | `apps/customer-success-app/Active/wa-aas/templates/Template - M&A` | 4 |
| `@wa-aas/template-plumbing` | `apps/customer-success-app/Active/wa-aas/templates/Template - Plumbing` | 4 |
| `@wa-aas/template-real-estate` | `apps/customer-success-app/Active/wa-aas/templates/Template - Real Estate` | 4 |
| `@wa-aas/template-roofing` | `apps/customer-success-app/Active/wa-aas/templates/Template - Roofing` | 4 |
| `@wa-aas/template-solar` | `apps/customer-success-app/Active/wa-aas/templates/Template - Solar` | 4 |
| `@wa-aas/template-supplement` | `apps/customer-success-app/Active/wa-aas/templates/Template - Suppliment` | 4 |
| `yourhvacinfo` | `apps/customer-success-app/Active/yourhvacinfo` | 4 |
| `yoursolarinfo` | `apps/customer-success-app/Active/yoursolarinfo` | 4 |
| `customer-success` | `apps/customer-success-app/src/app` | 14 |
| `finance-app` | `apps/finance-app/src/app` | 17 |
| `Game - Auction` | `apps/game-app/game/Game - Auction` | 2 |
| `Game - game` | `apps/game-app/game/Game - game` | 2 |
| `Game - Loadout` | `apps/game-app/game/Game - Loadout` | 2 |
| `Game - Map/ Inventory/ Guild` | `apps/game-app/game/Game - Map_ Inventory_ Guild` | 2 |
| `@figma/my-make-file` | `apps/game-app/game/Game - Vehicle` | 2 |
| `@figma/my-make-file` | `apps/game-app/game/Genshin Impact TCG (Community)` | 2 |
| `game` | `apps/game-app/src/app` | 10 |
| `legal-app` | `apps/legal-app/src/app` | 14 |
| `product-app` | `apps/product-app/src/app` | 17 |
| `@figma/my-make-file` | `apps/product-app/templates/Project - Integrated Factoring` | 6 |
| `@figma/my-make-file` | `apps/product-app/templates/Template - Cabinet Maker` | 2 |
| `@figma/my-make-file` | `apps/product-app/templates/Template - Digital Product` | 2 |
| `@figma/my-make-file` | `apps/product-app/templates/Template - Electrician` | 2 |
| `@figma/my-make-file` | `apps/product-app/templates/Template - HVAC` | 2 |
| `@figma/my-make-file` | `apps/product-app/templates/Template - Landscaping` | 2 |
| `@figma/my-make-file` | `apps/product-app/templates/Template - M&A` | 2 |
| `@figma/my-make-file` | `apps/product-app/templates/Template - Plumbing` | 2 |
| `@figma/my-make-file` | `apps/product-app/templates/Template - Real Estate` | 2 |
| `@figma/my-make-file` | `apps/product-app/templates/Template - Roofing` | 2 |
| `@figma/my-make-file` | `apps/product-app/templates/Template - Solar` | 2 |
| `@figma/my-make-file` | `apps/product-app/templates/Template - Suppliment` | 2 |
| `project-management` | `apps/project-management-app/src/app` | 17 |
| `server-launcher` | `server-launcher/src/app` | 6 |
| `@wa-aas/local-codebase-assistant` | `apps/tech-app/local-codebase-assistant` | 4 |
| `tech` | `apps/tech-app/src/app` | 17 |

#### `@wa-aas/content-audiences`

Path: `apps/app-shell-app/content/audiences`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-campaigns`

Path: `apps/app-shell-app/content/campaigns`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-chat`

Path: `apps/app-shell-app/content/chat`

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-creative-assets`

Path: `apps/app-shell-app/content/creative-assets`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-decks`

Path: `apps/app-shell-app/content/decks`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-documents`

Path: `apps/app-shell-app/content/documents`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-email-templates`

Path: `apps/app-shell-app/content/email-templates`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Email

| Script | Command |
| --- | --- |
| `email:dev` | `email dev` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

##### Other

| Script | Command |
| --- | --- |
| `render:cli` | `bun run src/cli.ts` |

#### `@wa-aas/content-finance`

Path: `apps/app-shell-app/content/finance`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-integrations`

Path: `apps/app-shell-app/content/integrations`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Other

| Script | Command |
| --- | --- |
| `generate:credential-matrix` | `node scripts/generate-credential-matrix.mjs` |

#### `@wa-aas/content-landers`

Path: `apps/app-shell-app/content/landers`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-lead-magnets`

Path: `apps/app-shell-app/content/lead-magnets`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-notifications`

Path: `apps/app-shell-app/content/notifications`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-offers`

Path: `apps/app-shell-app/content/offers`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-outbound`

Path: `apps/app-shell-app/content/outbound`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-paid-traffic`

Path: `apps/app-shell-app/content/paid-traffic`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-posts`

Path: `apps/app-shell-app/content/posts`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-projects`

Path: `apps/app-shell-app/content/projects`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-research`

Path: `apps/app-shell-app/content/research`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-schema-core`

Path: `apps/app-shell-app/content/schema-core`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-site-templates`

Path: `apps/app-shell-app/content/site-templates`

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-templates`

Path: `apps/app-shell-app/content/templates`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-tracking`

Path: `apps/app-shell-app/content/tracking`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Other

| Script | Command |
| --- | --- |
| `check-platform-event-catalog` | `node ./scripts/generate-platform-event-catalog.mjs --check` |
| `generate-platform-event-catalog` | `node ./scripts/generate-platform-event-catalog.mjs` |

#### `@wa-aas/content-workflows`

Path: `apps/app-shell-app/content/workflows`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `mobile-app`

Path: `apps/app-shell-app/mobile-app/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `node_modules/.bin/expo export --platform all --output-dir dist` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `node_modules/.bin/expo start` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `node_modules/.bin/tsc --noEmit` |

##### Other

| Script | Command |
| --- | --- |
| `android` | `node_modules/.bin/expo start --android` |
| `ios` | `node_modules/.bin/expo start --ios` |
| `web` | `node_modules/.bin/expo start --web` |

#### `@wa-aas/model-inventory`

Path: `apps/app-shell-app/model-inventory`

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src/*.test.mjs` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Audit

| Script | Command |
| --- | --- |
| `audit:all` | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-all.ts` |
| `audit:data-sources` | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-app-data-inventory.ts -- --all-apps` |
| `audit:design-tokens` | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-design-tokenization.ts` |
| `audit:design-tokens:experience` | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-design-tokenization-by-experience.ts` |
| `audit:entities` | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-cross-app-entities.ts -- --all-apps` |
| `audit:imports` | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-js-imports.ts` |
| `audit:priorities` | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-app-improvement-priorities.ts` |
| `audit:route-data` | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-route-data-coverage.ts -- --all-apps` |
| `audit:ui-components` | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-ui-components.ts -- --all-apps` |

##### Other

| Script | Command |
| --- | --- |
| `inventory:mocks` | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/inventory-potential-mocks.ts -- --all-apps` |
| `inventory:models` | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/model-extractor/index.ts -- --all-apps` |

#### `@wa-aas/app-shell`

Path: `apps/app-shell-app/platform/app-shell`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/app-shell-sdk`

Path: `apps/app-shell-app/platform/app-shell-sdk`

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/contracts`

Path: `apps/app-shell-app/platform/contracts`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.cjs` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/control-plane-services`

Path: `apps/app-shell-app/platform/control-plane-services`

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/public-ui`

Path: `apps/app-shell-app/platform/public-ui`

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/realtime`

Path: `apps/app-shell-app/platform/realtime`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/static-server`

Path: `apps/app-shell-app/platform/static-server`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

##### Other

| Script | Command |
| --- | --- |
| `serve` | `bun run src/server.ts` |

#### `@wa-aas/ui`

Path: `apps/app-shell-app/platform/ui`

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test package-contract.test.ts` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/workspace-ui`

Path: `apps/app-shell-app/platform/workspace-ui`

##### Build

| Script | Command |
| --- | --- |
| `build:types` | `tsc -p tsconfig.json --declaration --emitDeclarationOnly --noEmit false --rootDir src --outDir dist` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `app-shell-app`

Path: `apps/app-shell-app/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `node ../../scripts/run-next.mjs build` |
| `build:ci` | `node ../../scripts/run-next.mjs build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../../../scripts/dev/run-workspace-dev.mjs shell` |
| `dev:raw` | `node ./dev.mjs` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `node ../../scripts/run-next.mjs start` |
| `start:ci` | `node ../../scripts/run-next.mjs start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit --incremental false` |

##### Database

| Script | Command |
| --- | --- |
| `db:generate` | `drizzle-kit generate` |
| `db:migrate` | `drizzle-kit migrate` |
| `db:push` | `drizzle-kit push` |
| `db:studio` | `drizzle-kit studio` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint --vcs-enabled=true --vcs-use-ignore-file=true --vcs-root=../../../.. .` |
| `lint:fix` | `biome lint --vcs-enabled=true --vcs-use-ignore-file=true --vcs-root=../../../.. --write .` |

##### Other

| Script | Command |
| --- | --- |
| `healthcheck` | `bun ../../scripts/healthcheck.mjs` |
| `clean:next-locks` | `node ../../scripts/clear-stale-next-locks.mjs` |
| `docker:dev` | `docker compose -f ../../../../compose.yaml --profile platform --profile backend --profile shell up --build app-shell` |
| `docker:down` | `docker compose -f ../../../../compose.yaml down` |
| `env:dev` | `node ../../../../scripts/dev/ports.mjs shell-env dev` |
| `env:prod` | `node ../../../../scripts/dev/ports.mjs shell-env prod` |

#### `@wa-aas/next-app-shell-next-68-controller`

Path: `apps/app-shell-app/src/app/components/controller/docs/standalone`

##### Build

| Script | Command |
| --- | --- |
| `build` | `next build --webpack` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `next dev --webpack` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `next start` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `chat-app`

Path: `apps/chat-app/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat build` |
| `build:ci` | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-workspace-dev.mjs chat` |
| `dev:raw` | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat start` |
| `start:ci` | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test .` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Database

| Script | Command |
| --- | --- |
| `db:generate` | `drizzle-kit generate` |
| `db:migrate` | `drizzle-kit migrate` |
| `db:push` | `drizzle-kit push` |
| `db:studio` | `drizzle-kit studio` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

##### Other

| Script | Command |
| --- | --- |
| `import:airtable-chat` | `node ../../scripts/import-airtable-chat-data.mjs` |
| `schema:postgres` | `node ../../scripts/generate-postgres-schema-pack.mjs` |

#### `creative-app`

Path: `apps/creative-app/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../../../scripts/dev/run-next-subapp.mjs creative build` |
| `build:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs creative build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../../../scripts/dev/run-workspace-dev.mjs creative` |
| `dev:raw` | `bun ../../../../scripts/dev/run-next-subapp.mjs creative dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../../../scripts/dev/run-next-subapp.mjs creative start` |
| `start:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs creative start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test .` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Database

| Script | Command |
| --- | --- |
| `db:generate` | `drizzle-kit generate` |
| `db:migrate` | `drizzle-kit migrate` |
| `db:push` | `drizzle-kit push` |
| `db:studio` | `drizzle-kit studio` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

##### Other

| Script | Command |
| --- | --- |
| `schema:postgres` | `node ../../scripts/generate-postgres-schema-pack.mjs` |
| `seed:postgres` | `bun ../../scripts/seed-postgres.ts` |
| `sync:client-success-sites` | `bun run ../../scripts/sync-client-success-sites.ts` |

#### `@wa-aas/next-creative-app-xx-and-4-creative-manager-plugin-figma`

Path: `apps/creative-app/XX.&4. Creative Manager Plugin - Figma`

##### Build

| Script | Command |
| --- | --- |
| `build` | `next build --webpack` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `next dev --webpack` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `next start` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/next-creative-app-xx-and-5-creative-management-plugin-video`

Path: `apps/creative-app/XX.&5. Creative Management - Plugin - Video`

##### Build

| Script | Command |
| --- | --- |
| `build` | `next build --webpack` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `next dev --webpack` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `next start` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `crm-tool`

Path: `apps/crm-app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../scripts/dev/run-next-subapp.mjs crm build` |
| `build:ci` | `bun ../../scripts/dev/run-next-subapp.mjs crm build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../scripts/dev/run-workspace-dev.mjs crm` |
| `dev:raw` | `bun ../../scripts/dev/run-next-subapp.mjs crm dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../scripts/dev/run-next-subapp.mjs crm start` |
| `start:ci` | `bun ../../scripts/dev/run-next-subapp.mjs crm start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun run --cwd src/app test` |
| `test:production` | `bun run --cwd src/app test:production` |
| `test:readiness` | `bun run --cwd src/app test:readiness` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `bun run --cwd src/app check-types` |

##### Database

| Script | Command |
| --- | --- |
| `db:generate` | `drizzle-kit generate` |
| `db:migrate` | `drizzle-kit migrate` |
| `db:push` | `drizzle-kit push` |
| `db:studio` | `drizzle-kit studio` |

##### Quality

| Script | Command |
| --- | --- |
| `quality:production` | `bun run --cwd src/app quality:production` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `bun run --cwd src/app lint` |
| `lint:fix` | `bun run --cwd src/app lint:fix` |

##### Other

| Script | Command |
| --- | --- |
| `crm:class-audit` | `node ./scripts/check-crm-classes.mjs` |
| `crm:tooltip-audit` | `node ./scripts/check-crm-tooltips.mjs` |
| `crm:tooltip-refactor` | `node ./scripts/refactor-crm-tooltips.mjs` |
| `schema:postgres` | `node ./scripts/generate-postgres-schema-pack.mjs` |

#### `crm-tool`

Path: `apps/crm-app/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../../../scripts/dev/run-next-subapp.mjs crm build` |
| `build:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs crm build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../../../scripts/dev/run-workspace-dev.mjs crm` |
| `dev:raw` | `bun ../../../../scripts/dev/run-next-subapp.mjs crm dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../../../scripts/dev/run-next-subapp.mjs crm start` |
| `start:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs crm start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun run test:production` |
| `test:production` | `bun run lint && bun run check-types && bun run test:readiness` |
| `test:readiness` | `bun test crm-alpha-readiness.test.ts crm-production-scope.test.ts crm-rollout.test.ts crm-backend-parity.test.ts crm-data-ownership.test.ts crm-production-real-data.test.ts crm-token-usage.test.ts crm-ux-hardening.test.ts crm-production-readiness.test.ts crm-operational-observability.test.ts crm-entity-registry.test.ts crm-route-manifest.test.ts features/crm-core/api.test.ts features/crm-core/dev-auth.test.ts features/crm-core/workspace-writes-api.test.ts features/people/hooks/useCrmEnrichmentMutations.test.ts features/ops/pages/integrations-page-logic.test.ts` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Database

| Script | Command |
| --- | --- |
| `db:generate` | `drizzle-kit generate` |
| `db:migrate` | `drizzle-kit migrate` |
| `db:push` | `drizzle-kit push` |
| `db:studio` | `drizzle-kit studio` |

##### Quality

| Script | Command |
| --- | --- |
| `quality:production` | `bun run test:production && bun run build:ci` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

##### Other

| Script | Command |
| --- | --- |
| `crm:class-audit` | `node ../../scripts/check-crm-classes.mjs` |
| `crm:tooltip-audit` | `node ../../scripts/check-crm-tooltips.mjs` |
| `crm:tooltip-refactor` | `node ../../scripts/refactor-crm-tooltips.mjs` |
| `schema:postgres` | `node ../../scripts/generate-postgres-schema-pack.mjs` |

#### `bookwithbenji`

Path: `apps/customer-success-app/Active/bookwithbenji`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4321` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview` |

#### `leadcarvan`

Path: `apps/customer-success-app/Active/leadcarvan`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4321` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview` |

#### `oneandonlybenji`

Path: `apps/customer-success-app/Active/oneandonlybenji`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4321` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview` |

#### `front-end`

Path: `apps/customer-success-app/Active/wa-aas`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../scripts/dev/run-next-subapp.mjs front-end build` |
| `build:ci` | `bun ../../scripts/dev/run-next-subapp.mjs front-end build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../scripts/dev/run-workspace-dev.mjs front-end` |
| `dev:raw` | `bun ../../scripts/dev/run-next-subapp.mjs front-end dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../scripts/dev/run-next-subapp.mjs front-end start` |
| `start:ci` | `bun ../../scripts/dev/run-next-subapp.mjs front-end start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `front-end-astro`

Path: `apps/customer-success-app/Active/wa-aas/src`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 3000` |
| `dev:raw` | `astro dev --host localhost --port 3000` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `HOST=localhost PORT=3000 node ./dist/server/entry.mjs` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

#### `front-end`

Path: `apps/customer-success-app/Active/wa-aas/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end build` |
| `build:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../../../scripts/dev/run-workspace-dev.mjs front-end` |
| `dev:raw` | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end start` |
| `start:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test --path-ignore-patterns '**/node_modules/**' --path-ignore-patterns '**/_next-build-node_modules-*' .` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

#### `@wa-aas/template-integrated-factoring`

Path: `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4342` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview --host localhost --port 4342` |

#### `@wa-aas/template-cabinet-maker`

Path: `apps/customer-success-app/Active/wa-aas/templates/Template - Cabinet Maker`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4337` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview --host localhost --port 4337` |

#### `@wa-aas/template-digital-product`

Path: `apps/customer-success-app/Active/wa-aas/templates/Template - Digital Product`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4340` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview --host localhost --port 4340` |

#### `@wa-aas/template-electrician`

Path: `apps/customer-success-app/Active/wa-aas/templates/Template - Electrician`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4335` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview --host localhost --port 4335` |

#### `@wa-aas/template-hvac`

Path: `apps/customer-success-app/Active/wa-aas/templates/Template - HVAC`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4333` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview --host localhost --port 4333` |

#### `@wa-aas/template-landscaping`

Path: `apps/customer-success-app/Active/wa-aas/templates/Template - Landscaping`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4336` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview --host localhost --port 4336` |

#### `@wa-aas/template-ma-advisory`

Path: `apps/customer-success-app/Active/wa-aas/templates/Template - M&A`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4339` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview --host localhost --port 4339` |

#### `@wa-aas/template-plumbing`

Path: `apps/customer-success-app/Active/wa-aas/templates/Template - Plumbing`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4334` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview --host localhost --port 4334` |

#### `@wa-aas/template-real-estate`

Path: `apps/customer-success-app/Active/wa-aas/templates/Template - Real Estate`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4338` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview --host localhost --port 4338` |

#### `@wa-aas/template-roofing`

Path: `apps/customer-success-app/Active/wa-aas/templates/Template - Roofing`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4332` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview --host localhost --port 4332` |

#### `@wa-aas/template-solar`

Path: `apps/customer-success-app/Active/wa-aas/templates/Template - Solar`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4331` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview --host localhost --port 4331` |

#### `@wa-aas/template-supplement`

Path: `apps/customer-success-app/Active/wa-aas/templates/Template - Suppliment`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4341` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview --host localhost --port 4341` |

#### `yourhvacinfo`

Path: `apps/customer-success-app/Active/yourhvacinfo`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4322` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview` |

#### `yoursolarinfo`

Path: `apps/customer-success-app/Active/yoursolarinfo`

##### Build

| Script | Command |
| --- | --- |
| `build` | `astro build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `astro dev --host localhost --port 4321` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `astro check` |

##### Other

| Script | Command |
| --- | --- |
| `preview` | `astro preview` |

#### `customer-success`

Path: `apps/customer-success-app/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../../../scripts/dev/run-next-subapp.mjs success build` |
| `build:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs success build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../../../scripts/dev/run-workspace-dev.mjs success` |
| `dev:raw` | `bun ../../../../scripts/dev/run-next-subapp.mjs success dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../../../scripts/dev/run-next-subapp.mjs success start` |
| `start:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs success start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test .` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Database

| Script | Command |
| --- | --- |
| `db:generate` | `drizzle-kit generate` |
| `db:migrate` | `drizzle-kit migrate` |
| `db:push` | `drizzle-kit push` |
| `db:studio` | `drizzle-kit studio` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

#### `finance-app`

Path: `apps/finance-app/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../../../scripts/dev/run-next-subapp.mjs finance build` |
| `build:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs finance build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../../../scripts/dev/run-workspace-dev.mjs finance` |
| `dev:raw` | `bun ../../../../scripts/dev/run-next-subapp.mjs finance dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../../../scripts/dev/run-next-subapp.mjs finance start` |
| `start:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs finance start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test .` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Database

| Script | Command |
| --- | --- |
| `db:generate` | `drizzle-kit generate` |
| `db:migrate` | `drizzle-kit migrate` |
| `db:push` | `drizzle-kit push` |
| `db:studio` | `drizzle-kit studio` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

##### Other

| Script | Command |
| --- | --- |
| `schema:airtable-raw:apply` | `bun ../../scripts/apply-airtable-raw-schema-pack.mjs` |
| `schema:airtable-raw:postgres` | `node ../../scripts/generate-airtable-raw-postgres-pack.mjs` |
| `schema:postgres` | `node ../../scripts/generate-postgres-schema-pack.mjs` |

#### `Game - Auction`

Path: `apps/game-app/game/Game - Auction`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `Game - game`

Path: `apps/game-app/game/Game - game`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `Game - Loadout`

Path: `apps/game-app/game/Game - Loadout`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `Game - Map/ Inventory/ Guild`

Path: `apps/game-app/game/Game - Map_ Inventory_ Guild`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `@figma/my-make-file`

Path: `apps/game-app/game/Game - Vehicle`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `@figma/my-make-file`

Path: `apps/game-app/game/Genshin Impact TCG (Community)`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `game`

Path: `apps/game-app/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../../../scripts/dev/run-next-subapp.mjs game build` |
| `build:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs game build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../../../scripts/dev/run-workspace-dev.mjs game` |
| `dev:raw` | `bun ../../../../scripts/dev/run-next-subapp.mjs game dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../../../scripts/dev/run-next-subapp.mjs game start` |
| `start:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs game start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test .` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

#### `legal-app`

Path: `apps/legal-app/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../../../scripts/dev/run-next-subapp.mjs legal build` |
| `build:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs legal build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../../../scripts/dev/run-workspace-dev.mjs legal` |
| `dev:raw` | `bun ../../../../scripts/dev/run-next-subapp.mjs legal dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../../../scripts/dev/run-next-subapp.mjs legal start` |
| `start:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs legal start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test .` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Database

| Script | Command |
| --- | --- |
| `db:generate` | `drizzle-kit generate` |
| `db:migrate` | `drizzle-kit migrate` |
| `db:push` | `drizzle-kit push` |
| `db:studio` | `drizzle-kit studio` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

#### `product-app`

Path: `apps/product-app/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../../../scripts/dev/run-next-subapp.mjs product build` |
| `build:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs product build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../../../scripts/dev/run-workspace-dev.mjs product` |
| `dev:raw` | `bun ../../../../scripts/dev/run-next-subapp.mjs product dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../../../scripts/dev/run-next-subapp.mjs product start` |
| `start:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs product start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test .` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Database

| Script | Command |
| --- | --- |
| `db:generate` | `drizzle-kit generate` |
| `db:migrate` | `drizzle-kit migrate` |
| `db:push` | `drizzle-kit push` |
| `db:studio` | `drizzle-kit studio` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

##### Other

| Script | Command |
| --- | --- |
| `diagnostics` | `bun ../../scripts/run-product-diagnostics.mjs` |
| `diagnostics:print-cron` | `bun ../../scripts/run-product-diagnostics.mjs --print-cron` |
| `seed:seasonal-offers` | `bun ../../scripts/seed-seasonal-offers.ts` |

#### `@figma/my-make-file`

Path: `apps/product-app/templates/Project - Integrated Factoring`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build && node scripts/prerender-routes.mjs` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

##### Check

| Script | Command |
| --- | --- |
| `check:compliance` | `node scripts/check-compliance-packet.mjs` |

##### Other

| Script | Command |
| --- | --- |
| `smoke` | `playwright test tests/integrated-factoring.smoke.spec.ts --config=playwright.config.ts` |
| `proof:automation` | `node scripts/prove-local-crm-automation.mjs` |
| `smoke:static` | `node scripts/check-integrated-factoring-static.mjs` |

#### `@figma/my-make-file`

Path: `apps/product-app/templates/Template - Cabinet Maker`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `@figma/my-make-file`

Path: `apps/product-app/templates/Template - Digital Product`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `@figma/my-make-file`

Path: `apps/product-app/templates/Template - Electrician`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `@figma/my-make-file`

Path: `apps/product-app/templates/Template - HVAC`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `@figma/my-make-file`

Path: `apps/product-app/templates/Template - Landscaping`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `@figma/my-make-file`

Path: `apps/product-app/templates/Template - M&A`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `@figma/my-make-file`

Path: `apps/product-app/templates/Template - Plumbing`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `@figma/my-make-file`

Path: `apps/product-app/templates/Template - Real Estate`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `@figma/my-make-file`

Path: `apps/product-app/templates/Template - Roofing`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `@figma/my-make-file`

Path: `apps/product-app/templates/Template - Solar`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `@figma/my-make-file`

Path: `apps/product-app/templates/Template - Suppliment`

##### Build

| Script | Command |
| --- | --- |
| `build` | `vite build` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `vite` |

#### `project-management`

Path: `apps/project-management-app/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../../../scripts/dev/run-next-subapp.mjs projects build` |
| `build:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs projects build:ci` |
| `build:scrolls-manifest` | `bun scripts/build-scrolls-manifest.mjs` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../../../scripts/dev/run-workspace-dev.mjs projects` |
| `dev:raw` | `bun ../../../../scripts/dev/run-next-subapp.mjs projects dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../../../scripts/dev/run-next-subapp.mjs projects start` |
| `start:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs projects start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `cd .. && bun test --path-ignore-patterns '**/node_modules/**' --path-ignore-patterns '**/_next-build-node_modules-*' --path-ignore-patterns '**/*.spec.ts' app features` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Database

| Script | Command |
| --- | --- |
| `db:generate` | `drizzle-kit generate` |
| `db:migrate` | `drizzle-kit migrate` |
| `db:push` | `node ../../scripts/guarded-drizzle-push.mjs` |
| `db:studio` | `drizzle-kit studio` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `cd .. && biome lint --files-ignore-unknown=true app/*.ts app/*.tsx app/data app/hooks app/lib app/logic app/memory app/models app/observability app/project_mangement_components app/realtime app/store 'app/[[...path]]' features` |
| `lint:fix` | `cd .. && biome lint --write --files-ignore-unknown=true app/*.ts app/*.tsx app/data app/hooks app/lib app/logic app/memory app/models app/observability app/project_mangement_components app/realtime app/store 'app/[[...path]]' features` |

##### Other

| Script | Command |
| --- | --- |
| `ingest:scrolls-postgres` | `bun scripts/ingest-scrolls-postgres.mjs` |
| `schema:postgres` | `node ../../scripts/generate-postgres-schema-pack.mjs` |

#### `server-launcher`

Path: `server-launcher/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `tsc -p tsconfig.json` |
| `build:win` | `bun run build && electron-builder --win --config electron-builder.json --publish never && bun run smoke:win -- --expect-artifacts` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun run build && electron .` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src/main/launcher-core.test.ts src/renderer/renderer.test.js` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Other

| Script | Command |
| --- | --- |
| `smoke:win` | `bun ../../../scripts/dev/smoke-server-launcher-package.mjs` |

#### `@wa-aas/local-codebase-assistant`

Path: `apps/tech-app/local-codebase-assistant`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Other

| Script | Command |
| --- | --- |
| `ask` | `bun src/cli.ts ask` |
| `index` | `bun src/cli.ts index` |
| `search` | `bun src/cli.ts search` |

#### `tech`

Path: `apps/tech-app/src/app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../../../scripts/dev/run-next-subapp.mjs tech build` |
| `build:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs tech build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../../../scripts/dev/run-workspace-dev.mjs tech` |
| `dev:raw` | `bun ../../../../scripts/dev/run-next-subapp.mjs tech dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../../../scripts/dev/run-next-subapp.mjs tech start` |
| `start:ci` | `bun ../../../../scripts/dev/run-next-subapp.mjs tech start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test .` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Database

| Script | Command |
| --- | --- |
| `db:generate` | `drizzle-kit generate` |
| `db:migrate` | `drizzle-kit migrate` |
| `db:push` | `drizzle-kit push` |
| `db:studio` | `drizzle-kit studio` |

##### Lint

| Script | Command |
| --- | --- |
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

##### Check

| Script | Command |
| --- | --- |
| `check:style-contract` | `bun run ../../scripts/check-style-contract.mjs` |

##### Other

| Script | Command |
| --- | --- |
| `desktop:build` | `bun run build && node ../../../../scripts/desktop/prepare-next-standalone.mjs . && electron-builder --config desktop/electron-builder.json --publish never` |
| `desktop:dev` | `node ../../../../scripts/desktop/run-next-electron-dev.mjs apps/tech-app tech 4123 /tech desktop/main.cjs` |

### Services

| Workspace | Path | Script Count |
| --- | --- | ---: |
| `agent-evals-local` | `services/App-Shell/agent-evals-local` | 11 |
| `model-management` | `services/App-Shell/model-management` | 5 |
| `yarn` | `services/App-Shell/model-management/.gradle-local/yarn/yarn-v1.22.17` | 1 |
| `webApp` | `services/App-Shell/model-management/webApp` | 5 |
| `repo-markdown-ingestor` | `services/App-Shell/repo-markdown-ingestor` | 14 |
| `chat-gateway` | `services/chat/chat-gateway` | 10 |
| `chatgpt-sync-pipeline` | `services/chat/chatgpt-sync-pipeline` | 7 |
| `communication-matrix` | `services/chat/communication-matrix` | 6 |
| `external-mcp-handler` | `services/chat/external-mcp-handler` | 11 |
| `llm-plugin` | `services/chat/llm-plugin` | 7 |
| `design-pipeline` | `services/creative/design-pipeline` | 14 |
| `media-management` | `services/creative/media-management` | 3 |
| `data-pipeline` | `services/crm/data-pipeline` | 17 |
| `external-api-handler` | `services/crm/external-api-handler` | 10 |
| `job-post-listener` | `services/crm/job-post-listener` | 5 |
| `sales-pipeline` | `services/crm/sales-pipeline` | 7 |
| `bill-boy` | `services/finance/bill-boy` | 3 |
| `front-man` | `services/finance/front-man` | 3 |
| `personal-db` | `services/finance/personal-db` | 3 |
| `spreadsheet-2-logic` | `services/finance/spreadsheet_2_Logic` | 5 |
| `token-manager` | `services/finance/token-manager` | 3 |
| `checklist-refresh` | `services/project-management/checklist-refresh` | 5 |
| `code-pipeline` | `services/project-management/code-pipeline` | 7 |
| `@wa-aas/driver-license-renewal` | `services/project-management/driver-license-renewal` | 4 |
| `memory-refresh` | `services/project-management/memory-refresh` | 3 |
| `report-cycler` | `services/project-management/report-cycler` | 4 |

#### `agent-evals-local`

Path: `services/App-Shell/agent-evals-local`

##### Other

| Script | Command |
| --- | --- |
| `compare` | `node ./scripts/run-comparison.mjs` |
| `smoke` | `npm run smoke:openclaw && npm run smoke:agent-browser && npm run smoke:goose && npm run smoke:browser-use` |
| `setup:agent-browser` | `npx agent-browser install` |
| `setup:browser-use` | `bash ./scripts/setup-browser-use.sh` |
| `setup:goose` | `bash ./scripts/setup-goose.sh` |
| `setup:node` | `npm install` |
| `setup:uv` | `bash ./scripts/setup-uv.sh` |
| `smoke:agent-browser` | `node ./scripts/agent-browser-smoke.mjs` |
| `smoke:browser-use` | `bash ./scripts/browser-use-smoke.sh` |
| `smoke:goose` | `bash ./scripts/goose-smoke.sh` |
| `smoke:openclaw` | `node ./scripts/openclaw-smoke.mjs` |

#### `model-management`

Path: `services/App-Shell/model-management`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ./scripts/run-gradle.mjs build` |
| `build:ci` | `bun ./scripts/run-gradle.mjs build` |

##### Other

| Script | Command |
| --- | --- |
| `clean` | `bun ./scripts/run-gradle.mjs clean` |
| `gradle` | `bun ./scripts/run-gradle.mjs` |
| `clean:build` | `bun ./scripts/run-gradle.mjs clean build` |

#### `yarn`

Path: `services/App-Shell/model-management/.gradle-local/yarn/yarn-v1.22.17`

##### Other

| Script | Command |
| --- | --- |
| `preinstall` | `:; (node ./preinstall.js > /dev/null 2>&1 \|\| true)` |

#### `webApp`

Path: `services/App-Shell/model-management/webApp`

##### Build

| Script | Command |
| --- | --- |
| `build` | `next build --webpack` |
| `build:ci` | `next build --webpack` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `next dev --webpack --hostname localhost --port 8081` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `next start --hostname localhost --port 8081` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `repo-markdown-ingestor`

Path: `services/App-Shell/repo-markdown-ingestor`

##### Other

| Script | Command |
| --- | --- |
| `smoke` | `node scripts/smoke-test.js` |
| `checklists:claude` | `node scripts/claude-checklist-coordinator.js --write --spawn-terminals --max-terminals 5` |
| `checklists:claude:plan` | `node scripts/claude-checklist-coordinator.js --write --max-terminals 5` |
| `checklists:codex` | `node scripts/checklist-codex.js --write --spawn-terminals` |
| `checklists:codex:plan` | `node scripts/checklist-codex.js --write` |
| `checklists:codex:usage` | `node scripts/codex-usage-snapshot.js --write` |
| `checklists:daily` | `node scripts/plan-daily-work.js` |
| `checklists:daily:spawn` | `node scripts/plan-daily-work.js --write --spawn-terminals` |
| `checklists:daily:write` | `node scripts/plan-daily-work.js --write` |
| `checklists:delegate` | `node scripts/plan-markdown-work.js` |
| `checklists:delegate:write` | `node scripts/plan-markdown-work.js --write` |
| `checklists:forecast:tasks` | `node scripts/forecast-tasks.js` |
| `checklists:forecast:work` | `node scripts/forecast-work.js` |
| `checklists:forecast:work:spawn` | `node scripts/forecast-work.js --write --spawn-terminal` |

#### `chat-gateway`

Path: `services/chat/chat-gateway`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../App-Shell/app-shell/scripts/build.mjs` |
| `build:ci` | `bun ../../App-Shell/app-shell/scripts/build.mjs --ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ./dev.mjs` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ./scripts/run.mjs` |
| `start:ci` | `bun ./scripts/start-ci.mjs` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun ../../App-Shell/app-shell/scripts/test.mjs` |
| `test:contract` | `bun ../../App-Shell/app-shell/scripts/test.mjs --tests chat.gateway.appdomains.AppDomainApiServiceTest` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `bun ../../App-Shell/app-shell/scripts/check-types.mjs` |

##### Other

| Script | Command |
| --- | --- |
| `docker:up` | `bun ./scripts/docker-up.mjs` |
| `prepare:dev` | `bun ../../App-Shell/app-shell/scripts/prepare-dev.mjs` |

#### `chatgpt-sync-pipeline`

Path: `services/chat/chatgpt-sync-pipeline`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `discover` | `node src/index.js discover` |
| `exportAuth` | `node src/index.js export-auth` |
| `recoverCache` | `node src/index.js recover-cache --output ./examples/outbox` |
| `status` | `node src/index.js status` |
| `sync` | `node src/index.js sync` |
| `watch` | `node src/index.js watch` |

#### `communication-matrix`

Path: `services/chat/communication-matrix`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |
| `test:unit` | `node scripts/library-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `analyze` | `node src/index.js analyze` |
| `plan` | `node src/index.js plan` |
| `transcribe` | `node src/index.js transcribe` |
| `validate` | `node src/index.js validate` |

#### `external-mcp-handler`

Path: `services/chat/external-mcp-handler`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node src/index.js test` |
| `test:smoke` | `node scripts/smoke-test.js` |
| `test:unit` | `node scripts/library-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `catalog` | `node src/index.js catalog` |
| `create` | `node src/index.js create` |
| `improve` | `node src/index.js improve` |
| `manage` | `node src/index.js manage` |
| `plan` | `node src/index.js plan` |
| `smoke` | `node scripts/smoke-test.js` |
| `tools` | `node src/index.js tools` |
| `validate` | `node src/index.js validate` |

#### `llm-plugin`

Path: `services/chat/llm-plugin`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |
| `test:unit` | `node scripts/library-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `ask` | `node src/index.js ask` |
| `plan` | `node src/index.js plan` |
| `providers` | `node src/index.js providers` |
| `tools` | `node src/index.js tools` |
| `validate` | `node src/index.js validate` |

#### `design-pipeline`

Path: `services/creative/design-pipeline`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `breakpoint-verify` | `node src/index.js breakpoint-verify` |
| `class-agent` | `node src/index.js class-agent` |
| `extract-tokens` | `node src/index.js extract-tokens` |
| `import-front-end-template` | `node src/index.js import-front-end-template` |
| `plan` | `node src/index.js plan` |
| `qa` | `node src/index.js qa` |
| `readiness` | `node src/index.js readiness` |
| `sandbox-micro-agent` | `node src/index.js sandbox-micro-agent` |
| `serve-plugin` | `node src/index.js serve-plugin` |
| `status` | `node src/index.js status` |
| `sync` | `node src/index.js sync` |
| `validate` | `node src/index.js validate` |
| `write-templates` | `node src/index.js write-templates` |

#### `media-management`

Path: `services/creative/media-management`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Audit

| Script | Command |
| --- | --- |
| `audit` | `node src/index.js audit` |

##### Other

| Script | Command |
| --- | --- |
| `validate` | `node src/index.js validate` |

#### `data-pipeline`

Path: `services/crm/data-pipeline`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `apply-provider-results` | `node src/index.js apply-provider-results` |
| `enrich` | `node src/index.js enrich` |
| `family-tree` | `node src/index.js family-tree` |
| `plan` | `node src/index.js plan` |
| `providers` | `node src/index.js providers` |
| `run-providers` | `node src/index.js run-providers` |
| `validate` | `node src/index.js validate` |
| `validate-schema` | `node src/index.js validate-schema` |
| `campaign:page-view` | `bun scripts/page-view/campaign/page-view.mjs` |
| `company:page-view` | `bun scripts/page-view/company/page-view.mjs` |
| `contact:page-view` | `bun scripts/page-view/contact/page-view.mjs` |
| `language:page-view` | `bun scripts/page-view/language/page-view.mjs` |
| `location:page-view` | `bun scripts/page-view/location/page-view.mjs` |
| `offer:page-view` | `bun scripts/page-view/offer/page-view.mjs` |
| `property:page-view` | `bun scripts/page-view/property/page-view.mjs` |
| `source:page-view` | `bun scripts/page-view/source/page-view.mjs` |

#### `external-api-handler`

Path: `services/crm/external-api-handler`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node src/index.js test` |
| `test:smoke` | `node scripts/smoke-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `catalog` | `node src/index.js catalog` |
| `create` | `node src/index.js create` |
| `improve` | `node src/index.js improve` |
| `manage` | `node src/index.js manage` |
| `plan` | `node src/index.js plan` |
| `smoke` | `node scripts/smoke-test.js` |
| `tools` | `node src/index.js tools` |
| `validate` | `node src/index.js validate` |

#### `job-post-listener`

Path: `services/crm/job-post-listener`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `apply` | `node src/index.js apply` |
| `listen` | `node src/index.js listen` |
| `plan` | `node src/index.js plan` |
| `validate` | `node src/index.js validate` |

#### `sales-pipeline`

Path: `services/crm/sales-pipeline`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `plan` | `node src/index.js plan` |
| `route` | `node src/index.js route` |
| `validate` | `node src/index.js validate` |
| `lead:plan` | `node src/index.js lead-plan` |
| `lead:route` | `node src/index.js lead-route` |
| `lead:validate` | `node src/index.js lead-validate` |

#### `bill-boy`

Path: `services/finance/bill-boy`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `bill` | `node src/index.js bill` |
| `preview` | `node src/index.js preview` |

#### `front-man`

Path: `services/finance/front-man`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `optimize` | `node src/index.js optimize` |
| `report` | `node src/index.js report` |

#### `personal-db`

Path: `services/finance/personal-db`

##### Other

| Script | Command |
| --- | --- |
| `schema:apply` | `bun scripts/apply-schema-pack.mjs` |
| `schema:postgres` | `node scripts/generate-postgres-schema-pack.mjs` |
| `snapshot:export-local` | `bun scripts/export-local-snapshot.mjs` |

#### `spreadsheet-2-logic`

Path: `services/finance/spreadsheet_2_Logic`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Run

| Script | Command |
| --- | --- |
| `run` | `node src/index.js run` |

##### Other

| Script | Command |
| --- | --- |
| `compile` | `node src/index.js compile` |
| `fetch` | `node src/index.js fetch` |
| `inspect` | `node src/index.js inspect` |

#### `token-manager`

Path: `services/finance/token-manager`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `approve` | `node src/index.js approve` |
| `bill` | `node src/index.js bill` |

#### `checklist-refresh`

Path: `services/project-management/checklist-refresh`

##### Other

| Script | Command |
| --- | --- |
| `archive-complete` | `node src/index.js --archive-complete` |
| `dry-run` | `node src/index.js --dry-run` |
| `refresh` | `node src/index.js` |
| `smoke` | `node scripts/smoke-test.js && node scripts/verify-smoke-test.js` |
| `verify` | `node src/verify.js` |

#### `code-pipeline`

Path: `services/project-management/code-pipeline`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |
| `test:model-profiles` | `node scripts/test-model-profile-map.js` |

##### Run

| Script | Command |
| --- | --- |
| `run` | `node src/index.js run` |

##### Other

| Script | Command |
| --- | --- |
| `plan` | `node src/index.js plan` |
| `spend` | `node src/index.js spend` |
| `usage` | `node scripts/print-token-usage.js` |
| `validate` | `node src/index.js validate` |

#### `@wa-aas/driver-license-renewal`

Path: `services/project-management/driver-license-renewal`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `plan` | `node src/index.js plan` |
| `smoke` | `node scripts/smoke-test.js` |
| `print:pa` | `node src/index.js print:pa` |

#### `memory-refresh`

Path: `services/project-management/memory-refresh`

##### Other

| Script | Command |
| --- | --- |
| `dry-run` | `node src/index.js --dry-run` |
| `refresh` | `node src/index.js` |
| `smoke` | `node scripts/smoke-test.js` |

#### `report-cycler`

Path: `services/project-management/report-cycler`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Run

| Script | Command |
| --- | --- |
| `run` | `node src/index.js run` |

##### Other

| Script | Command |
| --- | --- |
| `plan` | `node src/index.js plan` |
| `validate` | `node src/index.js validate` |

## Local Script Directories

| Directory | File Count |
| --- | ---: |
| `apps/app-shell-app/content/integrations/scripts` | 1 |
| `apps/app-shell-app/content/tracking/scripts` | 1 |
| `apps/app-shell-app/platform-ops/scripts` | 1 |
| `apps/app-shell-app/platform/contracts/scripts` | 1 |
| `apps/app-shell-app/scripts` | 6 |
| `apps/app-shell-app/src/sandbox/scripts` | 1 |
| `apps/app-shell-app/src/sandbox/src/scripts` | 1 |
| `apps/chat-app/scripts` | 4 |
| `apps/creative-app/scripts` | 3 |
| `apps/crm-app/scripts` | 4 |
| `apps/customer-success-app/Active/leadcarvan/src/scripts` | 1 |
| `apps/customer-success-app/Active/wa-aas/scripts` | 0 |
| `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/scripts` | 4 |
| `apps/customer-success-app/Active/yoursolarinfo/scripts` | 4 |
| `apps/finance-app/scripts` | 4 |
| `apps/legal-app/scripts` | 0 |
| `apps/product-app/scripts` | 3 |
| `apps/product-app/templates/Project - Integrated Factoring/scripts` | 4 |
| `apps/project-management-app/public/scrolls-docs/app-shell-next/checklists/legacy/platform-ops/scripts` | 0 |
| `apps/project-management-app/public/scrolls-docs/app-shell-next/checklists/platform-ops/scripts` | 0 |
| `apps/project-management-app/public/scrolls-docs/scrolls-knowledge-base/archive/by-source/apps/app-shell-next/scrolls/checklists/platform-ops/scripts` | 0 |
| `apps/project-management-app/scripts` | 3 |
| `apps/project-management-app/src/app/scripts` | 2 |
| `apps/tech-app/scripts` | 1 |
| `apps/tech-app/src/scripts` | 1 |
| `launch/cloudflare/scripts` | 1 |
| `services/App-Shell/agent-evals-local/scripts` | 11 |
| `services/App-Shell/app-shell/scripts` | 4 |
| `services/App-Shell/model-management/.gradle-local/caches/9.1.0/kotlin-dsl/scripts` | 0 |
| `services/App-Shell/model-management/scripts` | 4 |
| `services/App-Shell/model-management/webApp/scripts` | 2 |
| `services/App-Shell/repo-markdown-ingestor/scripts` | 9 |
| `services/App-Shell/scripts` | 0 |
| `services/chat/chat-gateway/.gradle-local/caches/9.1.0/kotlin-dsl/scripts` | 0 |
| `services/chat/chat-gateway/scripts` | 17 |
| `services/chat/chatgpt-sync-pipeline/scripts` | 1 |
| `services/chat/communication-matrix/scripts` | 2 |
| `services/chat/external-mcp-handler/scripts` | 2 |
| `services/chat/llm-plugin/scripts` | 2 |
| `services/creative/design-pipeline/scripts` | 1 |
| `services/creative/media-management/scripts` | 1 |
| `services/crm/data-pipeline/scripts` | 2 |
| `services/crm/external-api-handler/scripts` | 1 |
| `services/crm/job-post-listener/scripts` | 1 |
| `services/crm/sales-pipeline/scripts` | 1 |
| `services/finance/bill-boy/scripts` | 1 |
| `services/finance/front-man/scripts` | 1 |
| `services/finance/personal-db/scripts` | 4 |
| `services/finance/spreadsheet_2_Logic/scripts` | 1 |
| `services/finance/token-manager/scripts` | 1 |
| `services/project-management/checklist-refresh/scripts` | 2 |
| `services/project-management/code-pipeline/scripts` | 3 |
| `services/project-management/driver-license-renewal/scripts` | 1 |
| `services/project-management/memory-refresh/scripts` | 1 |
| `services/project-management/report-cycler/scripts` | 1 |

### [apps/app-shell-app/content/integrations/scripts](../apps/app-shell-app/content/integrations/scripts/README.md)

- [generate-credential-matrix.mjs](../apps/app-shell-app/content/integrations/scripts/generate-credential-matrix.mjs)

### [apps/app-shell-app/content/tracking/scripts](../apps/app-shell-app/content/tracking/scripts/README.md)

- [generate-platform-event-catalog.mjs](../apps/app-shell-app/content/tracking/scripts/generate-platform-event-catalog.mjs)

### [apps/app-shell-app/platform-ops/scripts](../apps/app-shell-app/platform-ops/scripts/README.md)

- [generate-import-graph.ts](../apps/app-shell-app/platform-ops/scripts/generate-import-graph.ts)

### [apps/app-shell-app/platform/contracts/scripts](../apps/app-shell-app/platform/contracts/scripts/README.md)

- [smoke-test.cjs](../apps/app-shell-app/platform/contracts/scripts/smoke-test.cjs)

### [apps/app-shell-app/scripts](../apps/app-shell-app/scripts/README.md)

- [bun-test.d.ts](../apps/app-shell-app/scripts/bun-test.d.ts)
- [clear-stale-next-locks.mjs](../apps/app-shell-app/scripts/clear-stale-next-locks.mjs)
- [healthcheck.mjs](../apps/app-shell-app/scripts/healthcheck.mjs)
- [run-next.mjs](../apps/app-shell-app/scripts/run-next.mjs)
- [set-urls-dev.sh](../apps/app-shell-app/scripts/set-urls-dev.sh)
- [set-urls-prod.sh](../apps/app-shell-app/scripts/set-urls-prod.sh)

### [apps/app-shell-app/src/sandbox/scripts](../apps/app-shell-app/src/sandbox/scripts/README.md)

- [check-style-contract.mjs](../apps/app-shell-app/src/sandbox/scripts/check-style-contract.mjs)

### [apps/app-shell-app/src/sandbox/src/scripts](../apps/app-shell-app/src/sandbox/src/scripts/README.md)

- [analyze-build.js](../apps/app-shell-app/src/sandbox/src/scripts/analyze-build.js)

### [apps/chat-app/scripts](../apps/chat-app/scripts/README.md)

- [dev.mjs](../apps/chat-app/scripts/dev.mjs)
- [generate-postgres-schema-pack.mjs](../apps/chat-app/scripts/generate-postgres-schema-pack.mjs)
- [import-airtable-chat-data.mjs](../apps/chat-app/scripts/import-airtable-chat-data.mjs)
- [run-next.mjs](../apps/chat-app/scripts/run-next.mjs)

### [apps/creative-app/scripts](../apps/creative-app/scripts/README.md)

- [generate-postgres-schema-pack.mjs](../apps/creative-app/scripts/generate-postgres-schema-pack.mjs)
- [seed-postgres.ts](../apps/creative-app/scripts/seed-postgres.ts)
- [sync-client-success-sites.ts](../apps/creative-app/scripts/sync-client-success-sites.ts)

### [apps/crm-app/scripts](../apps/crm-app/scripts/README.md)

- [check-crm-classes.mjs](../apps/crm-app/scripts/check-crm-classes.mjs)
- [check-crm-tooltips.mjs](../apps/crm-app/scripts/check-crm-tooltips.mjs)
- [generate-postgres-schema-pack.mjs](../apps/crm-app/scripts/generate-postgres-schema-pack.mjs)
- [refactor-crm-tooltips.mjs](../apps/crm-app/scripts/refactor-crm-tooltips.mjs)

### [apps/customer-success-app/Active/leadcarvan/src/scripts](../apps/customer-success-app/Active/leadcarvan/src/scripts/README.md)

- [hero-scene.ts](../apps/customer-success-app/Active/leadcarvan/src/scripts/hero-scene.ts)

### [apps/customer-success-app/Active/wa-aas/scripts](../apps/customer-success-app/Active/wa-aas/scripts/README.md)

- No tracked script files.

### [apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/scripts](../apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/scripts/README.md)

- [check-compliance-packet.mjs](../apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/scripts/check-compliance-packet.mjs)
- [check-integrated-factoring-static.mjs](../apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/scripts/check-integrated-factoring-static.mjs)
- [prerender-routes.mjs](../apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/scripts/prerender-routes.mjs)
- [prove-local-crm-automation.mjs](../apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/scripts/prove-local-crm-automation.mjs)

### [apps/customer-success-app/Active/yoursolarinfo/scripts](../apps/customer-success-app/Active/yoursolarinfo/scripts/README.md)

- [check-compliance-packet.mjs](../apps/customer-success-app/Active/yoursolarinfo/scripts/check-compliance-packet.mjs)
- [check-paid-campaign-brief.mjs](../apps/customer-success-app/Active/yoursolarinfo/scripts/check-paid-campaign-brief.mjs)
- [create-video-assets.mjs](../apps/customer-success-app/Active/yoursolarinfo/scripts/create-video-assets.mjs)
- [prove-local-crm-automation.mjs](../apps/customer-success-app/Active/yoursolarinfo/scripts/prove-local-crm-automation.mjs)

### [apps/finance-app/scripts](../apps/finance-app/scripts/README.md)

- [apply-airtable-raw-schema-pack.mjs](../apps/finance-app/scripts/apply-airtable-raw-schema-pack.mjs)
- [apply-airtable-raw-schema-pack.sh](../apps/finance-app/scripts/apply-airtable-raw-schema-pack.sh)
- [generate-airtable-raw-postgres-pack.mjs](../apps/finance-app/scripts/generate-airtable-raw-postgres-pack.mjs)
- [generate-postgres-schema-pack.mjs](../apps/finance-app/scripts/generate-postgres-schema-pack.mjs)

### [apps/legal-app/scripts](../apps/legal-app/scripts/README.md)

- No tracked script files.

### [apps/product-app/scripts](../apps/product-app/scripts/README.md)

- [parse-seasonal-offers.ts](../apps/product-app/scripts/parse-seasonal-offers.ts)
- [run-product-diagnostics.mjs](../apps/product-app/scripts/run-product-diagnostics.mjs)
- [seed-seasonal-offers.ts](../apps/product-app/scripts/seed-seasonal-offers.ts)

### [apps/product-app/templates/Project - Integrated Factoring/scripts](../apps/product-app/templates/Project - Integrated Factoring/scripts/README.md)

- [check-compliance-packet.mjs](../apps/product-app/templates/Project - Integrated Factoring/scripts/check-compliance-packet.mjs)
- [check-integrated-factoring-static.mjs](../apps/product-app/templates/Project - Integrated Factoring/scripts/check-integrated-factoring-static.mjs)
- [prerender-routes.mjs](../apps/product-app/templates/Project - Integrated Factoring/scripts/prerender-routes.mjs)
- [prove-local-crm-automation.mjs](../apps/product-app/templates/Project - Integrated Factoring/scripts/prove-local-crm-automation.mjs)

### [apps/project-management-app/public/scrolls-docs/app-shell-next/checklists/legacy/platform-ops/scripts](../apps/project-management-app/public/scrolls-docs/app-shell-next/checklists/legacy/platform-ops/scripts/README.md)

- No tracked script files.

### [apps/project-management-app/public/scrolls-docs/app-shell-next/checklists/platform-ops/scripts](../apps/project-management-app/public/scrolls-docs/app-shell-next/checklists/platform-ops/scripts/README.md)

- No tracked script files.

### [apps/project-management-app/public/scrolls-docs/scrolls-knowledge-base/archive/by-source/apps/app-shell-next/scrolls/checklists/platform-ops/scripts](../apps/project-management-app/public/scrolls-docs/scrolls-knowledge-base/archive/by-source/apps/app-shell-next/scrolls/checklists/platform-ops/scripts/README.md)

- No tracked script files.

### [apps/project-management-app/scripts](../apps/project-management-app/scripts/README.md)

- [generate-postgres-schema-pack.mjs](../apps/project-management-app/scripts/generate-postgres-schema-pack.mjs)
- [guarded-drizzle-push.mjs](../apps/project-management-app/scripts/guarded-drizzle-push.mjs)
- [offline-sw.js](../apps/project-management-app/scripts/offline-sw.js)

### [apps/project-management-app/src/app/scripts](../apps/project-management-app/src/app/scripts/README.md)

- [build-scrolls-manifest.mjs](../apps/project-management-app/src/app/scripts/build-scrolls-manifest.mjs)
- [ingest-scrolls-postgres.mjs](../apps/project-management-app/src/app/scripts/ingest-scrolls-postgres.mjs)

### [apps/tech-app/scripts](../apps/tech-app/scripts/README.md)

- [check-style-contract.mjs](../apps/tech-app/scripts/check-style-contract.mjs)

### [apps/tech-app/src/scripts](../apps/tech-app/src/scripts/README.md)

- [analyze-build.js](../apps/tech-app/src/scripts/analyze-build.js)

### [launch/cloudflare/scripts](../launch/cloudflare/scripts/README.md)

- [cf-audit.sh](../launch/cloudflare/scripts/cf-audit.sh)

### [services/App-Shell/agent-evals-local/scripts](../services/App-Shell/agent-evals-local/scripts/README.md)

- [agent-browser-smoke.mjs](../services/App-Shell/agent-evals-local/scripts/agent-browser-smoke.mjs)
- [browser-use-runner.py](../services/App-Shell/agent-evals-local/scripts/browser-use-runner.py)
- [browser-use-smoke.sh](../services/App-Shell/agent-evals-local/scripts/browser-use-smoke.sh)
- [common.sh](../services/App-Shell/agent-evals-local/scripts/common.sh)
- [goose-smoke.sh](../services/App-Shell/agent-evals-local/scripts/goose-smoke.sh)
- [load-env.mjs](../services/App-Shell/agent-evals-local/scripts/load-env.mjs)
- [openclaw-smoke.mjs](../services/App-Shell/agent-evals-local/scripts/openclaw-smoke.mjs)
- [run-comparison.mjs](../services/App-Shell/agent-evals-local/scripts/run-comparison.mjs)
- [setup-browser-use.sh](../services/App-Shell/agent-evals-local/scripts/setup-browser-use.sh)
- [setup-goose.sh](../services/App-Shell/agent-evals-local/scripts/setup-goose.sh)
- [setup-uv.sh](../services/App-Shell/agent-evals-local/scripts/setup-uv.sh)

### [services/App-Shell/app-shell/scripts](../services/App-Shell/app-shell/scripts/README.md)

- [build.mjs](../services/App-Shell/app-shell/scripts/build.mjs)
- [check-types.mjs](../services/App-Shell/app-shell/scripts/check-types.mjs)
- [prepare-dev.mjs](../services/App-Shell/app-shell/scripts/prepare-dev.mjs)
- [test.mjs](../services/App-Shell/app-shell/scripts/test.mjs)

### [services/App-Shell/model-management/.gradle-local/caches/9.1.0/kotlin-dsl/scripts](../services/App-Shell/model-management/.gradle-local/caches/9.1.0/kotlin-dsl/scripts/README.md)

- No tracked script files.

### [services/App-Shell/model-management/scripts](../services/App-Shell/model-management/scripts/README.md)

- [clean-all.sh](../services/App-Shell/model-management/scripts/clean-all.sh)
- [run-gradle.mjs](../services/App-Shell/model-management/scripts/run-gradle.mjs)
- [run-gradle.test.ts](../services/App-Shell/model-management/scripts/run-gradle.test.ts)
- [source-env.sh](../services/App-Shell/model-management/scripts/source-env.sh)

### [services/App-Shell/model-management/webApp/scripts](../services/App-Shell/model-management/webApp/scripts/README.md)

- [schemaGraphGenerator.test.ts](../services/App-Shell/model-management/webApp/scripts/schemaGraphGenerator.test.ts)
- [schemaGraphGenerator.ts](../services/App-Shell/model-management/webApp/scripts/schemaGraphGenerator.ts)

### [services/App-Shell/repo-markdown-ingestor/scripts](../services/App-Shell/repo-markdown-ingestor/scripts/README.md)

- [checklist-codex.js](../services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js)
- [checklist-codex.test.js](../services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.test.js)
- [claude-checklist-coordinator.js](../services/App-Shell/repo-markdown-ingestor/scripts/claude-checklist-coordinator.js)
- [codex-usage-snapshot.js](../services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-snapshot.js)
- [forecast-tasks.js](../services/App-Shell/repo-markdown-ingestor/scripts/forecast-tasks.js)
- [forecast-work.js](../services/App-Shell/repo-markdown-ingestor/scripts/forecast-work.js)
- [plan-daily-work.js](../services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js)
- [plan-markdown-work.js](../services/App-Shell/repo-markdown-ingestor/scripts/plan-markdown-work.js)
- [smoke-test.js](../services/App-Shell/repo-markdown-ingestor/scripts/smoke-test.js)

### [services/App-Shell/scripts](../services/App-Shell/scripts/README.md)

- No tracked script files.

### [services/chat/chat-gateway/.gradle-local/caches/9.1.0/kotlin-dsl/scripts](../services/chat/chat-gateway/.gradle-local/caches/9.1.0/kotlin-dsl/scripts/README.md)

- No tracked script files.

### [services/chat/chat-gateway/scripts](../services/chat/chat-gateway/scripts/README.md)

- [build.sh](../services/chat/chat-gateway/scripts/build.sh)
- [compile.mjs](../services/chat/chat-gateway/scripts/compile.mjs)
- [compile.sh](../services/chat/chat-gateway/scripts/compile.sh)
- [dev.sh](../services/chat/chat-gateway/scripts/dev.sh)
- [docker-up.mjs](../services/chat/chat-gateway/scripts/docker-up.mjs)
- [docker-up.sh](../services/chat/chat-gateway/scripts/docker-up.sh)
- [gradle-runner.mjs](../services/chat/chat-gateway/scripts/gradle-runner.mjs)
- [gradle-runner.test.ts](../services/chat/chat-gateway/scripts/gradle-runner.test.ts)
- [ksp-state.mjs](../services/chat/chat-gateway/scripts/ksp-state.mjs)
- [ksp-state.test.ts](../services/chat/chat-gateway/scripts/ksp-state.test.ts)
- [resolve-env.mjs](../services/chat/chat-gateway/scripts/resolve-env.mjs)
- [resolve-env.test.ts](../services/chat/chat-gateway/scripts/resolve-env.test.ts)
- [run.mjs](../services/chat/chat-gateway/scripts/run.mjs)
- [run.sh](../services/chat/chat-gateway/scripts/run.sh)
- [runtime-env.mjs](../services/chat/chat-gateway/scripts/runtime-env.mjs)
- [source-env.local.example.sh](../services/chat/chat-gateway/scripts/source-env.local.example.sh)
- [start-ci.mjs](../services/chat/chat-gateway/scripts/start-ci.mjs)

### [services/chat/chatgpt-sync-pipeline/scripts](../services/chat/chatgpt-sync-pipeline/scripts/README.md)

- [smoke-test.js](../services/chat/chatgpt-sync-pipeline/scripts/smoke-test.js)

### [services/chat/communication-matrix/scripts](../services/chat/communication-matrix/scripts/README.md)

- [library-test.js](../services/chat/communication-matrix/scripts/library-test.js)
- [smoke-test.js](../services/chat/communication-matrix/scripts/smoke-test.js)

### [services/chat/external-mcp-handler/scripts](../services/chat/external-mcp-handler/scripts/README.md)

- [library-test.js](../services/chat/external-mcp-handler/scripts/library-test.js)
- [smoke-test.js](../services/chat/external-mcp-handler/scripts/smoke-test.js)

### [services/chat/llm-plugin/scripts](../services/chat/llm-plugin/scripts/README.md)

- [library-test.js](../services/chat/llm-plugin/scripts/library-test.js)
- [smoke-test.js](../services/chat/llm-plugin/scripts/smoke-test.js)

### [services/creative/design-pipeline/scripts](../services/creative/design-pipeline/scripts/README.md)

- [smoke-test.js](../services/creative/design-pipeline/scripts/smoke-test.js)

### [services/creative/media-management/scripts](../services/creative/media-management/scripts/README.md)

- [smoke-test.js](../services/creative/media-management/scripts/smoke-test.js)

### [services/crm/data-pipeline/scripts](../services/crm/data-pipeline/scripts/README.md)

- [provider-errors.js](../services/crm/data-pipeline/scripts/provider-errors.js)
- [smoke-test.js](../services/crm/data-pipeline/scripts/smoke-test.js)

### [services/crm/external-api-handler/scripts](../services/crm/external-api-handler/scripts/README.md)

- [smoke-test.js](../services/crm/external-api-handler/scripts/smoke-test.js)

### [services/crm/job-post-listener/scripts](../services/crm/job-post-listener/scripts/README.md)

- [smoke-test.js](../services/crm/job-post-listener/scripts/smoke-test.js)

### [services/crm/sales-pipeline/scripts](../services/crm/sales-pipeline/scripts/README.md)

- [smoke-test.js](../services/crm/sales-pipeline/scripts/smoke-test.js)

### [services/finance/bill-boy/scripts](../services/finance/bill-boy/scripts/README.md)

- [smoke-test.js](../services/finance/bill-boy/scripts/smoke-test.js)

### [services/finance/front-man/scripts](../services/finance/front-man/scripts/README.md)

- [smoke-test.js](../services/finance/front-man/scripts/smoke-test.js)

### [services/finance/personal-db/scripts](../services/finance/personal-db/scripts/README.md)

- [apply-schema-pack.mjs](../services/finance/personal-db/scripts/apply-schema-pack.mjs)
- [apply-schema-pack.sh](../services/finance/personal-db/scripts/apply-schema-pack.sh)
- [export-local-snapshot.mjs](../services/finance/personal-db/scripts/export-local-snapshot.mjs)
- [generate-postgres-schema-pack.mjs](../services/finance/personal-db/scripts/generate-postgres-schema-pack.mjs)

### [services/finance/spreadsheet_2_Logic/scripts](../services/finance/spreadsheet_2_Logic/scripts/README.md)

- [smoke-test.js](../services/finance/spreadsheet_2_Logic/scripts/smoke-test.js)

### [services/finance/token-manager/scripts](../services/finance/token-manager/scripts/README.md)

- [smoke-test.js](../services/finance/token-manager/scripts/smoke-test.js)

### [services/project-management/checklist-refresh/scripts](../services/project-management/checklist-refresh/scripts/README.md)

- [smoke-test.js](../services/project-management/checklist-refresh/scripts/smoke-test.js)
- [verify-smoke-test.js](../services/project-management/checklist-refresh/scripts/verify-smoke-test.js)

### [services/project-management/code-pipeline/scripts](../services/project-management/code-pipeline/scripts/README.md)

- [print-token-usage.js](../services/project-management/code-pipeline/scripts/print-token-usage.js)
- [smoke-test.js](../services/project-management/code-pipeline/scripts/smoke-test.js)
- [test-model-profile-map.js](../services/project-management/code-pipeline/scripts/test-model-profile-map.js)

### [services/project-management/driver-license-renewal/scripts](../services/project-management/driver-license-renewal/scripts/README.md)

- [smoke-test.js](../services/project-management/driver-license-renewal/scripts/smoke-test.js)

### [services/project-management/memory-refresh/scripts](../services/project-management/memory-refresh/scripts/README.md)

- [smoke-test.js](../services/project-management/memory-refresh/scripts/smoke-test.js)

### [services/project-management/report-cycler/scripts](../services/project-management/report-cycler/scripts/README.md)

- [smoke-test.js](../services/project-management/report-cycler/scripts/smoke-test.js)

## Exit Code and Troubleshooting

Use [TROUBLESHOOTING_CHECKLIST.md](./TROUBLESHOOTING_CHECKLIST.md) for script Purpose, Invocation, Inputs, Outputs,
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
