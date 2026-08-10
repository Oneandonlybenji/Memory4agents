# Script Inventory

Generated: 2026-05-25T19:23:54.495Z

## Summary

| Section | Entries | Notes |
| --- | ---: | --- |
| Root package commands | 242 | Commands from the root `package.json` grouped by workflow. |
| Repo script categories | 22 | Compatibility categories exposed through root `scripts/`. |
| Workspace packages with scripts | 76 | Package-level scripts under `apps/`, `packages/`, and `services/`. |
| Local script directories | 33 | Concrete script folders discovered in the workspace. |

## Root Package Commands

| Group | Script Count |
| --- | ---: |
| Build | 27 |
| Dev | 35 |
| Start | 12 |
| Test | 25 |
| Check Types | 13 |
| Database | 12 |
| Quality | 34 |
| Audit | 2 |
| Run | 2 |
| Email | 2 |
| Agent | 1 |
| Lint | 1 |
| Check | 2 |
| Other | 74 |

### Build

| Script | Command |
| --- | --- |
| `build` | `bun --no-install scripts/dev/run-root-build.mjs` |
| `build:backend` | `bun --no-install scripts/dev/run-root-build.mjs --scope backend` |
| `build:backend:ci` | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope backend` |
| `build:chat` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:chat` |
| `build:ci` | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope profile:production` |
| `build:creative` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:creative` |
| `build:crm` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:crm` |
| `build:e2e:offline` | `bun run build:frontend:ci` |
| `build:finance` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:finance` |
| `build:frontend` | `bun --no-install scripts/dev/run-root-build.mjs --scope frontend` |
| `build:frontend:ci` | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope frontend` |
| `build:legal` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:legal` |
| `build:linode` | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope profile:production` |
| `build:linode:backend` | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope backend` |
| `build:linode:frontend` | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope frontend` |
| `build:linode:packages` | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope packages` |
| `build:local` | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope full` |
| `build:local:backend` | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope backend` |
| `build:local:frontend` | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope frontend` |
| `build:local:packages` | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope packages` |
| `build:next` | `bun --no-install scripts/dev/run-root-build.mjs --scope units:shell` |
| `build:packages` | `bun --no-install scripts/dev/run-root-build.mjs --scope packages` |
| `build:product` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:product` |
| `build:projects` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:projects` |
| `build:sandbox` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:sandbox` |
| `build:success` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:success` |
| `build:tech` | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:tech` |

### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun --no-install scripts/dev/run-root-dev.mjs` |
| `dev:all` | `bun --no-install run dev` |
| `dev:apps:all` | `bun --no-install run dev:frontend` |
| `dev:apps:prod` | `bun --no-install run dev:frontend` |
| `dev:apps:test` | `bun --no-install scripts/dev/run-dev-stack.mjs --profile sandbox` |
| `dev:backend` | `bun --no-install scripts/dev/run-root-dev.mjs --backend-only` |
| `dev:backend:deps` | `bun --no-install run --cwd services/chat/chat-gateway docker:up` |
| `dev:cache:clean` | `bun scripts/dev/cache-clean.mjs` |
| `dev:chat` | `bun run dev:focus chat --start` |
| `dev:creative` | `bun run dev:focus creative --start` |
| `dev:crm` | `bun run dev:focus crm --start` |
| `dev:doctor` | `bun scripts/dev/doctor-machine.mjs` |
| `dev:finance` | `bun run dev:focus finance --start` |
| `dev:focus` | `bun scripts/dev/focus-workspace.mjs` |
| `dev:frontend` | `bun --no-install scripts/dev/run-dev-stack.mjs --profile frontend` |
| `dev:legal` | `bun run dev:focus legal --start` |
| `dev:linode` | `bun scripts/dev/dev-with-linode-backend.mjs --skip-build` |
| `dev:linode:db` | `bun scripts/dev/dev-with-linode-db.mjs` |
| `dev:local` | `bun --no-install scripts/dev/run-root-dev.mjs` |
| `dev:model-management-webapp` | `bun run --cwd services/sandbox/model-management/webApp dev` |
| `dev:optimize` | `bun scripts/dev/wsl-optimizer.mjs` |
| `dev:ports:clear` | `bun scripts/dev/clear-dev-ports.mjs` |
| `dev:ports:clear:sh` | `bash scripts/dev/clear-dev-ports.sh` |
| `dev:prepare` | `bun --no-install scripts/dev/build-workspace.mjs prepare --scope frontend` |
| `dev:prepare:backend` | `bun --no-install run --cwd services/chat/chat-gateway prepare:dev` |
| `dev:product` | `bun run dev:focus product --start` |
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
| `start` | `bun --no-install scripts/dev/start-workspace.mjs --scope apps` |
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
| `start:frontend` | `bun scripts/dev/start-frontend-stack.mjs` |
| `start:frontend:ci` | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope frontend` |
| `start:legal` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:legal` |
| `start:product` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:product` |
| `start:projects` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:projects` |
| `start:sandbox` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:sandbox` |
| `start:success` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:success` |
| `start:tech` | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:tech` |

### Test

| Script | Command |
| --- | --- |
| `test:changed` | `bun scripts/testing/test-changed.mjs` |
| `test:e2e:all` | `node scripts/testing/run-e2e-all.mjs` |
| `test:e2e:all:headed` | `node scripts/testing/run-e2e-all.mjs --headed` |
| `test:e2e:app-shell` | `node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts` |
| `test:e2e:app-shell:headed` | `node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts --headed` |
| `test:e2e:calendar` | `node_modules/.bin/playwright test -c scripts/testing/playwright.calendar.config.ts` |
| `test:e2e:calendar:headed` | `node_modules/.bin/playwright test -c scripts/testing/playwright.calendar.config.ts --headed` |
| `test:e2e:chat` | `node_modules/.bin/playwright test -c scripts/testing/playwright.chat.config.ts` |
| `test:e2e:chat:headed` | `node_modules/.bin/playwright test -c scripts/testing/playwright.chat.config.ts --headed` |
| `test:e2e:creative` | `node_modules/.bin/playwright test -c scripts/testing/playwright.creative.config.ts` |
| `test:e2e:creative:create` | `node_modules/.bin/playwright test -c scripts/testing/playwright.creative-create.config.ts` |
| `test:e2e:creative:create:headed` | `node_modules/.bin/playwright test -c scripts/testing/playwright.creative-create.config.ts --headed` |
| `test:e2e:creative:headed` | `node_modules/.bin/playwright test -c scripts/testing/playwright.creative.config.ts --headed` |
| `test:e2e:crm` | `node_modules/.bin/playwright test -c scripts/testing/playwright.crm.config.ts` |
| `test:e2e:crm:headed` | `node_modules/.bin/playwright test -c scripts/testing/playwright.crm.config.ts --headed` |
| `test:e2e:finance` | `node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts` |
| `test:e2e:finance:headed` | `node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts --headed` |
| `test:e2e:install` | `node_modules/.bin/playwright install chromium` |
| `test:e2e:offline` | `node_modules/.bin/playwright test -c scripts/testing/playwright.offline.config.ts` |
| `test:e2e:offline:headed` | `node_modules/.bin/playwright test -c scripts/testing/playwright.offline.config.ts --headed` |
| `test:e2e:projects` | `node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts` |
| `test:e2e:projects:headed` | `node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts --headed` |
| `test:e2e:sandbox` | `node_modules/.bin/playwright test -c scripts/testing/playwright.sandbox.config.ts` |
| `test:e2e:sandbox:headed` | `node_modules/.bin/playwright test -c scripts/testing/playwright.sandbox.config.ts --headed` |
| `test:env` | `bun test scripts/environment/check-env-contract.test.mjs` |

### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `node_modules/.bin/turbo run check-types --continue=always` |
| `check-types:backend` | `node_modules/.bin/turbo run check-types --filter=chat-gateway` |
| `check-types:chat` | `node_modules/.bin/turbo run check-types --continue=always --filter=chat-app` |
| `check-types:creative` | `node_modules/.bin/turbo run check-types --continue=always --filter=creative-app` |
| `check-types:crm` | `node_modules/.bin/turbo run check-types --continue=always --filter=crm-tool` |
| `check-types:finance` | `node_modules/.bin/turbo run check-types --continue=always --filter=finance-app` |
| `check-types:legal` | `node_modules/.bin/turbo run check-types --continue=always --filter=legal-app` |
| `check-types:next` | `node_modules/.bin/turbo run check-types --continue=always --filter=app-shell-app` |
| `check-types:product` | `node_modules/.bin/turbo run check-types --continue=always --filter=product-app` |
| `check-types:projects` | `node_modules/.bin/turbo run check-types --continue=always --filter=project-management` |
| `check-types:sandbox` | `node_modules/.bin/turbo run check-types --continue=always --filter=sandbox` |
| `check-types:success` | `node_modules/.bin/turbo run check-types --continue=always --filter=customer-success` |
| `check-types:tech` | `node_modules/.bin/turbo run check-types --continue=always --filter=tech` |

### Database

| Script | Command |
| --- | --- |
| `db:chat:smoke` | `bun apps/app-shell-app/platform-ops/scripts/db/chat-schema-smoke.mjs` |
| `db:creative:smoke` | `bun apps/app-shell-app/platform-ops/scripts/db/creative-schema-smoke.mjs` |
| `db:crm:smoke` | `bun apps/app-shell-app/platform-ops/scripts/db/crm-schema-smoke.mjs` |
| `db:finance:smoke` | `bun apps/app-shell-app/platform-ops/scripts/db/finance-schema-smoke.mjs` |
| `db:local:apply` | `bun apps/app-shell-app/platform-ops/scripts/db/apply-local-data-targets.mjs` |
| `db:migrations:doctor` | `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs` |
| `db:packed:contracts` | `node apps/app-shell-app/platform-ops/scripts/db/check-packed-drizzle-contracts.mjs` |
| `db:packed:verify` | `bun apps/app-shell-app/platform-ops/scripts/db/verify-packed-drizzle.mjs` |
| `db:projects:smoke` | `bun apps/app-shell-app/platform-ops/scripts/db/projects-schema-smoke.mjs` |
| `db:schema:contracts` | `node apps/app-shell-app/platform-ops/scripts/db/check-schema-model-contracts.mjs` |
| `db:schema:generate` | `bun apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` |
| `db:schema:sync` | `bun apps/app-shell-app/platform-ops/scripts/db/sync-schema-packs.mjs` |

### Quality

| Script | Command |
| --- | --- |
| `quality:accessible-tokens` | `bun scripts/quality/check-accessible-tokens.mjs` |
| `quality:app-style-contracts` | `node services/sandbox/app-style-contracts/check-app-style-contracts.mjs` |
| `quality:content-schemas` | `node scripts/quality/check-content-schemas.mjs` |
| `quality:content-schemas:changelog` | `node scripts/quality/content-schema-changelog.mjs --write` |
| `quality:content-schemas:write` | `node scripts/quality/check-content-schemas.mjs --write` |
| `quality:contracts` | `node scripts/quality/validate-chat-webhook-contract.mjs` |
| `quality:crm-e2e` | `bun scripts/quality/check-crm-end-to-end.mjs` |
| `quality:crm-e2e-stack` | `bun scripts/quality/run-crm-e2e-stack.mjs` |
| `quality:crm-launch` | `bun scripts/quality/check-crm-launch-readiness.mjs` |
| `quality:device-surfaces` | `bun scripts/quality/check-device-surfaces.mjs` |
| `quality:endpoints` | `bun scripts/quality/check-backend-sitemap.mjs --fail-on-drift` |
| `quality:git:clean` | `node scripts/quality/check-git-hygiene.mjs` |
| `quality:json-files:check` | `node scripts/quality/check-objects.mjs` |
| `quality:memory` | `node scripts/quality/check-memory.mjs` |
| `quality:objects:check` | `node scripts/quality/check-objects.mjs` |
| `quality:package-build-policy` | `node scripts/quality/check-package-build-policy.mjs` |
| `quality:packages` | `node scripts/quality/check-package-inventory.mjs` |
| `quality:packages:write` | `node scripts/quality/check-package-inventory.mjs --write` |
| `quality:readmes` | `node scripts/quality/check-readmes.mjs` |
| `quality:readmes:write` | `node scripts/quality/check-readmes.mjs --write` |
| `quality:responsive:smoke` | `bun scripts/quality/smoke-subapp-responsive.mjs` |
| `quality:routes:smoke` | `bun scripts/quality/smoke-workspace-routes.mjs` |
| `quality:runtime-contract` | `bun scripts/dev/verify-root-runtime.mjs` |
| `quality:sandbox:class-contract` | `bun run --cwd apps/sandbox check:style-contract` |
| `quality:scripts:check` | `bun scripts/quality/check-scripts.mjs` |
| `quality:scripts:check:local` | `bun scripts/quality/check-scripts.mjs --tier local` |
| `quality:scripts:inventory` | `bun scripts/quality/script-inventory.mjs` |
| `quality:scripts:inventory:check` | `bun scripts/quality/script-inventory.mjs --check` |
| `quality:scripts:inventory:write` | `bun scripts/quality/script-inventory.mjs --write` |
| `quality:shell` | `bun run quality:shell-boundaries && bun run quality:shell-manifest && bun run quality:shell-css && bun run quality:shell-routes` |
| `quality:shell-boundaries` | `node services/sandbox/app-shell-guards/check-app-shell-boundaries.mjs` |
| `quality:shell-css` | `node services/sandbox/app-shell-guards/check-css-ownership.mjs` |
| `quality:shell-manifest` | `node services/sandbox/app-shell-guards/check-subapp-manifest.mjs` |
| `quality:shell-routes` | `node services/sandbox/app-shell-guards/check-route-generation.mjs` |

### Audit

| Script | Command |
| --- | --- |
| `audit:design-tokens` | `bun run --cwd packages/tooling/model-inventory audit:design-tokens` |
| `audit:design-tokens:experience` | `bun run --cwd packages/tooling/model-inventory audit:design-tokens:experience` |

### Run

| Script | Command |
| --- | --- |
| `run:app` | `bun services/sandbox/scripts/dev/run-app.mjs` |
| `run:app:doctor` | `bun services/sandbox/scripts/dev/check-local-runtime.mjs` |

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
| `lint` | `node_modules/.bin/turbo run lint --continue=always` |

### Check

| Script | Command |
| --- | --- |
| `check:projects-launch-readiness` | `bun services/App-Shell/platform-ops/scripts/quality/check-projects-launch-readiness.mjs` |
| `check:repo-structure` | `node scripts/quality/check-repo-structure.mjs` |

### Other

| Script | Command |
| --- | --- |
| `bill-boy` | `node services/finance-app/bill-boy/src/index.js` |
| `changed` | `bun scripts/testing/test-changed.mjs` |
| `qa` | `bun scripts/quality/run-qa.mjs` |
| `bill-boy:bill` | `node services/finance-app/bill-boy/src/index.js bill` |
| `bill-boy:preview` | `node services/finance-app/bill-boy/src/index.js preview` |
| `campaign:page-view` | `bun scripts/campaign/page-view.mjs` |
| `changed:build` | `bun scripts/testing/test-changed.mjs --tasks lint,check-types,build` |
| `code:pipeline` | `node services/project-management/code-pipeline/src/index.js` |
| `code:pipeline:spend` | `node services/project-management/code-pipeline/src/index.js spend` |
| `code:pipeline:usage` | `node services/project-management/code-pipeline/scripts/print-token-usage.js` |
| `cold:backup` | `bun scripts/dev/backup-cold-data.mjs` |
| `cold:down` | `docker compose stop cold-postgres` |
| `cold:up` | `docker compose up -d cold-postgres` |
| `company:page-view` | `bun scripts/company/page-view.mjs` |
| `contact:page-view` | `bun scripts/contact/page-view.mjs` |
| `crm:e2e:stack` | `bun scripts/quality/run-crm-e2e-stack.mjs` |
| `deploy:linode` | `bash services/App-Shell/platform-ops/scripts/deploy/deploy-linode.sh` |
| `design:breakpoint-verify` | `node services/creative-app/design-pipeline/src/index.js breakpoint-verify` |
| `design:class-agent` | `node services/creative-app/design-pipeline/src/index.js class-agent` |
| `design:pipeline` | `node services/creative-app/design-pipeline/src/index.js` |
| `design:sandbox-micro-agent` | `node services/creative-app/design-pipeline/src/index.js sandbox-micro-agent` |
| `docker:dev` | `bun run --cwd apps/app-shell-app docker:dev` |
| `docker:down` | `bun run --cwd apps/app-shell-app docker:down` |
| `e2e:offline:serve` | `bun run build:e2e:offline && bun run start:e2e:offline` |
| `env:check` | `node scripts/environment/check-env-contract.mjs` |
| `env:probe` | `node scripts/environment/probe-env-presence.mjs` |
| `env:run` | `node scripts/environment/run-with-env.mjs` |
| `events:down` | `docker compose stop redpanda` |
| `events:up` | `bun scripts/dev/start-redpanda.mjs` |
| `front:man` | `node services/finance-app/front-man/src/index.js` |
| `front:man:optimize` | `node services/finance-app/front-man/src/index.js optimize` |
| `front:man:report` | `node services/finance-app/front-man/src/index.js report` |
| `hot:down` | `docker compose stop hot-redis` |
| `hot:up` | `docker compose up -d hot-redis` |
| `import:packs` | `bun services/sandbox/scripts/import/run-import-packs.mjs` |
| `integration:scaffold` | `bun services/App-Shell/platform-ops/scripts/deploy/create-integration-runtime-scaffold.mjs` |
| `language:page-view` | `bun scripts/language/page-view.mjs` |
| `launch:linode:vm` | `bash services/App-Shell/platform-ops/scripts/deploy/launch-linode-vm.sh` |
| `location:page-view` | `bun scripts/location/page-view.mjs` |
| `media:management` | `node services/creative-app/media-management/src/index.js` |
| `migration:import-packs` | `bun services/sandbox/scripts/import/run-import-packs.mjs` |
| `migration:schema-packs` | `bun apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` |
| `offer:page-view` | `bun scripts/offer/page-view.mjs` |
| `pins:linode` | `bash services/App-Shell/platform-ops/scripts/deploy/fetch-linode-pins.sh` |
| `preflight:linode` | `bash services/App-Shell/platform-ops/scripts/deploy/linode-preflight.sh` |
| `preflight:runtime` | `bun scripts/dev/preflight-runtime.mjs` |
| `property:page-view` | `bun scripts/property/page-view.mjs` |
| `push:linode:updates` | `bash services/App-Shell/platform-ops/scripts/deploy/push-linode-updates.sh` |
| `qa:app` | `bun scripts/quality/run-app-qa.mjs` |
| `qa:fast` | `bun scripts/quality/run-qa-fast.mjs` |
| `qa:frontend` | `bun scripts/dev/qa-frontend-stack.mjs` |
| `qa:frontend:full` | `bun scripts/dev/qa-frontend-stack.mjs --with-backend` |
| `qa:live` | `bun run qa --skip-build --live` |
| `repo:map` | `node scripts/repo/cli.mjs map` |
| `repo:modules` | `node scripts/repo/cli.mjs list-modules` |
| `repo:validate` | `node scripts/repo/cli.mjs validate` |
| `report:cycler` | `node services/project-management/report-cycler/src/index.js` |
| `sales:pipeline` | `node services/crm-tool/sales-pipeline/src/index.js` |
| `security:secrets` | `node scripts/quality/check-secret-hygiene.mjs` |
| `shell:build` | `bun run --cwd apps/app-shell-app build` |
| `shell:build:ci` | `bun run --cwd apps/app-shell-app build:ci` |
| `shell:check-types` | `bun run --cwd apps/app-shell-app check-types` |
| `shell:dev` | `bun run --cwd apps/app-shell-app dev` |
| `shell:healthcheck` | `bun run --cwd apps/app-shell-app healthcheck` |
| `shell:logs` | `bun scripts/dev/tail-shell-stack-logs.mjs` |
| `shell:start` | `bun run --cwd apps/app-shell-app start` |
| `shell:start:ci` | `bun run --cwd apps/app-shell-app start:ci` |
| `source:page-view` | `bun scripts/source/page-view.mjs` |
| `token:manager` | `node services/finance-app/token-manager/src/index.js` |
| `token:manager:approve` | `node services/finance-app/token-manager/src/index.js approve` |
| `token:manager:bill` | `node services/finance-app/token-manager/src/index.js bill` |
| `tools:lint` | `node scripts/tools/lint.mjs repo` |
| `tools:scripts:inventory` | `node scripts/tools/script-inventory.mjs` |
| `tunnel:cloudflare` | `bash services/App-Shell/platform-ops/scripts/deploy/cloudflare-tunnel.sh` |

## Repo Script Files

| Category | Path | File Count |
| --- | --- | ---: |
| `campaign` | `scripts/campaign` | 2 |
| `company` | `scripts/company` | 2 |
| `config` | `scripts/config` | 8 |
| `contact` | `scripts/contact` | 2 |
| `db` | `scripts/db` | 15 |
| `deploy` | `scripts/deploy` | 20 |
| `desktop` | `scripts/desktop` | 4 |
| `dev` | `scripts/dev` | 57 |
| `e2e` | `scripts/e2e` | 11 |
| `environment` | `scripts/environment` | 5 |
| `finance` | `scripts/finance` | 7 |
| `import` | `scripts/import` | 2 |
| `language` | `scripts/language` | 2 |
| `location` | `scripts/location` | 2 |
| `offer` | `scripts/offer` | 2 |
| `property` | `scripts/property` | 2 |
| `quality` | `scripts/quality` | 47 |
| `repo` | `scripts/repo` | 1 |
| `shared` | `scripts/shared` | 5 |
| `source` | `scripts/source` | 2 |
| `testing` | `scripts/testing` | 13 |
| `tools` | `scripts/tools` | 2 |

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
- [browser-mutation.test.ts](config/browser-mutation.test.ts)
- [browser-mutation.ts](config/browser-mutation.ts)
- [offline-mode.spec.ts](config/offline-mode.spec.ts)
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
- [check-packed-drizzle-contracts.mjs](db/check-packed-drizzle-contracts.mjs)
- [check-schema-model-contracts.mjs](db/check-schema-model-contracts.mjs)
- [creative-schema-smoke.mjs](db/creative-schema-smoke.mjs)
- [crm-schema-smoke.mjs](db/crm-schema-smoke.mjs)
- [finance-schema-smoke.mjs](db/finance-schema-smoke.mjs)
- [generate-platform-schema-pack.mjs](db/generate-platform-schema-pack.mjs)
- [generate-schema-packs.mjs](db/generate-schema-packs.mjs)
- [migration-doctor.mjs](db/migration-doctor.mjs)
- [platform-schema-smoke.mjs](db/platform-schema-smoke.mjs)
- [projects-schema-smoke.mjs](db/projects-schema-smoke.mjs)
- [sync-schema-packs.mjs](db/sync-schema-packs.mjs)
- [verify-packed-drizzle.mjs](db/verify-packed-drizzle.mjs)

### [scripts/deploy](deploy/README.md)

Provisioning and deployment scripts that can modify remote infrastructure.

- [README.md](deploy/README.md)
- [SECRET_ROTATION.md](deploy/SECRET_ROTATION.md)
- [cloudflare-tunnel.sh](deploy/cloudflare-tunnel.sh)
- [create-integration-runtime-scaffold.mjs](deploy/create-integration-runtime-scaffold.mjs)
- [create-integration-runtime-scaffold.test.ts](deploy/create-integration-runtime-scaffold.test.ts)
- [deploy-all.sh](deploy/deploy-all.sh)
- [deploy-all.test.ts](deploy/deploy-all.test.ts)
- [deploy-linode.sh](deploy/deploy-linode.sh)
- [deploy.js](deploy/deploy.js)
- [deploy.local.example.sh](deploy/deploy.local.example.sh)
- [deploy.local.sh](deploy/deploy.local.sh)
- [fetch-linode-pins.sh](deploy/fetch-linode-pins.sh)
- [launch-linode-vm.sh](deploy/launch-linode-vm.sh)
- [linode-preflight.sh](deploy/linode-preflight.sh)
- [migrate-postgres-to-linode.sh](deploy/migrate-postgres-to-linode.sh)
- [provision-vps-manual.sh](deploy/provision-vps-manual.sh)
- [provision-vps.sh](deploy/provision-vps.sh)
- [push-linode-updates.sh](deploy/push-linode-updates.sh)
- [rsync-excludes.txt](deploy/rsync-excludes.txt)
- [user-testing-runbook.md](deploy/user-testing-runbook.md)

### [scripts/desktop](desktop/README.md)

Desktop packaging helpers that prepare Electron/Next standalone outputs.

- [create-next-desktop-main.cjs](desktop/create-next-desktop-main.cjs)
- [desktop-preload.cjs](desktop/desktop-preload.cjs)
- [prepare-next-standalone.mjs](desktop/prepare-next-standalone.mjs)
- [run-next-electron-dev.mjs](desktop/run-next-electron-dev.mjs)

### [scripts/dev](dev/README.md)

Local development helpers. File overrides identify cache cleanup, networked, or process-launching scripts.

- [README.md](dev/README.md)
- [backup-cold-data.mjs](dev/backup-cold-data.mjs)
- [build-workspace.mjs](dev/build-workspace.mjs)
- [build-workspace.test.ts](dev/build-workspace.test.ts)
- [cache-clean.mjs](dev/cache-clean.mjs)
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
- [next-locks.mjs](dev/next-locks.mjs)
- [port-guard.mjs](dev/port-guard.mjs)
- [ports.mjs](dev/ports.mjs)
- [preflight-runtime.mjs](dev/preflight-runtime.mjs)
- [preflight-runtime.test.ts](dev/preflight-runtime.test.ts)
- [print-urls.mjs](dev/print-urls.mjs)
- [qa-frontend-stack.mjs](dev/qa-frontend-stack.mjs)
- [run-dev-stack.mjs](dev/run-dev-stack.mjs)
- [run-dev-stack.test.ts](dev/run-dev-stack.test.ts)
- [run-next-subapp.mjs](dev/run-next-subapp.mjs)
- [run-root-build.mjs](dev/run-root-build.mjs)
- [run-root-build.test.ts](dev/run-root-build.test.ts)
- [run-root-dev.mjs](dev/run-root-dev.mjs)
- [run-root-dev.test.ts](dev/run-root-dev.test.ts)
- [run-static-server.mjs](dev/run-static-server.mjs)
- [run-turbo-dev.mjs](dev/run-turbo-dev.mjs)
- [run-workspace-dev.mjs](dev/run-workspace-dev.mjs)
- [send-test-email.mjs](dev/send-test-email.mjs)
- [send-warmup-email.mjs](dev/send-warmup-email.mjs)
- [setup-local-machine.sh](dev/setup-local-machine.sh)
- [smoke-runtime.mjs](dev/smoke-runtime.mjs)
- [start-frontend-stack.mjs](dev/start-frontend-stack.mjs)
- [start-redpanda.mjs](dev/start-redpanda.mjs)
- [start-workspace.mjs](dev/start-workspace.mjs)
- [start-workspace.test.ts](dev/start-workspace.test.ts)
- [tail-shell-stack-logs.mjs](dev/tail-shell-stack-logs.mjs)
- [train-animation.mjs](dev/train-animation.mjs)
- [turbo-runner.mjs](dev/turbo-runner.mjs)
- [turbo-runner.test.ts](dev/turbo-runner.test.ts)
- [verify-dev-stack.mjs](dev/verify-dev-stack.mjs)
- [verify-root-runtime.mjs](dev/verify-root-runtime.mjs)
- [wsl-optimizer.mjs](dev/wsl-optimizer.mjs)

### [scripts/e2e](e2e/README.md)

Playwright specs and end-to-end test assets.

- [README.md](e2e/README.md)
- [app-shell-master.spec.ts](e2e/app-shell-master.spec.ts)
- [calendar-integration-smoke.spec.ts](e2e/calendar-integration-smoke.spec.ts)
- [chat-smoke.spec.ts](e2e/chat-smoke.spec.ts)
- [creative-create.spec.ts](e2e/creative-create.spec.ts)
- [creative-smoke.spec.ts](e2e/creative-smoke.spec.ts)
- [crm-launch.spec.ts](e2e/crm-launch.spec.ts)
- [finance-smoke.spec.ts](e2e/finance-smoke.spec.ts)
- [offline-mode.spec.ts](e2e/offline-mode.spec.ts)
- [project-management-smoke.spec.ts](e2e/project-management-smoke.spec.ts)
- [sandbox-smoke.spec.ts](e2e/sandbox-smoke.spec.ts)

### [scripts/environment](../../../../scripts/environment/README.md)

Environment contract helpers and checks used by root validation scripts.

- [check-env-contract.mjs](../../../../scripts/environment/check-env-contract.mjs)
- [check-env-contract.test.mjs](../../../../scripts/environment/check-env-contract.test.mjs)
- [env-runtime.mjs](../../../../scripts/environment/env-runtime.mjs)
- [probe-env-presence.mjs](../../../../scripts/environment/probe-env-presence.mjs)
- [run-with-env.mjs](../../../../scripts/environment/run-with-env.mjs)

### [scripts/finance](finance/README.md)

Finance ingestion and transformation helpers.

- [README.md](finance/README.md)
- [adapt-raw-export.ts](finance/adapt-raw-export.ts)
- [ingest-snapshot.test.ts](finance/ingest-snapshot.test.ts)
- [ingest-snapshot.ts](finance/ingest-snapshot.ts)
- [raw-export.sample.json](finance/raw-export.sample.json)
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

### [scripts/property](property/README.md)

Property page research helpers that can inspect submitted listing URLs, read first-party event exports, and optionally write CRM properties.

- [README.md](property/README.md)
- [page-view.mjs](property/page-view.mjs)

### [scripts/quality](quality/README.md)

Validation and QA scripts intended to inspect rather than mutate repo state, except inventory/readme generators when run with write flags.

- [README.md](quality/README.md)
- [agent-hardening-check.cjs](quality/agent-hardening-check.cjs)
- [check-accessible-tokens.mjs](quality/check-accessible-tokens.mjs)
- [check-backend-sitemap.mjs](quality/check-backend-sitemap.mjs)
- [check-content-schemas.mjs](quality/check-content-schemas.mjs)
- [check-crm-end-to-end.mjs](quality/check-crm-end-to-end.mjs)
- [check-crm-launch-readiness.mjs](quality/check-crm-launch-readiness.mjs)
- [check-device-surfaces.mjs](quality/check-device-surfaces.mjs)
- [check-git-hygiene.mjs](quality/check-git-hygiene.mjs)
- [check-memory.mjs](quality/check-memory.mjs)
- [check-objects.mjs](quality/check-objects.mjs)
- [check-package-build-policy.mjs](quality/check-package-build-policy.mjs)
- [check-package-inventory.mjs](quality/check-package-inventory.mjs)
- [check-projects-launch-readiness.mjs](quality/check-projects-launch-readiness.mjs)
- [check-readme-links.mjs](quality/check-readme-links.mjs)
- [check-readmes.mjs](quality/check-readmes.mjs)
- [check-repo-structure.mjs](quality/check-repo-structure.mjs)
- [check-scripts.mjs](quality/check-scripts.mjs)
- [check-secret-hygiene.mjs](quality/check-secret-hygiene.mjs)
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
- [root-script-matrix.mjs](quality/root-script-matrix.mjs)
- [root-script-matrix.test.ts](quality/root-script-matrix.test.ts)
- [run-app-qa.mjs](quality/run-app-qa.mjs)
- [run-crm-e2e-stack.mjs](quality/run-crm-e2e-stack.mjs)
- [run-qa-fast.mjs](quality/run-qa-fast.mjs)
- [run-qa.mjs](quality/run-qa.mjs)
- [run-wcag-audit.mjs](quality/run-wcag-audit.mjs)
- [script-inventory.mjs](quality/script-inventory.mjs)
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
- [playwright.app-shell.config.ts](testing/playwright.app-shell.config.ts)
- [playwright.calendar.config.ts](testing/playwright.calendar.config.ts)
- [playwright.chat.config.ts](testing/playwright.chat.config.ts)
- [playwright.creative-create.config.ts](testing/playwright.creative-create.config.ts)
- [playwright.creative.config.ts](testing/playwright.creative.config.ts)
- [playwright.crm.config.ts](testing/playwright.crm.config.ts)
- [playwright.finance.config.ts](testing/playwright.finance.config.ts)
- [playwright.offline.config.ts](testing/playwright.offline.config.ts)
- [playwright.projects.config.ts](testing/playwright.projects.config.ts)
- [playwright.sandbox.config.ts](testing/playwright.sandbox.config.ts)
- [run-e2e-all.mjs](testing/run-e2e-all.mjs)
- [test-changed.mjs](testing/test-changed.mjs)

### [scripts/tools](tools/README.md)

Quality orchestration and repository utility wrappers.

- [lint.mjs](tools/lint.mjs)
- [script-inventory.mjs](tools/script-inventory.mjs)

## Workspace Package Scripts

| Kind | Workspace Count | Script Count |
| --- | ---: | ---: |
| Apps | 11 | 184 |
| Packages | 45 | 60 |
| Services | 20 | 127 |

### Apps

| Workspace | Path | Script Count |
| --- | --- | ---: |
| `app-shell-app` | `apps/app-shell-app` | 20 |
| `chat-app` | `apps/chat-app` | 16 |
| `creative-app` | `apps/creative-app` | 16 |
| `crm-tool` | `apps/crm-app` | 21 |
| `customer-success` | `apps/customer-success-app` | 14 |
| `finance-app` | `apps/finance-app` | 20 |
| `legal-app` | `apps/legal-app` | 14 |
| `product-app` | `apps/product-app` | 14 |
| `project-management` | `apps/project-management-app` | 15 |
| `sandbox` | `apps/sandbox` | 17 |
| `tech` | `apps/tech-app` | 17 |

#### `app-shell-app`

Path: `apps/app-shell-app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `node ./scripts/run-next.mjs build` |
| `build:ci` | `node ./scripts/run-next.mjs build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../scripts/dev/run-workspace-dev.mjs shell` |
| `dev:raw` | `bun ./dev.mjs` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `node ./scripts/run-next.mjs start` |
| `start:ci` | `node ./scripts/run-next.mjs start:ci` |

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
| `lint` | `biome lint .` |
| `lint:fix` | `biome lint --write .` |

