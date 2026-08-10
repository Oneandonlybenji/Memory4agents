# Script Test Index (Red / Yellow / Green)

Generated: 2026-06-30T22:51:04.767Z

Two GYR ratings per root `bun run <script>`:

- **Test** — did the script run and pass (from the last recorded run).
- **Use** — how safe it is to *invoke*, derived from run-class (independent of the test result).

Regenerate / update with:

```bash
bun scripts/tools/script-test-index.mjs --run-safe --md   # run all safe probes + rewrite this file
bun scripts/tools/script-test-index.mjs --run <name>      # verify one script
bun scripts/tools/script-test-index.mjs --md             # rewrite from cached results (no runs)
```

## Legend

**Test** — does it pass:

| Badge | Meaning |
| --- | --- |
| 🟢 GREEN | Ran and exited 0 |
| 🔴 RED | Ran and failed (non-zero exit or timeout) |
| 🟡 YELLOW | Not auto-run — needs manual verification (destructive / networked / launches a server / long build / unclassified) |
| ⚪ GREY | Not yet attempted |

**Use** — how safe to run (from run-class):

| Badge | Meaning |
| --- | --- |
| 🟢 GREEN | Safe to run anytime — read-only probe |
| 🟡 YELLOW | Run deliberately — slow build/QA, launches a server, networked / spends tokens, or unclassified |
| 🔴 RED | Authorize first — destructive: mutates infra/data (deploys, db apply, backups, docker down, `:write`) |

## Summary

| Axis | 🟢 Green | 🔴 Red | 🟡 Yellow | ⚪ Grey | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Test** (passes) | 11 | 10 | 147 | 2 | 170 |
| **Use** (safe to run) | 16 | 10 | 144 | — | 170 |

Run-class breakdown: `unknown`=79, `heavy`=14, `service`=47, `probe`=16, `destructive`=10, `networked`=4

Purpose breakdown: `maintenance`=59, `development`=68, `feature`=43

Runner breakdown: `bun`=162, `native`=3, `node`=5

## agent

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `agent:skill:refresh` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/tools/agent-skill-refresh.mjs` |
| 🟡 | 🟡 | `agent:skill:refresh:check` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/tools/agent-skill-refresh.mjs --check` |

## browser

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `browser:build` | feature | bun | unknown | unclassified — verify manually | `bun run --cwd server-launcher/launch/apps/Browser build` |
| 🟡 | 🟡 | `browser:check` | feature | bun | heavy | Manual: Browser p0 check builds the Vite app and runs Rust checks; not an auto-r | `bun run --cwd server-launcher/launch/apps/Browser p0:check` |
| 🟡 | 🟡 | `browser:dev` | feature | bun | unknown | unclassified — verify manually | `bun run --cwd server-launcher/launch/apps/Browser dev` |
| 🟡 | 🟡 | `browser:install` | feature | bun | unknown | unclassified — verify manually | `bun install --cwd server-launcher/launch/apps/Browser --frozen-lockfile` |
| 🟢 | 🟢 | `browser:rust:check` | feature | bun | probe | ok in 0.3s | `bun run --cwd server-launcher/launch/apps/Browser rust:check` |
| 🟡 | 🟡 | `browser:rust:test` | feature | bun | unknown | unclassified — verify manually | `bun run --cwd server-launcher/launch/apps/Browser rust:test` |

