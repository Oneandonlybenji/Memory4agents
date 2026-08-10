# JavaScript Files Index - Historical Snapshot

Historical index of first-party JavaScript source files (`.js`, `.jsx`, `.mjs`, `.cjs`), each annotated with its purpose.
Excludes `node_modules`, `.git`, `dist`, `build`, `.next`, `.turbo`, `coverage`.

- **Snapshot date:** 2026-06-25
- **Total files:** 767

> **Retired from current-index use on 2026-07-24.** No content generator was found.
> The same scoped filesystem query found 850 files on 2026-07-24, so this file is
> preserved for historical context and must not be used as a current inventory.

> This repo is TypeScript-first; most app/service logic lives in `.ts`/`.tsx`. These are the remaining JS files (configs, build/automation scripts, service workers, Electron shells, tests, generated shims).

## Summary by area

| Area | Files |
| --- | ---: |
| `apps/` | 367 |
| `services/` | 241 |
| `sites/` | 94 |
| `design_system/` | 40 |
| `server-launcher/` | 14 |
| `launch/` | 9 |
| `libraries/` | 2 |
| **Total** | **767** |

## By extension

| Extension | Files |
| --- | ---: |
| `.mjs` | 520 |
| `.js` | 231 |
| `.cjs` | 16 |

---

## Full listing

Each entry: `filename` — what it does.

### `apps/` (367)


**`apps/app-shell-app/content/integrations/scripts/`**

- `generate-credential-matrix.mjs` — Generates the integrations credential matrix (JSON) from app-shell content sources

**`apps/app-shell-app/content/tracking/scripts/`**

- `generate-platform-event-catalog.mjs` — Generates the platform analytics/tracking event catalog from app-shell content sources

**`apps/app-shell-app/desktop/_shared/`**

- `create-next-desktop-main.cjs` — Electron desktop shell: bootstraps a BrowserWindow main process wrapping a Next.js app
- `desktop-preload.cjs` — Electron preload script (contextBridge) for the app-shell desktop wrapper
- `main.cjs` — Electron main entry that calls the shared bootstrapDesktopApp helper

**`apps/app-shell-app/desktop/`**

- `create-next-desktop-main.cjs` — Electron desktop shell: bootstraps a Next.js-wrapping BrowserWindow main process (top-level copy)
- `desktop-preload.cjs` — Electron preload script (contextBridge) for the app-shell desktop wrapper (top-level copy)
- `main.cjs` — Electron main entry calling shared bootstrapDesktopApp helper (top-level copy)

**`apps/app-shell-app/model-inventory/src/`**

- `audit-design-tokenization.test.mjs` — Test auditing design-token usage/tokenization for the model-inventory tooling
- `contract-generator.test.mjs` — Test verifying model-inventory contract-generator wiring (script + sources exist)
- `model-inventory-extraction.test.mjs` — Test for model-inventory extraction logic using a temp dir fixture
- `model-inventory-report-wiring.test.mjs` — Test verifying the model-inventory report generation wiring/package scripts

**`apps/app-shell-app/platform-ops/scripts/config/`**

- `domains.mjs` — Unified domain registry: maps hostnames to runnable surfaces, local ports, and health checks
- `ports.mjs` — Local dev port registry/config for platform-ops surfaces

**`apps/app-shell-app/platform-ops/scripts/db/`**

- `apply-local-data-targets.mjs` — Applies local data targets/seed data to the local Postgres dev database
- `chat-schema-smoke.mjs` — Schema smoke test validating chat DB schema in the local Postgres container
- `check-data-authority.mjs` — Guard checking data-authority/contract paths for stale duplicated contracts
- `check-flyway-duplicate-versions.mjs` — Static guard rejecting duplicate Flyway migration version prefixes (e.g. two V217__)
- `check-game-asset-catalog-model-drift.mjs` — Drift guard: TS asset-catalog.ts fields must cover all columns in V156 game asset-catalog SQL
- `check-game-economy-model-drift.mjs` — Drift guard: TS economy.ts fields must cover all columns in V152 game economy tables SQL
- `check-packed-drizzle-contracts.mjs` — Guard verifying packed Drizzle contracts are present/current for the packed apps
- `check-schema-model-contracts.mjs` — Guard verifying schema-model contract sources are in sync across the platform
- `creative-schema-smoke.mjs` — Schema smoke test validating creative DB schema in the local Postgres container
- `crm-schema-smoke.mjs` — Schema smoke test validating CRM DB schema in the local Postgres container
- `finance-schema-smoke.mjs` — Schema smoke test validating finance DB schema in the local Postgres container
- `flyway-docker.mjs` — Runs Flyway migrations via the redgate/flyway Docker image against local DB
- `flyway-smoke.mjs` — Flyway smoke test: discovers/validates migration versions via the Flyway Docker image
- `generate-platform-schema-pack.mjs` — Generates the platform Postgres schema pack artifact from migrations
- `generate-schema-packs.mjs` — Generates per-app schema-pack artifacts from migration SQL
- `migration-doctor.mjs` — Diagnoses migration roots/issues across the per-app Flyway migration locations
- `migration-locations.mjs` — Shared helper defining migration file regex and per-app migration location paths
- `platform-schema-smoke.mjs` — Schema smoke test validating platform DB schema in the local Postgres container
- `projects-schema-smoke.mjs` — Schema smoke test validating projects DB schema in the local Postgres container
- `schema-smoke-utils.mjs` — Shared utilities for schema-pack/smoke-test scripts (artifact dir resolution, helpers)
- `sql-docker-connectivity.mjs` — Checks SQL connectivity to the local Postgres Docker container
- `sql-ownership-drift-guard.mjs` — Guard detecting drift between SQL files and the sql-file-index ownership map
- `sql-port-app-filename-guard.mjs` — Guard enforcing SQL port/app filename mapping against the phase2 manifest JSON
- `sql-port-app-phase1-inventory.mjs` — Generates phase1 inventory of SQL files mapped to ports/apps into Scrolls indexes
- `sql-runtime-drift-report.mjs` — Reports drift between SQL files and the running Postgres container schema
- `sync-schema-packs.mjs` — Syncs generated schema-pack artifacts to their consuming locations
- `verify-packed-drizzle.mjs` — Runs ordered steps to verify packed Drizzle contracts are valid/current

**`apps/app-shell-app/platform-ops/scripts/deploy/`**

- `create-integration-runtime-scaffold.mjs` — Scaffolds integration runtime files from the credential-matrix.json content data
- `deploy.js` — Deployment script for app-shell platform-ops

**`apps/app-shell-app/platform-ops/scripts/dev/`**

- `apply-crm-duplicate-email-suppression.mjs` — Dev script applying CRM duplicate-email suppression against the compose Postgres DB
- `backfill-bestcompany-solar-companies.mjs` — Dev backfill: loads BestCompany solar companies into the CRM via compose Postgres
- `backfill-community-platform-prospects.mjs` — Dev backfill: loads community-platform prospects into the CRM via compose Postgres
- `backfill-connecticut-medspa-companies.mjs` — Dev backfill: loads Connecticut medspa companies into the CRM via compose Postgres
- `backfill-docker-crm-data.mjs` — Dev backfill: seeds general CRM data into the compose Postgres container
- `backfill-government-contractors-invoice-factoring-companies.mjs` — Dev backfill: loads govt-contractor invoice-factoring companies into CRM via compose Postgres
- `backfill-hvac-companies.mjs` — Dev backfill: loads HVAC companies into the CRM via compose Postgres
- `backfill-landscaping-companies.mjs` — Dev backfill: loads landscaping companies into the CRM via compose Postgres
- `backfill-nrca-es1-gt1-roofing-companies.mjs` — Dev backfill: loads NRCA ES1/GT1 roofing companies into the CRM via compose Postgres
- `backfill-roofing-companies.mjs` — Dev backfill: loads roofing companies into the CRM via compose Postgres
- `backfill-solar-installer-companies.mjs` — Dev backfill: loads solar-installer companies into the CRM via compose Postgres
- `backfill-us-college-companies.mjs` — Dev backfill: loads US college companies into the CRM via compose Postgres
- `backfill-us-medspa-companies.mjs` — Dev script backfilling US medspa CRM companies via the compose-run backend
- `backup-cold-data.mjs` — Dev script backing up cold/archival data from a configured source env
- `build-profiles.mjs` — Defines local build profiles (CPU/concurrency tiers) for the dev build pipeline
- `build-workspace.mjs` — Dev orchestrator that builds workspace units (with restricted-network exclusions)
- `build-workspace.test.mjs` — Test for build-workspace arg parsing (parseArgs concurrency/flags)
- `cache-clean.mjs` — Dev CLI to clean build/turbo/dev caches
- `capture-build-cache-reports.mjs` — Dev script capturing Turbo build-cache reports into the app-shell runtime dir
- `check-local-runtime.mjs` — Dev health probe checking local runtime services are reachable (1.5s timeout)
- `classify-crm-contact-sources.mjs` — Dev script classifying CRM contact sources via the compose-run backend
- `clear-dev-ports.mjs` — Dev utility that frees a set of target dev ports by killing processes
- `dev-artifacts.mjs` — Helper resolving workspace package build artifacts/output dirs for dev tooling
- `dev-cache-targets.mjs` — Defines Next runtime unit IDs and dev cache targets for the dev stack
- `dev-environment-animation.mjs` — Terminal animation/spinner helper for the dev-environment startup UI
- `dev-environment-animation.styles.mjs` — ANSI color/style constants for the dev-environment startup animation
- `dev-session.mjs` — Dev session orchestrator tracking backend health status codes during dev
- `dev-stack-config.mjs` — Dev stack config deriving shell/subapp/backend origins and health URLs from ports
- `dev-ui.mjs` — ANSI terminal UI helpers for the dev stack console output
- `dev-with-linode-backend.mjs` — Dev launcher running the frontend against a remote Linode backend
- `dev-with-linode-db.mjs` — Dev launcher running the stack against a remote Linode database
- `discover-crm-company-owned-sites.mjs` — Dev script discovering CRM company-owned sites from a directory source
- `docker-runtime.mjs` — Docker runtime helper managing compose containers with readiness timeouts
- `doctor-machine.mjs` — Dev "doctor" diagnostics checking the local machine's dev prerequisites
- `enable-local-crm-feature-flag.mjs` — Dev script toggling a local CRM feature flag against the backend origin
- `focus-workspace.mjs` — Dev CLI to focus the workspace on a subset of units/packages
- `guard-root-install.mjs` — Guard preventing/validating installs run from the repo root
- `import-crm-company-owned-site-discoveries.mjs` — Dev script importing manually-discovered CRM company-owned site records
- `launcher-delivery-checks.mjs` — Validates launcher delivery manifest, probing subapp URLs against accept-status rules
- `measure-build-times.mjs` — Dev script measuring build times and writing JSON measurements to the turbo runtime dir
- `next-locks.mjs` — Helper resolving Next.js per-app build lock directories to serialize builds
- `normalize-crm-company-domains.mjs` — Dev CLI normalizing CRM company domain values
- `plan-crm-company-enrichment-batch.mjs` — Dev CLI planning a CRM company enrichment batch
- `plan-crm-company-external-discovery.mjs` — Dev CLI planning CRM company external-discovery queues
- `port-guard.mjs` — Dev guard checking dev ports are free/owned before starting services
- `ports.mjs` — Dev CLI printing/inspecting the dev stack port assignments
- `preflight-runtime.mjs` — Preflight runtime checks for build/dev/start/verify modes before launching
- `prepare-dev-scope.mjs` — Computes the dev build/run scope from a build profile (default local-8-core)
- `prepare-dev-scope.test.mjs` — Test for prepare-dev-scope scope computation against a temp workspace root
- `print-urls.mjs` — Dev CLI printing the shell/subapp/service URLs for the running stack
- `qa-frontend-stack.mjs` — Dev QA runner exercising the frontend stack
- `restart-p0-smoke.mjs` — Dev script restarting the P0 smoke-test stack via compose
- `review-crm-company-enrichment-promotions.mjs` — Dev CLI reviewing CRM company enrichment promotion candidates
- `run-dev-stack.mjs` — Main dev-stack launcher orchestrating services with a long readiness timeout
- `run-next-subapp.mjs` — Dev launcher running a single Next.js subapp from the repo root
- `run-root-build.mjs` — Wrapper invoking the root build via bun/turbo
- `run-root-dev.mjs` — Wrapper invoking the root dev flow, resolving gateway env first
- `run-root-server.mjs` — Wrapper starting the root server with a default server scope profile
- `run-static-server.mjs` — Dev static file server (default host localhost)
- `run-turbo-dev.mjs` — Wrapper running turbo dev with extra per-package filters
- `run-turbo-task.mjs` — Wrapper running a turbo task across build envs (local/ci/release)
- `run-workspace-dev.mjs` — Dev launcher running dev for a computed set of workspace units
- `scheduled-main-postgres-backup.mjs` — Scheduled backup of the main Postgres DB via compose
- `search-crm-company-owned-sites.mjs` — Dev script searching for CRM company-owned sites from a queue artifact
- `seed-crm-company-enrichment-providers.mjs` — Dev CLI seeding CRM company enrichment providers
- `seed-crm-contact-enrichment-review-queue.mjs` — Dev script seeding the CRM contact enrichment review queue via compose
- `seed-crm-enrichment-providers.mjs` — Dev script seeding CRM enrichment providers via compose
- `send-test-email.mjs` — Dev script: sends a test email via the chat-gateway dev env to verify email delivery wiring.
- `send-warmup-email.mjs` — Dev script: sends a warmup email (default to benjilee94@gmail.com) to prime/verify email sending path.
- `smoke-runtime.mjs` — Dev smoke test: probes running runtime/backend endpoints, accepting 200/401/403 as healthy.
- `smoke-server-launcher-package.mjs` — Dev smoke test for the server-launcher package/app build under server-launcher/src/app.
- `start-frontend-stack.mjs` — Dev launcher: starts the frontend stack with a 20s startup timeout.
- `start-redpanda.mjs` — Dev script: starts a local Redpanda (Kafka-compatible) broker for the dev stack.
- `start-workspace.mjs` — Dev orchestrator: starts the full workspace dev stack with package filters via turbo.
- `start-workspace.test.mjs` — Test for start-workspace arg parsing (parseArgs of the workspace start command).
- `summarize-server-launcher-log.mjs` — Dev tool: summarizes server-launcher app logs from the default log dir.
- `tail-shell-stack-logs.mjs` — Dev tool: tails/polls (500ms) the app-shell stack logs.
- `train-animation.mjs` — Dev CLI eye-candy: ANSI terminal train animation shown during long dev/build waits.
- `turbo-runner.mjs` — Dev helper: wrapper that invokes the local turbo binary for stack commands.
- `verify-dev-stack.mjs` — Dev verifier: checks the dev stack is healthy for a given profile (default "full").
- `verify-main-postgres-backup.mjs` — Dev/ops verifier: validates the main Postgres backup via the compose stack.
- `verify-root-runtime.mjs` — Dev verifier: validates the root package.json runtime config/scripts.
- `wsl-optimizer.mjs` — Dev launcher (Bun): WSL-tuned dev-stack starter using dev-stack-config/dev-session helpers.