##### Other

| Script | Command |
| --- | --- |
| `healthcheck` | `bun ./scripts/healthcheck.mjs` |
| `clean:next-locks` | `node ./scripts/clear-stale-next-locks.mjs` |
| `docker:dev` | `docker compose -f ../../launch/compose.yaml up --build app-shell` |
| `docker:down` | `docker compose -f ../../launch/compose.yaml down` |
| `env:dev` | `node ../../scripts/dev/ports.mjs shell-env dev` |
| `env:prod` | `node ../../scripts/dev/ports.mjs shell-env prod` |

#### `chat-app`

Path: `apps/chat-app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../scripts/dev/run-next-subapp.mjs chat build` |
| `build:ci` | `bun ../../scripts/dev/run-next-subapp.mjs chat build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../scripts/dev/run-workspace-dev.mjs chat` |
| `dev:raw` | `bun ../../scripts/dev/run-next-subapp.mjs chat dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../scripts/dev/run-next-subapp.mjs chat start` |
| `start:ci` | `bun ../../scripts/dev/run-next-subapp.mjs chat start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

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
| `import:airtable-chat` | `node ./scripts/import-airtable-chat-data.mjs` |
| `schema:postgres` | `node ./scripts/generate-postgres-schema-pack.mjs` |

#### `creative-app`

Path: `apps/creative-app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../scripts/dev/run-next-subapp.mjs creative build` |
| `build:ci` | `bun ../../scripts/dev/run-next-subapp.mjs creative build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../scripts/dev/run-workspace-dev.mjs creative` |
| `dev:raw` | `bun ../../scripts/dev/run-next-subapp.mjs creative dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../scripts/dev/run-next-subapp.mjs creative start` |
| `start:ci` | `bun ../../scripts/dev/run-next-subapp.mjs creative start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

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
| `schema:postgres` | `node ./scripts/generate-postgres-schema-pack.mjs` |
| `seed:postgres` | `bun ./scripts/seed-postgres.ts` |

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
| `test` | `bun run test:production` |
| `test:production` | `bun run lint && bun run check-types && bun run test:readiness` |
| `test:readiness` | `bun test src/app/crm-alpha-readiness.test.ts src/app/crm-production-scope.test.ts src/app/crm-rollout.test.ts src/app/crm-backend-parity.test.ts src/app/crm-data-ownership.test.ts src/app/crm-production-real-data.test.ts src/app/crm-ux-hardening.test.ts src/app/crm-production-readiness.test.ts src/app/crm-operational-observability.test.ts src/app/crm-entity-registry.test.ts src/app/crm-route-manifest.test.ts src/features/crm-core/api.test.ts src/features/crm-core/workspace-writes-api.test.ts src/features/people/hooks/useCrmEnrichmentMutations.test.ts src/features/ops/pages/integrations-page-logic.test.ts` |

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
| `crm:class-audit` | `node ./scripts/check-crm-classes.mjs` |
| `crm:tooltip-audit` | `node ./scripts/check-crm-tooltips.mjs` |
| `crm:tooltip-refactor` | `node ./scripts/refactor-crm-tooltips.mjs` |
| `schema:postgres` | `node ./scripts/generate-postgres-schema-pack.mjs` |