## build

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟢 | 🟡 | `build` | development | bun | unknown | scope=all: all 10 apps + app-shell + chat-gateway backend + webApp build. Requir | `bun --no-install scripts/dev/run-root-build.mjs --scope all` |
| 🟡 | 🟡 | `build:all` | development | bun | heavy | full/profile build (minutes) | `bun --no-install scripts/dev/run-root-build.mjs --scope all` |
| 🟢 | 🟡 | `build:backend` | development | bun | heavy | chat-gateway BUILDS (BUILD SUCCESSFUL); separate from runtime start which hits F | `bun --no-install scripts/dev/run-root-build.mjs --scope backend` |
| 🟡 | 🟡 | `build:backend:ci` | development | bun | heavy | full/profile build (minutes) | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope backend` |
| 🟡 | 🟡 | `build:ci` | development | bun | heavy | full/profile build (minutes) | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope profile:production` |
| 🟡 | 🟡 | `build:crm` | development | bun | heavy | full/profile build (minutes) | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:crm` |
| 🟢 | 🟡 | `build:frontend` | development | bun | heavy | all frontend apps compiled in scope=all build | `bun --no-install scripts/dev/run-root-build.mjs --scope frontend` |
| 🟡 | 🟡 | `build:full` | development | bun | heavy | full/profile build (minutes) | `bun --no-install scripts/dev/run-root-build.mjs --scope full` |
| 🟡 | 🟡 | `build:services` | development | bun | heavy | full/profile build (minutes) | `bun --no-install scripts/dev/run-root-build.mjs --scope services` |

## cf

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `cf:tunnel:check` | feature | bun | networked | deploys to / tunnels Cloudflare | `bun apps/app-shell-app/scripts/check-cloudflare-domain-strategy.ts` |
| 🟡 | 🟡 | `cf:tunnel:generate` | feature | bun | networked | deploys to / tunnels Cloudflare | `bun apps/app-shell-app/scripts/check-cloudflare-domain-strategy.ts --write` |
| 🟡 | 🟡 | `cf:tunnel:plan` | feature | bun | networked | deploys to / tunnels Cloudflare | `bun apps/app-shell-app/scripts/check-cloudflare-domain-strategy.ts --plan` |
| 🟡 | 🟡 | `cf:tunnel:sync` | feature | bun | networked | deploys to / tunnels Cloudflare | `bun apps/app-shell-app/scripts/check-cloudflare-domain-strategy.ts --sync` |

## check

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟢 | 🟢 | `check:app-loaders` | maintenance | bun | probe | ok in 0.1s | `bun --no-install scripts/repo/check-app-loaders.mjs` |
| 🟢 | 🟢 | `check:catalog-paths` | maintenance | bun | probe | ok in 0.2s | `bun --no-install scripts/repo/cli.mjs validate` |
| 🟢 | 🟢 | `check:component-coverage` | maintenance | bun | probe | ok in 0.1s | `bun --no-install design_system/scripts/check-component-coverage.mjs` |

## check-types

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `check-types` | development | bun | unknown | inconclusive: exceeded 180s timeout | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always` |

## crm

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `crm:backfill:hvac` | feature | bun | unknown | unclassified — verify manually | `bun scripts/dev/backfill-hvac-companies.mjs` |
| 🟡 | 🟡 | `crm:company-enrichment:audit` | feature | bun | unknown | unclassified — verify manually | `bun scripts/quality/audit-crm-company-enrichment-readiness.mjs` |
| 🟡 | 🟡 | `crm:company-enrichment:batch` | feature | bun | unknown | unclassified — verify manually | `bun scripts/dev/plan-crm-company-enrichment-batch.mjs` |
| 🟡 | 🟡 | `crm:company-enrichment:discover-sites` | feature | bun | unknown | unclassified — verify manually | `bun scripts/dev/discover-crm-company-owned-sites.mjs` |
| 🟡 | 🟡 | `crm:company-enrichment:external-discovery` | feature | bun | unknown | unclassified — verify manually | `bun scripts/dev/plan-crm-company-external-discovery.mjs` |
| 🟡 | 🟡 | `crm:company-enrichment:import-discoveries` | feature | bun | unknown | unclassified — verify manually | `bun scripts/dev/import-crm-company-owned-site-discoveries.mjs` |
| 🟡 | 🟡 | `crm:company-enrichment:normalize` | feature | bun | unknown | unclassified — verify manually | `bun scripts/dev/normalize-crm-company-domains.mjs` |
| 🟡 | 🟡 | `crm:company-enrichment:promotions` | feature | bun | unknown | unclassified — verify manually | `bun scripts/dev/review-crm-company-enrichment-promotions.mjs` |
| 🟡 | 🟡 | `crm:company-enrichment:providers` | feature | bun | unknown | unclassified — verify manually | `bun scripts/dev/seed-crm-company-enrichment-providers.mjs` |
| 🟡 | 🟡 | `crm:company-enrichment:search-sites` | feature | bun | unknown | unclassified — verify manually | `bun scripts/dev/search-crm-company-owned-sites.mjs` |
| 🟡 | 🟡 | `crm:enable-local-flag` | feature | bun | unknown | unclassified — verify manually | `bun scripts/dev/enable-local-crm-feature-flag.mjs` |
| 🟡 | 🟡 | `crm:facebook-groups-agent` | feature | bun | unknown | unclassified — verify manually | `bun --no-install services/crm/crm-service/signal-connectors/scripts/run-facebook-group-key` |
| 🟡 | 🟡 | `crm:job-posts-agent` | feature | bun | unknown | unclassified — verify manually | `bun --no-install services/crm/crm-service/signal-connectors/scripts/run-job-post-company-a` |