**`apps/app-shell-app/platform-ops/scripts/import/`**

- `run-import-packs.mjs` — Migration tool: lists/runs app import packs (dry-run by default, --execute to apply).

**`apps/app-shell-app/platform-ops/scripts/quality/`**

- `agent-hardening-check.cjs` — Quality check: audits agent hardening/config compliance across the repo.
- `audit-chart-convergence.mjs` — Quality audit: checks chart components for convergence on shared chart primitives.
- `audit-crm-company-enrichment-readiness.mjs` — Quality audit: reports CRM company-enrichment data readiness.
- `audit-public-routes.mjs` — Quality audit: enumerates public routes, writing results to libraries/test-results/public-route-audit.
- `check-accessible-tokens.mjs` — Quality guard: validates accessibility of UI tokens in libraries/platform/ui/tokens.css.
- `check-app-service-boundaries.mjs` — Boundary guard: ensures apps/** do not import services/** per architecture rules.
- `check-app-shell-data-readiness.mjs` — Quality guard: checks app-shell registry data readiness for the launchpad-visible app set.
- `check-app-shell-data-readiness.test.mjs` — Test for check-app-shell-data-readiness using a sample registry YAML fixture.
- `check-applied-migration-edits.mjs` — Guard: fails if an already-applied DB migration file has been edited.
- `check-asset-storage.mjs` — Quality guard: validates asset storage placement/conventions across the repo.
- `check-backend-action-inventory.mjs` — Quality guard: validates the backend action/endpoint inventory is consistent.
- `check-backend-boundaries.mjs` — Boundary guard: enforces backend import/ownership boundaries from repo root.
- `check-backend-sitemap.mjs` — Quality guard: validates the backend controller sitemap against controller roots.
- `check-biome-format-changed.mjs` — Quality guard: runs Biome format check on changed files only.
- `check-boundaries-yml.mjs` — Guard: validates the structure/schema of launch/boundaries.yml itself.
- `check-boundaries.mjs` — Real enforcer of import/ownership rules in launch/boundaries.yml (the only parser of that file).
- `check-build-time-plan.mjs` — Quality guard: validates the build-time plan covers all expected build targets.
- `check-content-schemas.mjs` — Quality guard: validates content schemas across the repo.
- `check-crm-contact-enrichment-backlog.mjs` — Quality guard: reports CRM contact-enrichment backlog via the compose stack.
- `check-crm-end-to-end.mjs` — Quality check: runs a CRM end-to-end validation flow.
- `check-crm-enrichment-provider-catalog.mjs` — Quality guard: validates the CRM enrichment provider catalog.
- `check-crm-launch-readiness.mjs` — Quality guard: checks CRM launch readiness across the repo.
- `check-crm-ui-runtime.mjs` — Quality check: validates the CRM UI runtime at /crm?dataSource=backend.
- `check-crm-ui-runtime.test.mjs` — Test for check-crm-ui-runtime asserting expected CRM record counts render.
- `check-device-surfaces.mjs` — Quality guard: validates responsive device-surface breakpoint tokens for the app-shell.
- `check-disk-budget.mjs` — Working-tree disk-budget guard for untracked regenerable bloat (Gradle/Next caches etc.).
- `check-finance-card-runtime-proof.mjs` — Quality check: runtime proof that finance cards render (10s timeout).
- `check-flyway-applied-migrations.mjs` — Guard against editing already-applied Flyway migrations (prevents checksum-mismatch prod 502s).
- `check-git-hygiene.mjs` — Quality guard: checks git working-tree/status hygiene before commit/CI.
- `check-github-actions-required-checks.mjs` — Quality guard: verifies GitHub Actions required-checks config is consistent.
- `check-handrolled-buttons.mjs` — Ratchet guard: discourages new hand-rolled <button> elements, favoring the design-system Button.
- `check-identity-surface.mjs` — Quality guard: validates the App-Shell identity service public barrel/surface.
- `check-index-accuracy.mjs` — Guard: discovers .agents/ index files, rates them by link integrity, and regenerates the master index.
- `check-large-files.mjs` — Guard against large staged blobs re-entering the repo (fails if a staged file exceeds the limit).
- `check-memory.mjs` — Guard: validates App-Shell memory schemas/knowledge-base/workflows structure is complete.
- `check-naming-conventions.mjs` — Guard: enforces repo naming conventions per .agents naming-conventions policy.
- `check-no-foreign-artifacts.mjs` — Guard against committed binary archives and foreign (npm/yarn/pnpm) lockfiles in the bun workspace.
- `check-objects.mjs` — Guard: validates packages/objects tree (allowed files, no logs/tsbuildinfo/test-results bloat).
- `check-package-build-policy.mjs` — check-package-build-policy.mjs: quality gate enforcing per-package build policy across the monorepo
- `check-package-inventory.mjs` — check-package-inventory.mjs: validates packages against packages/package-inventory.json inventory manifest
- `check-permission-catalog.mjs` — check-permission-catalog.mjs: validates the permission catalog (auth permissions) for consistency
- `check-postcss-config-variants.mjs` — check-postcss-config-variants.mjs: caps the number of distinct PostCSS config variants across the repo
- `check-projects-google-oauth-readiness.mjs` — check-projects-google-oauth-readiness.mjs: checks Projects app Google OAuth config readiness
- `check-projects-launch-readiness.mjs` — check-projects-launch-readiness.mjs: checks Projects app launch readiness gate
- `check-public-auth-live.mjs` — check-public-auth-live.mjs: probes live public auth endpoints (default leadcaravan.com) for health
- `check-readme-links.mjs` — check-readme-links.mjs: validates links inside README files for integrity
- `check-readmes.mjs` — check-readmes.mjs: checks README presence/structure starting from root README.md
- `check-repo-metadata.mjs` — check-repo-metadata.mjs: validates repo metadata files for consistency
- `check-repo-structure.mjs` — check-repo-structure.mjs: enforces repo structure, flagging banned root-level directories
- `check-rls-policy-coverage.mjs` — check-rls-policy-coverage.mjs: checks Postgres RLS policy coverage across tables
- `check-role-bundle-permissions.mjs` — check-role-bundle-permissions.mjs: validates role bundles against the permission catalog
- `check-scripts.mjs` — check-scripts.mjs: validates scripts across apps/packages/services/launch dirs
- `check-secret-hygiene.mjs` — check-secret-hygiene.mjs: scans repo for secret-hygiene violations (leaked credentials/patterns)
- `check-service-require-paths.mjs` — check-service-require-paths.mjs: validates service require/import paths resolve correctly
- `check-skill-health.mjs` — check-skill-health.mjs: lints Claude skills under .agents/models/claude/skills, rating structural health
- `check-telephony-p0-safety.mjs` — check-telephony-p0-safety.mjs: runs P0 safety checks for the telephony/calling subsystem
- `clean-bloat.mjs` — clean-bloat.mjs: reclaims non-node working-tree disk bloat that dev:cache:clean misses
- `clean-build-node-modules.mjs` — clean-build-node-modules.mjs: sweeps orphaned .next-build-node_modules containers left by killed Next builds
- `content-schema-changelog.mjs` — content-schema-changelog.mjs: generates/validates a changelog for content schema changes
- `full-ga-api-ownership-list.mjs` — full-ga-api-ownership-list.mjs: GA-readiness report listing API endpoint ownership
- `full-ga-backend-controller-list.mjs` — full-ga-backend-controller-list.mjs: GA-readiness report listing backend controllers
- `full-ga-contract-test-matrix.mjs` — full-ga-contract-test-matrix.mjs: GA-readiness report building the contract-test coverage matrix
- `full-ga-fallback-inventory.mjs` — full-ga-fallback-inventory.mjs: GA-readiness report inventorying fallback/degraded-mode code paths
- `full-ga-mobile-smoke-list.mjs` — full-ga-mobile-smoke-list.mjs: GA-readiness report listing mobile smoke-test apps
- `full-ga-route-smoke-list.mjs` — full-ga-route-smoke-list.mjs: GA-readiness report listing routes for smoke testing
- `full-ga-source-fallback-audit.mjs` — full-ga-source-fallback-audit.mjs: GA-readiness audit of source data fallbacks
- `generate-niche-client-optimization-report.mjs` — generate-niche-client-optimization-report.mjs: generates a niche-client optimization report
- `generate-release-sbom.mjs` — generate-release-sbom.mjs: generates a release SBOM (software bill of materials)
- `generate-rls-policy-baseline.mjs` — generate-rls-policy-baseline.mjs: generates the baseline snapshot of RLS policies
- `lint-all-apps.mjs` — lint-all-apps.mjs: Biome-lints every app's full source tree, not just the thin Next router shell
- `memory-organize.mjs` — memory-organize.mjs: routes loose Markdown at .agents/ root into correct Scrolls/reports/app lanes
- `report-asset-storage.mjs` — report-asset-storage.mjs: reports on asset storage usage across the repo
- `report-github-actions-runtime.mjs` — report-github-actions-runtime.mjs: reports GitHub Actions workflow runtime via the GitHub API
- `report-public-asset-readiness.mjs` — report-public-asset-readiness.mjs: SQL-backed report on public asset readiness
- `root-script-matrix.mjs` — root-script-matrix.mjs: builds a matrix/inventory of root package.json scripts
- `run-app-qa.mjs` — run-app-qa.mjs: QA runner for a given app/subapp (resolves subapp aliases)
- `run-crm-e2e-stack.mjs` — run-crm-e2e-stack.mjs: spins up and checks the CRM end-to-end test stack
- `run-qa-fast.mjs` — run-qa-fast.mjs: fast subset QA runner (qa:fast)
- `run-qa.mjs` — run-qa.mjs: full QA runner driven by the managed-units manifest
- `run-wcag-audit.mjs` — run-wcag-audit.mjs: runs a WCAG accessibility audit across the repo
- `scan-skill-misfires.mjs` — scan-skill-misfires.mjs: trigger-precision tuner scanning Claude skill description misfires
- `script-inventory.mjs` — script-inventory.mjs: inventories scripts across the repo
- `service-workspace-runner.mjs` — service-workspace-runner.mjs: runs commands across service workspaces
- `smoke-subapp-responsive.mjs` — smoke-subapp-responsive.mjs: responsive smoke test of a subapp across viewport sizes
- `smoke-workspace-routes.mjs` — smoke-workspace-routes.mjs: smoke-tests workspace routes for availability
- `strategy-report-index.mjs` — strategy-report-index.mjs: builds a Report-Doc Index of reports under .agents/reports, rated by checklist roll-up
- `strategy-verify.mjs` — strategy-verify.mjs: builds/verifies the Strategy Doc Index linking strategy docs to checklist completion
- `sync-tool-readmes.mjs` — sync-tool-readmes.mjs: syncs/generates tool README files from source of truth
- `validate-chat-webhook-contract.mjs` — validate-chat-webhook-contract.mjs: validates the chat webhook contract for conformance

**`apps/app-shell-app/platform-ops/scripts/shared/`**

- `crm-company-enrichment-utils.mjs` — crm-company-enrichment-utils.mjs: shared utilities for CRM company data enrichment
- `crm-enrichment-utils.mjs` — crm-enrichment-utils.mjs: shared CRM enrichment utilities (provider catalog resolution)
- `data-authority.mjs` — data-authority.mjs: shared module defining authoritative data domains
- `delete-path-guard.mjs` — delete-path-guard.mjs: shared guard utility normalizing/validating paths before deletion
- `exit-codes.mjs` — Shared exit-code table/constants for app-shell platform-ops scripts (standardized process exit codes)
- `page-view-helpers.mjs` — Shared helpers for app-shell platform-ops scripts (repo-root resolution, page-view utilities)
- `process-utils.mjs` — Shared process/spawn utilities for app-shell platform-ops scripts (child-process and path helpers)
- `script-descriptions.mjs` — Loads script metadata (script-metadata.json) describing app-shell platform-ops scripts
- `workspace-map.mjs` — Maps app-shell workspace dirs (e.g. wa-aas front-end app paths) for platform-ops tooling

**`apps/app-shell-app/platform-ops/scripts/testing/`**

- `check-coverage-threshold.mjs` — App-shell test-coverage threshold gate script (fails build if coverage below threshold)
- `run-e2e-all.mjs` — App-shell runner that executes all defined E2E test suites
- `test-changed.mjs` — App-shell changed-file test runner (runs tests only for changed files)

**`apps/app-shell-app/platform/contracts/`**

- `billing-credit-contract.cjs` — Auto-generated CommonJS billing-credit contract for finance Node services (built from .ts; do not hand-edit)

**`apps/app-shell-app/platform/contracts/scripts/`**

- `build-cjs.cjs` — Generates billing-credit-contract.cjs from the .ts source so finance services' require() build never drifts
- `smoke-test.cjs` — Smoke test asserting the generated billing-credit CJS contract loads/behaves correctly

**`apps/app-shell-app/public/`**

- `offline-sw.js` — App-shell offline service worker (offline cache, version 2026-04-11-1)
- `theme-bootstrap.js` — App-shell inline theme bootstrap script (normalizes light/dark preference before paint to avoid FOUC)

**`apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/`**

- `postcss.config.mjs` — PostCSS config for admin-dashboard sandbox app "AI - Traffic"

**`apps/app-shell-app/sandbox-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/`**

- `postcss.config.mjs` — PostCSS config for admin-dashboard sandbox app "AI CCTV Dashboard Design"

**`apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/`**

- `postcss.config.mjs` — PostCSS config (Tailwind v4 via @tailwindcss/vite) for sandbox app "All-in-One Productivity Tool"

**`apps/app-shell-app/sandbox-apps/admin-dashboard/CV Upload and Processing Interface (Community)/`**

- `postcss.config.mjs` — PostCSS config for admin-dashboard sandbox app "CV Upload and Processing Interface"

**`apps/app-shell-app/sandbox-apps/admin-dashboard/Smart City Dashboard UI (Community)/`**

- `postcss.config.mjs` — PostCSS config for admin-dashboard sandbox app "Smart City Dashboard UI"

**`apps/app-shell-app/sandbox-apps/public-frontend/6. Before_After Image Slider (Community)/`**

- `postcss.config.mjs` — PostCSS config for public-frontend sandbox app "Before/After Image Slider"

**`apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/`**

- `postcss.config.mjs` — PostCSS config (Tailwind v4 via @tailwindcss/vite) for sandbox app "Digital magazine generator"

**`apps/app-shell-app/sandbox-apps/public-frontend/Film Strip Photo Template (Community)/`**

- `postcss.config.mjs` — PostCSS config for public-frontend sandbox app "Film Strip Photo Template"

**`apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/`**

- `postcss.config.mjs` — PostCSS config for public-frontend sandbox app "Glassmorphism Website Showcase"

**`apps/app-shell-app/sandbox-apps/public-frontend/Glassy Blue Crystal Search Bar (Community)/`**

- `postcss.config.mjs` — PostCSS config for public-frontend sandbox app "Glassy Blue Crystal Search Bar"

**`apps/app-shell-app/sandbox-apps/public-frontend/Google Play Feature Graphic (Community)/`**

- `postcss.config.mjs` — PostCSS config for public-frontend sandbox app "Google Play Feature Graphic"

**`apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/`**

- `postcss.config.mjs` — PostCSS config for public-frontend sandbox app "Instagram Profile Mockup"

**`apps/app-shell-app/sandbox-apps/public-frontend/Newspaper Cuttings Template (Community)/`**

- `postcss.config.mjs` — PostCSS config (Tailwind v4 via @tailwindcss/vite) for sandbox app "Newspaper Cuttings Template"

**`apps/app-shell-app/sandbox-apps/public-frontend/Phone Number Login Design (Community)/`**

- `postcss.config.mjs` — PostCSS config for public-frontend sandbox app "Phone Number Login Design"

**`apps/app-shell-app/sandbox-apps/public-frontend/QR Code Scanning Animation (Community)/`**

- `postcss.config.mjs` — PostCSS config for public-frontend sandbox app "QR Code Scanning Animation"

**`apps/app-shell-app/sandbox-apps/public-frontend/تطبيق جديد (Community)/`**

- `postcss.config.mjs` — PostCSS config (Tailwind v4 via @tailwindcss/vite) for public-frontend sandbox app "تطبيق جديد"

**`apps/app-shell-app/scripts/`**

- `clear-stale-next-locks.mjs` — App-shell helper that clears stale Next.js build/dev lock files before starting
- `healthcheck.mjs` — App-shell healthcheck script (verifies dev shell environment is up)
- `run-next.mjs` — App-shell launcher that resolves and runs the Next.js binary with the proper env

**`apps/app-shell-app/src/app/components/controller/docs/source-app/public/`**

- `service-worker.js` — Service worker for the gaming-hub controller-docs source app (cache "gaming-hub-v1")

**`apps/app-shell-app/src/app/components/controller/docs/source-app/`**

- `pwa-register.js` — PWA service-worker registration script for the gaming-hub controller-docs source app

**`apps/app-shell-app/src/app/components/controller/docs/standalone/`**

- `postcss.config.mjs` — PostCSS config for the controller-docs standalone app

**`apps/app-shell-app/src/app/components/controller/docs/standalone/public/`**

- `service-worker.js` — Service worker for the gaming-hub controller-docs standalone app (cache "gaming-hub-v1")

**`apps/app-shell-app/src/app/`**

- `dev.mjs` — App-shell dev launcher (resolves Bun store Next.js binaries and starts dev server)
- `postcss.config.mjs` — PostCSS config for the app-shell Next.js app

**`apps/app-shell-app/src/sandbox/public/`**

- `sw.js` — Wa-aas sandbox service worker (offline support + production caching)

**`apps/app-shell-app/src/sandbox/scripts/`**

- `check-style-contract.mjs` — App-shell sandbox guard that checks style-contract compliance (design-system/style ownership)

**`apps/app-shell-app/src/sandbox/src/public/`**

- `sw.js` — Wa-aas sandbox service worker (offline support + production caching)

**`apps/app-shell-app/src/sandbox/src/scripts/`**

- `analyze-build.js` — Sandbox build analyzer (reports bundle sizes and dependencies after build)

**`apps/chat-app/`**

- `postcss.config.mjs` — Chat-app PostCSS config (re-exports ./src/app/postcss.config.mjs)

**`apps/chat-app/public/`**

- `offline-sw.js` — Chat-app offline service worker (offline cache, version 2026-05-05-next-1)

**`apps/chat-app/scripts/`**

- `dev.mjs` — Chat-app dev launcher (resolves and runs Next.js dev server)
- `generate-postgres-schema-pack.mjs` — Chat-app script that generates the Postgres schema pack from the DB schema
- `import-airtable-chat-data.mjs` — Chat-app data import script (imports chat data from Airtable)
- `run-next.mjs` — Chat-app launcher that resolves and runs the Next.js binary with proper env

**`apps/chat-app/src/app/`**

- `postcss.config.mjs` — PostCSS config for the chat-app Next.js app

**`apps/creative-app/public/`**

- `offline-sw.js` — Creative-app offline service worker (offline cache, version 2026-04-11-1)

**`apps/creative-app/scripts/`**

- `generate-postgres-schema-pack.mjs` — Creative-app script that generates the Postgres schema pack from the DB schema

**`apps/creative-app/src/app/`**

- `postcss.config.mjs` — PostCSS config for the creative-app Next.js app

**`apps/crm-app/public/`**

- `offline-sw.js` — CRM-app offline service worker (offline cache, version 2026-04-11-1)

**`apps/crm-app/scripts/`**

- `check-crm-classes.mjs` — CRM-app guard script that checks CRM CSS class usage/conventions
- `check-crm-surface-inventory.mjs` — CRM-app guard that checks the CRM surface inventory is complete/in sync
- `check-crm-tooltips.mjs` — CRM build/lint script that checks CRM UI tooltip coverage/consistency across source files
- `generate-funded-startup-prospects.mjs` — CRM data script that generates funded-startup prospect records (seed/import data)
- `generate-postgres-schema-pack.mjs` — CRM script that generates the Postgres schema pack from the data model
- `refactor-crm-tooltips.mjs` — CRM codemod script that refactors/rewrites tooltip usage across CRM source

**`apps/crm-app/src/app/`**

- `postcss.config.mjs` — PostCSS config for the CRM Next.js app (Tailwind/autoprefixer pipeline)

**`apps/customer-success-app/Active/bookwithbenji/`**

- `astro.config.mjs` — Astro build config for the Book With Benji static site (file-format URLs preserved)

**`apps/customer-success-app/Active/bookwithbenji/public/`**

- `site-config.js` — Book With Benji runtime site config (window.BOOKWITHBENJI_CONFIG: brand, booking experience, CTAs, SEO)
- `site.js` — Book With Benji client script wiring booking links/notes from BOOKWITHBENJI_CONFIG

**`apps/customer-success-app/Active/leadcarvan/`**

- `astro.config.mjs` — Astro build config for the Lead Caravan static site (file-format URLs preserved)

**`apps/customer-success-app/Active/leadcarvan/public/`**

- `app.js` — Lead Caravan progressive-enhancement script (scroll reveals, current-year stamping)
- `checkout.js` — Lead Caravan embedded checkout via Square Web Payments SDK (kind selected by #checkout-root[data-kind])
- `site-config.js` — Lead Caravan site config (contact-form endpoint, UTM capture, validation limits, brand values)

**`apps/customer-success-app/Active/leadcarvan/templates/Project - Integrated Factoring/`**

- `postcss.config.mjs` — Placeholder PostCSS config for Lead Caravan Integrated Factoring template (Tailwind v4 via Vite)

**`apps/customer-success-app/Active/leadcarvan/templates/Project - Integrated Factoring/scripts/`**

- `check-compliance-packet.mjs` — Script validating the Integrated Factoring template's compliance packet content
- `check-integrated-factoring-static.mjs` — Script checking the Integrated Factoring template's static build output
- `prerender-routes.mjs` — Script prerendering routes for the Integrated Factoring template static site
- `prove-local-crm-automation.mjs` — Script proving the Integrated Factoring template's local CRM automation works

**`apps/customer-success-app/Active/leadcarvan/templates/Template - Cabinet Maker/`**

- `postcss.config.mjs` — Placeholder PostCSS config for Lead Caravan Cabinet Maker template (Tailwind v4 via Vite)

**`apps/customer-success-app/Active/leadcarvan/templates/Template - Digital Product/`**

- `postcss.config.mjs` — Placeholder PostCSS config for Lead Caravan Digital Product template (Tailwind v4 via Vite)

**`apps/customer-success-app/Active/leadcarvan/templates/Template - Electrician/`**

- `postcss.config.mjs` — Placeholder PostCSS config for Lead Caravan Electrician template (Tailwind v4 via Vite)

**`apps/customer-success-app/Active/leadcarvan/templates/Template - HVAC/`**

- `postcss.config.mjs` — Placeholder PostCSS config for Lead Caravan HVAC template (Tailwind v4 via Vite)

**`apps/customer-success-app/Active/leadcarvan/templates/Template - Landscaping/`**

- `postcss.config.mjs` — Placeholder PostCSS config for Lead Caravan Landscaping template (Tailwind v4 via Vite)

**`apps/customer-success-app/Active/leadcarvan/templates/Template - M&A/`**

- `postcss.config.mjs` — Placeholder PostCSS config for Lead Caravan M&A template (Tailwind v4 via Vite)

**`apps/customer-success-app/Active/leadcarvan/templates/Template - Plumbing/`**

- `postcss.config.mjs` — Placeholder PostCSS config for Lead Caravan Plumbing template (Tailwind v4 via Vite)

**`apps/customer-success-app/Active/leadcarvan/templates/Template - Real Estate/`**

- `postcss.config.mjs` — Placeholder PostCSS config for Lead Caravan Real Estate template (Tailwind v4 via Vite)

**`apps/customer-success-app/Active/leadcarvan/templates/Template - Roofing/`**

- `postcss.config.mjs` — Placeholder PostCSS config for Lead Caravan Roofing template (Tailwind v4 via Vite)

**`apps/customer-success-app/Active/leadcarvan/templates/Template - Solar/`**

- `postcss.config.mjs` — Placeholder PostCSS config for Lead Caravan Solar template (Tailwind v4 via Vite)

**`apps/customer-success-app/Active/leadcarvan/templates/Template - Suppliment/`**

- `postcss.config.mjs` — Placeholder PostCSS config for Lead Caravan Supplement template (Tailwind v4 via Vite)

**`apps/customer-success-app/Active/oneandonlybenji/`**

- `astro.config.mjs` — Astro build config for the OneAndOnlyBenji static site (directory-format URLs preserved)
- `check-launch.mjs` — OneAndOnlyBenji launch-readiness check script
- `check-site.mjs` — OneAndOnlyBenji site validation/check script

**`apps/customer-success-app/Active/oneandonlybenji/public/assets/`**

- `analytics.js` — OneAndOnlyBenji client analytics hook recording data-event clicks to a buffer/console

**`apps/customer-success-app/Active/oneandonlybenji/`**

- `site-config.js` — OneAndOnlyBenji runtime site config (window.ONEANDONLYBENJI_CONFIG: brand, CTAs, SEO)

**`apps/customer-success-app/Active/wa-aas/`**

- `postcss.config.mjs` — PostCSS config for the wa-aas customer-success app (Tailwind/autoprefixer pipeline)

**`apps/customer-success-app/Active/wa-aas/src/app/`**

- `postcss.config.mjs` — PostCSS config for the wa-aas Next.js app surface (Tailwind/autoprefixer pipeline)

**`apps/customer-success-app/Active/wa-aas/src/`**

- `astro.config.mjs` — Astro config for the non-canonical wa-aas proof-of-concept (production runtime is the Next app)

**`apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/`**

- `astro.config.mjs` — Astro config for wa-aas Integrated Factoring niche template (served under /templates/integrated-factoring)

**`apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/scripts/`**

- `check-compliance-packet.mjs` — Script validating the wa-aas Integrated Factoring template's compliance packet
- `check-integrated-factoring-static.mjs` — Script checking the wa-aas Integrated Factoring template's static build output
- `prerender-routes.mjs` — Script prerendering routes for the wa-aas Integrated Factoring template static site
- `prove-local-crm-automation.mjs` — Script proving the wa-aas Integrated Factoring template's local CRM automation

**`apps/customer-success-app/Active/wa-aas/templates/Template - Cabinet Maker/`**

- `astro.config.mjs` — Astro config for wa-aas Cabinet Maker niche template (served under /templates/cabinet-maker)

**`apps/customer-success-app/Active/wa-aas/templates/Template - Digital Product/`**

- `astro.config.mjs` — Astro config for wa-aas Digital Product niche template (served under /templates/digital-product)

**`apps/customer-success-app/Active/wa-aas/templates/Template - Electrician/`**

- `astro.config.mjs` — Astro config for wa-aas Electrician niche template (served under /templates/electrician)

**`apps/customer-success-app/Active/wa-aas/templates/Template - HVAC/`**

- `astro.config.mjs` — Astro config for wa-aas HVAC niche template (served under /templates/hvac)

**`apps/customer-success-app/Active/wa-aas/templates/Template - Landscaping/`**

- `astro.config.mjs` — Astro config for wa-aas Landscaping niche template (served under /templates/landscaping)

**`apps/customer-success-app/Active/wa-aas/templates/Template - M&A/`**

- `astro.config.mjs` — Astro config for wa-aas M&A advisory niche template (served under /templates/ma-advisory)

**`apps/customer-success-app/Active/wa-aas/templates/Template - Plumbing/`**

- `astro.config.mjs` — Astro config for wa-aas Plumbing niche template (served under /templates/plumbing)

**`apps/customer-success-app/Active/wa-aas/templates/Template - Real Estate/`**

- `astro.config.mjs` — Astro config for wa-aas Real Estate niche template (served under /templates/real-estate)

**`apps/customer-success-app/Active/wa-aas/templates/Template - Roofing/`**

- `astro.config.mjs` — Astro config for wa-aas Roofing niche template (served under /templates/roofing)

**`apps/customer-success-app/Active/wa-aas/templates/Template - Solar/`**

- `astro.config.mjs` — Astro config for wa-aas Solar niche template (served under /templates/solar)

**`apps/customer-success-app/Active/wa-aas/templates/Template - Suppliment/`**

- `astro.config.mjs` — Astro config for wa-aas Supplement niche template (served under /templates/supplement)

**`apps/customer-success-app/Active/yourhvacinfo/`**

- `astro.config.mjs` — Astro build config for the Your HVAC Info static site (directory-format trailing-slash URLs)

**`apps/customer-success-app/Active/yourhvacinfo/public/assets/`**

- `analytics.js` — Your HVAC Info lightweight dependency-free analytics hook buffering data-event clicks

**`apps/customer-success-app/Active/yourhvacinfo/`**

- `site-config.mjs` — Your HVAC Info site configuration (config-driven static engine: pages, tokens, SEO)

**`apps/customer-success-app/Active/yourhvacinfo/src/lib/`**

- `site.mjs` — yourhvacinfo site helper deriving baseUrl/publisher/brand metadata from siteConfig

**`apps/customer-success-app/Active/yoursolarinfo/`**

- `astro.config.mjs` — Astro build config for Your Solar Info static site (directory format preserving trailing-slash URLs)
- `avatarConfig.mjs` — Your Solar Info avatar/persona config used by the site's generated assets
- `check-browser-render.mjs` — Playwright check rendering yoursolarinfo pages across viewports, asserting required content slots and saving proof screenshots
- `check-static-site.mjs` — Static-site validator walking built index.html files of yoursolarinfo to assert SEO/content invariants
- `check-website-finish.mjs` — Checks yoursolarinfo HTML/CSS/tokens against the SOLAR_WEBSITE_FINISH_CHECKLIST completion requirements

**`apps/customer-success-app/Active/yoursolarinfo/public/assets/`**

- `analytics.js` — Client analytics script for yoursolarinfo tracking known conversion events (quote/debt/partner clicks)

**`apps/customer-success-app/Active/yoursolarinfo/scripts/`**

- `check-compliance-packet.mjs` — Validator for yoursolarinfo compliance packet artifacts/disclosures
- `check-paid-campaign-brief.mjs` — Validator for yoursolarinfo paid-campaign brief artifact completeness
- `create-video-assets.mjs` — Generator for yoursolarinfo video assets used across site pages
- `prove-local-crm-automation.mjs` — Local proof harness simulating yoursolarinfo lead intake → CRM/email/SMS/calendar automation, writing test artifacts

**`apps/customer-success-app/Active/yoursolarinfo/`**

- `site-config.mjs` — Your Solar Info site config (state slugs, base URL, publisher/brand metadata)

**`apps/customer-success-app/Active/yoursolarinfo/src/lib/`**

- `site.mjs` — yoursolarinfo site helper deriving baseUrl/publisher metadata from siteConfig

**`apps/customer-success-app/src/app/`**

- `postcss.config.mjs` — PostCSS config for customer-success-app (Tailwind/autoprefixer pipeline)

**`apps/finance-app/public/`**

- `offline-sw.js` — Finance app offline service worker (versioned offline cache)

**`apps/finance-app/scripts/`**

- `apply-airtable-raw-schema-pack.mjs` — Finance app script applying the generated Airtable-raw Postgres schema pack to the database
- `generate-airtable-raw-postgres-pack.mjs` — Finance app generator producing a Postgres schema pack from Airtable raw schema
- `generate-postgres-schema-pack.mjs` — Finance app generator producing the Postgres schema pack from its data model

**`apps/finance-app/src/app/`**

- `postcss.config.mjs` — PostCSS config for finance-app (Tailwind/autoprefixer pipeline)

**`apps/game-app/src/app/`**

- `postcss.config.mjs` — PostCSS config for game-app (Tailwind/autoprefixer pipeline)

**`apps/legal-app/src/app/`**

- `postcss.config.mjs` — PostCSS config for legal-app (Tailwind/autoprefixer pipeline)

**`apps/product-app/scripts/`**

- `generate-postgres-schema-pack.mjs` — Product app generator producing app-owned Postgres schema pack under schema_product/postgres
- `run-product-diagnostics.mjs` — Product diagnostics CLI running lint/check-types/test as child processes then POSTing results to the in-app diagnostics API

**`apps/product-app/src/app/`**

- `postcss.config.mjs` — PostCSS config for product-app (Tailwind/autoprefixer pipeline)

**`apps/project-management-app/`**

- `postcss.config.mjs` — PostCSS config for project-management-app (Tailwind/autoprefixer pipeline)

**`apps/project-management-app/scripts/`**

- `generate-postgres-schema-pack.mjs` — Project-management app generator producing the Postgres schema pack from its data model
- `guarded-drizzle-push.mjs` — Guarded Drizzle DB push for projects app, gated on PROJECTS_ALLOW_DB_PUSH env flag
- `offline-sw.js` — Project-management app offline service worker (versioned offline cache)

**`apps/project-management-app/src/app/`**

- `postcss.config.mjs` — PostCSS config for project-management-app src/app (Tailwind/autoprefixer pipeline)

**`apps/project-management-app/src/app/scripts/`**

- `build-scrolls-manifest.mjs` — Builds the Scrolls (docs/checklists) manifest for the project-management app
- `ingest-scrolls-postgres.mjs` — Ingests project-management Scrolls content into Postgres
- `support-integration-events.mjs` — Bun CLI to replay/quarantine project collaboration integration sync events/jobs (manual retry + dead-letter ops)

**`apps/tech-app/public/`**

- `sw.js` — Tech-app (WA-AAS) production service worker for offline support and caching

**`apps/tech-app/scripts/`**

- `check-style-contract.mjs` — Tech-app guard validating styles against the repo style contract

**`apps/tech-app/src/app/`**

- `postcss.config.mjs` — PostCSS config for tech-app src/app (Tailwind/autoprefixer pipeline)

**`apps/tech-app/src/public/`**

- `sw.js` — Tech-app (WA-AAS) production service worker for offline support and caching (src/public copy)

**`apps/tech-app/src/scripts/`**

- `analyze-build.js` — Tech-app post-build analyzer reporting bundle sizes and dependencies

### `design_system/` (40)


**`design_system/XX.&4. Creative Manager Plugin - Figma/`**

- `postcss.config.mjs` — PostCSS config for the Figma Creative Manager plugin (Tailwind/autoprefixer pipeline)

**`design_system/XX.&5. Creative Management - Plugin - Video/`**

- `postcss.config.mjs` — PostCSS config for the Video Creative Management plugin (Tailwind/autoprefixer pipeline)

**`design_system/assets/`**

- `index.mjs` — Design-system asset catalog API (list/get assets and tokens from asset-catalog.json)

**`design_system/base/mirrored-components/apps/app-shell-app/public/`**

- `theme-bootstrap.js` — App-shell theme bootstrap script normalizing/applying theme preference before paint

**`design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/docs/source-app/public/`**

- `service-worker.js` — Gaming-hub demo source-app service worker (cache name gaming-hub-v1)

**`design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/docs/source-app/`**

- `pwa-register.js` — PWA service-worker registration script for the controller docs source-app

**`design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/docs/standalone/`**

- `postcss.config.mjs` — PostCSS config for the controller-docs standalone demo (Tailwind/autoprefixer pipeline)

**`design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/docs/standalone/public/`**

- `service-worker.js` — Controller-docs standalone demo service worker (cache name gaming-hub-v1)

**`design_system/base/mirrored-components/`**

- `astro.mjs` — Astro alias factory mapping @wa-aas/ui-kit imports (tokens/primitives/features) to mirrored source paths

**`design_system/base/mirrored-components/tooling/`**

- `check-drift.mjs` — Source-ownership drift guard for @wa-aas/ui-kit reporting orphaned source nodes (supports --json)
- `generate-kit.mjs` — Generator wiring the consumable @wa-aas/ui-kit (package.json/tsconfig/shims/index) over canonical component source

**`design_system/base/mirrored-components/`**

- `vite.mjs` — Vite alias factory mapping @wa-aas/ui-kit imports to mirrored source paths

**`design_system/game/Game - Vehicle/`**

- `postcss.config.mjs` — PostCSS config for the Game - Vehicle design-system surface (Tailwind/autoprefixer pipeline)

**`design_system/roadmap/editor-workbench/2. Graphic Editing App/`**

- `postcss.config.mjs` — PostCSS config stub for the Graphic Editing App (Tailwind v4 via @tailwindcss/vite)

**`design_system/roadmap/editor-workbench/3. Video Editing Tool/`**

- `postcss.config.mjs` — PostCSS config stub for the Video Editing Tool (Tailwind v4 via @tailwindcss/vite)

**`design_system/roadmap/editor-workbench/4. Sound Editing App/`**

- `postcss.config.mjs` — PostCSS config stub for the Sound Editing App (Tailwind v4 via @tailwindcss/vite)

**`design_system/roadmap/editor-workbench/5. 3D Object Editor App/`**

- `postcss.config.mjs` — PostCSS config stub for the 3D Object Editor App (Tailwind v4 via @tailwindcss/vite)

**`design_system/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/`**

- `postcss.config.mjs` — PostCSS config stub for the Comprehensive Code IDE (Tailwind v4 via @tailwindcss/vite)

**`design_system/scripts/`**

- `check-app-component-boundaries.mjs` — Design-system guard: checks per-app UI components don't cross component/ownership boundaries
- `check-design-system-base.mjs` — Design-system guard validating the design_system/base source structure/integrity
- `check-design-system-intake.mjs` — Guard validating design-system intake (new tokens/components submitted into the system)
- `check-font-token-gaps.mjs` — Audit script flagging fonts/typography used without corresponding design-system font tokens
- `check-motion-system.mjs` — Guard validating the design-system motion system (animation/transition tokens) compliance
- `check-shader-canvas-pixels.mjs` — Guard checking shader/canvas pixel usage against design-system rules
- `check-shader-tokenization.mjs` — Guard checking shader code is tokenized against design-system tokens
- `check-size-token-gaps.mjs` — Audit flagging sizing/spacing values used without matching design-system size tokens
- `check-token-contrast.mjs` — Design-system guard validating color-token contrast ratios for accessibility
- `check-token-css-layout.mjs` — Guard checking CSS layout properties use design-system layout tokens
- `generate-app-component-checklists.mjs` — Generator producing per-app component migration/tokenization checklists
- `generate-app-component-duplicates.mjs` — Generator writing APP_COMPONENT_DUPLICATES.md report of duplicated components across apps
- `generate-app-component-mirror-matrix.mjs` — Generator inventorying per-app .tsx UI components and classifying consumed/mirrored status
- `generate-app-page-checklists.mjs` — Generator producing per-app page tokenization/migration checklists
- `generate-app-tokenization-checklists.mjs` — Generator producing per-app CSS/style tokenization checklists
- `generate-component-overlap-goal-audit.mjs` — Generator auditing component overlap across apps against consolidation goals
- `generate-design-tokens.mjs` — Generator building design-token outputs (CSS vars/JS) from design_system/base source
- `generate-runtime-source-audit.mjs` — Generator producing the app-runtime source audit report for the design system
- `migrate-app-local-component-imports.mjs` — Codemod migrating app-local component imports to the shared design-system/ui package
- `migrate-app-ui-kit-consumers.mjs` — Codemod migrating app consumers off old ui-kit onto the design-system package
- `tokenize-app-css.mjs` — Codemod rewriting raw app CSS values into design-system token references

**`design_system/three-system/scripts/`**

- `check-three-system.mjs` — Guard validating the design-system Three.js (3D) subsystem structure/compliance

### `launch/` (9)


**`launch/cloudflare/pages/leadcarvan/`**

- `_worker.js` — Cloudflare Pages advanced-mode Worker for leadcaravan.com (canonical copy from sites/leadcarvan/public)

**`launch/cloudflare/workers/agents-context-api/scripts/`**

- `issue-api-key.mjs` — Mints a per-consumer API key for the agents-context API, storing only its hash in KV
- `sync-agents-context.mjs` — Syncs curated .agents/ subset into R2 and rebuilds the agents-context API manifest/search index

**`launch/cloudflare/workers/edge-router/scripts/`**

- `sync-motion-system-r2.mjs` — Edge-router script syncing the motion-system assets into an R2 bucket

**`launch/cloudflared/`**

- `leadcaravan-fallback-server.mjs` — Local fallback origin server for leadcaravan (cloudflared failover) on PORT 3012
- `leadcaravan-fallback-server.test.mjs` — Tests for leadcaravan cloudflared failover, verifying requests don't reach upstream when failing over

**`launch/env/`**

- `registry.mjs` — Environment registry defining ENV_TIERS (local/dev/preview/staging/production) and env contracts

**`launch/`**

- `eslint.config.js` — ESLint flat config (root launch, currently empty array)
- `prettier.config.js` — Prettier config (semi, single quotes, trailing commas)

### `libraries/` (2)


**`libraries/pipeline-runtime/scripts/`**

- `smoke-test.js` — Offline smoke test for the pipeline-runtime library using node:assert

**`libraries/pipeline-runtime/src/`**

- `index.js` — Pipeline-runtime library entry (crypto-backed runtime helpers for pipelines)

### `server-launcher/` (14)


**`server-launcher/03-platform-runtime/69. Browser/`**

- `postcss.config.mjs` — PostCSS config for the server-launcher Browser platform-runtime app

**`server-launcher/03-platform-runtime/69. Browser/src/app/`**

- `electron-main.js` — Electron main process for the Ethereal Browser desktop app
- `electron-preload.js` — Electron preload script for the Ethereal Browser desktop app

**`server-launcher/03-platform-runtime/69. Browser/src/app/public/`**

- `sw.js` — Service worker for the Ethereal Browser PWA (cache name ethereal-browser-v1)

**`server-launcher/03-platform-runtime/69. OS/`**

- `postcss.config.mjs` — PostCSS config for the server-launcher OS platform-runtime app

**`server-launcher/launch/cloudflare/pages/leadcarvan/`**

- `_worker.js` — Cloudflare Pages Worker for leadcaravan proxying app-owned paths to the app-shell gateway

**`server-launcher/launch/cloudflare/workers/edge-router/scripts/`**

- `sync-motion-system-r2.mjs` — Edge-router script syncing motion-system assets into R2 (server-launcher copy)

**`server-launcher/launch/env/`**

- `registry.mjs` — Environment registry defining ENV_TIERS and env contracts (server-launcher copy)

**`server-launcher/launch/`**

- `eslint.config.js` — ESLint flat config (server-launcher launch, empty array)
- `prettier.config.js` — Prettier config (server-launcher copy: semi, single quotes, trailing commas)

**`server-launcher/src/app/src/main/`**

- `preload.cjs` — Electron preload bridge (contextBridge/ipcRenderer) for the server-launcher desktop app

**`server-launcher/src/app/src/renderer/`**

- `renderer.js` — Renderer script wiring the launch button UI for the server-launcher desktop app
- `renderer.test.js` — Tests for the server-launcher renderer using a FakeElement DOM stub
- `theme-init.js` — Pre-paint theme initializer applying saved/preferred theme to avoid flash under strict CSP

### `services/` (241)


**`services/App-Shell/agent-evals-local/scripts/`**

- `agent-browser-smoke.mjs` — Local smoke test driving the agent browser eval harness for App-Shell
- `load-env.mjs` — Helper loading .env for the App-Shell local agent-evals scripts
- `openclaw-smoke.mjs` — Local smoke test for the OpenClaw agent eval in App-Shell
- `run-comparison.mjs` — Runs comparison across agent evals (execFile-driven) for App-Shell

**`services/App-Shell/app-shell-guards/`**

- `check-app-shell-boundaries.mjs` — Guard enforcing app-shell import/architecture boundaries
- `check-cross-app-dependencies.mjs` — Guard detecting disallowed cross-app (subapp-to-subapp) dependencies in the shell
- `check-cross-app-dependencies.test.mjs` — Tests for the cross-app dependency guard
- `check-css-ownership.mjs` — Guard enforcing CSS/style ownership rules across app-shell surfaces
- `check-route-generation.mjs` — App-shell guard verifying subapp route generation output is up to date/consistent
- `check-subapp-manifest.mjs` — App-shell guard validating subapp manifest files against the manifest schema/rules

**`services/App-Shell/app-shell/scripts/`**

- `build.mjs` — App-shell build script: runs chat-gateway Gradle build with relocated build env and KSP/lock recovery
- `check-types.mjs` — App-shell check-types script: runs Gradle type-check via gateway build env with KSP/lock recovery

**`services/App-Shell/app-shell/scripts/desktop/`**

- `create-next-desktop-main.cjs` — Electron desktop main process for the app-shell Next.js desktop shell
- `desktop-preload.cjs` — Electron preload (contextBridge) for the app-shell desktop shell
- `prepare-next-standalone.mjs` — Prepares Next.js standalone output (copies static/bootstrap files) for the app-shell desktop build
- `run-next-electron-dev.mjs` — Re-export shim launching the shared Next+Electron dev runner from sandbox scripts

**`services/App-Shell/app-shell/scripts/`**

- `prepare-dev.mjs` — Prepares local chat-gateway dev env via the gateway prepareDev Gradle task

**`services/App-Shell/app-shell/scripts/repo/`**

- `cli.mjs` — Bun shim re-exporting the sandbox repo CLI for the app-shell service

**`services/App-Shell/app-shell/scripts/`**

- `test.mjs` — Focused backend test runner for the app-shell Gradle subproject (relocates build outputs off WSL2 bind mount)

**`services/App-Shell/app-shell/scripts/tools/`**

- `lint.mjs` — Bun shim re-exporting the sandbox lint tool for the app-shell service
- `script-inventory.mjs` — Bun shim re-exporting the sandbox script-inventory tool for the app-shell service

**`services/App-Shell/app-style-contracts/`**

- `check-app-style-contracts.mjs` — Guard checking per-app CSS/style ownership contracts across app surfaces
- `check-app-style-contracts.test.mjs` — Tests for the app-style-contracts guard using synthetic repo fixtures

**`services/App-Shell/model-management/scripts/`**

- `run-gradle.mjs` — Gradle runner wrapper for the model-management workspace

**`services/App-Shell/model-management/webApp/public/src/`**

- `graphViewer.js` — Browser SVG analysis-graph viewer (pan/zoom/detail) for model-management webApp
- `schemaGraphViewer.js` — Browser SVG schema-graph viewer (search/filter/layout/edge labels) for model-management webApp
- `schemaGraphViewerMetrics.js` — Edge-traffic/stroke-width metric helpers for the schema graph viewer

**`services/App-Shell/model-management/webApp/src/`**

- `graphViewer.js` — Source copy of the model-management SVG analysis-graph viewer (pan/zoom/detail)
- `schemaGraphViewer.js` — Source copy of the model-management schema-graph viewer (search/filter/layout)
- `schemaGraphViewerMetrics.js` — Source copy of edge-traffic/stroke-width metric helpers for the schema graph viewer

**`services/App-Shell/repo-markdown-ingestor/scripts/`**

- `checklist-codex.js` — Codex checklist agent runner: spawns work from RYG checklist index using usage/forecast data
- `checklist-codex.test.js` — Tests for the codex checklist agent runner (usage snapshot/forecast logic)
- `claude-checklist-coordinator.js` — Builds a Claude checklist-agent execution plan from the RYG index plus forecasts/resources
- `claude-model-usage-throttle.js` — Computes throttle decisions for Claude model usage from checklist health/usage state
- `codex-usage-snapshot.js` — Builds a Codex account usage snapshot by scanning/tailing usage log files
- `codex55-usage-throttle.js` — Computes throttle decisions for the codex-5.5 model from checklist health/usage state
- `forecast-tasks.js` — Forecasts checklist task backlog burn-down over horizons from the RYG index
- `forecast-work.js` — Forecasts checklist work delivery using task forecast plus machine/model account resources
- `plan-daily-work.js` — Generates a timezone-aware daily checklist execution plan and can spawn work terminals
- `plan-markdown-work.js` — Builds a markdown checklist work-delegation report bucketed by time horizons
- `smoke-test.js` — Offline smoke test asserting the ingestor's required scripts/files exist
- `spark53-usage-throttle.js` — Core throttle-decision engine (spark-5.3 default) from checklist index + usage state
- `usage-throttle.test.js` — Tests for the usage-throttle decision logic

**`services/App-Shell/scripts/desktop/`**

- `create-next-desktop-main.cjs` — Electron desktop main process for the App-Shell Next.js desktop shell
- `desktop-preload.cjs` — Electron preload (contextBridge) for the App-Shell desktop shell
- `prepare-next-standalone.mjs` — Prepares Next.js standalone output (copies static/bootstrap files) for App-Shell desktop builds
- `run-next-electron-dev.mjs` — Dev runner that starts a Next workspace and launches Electron against it once the port is up

**`services/App-Shell/scripts/environment/`**

- `check-env-contract.mjs` — Validates env files/keys against the central env registry contract (tiers/targets/store rules)
- `check-env-contract.test.mjs` — Tests for the env-contract checker
- `env-doctor.mjs` — Diagnoses runtime env setup per target/tier and reports missing/misconfigured keys
- `env-runtime.mjs` — Shared env-runtime library: builds/probes runtime env per target+tier from the registry
- `generate-env-contracts.mjs` — Generates env contract artifacts (deployment secret manifest, etc.) from the env registry
- `probe-env-presence.mjs` — CLI that probes presence of required env keys for a given target/tier
- `run-with-env.mjs` — Wrapper that loads target/tier runtime env then spawns a child command with it

**`services/App-Shell/scripts/forms/`**

- `generate.mjs` — Form-system codegen: emits one JSON artifact per niche from @wa-aas/forms-schema FormConfig

**`services/App-Shell/scripts/perf/`**

- `benchmark-hotspots.cjs` — Zero-dep hotspot benchmark harness (node/bun) for Phase 1 of the performance plan

**`services/App-Shell/scripts/repo/`**

- `cli.mjs` — Repo CLI reading repo.manifest.json/boundaries.yml/module-catalog.yml for repo commands

**`services/App-Shell/scripts/`**

- `root-command-runner.mjs` — Runs root package scripts by alias from root-command-aliases.json (repo:run)

**`services/App-Shell/scripts/tools/`**

- `check-internal-sip-p2-readiness.mjs` — Checks internal SIP-trunking P2 production-readiness artifacts (manifest/runbooks/checklist) exist
- `lint.mjs` — Lint dispatcher spawning bun lint commands cross-platform
- `migrate-vite-to-next.mjs` — Migration tool converting the first batch of Vite app dirs to Next.js
- `repo-script-index.mjs` — Repo-wide read-only index of package.json scripts and standalone script files (no execution)
- `script-inventory.mjs` — Script-inventory writer/checker (--check/--write) over package.json scripts and script files
- `script-test-index.mjs` — App-Shell tool: Red/Yellow/Green safety index of all ~325 root bun run scripts (which are safe to run blindly)
- `site-breakdown.mjs` — App-Shell crawler tool: fetches/renders a site and breaks it down into per-page evidence + asset reports
- `site-breakdown.test.mjs` — Tests for site-breakdown.mjs (URL normalization, crawl helpers, page-key/same-origin logic)
- `site-jobs.mjs` — App-Shell crawler tool: extracts job/career listings from a site into evidence reports (builds on site-breakdown)
- `site-jobs.test.mjs` — Tests for site-jobs.mjs job-extraction crawler tool
- `site-locations.mjs` — App-Shell crawler tool: extracts location/address data from a site into evidence reports (builds on site-breakdown)
- `site-locations.test.mjs` — Tests for site-locations.mjs location-extraction crawler tool
- `site-people.mjs` — App-Shell crawler tool: extracts people/staff profiles from a site into evidence reports (builds on site-breakdown)
- `site-people.test.mjs` — Tests for site-people.mjs people-extraction crawler tool
- `telephony-call-trace.mjs` — App-Shell CLI tool: traces a telephony call by waas-call-id through Scrolls research trace files

**`services/chat/chat-gateway/`**

- `dev.mjs` — chat-gateway dev launcher: runs the Kotlin/Gradle backend in dev mode (restricted profile, cache-safe args)

**`services/chat/chat-gateway/scripts/`**

- `chat-attachment-asset-backfill-dry-run.mjs` — chat-gateway script: dry-run report for backfilling legacy chat attachments into the asset object store (Postgres)
- `chat-attachment-asset-download-parity.mjs` — chat-gateway script: verifies download parity between legacy attachment storage and the new asset store
- `compile.mjs` — chat-gateway script: runs Gradle compileKotlin to compile the backend
- `docker-up.mjs` — chat-gateway script: brings up backend dependency containers (postgres, redis, redpanda, minio) via compose
- `gradle-runner.mjs` — chat-gateway helper: builds Gradle invocation args/profiles (restricted profile, build prep) for the backend
- `ksp-state.mjs` — chat-gateway helper: resolves KSP/Kotlin build output dirs per project (relocation hook state)
- `resolve-env.mjs` — chat-gateway helper: resolves gateway env (shell-style ${VAR:-default} expansion, local dev DB defaults)
- `run.mjs` — chat-gateway script: runs the backend service via Gradle
- `runtime-env.mjs` — chat-gateway helper: sets Gradle runtime env (relocates build dir off WSL2 9p mount, JVM args, bind host)
- `start-ci.mjs` — chat-gateway script: boots the built jar in CI/prod (prefers AOT-optimized jar, handles relocated build dir)
- `verify-mailgun-cold-email-provisioning.mjs` — chat-gateway script: verifies Mailgun cold-email DNS (DKIM/SPF/MX/CNAME) and required secrets are provisioned

**`services/chat/chat-service/chatgpt-sync-pipeline/scripts/`**

- `smoke-test.js` — Offline smoke test for the chatgpt-sync-pipeline

**`services/chat/chat-service/chatgpt-sync-pipeline/src/`**

- `cdp-auth.js` — chatgpt-sync-pipeline: Chrome DevTools Protocol auth helper for accessing a logged-in ChatGPT session
- `chatgpt-client.js` — chatgpt-sync-pipeline: client that pulls conversations from ChatGPT
- `code-extractor.js` — chatgpt-sync-pipeline: extracts code blocks from ChatGPT conversation transcripts
- `env-file.js` — chatgpt-sync-pipeline: .env file reader/parser helper
- `index.js` — chatgpt-sync-pipeline entrypoint: watches (chokidar) and orchestrates the ChatGPT sync pipeline
- `pipeline.js` — chatgpt-sync-pipeline: core pipeline that processes synced ChatGPT conversations
- `profile.js` — chatgpt-sync-pipeline: browser profile management for the ChatGPT session
- `prompt-files.js` — chatgpt-sync-pipeline: writes/manages extracted prompt files
- `transcript.js` — chatgpt-sync-pipeline: builds normalized conversation transcripts (ISO timestamps)

**`services/chat/chat-service/communication-matrix/scripts/`**

- `library-test.js` — Library/unit test for the communication-matrix service
- `smoke-test.js` — Offline smoke test for the communication-matrix service

**`services/chat/chat-service/communication-matrix/src/`**

- `analyze.js` — communication-matrix: analyzes communications by extracting structured fields
- `extract-fields.js` — communication-matrix: extracts default structured fields from communication records
- `index.js` — communication-matrix service entrypoint
- `schema.js` — communication-matrix: schema/validation (valid source apps: crm, creative, chat, sales, projects, sandbox, manual)
- `service.js` — communication-matrix: service layer wiring analyze/extract/transcription
- `speaker-roles.js` — communication-matrix: normalizes speaker roles/domains in communications
- `transcription.js` — communication-matrix: transcription handling for communication records

**`services/chat/chat-service/external-mcp-handler/scripts/`**

- `library-test.js` — Library/unit test for the external-mcp-handler service
- `smoke-test.js` — Offline smoke test for the external-mcp-handler service

**`services/chat/chat-service/external-mcp-handler/src/`**

- `artifacts.js` — external-mcp-handler: manages artifacts produced by external MCP operations
- `catalog.js` — external-mcp-handler: catalog of available external MCP tools/servers
- `index.js` — external-mcp-handler service entrypoint
- `planner.js` — external-mcp-handler: plans MCP operations and flags high-risk requests
- `schema.js` — external-mcp-handler: schema/validation (valid operations: plan, create, test, manage, improve)
- `service.js` — external-mcp-handler: service layer orchestrating plan/create/test/manage/improve
- `tester.js` — external-mcp-handler: tests MCP operations (builds dry-run results)

**`services/chat/chat-service/llm-plugin/scripts/`**

- `library-test.js` — Library/unit test for the llm-plugin service
- `smoke-test.js` — Offline smoke test for the llm-plugin service

**`services/chat/chat-service/llm-plugin/src/`**

- `index.js` — llm-plugin service entrypoint
- `providers.js` — llm-plugin: provider implementations/dispatch (default model per provider)
- `schema.js` — llm-plugin: schema/validation (valid providers: openai, gemini, claude)
- `service.js` — chat LLM-plugin service: reads/normalizes assistant requests and runs them through the provider plan
- `tool.js` — chat LLM-plugin: defines the assistant.ask tool spec normalizing OpenAI/Gemini/Claude behind one interface

**`services/creative/creative-service/ai-provider-runtime/scripts/`**

- `smoke-test.js` — offline smoke test for the creative ai-provider-runtime module

**`services/creative/creative-service/ai-provider-runtime/src/`**

- `provider-runtime.js` — creative ai-provider-runtime: core runtime selecting/invoking AI providers for creative service

**`services/creative/creative-service/design-pipeline/plugin/`**

- `code.js` — Figma plugin code building WA-AAS design-system styles/variables inside Figma

**`services/creative/creative-service/design-pipeline/scripts/`**

- `smoke-test.js` — offline smoke test for the creative design-pipeline module

**`services/creative/creative-service/design-pipeline/src/`**

- `asset-pipeline.js` — design-pipeline asset pipeline: exports/responsive-resizes Figma assets via child processes
- `breakpoint-verify.js` — design-pipeline breakpoint verifier checking responsive layouts across desktop/mobile probe widths
- `class-pass-agent.js` — design-pipeline class-pass agent driving design QA/readiness scoring over a manifest
- `creative-content-sync.js` — design-pipeline creative-content sync writing creative content reports from manifests
- `design-qa.js` — design-pipeline design-QA: collects severity-tagged issues from a manifest + readiness result
- `design-system-sync.js` — design-pipeline design-system sync mapping extracted token CSS to Figma variable collections
- `figma-api.js` — design-pipeline Figma API client wrapper
- `front-end-template-import.js` — design-pipeline front-end template importer pulling templates from Figma into the pipeline
- `index.js` — design-pipeline module entrypoint
- `local-assets.js` — design-pipeline local-asset resolver/hydrator for payload asset references
- `plan.js` — design-pipeline planner building workflow capabilities/plan from a manifest (QA, readiness, assets)
- `plugin-actions.js` — design-pipeline plugin-action handlers (file reads, site sync) invoked by the plugin server
- `plugin-server.js` — design-pipeline HTTP plugin server dispatching Figma plugin actions
- `readiness.js` — design-pipeline readiness scorer weighting manifest completeness by group
- `schema.js` — design-pipeline schema: valid source apps, token groups, request types, manifest validation
- `site-sync.js` — design-pipeline site-sync running live-site synchronization via child processes
- `spec-utils.js` — design-pipeline spec helper utilities (object checks, value presence, missing-path detection)
- `templates.js` — design-pipeline manifest templates (base/template scaffolds for design requests)
- `token-extractor.js` — design-pipeline token extractor reading design-system CSS token files into structured tokens

**`services/creative/creative-service/media-management/scripts/`**

- `smoke-test.js` — offline smoke test for the creative media-management module

**`services/creative/creative-service/media-management/src/`**

- `index.js` — creative media-management module entrypoint
- `media-management.js` — creative media-management core: tracks media requirements (copy/graphics/sound/video) and placeholders

**`services/creative/creative-service/swipe/scripts/`**

- `smoke-test.js` — offline smoke test for the creative swipe module

**`services/creative/creative-service/swipe/src/`**

- `index.js` — creative swipe module entrypoint
- `swipe.js` — creative swipe core: builds swipe-file entries from URLs (dedupe, title scoring, stable IDs)

**`services/crm/crm-service/data-pipeline/scripts/page-view/campaign/`**

- `page-view.mjs` — CRM data-pipeline campaign page-view report generator

**`services/crm/crm-service/data-pipeline/scripts/page-view/company/`**

- `page-view.mjs` — CRM data-pipeline company page-view report generator

**`services/crm/crm-service/data-pipeline/scripts/page-view/contact/`**

- `page-view.mjs` — CRM data-pipeline contact page-view report generator

**`services/crm/crm-service/data-pipeline/scripts/page-view/language/`**

- `page-view.mjs` — CRM data-pipeline language page-view report generator

**`services/crm/crm-service/data-pipeline/scripts/page-view/location/`**

- `page-view.mjs` — CRM data-pipeline location page-view report generator

**`services/crm/crm-service/data-pipeline/scripts/page-view/offer/`**

- `page-view.mjs` — CRM data-pipeline offer page-view report generator

**`services/crm/crm-service/data-pipeline/scripts/page-view/property/`**

- `page-view.mjs` — CRM data-pipeline property page-view report generator

**`services/crm/crm-service/data-pipeline/scripts/page-view/shared/`**

- `page-view-helpers.mjs` — CRM data-pipeline shared helpers for the page-view report generators

**`services/crm/crm-service/data-pipeline/scripts/page-view/source/`**

- `page-view.mjs` — CRM data-pipeline source page-view report generator

**`services/crm/crm-service/data-pipeline/scripts/`**

- `provider-errors.js` — CRM data-pipeline provider-error classifier (failure classes for enrichment providers)
- `smoke-test.js` — offline smoke test for the CRM data-pipeline module

**`services/crm/crm-service/data-pipeline/src/`**

- `family-tree.js` — CRM data-pipeline family-tree builder for contact/company relationship trees
- `index.js` — CRM data-pipeline module entrypoint
- `normalizers.js` — CRM data-pipeline field normalizers (whitespace, title-case, object compaction)
- `observability.js` — CRM data-pipeline observability helpers (metrics/log event shaping)
- `pipeline.js` — CRM data-pipeline core orchestration of the enrichment pipeline
- `policy.js` — CRM data-pipeline policy: defines sensitive-data allowed-use rules
- `property-enrichment.js` — CRM data-pipeline property-enrichment step (spawns enrichment subprocess)
- `provider-profiles.js` — CRM data-pipeline provider profiles for supported live enrichment providers
- `provider-results.js` — CRM data-pipeline provider-result loading/normalization helpers
- `providers.js` — CRM data-pipeline provider registry/dispatch for enrichment providers
- `schema-validator.js` — CRM data-pipeline schema validator for pipeline input/output records

**`services/crm/crm-service/external-api-handler/scripts/`**

- `smoke-test.js` — offline smoke test for the CRM external-api-handler module

**`services/crm/crm-service/external-api-handler/src/`**

- `artifacts.js` — CRM external-api-handler artifact read/write helpers for API request/response records
- `catalog.js` — CRM external-api-handler: reports availability of integration inventory + flat-cost docs (catalog status)
- `index.js` — CRM external-api-handler CLI entry: routes create/test/manage/improve operations and writes artifacts
- `planner.js` — CRM external-api-handler planner: maps capabilities to owner-scope credential stores and mutation-safety plans
- `safety.js` — CRM external-api-handler safety: flags high-risk/mutating capabilities and decides when mutation safeguards apply
- `schema.js` — CRM external-api-handler schema: validates request operations, auth types, owner scopes, write policies, test types
- `tester.js` — CRM external-api-handler tester: builds dry-run http/schema/webhook test results, classifies provider failures

**`services/crm/crm-service/job-post-listener/scripts/`**

- `smoke-test.js` — Offline smoke test for the CRM job-post-listener pipeline

**`services/crm/crm-service/job-post-listener/src/`**

- `index.js` — CRM job-post-listener CLI entry: loads/validates request, listens for job posts, applies CRM write plan, writes artifacts
- `pipeline.js` — CRM job-post-listener pipeline: normalizes job-post manifests into CRM leads/people/companies

**`services/crm/crm-service/`**

- `provider-errors.js` — CRM provider-errors re-export shim pointing at data-pipeline/scripts/provider-errors

**`services/crm/crm-service/sales-pipeline/scripts/`**

- `smoke-test.js` — Offline smoke test for the CRM sales-pipeline

**`services/crm/crm-service/sales-pipeline/src/`**

- `index.js` — CRM sales-pipeline CLI entry: loads/validates request, routes sales activities, writes artifacts
- `lead-routing.js` — CRM sales-pipeline lead-routing: assigns/routes leads to owners/queues
- `pipeline.js` — CRM sales-pipeline core: processes sales activities and produces routing/output artifacts

**`services/crm/crm-service/signal-connectors/scripts/`**

- `run-facebook-group-keyword-agent.js` — CRM signal-connectors runner: Facebook-group keyword agent (runs connectors, builds manifest, invokes listener)
- `run-job-post-company-agent.js` — CRM signal-connectors runner: job-post company agent (runs connectors, builds manifest, invokes listener)
- `smoke-test.js` — Offline end-to-end smoke test: runs multi-connector example into the job-post-listener and asserts a complete manifest

**`services/crm/crm-service/signal-connectors/src/connectors/`**

- `ats.js` — Public ATS job-board connector (Greenhouse/Lever/Ashby/Workable) emitting jobPosts in listener shape
- `facebook-groups.js` — Facebook Groups connector reading user-authorized DYI/API export JSON from disk (no login automation)
- `hackernews.js` — Hacker News connector via key-less Algolia search API (who-is-hiring/keyword mentions)
- `reddit.js` — Reddit connector reading public search/listing JSON into matching social posts
- `rss.js` — RSS/Atom connector emitting feed entries as social posts plus the feed as a provenance source
- `sitemap.js` — Sitemap/careers crawler emitting candidate careers/job URLs as listener sources for follow-up fetch
- `social-public.js` — Public social-search connector (Bluesky + Mastodon, key-less)

**`services/crm/crm-service/signal-connectors/src/`**

- `index.js` — CRM signal-connectors CLI entry: loads/validates config, runs connectors, builds/writes ingestion manifest
- `lib.js` — Shared connector helpers: offline-first content resolution from fixtures/inline, network only when ctx.live
- `pipeline.js` — CRM signal-connectors pipeline: dedupe/merge connector fragments into a job-post-listener manifest
- `registry.js` — CRM signal-connectors registry: registers/lists connectors that turn external sources into manifest fragments

**`services/finance/db/personal-db/scripts/`**

- `apply-schema-pack.mjs` — Personal-DB script: applies the generated Postgres schema pack into the compose postgres service
- `export-local-snapshot.mjs` — Personal-DB script: exports a local Airtable snapshot JSON from the postgres schema
- `generate-postgres-schema-pack.mjs` — Personal-DB script: generates the Postgres schema pack SQL files from Airtable metadata/tables/records

**`services/finance/finance-service/bill-boy/scripts/`**

- `smoke-test.js` — Offline smoke test for the finance bill-boy billing service

**`services/finance/finance-service/bill-boy/src/`**

- `billing.js` — Finance bill-boy billing: builds client bills/ledger allocations from token usage via billing-credit contract
- `index.js` — Finance bill-boy CLI entry: loads bill request, builds bill from tokens, writes artifacts

**`services/finance/finance-service/front-man/scripts/`**

- `smoke-test.js` — Offline smoke test for the finance front-man service

**`services/finance/finance-service/front-man/src/`**

- `frontman.js` — Finance front-man: builds reports from billing-ledger allocation usage records (billing scopes)
- `index.js` — Finance front-man CLI entry: loads request, builds front-man report, writes artifacts

**`services/finance/finance-service/spreadsheet_2_Logic/scripts/`**

- `smoke-test.js` — Offline smoke test for finance spreadsheet_2_Logic

**`services/finance/finance-service/spreadsheet_2_Logic/src/`**

- `formula-parser.js` — spreadsheet_2_Logic formula parser: parses spreadsheet formulas to AST, collects deps, compiles to JS
- `google-sheets.js` — spreadsheet_2_Logic Google Sheets adapter: fetches a sheet snapshot for logic-module input
- `index.js` — spreadsheet_2_Logic CLI entry: fetches sheet snapshot, builds logic module, runs dataset, writes artifacts
- `logic-module.js` — spreadsheet_2_Logic core: compiles a spreadsheet snapshot into a runnable logic module and executes datasets
- `runtime-template.js` — spreadsheet_2_Logic runtime-template: generates JS runtime source from module definition/assignments/mappings

**`services/finance/finance-service/token-manager/scripts/`**

- `smoke-test.js` — Offline smoke test for the finance token-manager service

**`services/finance/finance-service/token-manager/src/`**

- `index.js` — Finance token-manager CLI entry: loads spend request, asserts spend approval, builds billing ledger, writes artifacts
- `manager.js` — Finance token-manager core: builds spend approvals and billing-allocation ledgers via billing-credit contract

**`services/project-management/project-mangement-service/checklist-refresh/scripts/`**

- `smoke-test.js` — Offline smoke test for project-management checklist-refresh
- `verify-smoke-test.js` — Offline smoke test for the checklist-refresh verify command

**`services/project-management/project-mangement-service/checklist-refresh/src/`**

- `index.js` — Checklist-refresh CLI entry: refreshes checklists under .agents/Scrolls/checklists
- `verify.js` — Checklist-refresh verify: produces the CHECKLIST_VERIFY_REPORT under .agents/Scrolls/indexes

**`services/project-management/project-mangement-service/code-pipeline/scripts/`**

- `print-token-usage.js` — code-pipeline script: prints planned token usage for a code-pipeline request
- `smoke-test.js` — Offline smoke test for the project-management code-pipeline
- `test-model-profile-map.js` — Regression test for model_id -> coder-profile resolution and run cost (independent of pipeline.js)

**`services/project-management/project-mangement-service/code-pipeline/src/`**

- `index.js` — code-pipeline CLI entry: plans pipeline, asserts spend approval, builds bill from tokens, writes artifacts
- `model-profile-map.js` — code-pipeline model-profile-map: canonical model_id -> coder-profile resolution + run cost from MODEL_PROFILES
- `model-profiles.js` — Code-pipeline coder-profile pricing/weights catalog — single source of truth for coder-class cost, used by estimation
- `pipeline.js` — Code-pipeline core — maps project phases/stages, estimates token spend, builds billing ledger via finance token-manager/bill-boy

**`services/project-management/project-mangement-service/driver-license-renewal/scripts/`**

- `smoke-test.js` — Offline smoke test for the driver-license-renewal service (asserts renewal-plan scenarios)

**`services/project-management/project-mangement-service/driver-license-renewal/src/`**

- `checklist.js` — Driver-license-renewal: builds a categorized renewal checklist (online/mail/in-person/docs) from a decision
- `index.js` — Driver-license-renewal entry — re-exports API and buildPaRenewalPlan (decision + checklist + sources)
- `sources.js` — Driver-license-renewal: official PA source URLs with accessed dates, mapped to rule IDs for citation

**`services/project-management/project-mangement-service/driver-license-renewal/src/states/`**

- `pa.js` — Driver-license-renewal: Pennsylvania state module — default answers and the PA rule matrix/decision logic

**`services/project-management/project-mangement-service/memory-refresh/scripts/`**

- `smoke-test.js` — Offline smoke test for the memory-refresh service (finds repo root, verifies MEMORY.md generation)

**`services/project-management/project-mangement-service/memory-refresh/src/`**

- `index.js` — memory-refresh CLI — regenerates .agents/MEMORY.md by scanning the repo, preserving a manual-edit block

**`services/project-management/project-mangement-service/report-cycler/scripts/`**

- `smoke-test.js` — Offline smoke test for the report-cycler service

**`services/project-management/project-mangement-service/report-cycler/src/`**

- `cycler.js` — report-cycler core — loads report markdown signals and feeds the code-pipeline to plan/cycle work
- `index.js` — report-cycler CLI entry — parses args and runs the report-cycle plan
- `markdown.js` — report-cycler markdown loader — walks report tree, hashes/parses markdown into report signals

### `sites/` (94)


**`sites/_starter-template/`**

- `astro.config.mjs` — Astro build/site config for the standalone-site starter template (set site origin and optional base path)

**`sites/_starter-template/public/`**

- `app.js` — Starter-template progressive-enhancement script (reveal-on-scroll motion primitive), loaded deferred

**`sites/_starter-template/scripts/`**

- `sync-checkout-kit.mjs` — Starter-template script that re-vendors the headless checkout core into the standalone Astro site

**`sites/bookwithbenji/`**

- `astro.config.mjs` — Astro config for Book With Benji static site (build.format file to preserve hand-authored URLs)

**`sites/bookwithbenji/public/`**

- `_worker.js` — Cloudflare Pages advanced-mode Worker for bookwithbenji.com (built into dist/_worker.js)
- `app.js` — Book With Benji site-wide progressive-enhancement script (theme toggle, reveal-on-scroll, year stamp)

**`sites/bookwithbenji/public/assets/`**

- `analytics.js` — Book With Benji analytics — pushes conversion events to dataLayer and GA4/Meta/TikTok/Reddit/Bing/LinkedIn pixels

**`sites/bookwithbenji/public/`**

- `booking-engine.js` — Book With Benji self-serve booking scheduler (/booking), vendored from leadcarvan booking-engine.js
- `site-config.js` — Book With Benji booking config consumed by booking-engine.js (backend-authoritative slot availability)
- `site.js` — Book With Benji booking-link wiring — populates booking buttons/notes from window.BOOKWITHBENJI_CONFIG

**`sites/leadcarvan/`**

- `astro.config.mjs` — Astro config for Lead Caravan static site (build.format file to preserve hand-authored URLs)

**`sites/leadcarvan/public/`**

- `_worker.js` — Cloudflare Pages advanced-mode Worker for leadcaravan.com (built into dist/_worker.js)
- `app.js` — Lead Caravan site-wide progressive-enhancement script (reveal-on-scroll, current-year stamping)

**`sites/leadcarvan/public/assets/`**

- `analytics.js` — Lead Caravan analytics — pushes conversion events to dataLayer and GA4/Meta/TikTok/Reddit/Bing/LinkedIn pixels

**`sites/leadcarvan/public/`**

- `booking-engine.js` — Lead Caravan self-serve booking scheduler (/booking) — fetches real availability from the gateway
- `chat-widget.js` — Lead Caravan website chat widget runtime (vanilla companion to ChatWidget.astro)
- `checkout.js` — Lead Caravan embedded checkout via Square Web Payments SDK (test/live experiences by data-kind)
- `estimate-engine.js` — Lead Caravan config-driven estimate/calculator engine reading config embedded by EstimateModule.astro
- `form-engine.js` — Lead Caravan generic config-driven contact-form runtime engine for the standalone site
- `quiz-engine.js` — Lead Caravan config-driven quiz engine reading config embedded by QuizModule.astro
- `site-config.js` — Lead Caravan site config — single source of truth for contact-form runtime behavior and brand values
- `webinar-register.js` — Lead Caravan low-friction webinar registration engine for /webinar (save-my-seat intake)

**`sites/leadcarvan/scripts/`**

- `sync-checkout-kit.mjs` — Lead Caravan script that re-vendors the headless checkout core into the standalone Astro site

**`sites/leadcarvan/templates/Project - Integrated Factoring/`**

- `postcss.config.mjs` — PostCSS config for the Integrated Factoring template (Tailwind v4 via @tailwindcss/vite; placeholder)

**`sites/leadcarvan/templates/Project - Integrated Factoring/scripts/`**

- `check-compliance-packet.mjs` — Integrated Factoring template check — asserts compliance-packet disclosures appear in config/page sources
- `check-integrated-factoring-static.mjs` — Integrated Factoring template check — validates built dist HTML/sitemap/robots and page sources
- `prerender-routes.mjs` — Integrated Factoring template prerender — writes static route HTML with titles/descriptions into dist
- `prove-local-crm-automation.mjs` — Integrated Factoring template — local CRM automation proof: posts intake form, captures artifacts

**`sites/leadcarvan/templates/Template - Cabinet Maker/`**

- `postcss.config.mjs` — PostCSS config for the Cabinet Maker template (Tailwind v4 via @tailwindcss/vite; placeholder)

**`sites/leadcarvan/templates/Template - Digital Product/`**

- `postcss.config.mjs` — PostCSS config for the Digital Product template (Tailwind v4 via @tailwindcss/vite; placeholder)

**`sites/leadcarvan/templates/Template - Electrician/`**

- `postcss.config.mjs` — PostCSS config for the Electrician template (Tailwind v4 via @tailwindcss/vite; placeholder)

**`sites/leadcarvan/templates/Template - HVAC/`**

- `postcss.config.mjs` — PostCSS config for the HVAC template (Tailwind v4 via @tailwindcss/vite; placeholder)

**`sites/leadcarvan/templates/Template - Landscaping/`**

- `postcss.config.mjs` — PostCSS config for the Landscaping template (Tailwind v4 via @tailwindcss/vite; placeholder)

**`sites/leadcarvan/templates/Template - M&A/`**

- `postcss.config.mjs` — PostCSS config for the M&A template (Tailwind v4 via @tailwindcss/vite; placeholder)

**`sites/leadcarvan/templates/Template - Plumbing/`**

- `postcss.config.mjs` — PostCSS config for the Plumbing template (Tailwind v4 via @tailwindcss/vite; placeholder)

**`sites/leadcarvan/templates/Template - Real Estate/`**

- `postcss.config.mjs` — PostCSS config for the Real Estate template (Tailwind v4 via @tailwindcss/vite; placeholder)

**`sites/leadcarvan/templates/Template - Roofing/`**

- `postcss.config.mjs` — PostCSS config for the Roofing template (Tailwind v4 via @tailwindcss/vite; placeholder)

**`sites/leadcarvan/templates/Template - Solar/`**

- `astro.config.mjs` — Astro config for the Solar SSR template (Node adapter, base /template/solar, per-request variant resolution)
- `postcss.config.mjs` — PostCSS config for the Solar template (Tailwind v4 via @tailwindcss/vite; placeholder)

**`sites/leadcarvan/templates/Template - Suppliment/`**

- `postcss.config.mjs` — PostCSS config for the Supplement template (Tailwind v4 via @tailwindcss/vite; placeholder)

**`sites/oneandonlybenji/`**

- `astro.config.mjs` — Astro config for OneAndOnlyBenji static site (default directory build format preserving hand-authored URLs)
- `check-launch.mjs` — OneAndOnlyBenji launch checker — verifies live/edge home+sitemap markers and writes a runtime check report
- `check-site.mjs` — OneAndOnlyBenji static-site checker: asserts required files (analytics.js, sitemap, robots, styles/tokens CSS) exist

**`sites/oneandonlybenji/public/`**

- `app.js` — OneAndOnlyBenji progressive-enhancement script: persisted light/dark theme toggle, reveal-on-scroll, site-wide globals

**`sites/oneandonlybenji/public/assets/`**

- `analytics.js` — OneAndOnlyBenji analytics: forwards custom conversion events to ad pixels, each call guarded so missing pixel is a no-op

**`sites/oneandonlybenji/`**

- `site-config.js` — OneAndOnlyBenji site config: sets window.ONEANDONLYBENJI_CONFIG (company, audience, CTAs, legal, SEO/canonical)

**`sites/sites/wa-aas/`**

- `postcss.config.mjs` — PostCSS config (Tailwind/autoprefixer pipeline) for the wa-aas marketing site

**`sites/sites/wa-aas/src/app/`**

- `postcss.config.mjs` — PostCSS config (Tailwind/autoprefixer pipeline) for the wa-aas Next app surface

**`sites/sites/wa-aas/src/`**

- `astro.config.mjs` — Astro config for the non-canonical wa-aas proof-of-concept (production runtime is the Next app, not this)

**`sites/sites/wa-aas/templates/Project - Integrated Factoring/`**

- `astro.config.mjs` — Astro config for Integrated Factoring template, static site at base /templates/integrated-factoring

**`sites/sites/wa-aas/templates/Project - Integrated Factoring/scripts/`**

- `check-compliance-packet.mjs` — Integrated Factoring checker: asserts compliance-packet + page sources contain required disclosure/consent language
- `check-integrated-factoring-static.mjs` — Integrated Factoring checker: validates built dist HTML/sitemap/robots for branded titles and canonicals
- `prerender-routes.mjs` — Integrated Factoring build step: prerenders route HTML with per-route titles/descriptions into dist
- `prove-local-crm-automation.mjs` — Integrated Factoring proof script: simulates lead-form submit and records CRM/email/SMS/calendar automation artifacts

**`sites/sites/wa-aas/templates/Template - Cabinet Maker/`**

- `astro.config.mjs` — Astro config for Cabinet Maker template, static site at base /templates/cabinet-maker

**`sites/sites/wa-aas/templates/Template - Digital Product/`**

- `astro.config.mjs` — Astro config for Digital Product template, static site at base /templates/digital-product

**`sites/sites/wa-aas/templates/Template - Electrician/`**

- `astro.config.mjs` — Astro config for Electrician template, static site at base /templates/electrician

**`sites/sites/wa-aas/templates/Template - HVAC/`**

- `astro.config.mjs` — Astro config for HVAC template, static site at base /templates/hvac

**`sites/wa-aas/`**

- `postcss.config.mjs` — PostCSS config (Tailwind/autoprefixer pipeline) for the wa-aas marketing site

**`sites/wa-aas/src/app/`**

- `postcss.config.mjs` — PostCSS config (Tailwind/autoprefixer pipeline) for the wa-aas Next app surface

**`sites/wa-aas/src/`**

- `astro.config.mjs` — Astro config for the non-canonical wa-aas proof-of-concept (production runtime is the Next app in src/app)

**`sites/wa-aas/src/public/assets/`**

- `analytics.js` — wa-aas marketing-site analytics: pushes conversion events to dataLayer, mirrors to GA4/Meta/TikTok/Reddit/Bing-UET/LinkedIn

**`sites/wa-aas/templates/Project - Integrated Factoring/`**

- `astro.config.mjs` — Astro config for Integrated Factoring template, static site at base /templates/integrated-factoring

**`sites/wa-aas/templates/Project - Integrated Factoring/scripts/`**

- `check-compliance-packet.mjs` — Integrated Factoring checker: asserts compliance-packet + page sources contain required disclosure/consent language
- `check-integrated-factoring-static.mjs` — Integrated Factoring checker: validates built dist HTML/sitemap/robots for branded titles and canonicals
- `prerender-routes.mjs` — Integrated Factoring build step: prerenders route HTML with per-route titles/descriptions into dist
- `prove-local-crm-automation.mjs` — Integrated Factoring proof script: simulates lead-form submit and records CRM/email/SMS/calendar automation artifacts

**`sites/wa-aas/templates/Template - Cabinet Maker/`**

- `astro.config.mjs` — Astro config for Cabinet Maker template, static site at base /templates/cabinet-maker

**`sites/wa-aas/templates/Template - Digital Product/`**

- `astro.config.mjs` — Astro config for Digital Product template, static site at base /templates/digital-product

**`sites/wa-aas/templates/Template - Electrician/`**

- `astro.config.mjs` — Astro config for Electrician template, static site at base /templates/electrician

**`sites/wa-aas/templates/Template - HVAC/`**

- `astro.config.mjs` — Astro config for HVAC template, static site at base /templates/hvac

**`sites/wa-aas/templates/Template - Landscaping/`**

- `astro.config.mjs` — Astro config for Landscaping template, static site at base /templates/landscaping

**`sites/wa-aas/templates/Template - M&A/`**

- `astro.config.mjs` — Astro config for M&A advisory template, static site at base /templates/ma-advisory

**`sites/wa-aas/templates/Template - Plumbing/`**

- `astro.config.mjs` — Astro config for Plumbing template, static site at base /templates/plumbing

**`sites/wa-aas/templates/Template - Real Estate/`**

- `astro.config.mjs` — Astro config for Real Estate template, static site at base /templates/real-estate

**`sites/wa-aas/templates/Template - Roofing/`**

- `astro.config.mjs` — Astro config for Roofing template, static site at base /templates/roofing

**`sites/wa-aas/templates/Template - Solar/`**

- `astro.config.mjs` — Astro config for Solar template, static site at base /templates/solar

**`sites/wa-aas/templates/Template - Suppliment/`**

- `astro.config.mjs` — Astro config for Supplement template, static site at base /templates/supplement

**`sites/yourhvacinfo/`**

- `astro.config.mjs` — Astro config for Your HVAC Info static site (directory build format preserving trailing-slash URLs)

**`sites/yourhvacinfo/public/assets/`**

- `analytics.js` — Your HVAC Info analytics stub: records data-event clicks to a buffer/console so conversion paths are observable

**`sites/yourhvacinfo/`**

- `site-config.mjs` — Your HVAC Info site configuration: config-driven static engine, vendored tokens, lean homeowner page tree

**`sites/yourhvacinfo/src/lib/`**

- `site.mjs` — Your HVAC Info site lib helper: derives baseUrl/brand/publisher values from siteConfig

**`sites/yoursolarinfo/`**

- `astro.config.mjs` — Astro config for Your Solar Info static site (directory build format preserving hand-authored trailing-slash URLs)
- `avatarConfig.mjs` — Your Solar Info avatar config: defines audience persona/avatar settings used by the site
- `check-browser-render.mjs` — Your Solar Info Playwright render check: screenshots viewports, asserts real asset slots/no-overflow/tap-targets, writes report
- `check-static-site.mjs` — Your Solar Info static-site checker: walks built index.html files, validates routes/SEO, collects errors/warnings
- `check-website-finish.mjs` — Your Solar Info finish checker: validates index/CSS/tokens against finish + asset-slot checklists and siteConfig

**`sites/yoursolarinfo/public/assets/`**

- `analytics.js` — Your Solar Info analytics: tracks known conversion events (homeowner_quote_click, debt_review_click, partner_application_*)

**`sites/yoursolarinfo/scripts/`**

- `check-compliance-packet.mjs` — Your Solar Info checker: asserts the compliance packet contains required disclosure language
- `check-paid-campaign-brief.mjs` — Your Solar Info checker: validates the creative-app paid-campaign brief/production-packet/QA-runbook strategy docs
- `create-video-assets.mjs` — Your Solar Info asset generator: renders token-driven video assets via Playwright/chromium from CSS palette tokens
- `prove-local-crm-automation.mjs` — Your Solar Info proof script: simulates lead-form submit and records CRM/email/SMS/calendar automation artifacts

**`sites/yoursolarinfo/`**

- `site-config.mjs` — Your Solar Info site configuration: state slugs, page tree, and config-driven static engine settings

**`sites/yoursolarinfo/src/lib/`**

- `site.mjs` — Your Solar Info site lib helper: derives baseUrl/updated/publisher values from siteConfig