#### `customer-success`

Path: `apps/customer-success-app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../scripts/dev/run-next-subapp.mjs success build` |
| `build:ci` | `bun ../../scripts/dev/run-next-subapp.mjs success build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../scripts/dev/run-workspace-dev.mjs success` |
| `dev:raw` | `bun ../../scripts/dev/run-next-subapp.mjs success dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../scripts/dev/run-next-subapp.mjs success start` |
| `start:ci` | `bun ../../scripts/dev/run-next-subapp.mjs success start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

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

Path: `apps/finance-app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../scripts/dev/run-next-subapp.mjs finance build` |
| `build:ci` | `bun ../../scripts/dev/run-next-subapp.mjs finance build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../scripts/dev/run-workspace-dev.mjs finance` |
| `dev:raw` | `bun ../../scripts/dev/run-next-subapp.mjs finance dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../scripts/dev/run-next-subapp.mjs finance start` |
| `start:ci` | `bun ../../scripts/dev/run-next-subapp.mjs finance start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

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
| `lint` | `biome lint src scripts public` |
| `lint:fix` | `biome lint --write src scripts public` |

##### Other

| Script | Command |
| --- | --- |
| `airtable-raw:docker:apply` | `bun ./scripts/apply-airtable-raw-schema-pack.mjs` |
| `airtable-raw:docker:down` | `docker compose -f docker-compose.airtable-raw.yml down` |
| `airtable-raw:docker:logs` | `docker compose -f docker-compose.airtable-raw.yml logs -f postgres` |
| `airtable-raw:docker:up` | `docker compose -f docker-compose.airtable-raw.yml up -d` |
| `schema:airtable-raw:postgres` | `node ./scripts/generate-airtable-raw-postgres-pack.mjs` |
| `schema:postgres` | `node ./scripts/generate-postgres-schema-pack.mjs` |