## db

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🔴 | `db:flyway` | feature | bun | destructive | applies DB schema / migrations / imports | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs` |
| 🟡 | 🔴 | `db:flyway:validate` | feature | bun | destructive | applies DB schema / migrations / imports | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs validate` |
| 🟡 | 🔴 | `db:local:apply` | feature | bun | destructive | applies DB schema / migrations / imports | `bun apps/app-shell-app/platform-ops/scripts/db/apply-local-data-targets.mjs` |
| 🟡 | 🟡 | `db:migrations:check-duplicates` | feature | bun | unknown | unclassified — verify manually | `bun apps/app-shell-app/platform-ops/scripts/db/check-flyway-duplicate-versions.mjs` |
| 🔴 | 🟡 | `db:migrations:doctor` | feature | bun | unknown | exit 1: $ bun services/sandbox/scripts/db/migration-doctor.mjs \| error: Module  | `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs` |
| 🟡 | 🟡 | `db:schema:generate` | feature | bun | unknown | unclassified — verify manually | `bun apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` |
| 🟡 | 🔴 | `db:schema:sync` | feature | bun | destructive | applies DB schema / migrations / imports | `bun apps/app-shell-app/platform-ops/scripts/db/sync-schema-packs.mjs` |
| 🟡 | 🟡 | `db:sql:runtime-drift` | feature | bun | unknown | unclassified — verify manually | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-runtime-drift-report.mjs` |

## dev

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `dev` | development | bun | unknown | unclassified — verify manually | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --skip-build` |
| 🟡 | 🟡 | `dev:all` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --scope all` |
| 🟡 | 🟡 | `dev:all-apps` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --profile all-apps` |
| 🟡 | 🟡 | `dev:all:fast` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --skip-build` |
| 🟡 | 🟡 | `dev:all:force` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --force-build` |
| 🟡 | 🟡 | `dev:app-shell` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --profile app-shell` |
| 🟡 | 🟡 | `dev:backend` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --backend-only` |
| 🟡 | 🟡 | `dev:backend:deps` | development | native | service | launches dev/long-lived server | `docker compose -f launch/compose.yaml --profile platform up -d` |
| 🟡 | 🟡 | `dev:chat` | development | bun | service | launches dev/long-lived server | `bun run dev:focus chat --start` |
| 🟡 | 🟡 | `dev:creative` | development | bun | service | launches dev/long-lived server | `bun run dev:focus creative --start` |
| 🟡 | 🟡 | `dev:crm` | development | bun | service | launches dev/long-lived server | `bun run dev:focus crm --start` |
| 🟡 | 🟡 | `dev:crm-frontend` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --profile crm-frontend` |
| 🟡 | 🟡 | `dev:doctor` | development | bun | service | launches dev/long-lived server | `bun scripts/dev/doctor-machine.mjs` |
| 🟡 | 🟡 | `dev:domain:down` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/dev-domain-tunnel.mjs down` |
| 🟡 | 🟡 | `dev:domain:logs` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/dev-domain-tunnel.mjs logs` |
| 🟡 | 🟡 | `dev:domain:ps` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/dev-domain-tunnel.mjs ps` |
| 🟡 | 🟡 | `dev:domain:up` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/dev-domain-tunnel.mjs up --mode required` |
| 🟡 | 🟡 | `dev:domain:up:auto` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/dev-domain-tunnel.mjs up --mode auto` |
| 🟡 | 🟡 | `dev:fast` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --skip-build` |
| 🟡 | 🟡 | `dev:finance` | development | bun | service | launches dev/long-lived server | `bun run dev:focus finance --start` |
| 🟡 | 🟡 | `dev:focus` | development | bun | service | launches dev/long-lived server | `bun scripts/dev/focus-workspace.mjs` |
| 🟡 | 🟡 | `dev:front-end` | development | bun | service | launches dev/long-lived server | `bun run dev:focus front-end --start` |
| 🟡 | 🟡 | `dev:frontend` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-dev-stack.mjs --profile frontend` |
| 🟡 | 🟡 | `dev:full` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --frontend-fallback auto` |
| 🟡 | 🟡 | `dev:full-cycle` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --force-build` |
| 🟡 | 🟡 | `dev:legal` | development | bun | service | launches dev/long-lived server | `bun run dev:focus legal --start` |
| 🟡 | 🟡 | `dev:local` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --skip-build` |
| 🟡 | 🟡 | `dev:model-management` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --profile model-management` |
| 🟡 | 🟡 | `dev:model-management-webapp` | development | bun | service | launches dev/long-lived server | `bun run --cwd services/App-Shell/model-management/webApp dev` |
| 🟡 | 🟡 | `dev:monitoring` | development | native | service | launches dev/long-lived server | `docker compose -f launch/compose.yaml --profile monitoring up -d` |
| 🟡 | 🟡 | `dev:next` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --profile next` |
| 🟡 | 🟡 | `dev:ports:clear` | development | bun | service | launches dev/long-lived server | `bun scripts/dev/clear-dev-ports.mjs` |
| 🟡 | 🟡 | `dev:prepare` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/build-workspace.mjs prepare --scope profile:projects` |
| 🟡 | 🟡 | `dev:prepare:backend` | development | bun | service | launches dev/long-lived server | `bun --no-install run --cwd services/chat/chat-gateway prepare:dev` |
| 🟡 | 🟡 | `dev:product` | development | bun | service | launches dev/long-lived server | `bun run dev:focus product --start` |
| 🟡 | 🟡 | `dev:production` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-root-dev.mjs --profile production` |
| 🟡 | 🟡 | `dev:projects` | development | bun | service | launches dev/long-lived server | `bun run dev:focus projects --start` |
| 🟡 | 🟡 | `dev:sandbox` | development | bun | service | launches dev/long-lived server | `bun run dev:focus sandbox --start` |
| 🟡 | 🟡 | `dev:stack` | development | bun | service | launches dev/long-lived server | `bun --no-install scripts/dev/run-dev-stack.mjs` |
| 🟡 | 🟡 | `dev:success` | development | bun | service | launches dev/long-lived server | `bun run dev:focus success --start` |
| 🟡 | 🟡 | `dev:tech` | development | bun | service | launches dev/long-lived server | `bun run dev:focus tech --start` |
| 🟡 | 🟡 | `dev:urls` | development | bun | service | launches dev/long-lived server | `bun scripts/dev/print-urls.mjs` |
| 🟡 | 🟡 | `dev:verify` | development | bun | service | launches dev/long-lived server | `bun scripts/dev/verify-dev-stack.mjs` |

## docker

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🔴 | `docker:crm:backfill:govcon-factoring` | feature | bun | destructive | backfills data into stores | `bun scripts/dev/backfill-government-contractors-invoice-factoring-companies.mjs` |
| 🟡 | 🔴 | `docker:crm:backfill:landscaping-companies` | feature | bun | destructive | backfills data into stores | `bun scripts/dev/backfill-landscaping-companies.mjs` |
| 🟡 | 🔴 | `docker:crm:backfill:roofing-contractors` | feature | bun | destructive | backfills data into stores | `bun scripts/dev/backfill-roofing-companies.mjs` |
| 🟡 | 🔴 | `docker:crm:backfill:roofing-nrca-es1-gt1` | feature | bun | destructive | backfills data into stores | `bun scripts/dev/backfill-nrca-es1-gt1-roofing-companies.mjs` |
| 🟡 | 🔴 | `docker:crm:backfill:solar-bestcompany` | feature | bun | destructive | backfills data into stores | `bun scripts/dev/backfill-bestcompany-solar-companies.mjs` |
| 🟡 | 🔴 | `docker:crm:backfill:us-medspas` | feature | bun | destructive | backfills data into stores | `bun scripts/dev/backfill-us-medspa-companies.mjs` |

## figma

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `figma:urlgrab` | maintenance | bun | unknown | unclassified — verify manually | `bun scripts/tools/figma-capture-url.mjs` |

## format

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `format:check` | development | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/check-biome-format-changed.mjs` |