#### `legal-app`

Path: `apps/legal-app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../scripts/dev/run-next-subapp.mjs legal build` |
| `build:ci` | `bun ../../scripts/dev/run-next-subapp.mjs legal build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../scripts/dev/run-workspace-dev.mjs legal` |
| `dev:raw` | `bun ../../scripts/dev/run-next-subapp.mjs legal dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../scripts/dev/run-next-subapp.mjs legal start` |
| `start:ci` | `bun ../../scripts/dev/run-next-subapp.mjs legal start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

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

Path: `apps/product-app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../scripts/dev/run-next-subapp.mjs product build` |
| `build:ci` | `bun ../../scripts/dev/run-next-subapp.mjs product build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../scripts/dev/run-workspace-dev.mjs product` |
| `dev:raw` | `bun ../../scripts/dev/run-next-subapp.mjs product dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../scripts/dev/run-next-subapp.mjs product start` |
| `start:ci` | `bun ../../scripts/dev/run-next-subapp.mjs product start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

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

#### `project-management`

Path: `apps/project-management-app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../scripts/dev/run-next-subapp.mjs projects build` |
| `build:ci` | `bun ../../scripts/dev/run-next-subapp.mjs projects build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../scripts/dev/run-workspace-dev.mjs projects` |
| `dev:raw` | `bun ../../scripts/dev/run-next-subapp.mjs projects dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../scripts/dev/run-next-subapp.mjs projects start` |
| `start:ci` | `bun ../../scripts/dev/run-next-subapp.mjs projects start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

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
| `schema:postgres` | `node ./scripts/generate-postgres-schema-pack.mjs` |

#### `sandbox`

Path: `apps/sandbox`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../scripts/dev/run-next-subapp.mjs sandbox build` |
| `build:ci` | `bun ../../scripts/dev/run-next-subapp.mjs sandbox build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../scripts/dev/run-workspace-dev.mjs sandbox` |
| `dev:raw` | `bun ../../scripts/dev/run-next-subapp.mjs sandbox dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../scripts/dev/run-next-subapp.mjs sandbox start` |
| `start:ci` | `bun ../../scripts/dev/run-next-subapp.mjs sandbox start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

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
| `check:style-contract` | `bun run scripts/check-style-contract.mjs` |

##### Other

| Script | Command |
| --- | --- |
| `desktop:build` | `bun run build && node ../../scripts/desktop/prepare-next-standalone.mjs . && electron-builder --config desktop/electron-builder.json --publish never` |
| `desktop:dev` | `node ../../scripts/desktop/run-next-electron-dev.mjs apps/sandbox sandbox 4124 /sandbox desktop/main.cjs` |

#### `tech`

Path: `apps/tech-app`

##### Build

| Script | Command |
| --- | --- |
| `build` | `bun ../../scripts/dev/run-next-subapp.mjs tech build` |
| `build:ci` | `bun ../../scripts/dev/run-next-subapp.mjs tech build:ci` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `bun ../../scripts/dev/run-workspace-dev.mjs tech` |
| `dev:raw` | `bun ../../scripts/dev/run-next-subapp.mjs tech dev` |

##### Start

| Script | Command |
| --- | --- |
| `start` | `bun ../../scripts/dev/run-next-subapp.mjs tech start` |
| `start:ci` | `bun ../../scripts/dev/run-next-subapp.mjs tech start:ci` |

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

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
| `check:style-contract` | `bun run scripts/check-style-contract.mjs` |

##### Other

| Script | Command |
| --- | --- |
| `desktop:build` | `bun run build && node ../../scripts/desktop/prepare-next-standalone.mjs . && electron-builder --config desktop/electron-builder.json --publish never` |
| `desktop:dev` | `node ../../scripts/desktop/run-next-electron-dev.mjs apps/tech-app tech 4123 /tech desktop/main.cjs` |

### Packages

| Workspace | Path | Script Count |
| --- | --- | ---: |
| `@wa-aas/content-audiences` | `packages/libraries/content/audiences` | 1 |
| `@wa-aas/content-campaigns` | `packages/libraries/content/campaigns` | 1 |
| `@wa-aas/content-chat` | `packages/libraries/content/chat` | 1 |
| `@wa-aas/content-creative-assets` | `packages/libraries/content/creative-assets` | 1 |
| `@wa-aas/content-decks` | `packages/libraries/content/decks` | 1 |
| `@wa-aas/content-documents` | `packages/libraries/content/documents` | 1 |
| `@wa-aas/content-email-templates` | `packages/libraries/content/email-templates` | 5 |
| `@wa-aas/content-finance` | `packages/libraries/content/finance` | 1 |
| `@wa-aas/content-integrations` | `packages/libraries/content/integrations` | 2 |
| `@wa-aas/content-landers` | `packages/libraries/content/landers` | 1 |
| `@wa-aas/content-lead-magnets` | `packages/libraries/content/lead-magnets` | 1 |
| `@wa-aas/content-notifications` | `packages/libraries/content/notifications` | 1 |
| `@wa-aas/content-offers` | `packages/libraries/content/offers` | 1 |
| `@wa-aas/content-outbound` | `packages/libraries/content/outbound` | 1 |
| `@wa-aas/content-paid-traffic` | `packages/libraries/content/paid-traffic` | 1 |
| `@wa-aas/content-posts` | `packages/libraries/content/posts` | 1 |
| `@wa-aas/content-projects` | `packages/libraries/content/projects` | 1 |
| `@wa-aas/content-research` | `packages/libraries/content/research` | 1 |
| `@wa-aas/content-schema-core` | `packages/libraries/content/schema-core` | 1 |
| `@wa-aas/content-site-templates` | `packages/libraries/content/site-templates` | 2 |
| `@wa-aas/content-templates` | `packages/libraries/content/templates` | 1 |
| `@wa-aas/content-tracking` | `packages/libraries/content/tracking` | 1 |
| `@wa-aas/content-workflows` | `packages/libraries/content/workflows` | 1 |
| `@wa-aas/chat-contracts` | `packages/libraries/contracts/chat` | 1 |
| `@wa-aas/creative-contracts` | `packages/libraries/contracts/creative` | 1 |
| `@wa-aas/crm-contracts` | `packages/libraries/contracts/crm` | 1 |
| `@wa-aas/customer-success-contracts` | `packages/libraries/contracts/customer-success` | 1 |
| `@wa-aas/finance-contracts` | `packages/libraries/contracts/finance` | 1 |
| `@wa-aas/legal-contracts` | `packages/libraries/contracts/legal` | 1 |
| `@wa-aas/platform-contracts` | `packages/libraries/contracts/platform` | 1 |
| `@wa-aas/product-contracts` | `packages/libraries/contracts/product` | 1 |
| `@wa-aas/projects-contracts` | `packages/libraries/contracts/projects` | 1 |
| `@wa-aas/sandbox-contracts` | `packages/libraries/contracts/sandbox` | 1 |
| `@wa-aas/tech-contracts` | `packages/libraries/contracts/tech` | 1 |
| `@wa-aas/airtable` | `packages/libraries/data/airtable` | 1 |
| `@wa-aas/analytics` | `packages/libraries/data/analytics` | 1 |
| `@wa-aas/mock-data` | `packages/libraries/data/mock-data` | 1 |
| `@wa-aas/permissions` | `packages/libraries/data/permissions` | 1 |
| `@wa-aas/app-shell` | `packages/libraries/platform/app-shell` | 1 |
| `@wa-aas/app-shell-sdk` | `packages/libraries/platform/app-shell-sdk` | 2 |
| `@wa-aas/contracts` | `packages/libraries/platform/contracts` | 2 |
| `@wa-aas/realtime` | `packages/libraries/platform/realtime` | 1 |
| `@wa-aas/static-server` | `packages/libraries/platform/static-server` | 4 |
| `@wa-aas/ui` | `packages/libraries/platform/ui` | 3 |
| `@wa-aas/model-inventory` | `packages/tooling/model-inventory` | 3 |

#### `@wa-aas/content-audiences`

Path: `packages/libraries/content/audiences`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-campaigns`

Path: `packages/libraries/content/campaigns`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-chat`

Path: `packages/libraries/content/chat`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-creative-assets`

Path: `packages/libraries/content/creative-assets`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-decks`

Path: `packages/libraries/content/decks`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-documents`

Path: `packages/libraries/content/documents`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-email-templates`

Path: `packages/libraries/content/email-templates`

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

Path: `packages/libraries/content/finance`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-integrations`

Path: `packages/libraries/content/integrations`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Other

| Script | Command |
| --- | --- |
| `generate:credential-matrix` | `node scripts/generate-credential-matrix.mjs` |

#### `@wa-aas/content-landers`

Path: `packages/libraries/content/landers`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-lead-magnets`

Path: `packages/libraries/content/lead-magnets`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-notifications`

Path: `packages/libraries/content/notifications`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-offers`

Path: `packages/libraries/content/offers`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-outbound`

Path: `packages/libraries/content/outbound`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-paid-traffic`

Path: `packages/libraries/content/paid-traffic`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-posts`

Path: `packages/libraries/content/posts`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-projects`

Path: `packages/libraries/content/projects`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-research`

Path: `packages/libraries/content/research`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-schema-core`

Path: `packages/libraries/content/schema-core`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-site-templates`

Path: `packages/libraries/content/site-templates`

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-templates`

Path: `packages/libraries/content/templates`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-tracking`