## forms

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `forms:check` | feature | bun | unknown | unclassified — verify manually | `bun scripts/forms/generate.mjs --check` |
| 🟡 | 🟡 | `forms:generate` | feature | bun | unknown | unclassified — verify manually | `bun scripts/forms/generate.mjs` |

## index

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `index:check` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/check-index-accuracy.mjs` |
| 🟡 | 🟡 | `index:check:write` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/check-index-accuracy.mjs --write` |
| 🟡 | 🟡 | `index:crm-functions` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install services/crm/crm-service/scripts/catalog-crm-function-scripts.mjs` |
| 🟡 | 🟡 | `index:crm-functions:check` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install services/crm/crm-service/scripts/catalog-crm-function-scripts.mjs --check` |
| 🟡 | 🟡 | `index:kotlin-source` | maintenance | native | unknown | unclassified — verify manually | `python3 scripts/gen-kotlin-index.py` |
| 🟡 | 🟡 | `index:model-contracts` | maintenance | bun | unknown | unclassified — verify manually | `bun run --cwd apps/app-shell-app/model-inventory contract:generate` |
| 🟡 | 🟡 | `index:model-contracts:check` | maintenance | bun | heavy | Manual: model contract drift check can exceed the probe budget. | `bun run --cwd apps/app-shell-app/model-inventory contract:check` |
| 🟡 | 🟡 | `index:refresh` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/refresh-indexes.mjs` |
| 🟡 | 🟡 | `index:refresh:check` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/refresh-indexes.mjs --check` |
| 🟡 | 🟡 | `index:refresh:coverage` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/index-refresh-coverage.mjs` |
| 🟡 | 🟡 | `index:refresh:coverage:check` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/index-refresh-coverage.mjs --check` |
| 🟡 | 🟡 | `index:refresh:dry-run` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/refresh-indexes.mjs --dry-run` |
| 🟡 | 🟡 | `index:sql:filename-guard` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-port-app-filename-guard.mj` |
| 🟡 | 🟡 | `index:sql:ownership` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs ` |
| 🟡 | 🟡 | `index:sql:phase1` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.` |
| 🟡 | 🟡 | `index:sql:phase1:check` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.` |
| 🟡 | 🟡 | `index:sql:phase2` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.` |
| 🟡 | 🟡 | `index:sql:phase2:check` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.` |

## lint

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🔴 | 🟡 | `lint` | development | bun | unknown | exit 1: Cached:    0 cached, 13 total \|   Time:    34.865s  \| Failed:    @wa-a | `bun --no-install scripts/dev/run-turbo-task.mjs lint --continue=always` |
| 🟡 | 🟡 | `lint:apps` | development | bun | unknown | unclassified — verify manually | `bun scripts/quality/lint-all-apps.mjs` |
| 🟡 | 🟡 | `lint:apps:a11y` | development | bun | unknown | unclassified — verify manually | `bun scripts/quality/lint-all-apps.mjs --a11y` |

## memory

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `memory:organize` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/memory-organize.mjs` |
| 🟡 | 🟡 | `memory:organize:dry-run` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/memory-organize.mjs --dry-run` |
| 🟡 | 🟡 | `memory:refresh` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install services/project-management/project-mangement-service/memory-refresh/src/` |
| 🟢 | 🟡 | `memory:refresh:dry-run` | maintenance | bun | unknown | ok in 58.0s | `bun --no-install services/project-management/project-mangement-service/memory-refresh/src/` |