Path: `packages/libraries/content/tracking`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/content-workflows`

Path: `packages/libraries/content/workflows`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/chat-contracts`

Path: `packages/libraries/contracts/chat`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/creative-contracts`

Path: `packages/libraries/contracts/creative`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/crm-contracts`

Path: `packages/libraries/contracts/crm`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/customer-success-contracts`

Path: `packages/libraries/contracts/customer-success`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/finance-contracts`

Path: `packages/libraries/contracts/finance`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/legal-contracts`

Path: `packages/libraries/contracts/legal`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/platform-contracts`

Path: `packages/libraries/contracts/platform`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/product-contracts`

Path: `packages/libraries/contracts/product`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/projects-contracts`

Path: `packages/libraries/contracts/projects`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/sandbox-contracts`

Path: `packages/libraries/contracts/sandbox`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/tech-contracts`

Path: `packages/libraries/contracts/tech`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/airtable`

Path: `packages/libraries/data/airtable`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/analytics`

Path: `packages/libraries/data/analytics`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/mock-data`

Path: `packages/libraries/data/mock-data`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/permissions`

Path: `packages/libraries/data/permissions`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/app-shell`

Path: `packages/libraries/platform/app-shell`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/app-shell-sdk`

Path: `packages/libraries/platform/app-shell-sdk`

##### Test