## nuke

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `nuke:caches` | maintenance | bun | unknown | unclassified — verify manually | `bun scripts/nuke-caches.ts` |
| 🟡 | 🟡 | `nuke:caches:dry-run` | maintenance | bun | unknown | unclassified — verify manually | `bun scripts/nuke-caches.ts --dry-run` |

## pm

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `pm:scrolls:refresh` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/update-pm-scrolls.mjs` |
| 🟡 | 🟡 | `pm:scrolls:refresh:dry-run` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/update-pm-scrolls.mjs --dry-run` |

## preinstall

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `preinstall` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/dev/guard-root-install.mjs` |

## qa

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `qa` | development | bun | unknown | unclassified — verify manually | `bun scripts/quality/run-qa.mjs` |
| 🟡 | 🟡 | `qa:app` | development | bun | heavy | full QA / e2e suite | `bun scripts/quality/run-app-qa.mjs` |
| 🟡 | 🟡 | `qa:fast` | development | bun | heavy | full QA / e2e suite | `bun scripts/quality/run-qa-fast.mjs` |

## quality

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🔴 | 🟢 | `quality:app-style-contracts` | maintenance | node | probe | exit 1: error: script "quality:app-style-contracts" exited with code 1 \| Wrote  | `node services/App-Shell/app-style-contracts/check-app-style-contracts.mjs` |
| 🔴 | 🟢 | `quality:build-cache-plan` | maintenance | bun | probe | exit 1: - start dry-run scope: missing 'Scope:         full' \| - start dry-run  | `bun scripts/quality/check-build-time-plan.mjs` |
| 🟡 | 🟡 | `quality:crm-launch` | maintenance | bun | heavy | Manual: CRM launch readiness can require runtime context and can exceed the prob | `bun scripts/quality/check-crm-launch-readiness.mjs` |
| 🟡 | 🟡 | `quality:root-build-warnings` | maintenance | bun | heavy | Manual: requires a build log argument; not an auto-run probe. | `bun --no-install scripts/quality/root-build-warning-summary.mjs` |
| ⚪ | 🟢 | `quality:scripts:inventory` | maintenance | bun | probe | repo/structure/quality check | `bun scripts/quality/script-inventory.mjs` |
| 🟡 | 🟢 | `quality:scripts:inventory:check` | maintenance | bun | probe | inconclusive: exceeded 60s timeout | `bun scripts/quality/script-inventory.mjs --check` |
| ⚪ | 🟢 | `quality:scripts:inventory:write` | maintenance | bun | probe | repo/structure/quality check | `bun scripts/quality/script-inventory.mjs --write` |
| 🔴 | 🟢 | `quality:shell` | maintenance | bun | probe | exit 1:   const appShellPackageNodeModulesRoot = path.resolve(repoRoot, "apps/ap | `bun run quality:shell-boundaries && bun run quality:shell-manifest && bun run quality:shel` |
| 🔴 | 🟢 | `quality:shell-boundaries` | maintenance | node | probe | exit 1: libraries/platform/app-shell/src/next/createSubAppNextConfig.ts:469 abso | `node services/App-Shell/app-shell-guards/check-app-shell-boundaries.mjs` |
| 🔴 | 🟢 | `quality:shell-css` | maintenance | node | probe | exit 1: - apps/customer-success/Active/wa-aas/src/app/route-contract.test.ts imp | `node services/App-Shell/app-shell-guards/check-css-ownership.mjs` |
| 🟢 | 🟢 | `quality:shell-manifest` | maintenance | node | probe | ok in 0.1s | `node services/App-Shell/app-shell-guards/check-subapp-manifest.mjs` |
| 🔴 | 🟢 | `quality:shell-routes` | maintenance | node | probe | exit 1:  \| Node.js v22.22.2 \| error: script "quality:shell-routes" exited with | `node services/App-Shell/app-shell-guards/check-route-generation.mjs` |

## repo

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `repo:run` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/root-command-runner.mjs` |
| 🟡 | 🟡 | `repo:run:list` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/root-command-runner.mjs --list` |

## security

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟢 | 🟢 | `security:sbom` | maintenance | bun | probe | ok in 1.0s | `bun --no-install scripts/quality/generate-release-sbom.mjs` |
| 🔴 | 🟢 | `security:secrets` | maintenance | bun | probe | exit 1: - apps/app-shell-app/src/sandbox/src/pages/settings/SettingsPage.tsx:181 | `bun --no-install scripts/quality/check-secret-hygiene.mjs` |

## site

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `site:jobs` | feature | bun | unknown | unclassified — verify manually | `bun services/App-Shell/scripts/tools/site-jobs.mjs` |
| 🟡 | 🟡 | `site:locations` | feature | bun | unknown | unclassified — verify manually | `bun services/App-Shell/scripts/tools/site-locations.mjs` |
| 🟡 | 🟡 | `site:people` | feature | bun | unknown | unclassified — verify manually | `bun services/App-Shell/scripts/tools/site-people.mjs` |

## skills

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `skills:check` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/check-skill-health.mjs --strict` |
| 🟡 | 🟡 | `skills:check:write` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/check-skill-health.mjs --strict --write` |
| 🟡 | 🟡 | `skills:misfires` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/scan-skill-misfires.mjs --samples` |
| 🟡 | 🟡 | `skills:route` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/quality/skill-router.mjs` |
| 🟡 | 🟡 | `skills:sync:codex` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install .agents/models/codex/sync-claude-skills.mjs` |
| 🟡 | 🟡 | `skills:sync:codex:check` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install .agents/models/codex/sync-claude-skills.mjs --check` |

## start

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟢 | 🟡 | `start` | development | bun | unknown | 14 unit servers up & stable; shell :3000 + backend :8080/health both 200 | `bun --no-install scripts/dev/start-workspace.mjs --scope all` |
| 🟡 | 🟡 | `start:all` | development | bun | service | starts workspace servers | `bun --no-install scripts/dev/start-workspace.mjs --scope all` |
| 🟡 | 🟡 | `start:backend` | development | bun | service | starts workspace servers | `bun --no-install scripts/dev/start-workspace.mjs --scope backend` |
| 🟡 | 🟡 | `start:ci` | development | bun | service | starts workspace servers | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope profile:production` |
| 🟡 | 🟡 | `start:frontend` | development | bun | service | starts workspace servers | `bun --no-install scripts/dev/start-workspace.mjs --scope frontend` |
| 🟡 | 🟡 | `start:full` | development | bun | service | starts workspace servers | `bun --no-install scripts/dev/start-workspace.mjs --scope full` |

## test

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `test` | development | bun | unknown | unclassified — verify manually | `bun --no-install scripts/dev/run-turbo-task.mjs test --continue=always` |
| 🔴 | 🟡 | `test:changed` | development | bun | unknown | exit 1: - lint: bun --no-install scripts/dev/run-turbo-task.mjs lint --filter=ap | `bun scripts/testing/test-changed.mjs` |

## tools

| Test | Use | Script | Purpose | Runner | Class | Notes | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 🟡 | 🟡 | `tools:build-from-idea` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/tools/build-tool-from-idea.mjs` |
| 🟡 | 🟡 | `tools:event-management` | feature | bun | unknown | unclassified — verify manually | `bun apps/app-shell-app/tool/event-management/serve.mjs` |
| 🟡 | 🟡 | `tools:ideas` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/tools/build-tool-from-idea.mjs --list` |
| 🟡 | 🟡 | `tools:index` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/tools/tools-index.mjs` |
| 🟡 | 🟡 | `tools:index:check` | maintenance | bun | unknown | unclassified — verify manually | `bun --no-install scripts/tools/tools-index.mjs --check` |