| Script | Command |
| --- | --- |
| `test` | `bun test src` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/contracts`

Path: `packages/libraries/platform/contracts`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.cjs` |

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/realtime`

Path: `packages/libraries/platform/realtime`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

#### `@wa-aas/static-server`

Path: `packages/libraries/platform/static-server`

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

Path: `packages/libraries/platform/ui`

##### Build

| Script | Command |
| --- | --- |
| `build` | `tsc -p tsconfig.build.json` |
| `build:ci` | `tsc -p tsconfig.build.json` |

##### Dev

| Script | Command |
| --- | --- |
| `dev` | `tsc -p tsconfig.build.json --watch` |

#### `@wa-aas/model-inventory`

Path: `packages/tooling/model-inventory`

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `tsc --noEmit` |

##### Audit

| Script | Command |
| --- | --- |
| `audit:design-tokens` | `bun run --cwd ../../.. ./packages/tooling/model-inventory/src/audit-design-tokenization.ts` |
| `audit:design-tokens:experience` | `bun run --cwd ../../.. ./packages/tooling/model-inventory/src/audit-design-tokenization-by-experience.ts` |

### Services

| Workspace | Path | Script Count |
| --- | --- | ---: |
| `chat-gateway` | `services/chat/chat-gateway` | 8 |
| `communication-matrix` | `services/chat/communication-matrix` | 6 |
| `external-mcp-handler` | `services/chat/external-mcp-handler` | 10 |
| `llm-plugin` | `services/chat/llm-plugin` | 7 |
| `design-pipeline` | `services/creative-app/design-pipeline` | 14 |
| `media-management` | `services/creative-app/media-management` | 3 |
| `data-pipeline` | `services/crm-tool/data-pipeline` | 9 |
| `external-api-handler` | `services/crm-tool/external-api-handler` | 9 |
| `sales-pipeline` | `services/crm-tool/sales-pipeline` | 4 |
| `bill-boy` | `services/finance-app/bill-boy` | 3 |
| `front-man` | `services/finance-app/front-man` | 3 |
| `personal-db` | `services/finance/personal-db` | 6 |
| `token-manager` | `services/finance-app/token-manager` | 3 |
| `code-pipeline` | `services/project-management/code-pipeline` | 6 |
| `report-cycler` | `services/project-management/report-cycler` | 4 |
| `agent-evals-local` | `services/sandbox/agent-evals-local` | 11 |
| `chatgpt-sync-pipeline` | `services/sandbox/chatgpt-sync-pipeline` | 7 |
| `model-management` | `services/sandbox/model-management` | 5 |
| `webApp` | `services/sandbox/model-management/webApp` | 5 |
| `repo-markdown-ingestor` | `services/App-Shell/repo-markdown-ingestor` | 9 |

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

##### Check Types

| Script | Command |
| --- | --- |
| `check-types` | `bun ../../App-Shell/app-shell/scripts/check-types.mjs` |

##### Other

| Script | Command |
| --- | --- |
| `docker:up` | `bun ./scripts/docker-up.mjs` |
| `prepare:dev` | `bun ../../App-Shell/app-shell/scripts/prepare-dev.mjs` |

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
| `test` | `node scripts/smoke-test.js` |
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

Path: `services/creative-app/design-pipeline`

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

Path: `services/creative-app/media-management`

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

Path: `services/crm-tool/data-pipeline`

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

#### `external-api-handler`

Path: `services/crm-tool/external-api-handler`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |
| `test:smoke` | `node scripts/smoke-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `catalog` | `node src/index.js catalog` |
| `create` | `node src/index.js create` |
| `improve` | `node src/index.js improve` |
| `manage` | `node src/index.js manage` |
| `plan` | `node src/index.js plan` |
| `tools` | `node src/index.js tools` |
| `validate` | `node src/index.js validate` |

#### `sales-pipeline`

Path: `services/crm-tool/sales-pipeline`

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

#### `bill-boy`

Path: `services/finance-app/bill-boy`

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

Path: `services/finance-app/front-man`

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
| `docker:apply` | `bun scripts/apply-schema-pack.mjs` |
| `docker:down` | `docker compose down` |
| `docker:logs` | `docker compose logs -f postgres` |
| `docker:up` | `docker compose up -d` |
| `schema:postgres` | `node scripts/generate-postgres-schema-pack.mjs` |
| `snapshot:export-local` | `bun scripts/export-local-snapshot.mjs` |

#### `token-manager`

Path: `services/finance-app/token-manager`

##### Test

| Script | Command |
| --- | --- |
| `test` | `node scripts/smoke-test.js` |

##### Other

| Script | Command |
| --- | --- |
| `approve` | `node src/index.js approve` |
| `bill` | `node src/index.js bill` |

#### `code-pipeline`

Path: `services/project-management/code-pipeline`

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
| `spend` | `node src/index.js spend` |
| `usage` | `node scripts/print-token-usage.js` |
| `validate` | `node src/index.js validate` |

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

#### `agent-evals-local`

Path: `services/sandbox/agent-evals-local`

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

#### `chatgpt-sync-pipeline`

Path: `services/sandbox/chatgpt-sync-pipeline`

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

#### `model-management`

Path: `services/sandbox/model-management`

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

#### `webApp`

Path: `services/sandbox/model-management/webApp`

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

##### Test

| Script | Command |
| --- | --- |
| `smoke` | `node scripts/smoke-test.js` |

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
| `apps/app-shell-app/scripts` | 5 |
| `apps/chat-app/scripts` | 4 |
| `apps/creative-app/scripts` | 2 |
| `apps/crm-app/scripts` | 4 |
| `apps/finance-app/scripts` | 4 |
| `apps/project-management-app/scripts` | 1 |
| `apps/sandbox/scripts` | 1 |
| `apps/sandbox/src/scripts` | 1 |
| `apps/tech-app/scripts` | 1 |
| `apps/tech-app/src/scripts` | 1 |
| `packages/libraries/content/integrations/scripts` | 1 |
| `packages/libraries/platform/contracts/scripts` | 1 |
| `services/App-Shell/app-shell/scripts` | 3 |
| `services/chat/chat-gateway/scripts` | 17 |
| `services/chat/communication-matrix/scripts` | 2 |
| `services/chat/external-mcp-handler/scripts` | 2 |
| `services/chat/llm-plugin/scripts` | 2 |
| `services/creative-app/design-pipeline/scripts` | 1 |
| `services/creative-app/media-management/scripts` | 1 |
| `services/crm-tool/data-pipeline/scripts` | 1 |
| `services/crm-tool/external-api-handler/scripts` | 1 |
| `services/crm-tool/sales-pipeline/scripts` | 1 |
| `services/finance-app/bill-boy/scripts` | 1 |
| `services/finance-app/front-man/scripts` | 1 |
| `services/finance/personal-db/scripts` | 4 |
| `services/finance-app/token-manager/scripts` | 1 |
| `services/project-management/code-pipeline/scripts` | 2 |
| `services/App-Shell/platform-ops/scripts` | 1 |
| `services/project-management/report-cycler/scripts` | 1 |
| `services/sandbox/agent-evals-local/scripts` | 11 |
| `services/sandbox/chatgpt-sync-pipeline/scripts` | 1 |
| `services/sandbox/model-management/scripts` | 4 |
| `services/App-Shell/repo-markdown-ingestor/scripts` | 5 |
| `services/sandbox/scripts` | 0 |

### [apps/app-shell-app/scripts](../apps/app-shell-app/scripts/README.md)

- [clear-stale-next-locks.mjs](../apps/app-shell-app/scripts/clear-stale-next-locks.mjs)
- [healthcheck.mjs](../apps/app-shell-app/scripts/healthcheck.mjs)
- [run-next.mjs](../apps/app-shell-app/scripts/run-next.mjs)
- [set-urls-dev.sh](../apps/app-shell-app/scripts/set-urls-dev.sh)
- [set-urls-prod.sh](../apps/app-shell-app/scripts/set-urls-prod.sh)

### [apps/chat-app/scripts](../apps/chat-app/scripts/README.md)

- [dev.mjs](../apps/chat-app/scripts/dev.mjs)
- [generate-postgres-schema-pack.mjs](../apps/chat-app/scripts/generate-postgres-schema-pack.mjs)
- [import-airtable-chat-data.mjs](../apps/chat-app/scripts/import-airtable-chat-data.mjs)
- [run-next.mjs](../apps/chat-app/scripts/run-next.mjs)

### [apps/creative-app/scripts](../apps/creative-app/scripts/README.md)

- [generate-postgres-schema-pack.mjs](../apps/creative-app/scripts/generate-postgres-schema-pack.mjs)
- [seed-postgres.ts](../apps/creative-app/scripts/seed-postgres.ts)

### [apps/crm-app/scripts](../apps/crm-app/scripts/README.md)

- [check-crm-classes.mjs](../apps/crm-app/scripts/check-crm-classes.mjs)
- [check-crm-tooltips.mjs](../apps/crm-app/scripts/check-crm-tooltips.mjs)
- [generate-postgres-schema-pack.mjs](../apps/crm-app/scripts/generate-postgres-schema-pack.mjs)
- [refactor-crm-tooltips.mjs](../apps/crm-app/scripts/refactor-crm-tooltips.mjs)

### [apps/finance-app/scripts](../apps/finance-app/scripts/README.md)

- [apply-airtable-raw-schema-pack.mjs](../apps/finance-app/scripts/apply-airtable-raw-schema-pack.mjs)
- [apply-airtable-raw-schema-pack.sh](../apps/finance-app/scripts/apply-airtable-raw-schema-pack.sh)
- [generate-airtable-raw-postgres-pack.mjs](../apps/finance-app/scripts/generate-airtable-raw-postgres-pack.mjs)
- [generate-postgres-schema-pack.mjs](../apps/finance-app/scripts/generate-postgres-schema-pack.mjs)

### [apps/project-management-app/scripts](../apps/project-management-app/scripts/README.md)

- [generate-postgres-schema-pack.mjs](../apps/project-management-app/scripts/generate-postgres-schema-pack.mjs)

### [apps/sandbox/scripts](../apps/sandbox/scripts/README.md)

- [check-style-contract.mjs](../apps/sandbox/scripts/check-style-contract.mjs)

### [apps/sandbox/src/scripts](../apps/sandbox/src/scripts/README.md)

- [analyze-build.js](../apps/sandbox/src/scripts/analyze-build.js)

### [apps/tech-app/scripts](../apps/tech-app/scripts/README.md)

- [check-style-contract.mjs](../apps/tech-app/scripts/check-style-contract.mjs)

### [apps/tech-app/src/scripts](../apps/tech-app/src/scripts/README.md)

- [analyze-build.js](../apps/tech-app/src/scripts/analyze-build.js)

### [packages/libraries/content/integrations/scripts](../packages/libraries/content/integrations/scripts/README.md)

- [generate-credential-matrix.mjs](../packages/libraries/content/integrations/scripts/generate-credential-matrix.mjs)

### [packages/libraries/platform/contracts/scripts](../packages/libraries/platform/contracts/scripts/README.md)

- [smoke-test.cjs](../packages/libraries/platform/contracts/scripts/smoke-test.cjs)

### [services/App-Shell/app-shell/scripts](../services/App-Shell/app-shell/scripts/README.md)

- [build.mjs](../services/App-Shell/app-shell/scripts/build.mjs)
- [check-types.mjs](../services/App-Shell/app-shell/scripts/check-types.mjs)
- [prepare-dev.mjs](../services/App-Shell/app-shell/scripts/prepare-dev.mjs)

### [services/chat/chat-gateway/scripts](../services/chat/chat-gateway/scripts/README.md)

- [build.sh](../services/chat/chat-gateway/scripts/build.sh)
- [compile.mjs](../services/chat/chat-gateway/scripts/compile.mjs)
- [compile.sh](../services/chat/chat-gateway/scripts/compile.sh)
- [dev.sh](../services/chat/chat-gateway/scripts/dev.sh)
- [docker-up.mjs](../services/chat/chat-gateway/scripts/docker-up.mjs)
- [docker-up.sh](../services/chat/chat-gateway/scripts/docker-up.sh)
- [gradle-runner.mjs](../services/chat/chat-gateway/scripts/gradle-runner.mjs)
- [resolve-env.mjs](../services/chat/chat-gateway/scripts/resolve-env.mjs)
- [resolve-env.test.ts](../services/chat/chat-gateway/scripts/resolve-env.test.ts)
- [run.mjs](../services/chat/chat-gateway/scripts/run.mjs)
- [run.sh](../services/chat/chat-gateway/scripts/run.sh)
- [runtime-env.mjs](../services/chat/chat-gateway/scripts/runtime-env.mjs)
- [source-env.local.example.sh](../services/chat/chat-gateway/scripts/source-env.local.example.sh)
- [start-ci.mjs](../services/chat/chat-gateway/scripts/start-ci.mjs)

### [services/chat/communication-matrix/scripts](../services/chat/communication-matrix/scripts/README.md)

- [library-test.js](../services/chat/communication-matrix/scripts/library-test.js)
- [smoke-test.js](../services/chat/communication-matrix/scripts/smoke-test.js)

### [services/chat/external-mcp-handler/scripts](../services/chat/external-mcp-handler/scripts/README.md)

- [library-test.js](../services/chat/external-mcp-handler/scripts/library-test.js)
- [smoke-test.js](../services/chat/external-mcp-handler/scripts/smoke-test.js)

### [services/chat/llm-plugin/scripts](../services/chat/llm-plugin/scripts/README.md)

- [library-test.js](../services/chat/llm-plugin/scripts/library-test.js)
- [smoke-test.js](../services/chat/llm-plugin/scripts/smoke-test.js)

### [services/creative-app/design-pipeline/scripts](../services/creative-app/design-pipeline/scripts/README.md)

- [smoke-test.js](../services/creative-app/design-pipeline/scripts/smoke-test.js)

### [services/creative-app/media-management/scripts](../services/creative-app/media-management/scripts/README.md)

- [smoke-test.js](../services/creative-app/media-management/scripts/smoke-test.js)

### [services/crm-tool/data-pipeline/scripts](../services/crm-tool/data-pipeline/scripts/README.md)

- [smoke-test.js](../services/crm-tool/data-pipeline/scripts/smoke-test.js)

### [services/crm-tool/external-api-handler/scripts](../services/crm-tool/external-api-handler/scripts/README.md)

- [smoke-test.js](../services/crm-tool/external-api-handler/scripts/smoke-test.js)

### [services/crm-tool/sales-pipeline/scripts](../services/crm-tool/sales-pipeline/scripts/README.md)

- [smoke-test.js](../services/crm-tool/sales-pipeline/scripts/smoke-test.js)

### [services/finance-app/bill-boy/scripts](../services/finance-app/bill-boy/scripts/README.md)

- [smoke-test.js](../services/finance-app/bill-boy/scripts/smoke-test.js)

### [services/finance-app/front-man/scripts](../services/finance-app/front-man/scripts/README.md)

- [smoke-test.js](../services/finance-app/front-man/scripts/smoke-test.js)

### [services/finance/personal-db/scripts](../services/finance/personal-db/scripts/README.md)

- [apply-schema-pack.mjs](../services/finance/personal-db/scripts/apply-schema-pack.mjs)
- [apply-schema-pack.sh](../services/finance/personal-db/scripts/apply-schema-pack.sh)
- [export-local-snapshot.mjs](../services/finance/personal-db/scripts/export-local-snapshot.mjs)
- [generate-postgres-schema-pack.mjs](../services/finance/personal-db/scripts/generate-postgres-schema-pack.mjs)

### [services/finance-app/token-manager/scripts](../services/finance-app/token-manager/scripts/README.md)

- [smoke-test.js](../services/finance-app/token-manager/scripts/smoke-test.js)

### [services/project-management/code-pipeline/scripts](../services/project-management/code-pipeline/scripts/README.md)

- [print-token-usage.js](../services/project-management/code-pipeline/scripts/print-token-usage.js)
- [smoke-test.js](../services/project-management/code-pipeline/scripts/smoke-test.js)

### [services/App-Shell/platform-ops/scripts](../services/App-Shell/platform-ops/scripts/README.md)

- [generate-import-graph.ts](../services/App-Shell/platform-ops/scripts/generate-import-graph.ts)

### [services/project-management/report-cycler/scripts](../services/project-management/report-cycler/scripts/README.md)

- [smoke-test.js](../services/project-management/report-cycler/scripts/smoke-test.js)

### [services/sandbox/agent-evals-local/scripts](../services/sandbox/agent-evals-local/scripts/README.md)

- [agent-browser-smoke.mjs](../services/sandbox/agent-evals-local/scripts/agent-browser-smoke.mjs)
- [browser-use-runner.py](../services/sandbox/agent-evals-local/scripts/browser-use-runner.py)
- [browser-use-smoke.sh](../services/sandbox/agent-evals-local/scripts/browser-use-smoke.sh)
- [common.sh](../services/sandbox/agent-evals-local/scripts/common.sh)
- [goose-smoke.sh](../services/sandbox/agent-evals-local/scripts/goose-smoke.sh)
- [load-env.mjs](../services/sandbox/agent-evals-local/scripts/load-env.mjs)
- [openclaw-smoke.mjs](../services/sandbox/agent-evals-local/scripts/openclaw-smoke.mjs)
- [run-comparison.mjs](../services/sandbox/agent-evals-local/scripts/run-comparison.mjs)
- [setup-browser-use.sh](../services/sandbox/agent-evals-local/scripts/setup-browser-use.sh)
- [setup-goose.sh](../services/sandbox/agent-evals-local/scripts/setup-goose.sh)
- [setup-uv.sh](../services/sandbox/agent-evals-local/scripts/setup-uv.sh)

### [services/sandbox/chatgpt-sync-pipeline/scripts](../services/sandbox/chatgpt-sync-pipeline/scripts/README.md)

- [smoke-test.js](../services/sandbox/chatgpt-sync-pipeline/scripts/smoke-test.js)

### [services/sandbox/model-management/scripts](../services/sandbox/model-management/scripts/README.md)

- [clean-all.sh](../services/sandbox/model-management/scripts/clean-all.sh)
- [run-gradle.mjs](../services/sandbox/model-management/scripts/run-gradle.mjs)
- [run-gradle.test.ts](../services/sandbox/model-management/scripts/run-gradle.test.ts)
- [source-env.sh](../services/sandbox/model-management/scripts/source-env.sh)

### [services/App-Shell/repo-markdown-ingestor/scripts](../services/App-Shell/repo-markdown-ingestor/scripts/README.md)

- [forecast-tasks.js](../services/App-Shell/repo-markdown-ingestor/scripts/forecast-tasks.js)
- [forecast-work.js](../services/App-Shell/repo-markdown-ingestor/scripts/forecast-work.js)
- [plan-daily-work.js](../services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js)
- [plan-markdown-work.js](../services/App-Shell/repo-markdown-ingestor/scripts/plan-markdown-work.js)
- [smoke-test.js](../services/App-Shell/repo-markdown-ingestor/scripts/smoke-test.js)

### [services/sandbox/scripts](../services/sandbox/scripts/README.md)

- No tracked script files.
