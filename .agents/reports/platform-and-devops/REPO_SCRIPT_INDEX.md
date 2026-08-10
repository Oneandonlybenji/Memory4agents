# Repo Script Index

Generated: 2026-08-03T13:05:52.765Z

Scope: package.json scripts plus standalone script-like files with known script extensions under `scripts`, `script`, `tools`, `tool`, and `bin` directories. Shebangs are recorded when present. Dependency and generated-output directories are excluded.

Regenerate with:

```bash
node services/App-Shell/scripts/tools/repo-script-index.mjs --md
node services/App-Shell/scripts/tools/repo-script-index.mjs --check
```

## Summary

| Metric | Count |
| --- | ---: |
| packageJsonCount | 259 |
| packagesWithScripts | 248 |
| packageScriptCount | 2166 |
| scriptFileCount | 1552 |
| referencedScriptFileCount | 218 |
| parseErrorCount | 0 |

## Package Script Run Classes

| Class | Count |
| --- | ---: |
| destructive | 276 |
| heavy | 364 |
| networked | 46 |
| probe | 486 |
| service | 430 |
| unknown | 564 |

## Package Script Purposes

| Purpose | Count |
| --- | ---: |
| development | 1002 |
| feature | 227 |
| maintenance | 937 |

## Package Script Runner Types

| Runner | Count |
| --- | ---: |
| bun | 1476 |
| framework | 506 |
| mixed:bun+framework | 3 |
| mixed:bun+framework+node | 1 |
| mixed:bun+native | 4 |
| mixed:bun+native+node | 1 |
| mixed:bun+node | 1 |
| mixed:framework+native | 2 |
| mixed:framework+node | 1 |
| native | 98 |
| node | 73 |

## Package Script Groups

| Group | Count |
| --- | ---: |
| apps | 368 |
| design_system | 33 |
| launch | 450 |
| libraries | 15 |
| root | 345 |
| server-launcher | 373 |
| services | 258 |
| sites | 146 |
| tool | 178 |

## Package Scripts

### apps (368)

| Package | Script | Purpose | Runner | Class | Reason | Command |
| --- | --- | --- | --- | --- | --- | --- |
| `apps/app-shell-app/content/audiences/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/campaigns/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/chat/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/chat/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `apps/app-shell-app/content/creative-assets/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/decks/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/documents/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/email-templates/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/email-templates/package.json` | `email:dev` | maintenance | native | service | starts a long-running server or dev runtime | `email dev` |
| `apps/app-shell-app/content/email-templates/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint .` |
| `apps/app-shell-app/content/email-templates/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --write .` |
| `apps/app-shell-app/content/email-templates/package.json` | `render:cli` | maintenance | bun | unknown | unclassified; inspect before running | `bun run src/cli.ts` |
| `apps/app-shell-app/content/finance/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/integrations/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/integrations/package.json` | `generate:credential-matrix` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/generate-credential-matrix.mjs` |
| `apps/app-shell-app/content/landers/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/lead-magnets/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/notifications/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/offers/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/outbound/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/paid-traffic/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/posts/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/projects/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/research/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/schema-core/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/site-templates/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/site-templates/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `apps/app-shell-app/content/templates/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/tracking/package.json` | `check-platform-event-catalog` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node ./scripts/generate-platform-event-catalog.mjs --check` |
| `apps/app-shell-app/content/tracking/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/content/tracking/package.json` | `generate-platform-event-catalog` | maintenance | node | unknown | unclassified; inspect before running | `node ./scripts/generate-platform-event-catalog.mjs` |
| `apps/app-shell-app/content/workflows/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/assets/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/assets/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `apps/app-shell-app/contracts/chat/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/chat/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `apps/app-shell-app/contracts/checkout/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/checkout/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test` |
| `apps/app-shell-app/contracts/creative/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/crm/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/customer-success/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/data/airtable/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/data/analytics/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/data/mock-data/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/data/permissions/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/experience/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/finance/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/game/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/legal/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/platform/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/platform/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `apps/app-shell-app/contracts/product/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/projects/package.json` | `catalog:golden:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run scripts/generate-workflow-catalog-golden.ts --check` |
| `apps/app-shell-app/contracts/projects/package.json` | `catalog:golden:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun run scripts/generate-workflow-catalog-golden.ts` |
| `apps/app-shell-app/contracts/projects/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/projects/package.json` | `templates:golden:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run scripts/generate-workflow-templates-golden.ts --check` |
| `apps/app-shell-app/contracts/projects/package.json` | `templates:golden:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun run scripts/generate-workflow-templates-golden.ts` |
| `apps/app-shell-app/contracts/sandbox/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/tech/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/workflow/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/contracts/workforce/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/mobile-app/src/app/package.json` | `android` | maintenance | framework | service | starts a long-running server or dev runtime | `node_modules/.bin/expo start --android` |
| `apps/app-shell-app/mobile-app/src/app/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `node_modules/.bin/expo export --platform all --output-dir dist` |
| `apps/app-shell-app/mobile-app/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node_modules/.bin/tsc --noEmit` |
| `apps/app-shell-app/mobile-app/src/app/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `node_modules/.bin/expo start` |
| `apps/app-shell-app/mobile-app/src/app/package.json` | `ios` | maintenance | framework | service | starts a long-running server or dev runtime | `node_modules/.bin/expo start --ios` |
| `apps/app-shell-app/mobile-app/src/app/package.json` | `web` | maintenance | framework | service | starts a long-running server or dev runtime | `node_modules/.bin/expo start --web` |
| `apps/app-shell-app/model-inventory/package.json` | `audit:all` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-all.ts` |
| `apps/app-shell-app/model-inventory/package.json` | `audit:data-sources` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-app-data-inventory.ts -- --all-apps` |
| `apps/app-shell-app/model-inventory/package.json` | `audit:design-tokens` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-design-tokenization.ts` |
| `apps/app-shell-app/model-inventory/package.json` | `audit:design-tokens:experience` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-design-tokenization-by-experience.ts` |
| `apps/app-shell-app/model-inventory/package.json` | `audit:entities` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-cross-app-entities.ts -- --all-apps` |
| `apps/app-shell-app/model-inventory/package.json` | `audit:imports` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-js-imports.ts` |
| `apps/app-shell-app/model-inventory/package.json` | `audit:priorities` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-app-improvement-priorities.ts` |
| `apps/app-shell-app/model-inventory/package.json` | `audit:route-data` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-route-data-coverage.ts -- --all-apps` |
| `apps/app-shell-app/model-inventory/package.json` | `audit:ui-components` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/audit-ui-components.ts -- --all-apps` |
| `apps/app-shell-app/model-inventory/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/model-inventory/package.json` | `contract:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/contract-generator/generate.ts -- --all-apps --check --fail-on-stale` |
| `apps/app-shell-app/model-inventory/package.json` | `contract:gate` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/contract-generator/gate-check.ts` |
| `apps/app-shell-app/model-inventory/package.json` | `contract:generate` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/contract-generator/generate.ts -- --all-apps` |
| `apps/app-shell-app/model-inventory/package.json` | `generator-inventory:emit` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/generator-inventory/emit.ts --` |
| `apps/app-shell-app/model-inventory/package.json` | `inventory:mocks` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/inventory-potential-mocks.ts -- --all-apps` |
| `apps/app-shell-app/model-inventory/package.json` | `inventory:models` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/model-extractor/index.ts -- --all-apps` |
| `apps/app-shell-app/model-inventory/package.json` | `prune:report` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/contract-generator/prune-report.ts` |
| `apps/app-shell-app/model-inventory/package.json` | `surface:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../../.. ./apps/app-shell-app/model-inventory/src/check-surface-classification.ts` |
| `apps/app-shell-app/model-inventory/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src/*.test.mjs src/generator-inventory/*.test.ts` |
| `apps/app-shell-app/platform/app-shell-sdk/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/platform/app-shell-sdk/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `apps/app-shell-app/platform/app-shell/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/platform/checkout-core/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/platform/checkout-core/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test` |
| `apps/app-shell-app/platform/contracts/package.json` | `build` | development | node | heavy | build, e2e, or full QA command | `node scripts/build-cjs.cjs` |
| `apps/app-shell-app/platform/contracts/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/platform/contracts/package.json` | `test` | development | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node scripts/build-cjs.cjs --check && node scripts/smoke-test.cjs` |
| `apps/app-shell-app/platform/control-plane-services/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/platform/control-plane-services/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `apps/app-shell-app/platform/department-chat/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/platform/experience-sdk/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/platform/hotkeys/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/platform/hotkeys/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `apps/app-shell-app/platform/public-ui/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/platform/public-ui/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `apps/app-shell-app/platform/realtime/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/platform/static-server/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/platform/static-server/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint .` |
| `apps/app-shell-app/platform/static-server/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --write .` |
| `apps/app-shell-app/platform/static-server/package.json` | `serve` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run src/server.ts` |
| `apps/app-shell-app/platform/ui/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/platform/ui/package.json` | `test` | development | bun | heavy | build, e2e, or full QA command | `bun test package-contract.test.ts` |
| `apps/app-shell-app/platform/workspace-ui/package.json` | `build:types` | development | framework | heavy | build, e2e, or full QA command | `tsc -p tsconfig.json --declaration --emitDeclarationOnly --noEmit false --rootDir src --outDir dist` |
| `apps/app-shell-app/platform/workspace-ui/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/src/app/components/controller/docs/standalone/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `next build --webpack` |
| `apps/app-shell-app/src/app/components/controller/docs/standalone/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/app-shell-app/src/app/components/controller/docs/standalone/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `next dev --webpack` |
| `apps/app-shell-app/src/app/components/controller/docs/standalone/package.json` | `start` | development | framework | service | starts a long-running server or dev runtime | `next start` |
| `apps/app-shell-app/src/app/package.json` | `build` | development | node | heavy | build, e2e, or full QA command | `node ../../scripts/run-next.mjs build` |
| `apps/app-shell-app/src/app/package.json` | `build:ci` | development | node | heavy | build, e2e, or full QA command | `node ../../scripts/run-next.mjs build:ci` |
| `apps/app-shell-app/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit --incremental false` |
| `apps/app-shell-app/src/app/package.json` | `check:public-auth-live` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node ../../platform-ops/scripts/quality/check-public-auth-live.mjs` |
| `apps/app-shell-app/src/app/package.json` | `clean:next-locks` | maintenance | node | unknown | unclassified; inspect before running | `node ../../scripts/clear-stale-next-locks.mjs` |
| `apps/app-shell-app/src/app/package.json` | `db:generate` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit generate` |
| `apps/app-shell-app/src/app/package.json` | `db:migrate` | feature | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `drizzle-kit migrate` |
| `apps/app-shell-app/src/app/package.json` | `db:push` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit push` |
| `apps/app-shell-app/src/app/package.json` | `db:studio` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit studio` |
| `apps/app-shell-app/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-workspace-dev.mjs shell` |
| `apps/app-shell-app/src/app/package.json` | `dev:raw` | development | node | service | starts a long-running server or dev runtime | `node ./dev.mjs` |
| `apps/app-shell-app/src/app/package.json` | `docker:dev` | maintenance | native | service | starts a long-running server or dev runtime | `docker compose -f ../../../../compose.yaml --profile platform --profile backend --profile shell up --build app-shell` |
| `apps/app-shell-app/src/app/package.json` | `docker:down` | maintenance | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `docker compose -f ../../../../compose.yaml down` |
| `apps/app-shell-app/src/app/package.json` | `env:dev` | maintenance | node | service | starts a long-running server or dev runtime | `node ../../../../scripts/dev/ports.mjs shell-env dev` |
| `apps/app-shell-app/src/app/package.json` | `env:prod` | maintenance | node | unknown | unclassified; inspect before running | `node ../../../../scripts/dev/ports.mjs shell-env prod` |
| `apps/app-shell-app/src/app/package.json` | `healthcheck` | maintenance | bun | unknown | unclassified; inspect before running | `bun ../../scripts/healthcheck.mjs` |
| `apps/app-shell-app/src/app/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint --vcs-enabled=true --vcs-use-ignore-file=true --vcs-root=../../../.. .` |
| `apps/app-shell-app/src/app/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --vcs-enabled=true --vcs-use-ignore-file=true --vcs-root=../../../.. --write .` |
| `apps/app-shell-app/src/app/package.json` | `start` | development | node | service | starts a long-running server or dev runtime | `node ../../scripts/run-next.mjs start` |
| `apps/app-shell-app/src/app/package.json` | `start:ci` | development | node | service | starts a long-running server or dev runtime | `node ../../scripts/run-next.mjs start:ci` |
| `apps/app-shell-app/src/app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test` |
| `apps/chat-app/src/app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat build` |
| `apps/chat-app/src/app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat build:ci` |
| `apps/chat-app/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/chat-app/src/app/package.json` | `db:generate` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit generate` |
| `apps/chat-app/src/app/package.json` | `db:migrate` | feature | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `drizzle-kit migrate` |
| `apps/chat-app/src/app/package.json` | `db:push` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit push` |
| `apps/chat-app/src/app/package.json` | `db:studio` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit studio` |
| `apps/chat-app/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-workspace-dev.mjs chat` |
| `apps/chat-app/src/app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat dev` |
| `apps/chat-app/src/app/package.json` | `import:airtable-chat` | maintenance | node | destructive | deploys, provisions, applies migrations, imports, or mutates data | `node ../../scripts/import-airtable-chat-data.mjs` |
| `apps/chat-app/src/app/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint .` |
| `apps/chat-app/src/app/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --write .` |
| `apps/chat-app/src/app/package.json` | `schema:postgres` | maintenance | node | unknown | unclassified; inspect before running | `node ../../scripts/generate-postgres-schema-pack.mjs` |
| `apps/chat-app/src/app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat start` |
| `apps/chat-app/src/app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs chat start:ci` |
| `apps/chat-app/src/app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test .` |
| `apps/creative-app/src/app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs creative build` |
| `apps/creative-app/src/app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs creative build:ci` |
| `apps/creative-app/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/creative-app/src/app/package.json` | `db:generate` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit generate` |
| `apps/creative-app/src/app/package.json` | `db:migrate` | feature | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `drizzle-kit migrate` |
| `apps/creative-app/src/app/package.json` | `db:push` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit push` |
| `apps/creative-app/src/app/package.json` | `db:studio` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit studio` |
| `apps/creative-app/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-workspace-dev.mjs creative` |
| `apps/creative-app/src/app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs creative dev` |
| `apps/creative-app/src/app/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint .` |
| `apps/creative-app/src/app/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --write .` |
| `apps/creative-app/src/app/package.json` | `schema:postgres` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/generate-postgres-schema-pack.mjs` |
| `apps/creative-app/src/app/package.json` | `seed:postgres` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../../scripts/seed-postgres.ts` |
| `apps/creative-app/src/app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs creative start` |
| `apps/creative-app/src/app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs creative start:ci` |
| `apps/creative-app/src/app/package.json` | `sync:builder-ds-tokens` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../../scripts/sync-builder-ds-tokens.ts` |
| `apps/creative-app/src/app/package.json` | `sync:client-success-sites` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../../scripts/sync-client-success-sites.ts` |
| `apps/creative-app/src/app/package.json` | `sync:lead-caravan-content` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../../scripts/sync-lead-caravan-content-defaults.ts` |
| `apps/creative-app/src/app/package.json` | `sync:starter-templates` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../../scripts/sync-starter-templates-to-builder.ts` |
| `apps/creative-app/src/app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test .` |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `next build --webpack` |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `next dev --webpack` |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/package.json` | `start` | development | framework | service | starts a long-running server or dev runtime | `next start` |
| `apps/crm-app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../scripts/dev/run-next-subapp.mjs crm build` |
| `apps/crm-app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../scripts/dev/run-next-subapp.mjs crm build:ci` |
| `apps/crm-app/package.json` | `check-types` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd src/app check-types` |
| `apps/crm-app/package.json` | `conversation-tree:import` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ./scripts/import-conversation-tree-sheet.mjs` |
| `apps/crm-app/package.json` | `crm:class-audit` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ./scripts/check-crm-classes.mjs` |
| `apps/crm-app/package.json` | `crm:tooltip-audit` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ./scripts/check-crm-tooltips.mjs` |
| `apps/crm-app/package.json` | `crm:tooltip-refactor` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ./scripts/refactor-crm-tooltips.mjs` |
| `apps/crm-app/package.json` | `db:generate` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit generate` |
| `apps/crm-app/package.json` | `db:migrate` | feature | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `drizzle-kit migrate` |
| `apps/crm-app/package.json` | `db:push` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit push` |
| `apps/crm-app/package.json` | `db:studio` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit studio` |
| `apps/crm-app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../scripts/dev/run-workspace-dev.mjs crm` |
| `apps/crm-app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../scripts/dev/run-next-subapp.mjs crm dev` |
| `apps/crm-app/package.json` | `lint` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd src/app lint` |
| `apps/crm-app/package.json` | `lint:fix` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd src/app lint:fix` |
| `apps/crm-app/package.json` | `quality:dependencies` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd src/app quality:dependencies` |
| `apps/crm-app/package.json` | `quality:production` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd src/app quality:production` |
| `apps/crm-app/package.json` | `schema:postgres` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ./scripts/generate-postgres-schema-pack.mjs` |
| `apps/crm-app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../scripts/dev/run-next-subapp.mjs crm start` |
| `apps/crm-app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../scripts/dev/run-next-subapp.mjs crm start:ci` |
| `apps/crm-app/package.json` | `surface:inventory` | maintenance | bun | unknown | unclassified; inspect before running | `bun ./scripts/check-crm-surface-inventory.mjs` |
| `apps/crm-app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd src/app test` |
| `apps/crm-app/package.json` | `test:production` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd src/app test:production` |
| `apps/crm-app/package.json` | `test:readiness` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd src/app test:readiness` |
| `apps/crm-app/src/app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs crm build` |
| `apps/crm-app/src/app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs crm build:ci` |
| `apps/crm-app/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/crm-app/src/app/package.json` | `conversation-tree:import` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../../scripts/import-conversation-tree-sheet.mjs` |
| `apps/crm-app/src/app/package.json` | `crm:class-audit` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/check-crm-classes.mjs` |
| `apps/crm-app/src/app/package.json` | `crm:tooltip-audit` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/check-crm-tooltips.mjs` |
| `apps/crm-app/src/app/package.json` | `crm:tooltip-refactor` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/refactor-crm-tooltips.mjs` |
| `apps/crm-app/src/app/package.json` | `db:generate` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit generate` |
| `apps/crm-app/src/app/package.json` | `db:migrate` | feature | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `drizzle-kit migrate` |
| `apps/crm-app/src/app/package.json` | `db:push` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit push` |
| `apps/crm-app/src/app/package.json` | `db:studio` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit studio` |
| `apps/crm-app/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-workspace-dev.mjs crm` |
| `apps/crm-app/src/app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs crm dev` |
| `apps/crm-app/src/app/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint .` |
| `apps/crm-app/src/app/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --write .` |
| `apps/crm-app/src/app/package.json` | `quality:dependencies` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun ../../scripts/check-crm-dependency-contract.mjs && bun test ../../scripts/check-crm-dependency-contract.test.mjs` |
| `apps/crm-app/src/app/package.json` | `quality:production` | maintenance | bun | heavy | build, e2e, or full QA command | `bun run test:production && bun run build:ci` |
| `apps/crm-app/src/app/package.json` | `schema:postgres` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/generate-postgres-schema-pack.mjs` |
| `apps/crm-app/src/app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs crm start` |
| `apps/crm-app/src/app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs crm start:ci` |
| `apps/crm-app/src/app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run test:production` |
| `apps/crm-app/src/app/package.json` | `test:production` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run quality:dependencies && bun run lint && bun run check-types && bun run test:readiness` |
| `apps/crm-app/src/app/package.json` | `test:readiness` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test crm-schema-pack-rls.test.ts crm-alpha-readiness.test.ts crm-production-scope.test.ts crm-deferred-surface-governance.test.ts crm...` |
| `apps/customer-success-app/src/app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs success build` |
| `apps/customer-success-app/src/app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs success build:ci` |
| `apps/customer-success-app/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/customer-success-app/src/app/package.json` | `db:generate` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit generate` |
| `apps/customer-success-app/src/app/package.json` | `db:migrate` | feature | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `drizzle-kit migrate` |
| `apps/customer-success-app/src/app/package.json` | `db:push` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit push` |
| `apps/customer-success-app/src/app/package.json` | `db:studio` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit studio` |
| `apps/customer-success-app/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-workspace-dev.mjs success` |
| `apps/customer-success-app/src/app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs success dev` |
| `apps/customer-success-app/src/app/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint .` |
| `apps/customer-success-app/src/app/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --write .` |
| `apps/customer-success-app/src/app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs success start` |
| `apps/customer-success-app/src/app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs success start:ci` |
| `apps/customer-success-app/src/app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test .` |
| `apps/desktop/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun run clean && bun run build:main && bun run build:renderer` |
| `apps/desktop/package.json` | `build:main` | development | framework | heavy | build, e2e, or full QA command | `tsc -p tsconfig.node.json` |
| `apps/desktop/package.json` | `build:renderer` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `apps/desktop/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc -p tsconfig.json --noEmit && tsc -p tsconfig.node.json --noEmit` |
| `apps/desktop/package.json` | `clean` | maintenance | native | heavy | build, e2e, or full QA command | `rimraf dist coverage playwright-report test-results release` |
| `apps/desktop/package.json` | `db:generate` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit generate` |
| `apps/desktop/package.json` | `db:migrate` | feature | node | destructive | deploys, provisions, applies migrations, imports, or mutates data | `tsx src/database/migrate.ts` |
| `apps/desktop/package.json` | `dev` | development | native | service | starts a long-running server or dev runtime | `concurrently -k "bun run dev:renderer" "bun run dev:electron"` |
| `apps/desktop/package.json` | `dev:electron` | development | native | service | starts a long-running server or dev runtime | `wait-on tcp:5190 && cross-env VITE_DEV_SERVER_URL=http://127.0.0.1:5190 electron .` |
| `apps/desktop/package.json` | `dev:renderer` | development | framework | service | starts a long-running server or dev runtime | `vite --host 127.0.0.1 --port 5190` |
| `apps/desktop/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc -p tsconfig.json --noEmit` |
| `apps/desktop/package.json` | `package:win` | maintenance | mixed:bun+framework | heavy | build, e2e, or full QA command | `bun run build && electron-builder --win nsis --x64` |
| `apps/desktop/package.json` | `seed` | maintenance | node | destructive | deploys, provisions, applies migrations, imports, or mutates data | `tsx src/database/seed.ts` |
| `apps/desktop/package.json` | `start` | development | native | service | starts a long-running server or dev runtime | `electron .` |
| `apps/desktop/package.json` | `test` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `vitest run` |
| `apps/desktop/package.json` | `test:e2e` | development | framework | heavy | build, e2e, or full QA command | `playwright test` |
| `apps/desktop/package.json` | `test:watch` | development | framework | service | starts a long-running server or dev runtime | `vitest` |
| `apps/finance-app/src/app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs finance build` |
| `apps/finance-app/src/app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs finance build:ci` |
| `apps/finance-app/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/finance-app/src/app/package.json` | `db:generate` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit generate` |
| `apps/finance-app/src/app/package.json` | `db:migrate` | feature | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `drizzle-kit migrate` |
| `apps/finance-app/src/app/package.json` | `db:push` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit push` |
| `apps/finance-app/src/app/package.json` | `db:studio` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit studio` |
| `apps/finance-app/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-workspace-dev.mjs finance` |
| `apps/finance-app/src/app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs finance dev` |
| `apps/finance-app/src/app/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint .` |
| `apps/finance-app/src/app/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --write .` |
| `apps/finance-app/src/app/package.json` | `schema:airtable-raw:apply` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../../scripts/apply-airtable-raw-schema-pack.mjs` |
| `apps/finance-app/src/app/package.json` | `schema:airtable-raw:postgres` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/generate-airtable-raw-postgres-pack.mjs` |
| `apps/finance-app/src/app/package.json` | `schema:postgres` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/generate-postgres-schema-pack.mjs` |
| `apps/finance-app/src/app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs finance start` |
| `apps/finance-app/src/app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs finance start:ci` |
| `apps/finance-app/src/app/package.json` | `sync:airtable` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../../scripts/sync-airtable-to-finance.mjs` |
| `apps/finance-app/src/app/package.json` | `sync:airtable:dry` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../../scripts/sync-airtable-to-finance.mjs --dry-run` |
| `apps/finance-app/src/app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test .` |
| `apps/front-end/src/app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end build` |
| `apps/front-end/src/app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end build:ci` |
| `apps/front-end/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/front-end/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-workspace-dev.mjs front-end` |
| `apps/front-end/src/app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end dev` |
| `apps/front-end/src/app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end start` |
| `apps/front-end/src/app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end start:ci` |
| `apps/game-app/src/app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs game build` |
| `apps/game-app/src/app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs game build:ci` |
| `apps/game-app/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/game-app/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-workspace-dev.mjs game` |
| `apps/game-app/src/app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs game dev` |
| `apps/game-app/src/app/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint .` |
| `apps/game-app/src/app/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --write .` |
| `apps/game-app/src/app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs game start` |
| `apps/game-app/src/app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs game start:ci` |
| `apps/game-app/src/app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test .` |
| `apps/legal-app/src/app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs legal build` |
| `apps/legal-app/src/app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs legal build:ci` |
| `apps/legal-app/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/legal-app/src/app/package.json` | `db:generate` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit generate` |
| `apps/legal-app/src/app/package.json` | `db:migrate` | feature | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `drizzle-kit migrate` |
| `apps/legal-app/src/app/package.json` | `db:push` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit push` |
| `apps/legal-app/src/app/package.json` | `db:studio` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit studio` |
| `apps/legal-app/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-workspace-dev.mjs legal` |
| `apps/legal-app/src/app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs legal dev` |
| `apps/legal-app/src/app/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint .` |
| `apps/legal-app/src/app/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --write .` |
| `apps/legal-app/src/app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs legal start` |
| `apps/legal-app/src/app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs legal start:ci` |
| `apps/legal-app/src/app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test .` |
| `apps/product-app/src/app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs product build` |
| `apps/product-app/src/app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs product build:ci` |
| `apps/product-app/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/product-app/src/app/package.json` | `db:generate` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit generate` |
| `apps/product-app/src/app/package.json` | `db:migrate` | feature | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `drizzle-kit migrate` |
| `apps/product-app/src/app/package.json` | `db:push` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit push` |
| `apps/product-app/src/app/package.json` | `db:studio` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit studio` |
| `apps/product-app/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-workspace-dev.mjs product` |
| `apps/product-app/src/app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs product dev` |
| `apps/product-app/src/app/package.json` | `diagnostics` | maintenance | bun | unknown | unclassified; inspect before running | `bun ../../scripts/run-product-diagnostics.mjs` |
| `apps/product-app/src/app/package.json` | `diagnostics:print-cron` | maintenance | bun | unknown | unclassified; inspect before running | `bun ../../scripts/run-product-diagnostics.mjs --print-cron` |
| `apps/product-app/src/app/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint .` |
| `apps/product-app/src/app/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --write .` |
| `apps/product-app/src/app/package.json` | `seed:seasonal-offers` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../../scripts/seed-seasonal-offers.ts` |
| `apps/product-app/src/app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs product start` |
| `apps/product-app/src/app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs product start:ci` |
| `apps/product-app/src/app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test .` |
| `apps/project-management-app/src/app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs projects build` |
| `apps/project-management-app/src/app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs projects build:ci` |
| `apps/project-management-app/src/app/package.json` | `build:overview-index` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/build-project-overview-index.mjs` |
| `apps/project-management-app/src/app/package.json` | `build:scrolls-manifest` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/build-scrolls-manifest.mjs` |
| `apps/project-management-app/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/project-management-app/src/app/package.json` | `db:generate` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit generate` |
| `apps/project-management-app/src/app/package.json` | `db:migrate` | feature | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `drizzle-kit migrate` |
| `apps/project-management-app/src/app/package.json` | `db:push` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/guarded-drizzle-push.mjs` |
| `apps/project-management-app/src/app/package.json` | `db:studio` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit studio` |
| `apps/project-management-app/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-workspace-dev.mjs projects` |
| `apps/project-management-app/src/app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs projects dev` |
| `apps/project-management-app/src/app/package.json` | `ingest:scrolls-postgres` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/ingest-scrolls-postgres.mjs` |
| `apps/project-management-app/src/app/package.json` | `lint` | development | mixed:framework+native | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `cd .. && biome lint --files-ignore-unknown=true app/*.ts app/*.tsx app/data app/hooks app/lib app/logic app/memory app/models app/observa...` |
| `apps/project-management-app/src/app/package.json` | `lint:fix` | development | mixed:framework+native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `cd .. && biome lint --write --files-ignore-unknown=true app/*.ts app/*.tsx app/data app/hooks app/lib app/logic app/memory app/models app...` |
| `apps/project-management-app/src/app/package.json` | `schema:postgres` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/generate-postgres-schema-pack.mjs` |
| `apps/project-management-app/src/app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs projects start` |
| `apps/project-management-app/src/app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs projects start:ci` |
| `apps/project-management-app/src/app/package.json` | `support:integration-events` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/support-integration-events.mjs` |
| `apps/project-management-app/src/app/package.json` | `sync:airtable` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../../scripts/sync-airtable-to-projects.mjs` |
| `apps/project-management-app/src/app/package.json` | `sync:airtable:dry` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../../scripts/sync-airtable-to-projects.mjs --dry-run` |
| `apps/project-management-app/src/app/package.json` | `sync:airtable:mirror` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../../../../services/App-Shell/model-management/scripts/airtable-sync-agent.mjs --all-tables` |
| `apps/project-management-app/src/app/package.json` | `sync:airtable:mirror:dry` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../../../../services/App-Shell/model-management/scripts/airtable-sync-agent.mjs --all-tables --dry-run` |
| `apps/project-management-app/src/app/package.json` | `sync:scrolls` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../../../../scripts/quality/scrolls-sync.mjs` |
| `apps/project-management-app/src/app/package.json` | `test` | development | mixed:bun+native | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run test:app; APP=$?; bun run test:features; FEATURES=$?; [ $APP -eq 0 ] && [ $FEATURES -eq 0 ]` |
| `apps/project-management-app/src/app/package.json` | `test:app` | development | mixed:bun+native | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `cd .. && bun test --path-ignore-patterns '**/node_modules/**' --path-ignore-patterns '**/_next-build-node_modules-*' --path-ignore-patter...` |
| `apps/project-management-app/src/app/package.json` | `test:features` | development | mixed:bun+native | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `cd .. && bun test --path-ignore-patterns '**/node_modules/**' --path-ignore-patterns '**/_next-build-node_modules-*' --path-ignore-patter...` |
| `apps/tech-app/local-codebase-assistant/package.json` | `ask` | maintenance | bun | unknown | unclassified; inspect before running | `bun src/cli.ts ask` |
| `apps/tech-app/local-codebase-assistant/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/tech-app/local-codebase-assistant/package.json` | `index` | maintenance | bun | unknown | unclassified; inspect before running | `bun src/cli.ts index` |
| `apps/tech-app/local-codebase-assistant/package.json` | `search` | maintenance | bun | unknown | unclassified; inspect before running | `bun src/cli.ts search` |
| `apps/tech-app/src/app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs tech build` |
| `apps/tech-app/src/app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs tech build:ci` |
| `apps/tech-app/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `apps/tech-app/src/app/package.json` | `check:style-contract` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run ../../scripts/check-style-contract.mjs` |
| `apps/tech-app/src/app/package.json` | `db:generate` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit generate` |
| `apps/tech-app/src/app/package.json` | `db:migrate` | feature | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `drizzle-kit migrate` |
| `apps/tech-app/src/app/package.json` | `db:push` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit push` |
| `apps/tech-app/src/app/package.json` | `db:studio` | feature | native | unknown | unclassified; inspect before running | `drizzle-kit studio` |
| `apps/tech-app/src/app/package.json` | `desktop:build` | maintenance | mixed:bun+framework | heavy | build, e2e, or full QA command | `bun run build && bun --no-install ../../../../scripts/desktop/prepare-next-standalone.mjs . && electron-builder --config desktop/electron...` |
| `apps/tech-app/src/app/package.json` | `desktop:dev` | maintenance | bun | service | starts a long-running server or dev runtime | `bun --no-install ../../../../scripts/desktop/run-next-electron-dev.mjs apps/tech-app tech 4123 /tech desktop/main.cjs` |
| `apps/tech-app/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-workspace-dev.mjs tech` |
| `apps/tech-app/src/app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs tech dev` |
| `apps/tech-app/src/app/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint .` |
| `apps/tech-app/src/app/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --write .` |
| `apps/tech-app/src/app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs tech start` |
| `apps/tech-app/src/app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs tech start:ci` |
| `apps/tech-app/src/app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test .` |

### design_system (33)

| Package | Script | Purpose | Runner | Class | Reason | Command |
| --- | --- | --- | --- | --- | --- | --- |
| `design_system/assets/package.json` | `check:catalog` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/check-design-system-intake.mjs --assets-only` |
| `design_system/assets/package.json` | `check:fonts` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/check-font-asset-intake.mjs` |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/docs/standalone/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `next build --webpack` |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/docs/standalone/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/docs/standalone/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `next dev --webpack` |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/docs/standalone/package.json` | `start` | development | framework | service | starts a long-running server or dev runtime | `next start` |
| `design_system/base/mirrored-components/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit -p tsconfig.json` |
| `design_system/base/mirrored-components/package.json` | `check:drift` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node tooling/check-drift.mjs` |
| `design_system/base/mirrored-components/package.json` | `generate` | maintenance | node | unknown | unclassified; inspect before running | `node tooling/generate-kit.mjs` |
| `design_system/base/package.json` | `check:css-layout` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/check-token-css-layout.mjs` |
| `design_system/base/package.json` | `check:intake` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/check-design-system-intake.mjs --libraries-only` |
| `design_system/base/package.json` | `motion:sites:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/check-site-motion-tokens.mjs --check` |
| `design_system/base/package.json` | `motion:sites:sync` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../scripts/check-site-motion-tokens.mjs --write` |
| `design_system/base/package.json` | `tokens:sites:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/check-site-color-primitives.mjs --check` |
| `design_system/base/package.json` | `tokens:sites:list` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/check-site-color-primitives.mjs --list` |
| `design_system/base/package.json` | `tokens:vendor:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/sync-vendored-tokens.mjs --check` |
| `design_system/base/package.json` | `tokens:vendor:sync` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../scripts/sync-vendored-tokens.mjs --write` |
| `design_system/three-system/package.json` | `check:catalog` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/check-three-system.mjs` |
| `design_system/tokens/JSON/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc -p tsconfig.json --noEmit` |
| `design_system/tokens/JSON/package.json` | `check:contrast` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../../scripts/check-token-contrast.mjs` |
| `design_system/tokens/JSON/package.json` | `check:font-tokens` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../../scripts/check-font-token-gaps.mjs` |
| `design_system/tokens/JSON/package.json` | `check:shader-canvas` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../../scripts/check-shader-canvas-pixels.mjs` |
| `design_system/tokens/JSON/package.json` | `check:shader-optimization` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../../scripts/check-shader-tokenization.mjs && bun --no-install ../../scripts/check-shader-canvas-pixels.mjs` |
| `design_system/tokens/JSON/package.json` | `check:shader-tokenization` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../../scripts/check-shader-tokenization.mjs` |
| `design_system/tokens/JSON/package.json` | `check:size-tokens` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../../scripts/check-size-token-gaps.mjs` |
| `design_system/tokens/JSON/package.json` | `check:structure` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../../scripts/check-design-system-base.mjs` |
| `design_system/tokens/JSON/package.json` | `generate:app-component-checklists` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/generate-app-component-checklists.mjs` |
| `design_system/tokens/JSON/package.json` | `generate:app-component-duplicates` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/generate-app-component-duplicates.mjs` |
| `design_system/tokens/JSON/package.json` | `generate:app-page-checklists` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/generate-app-page-checklists.mjs` |
| `design_system/tokens/JSON/package.json` | `generate:app-tokenization-checklists` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/generate-app-tokenization-checklists.mjs` |
| `design_system/tokens/JSON/package.json` | `generate:runtime-source-audit` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/generate-runtime-source-audit.mjs` |
| `design_system/tokens/JSON/package.json` | `generate:tokens` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../../scripts/generate-design-tokens.mjs` |
| `design_system/tokens/JSON/package.json` | `tokenize:apps` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../../scripts/tokenize-app-css.mjs --write` |

### launch (450)

| Package | Script | Purpose | Runner | Class | Reason | Command |
| --- | --- | --- | --- | --- | --- | --- |
| `launch/cloudflare/workers/agents-context-api/package.json` | `deploy` | maintenance | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `wrangler deploy` |
| `launch/cloudflare/workers/agents-context-api/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `wrangler dev` |
| `launch/cloudflare/workers/agents-context-api/package.json` | `key:issue` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/issue-api-key.mjs` |
| `launch/cloudflare/workers/agents-context-api/package.json` | `sync` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/sync-agents-context.mjs` |
| `launch/cloudflare/workers/agents-context-api/package.json` | `sync:apply` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/sync-agents-context.mjs --apply` |
| `launch/cloudflare/workers/agents-context-api/package.json` | `test` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `vitest run` |
| `launch/cloudflare/workers/agents-context-api/package.json` | `test:watch` | development | framework | service | starts a long-running server or dev runtime | `vitest` |
| `launch/cloudflare/workers/agents-context-api/package.json` | `typecheck` | maintenance | framework | unknown | unclassified; inspect before running | `tsc --noEmit` |
| `launch/cloudflare/workers/edge-router/package.json` | `deploy` | maintenance | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `wrangler deploy` |
| `launch/cloudflare/workers/edge-router/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `wrangler dev` |
| `launch/cloudflare/workers/edge-router/package.json` | `sync:motion-system` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/sync-motion-system-r2.mjs` |
| `launch/cloudflare/workers/edge-router/package.json` | `test` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `vitest run` |
| `launch/cloudflare/workers/edge-router/package.json` | `test:watch` | development | framework | service | starts a long-running server or dev runtime | `vitest` |
| `launch/cloudflare/workers/edge-router/package.json` | `typecheck` | maintenance | framework | unknown | unclassified; inspect before running | `tsc --noEmit` |
| `launch/cloudflare/workers/turnstile-siteverify/package.json` | `deploy` | maintenance | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `wrangler deploy --config wrangler.jsonc` |
| `launch/cloudflare/workers/turnstile-siteverify/package.json` | `deploy:production` | maintenance | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `wrangler deploy --config wrangler.jsonc --env production` |
| `launch/cloudflare/workers/turnstile-siteverify/package.json` | `deploy:staging` | maintenance | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `wrangler deploy --config wrangler.jsonc --env staging` |
| `launch/cloudflare/workers/turnstile-siteverify/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `wrangler dev --config wrangler.jsonc` |
| `launch/cloudflare/workers/turnstile-siteverify/package.json` | `secret:set` | maintenance | framework | unknown | unclassified; inspect before running | `wrangler secret put TURNSTILE_SECRET --config wrangler.jsonc` |
| `launch/cloudflare/workers/turnstile-siteverify/package.json` | `typecheck` | maintenance | framework | unknown | unclassified; inspect before running | `tsc --noEmit` |
| `launch/package.json` | `agent:hardening` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/agent-hardening-check.cjs` |
| `launch/package.json` | `architecture:surface-drift` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../scripts/tools/shell-app-tool-drift.mjs --write` |
| `launch/package.json` | `architecture:surface-drift:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/tools/shell-app-tool-drift.mjs --check` |
| `launch/package.json` | `architecture:surface-drift:json` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../scripts/tools/shell-app-tool-drift.mjs --json` |
| `launch/package.json` | `audit:design-tokens` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../apps/app-shell-app/model-inventory audit:design-tokens` |
| `launch/package.json` | `audit:design-tokens:experience` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../apps/app-shell-app/model-inventory audit:design-tokens:experience` |
| `launch/package.json` | `backup:scheduled` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/scheduled-main-postgres-backup.mjs` |
| `launch/package.json` | `backup:scheduled:plan` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/scheduled-main-postgres-backup.mjs --plan` |
| `launch/package.json` | `backup:scheduled:verify` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/scheduled-main-postgres-backup.mjs --verify-latest` |
| `launch/package.json` | `backup:verify` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/verify-main-postgres-backup.mjs` |
| `launch/package.json` | `bill-boy` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/bill-boy/src/index.js` |
| `launch/package.json` | `bill-boy:bill` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/bill-boy/src/index.js bill` |
| `launch/package.json` | `bill-boy:preview` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/bill-boy/src/index.js preview` |
| `launch/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope all` |
| `launch/package.json` | `build:all` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope all` |
| `launch/package.json` | `build:all-apps` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:all-apps` |
| `launch/package.json` | `build:app-shell` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:app-shell` |
| `launch/package.json` | `build:backend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope backend` |
| `launch/package.json` | `build:backend:ci` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope backend` |
| `launch/package.json` | `build:cache-report` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/dev/capture-build-cache-reports.mjs` |
| `launch/package.json` | `build:chat` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:chat` |
| `launch/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope profile:production` |
| `launch/package.json` | `build:creative` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:creative` |
| `launch/package.json` | `build:crm` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:crm` |
| `launch/package.json` | `build:crm-frontend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:crm-frontend` |
| `launch/package.json` | `build:e2e:offline` | development | bun | heavy | build, e2e, or full QA command | `bun run build:frontend:ci` |
| `launch/package.json` | `build:finance` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:finance` |
| `launch/package.json` | `build:front-end` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:front-end` |
| `launch/package.json` | `build:frontend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope frontend` |
| `launch/package.json` | `build:frontend:ci` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope frontend` |
| `launch/package.json` | `build:full` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope full` |
| `launch/package.json` | `build:legal` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:legal` |
| `launch/package.json` | `build:linode` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope profile:production` |
| `launch/package.json` | `build:linode:backend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope backend` |
| `launch/package.json` | `build:linode:frontend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope frontend` |
| `launch/package.json` | `build:linode:packages` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope packages` |
| `launch/package.json` | `build:local` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope all` |
| `launch/package.json` | `build:local:backend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope backend` |
| `launch/package.json` | `build:local:frontend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope frontend` |
| `launch/package.json` | `build:local:packages` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope packages` |
| `launch/package.json` | `build:measure` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/dev/measure-build-times.mjs` |
| `launch/package.json` | `build:mobile` | development | bun | heavy | build, e2e, or full QA command | `bun run --cwd apps/app-shell-app/mobile-app/src/app build` |
| `launch/package.json` | `build:model-management` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:model-management` |
| `launch/package.json` | `build:next` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:next` |
| `launch/package.json` | `build:packages` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope packages` |
| `launch/package.json` | `build:product` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:product` |
| `launch/package.json` | `build:production` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:production` |
| `launch/package.json` | `build:projects` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:projects` |
| `launch/package.json` | `build:sandbox` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:sandbox` |
| `launch/package.json` | `build:services` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope services` |
| `launch/package.json` | `build:success` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:success` |
| `launch/package.json` | `build:tech` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:tech` |
| `launch/package.json` | `campaign:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/campaign/page-view.mjs` |
| `launch/package.json` | `changed` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/testing/test-changed.mjs` |
| `launch/package.json` | `changed:build` | maintenance | bun | heavy | build, e2e, or full QA command | `bun scripts/testing/test-changed.mjs --tasks lint,check-types,build` |
| `launch/package.json` | `check-types` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always` |
| `launch/package.json` | `check-types:backend` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --filter=chat-gateway` |
| `launch/package.json` | `check-types:chat` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=chat-app` |
| `launch/package.json` | `check-types:creative` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=creative-app` |
| `launch/package.json` | `check-types:crm` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd ../apps/crm-app check-types` |
| `launch/package.json` | `check-types:finance` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=finance-app` |
| `launch/package.json` | `check-types:legal` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=legal-app` |
| `launch/package.json` | `check-types:mobile` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/mobile-app/src/app check-types` |
| `launch/package.json` | `check-types:next` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=app-shell-app` |
| `launch/package.json` | `check-types:product` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=product-app` |
| `launch/package.json` | `check-types:projects` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=project-management` |
| `launch/package.json` | `check-types:sandbox` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=sandbox` |
| `launch/package.json` | `check-types:success` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=customer-success` |
| `launch/package.json` | `check-types:tech` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=tech` |
| `launch/package.json` | `check:catalog-paths` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/repo/cli.mjs validate` |
| `launch/package.json` | `check:handrolled-buttons` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node apps/app-shell-app/platform-ops/scripts/quality/check-handrolled-buttons.mjs` |
| `launch/package.json` | `check:handrolled-components` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node apps/app-shell-app/platform-ops/scripts/quality/check-handrolled-components.mjs` |
| `launch/package.json` | `check:projects-launch-readiness` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/quality/check-projects-launch-readiness.mjs` |
| `launch/package.json` | `check:repo-structure` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../apps/app-shell-app/platform-ops/scripts/quality/check-repo-structure.mjs` |
| `launch/package.json` | `checklist:codex` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --write --spawn-terminals` |
| `launch/package.json` | `checklist:codex:plan` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --write` |
| `launch/package.json` | `checklist:codex:usage` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-snapshot.js --write` |
| `launch/package.json` | `checklist:phases` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/checklist-portfolio.mjs --phase-plan` |
| `launch/package.json` | `checklist:portfolio` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/checklist-portfolio.mjs` |
| `launch/package.json` | `checklist:queue` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/report-queue-checklists.mjs` |
| `launch/package.json` | `checklist:queue:activate` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/report-queue-activate.mjs` |
| `launch/package.json` | `checklists:claude` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-checklist-coordinator.js --write --spawn-terminals --max-ter...` |
| `launch/package.json` | `checklists:claude:models` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile all` |
| `launch/package.json` | `checklists:claude:plan` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-checklist-coordinator.js --write --max-terminals 2` |
| `launch/package.json` | `checklists:claude:throttle:high` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile high` |
| `launch/package.json` | `checklists:claude:throttle:high:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile high --reserve` |
| `launch/package.json` | `checklists:claude:throttle:med` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile med` |
| `launch/package.json` | `checklists:claude:throttle:med:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile med --reserve` |
| `launch/package.json` | `checklists:claude:throttle:xhigh` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile xhigh` |
| `launch/package.json` | `checklists:claude:throttle:xhigh:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile xhigh --reserve` |
| `launch/package.json` | `checklists:codex` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --write --spawn-terminals` |
| `launch/package.json` | `checklists:codex:green` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js --command green` |
| `launch/package.json` | `checklists:codex:plan` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --write` |
| `launch/package.json` | `checklists:codex:red` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js --command red` |
| `launch/package.json` | `checklists:codex:ryg` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js` |
| `launch/package.json` | `checklists:codex:swarm:questions` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js` |
| `launch/package.json` | `checklists:codex:sync-prompts` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../.agents/models/codex/sync-ryg-prompts.mjs` |
| `launch/package.json` | `checklists:codex:sync-prompts:check` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../.agents/models/codex/sync-ryg-prompts.mjs --check` |
| `launch/package.json` | `checklists:codex:throttle` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-throttle.js --write --profile all` |
| `launch/package.json` | `checklists:codex:throttle:high` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-throttle.js --write --profile high` |
| `launch/package.json` | `checklists:codex:throttle:high:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-throttle.js --write --profile high --reserve` |
| `launch/package.json` | `checklists:codex:throttle:med` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-throttle.js --write --profile med` |
| `launch/package.json` | `checklists:codex:throttle:med:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-throttle.js --write --profile med --reserve` |
| `launch/package.json` | `checklists:codex:throttle:xhigh` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-throttle.js --write --profile xhigh` |
| `launch/package.json` | `checklists:codex:throttle:xhigh:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-throttle.js --write --profile xhigh --reserve` |
| `launch/package.json` | `checklists:codex:usage` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-snapshot.js --write` |
| `launch/package.json` | `checklists:codex:yellow` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js --command yellow` |
| `launch/package.json` | `checklists:daily` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js` |
| `launch/package.json` | `checklists:daily:spawn` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js --write --spawn-terminals` |
| `launch/package.json` | `checklists:daily:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js --write` |
| `launch/package.json` | `checklists:delegate` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/plan-markdown-work.js` |
| `launch/package.json` | `checklists:delegate:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/plan-markdown-work.js --write` |
| `launch/package.json` | `checklists:forecast:tasks` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/forecast-tasks.js` |
| `launch/package.json` | `checklists:forecast:work` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/forecast-work.js` |
| `launch/package.json` | `checklists:forecast:work:spawn` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/forecast-work.js --write --spawn-terminal` |
| `launch/package.json` | `checklists:groups` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/project-management/project-mangement-service/checklist-refresh/src/group-selections.js --repo-root ..` |
| `launch/package.json` | `checklists:groups:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../services/project-management/project-mangement-service/checklist-refresh/src/group-selections.js --repo-root .. --dry-run` |
| `launch/package.json` | `checklists:priority:yellow1` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/prioritize-yellow1.js` |
| `launch/package.json` | `checklists:priority:yellow2-yellow3-red` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/prioritize-yellow2-yellow3-red.js` |
| `launch/package.json` | `checklists:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/project-management/project-mangement-service/checklist-refresh/src/index.js --repo-root ..` |
| `launch/package.json` | `checklists:refresh:all` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/project-management/project-mangement-service/checklist-refresh/src/refresh-all.js` |
| `launch/package.json` | `checklists:refresh:all:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../services/project-management/project-mangement-service/checklist-refresh/src/refresh-all.js --dry-run` |
| `launch/package.json` | `checklists:refresh:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../services/project-management/project-mangement-service/checklist-refresh/src/index.js --repo-root .. --dry-run` |
| `launch/package.json` | `checklists:spark53` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/spark53-usage-throttle.js --write` |
| `launch/package.json` | `checklists:spark53:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/spark53-usage-throttle.js --write --reserve` |
| `launch/package.json` | `checklists:swarm:claims` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/swarm-claim-ledger.js list --json` |
| `launch/package.json` | `checklists:swarm:models` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/swarm-model-registry.js` |
| `launch/package.json` | `checklists:swarm:sync-postgres` | maintenance | node | destructive | deploys, provisions, applies migrations, imports, or mutates data | `node ../services/App-Shell/repo-markdown-ingestor/scripts/swarm-postgres-ledger.js sync` |
| `launch/package.json` | `checklists:swarm:test` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node ../services/App-Shell/repo-markdown-ingestor/scripts/swarm-control.test.js` |
| `launch/package.json` | `checklists:verify` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/project-management/project-mangement-service/checklist-refresh/src/verify.js --repo-root ..` |
| `launch/package.json` | `code:pipeline` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/project-management/project-mangement-service/code-pipeline/src/index.js` |
| `launch/package.json` | `code:pipeline:spend` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/project-management/project-mangement-service/code-pipeline/src/index.js spend` |
| `launch/package.json` | `code:pipeline:usage` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/project-management/project-mangement-service/code-pipeline/scripts/print-token-usage.js` |
| `launch/package.json` | `cold:backup` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backup-cold-data.mjs` |
| `launch/package.json` | `cold:down` | maintenance | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `docker compose stop cold-postgres` |
| `launch/package.json` | `cold:up` | maintenance | native | unknown | unclassified; inspect before running | `docker compose up -d cold-postgres` |
| `launch/package.json` | `company:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/company/page-view.mjs` |
| `launch/package.json` | `contact:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/contact/page-view.mjs` |
| `launch/package.json` | `crm:company-enrichment:audit` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun ../scripts/quality/audit-crm-company-enrichment-readiness.mjs` |
| `launch/package.json` | `crm:company-enrichment:batch` | feature | bun | unknown | unclassified; inspect before running | `bun ../scripts/dev/plan-crm-company-enrichment-batch.mjs` |
| `launch/package.json` | `crm:company-enrichment:discover-sites` | feature | bun | unknown | unclassified; inspect before running | `bun ../scripts/dev/discover-crm-company-owned-sites.mjs` |
| `launch/package.json` | `crm:company-enrichment:external-discovery` | feature | bun | unknown | unclassified; inspect before running | `bun ../scripts/dev/plan-crm-company-external-discovery.mjs` |
| `launch/package.json` | `crm:company-enrichment:import-discoveries` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../scripts/dev/import-crm-company-owned-site-discoveries.mjs` |
| `launch/package.json` | `crm:company-enrichment:normalize` | feature | bun | unknown | unclassified; inspect before running | `bun ../scripts/dev/normalize-crm-company-domains.mjs` |
| `launch/package.json` | `crm:company-enrichment:promotions` | feature | bun | unknown | unclassified; inspect before running | `bun ../scripts/dev/review-crm-company-enrichment-promotions.mjs` |
| `launch/package.json` | `crm:company-enrichment:providers` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun ../scripts/dev/seed-crm-company-enrichment-providers.mjs` |
| `launch/package.json` | `crm:company-enrichment:search-sites` | feature | bun | unknown | unclassified; inspect before running | `bun ../scripts/dev/search-crm-company-owned-sites.mjs` |
| `launch/package.json` | `crm:e2e:stack` | feature | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/run-crm-e2e-stack.mjs` |
| `launch/package.json` | `crm:enable-local-flag` | feature | bun | unknown | unclassified; inspect before running | `bun ../scripts/dev/enable-local-crm-feature-flag.mjs` |
| `launch/package.json` | `db:append-only-audit` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../apps/app-shell-app/platform-ops/scripts/db/append-only-protection-audit.mjs` |
| `launch/package.json` | `db:crm:smoke` | feature | bun | unknown | unclassified; inspect before running | `bun ../apps/app-shell-app/platform-ops/scripts/db/crm-schema-smoke.mjs` |
| `launch/package.json` | `db:data-authority` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../apps/app-shell-app/platform-ops/scripts/db/check-data-authority.mjs` |
| `launch/package.json` | `db:docker:migrate` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs migrate` |
| `launch/package.json` | `db:flyway` | feature | bun | unknown | unclassified; inspect before running | `bun ../apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs` |
| `launch/package.json` | `db:flyway:info` | feature | bun | unknown | unclassified; inspect before running | `bun ../apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs info` |
| `launch/package.json` | `db:flyway:validate` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun ../apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs validate` |
| `launch/package.json` | `db:foreign-key-index-audit` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../apps/app-shell-app/platform-ops/scripts/db/foreign-key-index-audit.mjs` |
| `launch/package.json` | `db:local:apply` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../apps/app-shell-app/platform-ops/scripts/db/apply-local-data-targets.mjs` |
| `launch/package.json` | `db:migrations:doctor` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun ../apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs` |
| `launch/package.json` | `db:migrations:smoke` | feature | bun | unknown | unclassified; inspect before running | `bun ../apps/app-shell-app/platform-ops/scripts/db/flyway-smoke.mjs` |
| `launch/package.json` | `db:migrations:source-check` | feature | bun | unknown | unclassified; inspect before running | `bun ../apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs --source-only --compat` |
| `launch/package.json` | `db:schema:contracts` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../scripts/db/check-schema-model-contracts.mjs` |
| `launch/package.json` | `db:schema:generate` | feature | bun | unknown | unclassified; inspect before running | `bun ../apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` |
| `launch/package.json` | `db:schema:sync` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../apps/app-shell-app/platform-ops/scripts/db/sync-schema-packs.mjs` |
| `launch/package.json` | `db:sql:docker-connectivity` | feature | bun | unknown | unclassified; inspect before running | `bun ../apps/app-shell-app/platform-ops/scripts/db/sql-docker-connectivity.mjs` |
| `launch/package.json` | `db:sql:naming-guard` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../apps/app-shell-app/platform-ops/scripts/db/sql-port-app-filename-guard.mjs` |
| `launch/package.json` | `db:sql:ownership-guard` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs --strict-triggers` |
| `launch/package.json` | `deploy:cloudflare` | maintenance | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bash apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-frontend.sh` |
| `launch/package.json` | `deploy:linode` | maintenance | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bash apps/app-shell-app/platform-ops/scripts/deploy/deploy-linode.sh` |
| `launch/package.json` | `design:breakpoint-verify` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/creative/creative-service/design-pipeline/src/index.js breakpoint-verify` |
| `launch/package.json` | `design:class-agent` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/creative/creative-service/design-pipeline/src/index.js class-agent` |
| `launch/package.json` | `design:pipeline` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/creative/creative-service/design-pipeline/src/index.js` |
| `launch/package.json` | `design:sandbox-micro-agent` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/creative/creative-service/design-pipeline/src/index.js sandbox-micro-agent` |
| `launch/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope full --frontend-fallback auto` |
| `launch/package.json` | `dev:all` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto` |
| `launch/package.json` | `dev:all-apps` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile all-apps` |
| `launch/package.json` | `dev:all:fast` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto --skip-build` |
| `launch/package.json` | `dev:all:force` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto --force-build` |
| `launch/package.json` | `dev:app-shell` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile app-shell` |
| `launch/package.json` | `dev:apps:all` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile all-apps` |
| `launch/package.json` | `dev:apps:prod` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install run dev:projects` |
| `launch/package.json` | `dev:apps:test` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-dev-stack.mjs --profile sandbox` |
| `launch/package.json` | `dev:backend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --backend-only` |
| `launch/package.json` | `dev:backend:deps` | development | native | service | starts a long-running server or dev runtime | `docker compose -f launch/compose.yaml --profile platform up -d` |
| `launch/package.json` | `dev:cache:clean` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/cache-clean.mjs` |
| `launch/package.json` | `dev:chat` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus chat --start` |
| `launch/package.json` | `dev:creative` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus creative --start` |
| `launch/package.json` | `dev:crm` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus crm --start` |
| `launch/package.json` | `dev:crm-frontend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile crm-frontend` |
| `launch/package.json` | `dev:doctor` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/doctor-machine.mjs` |
| `launch/package.json` | `dev:domain:origins` | development | bun | service | starts a long-running server or dev runtime | `bun ../scripts/dev/check-tunnel-origins.mjs` |
| `launch/package.json` | `dev:fast` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope full --frontend-fallback auto --skip-build` |
| `launch/package.json` | `dev:finance` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus finance --start` |
| `launch/package.json` | `dev:focus` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/focus-workspace.mjs` |
| `launch/package.json` | `dev:front-end` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus front-end --start` |
| `launch/package.json` | `dev:frontend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-dev-stack.mjs --profile frontend` |
| `launch/package.json` | `dev:full` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --frontend-fallback auto` |
| `launch/package.json` | `dev:full-cycle` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto --force-build` |
| `launch/package.json` | `dev:legal` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus legal --start` |
| `launch/package.json` | `dev:linode` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/dev-with-linode-backend.mjs --skip-build` |
| `launch/package.json` | `dev:linode:db` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/dev-with-linode-db.mjs` |
| `launch/package.json` | `dev:local` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope full --frontend-fallback auto` |
| `launch/package.json` | `dev:mobile` | development | bun | service | starts a long-running server or dev runtime | `bun run --cwd apps/app-shell-app/mobile-app/src/app dev` |
| `launch/package.json` | `dev:model-management` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile model-management` |
| `launch/package.json` | `dev:model-management-webapp` | development | bun | service | starts a long-running server or dev runtime | `bun run --cwd services/App-Shell/model-management/webApp dev` |
| `launch/package.json` | `dev:next` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile next` |
| `launch/package.json` | `dev:optimize` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/wsl-optimizer.mjs` |
| `launch/package.json` | `dev:ports:clear` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/clear-dev-ports.mjs` |
| `launch/package.json` | `dev:ports:clear:sh` | development | native | service | starts a long-running server or dev runtime | `bash scripts/dev/clear-dev-ports.sh` |
| `launch/package.json` | `dev:prepare` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/build-workspace.mjs prepare --scope profile:projects` |
| `launch/package.json` | `dev:prepare:backend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install run --cwd services/chat/chat-gateway prepare:dev` |
| `launch/package.json` | `dev:product` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus product --start` |
| `launch/package.json` | `dev:production` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile production` |
| `launch/package.json` | `dev:projects` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus projects --start` |
| `launch/package.json` | `dev:remote` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/dev-with-linode-backend.mjs --skip-build` |
| `launch/package.json` | `dev:sandbox` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus sandbox --start` |
| `launch/package.json` | `dev:smoke` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/smoke-runtime.mjs` |
| `launch/package.json` | `dev:stack` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-dev-stack.mjs` |
| `launch/package.json` | `dev:success` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus success --start` |
| `launch/package.json` | `dev:tech` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus tech --start` |
| `launch/package.json` | `dev:urls` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/print-urls.mjs` |
| `launch/package.json` | `dev:verify` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/verify-dev-stack.mjs` |
| `launch/package.json` | `docker:crm:backfill` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-docker-crm-data.mjs` |
| `launch/package.json` | `docker:crm:backfill:ct-medspas` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-connecticut-medspa-companies.mjs` |
| `launch/package.json` | `docker:crm:backfill:landscaping-companies` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-landscaping-companies.mjs` |
| `launch/package.json` | `docker:crm:backfill:roofing-contractors` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-roofing-companies.mjs` |
| `launch/package.json` | `docker:crm:backfill:roofing-nrca-es1-gt1` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-nrca-es1-gt1-roofing-companies.mjs` |
| `launch/package.json` | `docker:crm:backfill:solar-installers` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-solar-installer-companies.mjs` |
| `launch/package.json` | `docker:crm:backfill:us-medspas` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-us-medspa-companies.mjs` |
| `launch/package.json` | `docker:dev` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run --cwd apps/app-shell-app/src/app docker:dev` |
| `launch/package.json` | `docker:doctor` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/dev/doctor-docker.mjs` |
| `launch/package.json` | `docker:doctor:mounts` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/dev/check-mount-parity.mjs` |
| `launch/package.json` | `docker:down` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun run --cwd apps/app-shell-app/src/app docker:down` |
| `launch/package.json` | `docker:projects` | maintenance | native | unknown | unclassified; inspect before running | `docker compose -f launch/compose.yaml --profile backend up -d && docker compose -f launch/compose.apps.yaml up --build project-management` |
| `launch/package.json` | `e2e:offline:serve` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run build:e2e:offline && bun run start:e2e:offline` |
| `launch/package.json` | `email:send-test` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun scripts/dev/send-test-email.mjs` |
| `launch/package.json` | `email:send-warmup` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun scripts/dev/send-warmup-email.mjs` |
| `launch/package.json` | `env:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/environment/check-env-contract.mjs` |
| `launch/package.json` | `env:doctor` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/environment/env-doctor.mjs` |
| `launch/package.json` | `env:generate` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/environment/generate-env-contracts.mjs --write` |
| `launch/package.json` | `env:generate:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/environment/generate-env-contracts.mjs --check` |
| `launch/package.json` | `env:probe` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/environment/probe-env-presence.mjs` |
| `launch/package.json` | `env:run` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/environment/run-with-env.mjs` |
| `launch/package.json` | `events:down` | maintenance | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `docker compose stop redpanda` |
| `launch/package.json` | `events:up` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/dev/start-redpanda.mjs` |
| `launch/package.json` | `front:man` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/front-man/src/index.js` |
| `launch/package.json` | `front:man:optimize` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/front-man/src/index.js optimize` |
| `launch/package.json` | `front:man:report` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/front-man/src/index.js report` |
| `launch/package.json` | `hot:down` | maintenance | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `docker compose stop hot-redis` |
| `launch/package.json` | `hot:up` | maintenance | native | unknown | unclassified; inspect before running | `docker compose up -d hot-redis` |
| `launch/package.json` | `import:packs` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../apps/app-shell-app/platform-ops/scripts/import/run-import-packs.mjs` |
| `launch/package.json` | `install:app-shell` | maintenance | bun | unknown | unclassified; inspect before running | `WA_AAS_INSTALL_TARGET=app-shell BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --cwd apps/app-shell-app/src/app` |
| `launch/package.json` | `language:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/language/page-view.mjs` |
| `launch/package.json` | `launch:linode:vm` | maintenance | native | unknown | unclassified; inspect before running | `bash apps/app-shell-app/platform-ops/scripts/deploy/launch-linode-vm.sh` |
| `launch/package.json` | `lint` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs lint --continue=always` |
| `launch/package.json` | `location:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/location/page-view.mjs` |
| `launch/package.json` | `media:management` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/creative/creative-service/media-management/src/index.js` |
| `launch/package.json` | `memory:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/project-management/project-mangement-service/memory-refresh/src/index.js` |
| `launch/package.json` | `memory:refresh:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install services/project-management/project-mangement-service/memory-refresh/src/index.js --dry-run` |
| `launch/package.json` | `migration:import-packs` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../apps/app-shell-app/platform-ops/scripts/import/run-import-packs.mjs` |
| `launch/package.json` | `migration:schema-packs` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ../apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` |
| `launch/package.json` | `mobile:android` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd apps/app-shell-app/mobile-app/src/app android` |
| `launch/package.json` | `mobile:ios` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd apps/app-shell-app/mobile-app/src/app ios` |
| `launch/package.json` | `mobile:web` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd apps/app-shell-app/mobile-app/src/app web` |
| `launch/package.json` | `offer:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/offer/page-view.mjs` |
| `launch/package.json` | `pins:linode` | maintenance | native | networked | likely reaches external services, crawls, sends, or tunnels | `bash apps/app-shell-app/platform-ops/scripts/deploy/fetch-linode-pins.sh` |
| `launch/package.json` | `preflight:linode` | maintenance | native | unknown | unclassified; inspect before running | `bash apps/app-shell-app/platform-ops/scripts/deploy/linode-preflight.sh` |
| `launch/package.json` | `preinstall` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/dev/guard-root-install.mjs` |
| `launch/package.json` | `property:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/property/page-view.mjs` |
| `launch/package.json` | `push:linode:updates` | maintenance | native | unknown | unclassified; inspect before running | `bash apps/app-shell-app/platform-ops/scripts/deploy/push-linode-updates.sh` |
| `launch/package.json` | `qa` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/run-qa.mjs` |
| `launch/package.json` | `qa:app` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/run-app-qa.mjs` |
| `launch/package.json` | `qa:fast` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/run-qa-fast.mjs` |
| `launch/package.json` | `qa:frontend` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/dev/qa-frontend-stack.mjs` |
| `launch/package.json` | `qa:frontend:full` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/dev/qa-frontend-stack.mjs --with-backend` |
| `launch/package.json` | `qa:live` | development | bun | heavy | build, e2e, or full QA command | `bun run qa --skip-build --live` |
| `launch/package.json` | `quality:accessible-tokens` | maintenance | bun | unknown | unclassified; inspect before running | `bun ../apps/app-shell-app/platform-ops/scripts/quality/check-accessible-tokens.mjs` |
| `launch/package.json` | `quality:app-service-boundaries` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-app-service-boundaries.mjs` |
| `launch/package.json` | `quality:app-shell-data` | maintenance | bun | unknown | unclassified; inspect before running | `bun ../scripts/quality/check-app-shell-data-readiness.mjs` |
| `launch/package.json` | `quality:app-style-contracts` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/app-style-contracts/check-app-style-contracts.mjs` |
| `launch/package.json` | `quality:asset-storage` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-asset-storage.mjs` |
| `launch/package.json` | `quality:asset-storage:public-readiness` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/report-public-asset-readiness.mjs` |
| `launch/package.json` | `quality:asset-storage:report` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/report-asset-storage.mjs` |
| `launch/package.json` | `quality:backend-actions` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-backend-action-inventory.mjs` |
| `launch/package.json` | `quality:backend-boundaries` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-backend-boundaries.mjs` |
| `launch/package.json` | `quality:build-cache-plan` | maintenance | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/check-build-time-plan.mjs` |
| `launch/package.json` | `quality:content-schemas` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-content-schemas.mjs` |
| `launch/package.json` | `quality:content-schemas:changelog` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/content-schema-changelog.mjs --write` |
| `launch/package.json` | `quality:content-schemas:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/check-content-schemas.mjs --write` |
| `launch/package.json` | `quality:contracts` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun --no-install scripts/quality/validate-chat-webhook-contract.mjs` |
| `launch/package.json` | `quality:crm-e2e` | maintenance | bun | unknown | unclassified; inspect before running | `bun ../scripts/quality/check-crm-end-to-end.mjs` |
| `launch/package.json` | `quality:crm-e2e-stack` | maintenance | bun | unknown | unclassified; inspect before running | `bun ../scripts/quality/run-crm-e2e-stack.mjs` |
| `launch/package.json` | `quality:crm-launch` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-crm-launch-readiness.mjs` |
| `launch/package.json` | `quality:crm-ui-runtime` | maintenance | bun | unknown | unclassified; inspect before running | `bun ../scripts/quality/check-crm-ui-runtime.mjs` |
| `launch/package.json` | `quality:design-tokens` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens -- --check --fail-on-debt` |
| `launch/package.json` | `quality:device-surfaces` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-device-surfaces.mjs` |
| `launch/package.json` | `quality:endpoints` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-backend-sitemap.mjs --fail-on-drift --fail-on-unclassified` |
| `launch/package.json` | `quality:finance-card-runtime` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-finance-card-runtime-proof.mjs` |
| `launch/package.json` | `quality:git:clean` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-git-hygiene.mjs` |
| `launch/package.json` | `quality:github-actions` | maintenance | native | networked | likely reaches external services, crawls, sends, or tunnels | `docker run --rm -v "$PWD:/repo" --workdir /repo rhysd/actionlint@sha256:b1934ee5f1c509618f2508e6eb47ee0d3520686341fec936f3b79331f9315667 ...` |
| `launch/package.json` | `quality:github-actions:required-checks` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun --no-install scripts/quality/check-github-actions-required-checks.mjs` |
| `launch/package.json` | `quality:github-actions:runtime` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun --no-install scripts/quality/report-github-actions-runtime.mjs` |
| `launch/package.json` | `quality:json-files:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/check-objects.mjs` |
| `launch/package.json` | `quality:memory` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-memory.mjs` |
| `launch/package.json` | `quality:objects:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/check-objects.mjs` |
| `launch/package.json` | `quality:package-build-policy` | maintenance | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/quality/check-package-build-policy.mjs` |
| `launch/package.json` | `quality:packages` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-package-inventory.mjs` |
| `launch/package.json` | `quality:packages:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/check-package-inventory.mjs --write` |
| `launch/package.json` | `quality:public-routes:audit` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../apps/app-shell-app/platform-ops/scripts/quality/audit-public-routes.mjs` |
| `launch/package.json` | `quality:readmes` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-readmes.mjs` |
| `launch/package.json` | `quality:readmes:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/check-readmes.mjs --write` |
| `launch/package.json` | `quality:responsive:smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/smoke-subapp-responsive.mjs` |
| `launch/package.json` | `quality:routes:smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/smoke-workspace-routes.mjs` |
| `launch/package.json` | `quality:sandbox:class-contract` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/sandbox/tool check:style-contract` |
| `launch/package.json` | `quality:scripts:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/quality/check-scripts.mjs` |
| `launch/package.json` | `quality:scripts:check:local` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/quality/check-scripts.mjs --tier local` |
| `launch/package.json` | `quality:scripts:inventory` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../scripts/quality/script-inventory.mjs` |
| `launch/package.json` | `quality:scripts:inventory:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/quality/script-inventory.mjs --check` |
| `launch/package.json` | `quality:scripts:inventory:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../scripts/quality/script-inventory.mjs --write` |
| `launch/package.json` | `quality:service-require-paths` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-service-require-paths.mjs` |
| `launch/package.json` | `quality:shell` | maintenance | bun | unknown | unclassified; inspect before running | `bun run quality:shell-boundaries && bun run quality:shell-cross-app && bun run quality:shell-manifest && bun run quality:shell-css && bun...` |
| `launch/package.json` | `quality:shell-boundaries` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/app-shell-guards/check-app-shell-boundaries.mjs` |
| `launch/package.json` | `quality:shell-cross-app` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/app-shell-guards/check-cross-app-dependencies.mjs` |
| `launch/package.json` | `quality:shell-css` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/app-shell-guards/check-css-ownership.mjs` |
| `launch/package.json` | `quality:shell-manifest` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/app-shell-guards/check-subapp-manifest.mjs` |
| `launch/package.json` | `quality:shell-routes` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/App-Shell/app-shell-guards/check-route-generation.mjs && bun --no-install ../services/App-Shell/app-shell-gu...` |
| `launch/package.json` | `report:cycler` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/project-management/project-mangement-service/report-cycler/src/index.js` |
| `launch/package.json` | `report:ds-handrolled` | maintenance | node | unknown | unclassified; inspect before running | `node apps/app-shell-app/platform-ops/scripts/quality/report-ds-handrolled.mjs` |
| `launch/package.json` | `report:master-chief` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/master-chief-report.mjs` |
| `launch/package.json` | `report:master-chief:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/master-chief-report.mjs --check` |
| `launch/package.json` | `route:index:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/quality/route-index-master.mjs --check` |
| `launch/package.json` | `route:index:check:all` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/quality/route-index-master.mjs --check --all` |
| `launch/package.json` | `route:index:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/quality/route-index-master.mjs --dry-run` |
| `launch/package.json` | `route:index:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../scripts/quality/route-index-master.mjs` |
| `launch/package.json` | `route:index:refresh:all` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../scripts/quality/route-index-master.mjs --all` |
| `launch/package.json` | `run:app:doctor` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun ../apps/app-shell-app/platform-ops/scripts/dev/check-local-runtime.mjs` |
| `launch/package.json` | `sales:pipeline` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install ../services/crm/crm-service/sales-pipeline/src/index.js` |
| `launch/package.json` | `scrolls:sync` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../scripts/quality/scrolls-sync.mjs` |
| `launch/package.json` | `scrolls:sync:checklists` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../scripts/quality/scrolls-sync.mjs --checklists` |
| `launch/package.json` | `scrolls:sync:dry-run` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../scripts/quality/scrolls-sync.mjs --dry-run` |
| `launch/package.json` | `security:permission-catalog` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-permission-catalog.mjs` |
| `launch/package.json` | `security:rls` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../apps/app-shell-app/platform-ops/scripts/quality/check-rls-policy-coverage.mjs` |
| `launch/package.json` | `security:role-bundles` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-role-bundle-permissions.mjs` |
| `launch/package.json` | `security:sbom` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/generate-release-sbom.mjs` |
| `launch/package.json` | `security:secrets` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-secret-hygiene.mjs` |
| `launch/package.json` | `server` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run build && bun run start` |
| `launch/package.json` | `shell:build` | maintenance | bun | heavy | build, e2e, or full QA command | `bun run --cwd apps/app-shell-app/src/app build` |
| `launch/package.json` | `shell:build:ci` | maintenance | bun | heavy | build, e2e, or full QA command | `bun run --cwd apps/app-shell-app/src/app build:ci` |
| `launch/package.json` | `shell:check-types` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/src/app check-types` |
| `launch/package.json` | `shell:dev` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run --cwd apps/app-shell-app/src/app dev` |
| `launch/package.json` | `shell:healthcheck` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd apps/app-shell-app/src/app healthcheck` |
| `launch/package.json` | `shell:logs` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/dev/tail-shell-stack-logs.mjs` |
| `launch/package.json` | `shell:start` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run --cwd apps/app-shell-app/src/app start` |
| `launch/package.json` | `shell:start:ci` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run --cwd apps/app-shell-app/src/app start:ci` |
| `launch/package.json` | `smoke:restart-p0` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/dev/restart-p0-smoke.mjs` |
| `launch/package.json` | `smoke:restart-p0:plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/dev/restart-p0-smoke.mjs --plan` |
| `launch/package.json` | `source:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/source/page-view.mjs` |
| `launch/package.json` | `spreadsheet_2_Logic` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/spreadsheet_2_Logic/src/index.js` |
| `launch/package.json` | `sprint:update` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/sprint-update.mjs` |
| `launch/package.json` | `sprint:update:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/sprint-update.mjs --check` |
| `launch/package.json` | `sprint:update:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/sprint-update.mjs --dry-run` |
| `launch/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope all` |
| `launch/package.json` | `start:apps` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope apps` |
| `launch/package.json` | `start:backend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope backend` |
| `launch/package.json` | `start:backend:ci` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope backend` |
| `launch/package.json` | `start:chat` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:chat` |
| `launch/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope profile:production` |
| `launch/package.json` | `start:creative` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:creative` |
| `launch/package.json` | `start:crm` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:crm` |
| `launch/package.json` | `start:e2e:offline` | development | bun | service | starts a long-running server or dev runtime | `bun run start:frontend:ci` |
| `launch/package.json` | `start:finance` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:finance` |
| `launch/package.json` | `start:front-end` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:front-end` |
| `launch/package.json` | `start:frontend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope frontend` |
| `launch/package.json` | `start:frontend:ci` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope frontend` |
| `launch/package.json` | `start:full` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope full` |
| `launch/package.json` | `start:legal` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:legal` |
| `launch/package.json` | `start:product` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:product` |
| `launch/package.json` | `start:projects` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:projects` |
| `launch/package.json` | `start:sandbox` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:sandbox` |
| `launch/package.json` | `start:success` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:success` |
| `launch/package.json` | `start:tech` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:tech` |
| `launch/package.json` | `test:changed` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/testing/test-changed.mjs` |
| `launch/package.json` | `test:e2e:all` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/testing/run-e2e-all.mjs` |
| `launch/package.json` | `test:e2e:all:headed` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/testing/run-e2e-all.mjs --headed` |
| `launch/package.json` | `test:e2e:app-shell` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts` |
| `launch/package.json` | `test:e2e:app-shell:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts --headed` |
| `launch/package.json` | `test:e2e:calendar` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.calendar.config.ts` |
| `launch/package.json` | `test:e2e:calendar:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.calendar.config.ts --headed` |
| `launch/package.json` | `test:e2e:chat` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.chat.config.ts` |
| `launch/package.json` | `test:e2e:chat:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.chat.config.ts --headed` |
| `launch/package.json` | `test:e2e:creative` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative.config.ts` |
| `launch/package.json` | `test:e2e:creative:create` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-create.config.ts` |
| `launch/package.json` | `test:e2e:creative:create:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-create.config.ts --headed` |
| `launch/package.json` | `test:e2e:creative:ga-ux` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-ga-ux.config.ts` |
| `launch/package.json` | `test:e2e:creative:ga-ux:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-ga-ux.config.ts --headed` |
| `launch/package.json` | `test:e2e:creative:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative.config.ts --headed` |
| `launch/package.json` | `test:e2e:creative:publish` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-publish.config.ts` |
| `launch/package.json` | `test:e2e:creative:publish:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-publish.config.ts --headed` |
| `launch/package.json` | `test:e2e:crm` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.crm.config.ts` |
| `launch/package.json` | `test:e2e:crm:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.crm.config.ts --headed` |
| `launch/package.json` | `test:e2e:finance` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts` |
| `launch/package.json` | `test:e2e:finance:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts --headed` |
| `launch/package.json` | `test:e2e:finance:live` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.finance-live.config.ts` |
| `launch/package.json` | `test:e2e:install` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright install chromium` |
| `launch/package.json` | `test:e2e:launchpad-visual` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.launchpad-visual.config.ts` |
| `launch/package.json` | `test:e2e:launchpad-visual:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.launchpad-visual.config.ts --headed` |
| `launch/package.json` | `test:e2e:legal:staging` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.legal-staging.config.ts` |
| `launch/package.json` | `test:e2e:legal:staging:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.legal-staging.config.ts --headed` |
| `launch/package.json` | `test:e2e:offline` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.offline.config.ts` |
| `launch/package.json` | `test:e2e:offline:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.offline.config.ts --headed` |
| `launch/package.json` | `test:e2e:projects` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts` |
| `launch/package.json` | `test:e2e:projects:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts --headed` |
| `launch/package.json` | `test:e2e:public-frontend` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.public-frontend.config.ts` |
| `launch/package.json` | `test:e2e:public-frontend:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.public-frontend.config.ts --headed` |
| `launch/package.json` | `test:e2e:sandbox` | development | bun | heavy | build, e2e, or full QA command | `bun --cwd .. apps/app-shell-app/src/app/node_modules/@playwright/test/cli.js test -c apps/app-shell-app/platform-ops/scripts/testing/play...` |
| `launch/package.json` | `test:e2e:sandbox:headed` | development | bun | heavy | build, e2e, or full QA command | `bun --cwd .. apps/app-shell-app/src/app/node_modules/@playwright/test/cli.js test -c apps/app-shell-app/platform-ops/scripts/testing/play...` |
| `launch/package.json` | `test:e2e:solar-product-handoff` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.solar-product-handoff.config.ts` |
| `launch/package.json` | `test:e2e:solar-product-handoff:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.solar-product-handoff.config.ts --headed` |
| `launch/package.json` | `test:e2e:workflow-builder` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.workflow-builder.config.ts` |
| `launch/package.json` | `test:e2e:workflow-builder:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.workflow-builder.config.ts --headed` |
| `launch/package.json` | `token:manager` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/token-manager/src/index.js` |
| `launch/package.json` | `token:manager:approve` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/token-manager/src/index.js approve` |
| `launch/package.json` | `token:manager:bill` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/token-manager/src/index.js bill` |
| `launch/package.json` | `tools:build-from-idea` | maintenance | bun | heavy | build, e2e, or full QA command | `bun --no-install ../scripts/tools/build-tool-from-idea.mjs` |
| `launch/package.json` | `tools:create` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../tool/scripts/create-tool.mjs` |
| `launch/package.json` | `tools:doctor` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../tool/scripts/tool-doctor.mjs` |
| `launch/package.json` | `tools:ideas` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../scripts/tools/build-tool-from-idea.mjs --list` |
| `launch/package.json` | `tools:index` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ../scripts/tools/tools-index.mjs` |
| `launch/package.json` | `tools:index:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install ../scripts/tools/tools-index.mjs --check` |
| `launch/package.json` | `tunnel:cloudflare` | maintenance | native | networked | likely reaches external services, crawls, sends, or tunnels | `bash apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-tunnel.sh` |

### libraries (15)

| Package | Script | Purpose | Runner | Class | Reason | Command |
| --- | --- | --- | --- | --- | --- | --- |
| `libraries/forms-react/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit -p tsconfig.json` |
| `libraries/forms-schema/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `libraries/game/asset-pipeline/package.json` | `blender:install` | maintenance | bun | unknown | unclassified; inspect before running | `bun run src/cli.ts install-blender` |
| `libraries/game/asset-pipeline/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun run src/cli.ts build` |
| `libraries/game/asset-pipeline/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `libraries/game/asset-pipeline/package.json` | `publish:assets` | maintenance | bun | unknown | unclassified; inspect before running | `bun run src/cli.ts publish` |
| `libraries/game/client-engine/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `libraries/game/client-engine/package.json` | `rust:check` | maintenance | native | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `cargo check --manifest-path rust-core/Cargo.toml` |
| `libraries/game/client-engine/package.json` | `rust:test` | maintenance | native | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `cargo test --manifest-path rust-core/Cargo.toml` |
| `libraries/game/logic-engine/package.json` | `go:test` | maintenance | native | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `go test ./...` |
| `libraries/game/logic-engine/package.json` | `go:vet` | maintenance | native | unknown | unclassified; inspect before running | `go vet ./...` |
| `libraries/model-manager/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit -p tsconfig.json` |
| `libraries/model-manager/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `libraries/pipeline-runtime/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `libraries/search-contract/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |

### root (345)

| Package | Script | Purpose | Runner | Class | Reason | Command |
| --- | --- | --- | --- | --- | --- | --- |
| `package.json` | `ads:figma` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/creative/creative-service/competitive-ads/src/index.js` |
| `package.json` | `agent:skill:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/tools/agent-skill-refresh.mjs` |
| `package.json` | `agent:skill:refresh:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/tools/agent-skill-refresh.mjs --check` |
| `package.json` | `agents:audit:codex` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install .agents/models/codex/audit-harness.mjs` |
| `package.json` | `agents:sync:codex` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install .agents/models/codex/sync-agents.mjs` |
| `package.json` | `agents:sync:codex:check` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install .agents/models/codex/sync-agents.mjs --check` |
| `package.json` | `apps:seed` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/dev/seed-next-volumes.mjs` |
| `package.json` | `apps:seed:rebuild` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/dev/seed-next-volumes.mjs --rebuild` |
| `package.json` | `apps:seed:verify` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/dev/seed-next-volumes.mjs --verify-only` |
| `package.json` | `architecture:surface-drift` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/tools/shell-app-tool-drift.mjs --write` |
| `package.json` | `architecture:surface-drift:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/tools/shell-app-tool-drift.mjs --check` |
| `package.json` | `architecture:surface-drift:json` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/tools/shell-app-tool-drift.mjs --json` |
| `package.json` | `audit:design-tokens` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens` |
| `package.json` | `audit:design-tokens:experience` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens:experience` |
| `package.json` | `backend:rebuild-restart` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/dev/backend-rebuild-restart.mjs` |
| `package.json` | `browser:build` | feature | bun | service | starts a long-running server or dev runtime | `bun run --cwd server-launcher/launch/apps/Browser build` |
| `package.json` | `browser:check` | feature | bun | service | starts a long-running server or dev runtime | `bun run --cwd server-launcher/launch/apps/Browser p0:check` |
| `package.json` | `browser:dev` | feature | bun | service | starts a long-running server or dev runtime | `bun run --cwd server-launcher/launch/apps/Browser dev` |
| `package.json` | `browser:install` | feature | bun | service | starts a long-running server or dev runtime | `bun install --cwd server-launcher/launch/apps/Browser --frozen-lockfile` |
| `package.json` | `browser:rust:check` | feature | bun | service | starts a long-running server or dev runtime | `bun run --cwd server-launcher/launch/apps/Browser rust:check` |
| `package.json` | `browser:rust:test` | feature | bun | service | starts a long-running server or dev runtime | `bun run --cwd server-launcher/launch/apps/Browser rust:test` |
| `package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope all` |
| `package.json` | `build:all` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope all` |
| `package.json` | `build:backend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope backend` |
| `package.json` | `build:backend:ci` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope backend` |
| `package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope profile:production` |
| `package.json` | `build:crm` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:crm` |
| `package.json` | `build:cron247` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/build-cron247.mjs` |
| `package.json` | `build:cron247:once` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/build-cron247.mjs --once` |
| `package.json` | `build:frontend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope frontend` |
| `package.json` | `build:full` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope full` |
| `package.json` | `build:services` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope services` |
| `package.json` | `build:update` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/build-update.mjs` |
| `package.json` | `build:update:hook` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/build-update-hook.mjs` |
| `package.json` | `cf:tunnel:check` | feature | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun apps/app-shell-app/scripts/check-cloudflare-domain-strategy.ts` |
| `package.json` | `cf:tunnel:generate` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun apps/app-shell-app/scripts/check-cloudflare-domain-strategy.ts --write` |
| `package.json` | `cf:tunnel:plan` | feature | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun apps/app-shell-app/scripts/check-cloudflare-domain-strategy.ts --plan` |
| `package.json` | `cf:tunnel:sync` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun apps/app-shell-app/scripts/check-cloudflare-domain-strategy.ts --sync` |
| `package.json` | `check-types` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always` |
| `package.json` | `check:app-loaders` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/repo/check-app-loaders.mjs` |
| `package.json` | `check:catalog-paths` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/repo/cli.mjs validate` |
| `package.json` | `check:component-coverage` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install design_system/scripts/check-component-coverage.mjs` |
| `package.json` | `check:handrolled-buttons` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node apps/app-shell-app/platform-ops/scripts/quality/check-handrolled-buttons.mjs` |
| `package.json` | `check:handrolled-components` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node apps/app-shell-app/platform-ops/scripts/quality/check-handrolled-components.mjs` |
| `package.json` | `check:hotkeys` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/repo/check-hotkeys.mjs` |
| `package.json` | `check:palettes` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/repo/check-bespoke-palettes.mjs` |
| `package.json` | `check:projects-launch-readiness` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/quality/check-projects-launch-readiness.mjs` |
| `package.json` | `check:repo-structure` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/check-repo-structure.mjs` |
| `package.json` | `check:ui-boundaries` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install design_system/scripts/check-app-component-boundaries.mjs --strict-local` |
| `package.json` | `check:ui-drift` | maintenance | mixed:bun+native+node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd design_system/base/mirrored-components generate && git diff --exit-code -- design_system/base/mirrored-components && bun ru...` |
| `package.json` | `checklist:phases` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/checklist-portfolio.mjs --phase-plan` |
| `package.json` | `checklist:portfolio` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/checklist-portfolio.mjs` |
| `package.json` | `checklist:queue` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/report-queue-checklists.mjs` |
| `package.json` | `checklist:queue:activate` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/report-queue-activate.mjs` |
| `package.json` | `checklists:groups` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/project-management/project-mangement-service/checklist-refresh/src/group-selections.js` |
| `package.json` | `checklists:groups:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install services/project-management/project-mangement-service/checklist-refresh/src/group-selections.js --dry-run` |
| `package.json` | `checklists:priority:yellow1` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/prioritize-yellow1.js` |
| `package.json` | `checklists:priority:yellow2-yellow3-red` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/prioritize-yellow2-yellow3-red.js` |
| `package.json` | `checklists:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/project-management/project-mangement-service/checklist-refresh/src/index.js` |
| `package.json` | `checklists:refresh:all` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/project-management/project-mangement-service/checklist-refresh/src/refresh-all.js` |
| `package.json` | `checklists:refresh:all:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install services/project-management/project-mangement-service/checklist-refresh/src/refresh-all.js --dry-run` |
| `package.json` | `checklists:refresh:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install services/project-management/project-mangement-service/checklist-refresh/src/index.js --dry-run` |
| `package.json` | `commands:sync:codex` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install .agents/models/codex/sync-claude-commands.mjs` |
| `package.json` | `commands:sync:codex:check` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install .agents/models/codex/sync-claude-commands.mjs --check` |
| `package.json` | `crm:backfill:hvac` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-hvac-companies.mjs` |
| `package.json` | `crm:company-contacts:backfill` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/quality/backfill-crm-company-contacts.mjs` |
| `package.json` | `crm:company-enrichment:audit` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/quality/audit-crm-company-enrichment-readiness.mjs` |
| `package.json` | `crm:company-enrichment:batch` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/dev/plan-crm-company-enrichment-batch.mjs` |
| `package.json` | `crm:company-enrichment:discover-sites` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/dev/discover-crm-company-owned-sites.mjs` |
| `package.json` | `crm:company-enrichment:external-discovery` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/dev/plan-crm-company-external-discovery.mjs` |
| `package.json` | `crm:company-enrichment:import-discoveries` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/import-crm-company-owned-site-discoveries.mjs` |
| `package.json` | `crm:company-enrichment:normalize` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/dev/normalize-crm-company-domains.mjs` |
| `package.json` | `crm:company-enrichment:promotions` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/dev/review-crm-company-enrichment-promotions.mjs` |
| `package.json` | `crm:company-enrichment:providers` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/dev/seed-crm-company-enrichment-providers.mjs` |
| `package.json` | `crm:company-enrichment:search-sites` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/dev/search-crm-company-owned-sites.mjs` |
| `package.json` | `crm:company-niches:backfill` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/quality/backfill-crm-company-niches.mjs` |
| `package.json` | `crm:enable-local-flag` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/dev/enable-local-crm-feature-flag.mjs` |
| `package.json` | `crm:facebook-groups-agent` | feature | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun --no-install services/crm/crm-service/signal-connectors/scripts/run-facebook-group-keyword-agent.js` |
| `package.json` | `crm:funded-startups:identity-audit` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/quality/audit-crm-funded-startup-identity.mjs` |
| `package.json` | `crm:job-posts-agent` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/crm/crm-service/signal-connectors/scripts/run-job-post-company-agent.js` |
| `package.json` | `crm:models:check` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/crm/generate-crm-kotlin-models.mjs --check` |
| `package.json` | `crm:models:generate` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/crm/generate-crm-kotlin-models.mjs` |
| `package.json` | `crm:solar-research:manifest` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/quality/generate-crm-solar-research-manifest.mjs` |
| `package.json` | `crm:solar-research:manifest:check` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/quality/generate-crm-solar-research-manifest.mjs --check` |
| `package.json` | `data-model:pr-check` | maintenance | node | unknown | unclassified; inspect before running | `node apps/app-shell-app/platform-ops/scripts/db/check-data-model-pr.mjs` |
| `package.json` | `db:flyway` | feature | bun | unknown | unclassified; inspect before running | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs` |
| `package.json` | `db:flyway:validate` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs validate` |
| `package.json` | `db:local:apply` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun apps/app-shell-app/platform-ops/scripts/db/apply-local-data-targets.mjs` |
| `package.json` | `db:migrations:check-duplicates` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun apps/app-shell-app/platform-ops/scripts/db/check-flyway-duplicate-versions.mjs` |
| `package.json` | `db:migrations:doctor` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs` |
| `package.json` | `db:schema:generate` | feature | bun | unknown | unclassified; inspect before running | `bun apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` |
| `package.json` | `db:schema:sync` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun apps/app-shell-app/platform-ops/scripts/db/sync-schema-packs.mjs` |
| `package.json` | `db:sql:runtime-drift` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-runtime-drift-report.mjs` |
| `package.json` | `desktop:build` | maintenance | bun | heavy | build, e2e, or full QA command | `bun run --cwd apps/desktop build` |
| `package.json` | `desktop:dev` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run --cwd apps/desktop dev` |
| `package.json` | `desktop:migrate` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun run --cwd apps/desktop db:migrate` |
| `package.json` | `desktop:package:win` | maintenance | bun | heavy | build, e2e, or full QA command | `bun run --cwd apps/desktop package:win` |
| `package.json` | `desktop:seed` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun run --cwd apps/desktop seed` |
| `package.json` | `desktop:test` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/desktop test` |
| `package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --skip-build` |
| `package.json` | `dev:all` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all` |
| `package.json` | `dev:all-apps` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile all-apps` |
| `package.json` | `dev:all:fast` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --skip-build` |
| `package.json` | `dev:all:force` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --force-build` |
| `package.json` | `dev:app-shell` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile app-shell` |
| `package.json` | `dev:backend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --backend-only` |
| `package.json` | `dev:backend:deps` | development | native | service | starts a long-running server or dev runtime | `docker compose -f launch/compose.yaml --profile platform up -d` |
| `package.json` | `dev:chat` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus chat --start` |
| `package.json` | `dev:creative` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus creative --start` |
| `package.json` | `dev:crm` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus crm --start` |
| `package.json` | `dev:crm-frontend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile crm-frontend` |
| `package.json` | `dev:doctor` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/doctor-machine.mjs` |
| `package.json` | `dev:domain:down` | development | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/dev/dev-domain-tunnel.mjs down` |
| `package.json` | `dev:domain:logs` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/dev-domain-tunnel.mjs logs` |
| `package.json` | `dev:domain:origins` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/check-tunnel-origins.mjs` |
| `package.json` | `dev:domain:ps` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/dev-domain-tunnel.mjs ps` |
| `package.json` | `dev:domain:up` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/dev-domain-tunnel.mjs up --mode required` |
| `package.json` | `dev:domain:up:auto` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/dev-domain-tunnel.mjs up --mode auto` |
| `package.json` | `dev:fast` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --skip-build` |
| `package.json` | `dev:finance` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus finance --start` |
| `package.json` | `dev:focus` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/focus-workspace.mjs` |
| `package.json` | `dev:front-end` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus front-end --start` |
| `package.json` | `dev:frontend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-dev-stack.mjs --profile frontend` |
| `package.json` | `dev:full` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --frontend-fallback auto` |
| `package.json` | `dev:full-cycle` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --force-build` |
| `package.json` | `dev:game` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus game --start` |
| `package.json` | `dev:legal` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus legal --start` |
| `package.json` | `dev:local` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --skip-build` |
| `package.json` | `dev:model-management` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile model-management` |
| `package.json` | `dev:model-management-webapp` | development | bun | service | starts a long-running server or dev runtime | `bun run --cwd services/App-Shell/model-management/webApp dev` |
| `package.json` | `dev:monitoring` | development | native | service | starts a long-running server or dev runtime | `docker compose -f launch/compose.yaml --profile monitoring up -d` |
| `package.json` | `dev:next` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile next` |
| `package.json` | `dev:ports:clear` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/clear-dev-ports.mjs` |
| `package.json` | `dev:prepare` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/build-workspace.mjs prepare --scope profile:projects` |
| `package.json` | `dev:prepare:backend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install run --cwd services/chat/chat-gateway prepare:dev` |
| `package.json` | `dev:product` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus product --start` |
| `package.json` | `dev:production` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile production` |
| `package.json` | `dev:projects` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus projects --start` |
| `package.json` | `dev:sandbox` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus sandbox --start` |
| `package.json` | `dev:stack` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-dev-stack.mjs` |
| `package.json` | `dev:success` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus success --start` |
| `package.json` | `dev:tech` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus tech --start` |
| `package.json` | `dev:urls` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/print-urls.mjs` |
| `package.json` | `dev:verify` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/verify-dev-stack.mjs` |
| `package.json` | `docker:crm:backfill:govcon-factoring` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-government-contractors-invoice-factoring-companies.mjs` |
| `package.json` | `docker:crm:backfill:landscaping-companies` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-landscaping-companies.mjs` |
| `package.json` | `docker:crm:backfill:roofing-contractors` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-roofing-companies.mjs` |
| `package.json` | `docker:crm:backfill:roofing-nrca-es1-gt1` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-nrca-es1-gt1-roofing-companies.mjs` |
| `package.json` | `docker:crm:backfill:solar-bestcompany` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-bestcompany-solar-companies.mjs` |
| `package.json` | `docker:crm:backfill:us-medspas` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-us-medspa-companies.mjs` |
| `package.json` | `docker:doctor` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/dev/doctor-docker.mjs` |
| `package.json` | `docs:reroll` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/strategy-reroll.mjs` |
| `package.json` | `docs:reroll:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/strategy-reroll.mjs --check` |
| `package.json` | `docs:reroll:list` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/strategy-reroll.mjs --list` |
| `package.json` | `events:index:check` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node scripts/quality/platform-event-inventory.mjs --check` |
| `package.json` | `events:index:test` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node --test scripts/quality/platform-event-inventory.test.mjs` |
| `package.json` | `events:index:write` | maintenance | node | destructive | deploys, provisions, applies migrations, imports, or mutates data | `node scripts/quality/platform-event-inventory.mjs` |
| `package.json` | `figma:library:sync` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/creative/creative-service/design-pipeline/src/index.js figma-library-sync` |
| `package.json` | `figma:tokens:report` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/figma/figma-token-sync.mjs report` |
| `package.json` | `figma:tokens:sync` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/figma/figma-token-sync.mjs` |
| `package.json` | `figma:tokens:test` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/figma/figma-token-sync.test.mjs` |
| `package.json` | `figma:urlgrab` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/tools/figma-capture-url.mjs` |
| `package.json` | `finance:ingest:scheduled` | maintenance | bun | unknown | unclassified; inspect before running | `bun services/finance/db/personal-db/scripts/finance/scheduled-ingestion.ts` |
| `package.json` | `format:check` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/check-biome-format-changed.mjs` |
| `package.json` | `forms:check` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/forms/generate.mjs --check` |
| `package.json` | `forms:generate` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/forms/generate.mjs` |
| `package.json` | `frontend:rebuild-restart` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/dev/frontend-rebuild-restart.mjs` |
| `package.json` | `gen:chat-claude-commands` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/tools/gen-claude-command-catalog.mjs` |
| `package.json` | `harness:gemini:sync` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install .agents/models/gemini/sync-harness.mjs` |
| `package.json` | `harness:gemini:sync:check` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install .agents/models/gemini/sync-harness.mjs --check --repo-only` |
| `package.json` | `harness:gemini:test` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node --test .agents/models/gemini/sync-harness.test.mjs` |
| `package.json` | `harness:grok:sync` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install .agents/models/grok/sync-harness.mjs` |
| `package.json` | `harness:grok:sync:check` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install .agents/models/grok/sync-harness.mjs --check` |
| `package.json` | `harness:grok:test` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node --test .agents/models/grok/sync-harness.test.mjs` |
| `package.json` | `harness:on-prem:sync` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install .agents/models/on_prem/sync-harness.mjs` |
| `package.json` | `harness:on-prem:sync:check` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install .agents/models/on_prem/sync-harness.mjs --check` |
| `package.json` | `harness:on-prem:test` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node --test .agents/models/on_prem/sync-harness.test.mjs` |
| `package.json` | `index:app-tokenization` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd design_system/tokens/JSON generate:app-tokenization-checklists` |
| `package.json` | `index:app-tokenization:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd design_system/tokens/JSON generate:app-tokenization-checklists --check` |
| `package.json` | `index:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/check-index-accuracy.mjs` |
| `package.json` | `index:check:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/check-index-accuracy.mjs --write` |
| `package.json` | `index:crm-functions` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/crm/crm-service/scripts/catalog-crm-function-scripts.mjs` |
| `package.json` | `index:crm-functions:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install services/crm/crm-service/scripts/catalog-crm-function-scripts.mjs --check` |
| `package.json` | `index:hydration` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/app-page-hydration-index.mjs` |
| `package.json` | `index:hydration:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/app-page-hydration-index.mjs --check` |
| `package.json` | `index:kotlin-source` | maintenance | native | unknown | unclassified; inspect before running | `python3 scripts/gen-kotlin-index.py` |
| `package.json` | `index:model-contracts` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd apps/app-shell-app/model-inventory contract:generate` |
| `package.json` | `index:model-contracts:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/model-inventory contract:check` |
| `package.json` | `index:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/refresh-indexes.mjs` |
| `package.json` | `index:refresh:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/refresh-indexes.mjs --check` |
| `package.json` | `index:refresh:coverage` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/index-refresh-coverage.mjs` |
| `package.json` | `index:refresh:coverage:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/index-refresh-coverage.mjs --check` |
| `package.json` | `index:refresh:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/refresh-indexes.mjs --dry-run` |
| `package.json` | `index:reports:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/refresh-index-reports.mjs` |
| `package.json` | `index:reports:refresh:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/refresh-index-reports.mjs --check` |
| `package.json` | `index:site` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/site-page-index.mjs` |
| `package.json` | `index:site:builder-matrix` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/site-creative-builder-matrix.mjs` |
| `package.json` | `index:sql:filename-guard` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-port-app-filename-guard.mjs --write` |
| `package.json` | `index:sql:ownership` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs --write --strict-triggers` |
| `package.json` | `index:sql:phase1` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --write` |
| `package.json` | `index:sql:phase1:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --check` |
| `package.json` | `index:sql:phase2` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --phase2 --write` |
| `package.json` | `index:sql:phase2:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --phase2 --check` |
| `package.json` | `install:app-shell` | maintenance | bun | unknown | unclassified; inspect before running | `WA_AAS_INSTALL_TARGET=app-shell BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --cwd apps/app-shell-app/src/app` |
| `package.json` | `integrate:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/dev/integrate-refresh.mjs` |
| `package.json` | `launcher:build:win` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run --cwd server-launcher/src/app build:win` |
| `package.json` | `launcher:dev` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run --cwd server-launcher/src/app dev` |
| `package.json` | `launcher:logs:summary` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/dev/summarize-server-launcher-log.mjs` |
| `package.json` | `launcher:smoke` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run --cwd server-launcher/src/app test && bun test scripts/dev/launcher-delivery-checks.test.ts scripts/dev/summarize-server-launcher...` |
| `package.json` | `launcher:smoke:win` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/dev/smoke-server-launcher-package.mjs --expect-artifacts` |
| `package.json` | `lint` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs lint --continue=always` |
| `package.json` | `lint:apps` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/quality/lint-all-apps.mjs` |
| `package.json` | `lint:apps:a11y` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/quality/lint-all-apps.mjs --a11y` |
| `package.json` | `master:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/master-refresh.mjs` |
| `package.json` | `master:refresh:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/master-refresh.mjs --check` |
| `package.json` | `master:refresh:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/master-refresh.mjs --dry-run` |
| `package.json` | `memory:organize` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/memory-organize.mjs` |
| `package.json` | `memory:organize:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/memory-organize.mjs --dry-run` |
| `package.json` | `memory:organize:test` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node --test apps/app-shell-app/platform-ops/scripts/quality/memory-organize.test.mjs` |
| `package.json` | `memory:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/project-management/project-mangement-service/memory-refresh/src/index.js` |
| `package.json` | `memory:refresh:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install services/project-management/project-mangement-service/memory-refresh/src/index.js --dry-run` |
| `package.json` | `nuke:caches` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/nuke-caches.ts` |
| `package.json` | `nuke:caches:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/nuke-caches.ts --dry-run` |
| `package.json` | `pm:scrolls:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/scrolls-sync.mjs` |
| `package.json` | `pm:scrolls:refresh:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/scrolls-sync.mjs --dry-run` |
| `package.json` | `preinstall` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/dev/guard-root-install.mjs` |
| `package.json` | `project-workflow:catalog:golden` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun run --cwd apps/app-shell-app/contracts/projects catalog:golden:write` |
| `package.json` | `project-workflow:catalog:golden:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/contracts/projects catalog:golden:check` |
| `package.json` | `project-workflow:templates:golden` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun run --cwd apps/app-shell-app/contracts/projects templates:golden:write` |
| `package.json` | `project-workflow:templates:golden:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/contracts/projects templates:golden:check` |
| `package.json` | `providers:consent:check` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node scripts/quality/provider-consent-guard.mjs` |
| `package.json` | `providers:consent:test` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node --test scripts/quality/provider-consent-guard.test.mjs` |
| `package.json` | `qa` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/run-qa.mjs` |
| `package.json` | `qa:app` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/run-app-qa.mjs` |
| `package.json` | `qa:fast` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/run-qa-fast.mjs` |
| `package.json` | `quality:accessible-tokens` | maintenance | bun | unknown | unclassified; inspect before running | `bun apps/app-shell-app/platform-ops/scripts/quality/check-accessible-tokens.mjs` |
| `package.json` | `quality:app-command-registry` | maintenance | node | unknown | unclassified; inspect before running | `node services/App-Shell/app-shell-guards/check-app-command-registry.mjs` |
| `package.json` | `quality:app-shell-data` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-app-shell-data-readiness.mjs` |
| `package.json` | `quality:app-style-contracts` | maintenance | node | unknown | unclassified; inspect before running | `node services/App-Shell/app-style-contracts/check-app-style-contracts.mjs` |
| `package.json` | `quality:boundaries:stale` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/quality/check-boundaries-stale.mjs` |
| `package.json` | `quality:boundaries:stale:check` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node scripts/quality/check-boundaries-stale.mjs --check` |
| `package.json` | `quality:boundaries:stale:write` | maintenance | node | destructive | deploys, provisions, applies migrations, imports, or mutates data | `node scripts/quality/check-boundaries-stale.mjs --write` |
| `package.json` | `quality:build-cache-plan` | maintenance | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/check-build-time-plan.mjs` |
| `package.json` | `quality:crm-conversation-tree` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-crm-conversation-tree-automation.mjs` |
| `package.json` | `quality:crm-launch` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-crm-launch-readiness.mjs` |
| `package.json` | `quality:crm-projects-data` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.mjs` |
| `package.json` | `quality:design-tokens` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens -- --check --fail-on-debt` |
| `package.json` | `quality:postgres-only-app-data` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/check-postgres-only-app-data.mjs` |
| `package.json` | `quality:projects-route-ownership` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/project-management-app/scripts/quality/check-route-ownership-parity.mjs` |
| `package.json` | `quality:public-routes:audit` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/audit-public-routes.mjs` |
| `package.json` | `quality:registry-drift` | maintenance | node | unknown | unclassified; inspect before running | `node services/App-Shell/app-shell-guards/check-registry-drift.mjs` |
| `package.json` | `quality:root-build-warnings` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/root-build-warning-summary.mjs` |
| `package.json` | `quality:scripts:inventory` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/script-inventory.mjs` |
| `package.json` | `quality:scripts:inventory:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/quality/script-inventory.mjs --check` |
| `package.json` | `quality:scripts:inventory:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/quality/script-inventory.mjs --write` |
| `package.json` | `quality:shell` | maintenance | bun | unknown | unclassified; inspect before running | `bun run quality:shell-boundaries && bun run quality:shell-cross-app && bun run quality:shell-manifest && bun run quality:shell-css && bun...` |
| `package.json` | `quality:shell-boundaries` | maintenance | node | unknown | unclassified; inspect before running | `node services/App-Shell/app-shell-guards/check-app-shell-boundaries.mjs` |
| `package.json` | `quality:shell-cross-app` | maintenance | node | unknown | unclassified; inspect before running | `node services/App-Shell/app-shell-guards/check-cross-app-dependencies.mjs` |
| `package.json` | `quality:shell-css` | maintenance | node | unknown | unclassified; inspect before running | `node services/App-Shell/app-shell-guards/check-css-ownership.mjs` |
| `package.json` | `quality:shell-manifest` | maintenance | node | unknown | unclassified; inspect before running | `node services/App-Shell/app-shell-guards/check-subapp-manifest.mjs` |
| `package.json` | `quality:shell-registry` | maintenance | bun | unknown | unclassified; inspect before running | `bun run quality:app-command-registry && bun run quality:registry-drift` |
| `package.json` | `quality:shell-routes` | maintenance | mixed:bun+node | unknown | unclassified; inspect before running | `node services/App-Shell/app-shell-guards/check-route-generation.mjs && bun --no-install services/App-Shell/app-shell-guards/check-top-lev...` |
| `package.json` | `repo:run` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/root-command-runner.mjs` |
| `package.json` | `repo:run:list` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/root-command-runner.mjs --list` |
| `package.json` | `report:ds-handrolled` | maintenance | node | unknown | unclassified; inspect before running | `node apps/app-shell-app/platform-ops/scripts/quality/report-ds-handrolled.mjs` |
| `package.json` | `report:master-chief` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/master-chief-report.mjs` |
| `package.json` | `report:master-chief:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/master-chief-report.mjs --check` |
| `package.json` | `roadmap` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/roadmap-status.mjs` |
| `package.json` | `route:index:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/route-index-master.mjs --check` |
| `package.json` | `route:index:check:all` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/route-index-master.mjs --check --all` |
| `package.json` | `route:index:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/route-index-master.mjs --dry-run` |
| `package.json` | `route:index:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/route-index-master.mjs` |
| `package.json` | `route:index:refresh:all` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/route-index-master.mjs --all` |
| `package.json` | `scrolls:sync` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/scrolls-sync.mjs` |
| `package.json` | `scrolls:sync:checklists` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/scrolls-sync.mjs --checklists` |
| `package.json` | `scrolls:sync:dry-run` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/scrolls-sync.mjs --dry-run` |
| `package.json` | `search:filters:inventory` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/repo/generate-search-local-filter-inventory.mjs` |
| `package.json` | `security:app-tool-entitlements` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-rbac-app-tool-entitlements.mjs` |
| `package.json` | `security:identity-surface` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-identity-surface.mjs` |
| `package.json` | `security:permission-catalog` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-permission-catalog.mjs` |
| `package.json` | `security:privileged-grants` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-elevated-access-policy.mjs` |
| `package.json` | `security:rbac` | maintenance | bun | unknown | unclassified; inspect before running | `bun run security:permission-catalog && bun run security:role-bundles && bun run security:identity-surface && bun run security:app-tool-en...` |
| `package.json` | `security:rls` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/check-rls-policy-coverage.mjs` |
| `package.json` | `security:role-bundles` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-role-bundle-permissions.mjs` |
| `package.json` | `security:sbom` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/generate-release-sbom.mjs` |
| `package.json` | `security:secrets` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-secret-hygiene.mjs` |
| `package.json` | `site:breakdown` | feature | bun | unknown | unclassified; inspect before running | `bun services/App-Shell/scripts/tools/site-breakdown.mjs` |
| `package.json` | `site:jobs` | feature | bun | unknown | unclassified; inspect before running | `bun services/App-Shell/scripts/tools/site-jobs.mjs` |
| `package.json` | `site:leadcarvan:test` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd sites/leadcarvan test` |
| `package.json` | `site:locations` | feature | bun | unknown | unclassified; inspect before running | `bun services/App-Shell/scripts/tools/site-locations.mjs` |
| `package.json` | `site:people` | feature | bun | unknown | unclassified; inspect before running | `bun services/App-Shell/scripts/tools/site-people.mjs` |
| `package.json` | `sites:docker:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/sites-local-docker-cutover.mjs check` |
| `package.json` | `sites:docker:clean-builds` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/dev/sites-local-docker-cutover.mjs clean-builds` |
| `package.json` | `sites:docker:down` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/dev/sites-local-docker-cutover.mjs down` |
| `package.json` | `sites:docker:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/dev/sites-local-docker-cutover.mjs refresh` |
| `package.json` | `sites:docker:smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/dev/sites-local-docker-cutover.mjs smoke` |
| `package.json` | `sites:docker:status` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/dev/sites-local-docker-cutover.mjs status` |
| `package.json` | `sites:docker:up` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/dev/sites-local-docker-cutover.mjs up` |
| `package.json` | `sites:starter:validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install sites/_starter-template/templates/registry/validate-starter-templates.mjs` |
| `package.json` | `skills:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/check-skill-health.mjs --strict` |
| `package.json` | `skills:check:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/check-skill-health.mjs --strict --write` |
| `package.json` | `skills:misfires` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/scan-skill-misfires.mjs --samples` |
| `package.json` | `skills:route` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/skill-router.mjs` |
| `package.json` | `skills:sync:codex` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install .agents/models/codex/sync-claude-skills.mjs` |
| `package.json` | `skills:sync:codex:check` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install .agents/models/codex/sync-claude-skills.mjs --check` |
| `package.json` | `sprint:update` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/sprint-update.mjs` |
| `package.json` | `sprint:update:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/sprint-update.mjs --check` |
| `package.json` | `sprint:update:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/sprint-update.mjs --dry-run` |
| `package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope all` |
| `package.json` | `start:all` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope all` |
| `package.json` | `start:apps-docker` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope all --apps-runtime docker` |
| `package.json` | `start:backend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope backend` |
| `package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope profile:production` |
| `package.json` | `start:frontend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope frontend` |
| `package.json` | `start:full` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope full` |
| `package.json` | `start:sites` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-sites.mjs` |
| `package.json` | `strategy:report:index` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/strategy-report-index.mjs` |
| `package.json` | `strategy:reroll` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/strategy-reroll.mjs` |
| `package.json` | `strategy:reroll:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/strategy-reroll.mjs --check` |
| `package.json` | `strategy:reroll:list` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/strategy-reroll.mjs --list` |
| `package.json` | `strategy:verify` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/strategy-verify.mjs` |
| `package.json` | `strategy:verify:strict` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/strategy-verify.mjs --strict` |
| `package.json` | `strategy:verify:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/strategy-verify.mjs --write` |
| `package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs test --continue=always` |
| `package.json` | `test:changed` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/testing/test-changed.mjs` |
| `package.json` | `test:e2e:projects` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts` |
| `package.json` | `test:e2e:projects:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts --headed` |
| `package.json` | `tools:airtable:fleet` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install tool/scripts/build-airtable-tool-fleet.mjs` |
| `package.json` | `tools:airtable:fleet:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install tool/scripts/build-airtable-tool-fleet.mjs --dry-run` |
| `package.json` | `tools:build-from-idea` | maintenance | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/tools/build-tool-from-idea.mjs` |
| `package.json` | `tools:create` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install tool/scripts/create-tool.mjs` |
| `package.json` | `tools:design` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install tool/scripts/design-airtable-tool-ux.mjs` |
| `package.json` | `tools:design:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install tool/scripts/design-airtable-tool-ux.mjs --all-airtable --check` |
| `package.json` | `tools:docker:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install tool/scripts/tools-local-docker-cutover.mjs check` |
| `package.json` | `tools:docker:down` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install tool/scripts/tools-local-docker-cutover.mjs down` |
| `package.json` | `tools:docker:smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install tool/scripts/tools-local-docker-cutover.mjs smoke` |
| `package.json` | `tools:docker:status` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install tool/scripts/tools-local-docker-cutover.mjs status` |
| `package.json` | `tools:docker:up` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install tool/scripts/tools-local-docker-cutover.mjs up` |
| `package.json` | `tools:doctor` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install tool/scripts/tool-doctor.mjs` |
| `package.json` | `tools:event-management` | feature | bun | unknown | unclassified; inspect before running | `bun apps/app-shell-app/tool/event-management/serve.mjs` |
| `package.json` | `tools:ideas` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/tools/build-tool-from-idea.mjs --list` |
| `package.json` | `tools:index` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/tools/tools-index.mjs` |
| `package.json` | `tools:index:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/tools/tools-index.mjs --check` |
| `package.json` | `tools:tokens:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install tool/scripts/vendor-ds-tokens.mjs --check` |
| `package.json` | `tools:tokens:sync` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install tool/scripts/vendor-ds-tokens.mjs --write` |

### server-launcher (373)

| Package | Script | Purpose | Runner | Class | Reason | Command |
| --- | --- | --- | --- | --- | --- | --- |
| `server-launcher/launch/apps/Browser/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `server-launcher/launch/apps/Browser/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `server-launcher/launch/apps/Browser/package.json` | `p0:check` | maintenance | bun | heavy | build, e2e, or full QA command | `bun run typecheck && bun run build && bun run rust:check && bun run rust:test` |
| `server-launcher/launch/apps/Browser/package.json` | `rust:check` | maintenance | native | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `cargo check --manifest-path rust-shell/Cargo.toml` |
| `server-launcher/launch/apps/Browser/package.json` | `rust:test` | maintenance | native | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `cargo test --manifest-path rust-shell/Cargo.toml` |
| `server-launcher/launch/apps/Browser/package.json` | `typecheck` | maintenance | framework | unknown | unclassified; inspect before running | `tsc -p tsconfig.json --noEmit` |
| `server-launcher/launch/apps/OS/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `server-launcher/launch/apps/OS/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `server-launcher/launch/cloudflare/workers/edge-router/package.json` | `deploy` | maintenance | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `wrangler deploy` |
| `server-launcher/launch/cloudflare/workers/edge-router/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `wrangler dev` |
| `server-launcher/launch/cloudflare/workers/edge-router/package.json` | `sync:motion-system` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/sync-motion-system-r2.mjs` |
| `server-launcher/launch/cloudflare/workers/edge-router/package.json` | `test` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `vitest run` |
| `server-launcher/launch/cloudflare/workers/edge-router/package.json` | `test:watch` | development | framework | service | starts a long-running server or dev runtime | `vitest` |
| `server-launcher/launch/cloudflare/workers/edge-router/package.json` | `typecheck` | maintenance | framework | unknown | unclassified; inspect before running | `tsc --noEmit` |
| `server-launcher/launch/cloudflare/workers/turnstile-siteverify/package.json` | `deploy` | maintenance | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `wrangler deploy --config wrangler.jsonc` |
| `server-launcher/launch/cloudflare/workers/turnstile-siteverify/package.json` | `deploy:production` | maintenance | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `wrangler deploy --config wrangler.jsonc --env production` |
| `server-launcher/launch/cloudflare/workers/turnstile-siteverify/package.json` | `deploy:staging` | maintenance | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `wrangler deploy --config wrangler.jsonc --env staging` |
| `server-launcher/launch/cloudflare/workers/turnstile-siteverify/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `wrangler dev --config wrangler.jsonc` |
| `server-launcher/launch/cloudflare/workers/turnstile-siteverify/package.json` | `secret:set` | maintenance | framework | unknown | unclassified; inspect before running | `wrangler secret put TURNSTILE_SECRET --config wrangler.jsonc` |
| `server-launcher/launch/cloudflare/workers/turnstile-siteverify/package.json` | `typecheck` | maintenance | framework | unknown | unclassified; inspect before running | `tsc --noEmit` |
| `server-launcher/launch/package.json` | `agent:hardening` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/agent-hardening-check.cjs` |
| `server-launcher/launch/package.json` | `audit:design-tokens` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens` |
| `server-launcher/launch/package.json` | `audit:design-tokens:experience` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens:experience` |
| `server-launcher/launch/package.json` | `backup:scheduled` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/scheduled-main-postgres-backup.mjs` |
| `server-launcher/launch/package.json` | `backup:scheduled:plan` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/scheduled-main-postgres-backup.mjs --plan` |
| `server-launcher/launch/package.json` | `backup:scheduled:verify` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/scheduled-main-postgres-backup.mjs --verify-latest` |
| `server-launcher/launch/package.json` | `backup:verify` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/verify-main-postgres-backup.mjs` |
| `server-launcher/launch/package.json` | `bill-boy` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/bill-boy/src/index.js` |
| `server-launcher/launch/package.json` | `bill-boy:bill` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/bill-boy/src/index.js bill` |
| `server-launcher/launch/package.json` | `bill-boy:preview` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/bill-boy/src/index.js preview` |
| `server-launcher/launch/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope all` |
| `server-launcher/launch/package.json` | `build:all` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope all` |
| `server-launcher/launch/package.json` | `build:all-apps` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:all-apps` |
| `server-launcher/launch/package.json` | `build:app-shell` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:app-shell` |
| `server-launcher/launch/package.json` | `build:backend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope backend` |
| `server-launcher/launch/package.json` | `build:backend:ci` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope backend` |
| `server-launcher/launch/package.json` | `build:cache-report` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/dev/capture-build-cache-reports.mjs` |
| `server-launcher/launch/package.json` | `build:chat` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:chat` |
| `server-launcher/launch/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope profile:production` |
| `server-launcher/launch/package.json` | `build:creative` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:creative` |
| `server-launcher/launch/package.json` | `build:crm` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:crm` |
| `server-launcher/launch/package.json` | `build:crm-frontend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:crm-frontend` |
| `server-launcher/launch/package.json` | `build:e2e:offline` | development | bun | heavy | build, e2e, or full QA command | `bun run build:frontend:ci` |
| `server-launcher/launch/package.json` | `build:finance` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:finance` |
| `server-launcher/launch/package.json` | `build:front-end` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:front-end` |
| `server-launcher/launch/package.json` | `build:frontend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope frontend` |
| `server-launcher/launch/package.json` | `build:frontend:ci` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env ci --scope frontend` |
| `server-launcher/launch/package.json` | `build:full` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope full` |
| `server-launcher/launch/package.json` | `build:legal` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:legal` |
| `server-launcher/launch/package.json` | `build:linode` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope profile:production` |
| `server-launcher/launch/package.json` | `build:linode:backend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope backend` |
| `server-launcher/launch/package.json` | `build:linode:frontend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope frontend` |
| `server-launcher/launch/package.json` | `build:linode:packages` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env release --scope packages` |
| `server-launcher/launch/package.json` | `build:local` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope all` |
| `server-launcher/launch/package.json` | `build:local:backend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope backend` |
| `server-launcher/launch/package.json` | `build:local:frontend` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope frontend` |
| `server-launcher/launch/package.json` | `build:local:packages` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --env local --scope packages` |
| `server-launcher/launch/package.json` | `build:measure` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/dev/measure-build-times.mjs` |
| `server-launcher/launch/package.json` | `build:mobile` | development | bun | heavy | build, e2e, or full QA command | `bun run --cwd apps/app-shell-app/mobile-app/src/app build` |
| `server-launcher/launch/package.json` | `build:model-management` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:model-management` |
| `server-launcher/launch/package.json` | `build:next` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:next` |
| `server-launcher/launch/package.json` | `build:packages` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope packages` |
| `server-launcher/launch/package.json` | `build:product` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:product` |
| `server-launcher/launch/package.json` | `build:production` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:production` |
| `server-launcher/launch/package.json` | `build:projects` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:projects` |
| `server-launcher/launch/package.json` | `build:sandbox` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:sandbox` |
| `server-launcher/launch/package.json` | `build:services` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope services` |
| `server-launcher/launch/package.json` | `build:success` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:success` |
| `server-launcher/launch/package.json` | `build:tech` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/dev/run-root-build.mjs --scope profile:tech` |
| `server-launcher/launch/package.json` | `campaign:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/campaign/page-view.mjs` |
| `server-launcher/launch/package.json` | `changed` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/testing/test-changed.mjs` |
| `server-launcher/launch/package.json` | `changed:build` | maintenance | bun | heavy | build, e2e, or full QA command | `bun scripts/testing/test-changed.mjs --tasks lint,check-types,build` |
| `server-launcher/launch/package.json` | `check-types` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always` |
| `server-launcher/launch/package.json` | `check-types:backend` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --filter=chat-gateway` |
| `server-launcher/launch/package.json` | `check-types:chat` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=chat-app` |
| `server-launcher/launch/package.json` | `check-types:creative` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=creative-app` |
| `server-launcher/launch/package.json` | `check-types:crm` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=crm-tool` |
| `server-launcher/launch/package.json` | `check-types:finance` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=finance-app` |
| `server-launcher/launch/package.json` | `check-types:legal` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=legal-app` |
| `server-launcher/launch/package.json` | `check-types:mobile` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/mobile-app/src/app check-types` |
| `server-launcher/launch/package.json` | `check-types:next` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=app-shell-app` |
| `server-launcher/launch/package.json` | `check-types:product` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=product-app` |
| `server-launcher/launch/package.json` | `check-types:projects` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=project-management` |
| `server-launcher/launch/package.json` | `check-types:sandbox` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=sandbox` |
| `server-launcher/launch/package.json` | `check-types:success` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=customer-success` |
| `server-launcher/launch/package.json` | `check-types:tech` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs check-types --continue=always --filter=tech` |
| `server-launcher/launch/package.json` | `check:projects-launch-readiness` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/quality/check-projects-launch-readiness.mjs` |
| `server-launcher/launch/package.json` | `check:repo-structure` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/check-repo-structure.mjs` |
| `server-launcher/launch/package.json` | `checklist:codex` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --write --spawn-terminals` |
| `server-launcher/launch/package.json` | `checklist:codex:plan` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --write` |
| `server-launcher/launch/package.json` | `checklist:codex:usage` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-snapshot.js --write` |
| `server-launcher/launch/package.json` | `checklists:claude:haiku45` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile haiku45` |
| `server-launcher/launch/package.json` | `checklists:claude:haiku45:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile haiku45 --reserve` |
| `server-launcher/launch/package.json` | `checklists:claude:models` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile all` |
| `server-launcher/launch/package.json` | `checklists:claude:opus48` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile opus48` |
| `server-launcher/launch/package.json` | `checklists:claude:opus48:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile opus48 --reserve` |
| `server-launcher/launch/package.json` | `checklists:claude:sonnet46` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile sonnet46` |
| `server-launcher/launch/package.json` | `checklists:claude:sonnet46:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js --write --profile sonnet46 --reserve` |
| `server-launcher/launch/package.json` | `checklists:codex` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --write --spawn-terminals` |
| `server-launcher/launch/package.json` | `checklists:codex:plan` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --write` |
| `server-launcher/launch/package.json` | `checklists:codex:usage` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-snapshot.js --write` |
| `server-launcher/launch/package.json` | `checklists:codex55` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex55-usage-throttle.js --write --profile all` |
| `server-launcher/launch/package.json` | `checklists:codex55:high` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex55-usage-throttle.js --write --profile high` |
| `server-launcher/launch/package.json` | `checklists:codex55:high:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex55-usage-throttle.js --write --profile high --reserve` |
| `server-launcher/launch/package.json` | `checklists:codex55:med` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex55-usage-throttle.js --write --profile med` |
| `server-launcher/launch/package.json` | `checklists:codex55:med:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex55-usage-throttle.js --write --profile med --reserve` |
| `server-launcher/launch/package.json` | `checklists:codex55:xhigh` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex55-usage-throttle.js --write --profile xhigh` |
| `server-launcher/launch/package.json` | `checklists:codex55:xhigh:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex55-usage-throttle.js --write --profile xhigh --reserve` |
| `server-launcher/launch/package.json` | `checklists:daily` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js` |
| `server-launcher/launch/package.json` | `checklists:daily:spawn` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js --write --spawn-terminals` |
| `server-launcher/launch/package.json` | `checklists:daily:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js --write` |
| `server-launcher/launch/package.json` | `checklists:delegate` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/plan-markdown-work.js` |
| `server-launcher/launch/package.json` | `checklists:delegate:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/plan-markdown-work.js --write` |
| `server-launcher/launch/package.json` | `checklists:forecast:tasks` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/forecast-tasks.js` |
| `server-launcher/launch/package.json` | `checklists:forecast:work` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/forecast-work.js` |
| `server-launcher/launch/package.json` | `checklists:forecast:work:spawn` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/forecast-work.js --write --spawn-terminal` |
| `server-launcher/launch/package.json` | `checklists:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/project-management/project-mangement-service/checklist-refresh/src/index.js` |
| `server-launcher/launch/package.json` | `checklists:refresh:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install services/project-management/project-mangement-service/checklist-refresh/src/index.js --dry-run` |
| `server-launcher/launch/package.json` | `checklists:spark53` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/spark53-usage-throttle.js --write` |
| `server-launcher/launch/package.json` | `checklists:spark53:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/spark53-usage-throttle.js --write --reserve` |
| `server-launcher/launch/package.json` | `checklists:verify` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/project-management/project-mangement-service/checklist-refresh/src/verify.js` |
| `server-launcher/launch/package.json` | `code:pipeline` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/project-management/project-mangement-service/code-pipeline/src/index.js` |
| `server-launcher/launch/package.json` | `code:pipeline:spend` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/project-management/project-mangement-service/code-pipeline/src/index.js spend` |
| `server-launcher/launch/package.json` | `code:pipeline:usage` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/project-management/project-mangement-service/code-pipeline/scripts/print-token-usage.js` |
| `server-launcher/launch/package.json` | `cold:backup` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backup-cold-data.mjs` |
| `server-launcher/launch/package.json` | `cold:down` | maintenance | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `docker compose stop cold-postgres` |
| `server-launcher/launch/package.json` | `cold:up` | maintenance | native | unknown | unclassified; inspect before running | `docker compose up -d cold-postgres` |
| `server-launcher/launch/package.json` | `company:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/company/page-view.mjs` |
| `server-launcher/launch/package.json` | `contact:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/contact/page-view.mjs` |
| `server-launcher/launch/package.json` | `crm:e2e:stack` | feature | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/run-crm-e2e-stack.mjs` |
| `server-launcher/launch/package.json` | `db:crm:smoke` | feature | bun | unknown | unclassified; inspect before running | `bun apps/app-shell-app/platform-ops/scripts/db/crm-schema-smoke.mjs` |
| `server-launcher/launch/package.json` | `db:data-authority` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/check-data-authority.mjs` |
| `server-launcher/launch/package.json` | `db:docker:migrate` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs migrate` |
| `server-launcher/launch/package.json` | `db:flyway` | feature | bun | unknown | unclassified; inspect before running | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs` |
| `server-launcher/launch/package.json` | `db:flyway:info` | feature | bun | unknown | unclassified; inspect before running | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs info` |
| `server-launcher/launch/package.json` | `db:flyway:validate` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs validate` |
| `server-launcher/launch/package.json` | `db:local:apply` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun apps/app-shell-app/platform-ops/scripts/db/apply-local-data-targets.mjs` |
| `server-launcher/launch/package.json` | `db:migrations:doctor` | feature | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs` |
| `server-launcher/launch/package.json` | `db:migrations:smoke` | feature | bun | unknown | unclassified; inspect before running | `bun apps/app-shell-app/platform-ops/scripts/db/flyway-smoke.mjs` |
| `server-launcher/launch/package.json` | `db:migrations:source-check` | feature | bun | unknown | unclassified; inspect before running | `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs --source-only --compat` |
| `server-launcher/launch/package.json` | `db:schema:contracts` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/db/check-schema-model-contracts.mjs` |
| `server-launcher/launch/package.json` | `db:schema:generate` | feature | bun | unknown | unclassified; inspect before running | `bun apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` |
| `server-launcher/launch/package.json` | `db:schema:sync` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun apps/app-shell-app/platform-ops/scripts/db/sync-schema-packs.mjs` |
| `server-launcher/launch/package.json` | `db:sql:docker-connectivity` | feature | bun | unknown | unclassified; inspect before running | `bun apps/app-shell-app/platform-ops/scripts/db/sql-docker-connectivity.mjs` |
| `server-launcher/launch/package.json` | `db:sql:naming-guard` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-port-app-filename-guard.mjs` |
| `server-launcher/launch/package.json` | `db:sql:ownership-guard` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs --strict-triggers` |
| `server-launcher/launch/package.json` | `deploy:cloudflare` | maintenance | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bash apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-frontend.sh` |
| `server-launcher/launch/package.json` | `deploy:linode` | maintenance | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bash apps/app-shell-app/platform-ops/scripts/deploy/deploy-linode.sh` |
| `server-launcher/launch/package.json` | `design:breakpoint-verify` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/creative/creative-service/design-pipeline/src/index.js breakpoint-verify` |
| `server-launcher/launch/package.json` | `design:class-agent` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/creative/creative-service/design-pipeline/src/index.js class-agent` |
| `server-launcher/launch/package.json` | `design:pipeline` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/creative/creative-service/design-pipeline/src/index.js` |
| `server-launcher/launch/package.json` | `design:sandbox-micro-agent` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/creative/creative-service/design-pipeline/src/index.js sandbox-micro-agent` |
| `server-launcher/launch/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope full --frontend-fallback auto` |
| `server-launcher/launch/package.json` | `dev:all` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto` |
| `server-launcher/launch/package.json` | `dev:all-apps` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile all-apps` |
| `server-launcher/launch/package.json` | `dev:all:fast` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto --skip-build` |
| `server-launcher/launch/package.json` | `dev:all:force` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto --force-build` |
| `server-launcher/launch/package.json` | `dev:app-shell` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile app-shell` |
| `server-launcher/launch/package.json` | `dev:apps:all` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile all-apps` |
| `server-launcher/launch/package.json` | `dev:apps:prod` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install run dev:projects` |
| `server-launcher/launch/package.json` | `dev:apps:test` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-dev-stack.mjs --profile sandbox` |
| `server-launcher/launch/package.json` | `dev:backend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --backend-only` |
| `server-launcher/launch/package.json` | `dev:backend:deps` | development | native | service | starts a long-running server or dev runtime | `docker compose -f launch/compose.yaml --profile platform up -d` |
| `server-launcher/launch/package.json` | `dev:cache:clean` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/cache-clean.mjs` |
| `server-launcher/launch/package.json` | `dev:chat` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus chat --start` |
| `server-launcher/launch/package.json` | `dev:creative` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus creative --start` |
| `server-launcher/launch/package.json` | `dev:crm` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus crm --start` |
| `server-launcher/launch/package.json` | `dev:crm-frontend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile crm-frontend` |
| `server-launcher/launch/package.json` | `dev:doctor` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/doctor-machine.mjs` |
| `server-launcher/launch/package.json` | `dev:fast` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope full --frontend-fallback auto --skip-build` |
| `server-launcher/launch/package.json` | `dev:finance` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus finance --start` |
| `server-launcher/launch/package.json` | `dev:focus` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/focus-workspace.mjs` |
| `server-launcher/launch/package.json` | `dev:front-end` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus front-end --start` |
| `server-launcher/launch/package.json` | `dev:frontend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-dev-stack.mjs --profile frontend` |
| `server-launcher/launch/package.json` | `dev:full` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile full --frontend-fallback auto` |
| `server-launcher/launch/package.json` | `dev:full-cycle` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope all --frontend-fallback auto --force-build` |
| `server-launcher/launch/package.json` | `dev:legal` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus legal --start` |
| `server-launcher/launch/package.json` | `dev:linode` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/dev-with-linode-backend.mjs --skip-build` |
| `server-launcher/launch/package.json` | `dev:linode:db` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/dev-with-linode-db.mjs` |
| `server-launcher/launch/package.json` | `dev:local` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --scope full --frontend-fallback auto` |
| `server-launcher/launch/package.json` | `dev:mobile` | development | bun | service | starts a long-running server or dev runtime | `bun run --cwd apps/app-shell-app/mobile-app/src/app dev` |
| `server-launcher/launch/package.json` | `dev:model-management` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile model-management` |
| `server-launcher/launch/package.json` | `dev:model-management-webapp` | development | bun | service | starts a long-running server or dev runtime | `bun run --cwd services/App-Shell/model-management/webApp dev` |
| `server-launcher/launch/package.json` | `dev:next` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile next` |
| `server-launcher/launch/package.json` | `dev:optimize` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/wsl-optimizer.mjs` |
| `server-launcher/launch/package.json` | `dev:ports:clear` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/clear-dev-ports.mjs` |
| `server-launcher/launch/package.json` | `dev:ports:clear:sh` | development | native | service | starts a long-running server or dev runtime | `bash scripts/dev/clear-dev-ports.sh` |
| `server-launcher/launch/package.json` | `dev:prepare` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/build-workspace.mjs prepare --scope profile:projects` |
| `server-launcher/launch/package.json` | `dev:prepare:backend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install run --cwd services/chat/chat-gateway prepare:dev` |
| `server-launcher/launch/package.json` | `dev:product` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus product --start` |
| `server-launcher/launch/package.json` | `dev:production` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-root-dev.mjs --profile production` |
| `server-launcher/launch/package.json` | `dev:projects` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus projects --start` |
| `server-launcher/launch/package.json` | `dev:remote` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/dev-with-linode-backend.mjs --skip-build` |
| `server-launcher/launch/package.json` | `dev:sandbox` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus sandbox --start` |
| `server-launcher/launch/package.json` | `dev:smoke` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/smoke-runtime.mjs` |
| `server-launcher/launch/package.json` | `dev:stack` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/run-dev-stack.mjs` |
| `server-launcher/launch/package.json` | `dev:success` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus success --start` |
| `server-launcher/launch/package.json` | `dev:tech` | development | bun | service | starts a long-running server or dev runtime | `bun run dev:focus tech --start` |
| `server-launcher/launch/package.json` | `dev:urls` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/print-urls.mjs` |
| `server-launcher/launch/package.json` | `dev:verify` | development | bun | service | starts a long-running server or dev runtime | `bun scripts/dev/verify-dev-stack.mjs` |
| `server-launcher/launch/package.json` | `docker:crm:backfill` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-docker-crm-data.mjs` |
| `server-launcher/launch/package.json` | `docker:crm:backfill:ct-medspas` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-connecticut-medspa-companies.mjs` |
| `server-launcher/launch/package.json` | `docker:crm:backfill:solar-installers` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/dev/backfill-solar-installer-companies.mjs` |
| `server-launcher/launch/package.json` | `docker:dev` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run --cwd apps/app-shell-app/src/app docker:dev` |
| `server-launcher/launch/package.json` | `docker:down` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun run --cwd apps/app-shell-app/src/app docker:down` |
| `server-launcher/launch/package.json` | `docker:projects` | maintenance | native | unknown | unclassified; inspect before running | `docker compose -f launch/compose.yaml --profile platform --profile backend --profile subapps up --build project-management` |
| `server-launcher/launch/package.json` | `e2e:offline:serve` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run build:e2e:offline && bun run start:e2e:offline` |
| `server-launcher/launch/package.json` | `email:send-test` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun scripts/dev/send-test-email.mjs` |
| `server-launcher/launch/package.json` | `email:send-warmup` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun scripts/dev/send-warmup-email.mjs` |
| `server-launcher/launch/package.json` | `env:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/environment/check-env-contract.mjs` |
| `server-launcher/launch/package.json` | `env:doctor` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/environment/env-doctor.mjs` |
| `server-launcher/launch/package.json` | `env:generate` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/environment/generate-env-contracts.mjs --write` |
| `server-launcher/launch/package.json` | `env:generate:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/environment/generate-env-contracts.mjs --check` |
| `server-launcher/launch/package.json` | `env:probe` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/environment/probe-env-presence.mjs` |
| `server-launcher/launch/package.json` | `env:run` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/environment/run-with-env.mjs` |
| `server-launcher/launch/package.json` | `events:down` | maintenance | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `docker compose stop redpanda` |
| `server-launcher/launch/package.json` | `events:up` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/dev/start-redpanda.mjs` |
| `server-launcher/launch/package.json` | `front:man` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/front-man/src/index.js` |
| `server-launcher/launch/package.json` | `front:man:optimize` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/front-man/src/index.js optimize` |
| `server-launcher/launch/package.json` | `front:man:report` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/front-man/src/index.js report` |
| `server-launcher/launch/package.json` | `hot:down` | maintenance | native | destructive | deploys, provisions, applies migrations, imports, or mutates data | `docker compose stop hot-redis` |
| `server-launcher/launch/package.json` | `hot:up` | maintenance | native | unknown | unclassified; inspect before running | `docker compose up -d hot-redis` |
| `server-launcher/launch/package.json` | `import:packs` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun apps/app-shell-app/platform-ops/scripts/import/run-import-packs.mjs` |
| `server-launcher/launch/package.json` | `install:app-shell` | maintenance | bun | unknown | unclassified; inspect before running | `WA_AAS_INSTALL_TARGET=app-shell BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --cwd apps/app-shell-app/src/app` |
| `server-launcher/launch/package.json` | `language:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/language/page-view.mjs` |
| `server-launcher/launch/package.json` | `launch:linode:vm` | maintenance | native | unknown | unclassified; inspect before running | `bash apps/app-shell-app/platform-ops/scripts/deploy/launch-linode-vm.sh` |
| `server-launcher/launch/package.json` | `lint` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/dev/run-turbo-task.mjs lint --continue=always` |
| `server-launcher/launch/package.json` | `location:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/location/page-view.mjs` |
| `server-launcher/launch/package.json` | `media:management` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/creative/creative-service/media-management/src/index.js` |
| `server-launcher/launch/package.json` | `memory:refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/project-management/project-mangement-service/memory-refresh/src/index.js` |
| `server-launcher/launch/package.json` | `memory:refresh:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install services/project-management/project-mangement-service/memory-refresh/src/index.js --dry-run` |
| `server-launcher/launch/package.json` | `migration:import-packs` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun apps/app-shell-app/platform-ops/scripts/import/run-import-packs.mjs` |
| `server-launcher/launch/package.json` | `migration:schema-packs` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` |
| `server-launcher/launch/package.json` | `mobile:android` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd apps/app-shell-app/mobile-app/src/app android` |
| `server-launcher/launch/package.json` | `mobile:ios` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd apps/app-shell-app/mobile-app/src/app ios` |
| `server-launcher/launch/package.json` | `mobile:web` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd apps/app-shell-app/mobile-app/src/app web` |
| `server-launcher/launch/package.json` | `offer:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/offer/page-view.mjs` |
| `server-launcher/launch/package.json` | `pins:linode` | maintenance | native | networked | likely reaches external services, crawls, sends, or tunnels | `bash apps/app-shell-app/platform-ops/scripts/deploy/fetch-linode-pins.sh` |
| `server-launcher/launch/package.json` | `preflight:linode` | maintenance | native | unknown | unclassified; inspect before running | `bash apps/app-shell-app/platform-ops/scripts/deploy/linode-preflight.sh` |
| `server-launcher/launch/package.json` | `preinstall` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install apps/app-shell-app/platform-ops/scripts/dev/guard-root-install.mjs` |
| `server-launcher/launch/package.json` | `property:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/property/page-view.mjs` |
| `server-launcher/launch/package.json` | `push:linode:updates` | maintenance | native | unknown | unclassified; inspect before running | `bash apps/app-shell-app/platform-ops/scripts/deploy/push-linode-updates.sh` |
| `server-launcher/launch/package.json` | `qa` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/run-qa.mjs` |
| `server-launcher/launch/package.json` | `qa:app` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/run-app-qa.mjs` |
| `server-launcher/launch/package.json` | `qa:fast` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/run-qa-fast.mjs` |
| `server-launcher/launch/package.json` | `qa:frontend` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/dev/qa-frontend-stack.mjs` |
| `server-launcher/launch/package.json` | `qa:frontend:full` | development | bun | heavy | build, e2e, or full QA command | `bun scripts/dev/qa-frontend-stack.mjs --with-backend` |
| `server-launcher/launch/package.json` | `qa:live` | development | bun | heavy | build, e2e, or full QA command | `bun run qa --skip-build --live` |
| `server-launcher/launch/package.json` | `quality:accessible-tokens` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-accessible-tokens.mjs` |
| `server-launcher/launch/package.json` | `quality:app-service-boundaries` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-app-service-boundaries.mjs` |
| `server-launcher/launch/package.json` | `quality:app-shell-data` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-app-shell-data-readiness.mjs` |
| `server-launcher/launch/package.json` | `quality:app-style-contracts` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/app-style-contracts/check-app-style-contracts.mjs` |
| `server-launcher/launch/package.json` | `quality:asset-storage` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-asset-storage.mjs` |
| `server-launcher/launch/package.json` | `quality:asset-storage:public-readiness` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/report-public-asset-readiness.mjs` |
| `server-launcher/launch/package.json` | `quality:asset-storage:report` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/report-asset-storage.mjs` |
| `server-launcher/launch/package.json` | `quality:backend-actions` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-backend-action-inventory.mjs` |
| `server-launcher/launch/package.json` | `quality:backend-boundaries` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-backend-boundaries.mjs` |
| `server-launcher/launch/package.json` | `quality:build-cache-plan` | maintenance | bun | heavy | build, e2e, or full QA command | `bun scripts/quality/check-build-time-plan.mjs` |
| `server-launcher/launch/package.json` | `quality:content-schemas` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-content-schemas.mjs` |
| `server-launcher/launch/package.json` | `quality:content-schemas:changelog` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/content-schema-changelog.mjs --write` |
| `server-launcher/launch/package.json` | `quality:content-schemas:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/check-content-schemas.mjs --write` |
| `server-launcher/launch/package.json` | `quality:contracts` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun --no-install scripts/quality/validate-chat-webhook-contract.mjs` |
| `server-launcher/launch/package.json` | `quality:crm-e2e` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-crm-end-to-end.mjs` |
| `server-launcher/launch/package.json` | `quality:crm-e2e-stack` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/run-crm-e2e-stack.mjs` |
| `server-launcher/launch/package.json` | `quality:crm-launch` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-crm-launch-readiness.mjs` |
| `server-launcher/launch/package.json` | `quality:design-tokens` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens -- --check --fail-on-debt` |
| `server-launcher/launch/package.json` | `quality:device-surfaces` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-device-surfaces.mjs` |
| `server-launcher/launch/package.json` | `quality:endpoints` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-backend-sitemap.mjs --fail-on-drift` |
| `server-launcher/launch/package.json` | `quality:finance-card-runtime` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/check-finance-card-runtime-proof.mjs` |
| `server-launcher/launch/package.json` | `quality:git:clean` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-git-hygiene.mjs` |
| `server-launcher/launch/package.json` | `quality:github-actions` | maintenance | native | networked | likely reaches external services, crawls, sends, or tunnels | `docker run --rm -v "$PWD:/repo" --workdir /repo rhysd/actionlint@sha256:b1934ee5f1c509618f2508e6eb47ee0d3520686341fec936f3b79331f9315667 ...` |
| `server-launcher/launch/package.json` | `quality:github-actions:required-checks` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun --no-install scripts/quality/check-github-actions-required-checks.mjs` |
| `server-launcher/launch/package.json` | `quality:github-actions:runtime` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun --no-install scripts/quality/report-github-actions-runtime.mjs` |
| `server-launcher/launch/package.json` | `quality:json-files:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/check-objects.mjs` |
| `server-launcher/launch/package.json` | `quality:memory` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-memory.mjs` |
| `server-launcher/launch/package.json` | `quality:objects:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/quality/check-objects.mjs` |
| `server-launcher/launch/package.json` | `quality:package-build-policy` | maintenance | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/quality/check-package-build-policy.mjs` |
| `server-launcher/launch/package.json` | `quality:packages` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-package-inventory.mjs` |
| `server-launcher/launch/package.json` | `quality:packages:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/check-package-inventory.mjs --write` |
| `server-launcher/launch/package.json` | `quality:readmes` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-readmes.mjs` |
| `server-launcher/launch/package.json` | `quality:readmes:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/quality/check-readmes.mjs --write` |
| `server-launcher/launch/package.json` | `quality:responsive:smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/smoke-subapp-responsive.mjs` |
| `server-launcher/launch/package.json` | `quality:routes:smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/smoke-workspace-routes.mjs` |
| `server-launcher/launch/package.json` | `quality:sandbox:class-contract` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/sandbox/tool check:style-contract` |
| `server-launcher/launch/package.json` | `quality:scripts:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/quality/check-scripts.mjs` |
| `server-launcher/launch/package.json` | `quality:scripts:check:local` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/quality/check-scripts.mjs --tier local` |
| `server-launcher/launch/package.json` | `quality:scripts:inventory` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/quality/script-inventory.mjs` |
| `server-launcher/launch/package.json` | `quality:scripts:inventory:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/quality/script-inventory.mjs --check` |
| `server-launcher/launch/package.json` | `quality:scripts:inventory:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/quality/script-inventory.mjs --write` |
| `server-launcher/launch/package.json` | `quality:service-require-paths` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-service-require-paths.mjs` |
| `server-launcher/launch/package.json` | `quality:shell` | maintenance | bun | unknown | unclassified; inspect before running | `bun run quality:shell-boundaries && bun run quality:shell-cross-app && bun run quality:shell-manifest && bun run quality:shell-css && bun...` |
| `server-launcher/launch/package.json` | `quality:shell-boundaries` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/app-shell-guards/check-app-shell-boundaries.mjs` |
| `server-launcher/launch/package.json` | `quality:shell-cross-app` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/app-shell-guards/check-cross-app-dependencies.mjs` |
| `server-launcher/launch/package.json` | `quality:shell-css` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/app-shell-guards/check-css-ownership.mjs` |
| `server-launcher/launch/package.json` | `quality:shell-manifest` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/app-shell-guards/check-subapp-manifest.mjs` |
| `server-launcher/launch/package.json` | `quality:shell-routes` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install services/App-Shell/app-shell-guards/check-route-generation.mjs` |
| `server-launcher/launch/package.json` | `report:cycler` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/project-management/project-mangement-service/report-cycler/src/index.js` |
| `server-launcher/launch/package.json` | `run:app:doctor` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun apps/app-shell-app/platform-ops/scripts/dev/check-local-runtime.mjs` |
| `server-launcher/launch/package.json` | `sales:pipeline` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/crm/crm-service/sales-pipeline/src/index.js` |
| `server-launcher/launch/package.json` | `security:permission-catalog` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-permission-catalog.mjs` |
| `server-launcher/launch/package.json` | `security:rls` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-rls-policy-coverage.mjs` |
| `server-launcher/launch/package.json` | `security:role-bundles` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-role-bundle-permissions.mjs` |
| `server-launcher/launch/package.json` | `security:sbom` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/generate-release-sbom.mjs` |
| `server-launcher/launch/package.json` | `security:secrets` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/quality/check-secret-hygiene.mjs` |
| `server-launcher/launch/package.json` | `server` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run build && bun run start` |
| `server-launcher/launch/package.json` | `shell:build` | maintenance | bun | heavy | build, e2e, or full QA command | `bun run --cwd apps/app-shell-app/src/app build` |
| `server-launcher/launch/package.json` | `shell:build:ci` | maintenance | bun | heavy | build, e2e, or full QA command | `bun run --cwd apps/app-shell-app/src/app build:ci` |
| `server-launcher/launch/package.json` | `shell:check-types` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun run --cwd apps/app-shell-app/src/app check-types` |
| `server-launcher/launch/package.json` | `shell:dev` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run --cwd apps/app-shell-app/src/app dev` |
| `server-launcher/launch/package.json` | `shell:healthcheck` | maintenance | bun | unknown | unclassified; inspect before running | `bun run --cwd apps/app-shell-app/src/app healthcheck` |
| `server-launcher/launch/package.json` | `shell:logs` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/dev/tail-shell-stack-logs.mjs` |
| `server-launcher/launch/package.json` | `shell:start` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run --cwd apps/app-shell-app/src/app start` |
| `server-launcher/launch/package.json` | `shell:start:ci` | maintenance | bun | service | starts a long-running server or dev runtime | `bun run --cwd apps/app-shell-app/src/app start:ci` |
| `server-launcher/launch/package.json` | `smoke:restart-p0` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/dev/restart-p0-smoke.mjs` |
| `server-launcher/launch/package.json` | `smoke:restart-p0:plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/dev/restart-p0-smoke.mjs --plan` |
| `server-launcher/launch/package.json` | `source:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun services/crm/data-pipeline/scripts/page-view/source/page-view.mjs` |
| `server-launcher/launch/package.json` | `spreadsheet_2_Logic` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/spreadsheet_2_Logic/src/index.js` |
| `server-launcher/launch/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope all` |
| `server-launcher/launch/package.json` | `start:apps` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope apps` |
| `server-launcher/launch/package.json` | `start:backend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope backend` |
| `server-launcher/launch/package.json` | `start:backend:ci` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope backend` |
| `server-launcher/launch/package.json` | `start:chat` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:chat` |
| `server-launcher/launch/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope profile:production` |
| `server-launcher/launch/package.json` | `start:creative` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:creative` |
| `server-launcher/launch/package.json` | `start:crm` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:crm` |
| `server-launcher/launch/package.json` | `start:e2e:offline` | development | bun | service | starts a long-running server or dev runtime | `bun run start:frontend:ci` |
| `server-launcher/launch/package.json` | `start:finance` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:finance` |
| `server-launcher/launch/package.json` | `start:front-end` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:front-end` |
| `server-launcher/launch/package.json` | `start:frontend` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope frontend` |
| `server-launcher/launch/package.json` | `start:frontend:ci` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --env ci --scope frontend` |
| `server-launcher/launch/package.json` | `start:full` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope full` |
| `server-launcher/launch/package.json` | `start:legal` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:legal` |
| `server-launcher/launch/package.json` | `start:product` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:product` |
| `server-launcher/launch/package.json` | `start:projects` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:projects` |
| `server-launcher/launch/package.json` | `start:sandbox` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:sandbox` |
| `server-launcher/launch/package.json` | `start:success` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:success` |
| `server-launcher/launch/package.json` | `start:tech` | development | bun | service | starts a long-running server or dev runtime | `bun --no-install scripts/dev/start-workspace.mjs --scope profile:tech` |
| `server-launcher/launch/package.json` | `test:changed` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/testing/test-changed.mjs` |
| `server-launcher/launch/package.json` | `test:e2e:all` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/testing/run-e2e-all.mjs` |
| `server-launcher/launch/package.json` | `test:e2e:all:headed` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install scripts/testing/run-e2e-all.mjs --headed` |
| `server-launcher/launch/package.json` | `test:e2e:app-shell` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts` |
| `server-launcher/launch/package.json` | `test:e2e:app-shell:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts --headed` |
| `server-launcher/launch/package.json` | `test:e2e:calendar` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.calendar.config.ts` |
| `server-launcher/launch/package.json` | `test:e2e:calendar:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.calendar.config.ts --headed` |
| `server-launcher/launch/package.json` | `test:e2e:chat` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.chat.config.ts` |
| `server-launcher/launch/package.json` | `test:e2e:chat:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.chat.config.ts --headed` |
| `server-launcher/launch/package.json` | `test:e2e:creative` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative.config.ts` |
| `server-launcher/launch/package.json` | `test:e2e:creative:create` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-create.config.ts` |
| `server-launcher/launch/package.json` | `test:e2e:creative:create:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-create.config.ts --headed` |
| `server-launcher/launch/package.json` | `test:e2e:creative:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative.config.ts --headed` |
| `server-launcher/launch/package.json` | `test:e2e:crm` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.crm.config.ts` |
| `server-launcher/launch/package.json` | `test:e2e:crm:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.crm.config.ts --headed` |
| `server-launcher/launch/package.json` | `test:e2e:finance` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts` |
| `server-launcher/launch/package.json` | `test:e2e:finance:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts --headed` |
| `server-launcher/launch/package.json` | `test:e2e:finance:live` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.finance-live.config.ts` |
| `server-launcher/launch/package.json` | `test:e2e:install` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright install chromium` |
| `server-launcher/launch/package.json` | `test:e2e:launchpad-visual` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.launchpad-visual.config.ts` |
| `server-launcher/launch/package.json` | `test:e2e:offline` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.offline.config.ts` |
| `server-launcher/launch/package.json` | `test:e2e:offline:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.offline.config.ts --headed` |
| `server-launcher/launch/package.json` | `test:e2e:projects` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts` |
| `server-launcher/launch/package.json` | `test:e2e:projects:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.projects.config.ts --headed` |
| `server-launcher/launch/package.json` | `test:e2e:sandbox` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.sandbox.config.ts` |
| `server-launcher/launch/package.json` | `test:e2e:sandbox:headed` | development | framework | heavy | build, e2e, or full QA command | `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.sandbox.config.ts --headed` |
| `server-launcher/launch/package.json` | `token:manager` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/token-manager/src/index.js` |
| `server-launcher/launch/package.json` | `token:manager:approve` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/token-manager/src/index.js approve` |
| `server-launcher/launch/package.json` | `token:manager:bill` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install services/finance/finance-service/token-manager/src/index.js bill` |
| `server-launcher/launch/package.json` | `tunnel:cloudflare` | maintenance | native | networked | likely reaches external services, crawls, sends, or tunnels | `bash apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-tunnel.sh` |
| `server-launcher/src/app/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `tsc -p tsconfig.json` |
| `server-launcher/src/app/package.json` | `build:win` | development | mixed:bun+framework | heavy | build, e2e, or full QA command | `bun run build && electron-builder --win --config electron-builder.json --publish never && bun run smoke:win -- --expect-artifacts` |
| `server-launcher/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `server-launcher/src/app/package.json` | `dev` | development | mixed:bun+native | service | starts a long-running server or dev runtime | `bun run build && electron --no-sandbox .` |
| `server-launcher/src/app/package.json` | `smoke:win` | maintenance | bun | unknown | unclassified; inspect before running | `bun ../../../scripts/dev/smoke-server-launcher-package.mjs` |
| `server-launcher/src/app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src/main/launcher-core.test.ts src/main/runner-core.test.ts src/main/terminal-core.test.ts src/renderer/renderer.test.js` |

### services (258)

| Package | Script | Purpose | Runner | Class | Reason | Command |
| --- | --- | --- | --- | --- | --- | --- |
| `services/App-Shell/agent-evals-local/package.json` | `compare` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ./scripts/run-comparison.mjs` |
| `services/App-Shell/agent-evals-local/package.json` | `setup:agent-browser` | maintenance | bun | unknown | unclassified; inspect before running | `bunx agent-browser install` |
| `services/App-Shell/agent-evals-local/package.json` | `setup:browser-use` | maintenance | native | unknown | unclassified; inspect before running | `bash ./scripts/setup-browser-use.sh` |
| `services/App-Shell/agent-evals-local/package.json` | `setup:goose` | maintenance | native | unknown | unclassified; inspect before running | `bash ./scripts/setup-goose.sh` |
| `services/App-Shell/agent-evals-local/package.json` | `setup:node` | maintenance | bun | unknown | unclassified; inspect before running | `bun install` |
| `services/App-Shell/agent-evals-local/package.json` | `setup:uv` | maintenance | native | unknown | unclassified; inspect before running | `bash ./scripts/setup-uv.sh` |
| `services/App-Shell/agent-evals-local/package.json` | `smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun run smoke:openclaw && bun run smoke:agent-browser && bun run smoke:goose && bun run smoke:browser-use` |
| `services/App-Shell/agent-evals-local/package.json` | `smoke:agent-browser` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ./scripts/agent-browser-smoke.mjs` |
| `services/App-Shell/agent-evals-local/package.json` | `smoke:browser-use` | maintenance | native | unknown | unclassified; inspect before running | `bash ./scripts/browser-use-smoke.sh` |
| `services/App-Shell/agent-evals-local/package.json` | `smoke:goose` | maintenance | native | unknown | unclassified; inspect before running | `bash ./scripts/goose-smoke.sh` |
| `services/App-Shell/agent-evals-local/package.json` | `smoke:openclaw` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install ./scripts/openclaw-smoke.mjs` |
| `services/App-Shell/model-management/package.json` | `airtable:crm-sync` | maintenance | bun | unknown | unclassified; inspect before running | `bun ./scripts/airtable-crm-sync.mjs` |
| `services/App-Shell/model-management/package.json` | `airtable:intake` | maintenance | bun | unknown | unclassified; inspect before running | `bun ./scripts/airtable-intake-agent.mjs` |
| `services/App-Shell/model-management/package.json` | `airtable:sync` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ./scripts/airtable-sync-agent.mjs` |
| `services/App-Shell/model-management/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ./scripts/run-gradle.mjs build` |
| `services/App-Shell/model-management/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ./scripts/run-gradle.mjs build` |
| `services/App-Shell/model-management/package.json` | `clean` | maintenance | bun | unknown | unclassified; inspect before running | `bun ./scripts/run-gradle.mjs clean` |
| `services/App-Shell/model-management/package.json` | `clean:build` | maintenance | bun | heavy | build, e2e, or full QA command | `bun ./scripts/run-gradle.mjs clean build` |
| `services/App-Shell/model-management/package.json` | `gradle` | maintenance | bun | unknown | unclassified; inspect before running | `bun ./scripts/run-gradle.mjs` |
| `services/App-Shell/model-management/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test ./scripts` |
| `services/App-Shell/model-management/webApp/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `next build --webpack` |
| `services/App-Shell/model-management/webApp/package.json` | `build:ci` | development | framework | heavy | build, e2e, or full QA command | `next build --webpack` |
| `services/App-Shell/model-management/webApp/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `services/App-Shell/model-management/webApp/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `next dev --webpack --hostname localhost --port 8081` |
| `services/App-Shell/model-management/webApp/package.json` | `graph:analysis` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/generateAnalysisGraph.ts` |
| `services/App-Shell/model-management/webApp/package.json` | `report:declared` | feature | bun | unknown | unclassified; inspect before running | `bun scripts/generateDeclaredSchemaReport.ts` |
| `services/App-Shell/model-management/webApp/package.json` | `start` | development | framework | service | starts a long-running server or dev runtime | `next start --hostname localhost --port 8081` |
| `services/App-Shell/notifications/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `services/App-Shell/notifications/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklist:codex` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/checklist-codex.js --write --spawn-terminals` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklist:codex:plan` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/checklist-codex.js --write` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklist:codex:usage` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/codex-usage-snapshot.js --write` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklist:git-lane` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/checklist-git-lane.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklist:git-lane:test` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/checklist-git-lane.test.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:claude` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/claude-checklist-coordinator.js --write --spawn-terminals --max-terminals 2` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:claude:models` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/claude-model-usage-throttle.js --write --profile all` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:claude:plan` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/claude-checklist-coordinator.js --write --max-terminals 2` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:claude:throttle:high` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/claude-model-usage-throttle.js --write --profile high` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:claude:throttle:high:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/claude-model-usage-throttle.js --write --profile high --reserve` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:claude:throttle:med` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/claude-model-usage-throttle.js --write --profile med` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:claude:throttle:med:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/claude-model-usage-throttle.js --write --profile med --reserve` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:claude:throttle:xhigh` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/claude-model-usage-throttle.js --write --profile xhigh` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:claude:throttle:xhigh:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/claude-model-usage-throttle.js --write --profile xhigh --reserve` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/checklist-codex.js --write --spawn-terminals` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:green` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/codex-ryg-command-runner.js --command green` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:plan` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/checklist-codex.js --write` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:red` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/codex-ryg-command-runner.js --command red` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:ryg` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/codex-ryg-command-runner.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:swarm:questions` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/codex-swarm-questionnaire.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:sync-prompts` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../../../.agents/models/codex/sync-ryg-prompts.mjs` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:sync-prompts:check` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install ../../../.agents/models/codex/sync-ryg-prompts.mjs --check` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:throttle` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/codex-usage-throttle.js --write --profile all` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:throttle:high` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/codex-usage-throttle.js --write --profile high` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:throttle:high:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/codex-usage-throttle.js --write --profile high --reserve` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:throttle:med` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/codex-usage-throttle.js --write --profile med` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:throttle:med:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/codex-usage-throttle.js --write --profile med --reserve` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:throttle:xhigh` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/codex-usage-throttle.js --write --profile xhigh` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:throttle:xhigh:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/codex-usage-throttle.js --write --profile xhigh --reserve` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:usage` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/codex-usage-snapshot.js --write` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:codex:yellow` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/codex-ryg-command-runner.js --command yellow` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:daily` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/plan-daily-work.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:daily:spawn` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/plan-daily-work.js --write --spawn-terminals` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:daily:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/plan-daily-work.js --write` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:delegate` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/plan-markdown-work.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:delegate:write` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/plan-markdown-work.js --write` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:forecast:tasks` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/forecast-tasks.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:forecast:work` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/forecast-work.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:forecast:work:spawn` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/forecast-work.js --write --spawn-terminal` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:git-lane` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/checklist-git-lane.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:priority:yellow1` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/prioritize-yellow1.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:priority:yellow2-yellow3-red` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/prioritize-yellow2-yellow3-red.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:spark53` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/spark53-usage-throttle.js --write` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:spark53:reserve` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install scripts/spark53-usage-throttle.js --write --reserve` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:swarm:claims` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/swarm-claim-ledger.js list --json` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:swarm:models` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/swarm-model-registry.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:swarm:sync-postgres` | maintenance | node | destructive | deploys, provisions, applies migrations, imports, or mutates data | `node scripts/swarm-postgres-ledger.js sync` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `checklists:swarm:test` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node scripts/swarm-control.test.js` |
| `services/App-Shell/repo-markdown-ingestor/package.json` | `smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/smoke-test.js` |
| `services/chat/chat-gateway/package.json` | `attachments:backfill:dry-run` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun ./scripts/chat-attachment-asset-backfill-dry-run.mjs` |
| `services/chat/chat-gateway/package.json` | `attachments:download-parity:verify` | maintenance | bun | unknown | unclassified; inspect before running | `bun ./scripts/chat-attachment-asset-download-parity.mjs` |
| `services/chat/chat-gateway/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../App-Shell/app-shell/scripts/build.mjs` |
| `services/chat/chat-gateway/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../App-Shell/app-shell/scripts/build.mjs --ci` |
| `services/chat/chat-gateway/package.json` | `check-types` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun ../../App-Shell/app-shell/scripts/check-types.mjs` |
| `services/chat/chat-gateway/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ./dev.mjs` |
| `services/chat/chat-gateway/package.json` | `docker:up` | maintenance | bun | unknown | unclassified; inspect before running | `bun ./scripts/docker-up.mjs` |
| `services/chat/chat-gateway/package.json` | `prepare:dev` | maintenance | bun | service | starts a long-running server or dev runtime | `bun ../../App-Shell/app-shell/scripts/prepare-dev.mjs` |
| `services/chat/chat-gateway/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ./scripts/run.mjs` |
| `services/chat/chat-gateway/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ./scripts/start-ci.mjs` |
| `services/chat/chat-gateway/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun ../../App-Shell/app-shell/scripts/test.mjs` |
| `services/chat/chat-gateway/package.json` | `test:contract` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun ../../App-Shell/app-shell/scripts/test.mjs --tests chat.gateway.appdomains.AppDomainApiServiceTest` |
| `services/chat/chat-gateway/package.json` | `test:game` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun ../../App-Shell/app-shell/scripts/test.mjs --tests "chat.gateway.game.*"` |
| `services/chat/chat-service/chatgpt-sync-pipeline/package.json` | `discover` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js discover` |
| `services/chat/chat-service/chatgpt-sync-pipeline/package.json` | `exportAuth` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js export-auth` |
| `services/chat/chat-service/chatgpt-sync-pipeline/package.json` | `recoverCache` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js recover-cache --output ./examples/outbox` |
| `services/chat/chat-service/chatgpt-sync-pipeline/package.json` | `status` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js status` |
| `services/chat/chat-service/chatgpt-sync-pipeline/package.json` | `sync` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install src/index.js sync` |
| `services/chat/chat-service/chatgpt-sync-pipeline/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/chat/chat-service/chatgpt-sync-pipeline/package.json` | `watch` | maintenance | bun | service | starts a long-running server or dev runtime | `bun --no-install src/index.js watch` |
| `services/chat/chat-service/communication-matrix/package.json` | `analyze` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js analyze` |
| `services/chat/chat-service/communication-matrix/package.json` | `plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js plan` |
| `services/chat/chat-service/communication-matrix/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/chat/chat-service/communication-matrix/package.json` | `test:unit` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/library-test.js` |
| `services/chat/chat-service/communication-matrix/package.json` | `transcribe` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js transcribe` |
| `services/chat/chat-service/communication-matrix/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/chat/chat-service/external-mcp-handler/package.json` | `catalog` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js catalog` |
| `services/chat/chat-service/external-mcp-handler/package.json` | `create` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js create` |
| `services/chat/chat-service/external-mcp-handler/package.json` | `improve` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js improve` |
| `services/chat/chat-service/external-mcp-handler/package.json` | `manage` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js manage` |
| `services/chat/chat-service/external-mcp-handler/package.json` | `plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js plan` |
| `services/chat/chat-service/external-mcp-handler/package.json` | `smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/smoke-test.js` |
| `services/chat/chat-service/external-mcp-handler/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js test` |
| `services/chat/chat-service/external-mcp-handler/package.json` | `test:smoke` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/chat/chat-service/external-mcp-handler/package.json` | `test:unit` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/library-test.js` |
| `services/chat/chat-service/external-mcp-handler/package.json` | `tools` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js tools` |
| `services/chat/chat-service/external-mcp-handler/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/chat/chat-service/llm-plugin/package.json` | `ask` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js ask` |
| `services/chat/chat-service/llm-plugin/package.json` | `plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js plan` |
| `services/chat/chat-service/llm-plugin/package.json` | `providers` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js providers` |
| `services/chat/chat-service/llm-plugin/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/chat/chat-service/llm-plugin/package.json` | `test:unit` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/library-test.js` |
| `services/chat/chat-service/llm-plugin/package.json` | `tools` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js tools` |
| `services/chat/chat-service/llm-plugin/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/creative/creative-service/competitive-ads/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/creative/creative-service/design-pipeline/package.json` | `assets` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js assets` |
| `services/creative/creative-service/design-pipeline/package.json` | `breakpoint-verify` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js breakpoint-verify` |
| `services/creative/creative-service/design-pipeline/package.json` | `class-agent` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js class-agent` |
| `services/creative/creative-service/design-pipeline/package.json` | `creative-content-sync` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js creative-content-sync` |
| `services/creative/creative-service/design-pipeline/package.json` | `design-system-sync` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js design-system-sync` |
| `services/creative/creative-service/design-pipeline/package.json` | `extract-tokens` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js extract-tokens` |
| `services/creative/creative-service/design-pipeline/package.json` | `figma-library-sync` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js figma-library-sync` |
| `services/creative/creative-service/design-pipeline/package.json` | `import-front-end-template` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install src/index.js import-front-end-template` |
| `services/creative/creative-service/design-pipeline/package.json` | `plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js plan` |
| `services/creative/creative-service/design-pipeline/package.json` | `qa` | development | bun | heavy | build, e2e, or full QA command | `bun --no-install src/index.js qa` |
| `services/creative/creative-service/design-pipeline/package.json` | `readiness` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js readiness` |
| `services/creative/creative-service/design-pipeline/package.json` | `sandbox-micro-agent` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js sandbox-micro-agent` |
| `services/creative/creative-service/design-pipeline/package.json` | `serve-plugin` | maintenance | bun | service | starts a long-running server or dev runtime | `bun --no-install src/index.js serve-plugin` |
| `services/creative/creative-service/design-pipeline/package.json` | `site-sync` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js site-sync` |
| `services/creative/creative-service/design-pipeline/package.json` | `status` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js status` |
| `services/creative/creative-service/design-pipeline/package.json` | `sync` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install src/index.js sync` |
| `services/creative/creative-service/design-pipeline/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/creative/creative-service/design-pipeline/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/creative/creative-service/design-pipeline/package.json` | `write-templates` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install src/index.js write-templates` |
| `services/creative/creative-service/media-management/package.json` | `audit` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js audit` |
| `services/creative/creative-service/media-management/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/creative/creative-service/media-management/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/creative/creative-service/swipe/package.json` | `ingest` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js ingest` |
| `services/creative/creative-service/swipe/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/creative/creative-service/swipe/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/crm/crm-service/data-pipeline/package.json` | `apply-provider-results` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install src/index.js apply-provider-results` |
| `services/crm/crm-service/data-pipeline/package.json` | `campaign:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun scripts/page-view/campaign/page-view.mjs` |
| `services/crm/crm-service/data-pipeline/package.json` | `company:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun scripts/page-view/company/page-view.mjs` |
| `services/crm/crm-service/data-pipeline/package.json` | `contact:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun scripts/page-view/contact/page-view.mjs` |
| `services/crm/crm-service/data-pipeline/package.json` | `enrich` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js enrich` |
| `services/crm/crm-service/data-pipeline/package.json` | `family-tree` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js family-tree` |
| `services/crm/crm-service/data-pipeline/package.json` | `language:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun scripts/page-view/language/page-view.mjs` |
| `services/crm/crm-service/data-pipeline/package.json` | `location:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun scripts/page-view/location/page-view.mjs` |
| `services/crm/crm-service/data-pipeline/package.json` | `offer:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun scripts/page-view/offer/page-view.mjs` |
| `services/crm/crm-service/data-pipeline/package.json` | `plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js plan` |
| `services/crm/crm-service/data-pipeline/package.json` | `property-audit` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js property-audit` |
| `services/crm/crm-service/data-pipeline/package.json` | `property-comps` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js property-comps` |
| `services/crm/crm-service/data-pipeline/package.json` | `property-flood-hazards` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js property-flood-hazards` |
| `services/crm/crm-service/data-pipeline/package.json` | `property-municipal-records` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js property-municipal-records` |
| `services/crm/crm-service/data-pipeline/package.json` | `property-normalize` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js property-normalize` |
| `services/crm/crm-service/data-pipeline/package.json` | `property-parcel-review-probes` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js property-parcel-review-probes` |
| `services/crm/crm-service/data-pipeline/package.json` | `property-public-records` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js property-public-records` |
| `services/crm/crm-service/data-pipeline/package.json` | `property-refresh-plan` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js property-refresh-plan` |
| `services/crm/crm-service/data-pipeline/package.json` | `property-review-queues` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js property-review-queues` |
| `services/crm/crm-service/data-pipeline/package.json` | `property-utilities` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js property-utilities` |
| `services/crm/crm-service/data-pipeline/package.json` | `property:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun scripts/page-view/property/page-view.mjs` |
| `services/crm/crm-service/data-pipeline/package.json` | `providers` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js providers` |
| `services/crm/crm-service/data-pipeline/package.json` | `run-providers` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js run-providers` |
| `services/crm/crm-service/data-pipeline/package.json` | `source:page-view` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun scripts/page-view/source/page-view.mjs` |
| `services/crm/crm-service/data-pipeline/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/crm/crm-service/data-pipeline/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/crm/crm-service/data-pipeline/package.json` | `validate-schema` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate-schema` |
| `services/crm/crm-service/external-api-handler/package.json` | `catalog` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js catalog` |
| `services/crm/crm-service/external-api-handler/package.json` | `create` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js create` |
| `services/crm/crm-service/external-api-handler/package.json` | `improve` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js improve` |
| `services/crm/crm-service/external-api-handler/package.json` | `manage` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js manage` |
| `services/crm/crm-service/external-api-handler/package.json` | `plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js plan` |
| `services/crm/crm-service/external-api-handler/package.json` | `smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/smoke-test.js` |
| `services/crm/crm-service/external-api-handler/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js test` |
| `services/crm/crm-service/external-api-handler/package.json` | `test:smoke` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/crm/crm-service/external-api-handler/package.json` | `tools` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js tools` |
| `services/crm/crm-service/external-api-handler/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/crm/crm-service/job-post-listener/package.json` | `apply` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install src/index.js apply` |
| `services/crm/crm-service/job-post-listener/package.json` | `listen` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js listen` |
| `services/crm/crm-service/job-post-listener/package.json` | `plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js plan` |
| `services/crm/crm-service/job-post-listener/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/crm/crm-service/job-post-listener/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/crm/crm-service/sales-pipeline/package.json` | `apply` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun --no-install src/index.js apply` |
| `services/crm/crm-service/sales-pipeline/package.json` | `lead:plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js lead-plan` |
| `services/crm/crm-service/sales-pipeline/package.json` | `lead:route` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js lead-route` |
| `services/crm/crm-service/sales-pipeline/package.json` | `lead:validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js lead-validate` |
| `services/crm/crm-service/sales-pipeline/package.json` | `plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js plan` |
| `services/crm/crm-service/sales-pipeline/package.json` | `route` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js route` |
| `services/crm/crm-service/sales-pipeline/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/crm/crm-service/sales-pipeline/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/crm/crm-service/signal-connectors/package.json` | `catalog` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js catalog` |
| `services/crm/crm-service/signal-connectors/package.json` | `docs` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/generate-connector-docs.mjs` |
| `services/crm/crm-service/signal-connectors/package.json` | `docs:check` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/generate-connector-docs.mjs --check` |
| `services/crm/crm-service/signal-connectors/package.json` | `facebook-groups:agent` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun --no-install scripts/run-facebook-group-keyword-agent.js` |
| `services/crm/crm-service/signal-connectors/package.json` | `fetch` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun --no-install src/index.js fetch` |
| `services/crm/crm-service/signal-connectors/package.json` | `job-posts:agent` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/run-job-post-company-agent.js` |
| `services/crm/crm-service/signal-connectors/package.json` | `list` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js list` |
| `services/crm/crm-service/signal-connectors/package.json` | `run` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js run` |
| `services/crm/crm-service/signal-connectors/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/crm/crm-service/signal-connectors/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/finance/db/personal-db/package.json` | `schema:apply` | feature | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/apply-schema-pack.mjs` |
| `services/finance/db/personal-db/package.json` | `schema:postgres` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/generate-postgres-schema-pack.mjs` |
| `services/finance/db/personal-db/package.json` | `snapshot:export-local` | maintenance | bun | unknown | unclassified; inspect before running | `bun scripts/export-local-snapshot.mjs` |
| `services/finance/finance-service/bill-boy/package.json` | `bill` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js bill` |
| `services/finance/finance-service/bill-boy/package.json` | `preview` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js preview` |
| `services/finance/finance-service/bill-boy/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/finance/finance-service/front-man/package.json` | `optimize` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js optimize` |
| `services/finance/finance-service/front-man/package.json` | `report` | feature | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js report` |
| `services/finance/finance-service/front-man/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/finance/finance-service/spreadsheet_2_Logic/package.json` | `compile` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js compile` |
| `services/finance/finance-service/spreadsheet_2_Logic/package.json` | `fetch` | maintenance | bun | networked | likely reaches external services, crawls, sends, or tunnels | `bun --no-install src/index.js fetch` |
| `services/finance/finance-service/spreadsheet_2_Logic/package.json` | `inspect` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js inspect` |
| `services/finance/finance-service/spreadsheet_2_Logic/package.json` | `run` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js run` |
| `services/finance/finance-service/spreadsheet_2_Logic/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/finance/finance-service/token-manager/package.json` | `approve` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js approve` |
| `services/finance/finance-service/token-manager/package.json` | `bill` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js bill` |
| `services/finance/finance-service/token-manager/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/project-management/project-mangement-service/checklist-refresh/package.json` | `archive-complete` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js --archive-complete` |
| `services/project-management/project-mangement-service/checklist-refresh/package.json` | `dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js --dry-run` |
| `services/project-management/project-mangement-service/checklist-refresh/package.json` | `groups` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/group-selections.js` |
| `services/project-management/project-mangement-service/checklist-refresh/package.json` | `groups:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/group-selections.js --dry-run` |
| `services/project-management/project-mangement-service/checklist-refresh/package.json` | `refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js` |
| `services/project-management/project-mangement-service/checklist-refresh/package.json` | `refresh:all` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/refresh-all.js` |
| `services/project-management/project-mangement-service/checklist-refresh/package.json` | `refresh:all:dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/refresh-all.js --dry-run` |
| `services/project-management/project-mangement-service/checklist-refresh/package.json` | `smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/smoke-test.js && bun --no-install scripts/verify-smoke-test.js` |
| `services/project-management/project-mangement-service/checklist-refresh/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install test src/surface-architecture-gate.test.js` |
| `services/project-management/project-mangement-service/checklist-refresh/package.json` | `verify` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/verify.js` |
| `services/project-management/project-mangement-service/code-pipeline/package.json` | `plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js plan` |
| `services/project-management/project-mangement-service/code-pipeline/package.json` | `run` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js run` |
| `services/project-management/project-mangement-service/code-pipeline/package.json` | `spend` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js spend` |
| `services/project-management/project-mangement-service/code-pipeline/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/project-management/project-mangement-service/code-pipeline/package.json` | `test:model-profiles` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/test-model-profile-map.js` |
| `services/project-management/project-mangement-service/code-pipeline/package.json` | `usage` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/print-token-usage.js` |
| `services/project-management/project-mangement-service/code-pipeline/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/project-management/project-mangement-service/driver-license-renewal/package.json` | `plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js plan` |
| `services/project-management/project-mangement-service/driver-license-renewal/package.json` | `print:pa` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js print:pa` |
| `services/project-management/project-mangement-service/driver-license-renewal/package.json` | `smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/smoke-test.js` |
| `services/project-management/project-mangement-service/driver-license-renewal/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/project-management/project-mangement-service/memory-refresh/package.json` | `dry-run` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js --dry-run` |
| `services/project-management/project-mangement-service/memory-refresh/package.json` | `refresh` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js` |
| `services/project-management/project-mangement-service/memory-refresh/package.json` | `smoke` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install scripts/smoke-test.js` |
| `services/project-management/project-mangement-service/report-cycler/package.json` | `plan` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js plan` |
| `services/project-management/project-mangement-service/report-cycler/package.json` | `run` | maintenance | bun | unknown | unclassified; inspect before running | `bun --no-install src/index.js run` |
| `services/project-management/project-mangement-service/report-cycler/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install scripts/smoke-test.js` |
| `services/project-management/project-mangement-service/report-cycler/package.json` | `validate` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun --no-install src/index.js validate` |
| `services/sites/site-content-service/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `services/sites/site-content-service/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun --watch src/server.ts` |
| `services/sites/site-content-service/package.json` | `seed` | maintenance | bun | destructive | deploys, provisions, applies migrations, imports, or mutates data | `bun scripts/seed.ts` |
| `services/sites/site-content-service/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun src/server.ts` |
| `services/sites/site-content-service/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |

### sites (146)

| Package | Script | Purpose | Runner | Class | Reason | Command |
| --- | --- | --- | --- | --- | --- | --- |
| `sites/_starter-template/package.json` | `assets:check` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node scripts/build-icon-index.mjs --check && node scripts/build-sitemap-index.mjs --check` |
| `sites/_starter-template/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/package.json` | `check:launch` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node scripts/check-launch.mjs` |
| `sites/_starter-template/package.json` | `check:render` | maintenance | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun scripts/check-browser-render.mjs` |
| `sites/_starter-template/package.json` | `check:site` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node scripts/check-site.mjs` |
| `sites/_starter-template/package.json` | `check:static` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node scripts/check-static-site.mjs` |
| `sites/_starter-template/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4399` |
| `sites/_starter-template/package.json` | `icons:index` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/build-icon-index.mjs` |
| `sites/_starter-template/package.json` | `prebuild` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/build-icon-index.mjs && node scripts/build-sitemap-index.mjs` |
| `sites/_starter-template/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4399` |
| `sites/_starter-template/package.json` | `sitemap:index` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/build-sitemap-index.mjs` |
| `sites/_starter-template/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test` |
| `sites/_starter-template/templates/astro/leadcarvan/solar/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/templates/astro/leadcarvan/solar/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/templates/astro/leadcarvan/solar/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4341` |
| `sites/_starter-template/templates/astro/leadcarvan/solar/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4341` |
| `sites/_starter-template/templates/astro/wa-aas/cabinet-maker/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/templates/astro/wa-aas/cabinet-maker/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/templates/astro/wa-aas/cabinet-maker/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4337` |
| `sites/_starter-template/templates/astro/wa-aas/cabinet-maker/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4337` |
| `sites/_starter-template/templates/astro/wa-aas/digital-product/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/templates/astro/wa-aas/digital-product/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/templates/astro/wa-aas/digital-product/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4340` |
| `sites/_starter-template/templates/astro/wa-aas/digital-product/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4340` |
| `sites/_starter-template/templates/astro/wa-aas/electrician/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/templates/astro/wa-aas/electrician/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/templates/astro/wa-aas/electrician/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4335` |
| `sites/_starter-template/templates/astro/wa-aas/electrician/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4335` |
| `sites/_starter-template/templates/astro/wa-aas/hvac/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/templates/astro/wa-aas/hvac/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/templates/astro/wa-aas/hvac/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4333` |
| `sites/_starter-template/templates/astro/wa-aas/hvac/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4333` |
| `sites/_starter-template/templates/astro/wa-aas/landscaping/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/templates/astro/wa-aas/landscaping/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/templates/astro/wa-aas/landscaping/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4336` |
| `sites/_starter-template/templates/astro/wa-aas/landscaping/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4336` |
| `sites/_starter-template/templates/astro/wa-aas/ma-advisory/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/templates/astro/wa-aas/ma-advisory/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/templates/astro/wa-aas/ma-advisory/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4339` |
| `sites/_starter-template/templates/astro/wa-aas/ma-advisory/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4339` |
| `sites/_starter-template/templates/astro/wa-aas/plumbing/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/templates/astro/wa-aas/plumbing/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/templates/astro/wa-aas/plumbing/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4334` |
| `sites/_starter-template/templates/astro/wa-aas/plumbing/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4334` |
| `sites/_starter-template/templates/astro/wa-aas/real-estate/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/templates/astro/wa-aas/real-estate/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/templates/astro/wa-aas/real-estate/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4338` |
| `sites/_starter-template/templates/astro/wa-aas/real-estate/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4338` |
| `sites/_starter-template/templates/astro/wa-aas/roofing/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/templates/astro/wa-aas/roofing/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/templates/astro/wa-aas/roofing/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4332` |
| `sites/_starter-template/templates/astro/wa-aas/roofing/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4332` |
| `sites/_starter-template/templates/astro/wa-aas/solar/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/templates/astro/wa-aas/solar/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/templates/astro/wa-aas/solar/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4331` |
| `sites/_starter-template/templates/astro/wa-aas/solar/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4331` |
| `sites/_starter-template/templates/astro/wa-aas/supplement/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/_starter-template/templates/astro/wa-aas/supplement/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/_starter-template/templates/astro/wa-aas/supplement/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4341` |
| `sites/_starter-template/templates/astro/wa-aas/supplement/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4341` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/cabinet-maker/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/cabinet-maker/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/digital-product/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/digital-product/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/electrician/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/electrician/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/hvac/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/hvac/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/landscaping/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/landscaping/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/ma-advisory/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/ma-advisory/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/plumbing/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/plumbing/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/real-estate/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/real-estate/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/roofing/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/roofing/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/supplement/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `sites/_starter-template/templates/raw-vite/leadcarvan/supplement/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `sites/bookwithbenji/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/bookwithbenji/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/bookwithbenji/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4321` |
| `sites/bookwithbenji/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4321` |
| `sites/keystroke-lock/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/keystroke-lock/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/keystroke-lock/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4323` |
| `sites/keystroke-lock/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4323` |
| `sites/leadcarvan/package.json` | `assets:check` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node scripts/build-icon-index.mjs --check` |
| `sites/leadcarvan/package.json` | `assets:generate` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/generate-safe-assets.mjs` |
| `sites/leadcarvan/package.json` | `assets:index` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/build-icon-index.mjs` |
| `sites/leadcarvan/package.json` | `assets:system-check` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/check-asset-system.mjs` |
| `sites/leadcarvan/package.json` | `assets:theme-check` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/check-theme-asset-variants.mjs` |
| `sites/leadcarvan/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/leadcarvan/package.json` | `build:ci` | development | mixed:bun+framework+node | heavy | build, e2e, or full QA command | `bun install && node scripts/build-icon-index.mjs && node scripts/build-token-index.mjs && node scripts/build-sitemap-index.mjs && astro b...` |
| `sites/leadcarvan/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/leadcarvan/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4324` |
| `sites/leadcarvan/package.json` | `icons:index` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/build-icon-index.mjs` |
| `sites/leadcarvan/package.json` | `postbuild` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/build-sitemap-xml.mjs` |
| `sites/leadcarvan/package.json` | `prebuild` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/build-icon-index.mjs && node scripts/build-token-index.mjs && node scripts/build-sitemap-index.mjs` |
| `sites/leadcarvan/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4324` |
| `sites/leadcarvan/package.json` | `sitemap:check` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node scripts/build-sitemap-xml.mjs --check` |
| `sites/leadcarvan/package.json` | `sitemap:index` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/build-sitemap-index.mjs` |
| `sites/leadcarvan/package.json` | `sitemap:xml` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/build-sitemap-xml.mjs` |
| `sites/leadcarvan/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src/` |
| `sites/leadcarvan/package.json` | `tokens:check` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node scripts/build-token-index.mjs --check` |
| `sites/leadcarvan/package.json` | `tokens:index` | maintenance | node | unknown | unclassified; inspect before running | `node scripts/build-token-index.mjs` |
| `sites/oneandonlybenji/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/oneandonlybenji/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/oneandonlybenji/package.json` | `check:launch` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node check-launch.mjs` |
| `sites/oneandonlybenji/package.json` | `check:site` | maintenance | node | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `node check-site.mjs` |
| `sites/oneandonlybenji/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4325` |
| `sites/oneandonlybenji/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4325` |
| `sites/wa-aas/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../scripts/dev/run-next-subapp.mjs front-end build` |
| `sites/wa-aas/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../scripts/dev/run-next-subapp.mjs front-end build:ci` |
| `sites/wa-aas/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `sites/wa-aas/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../scripts/dev/run-workspace-dev.mjs front-end` |
| `sites/wa-aas/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../scripts/dev/run-next-subapp.mjs front-end dev` |
| `sites/wa-aas/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../scripts/dev/run-next-subapp.mjs front-end start` |
| `sites/wa-aas/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../scripts/dev/run-next-subapp.mjs front-end start:ci` |
| `sites/wa-aas/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `sites/wa-aas/src/app/package.json` | `build` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end build` |
| `sites/wa-aas/src/app/package.json` | `build:ci` | development | bun | heavy | build, e2e, or full QA command | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end build:ci` |
| `sites/wa-aas/src/app/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `sites/wa-aas/src/app/package.json` | `dev` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-workspace-dev.mjs front-end` |
| `sites/wa-aas/src/app/package.json` | `dev:raw` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end dev` |
| `sites/wa-aas/src/app/package.json` | `lint` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `biome lint .` |
| `sites/wa-aas/src/app/package.json` | `lint:fix` | development | framework | destructive | deploys, provisions, applies migrations, imports, or mutates data | `biome lint --write .` |
| `sites/wa-aas/src/app/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end start` |
| `sites/wa-aas/src/app/package.json` | `start:ci` | development | bun | service | starts a long-running server or dev runtime | `bun ../../../../scripts/dev/run-next-subapp.mjs front-end start:ci` |
| `sites/wa-aas/src/app/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test --path-ignore-patterns '**/node_modules/**' --path-ignore-patterns '**/_next-build-node_modules-*' .` |
| `sites/wa-aas/src/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/wa-aas/src/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/wa-aas/src/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 3000` |
| `sites/wa-aas/src/package.json` | `dev:raw` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 3000` |
| `sites/wa-aas/src/package.json` | `start` | development | bun | service | starts a long-running server or dev runtime | `HOST=localhost PORT=3000 bun --no-install ./dist/server/entry.mjs` |
| `sites/wa-aas/src/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src` |
| `sites/yourhvacinfo/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `astro build` |
| `sites/yourhvacinfo/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/yourhvacinfo/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4322` |
| `sites/yourhvacinfo/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4322` |
| `sites/yoursolarinfo/package.json` | `build` | development | mixed:framework+node | heavy | build, e2e, or full QA command | `astro build && node scripts/prune-placeholder-assets.mjs` |
| `sites/yoursolarinfo/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `astro check` |
| `sites/yoursolarinfo/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `astro dev --host localhost --port 4326` |
| `sites/yoursolarinfo/package.json` | `preview` | maintenance | framework | unknown | unclassified; inspect before running | `astro preview --host localhost --port 4326` |

### tool (178)

| Package | Script | Purpose | Runner | Class | Reason | Command |
| --- | --- | --- | --- | --- | --- | --- |
| `tool/game/Game - Auction/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/Game - Auction/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/Game - game/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/Game - game/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/Game - Loadout/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/Game - Loadout/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/Game - Map_ Inventory_ Guild/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/Game - Map_ Inventory_ Guild/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/Game - Vehicle/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/Game - Vehicle/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Animated Glow Card Display (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Animated Glow Card Display (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Audio Waveform Visualizer (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Audio Waveform Visualizer (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Card Stack (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Card Stack (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Confetti Burst Animation (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Confetti Burst Animation (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/dot matrix background (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/dot matrix background (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Emotional Faces Display (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Emotional Faces Display (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/FrankenFigs (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/FrankenFigs (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Gooey (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Gooey (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Interactive Eye-Following Card (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Interactive Eye-Following Card (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Rekah_ Interactive Grid Gallery (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Rekah_ Interactive Grid Gallery (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Rotating Spherical Plexus Animation (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Rotating Spherical Plexus Animation (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Spinning Wheel Icebreaker Game (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Spinning Wheel Icebreaker Game (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Tarot Reading Web App (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Tarot Reading Web App (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Vinyl Record Player Music App (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Vinyl Record Player Music App (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/game-interactive/Viro Particles (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/game-interactive/Viro Particles (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/game/Genshin Impact TCG (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/game/Genshin Impact TCG (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/resolve-cli/package.json` | `bridge:test` | maintenance | native | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `cd apps/resolve-bridge && python3 -m unittest discover -s tests -v` |
| `tool/resolve-cli/package.json` | `cli` | maintenance | bun | unknown | unclassified; inspect before running | `bun run apps/cli/src/index.ts` |
| `tool/resolve-cli/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test` |
| `tool/resolve-cli/package.json` | `typecheck` | maintenance | framework | unknown | unclassified; inspect before running | `tsc --build` |
| `tool/roadmap/editor-workbench/180-Degree Product Rotation Viewer (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/180-Degree Product Rotation Viewer (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/2. Graphic Editing App/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/2. Graphic Editing App/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/3. Video Editing Tool/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/3. Video Editing Tool/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/3. Video Editing Tool/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test ./src` |
| `tool/roadmap/editor-workbench/4. Sound Editing App/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/4. Sound Editing App/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/5. 3D Object Editor App/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/5. 3D Object Editor App/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/Color Compass (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/Color Compass (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/Custom Suit Designer Tool/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/Custom Suit Designer Tool/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/FigPals Filters (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/FigPals Filters (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/Halftone Image Converter (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/Halftone Image Converter (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/Pattern Generator Tool (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/Pattern Generator Tool (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/Pixel Pal Maker (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/Pixel Pal Maker (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/Tonal Pattern Generator (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/Tonal Pattern Generator (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/Video Storyboard Generator (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/Video Storyboard Generator (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/roadmap/editor-workbench/Wave Animation Generator (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/roadmap/editor-workbench/Wave Animation Generator (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/data-tools/Add Mermaid Diagram (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/data-tools/Add Mermaid Diagram (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/data-tools/Design Circular Organogram (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/data-tools/Design Circular Organogram (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/data-tools/IoT Water Level Monitoring Flowchart (Copy) (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/data-tools/IoT Water Level Monitoring Flowchart (Copy) (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/data-tools/n8n Workflow Diagram Visualization (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/data-tools/n8n Workflow Diagram Visualization (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/data-tools/Organizational Structure Chart (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/data-tools/Organizational Structure Chart (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/data-tools/Swimlane Diagram Creation (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/data-tools/Swimlane Diagram Creation (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/mobile-device/6. Incoming Call Screen (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/mobile-device/6. Incoming Call Screen (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/mobile-device/Analog clock (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/mobile-device/Analog clock (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/mobile-device/Bluetooth Searching Animation (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/mobile-device/Bluetooth Searching Animation (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/mobile-device/Futuristic Battery Icon Design (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/mobile-device/Futuristic Battery Icon Design (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/mobile-device/IOS Style Timer (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/mobile-device/IOS Style Timer (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/mobile-device/Mobile Breathing App (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/mobile-device/Mobile Breathing App (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/mobile-device/Mobile Game Joystick Interface (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/mobile-device/Mobile Game Joystick Interface (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/mobile-device/Modern Car Gauge Cluster (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/mobile-device/Modern Car Gauge Cluster (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/sandbox-apps/mobile-device/Responsive Digital Clock (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/sandbox-apps/mobile-device/Responsive Digital Clock (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/admin-dashboard/AI - Traffic/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/admin-dashboard/AI - Traffic/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/admin-dashboard/CV Upload and Processing Interface (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/admin-dashboard/CV Upload and Processing Interface (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/admin-dashboard/Smart City Dashboard UI (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/admin-dashboard/Smart City Dashboard UI (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/6. Before_After Image Slider (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/6. Before_After Image Slider (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/Cart Offer Progress Bar (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/Cart Offer Progress Bar (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/DBS Multi-Step Form Application (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/DBS Multi-Step Form Application (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/Draincore Youth Website Homepage (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/Draincore Youth Website Homepage (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/Film Strip Photo Template (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/Film Strip Photo Template (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/Glassmorphism Website Showcase (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/Glassmorphism Website Showcase (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/Glassy Blue Crystal Search Bar (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/Glassy Blue Crystal Search Bar (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/Google Play Feature Graphic (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/Google Play Feature Graphic (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/Instagram Profile Mockup (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/Instagram Profile Mockup (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/Language Selector Dropdown Design (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/Language Selector Dropdown Design (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/Newspaper Cuttings Template (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/Newspaper Cuttings Template (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/Phone Number Login Design (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/Phone Number Login Design (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/QR Code Scanning Animation (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/QR Code Scanning Animation (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/Tooltip Onboarding Flow (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/Tooltip Onboarding Flow (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/shell-apps/public-frontend/تطبيق جديد (Community)/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `vite build` |
| `tool/shell-apps/public-frontend/تطبيق جديد (Community)/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `vite` |
| `tool/XX.&4. Creative Manager Plugin - Figma/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `next build --webpack` |
| `tool/XX.&4. Creative Manager Plugin - Figma/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `tool/XX.&4. Creative Manager Plugin - Figma/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `next dev --webpack` |
| `tool/XX.&4. Creative Manager Plugin - Figma/package.json` | `start` | development | framework | service | starts a long-running server or dev runtime | `next start` |
| `tool/XX.&5. Creative Management - Plugin - Video/package.json` | `build` | development | framework | heavy | build, e2e, or full QA command | `next build --webpack` |
| `tool/XX.&5. Creative Management - Plugin - Video/package.json` | `check-types` | development | framework | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `tsc --noEmit` |
| `tool/XX.&5. Creative Management - Plugin - Video/package.json` | `dev` | development | framework | service | starts a long-running server or dev runtime | `next dev --webpack` |
| `tool/XX.&5. Creative Management - Plugin - Video/package.json` | `start` | development | framework | service | starts a long-running server or dev runtime | `next start` |
| `tool/XX.&5. Creative Management - Plugin - Video/package.json` | `test` | development | bun | probe | read-only check, lint, test, validate, plan, audit, or dry-run | `bun test src/app/lib` |

## Standalone Script-Like Files

### apps (556)

| Path | Kind | Referenced by package scripts |
| --- | --- | --- |
| `apps/app-shell-app/content/integrations/scripts/generate-credential-matrix.mjs` | mjs | `apps/app-shell-app/content/integrations/package.json#generate:credential-matrix` |
| `apps/app-shell-app/content/tracking/scripts/generate-platform-event-catalog.mjs` | mjs | `apps/app-shell-app/content/tracking/package.json#generate-platform-event-catalog`<br>`apps/app-shell-app/content/tracking/package.json#check-platform-event-catalog` |
| `apps/app-shell-app/contracts/projects/scripts/generate-workflow-catalog-golden.ts` | ts; shebang /usr/bin/env bun | `apps/app-shell-app/contracts/projects/package.json#catalog:golden:write`<br>`apps/app-shell-app/contracts/projects/package.json#catalog:golden:check` |
| `apps/app-shell-app/contracts/projects/scripts/generate-workflow-templates-golden.ts` | ts; shebang /usr/bin/env bun | `apps/app-shell-app/contracts/projects/package.json#templates:golden:write`<br>`apps/app-shell-app/contracts/projects/package.json#templates:golden:check` |
| `apps/app-shell-app/platform-ops/scripts/config/browser-mutation.d.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/config/browser-mutation.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/config/browser-mutation.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/config/domains.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/config/offline-mode.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/config/offline-runtime.d.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/config/offline-runtime.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/config/offline-runtime.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/config/ports.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/config/ports.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/db/append-only-protection-analysis.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/db/append-only-protection-analysis.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/db/append-only-protection-audit.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#db:append-only-audit` |
| `apps/app-shell-app/platform-ops/scripts/db/apply-local-data-targets.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#db:local:apply`<br>`package.json#db:local:apply` |
| `apps/app-shell-app/platform-ops/scripts/db/chat-schema-smoke.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/db/check-data-authority.mjs` | mjs; shebang /usr/bin/env node | `launch/package.json#db:data-authority` |
| `apps/app-shell-app/platform-ops/scripts/db/check-data-authority.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/db/check-data-model-pr.mjs` | mjs; shebang /usr/bin/env node | `package.json#data-model:pr-check` |
| `apps/app-shell-app/platform-ops/scripts/db/check-flyway-duplicate-versions.mjs` | mjs; shebang /usr/bin/env bun | `package.json#db:migrations:check-duplicates` |
| `apps/app-shell-app/platform-ops/scripts/db/check-flyway-duplicate-versions.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/db/check-game-asset-catalog-model-drift.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/db/check-game-economy-model-drift.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/db/check-game-titles-model-drift.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/db/check-packed-drizzle-contracts.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/db/check-schema-model-contracts.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/db/check-schema-pack-drift.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/db/creative-schema-smoke.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/db/crm-schema-smoke.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#db:crm:smoke` |
| `apps/app-shell-app/platform-ops/scripts/db/finance-schema-smoke.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/db/flyway-docker.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#db:flyway`<br>`launch/package.json#db:flyway:info`<br>`launch/package.json#db:flyway:validate`<br>`launch/package.json#db:docker:migrate`<br>`package.json#db:flyway` |
| `apps/app-shell-app/platform-ops/scripts/db/flyway-smoke.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#db:migrations:smoke` |
| `apps/app-shell-app/platform-ops/scripts/db/foreign-key-index-analysis.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/db/foreign-key-index-analysis.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/db/foreign-key-index-audit.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#db:foreign-key-index-audit` |
| `apps/app-shell-app/platform-ops/scripts/db/generate-platform-schema-pack.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#db:schema:generate`<br>`launch/package.json#migration:schema-packs`<br>`package.json#db:schema:generate` |
| `apps/app-shell-app/platform-ops/scripts/db/migration-compat-rules.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/db/migration-compat-rules.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#db:migrations:doctor`<br>`launch/package.json#db:migrations:source-check`<br>`package.json#db:migrations:doctor` |
| `apps/app-shell-app/platform-ops/scripts/db/migration-locations.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/db/platform-schema-smoke.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/db/projects-schema-smoke.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/db/schema-smoke-utils.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/db/sql-docker-connectivity.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#db:sql:docker-connectivity` |
| `apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs` | mjs; shebang /usr/bin/env node | `launch/package.json#db:sql:ownership-guard`<br>`package.json#index:sql:ownership` |
| `apps/app-shell-app/platform-ops/scripts/db/sql-port-app-filename-guard.mjs` | mjs; shebang /usr/bin/env node | `launch/package.json#db:sql:naming-guard`<br>`package.json#index:sql:filename-guard` |
| `apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs` | mjs; shebang /usr/bin/env node | `package.json#index:sql:phase1`<br>`package.json#index:sql:phase1:check`<br>`package.json#index:sql:phase2`<br>`package.json#index:sql:phase2:check` |
| `apps/app-shell-app/platform-ops/scripts/db/sql-runtime-drift-report.mjs` | mjs; shebang /usr/bin/env node | `package.json#db:sql:runtime-drift` |
| `apps/app-shell-app/platform-ops/scripts/db/sync-schema-packs.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#db:schema:sync`<br>`package.json#db:schema:sync` |
| `apps/app-shell-app/platform-ops/scripts/db/tenant-isolation-runtime-proof.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/db/verify-packed-drizzle.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/blue-green-deploy.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/bluegreen-common.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/canary-rollout.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/check-encrypted-secrets.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-frontend.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-tunnel.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/create-integration-runtime-scaffold.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/create-integration-runtime-scaffold.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/deploy-all.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/deploy-all.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/deploy-linode.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/deploy.js` | js; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/deploy.local.example.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/deploy.local.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/error-budget.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/fetch-linode-pins.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/flip-active-color.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/launch-linode-vm.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/linode-preflight.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/migrate-postgres-to-linode.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/notify-alert.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/preview-env.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/promote.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/provision-vps-manual.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/provision-vps.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/push-linode-updates.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/reconcile.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/release-manifest.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/release-policy.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/sbom-diff.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/scaffold-release.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/secrets-loader.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/slo-check.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/verify-image.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/deploy/write-github-actions-deploy-config.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/dev/apply-crm-duplicate-email-suppression.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backend-rebuild-restart.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-bestcompany-solar-companies.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-community-platform-prospects.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-connecticut-medspa-companies.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-docker-crm-data.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-government-contractors-invoice-factoring-companies.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-hvac-companies.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-landscaping-companies.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-nrca-es1-gt1-roofing-companies.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-roofing-companies.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-solar-installer-companies.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-us-college-companies.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-us-medspa-companies.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/backup-cold-data.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/build-cron247.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/dev/build-profiles.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/build-update-hook.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/build-update.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/build-workspace.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/build-workspace.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/build-workspace.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/cache-clean.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/capture-build-cache-reports.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/check-local-runtime.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#run:app:doctor` |
| `apps/app-shell-app/platform-ops/scripts/dev/check-mount-parity.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/check-tunnel-origins.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/check-tunnel-origins.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/classify-crm-contact-sources.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/clean-all-projects.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/dev/clear-dev-ports.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/clear-dev-ports.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/dev/clear-dev-ports.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-artifacts.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-cache-targets.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-cache-targets.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-domain-tunnel.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-domain-tunnel.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-environment-animation.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-environment-animation.styles.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-leadcaravan-backend-config.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-session.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-stack-config.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-stack-config.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-ui.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-ui.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-with-linode-backend.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/dev-with-linode-db.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/discover-crm-company-owned-sites.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/docker-runtime.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/docker-runtime.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/doctor-docker.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/doctor-docker.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/doctor-machine.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/doctor-machine.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/enable-local-crm-feature-flag.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/focus-workspace.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/focus-workspace.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/frontend-rebuild-restart.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/guard-root-install.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/dev/guard-root-install.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/import-crm-company-owned-site-discoveries.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/import-crm-facebook-group-content.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/import-crm-facebook-groups-as-sources.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/integrate-refresh.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/dev/launcher-delivery-checks.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/launcher-delivery-checks.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/measure-build-times.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/next-build-cache.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/next-build-cache.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/next-dev-manifest-fallbacks.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/next-dev-manifest-fallbacks.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/next-locks.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/next-locks.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/normalize-crm-company-domains.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/plan-crm-company-enrichment-batch.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/plan-crm-company-external-discovery.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/port-guard.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/ports.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/dev/preflight-runtime.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/preflight-runtime.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/prepare-dev-scope.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/prepare-dev-scope.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/print-urls.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/print-urls.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/qa-frontend-stack.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/repo-root-integrity.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/repo-root-integrity.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/restart-p0-smoke.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/review-crm-company-enrichment-promotions.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-dev-stack.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-dev-stack.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs` | mjs; shebang /usr/bin/env bun | `apps/chat-app/src/app/package.json#build`<br>`apps/chat-app/src/app/package.json#build:ci`<br>`apps/chat-app/src/app/package.json#dev:raw`<br>`apps/chat-app/src/app/package.json#start`<br>`apps/chat-app/src/app/package.json#start:ci` |
| `apps/app-shell-app/platform-ops/scripts/dev/run-root-build.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-root-build.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-root-dev.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-root-dev.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-root-server.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-root-server.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-static-server.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-turbo-dev.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-turbo-task.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-turbo-task.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/run-workspace-dev.mjs` | mjs; shebang /usr/bin/env bun | `apps/chat-app/src/app/package.json#dev` |
| `apps/app-shell-app/platform-ops/scripts/dev/scheduled-main-postgres-backup.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/search-crm-company-owned-sites.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/seed-crm-company-enrichment-providers.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/seed-crm-contact-enrichment-review-queue.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/seed-crm-enrichment-providers.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/seed-next-volumes.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/send-test-email.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/dev/send-warmup-email.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/dev/setup-local-machine.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/dev/sites-local-docker-cutover.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/smoke-runtime.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/smoke-server-launcher-package.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/smoke-server-launcher-package.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/start-docker-crm.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/platform-ops/scripts/dev/start-frontend-stack.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/start-redpanda.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/start-sites.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/start-sites.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/start-workspace.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/start-workspace.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/start-workspace.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/summarize-server-launcher-log.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/summarize-server-launcher-log.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/tail-shell-stack-logs.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/train-animation.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/turbo-runner.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/dev/turbo-runner.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/dev/verify-dev-stack.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/verify-main-postgres-backup.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/verify-root-runtime.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/dev/wsl-optimizer.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/app-shell-master.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/app-shell-route-state.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/calendar-integration-smoke.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/chat-production-smoke.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/chat-smoke.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/creative-create.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/creative-ga-route-ux.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/creative-live-backend-smoke.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/creative-publish.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/creative-smoke.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/crm-contacts-leadcaravan.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/crm-launch.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/crm-public-signing.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/finance-live-backend-smoke.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/finance-smoke.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/launchpad-visual.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/legal-production-smoke.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/loading-recovery-contract.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/loading-test-control.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/loading-test-control.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/offline-mode.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/project-management-smoke.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/public-auth-smoke.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/public-frontend-accessibility.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/public-frontend-screenshot.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/sandbox-smoke.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/solar-product-handoff.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/workflow-builder.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/workspace-context-switcher-ui.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/e2e/workspace-context-switcher.spec.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/generate-import-graph.ts` | ts; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/import/run-import-packs.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#migration:import-packs`<br>`launch/package.json#import:packs` |
| `apps/app-shell-app/platform-ops/scripts/quality/agent-hardening-check.cjs` | cjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/app-page-hydration-index.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/audit-chart-convergence.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/audit-crm-company-enrichment-readiness.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/audit-crm-funded-startup-identity.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/audit-crm-funded-startup-identity.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/audit-public-routes.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#quality:public-routes:audit`<br>`package.json#quality:public-routes:audit` |
| `apps/app-shell-app/platform-ops/scripts/quality/backend-endpoint-access.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/backend-endpoint-access.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/backfill-crm-company-contacts.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/backfill-crm-company-contacts.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/backfill-crm-company-niches.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/backfill-crm-company-niches.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-accessible-tokens.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#quality:accessible-tokens`<br>`package.json#quality:accessible-tokens` |
| `apps/app-shell-app/platform-ops/scripts/quality/check-api-version-policy.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-api-version-policy.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-app-service-boundaries.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-app-shell-data-readiness.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-app-shell-data-readiness.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-applied-migration-edits.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-asset-storage.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-backend-action-inventory.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-backend-boundaries.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-backend-sitemap.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-biome-format-changed.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-boundaries-stale.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-boundaries-stale.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-boundaries-yml.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-boundaries.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-build-time-plan.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-content-schemas.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-creative-routing-runtime.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-crm-contact-enrichment-backlog.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-crm-conversation-tree-automation.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-crm-end-to-end.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-crm-enrichment-provider-catalog.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-crm-launch-readiness.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.mjs` | mjs; shebang /usr/bin/env bun | `package.json#quality:crm-projects-data` |
| `apps/app-shell-app/platform-ops/scripts/quality/check-crm-projects-data-readiness.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-crm-ui-runtime.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-crm-ui-runtime.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-device-surfaces.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-disk-budget.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-elevated-access-policy.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-feature-flag-hygiene.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-feature-flag-hygiene.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-finance-card-runtime-proof.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-flyway-applied-migrations.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-git-hygiene.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-github-actions-required-checks.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-handrolled-buttons.mjs` | mjs; shebang /usr/bin/env node | `package.json#check:handrolled-buttons` |
| `apps/app-shell-app/platform-ops/scripts/quality/check-handrolled-components.mjs` | mjs; shebang /usr/bin/env node | `package.json#check:handrolled-components` |
| `apps/app-shell-app/platform-ops/scripts/quality/check-identity-surface.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-index-accuracy.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-large-files.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-memory.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-naming-conventions.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-next-build-error-suppression.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-no-foreign-artifacts.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-objects.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-package-build-policy.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-package-inventory.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-permission-catalog.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-postcss-config-variants.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-postgres-only-app-data.mjs` | mjs | `package.json#quality:postgres-only-app-data` |
| `apps/app-shell-app/platform-ops/scripts/quality/check-postgres-only-app-data.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-projects-google-oauth-readiness.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-projects-launch-readiness.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-projects-launch-readiness.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-public-auth-live.mjs` | mjs | `apps/app-shell-app/src/app/package.json#check:public-auth-live` |
| `apps/app-shell-app/platform-ops/scripts/quality/check-rbac-app-tool-entitlements.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-readme-links.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-readmes.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-repo-metadata.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-repo-structure.mjs` | mjs | `launch/package.json#check:repo-structure`<br>`package.json#check:repo-structure` |
| `apps/app-shell-app/platform-ops/scripts/quality/check-rls-policy-coverage.mjs` | mjs; shebang /usr/bin/env node | `launch/package.json#security:rls`<br>`package.json#security:rls` |
| `apps/app-shell-app/platform-ops/scripts/quality/check-role-bundle-permissions.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-scripts.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-secret-hygiene.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-service-require-paths.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-skill-health.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/check-telephony-p0-safety.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/checklist-portfolio.mjs` | mjs; shebang /usr/bin/env node | `package.json#checklist:portfolio`<br>`package.json#checklist:phases` |
| `apps/app-shell-app/platform-ops/scripts/quality/clean-bloat.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/clean-build-node-modules.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/content-schema-changelog.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/feature-flag-yaml-coexistence.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-api-ownership-list.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-api-ownership-list.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-backend-controller-list.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-backend-controller-list.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-contract-test-matrix.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-contract-test-matrix.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-fallback-inventory.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-fallback-inventory.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-mobile-smoke-list.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-mobile-smoke-list.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-route-smoke-list.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-route-smoke-list.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-source-fallback-audit.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/full-ga-source-fallback-audit.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/generate-crm-solar-research-manifest.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/generate-crm-solar-research-manifest.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/generate-niche-client-optimization-report.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/generate-release-sbom.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/generate-rls-forward-hardening.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/generate-rls-forward-hardening.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/generate-rls-policy-baseline.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/index-refresh-coverage.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/index-refresh-coverage.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/lint-all-apps.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/master-chief-report.mjs` | mjs; shebang /usr/bin/env node | `package.json#report:master-chief`<br>`package.json#report:master-chief:check` |
| `apps/app-shell-app/platform-ops/scripts/quality/master-chief-report.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/master-refresh.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/master-refresh.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/memory-organize.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/memory-organize.test.mjs` | mjs | `package.json#memory:organize:test` |
| `apps/app-shell-app/platform-ops/scripts/quality/platform-event-inventory.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/platform-event-inventory.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/provider-consent-guard.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/provider-consent-guard.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/refresh-index-reports.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/refresh-indexes.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/refresh-indexes.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/report-asset-storage.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/report-ds-handrolled.mjs` | mjs; shebang /usr/bin/env node | `package.json#report:ds-handrolled` |
| `apps/app-shell-app/platform-ops/scripts/quality/report-github-actions-runtime.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/report-public-asset-readiness.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/report-queue-activate.mjs` | mjs; shebang /usr/bin/env node | `package.json#checklist:queue:activate` |
| `apps/app-shell-app/platform-ops/scripts/quality/report-queue-checklists.mjs` | mjs; shebang /usr/bin/env node | `package.json#checklist:queue` |
| `apps/app-shell-app/platform-ops/scripts/quality/rls-policy-analysis.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/rls-policy-analysis.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/roadmap-status.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/root-build-warning-summary.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/root-launch-command-contract.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/root-script-matrix.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/root-script-matrix.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/route-index-generators/generate-all-route-asset-index.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/route-index-generators/generate-focused-app-page-index.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/route-index-generators/generate-sandbox-app-page-index.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/route-index-generators/generate-standalone-sites-routing-index.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/route-index-generators/generate-tools-page-ownership-index.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/route-index-generators/generate-tools-page-ownership-index.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/route-index-master.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/route-index-master.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/run-app-qa.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/run-crm-e2e-stack.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/run-qa-fast.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/run-qa.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/run-wcag-audit.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/scan-skill-misfires.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/script-inventory.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/script-inventory.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/scrolls-sync.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/service-workspace-runner.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/service-workspace-runner.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/quality/site-creative-builder-matrix.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/site-page-index.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/site-page-index.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/skill-router.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/smoke-reachability-policy.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/smoke-reachability-policy.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/smoke-subapp-responsive.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/smoke-workspace-routes.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/quality/sprint-update.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/strategy-make-checklist.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/strategy-report-index.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/strategy-report-index.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/strategy-reroll.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/strategy-reroll.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/strategy-verify.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/sync-tool-readmes.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/quality/update-pm-scrolls.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/quality/validate-chat-webhook-contract.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/shared/crm-company-enrichment-utils.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/shared/crm-enrichment-utils.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/shared/data-authority.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/shared/delete-path-guard.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/shared/exit-codes.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/shared/exit-codes.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/shared/page-view-helpers.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/shared/process-utils.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/shared/process-utils.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/shared/script-descriptions.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/shared/script-result.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/shared/workspace-map.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/shared/write-preflight.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/shared/write-preflight.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/testing/check-coverage-threshold.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/testing/e2e-runtime.test.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/e2e-runtime.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/e2e-server-guard.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/fail-on-empty-reporter.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/testing/fail-on-empty-reporter.test.mjs` | mjs |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright-output.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.app-shell.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.calendar.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.chat.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.creative-create.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.creative-ga-ux.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.creative-live.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.creative-publish.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.creative.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.crm-loading.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.crm-public-signing.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.crm.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.finance-live.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.finance.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.launchpad-visual.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.legal-staging.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.offline.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.projects.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.public-frontend.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.sandbox.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.solar-product-handoff.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/playwright.workflow-builder.config.ts` | ts |  |
| `apps/app-shell-app/platform-ops/scripts/testing/run-e2e-all.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/app-shell-app/platform-ops/scripts/testing/test-changed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/platform-ops/scripts/testing/test-changed.test.ts` | ts |  |
| `apps/app-shell-app/platform/contracts/scripts/build-cjs.cjs` | cjs; shebang /usr/bin/env node | `apps/app-shell-app/platform/contracts/package.json#build`<br>`apps/app-shell-app/platform/contracts/package.json#test` |
| `apps/app-shell-app/platform/contracts/scripts/smoke-test.cjs` | cjs; shebang /usr/bin/env node | `apps/app-shell-app/platform/contracts/package.json#test` |
| `apps/app-shell-app/scripts/bun-test.d.ts` | ts |  |
| `apps/app-shell-app/scripts/check-cloudflare-domain-strategy.ts` | ts; shebang /usr/bin/env bun | `package.json#cf:tunnel:check`<br>`package.json#cf:tunnel:generate`<br>`package.json#cf:tunnel:plan`<br>`package.json#cf:tunnel:sync` |
| `apps/app-shell-app/scripts/clear-stale-next-locks.mjs` | mjs; shebang /usr/bin/env node | `apps/app-shell-app/src/app/package.json#clean:next-locks` |
| `apps/app-shell-app/scripts/healthcheck.mjs` | mjs; shebang /usr/bin/env bun | `apps/app-shell-app/src/app/package.json#healthcheck` |
| `apps/app-shell-app/scripts/run-next.mjs` | mjs; shebang /usr/bin/env bun | `apps/app-shell-app/src/app/package.json#build`<br>`apps/app-shell-app/src/app/package.json#build:ci`<br>`apps/app-shell-app/src/app/package.json#start`<br>`apps/app-shell-app/src/app/package.json#start:ci` |
| `apps/app-shell-app/scripts/set-urls-dev.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/scripts/set-urls-prod.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/app-shell-app/src/app/api/claude/chat-plugin/tools/route.ts` | ts |  |
| `apps/app-shell-app/src/app/api/gemini/chat-plugin/tools/route.ts` | ts |  |
| `apps/app-shell-app/src/app/api/openai/chat-plugin/tools/route.ts` | ts |  |
| `apps/app-shell-app/src/app/components/tools/airtable-tool-catalog.generated.ts` | ts |  |
| `apps/app-shell-app/src/app/components/tools/tool-catalog.test.ts` | ts |  |
| `apps/app-shell-app/src/app/components/tools/tool-catalog.ts` | ts |  |
| `apps/app-shell-app/src/app/components/tools/tool-data-policy.ts` | ts |  |
| `apps/app-shell-app/src/app/components/tools/tool-local-docker-runtime.generated.ts` | ts |  |
| `apps/app-shell-app/src/app/components/tools/tool-shell-migration.test.ts` | ts |  |
| `apps/app-shell-app/src/app/components/tools/toolWorkbenchModel.test.ts` | ts |  |
| `apps/app-shell-app/src/app/components/tools/toolWorkbenchModel.ts` | ts |  |
| `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` | ts |  |
| `apps/app-shell-app/src/sandbox/scripts/check-style-contract.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/app-shell-app/src/sandbox/src/pages/tools/_micro-app-kit/index.ts` | ts |  |
| `apps/app-shell-app/src/sandbox/src/pages/tools/_micro-app-kit/types.ts` | ts |  |
| `apps/app-shell-app/src/sandbox/src/pages/tools/AutoMeet.logic.test.ts` | ts |  |
| `apps/app-shell-app/src/sandbox/src/pages/tools/AutoMeet.logic.ts` | ts |  |
| `apps/app-shell-app/src/sandbox/src/pages/tools/dev-page-style-contract.test.ts` | ts |  |
| `apps/app-shell-app/src/sandbox/src/pages/tools/micro-tool-style-contract.test.ts` | ts |  |
| `apps/app-shell-app/src/sandbox/src/scripts/analyze-build.js` | js |  |
| `apps/chat-app/scripts/dev.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/chat-app/scripts/generate-postgres-schema-pack.mjs` | mjs | `apps/chat-app/src/app/package.json#schema:postgres` |
| `apps/chat-app/scripts/import-airtable-chat-data.mjs` | mjs | `apps/chat-app/src/app/package.json#import:airtable-chat` |
| `apps/chat-app/scripts/run-next.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/chat-app/src/app/api/openai/chat-plugin/tools/route.next.ts` | ts |  |
| `apps/chat-app/src/app/api/openai/chat-plugin/tools/route.test.ts` | ts |  |
| `apps/chat-app/src/app/api/tech-cli/scripts/route.next.ts` | ts |  |
| `apps/creative-app/scripts/generate-postgres-schema-pack.mjs` | mjs | `apps/creative-app/src/app/package.json#schema:postgres` |
| `apps/creative-app/scripts/import-discord-swipe-file.mjs` | mjs |  |
| `apps/creative-app/scripts/seed-postgres.ts` | ts | `apps/creative-app/src/app/package.json#seed:postgres` |
| `apps/creative-app/scripts/sync-airtable-to-creative.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/creative-app/scripts/sync-builder-ds-tokens.ts` | ts; shebang /usr/bin/env bun | `apps/creative-app/src/app/package.json#sync:builder-ds-tokens` |
| `apps/creative-app/scripts/sync-client-success-sites.ts` | ts; shebang /usr/bin/env bun | `apps/creative-app/src/app/package.json#sync:client-success-sites` |
| `apps/creative-app/scripts/sync-lead-caravan-content-defaults.ts` | ts; shebang /usr/bin/env bun | `apps/creative-app/src/app/package.json#sync:lead-caravan-content` |
| `apps/creative-app/scripts/sync-starter-templates-to-builder.ts` | ts; shebang /usr/bin/env bun | `apps/creative-app/src/app/package.json#sync:starter-templates` |
| `apps/crm-app/scripts/check-crm-classes.mjs` | mjs | `apps/crm-app/package.json#crm:class-audit`<br>`apps/crm-app/src/app/package.json#crm:class-audit` |
| `apps/crm-app/scripts/check-crm-dependency-contract.mjs` | mjs; shebang /usr/bin/env bun | `apps/crm-app/src/app/package.json#quality:dependencies` |
| `apps/crm-app/scripts/check-crm-dependency-contract.test.mjs` | mjs | `apps/crm-app/src/app/package.json#quality:dependencies` |
| `apps/crm-app/scripts/check-crm-live-routes.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/crm-app/scripts/check-crm-surface-inventory.mjs` | mjs; shebang /usr/bin/env bun | `apps/crm-app/package.json#surface:inventory` |
| `apps/crm-app/scripts/check-crm-tooltips.mjs` | mjs | `apps/crm-app/package.json#crm:tooltip-audit`<br>`apps/crm-app/src/app/package.json#crm:tooltip-audit` |
| `apps/crm-app/scripts/generate-funded-startup-prospects.mjs` | mjs; shebang /usr/bin/env node |  |
| `apps/crm-app/scripts/generate-postgres-schema-pack.mjs` | mjs | `apps/crm-app/package.json#schema:postgres`<br>`apps/crm-app/src/app/package.json#schema:postgres` |
| `apps/crm-app/scripts/import-conversation-tree-sheet.mjs` | mjs; shebang /usr/bin/env bun | `apps/crm-app/package.json#conversation-tree:import`<br>`apps/crm-app/src/app/package.json#conversation-tree:import` |
| `apps/crm-app/scripts/refactor-crm-tooltips.mjs` | mjs | `apps/crm-app/package.json#crm:tooltip-refactor`<br>`apps/crm-app/src/app/package.json#crm:tooltip-refactor` |
| `apps/finance-app/scripts/apply-airtable-raw-schema-pack.mjs` | mjs; shebang /usr/bin/env bun | `apps/finance-app/src/app/package.json#schema:airtable-raw:apply` |
| `apps/finance-app/scripts/apply-airtable-raw-schema-pack.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/finance-app/scripts/generate-airtable-raw-postgres-pack.mjs` | mjs | `apps/finance-app/src/app/package.json#schema:airtable-raw:postgres` |
| `apps/finance-app/scripts/generate-postgres-schema-pack.mjs` | mjs | `apps/finance-app/src/app/package.json#schema:postgres` |
| `apps/finance-app/scripts/sync-airtable-to-finance.mjs` | mjs; shebang /usr/bin/env node | `apps/finance-app/src/app/package.json#sync:airtable`<br>`apps/finance-app/src/app/package.json#sync:airtable:dry` |
| `apps/product-app/scripts/generate-postgres-schema-pack.mjs` | mjs |  |
| `apps/product-app/scripts/parse-seasonal-offers.ts` | ts |  |
| `apps/product-app/scripts/run-golden-scenario.sh` | sh; shebang /usr/bin/env bash |  |
| `apps/product-app/scripts/run-product-diagnostics.mjs` | mjs; shebang /usr/bin/env bun | `apps/product-app/src/app/package.json#diagnostics`<br>`apps/product-app/src/app/package.json#diagnostics:print-cron` |
| `apps/product-app/scripts/seed-seasonal-offers.ts` | ts | `apps/product-app/src/app/package.json#seed:seasonal-offers` |
| `apps/project-management-app/scripts/generate-postgres-schema-pack.mjs` | mjs | `apps/project-management-app/src/app/package.json#schema:postgres` |
| `apps/project-management-app/scripts/guarded-drizzle-push.mjs` | mjs; shebang /usr/bin/env node | `apps/project-management-app/src/app/package.json#db:push` |
| `apps/project-management-app/scripts/offline-sw.js` | js |  |
| `apps/project-management-app/scripts/quality/check-app-css-raw-units.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/project-management-app/scripts/quality/check-app-css-raw-units.test.mjs` | mjs |  |
| `apps/project-management-app/scripts/quality/check-route-ownership-parity.mjs` | mjs; shebang /usr/bin/env bun | `package.json#quality:projects-route-ownership` |
| `apps/project-management-app/scripts/sync-airtable-to-projects.mjs` | mjs; shebang /usr/bin/env node | `apps/project-management-app/src/app/package.json#sync:airtable`<br>`apps/project-management-app/src/app/package.json#sync:airtable:dry` |
| `apps/project-management-app/src/app/scripts/build-project-overview-index.mjs` | mjs; shebang /usr/bin/env bun | `apps/project-management-app/src/app/package.json#build:overview-index` |
| `apps/project-management-app/src/app/scripts/build-project-overview-index.test.mjs` | mjs |  |
| `apps/project-management-app/src/app/scripts/build-scrolls-manifest.mjs` | mjs; shebang /usr/bin/env bun | `apps/project-management-app/src/app/package.json#build:scrolls-manifest` |
| `apps/project-management-app/src/app/scripts/ingest-scrolls-postgres.mjs` | mjs; shebang /usr/bin/env bun | `apps/project-management-app/src/app/package.json#ingest:scrolls-postgres` |
| `apps/project-management-app/src/app/scripts/support-integration-events.mjs` | mjs; shebang /usr/bin/env bun | `apps/project-management-app/src/app/package.json#support:integration-events` |
| `apps/project-management-app/src/app/scripts/sync-scrolls-task-collaboration.mjs` | mjs; shebang /usr/bin/env bun |  |
| `apps/tech-app/scripts/check-style-contract.mjs` | mjs; shebang /usr/bin/env bun | `apps/tech-app/src/app/package.json#check:style-contract` |
| `apps/tech-app/src/scripts/analyze-build.js` | js |  |

### design_system (29)

| Path | Kind | Referenced by package scripts |
| --- | --- | --- |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` | ts |  |
| `design_system/scripts/check-app-component-boundaries.mjs` | mjs | `package.json#check:ui-boundaries` |
| `design_system/scripts/check-component-coverage.mjs` | mjs; shebang /usr/bin/env node | `package.json#check:component-coverage` |
| `design_system/scripts/check-design-system-base.mjs` | mjs | `design_system/tokens/JSON/package.json#check:structure` |
| `design_system/scripts/check-design-system-intake.mjs` | mjs | `design_system/assets/package.json#check:catalog`<br>`design_system/base/package.json#check:intake` |
| `design_system/scripts/check-font-asset-intake.mjs` | mjs; shebang /usr/bin/env node | `design_system/assets/package.json#check:fonts` |
| `design_system/scripts/check-font-token-gaps.mjs` | mjs | `design_system/tokens/JSON/package.json#check:font-tokens` |
| `design_system/scripts/check-motion-system.mjs` | mjs |  |
| `design_system/scripts/check-shader-canvas-pixels.mjs` | mjs | `design_system/tokens/JSON/package.json#check:shader-canvas`<br>`design_system/tokens/JSON/package.json#check:shader-optimization` |
| `design_system/scripts/check-shader-tokenization.mjs` | mjs | `design_system/tokens/JSON/package.json#check:shader-tokenization`<br>`design_system/tokens/JSON/package.json#check:shader-optimization` |
| `design_system/scripts/check-site-color-primitives.mjs` | mjs; shebang /usr/bin/env node | `design_system/base/package.json#tokens:sites:check`<br>`design_system/base/package.json#tokens:sites:list` |
| `design_system/scripts/check-site-motion-tokens.mjs` | mjs; shebang /usr/bin/env node | `design_system/base/package.json#motion:sites:check`<br>`design_system/base/package.json#motion:sites:sync` |
| `design_system/scripts/check-size-token-gaps.mjs` | mjs | `design_system/tokens/JSON/package.json#check:size-tokens` |
| `design_system/scripts/check-three-system.mjs` | mjs | `design_system/three-system/package.json#check:catalog` |
| `design_system/scripts/check-token-contrast.mjs` | mjs | `design_system/tokens/JSON/package.json#check:contrast` |
| `design_system/scripts/check-token-css-layout.mjs` | mjs; shebang /usr/bin/env node | `design_system/base/package.json#check:css-layout` |
| `design_system/scripts/generate-app-component-checklists.mjs` | mjs | `design_system/tokens/JSON/package.json#generate:app-component-checklists` |
| `design_system/scripts/generate-app-component-duplicates.mjs` | mjs | `design_system/tokens/JSON/package.json#generate:app-component-duplicates` |
| `design_system/scripts/generate-app-component-mirror-matrix.mjs` | mjs |  |
| `design_system/scripts/generate-app-page-checklists.mjs` | mjs | `design_system/tokens/JSON/package.json#generate:app-page-checklists` |
| `design_system/scripts/generate-app-tokenization-checklists.mjs` | mjs | `design_system/tokens/JSON/package.json#generate:app-tokenization-checklists` |
| `design_system/scripts/generate-component-overlap-goal-audit.mjs` | mjs |  |
| `design_system/scripts/generate-design-tokens.mjs` | mjs | `design_system/tokens/JSON/package.json#generate:tokens` |
| `design_system/scripts/generate-runtime-source-audit.mjs` | mjs | `design_system/tokens/JSON/package.json#generate:runtime-source-audit` |
| `design_system/scripts/migrate-app-local-component-imports.mjs` | mjs |  |
| `design_system/scripts/migrate-app-ui-kit-consumers.mjs` | mjs |  |
| `design_system/scripts/module-catalog-app-groups.mjs` | mjs |  |
| `design_system/scripts/sync-vendored-tokens.mjs` | mjs; shebang /usr/bin/env node | `design_system/base/package.json#tokens:vendor:check`<br>`design_system/base/package.json#tokens:vendor:sync` |
| `design_system/scripts/tokenize-app-css.mjs` | mjs | `design_system/tokens/JSON/package.json#tokenize:apps` |

### launch (4)

| Path | Kind | Referenced by package scripts |
| --- | --- | --- |
| `launch/cloudflare/scripts/cf-audit.sh` | sh; shebang /usr/bin/env bash |  |
| `launch/cloudflare/workers/agents-context-api/scripts/issue-api-key.mjs` | mjs; shebang /usr/bin/env node | `launch/cloudflare/workers/agents-context-api/package.json#key:issue` |
| `launch/cloudflare/workers/agents-context-api/scripts/sync-agents-context.mjs` | mjs; shebang /usr/bin/env node | `launch/cloudflare/workers/agents-context-api/package.json#sync`<br>`launch/cloudflare/workers/agents-context-api/package.json#sync:apply` |
| `launch/cloudflare/workers/edge-router/scripts/sync-motion-system-r2.mjs` | mjs; shebang /usr/bin/env node | `launch/cloudflare/workers/edge-router/package.json#sync:motion-system` |

### libraries (1)

| Path | Kind | Referenced by package scripts |
| --- | --- | --- |
| `libraries/pipeline-runtime/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `libraries/pipeline-runtime/package.json#test` |

### server-launcher (2)

| Path | Kind | Referenced by package scripts |
| --- | --- | --- |
| `server-launcher/launch/cloudflare/scripts/cf-audit.sh` | sh; shebang /usr/bin/env bash |  |
| `server-launcher/launch/cloudflare/workers/edge-router/scripts/sync-motion-system-r2.mjs` | mjs; shebang /usr/bin/env node | `server-launcher/launch/cloudflare/workers/edge-router/package.json#sync:motion-system` |

### services (214)

| Path | Kind | Referenced by package scripts |
| --- | --- | --- |
| `services/App-Shell/agent-evals-local/scripts/agent-browser-smoke.mjs` | mjs | `services/App-Shell/agent-evals-local/package.json#smoke:agent-browser` |
| `services/App-Shell/agent-evals-local/scripts/browser-use-runner.py` | py; shebang /usr/bin/env python3 |  |
| `services/App-Shell/agent-evals-local/scripts/browser-use-smoke.sh` | sh; shebang /usr/bin/env bash | `services/App-Shell/agent-evals-local/package.json#smoke:browser-use` |
| `services/App-Shell/agent-evals-local/scripts/common.sh` | sh; shebang /usr/bin/env bash |  |
| `services/App-Shell/agent-evals-local/scripts/goose-smoke.sh` | sh; shebang /usr/bin/env bash | `services/App-Shell/agent-evals-local/package.json#smoke:goose` |
| `services/App-Shell/agent-evals-local/scripts/load-env.mjs` | mjs |  |
| `services/App-Shell/agent-evals-local/scripts/openclaw-smoke.mjs` | mjs | `services/App-Shell/agent-evals-local/package.json#smoke:openclaw` |
| `services/App-Shell/agent-evals-local/scripts/run-comparison.mjs` | mjs | `services/App-Shell/agent-evals-local/package.json#compare` |
| `services/App-Shell/agent-evals-local/scripts/setup-browser-use.sh` | sh; shebang /usr/bin/env bash | `services/App-Shell/agent-evals-local/package.json#setup:browser-use` |
| `services/App-Shell/agent-evals-local/scripts/setup-goose.sh` | sh; shebang /usr/bin/env bash | `services/App-Shell/agent-evals-local/package.json#setup:goose` |
| `services/App-Shell/agent-evals-local/scripts/setup-uv.sh` | sh; shebang /usr/bin/env bash | `services/App-Shell/agent-evals-local/package.json#setup:uv` |
| `services/App-Shell/app-shell/scripts/build.mjs` | mjs; shebang /usr/bin/env bun | `services/chat/chat-gateway/package.json#build`<br>`services/chat/chat-gateway/package.json#build:ci` |
| `services/App-Shell/app-shell/scripts/check-types.mjs` | mjs; shebang /usr/bin/env bun | `services/chat/chat-gateway/package.json#check-types` |
| `services/App-Shell/app-shell/scripts/desktop/create-next-desktop-main.cjs` | cjs |  |
| `services/App-Shell/app-shell/scripts/desktop/desktop-preload.cjs` | cjs |  |
| `services/App-Shell/app-shell/scripts/desktop/prepare-next-standalone.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/app-shell/scripts/desktop/run-next-electron-dev.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/app-shell/scripts/prepare-dev.mjs` | mjs; shebang /usr/bin/env bun | `services/chat/chat-gateway/package.json#prepare:dev` |
| `services/App-Shell/app-shell/scripts/repo/cli.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/app-shell/scripts/test.mjs` | mjs; shebang /usr/bin/env bun | `services/chat/chat-gateway/package.json#test`<br>`services/chat/chat-gateway/package.json#test:contract`<br>`services/chat/chat-gateway/package.json#test:game` |
| `services/App-Shell/app-shell/scripts/tools/lint.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/app-shell/scripts/tools/script-inventory.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/model-management/scripts/airtable-crm-sync.mjs` | mjs; shebang /usr/bin/env bun | `services/App-Shell/model-management/package.json#airtable:crm-sync` |
| `services/App-Shell/model-management/scripts/airtable-crm-sync.test.ts` | ts |  |
| `services/App-Shell/model-management/scripts/airtable-intake-agent.mjs` | mjs; shebang /usr/bin/env bun | `services/App-Shell/model-management/package.json#airtable:intake` |
| `services/App-Shell/model-management/scripts/airtable-intake-agent.test.ts` | ts |  |
| `services/App-Shell/model-management/scripts/airtable-sync-agent.mjs` | mjs; shebang /usr/bin/env node | `apps/project-management-app/src/app/package.json#sync:airtable:mirror`<br>`apps/project-management-app/src/app/package.json#sync:airtable:mirror:dry`<br>`services/App-Shell/model-management/package.json#airtable:sync` |
| `services/App-Shell/model-management/scripts/clean-all.sh` | sh; shebang /usr/bin/env bash |  |
| `services/App-Shell/model-management/scripts/run-gradle.mjs` | mjs; shebang /usr/bin/env bun | `services/App-Shell/model-management/package.json#gradle`<br>`services/App-Shell/model-management/package.json#clean`<br>`services/App-Shell/model-management/package.json#build`<br>`services/App-Shell/model-management/package.json#build:ci`<br>`services/App-Shell/model-management/package.json#clean:build` |
| `services/App-Shell/model-management/scripts/run-gradle.test.ts` | ts |  |
| `services/App-Shell/model-management/webApp/scripts/declaredReport.ts` | ts |  |
| `services/App-Shell/model-management/webApp/scripts/generateAnalysisGraph.ts` | ts | `services/App-Shell/model-management/webApp/package.json#graph:analysis` |
| `services/App-Shell/model-management/webApp/scripts/generateDeclaredSchemaReport.ts` | ts | `services/App-Shell/model-management/webApp/package.json#report:declared` |
| `services/App-Shell/model-management/webApp/scripts/schemaGraphGenerator.test.ts` | ts |  |
| `services/App-Shell/model-management/webApp/scripts/schemaGraphGenerator.ts` | ts |  |
| `services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js` | js; shebang /usr/bin/env node | `launch/package.json#checklist:codex`<br>`launch/package.json#checklist:codex:plan`<br>`launch/package.json#checklists:codex`<br>`launch/package.json#checklists:codex:plan`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklist:codex` |
| `services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.test.js` | js; shebang /usr/bin/env node |  |
| `services/App-Shell/repo-markdown-ingestor/scripts/checklist-git-lane.js` | js; shebang /usr/bin/env node | `services/App-Shell/repo-markdown-ingestor/package.json#checklist:git-lane`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:git-lane` |
| `services/App-Shell/repo-markdown-ingestor/scripts/checklist-git-lane.test.js` | js; shebang /usr/bin/env node | `services/App-Shell/repo-markdown-ingestor/package.json#checklist:git-lane:test` |
| `services/App-Shell/repo-markdown-ingestor/scripts/claude-checklist-coordinator.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:claude`<br>`launch/package.json#checklists:claude:plan`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:claude`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:claude:plan` |
| `services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:claude:models`<br>`launch/package.json#checklists:claude:throttle:med`<br>`launch/package.json#checklists:claude:throttle:med:reserve`<br>`launch/package.json#checklists:claude:throttle:high`<br>`launch/package.json#checklists:claude:throttle:high:reserve` |
| `services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:codex:ryg`<br>`launch/package.json#checklists:codex:red`<br>`launch/package.json#checklists:codex:yellow`<br>`launch/package.json#checklists:codex:green`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:codex:ryg` |
| `services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.test.js` | js; shebang /usr/bin/env node |  |
| `services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:codex:swarm:questions`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:codex:swarm:questions` |
| `services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.test.js` | js; shebang /usr/bin/env node |  |
| `services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-snapshot.js` | js; shebang /usr/bin/env node | `launch/package.json#checklist:codex:usage`<br>`launch/package.json#checklists:codex:usage`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklist:codex:usage`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:codex:usage` |
| `services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-throttle.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:codex:throttle`<br>`launch/package.json#checklists:codex:throttle:med`<br>`launch/package.json#checklists:codex:throttle:med:reserve`<br>`launch/package.json#checklists:codex:throttle:high`<br>`launch/package.json#checklists:codex:throttle:high:reserve` |
| `services/App-Shell/repo-markdown-ingestor/scripts/forecast-tasks.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:forecast:tasks`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:forecast:tasks` |
| `services/App-Shell/repo-markdown-ingestor/scripts/forecast-work.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:forecast:work`<br>`launch/package.json#checklists:forecast:work:spawn`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:forecast:work`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:forecast:work:spawn` |
| `services/App-Shell/repo-markdown-ingestor/scripts/plan-daily-work.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:daily`<br>`launch/package.json#checklists:daily:write`<br>`launch/package.json#checklists:daily:spawn`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:daily`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:daily:write` |
| `services/App-Shell/repo-markdown-ingestor/scripts/plan-markdown-work.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:delegate`<br>`launch/package.json#checklists:delegate:write`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:delegate`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:delegate:write` |
| `services/App-Shell/repo-markdown-ingestor/scripts/prioritize-yellow1.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:priority:yellow1`<br>`package.json#checklists:priority:yellow1`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:priority:yellow1` |
| `services/App-Shell/repo-markdown-ingestor/scripts/prioritize-yellow2-yellow3-red.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:priority:yellow2-yellow3-red`<br>`package.json#checklists:priority:yellow2-yellow3-red`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:priority:yellow2-yellow3-red` |
| `services/App-Shell/repo-markdown-ingestor/scripts/ryg-priority-report.js` | js; shebang /usr/bin/env node |  |
| `services/App-Shell/repo-markdown-ingestor/scripts/ryg-priority-report.test.js` | js; shebang /usr/bin/env node |  |
| `services/App-Shell/repo-markdown-ingestor/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/App-Shell/repo-markdown-ingestor/package.json#smoke` |
| `services/App-Shell/repo-markdown-ingestor/scripts/spark53-usage-throttle.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:spark53`<br>`launch/package.json#checklists:spark53:reserve`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:spark53`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:spark53:reserve` |
| `services/App-Shell/repo-markdown-ingestor/scripts/swarm-claim-ledger.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:swarm:claims`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:swarm:claims` |
| `services/App-Shell/repo-markdown-ingestor/scripts/swarm-cohort-selection.js` | js; shebang /usr/bin/env node |  |
| `services/App-Shell/repo-markdown-ingestor/scripts/swarm-control.test.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:swarm:test`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:swarm:test` |
| `services/App-Shell/repo-markdown-ingestor/scripts/swarm-model-registry.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:swarm:models`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:swarm:models` |
| `services/App-Shell/repo-markdown-ingestor/scripts/swarm-postgres-adapter.js` | js; shebang /usr/bin/env node |  |
| `services/App-Shell/repo-markdown-ingestor/scripts/swarm-postgres-ledger.js` | js; shebang /usr/bin/env node | `launch/package.json#checklists:swarm:sync-postgres`<br>`services/App-Shell/repo-markdown-ingestor/package.json#checklists:swarm:sync-postgres` |
| `services/App-Shell/repo-markdown-ingestor/scripts/swarm-qa-runtime.js` | js; shebang /usr/bin/env node |  |
| `services/App-Shell/repo-markdown-ingestor/scripts/swarm-usage.js` | js; shebang /usr/bin/env node |  |
| `services/App-Shell/repo-markdown-ingestor/scripts/swarm-worker-runtime.js` | js; shebang /usr/bin/env node |  |
| `services/App-Shell/repo-markdown-ingestor/scripts/usage-throttle.test.js` | js; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/crm/generate-crm-kotlin-models.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/scripts/desktop/create-next-desktop-main.cjs` | cjs |  |
| `services/App-Shell/scripts/desktop/desktop-preload.cjs` | cjs |  |
| `services/App-Shell/scripts/desktop/prepare-next-standalone.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/desktop/run-next-electron-dev.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/environment/check-env-contract.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/environment/check-env-contract.test.mjs` | mjs |  |
| `services/App-Shell/scripts/environment/env-doctor.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/environment/env-runtime.mjs` | mjs |  |
| `services/App-Shell/scripts/environment/generate-env-contracts.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/environment/probe-env-presence.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/environment/run-with-env.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/figma/figma-token-sync.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/scripts/figma/figma-token-sync.test.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/scripts/forms/generate.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/scripts/gen-kotlin-index.py` | py; shebang /usr/bin/env python3 |  |
| `services/App-Shell/scripts/nuke-caches.ts` | ts; shebang /usr/bin/env bun |  |
| `services/App-Shell/scripts/perf/benchmark-hotspots.cjs` | cjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/repo/check-app-loaders.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/repo/check-bespoke-palettes.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/repo/check-hotkeys.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/repo/cli.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/scripts/repo/generate-search-local-filter-inventory.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/repo/search-canonical-navigation.test.ts` | ts |  |
| `services/App-Shell/scripts/repo/search-local-filter-rollout.test.ts` | ts |  |
| `services/App-Shell/scripts/root-command-runner.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/agent-skill-refresh.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/algorithm-report.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/build-tool-from-idea.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/check-internal-sip-p2-readiness.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/davinci-resolve-bridge.py` | py; shebang /usr/bin/env python3 |  |
| `services/App-Shell/scripts/tools/davinci-resolve-mcp.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/davinci-resolve-mcp.test.mjs` | mjs |  |
| `services/App-Shell/scripts/tools/davinci-resolve-node-tree-templates.mjs` | mjs |  |
| `services/App-Shell/scripts/tools/davinci-resolve-template-packs.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/davinci-resolve-template-packs.test.mjs` | mjs |  |
| `services/App-Shell/scripts/tools/docker-mcp.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/docker-mcp.test.mjs` | mjs |  |
| `services/App-Shell/scripts/tools/figma-capture-url.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/gen-claude-command-catalog.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/scripts/tools/generate-prototype-library-index.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/scripts/tools/install-codex-davinci-resolve-mcp.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/install-codex-docker-mcp.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/lint.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/scripts/tools/migrate-vite-to-next.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/scripts/tools/repo-script-index.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/script-inventory.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/scripts/tools/script-test-index.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/App-Shell/scripts/tools/shell-app-tool-drift.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/shell-app-tool-drift.test.mjs` | mjs |  |
| `services/App-Shell/scripts/tools/site-breakdown.mjs` | mjs; shebang /usr/bin/env bun | `package.json#site:breakdown` |
| `services/App-Shell/scripts/tools/site-breakdown.test.mjs` | mjs |  |
| `services/App-Shell/scripts/tools/site-jobs.mjs` | mjs; shebang /usr/bin/env bun | `package.json#site:jobs` |
| `services/App-Shell/scripts/tools/site-jobs.test.mjs` | mjs |  |
| `services/App-Shell/scripts/tools/site-locations.mjs` | mjs; shebang /usr/bin/env bun | `package.json#site:locations` |
| `services/App-Shell/scripts/tools/site-locations.test.mjs` | mjs |  |
| `services/App-Shell/scripts/tools/site-people.mjs` | mjs; shebang /usr/bin/env bun | `package.json#site:people` |
| `services/App-Shell/scripts/tools/site-people.test.mjs` | mjs |  |
| `services/App-Shell/scripts/tools/space-man-index.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/strategy-from-report.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/surface-consumption-check.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/telephony-call-trace.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/tools-index.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/voice-command.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/App-Shell/scripts/tools/voice-command.test.mjs` | mjs |  |
| `services/chat/chat-gateway/scripts/build.sh` | sh; shebang /usr/bin/env bash |  |
| `services/chat/chat-gateway/scripts/chat-attachment-asset-backfill-dry-run.mjs` | mjs; shebang /usr/bin/env bun | `services/chat/chat-gateway/package.json#attachments:backfill:dry-run` |
| `services/chat/chat-gateway/scripts/chat-attachment-asset-backfill-dry-run.test.ts` | ts |  |
| `services/chat/chat-gateway/scripts/chat-attachment-asset-download-parity.mjs` | mjs; shebang /usr/bin/env bun | `services/chat/chat-gateway/package.json#attachments:download-parity:verify` |
| `services/chat/chat-gateway/scripts/chat-attachment-asset-download-parity.test.ts` | ts |  |
| `services/chat/chat-gateway/scripts/compile.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/chat/chat-gateway/scripts/compile.sh` | sh; shebang /usr/bin/env bash |  |
| `services/chat/chat-gateway/scripts/dev.sh` | sh; shebang /usr/bin/env bash |  |
| `services/chat/chat-gateway/scripts/docker-up.mjs` | mjs; shebang /usr/bin/env bun | `services/chat/chat-gateway/package.json#docker:up` |
| `services/chat/chat-gateway/scripts/docker-up.sh` | sh; shebang /usr/bin/env bash |  |
| `services/chat/chat-gateway/scripts/gradle-runner.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/chat/chat-gateway/scripts/gradle-runner.test.ts` | ts |  |
| `services/chat/chat-gateway/scripts/ksp-state.mjs` | mjs |  |
| `services/chat/chat-gateway/scripts/ksp-state.test.ts` | ts |  |
| `services/chat/chat-gateway/scripts/launch-jar.mjs` | mjs; shebang /usr/bin/env bun |  |
| `services/chat/chat-gateway/scripts/launch-jar.test.ts` | ts |  |
| `services/chat/chat-gateway/scripts/resolve-env.mjs` | mjs |  |
| `services/chat/chat-gateway/scripts/resolve-env.test.ts` | ts |  |
| `services/chat/chat-gateway/scripts/run.mjs` | mjs; shebang /usr/bin/env bun | `services/chat/chat-gateway/package.json#start` |
| `services/chat/chat-gateway/scripts/run.sh` | sh; shebang /usr/bin/env bash |  |
| `services/chat/chat-gateway/scripts/runtime-env.mjs` | mjs |  |
| `services/chat/chat-gateway/scripts/source-env-dev.local.sh` | sh; shebang /usr/bin/env bash |  |
| `services/chat/chat-gateway/scripts/source-env.local.example.sh` | sh; shebang /usr/bin/env bash |  |
| `services/chat/chat-gateway/scripts/start-ci.mjs` | mjs; shebang /usr/bin/env bun | `services/chat/chat-gateway/package.json#start:ci` |
| `services/chat/chat-gateway/scripts/verify-mailgun-cold-email-provisioning.mjs` | mjs; shebang /usr/bin/env node |  |
| `services/chat/chat-gateway/scripts/verify-mailgun-cold-email-provisioning.test.ts` | ts |  |
| `services/chat/chat-service/chatgpt-sync-pipeline/scripts/smoke-test.js` | js | `services/chat/chat-service/chatgpt-sync-pipeline/package.json#test` |
| `services/chat/chat-service/communication-matrix/scripts/library-test.js` | js; shebang /usr/bin/env node | `services/chat/chat-service/communication-matrix/package.json#test:unit` |
| `services/chat/chat-service/communication-matrix/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/chat/chat-service/communication-matrix/package.json#test` |
| `services/chat/chat-service/external-mcp-handler/scripts/library-test.js` | js; shebang /usr/bin/env node | `services/chat/chat-service/external-mcp-handler/package.json#test:unit` |
| `services/chat/chat-service/external-mcp-handler/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/chat/chat-service/external-mcp-handler/package.json#test:smoke`<br>`services/chat/chat-service/external-mcp-handler/package.json#smoke` |
| `services/chat/chat-service/llm-plugin/scripts/library-test.js` | js; shebang /usr/bin/env node | `services/chat/chat-service/llm-plugin/package.json#test:unit` |
| `services/chat/chat-service/llm-plugin/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/chat/chat-service/llm-plugin/package.json#test` |
| `services/creative/creative-service/ai-provider-runtime/scripts/smoke-test.js` | js; shebang /usr/bin/env node |  |
| `services/creative/creative-service/competitive-ads/scripts/smoke-test.js` | js | `services/creative/creative-service/competitive-ads/package.json#test` |
| `services/creative/creative-service/design-pipeline/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/creative/creative-service/design-pipeline/package.json#test` |
| `services/creative/creative-service/media-management/scripts/smoke-test.js` | js | `services/creative/creative-service/media-management/package.json#test` |
| `services/creative/creative-service/swipe/scripts/smoke-test.js` | js | `services/creative/creative-service/swipe/package.json#test` |
| `services/crm/crm-service/data-pipeline/scripts/page-view/campaign/page-view.mjs` | mjs; shebang /usr/bin/env bun | `services/crm/crm-service/data-pipeline/package.json#campaign:page-view` |
| `services/crm/crm-service/data-pipeline/scripts/page-view/company/page-view.mjs` | mjs; shebang /usr/bin/env bun | `services/crm/crm-service/data-pipeline/package.json#company:page-view` |
| `services/crm/crm-service/data-pipeline/scripts/page-view/contact/page-view.mjs` | mjs; shebang /usr/bin/env bun | `services/crm/crm-service/data-pipeline/package.json#contact:page-view` |
| `services/crm/crm-service/data-pipeline/scripts/page-view/language/page-view.mjs` | mjs; shebang /usr/bin/env bun | `services/crm/crm-service/data-pipeline/package.json#language:page-view` |
| `services/crm/crm-service/data-pipeline/scripts/page-view/location/page-view.mjs` | mjs; shebang /usr/bin/env bun | `services/crm/crm-service/data-pipeline/package.json#location:page-view` |
| `services/crm/crm-service/data-pipeline/scripts/page-view/offer/page-view.mjs` | mjs; shebang /usr/bin/env bun | `services/crm/crm-service/data-pipeline/package.json#offer:page-view` |
| `services/crm/crm-service/data-pipeline/scripts/page-view/property/page-view.mjs` | mjs; shebang /usr/bin/env bun | `services/crm/crm-service/data-pipeline/package.json#property:page-view` |
| `services/crm/crm-service/data-pipeline/scripts/page-view/shared/page-view-helpers.mjs` | mjs |  |
| `services/crm/crm-service/data-pipeline/scripts/page-view/source/page-view.mjs` | mjs; shebang /usr/bin/env bun | `services/crm/crm-service/data-pipeline/package.json#source:page-view` |
| `services/crm/crm-service/data-pipeline/scripts/provider-errors.js` | js |  |
| `services/crm/crm-service/data-pipeline/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/crm/crm-service/data-pipeline/package.json#test` |
| `services/crm/crm-service/external-api-handler/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/crm/crm-service/external-api-handler/package.json#test:smoke`<br>`services/crm/crm-service/external-api-handler/package.json#smoke` |
| `services/crm/crm-service/job-post-listener/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/crm/crm-service/job-post-listener/package.json#test` |
| `services/crm/crm-service/review-queue/scripts/smoke-test.js` | js; shebang /usr/bin/env node |  |
| `services/crm/crm-service/sales-pipeline/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/crm/crm-service/sales-pipeline/package.json#test` |
| `services/crm/crm-service/scripts/catalog-crm-function-scripts.mjs` | mjs; shebang /usr/bin/env node | `package.json#index:crm-functions`<br>`package.json#index:crm-functions:check` |
| `services/crm/crm-service/signal-connectors/scripts/generate-connector-docs.mjs` | mjs; shebang /usr/bin/env node | `services/crm/crm-service/signal-connectors/package.json#docs`<br>`services/crm/crm-service/signal-connectors/package.json#docs:check` |
| `services/crm/crm-service/signal-connectors/scripts/run-facebook-group-keyword-agent.js` | js; shebang /usr/bin/env node | `package.json#crm:facebook-groups-agent`<br>`services/crm/crm-service/signal-connectors/package.json#facebook-groups:agent` |
| `services/crm/crm-service/signal-connectors/scripts/run-job-post-company-agent.js` | js; shebang /usr/bin/env node | `package.json#crm:job-posts-agent`<br>`services/crm/crm-service/signal-connectors/package.json#job-posts:agent` |
| `services/crm/crm-service/signal-connectors/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/crm/crm-service/signal-connectors/package.json#test` |
| `services/finance/db/personal-db/scripts/apply-schema-pack.mjs` | mjs; shebang /usr/bin/env bun | `services/finance/db/personal-db/package.json#schema:apply` |
| `services/finance/db/personal-db/scripts/apply-schema-pack.sh` | sh; shebang /usr/bin/env bash |  |
| `services/finance/db/personal-db/scripts/export-local-snapshot.mjs` | mjs; shebang /usr/bin/env bun | `services/finance/db/personal-db/package.json#snapshot:export-local` |
| `services/finance/db/personal-db/scripts/finance/adapt-raw-export.ts` | ts |  |
| `services/finance/db/personal-db/scripts/finance/ingest-snapshot.test.ts` | ts |  |
| `services/finance/db/personal-db/scripts/finance/ingest-snapshot.ts` | ts |  |
| `services/finance/db/personal-db/scripts/finance/scheduled-ingestion.test.ts` | ts |  |
| `services/finance/db/personal-db/scripts/finance/scheduled-ingestion.ts` | ts | `package.json#finance:ingest:scheduled` |
| `services/finance/db/personal-db/scripts/finance/snapshot-adapter.test.ts` | ts |  |
| `services/finance/db/personal-db/scripts/finance/snapshot-adapter.ts` | ts |  |
| `services/finance/db/personal-db/scripts/generate-postgres-schema-pack.mjs` | mjs | `services/finance/db/personal-db/package.json#schema:postgres` |
| `services/finance/finance-service/bill-boy/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/finance/finance-service/bill-boy/package.json#test` |
| `services/finance/finance-service/front-man/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/finance/finance-service/front-man/package.json#test` |
| `services/finance/finance-service/spreadsheet_2_Logic/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/finance/finance-service/spreadsheet_2_Logic/package.json#test` |
| `services/finance/finance-service/token-manager/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/finance/finance-service/token-manager/package.json#test` |
| `services/project-management/project-mangement-service/checklist-refresh/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/project-management/project-mangement-service/checklist-refresh/package.json#smoke` |
| `services/project-management/project-mangement-service/checklist-refresh/scripts/verify-smoke-test.js` | js; shebang /usr/bin/env node | `services/project-management/project-mangement-service/checklist-refresh/package.json#smoke` |
| `services/project-management/project-mangement-service/code-pipeline/scripts/print-token-usage.js` | js; shebang /usr/bin/env node | `launch/package.json#code:pipeline:usage`<br>`services/project-management/project-mangement-service/code-pipeline/package.json#usage` |
| `services/project-management/project-mangement-service/code-pipeline/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/project-management/project-mangement-service/code-pipeline/package.json#test` |
| `services/project-management/project-mangement-service/code-pipeline/scripts/test-model-profile-map.js` | js | `services/project-management/project-mangement-service/code-pipeline/package.json#test:model-profiles` |
| `services/project-management/project-mangement-service/driver-license-renewal/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/project-management/project-mangement-service/driver-license-renewal/package.json#smoke`<br>`services/project-management/project-mangement-service/driver-license-renewal/package.json#test` |
| `services/project-management/project-mangement-service/memory-refresh/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/project-management/project-mangement-service/memory-refresh/package.json#smoke` |
| `services/project-management/project-mangement-service/report-cycler/scripts/smoke-test.js` | js; shebang /usr/bin/env node | `services/project-management/project-mangement-service/report-cycler/package.json#test` |
| `services/sites/site-content-service/scripts/seed.ts` | ts | `services/sites/site-content-service/package.json#seed` |

### sites (26)

| Path | Kind | Referenced by package scripts |
| --- | --- | --- |
| `sites/_starter-template/scripts/build-icon-index.mjs` | mjs | `sites/_starter-template/package.json#prebuild`<br>`sites/_starter-template/package.json#icons:index`<br>`sites/_starter-template/package.json#assets:check` |
| `sites/_starter-template/scripts/build-sitemap-index.mjs` | mjs | `sites/_starter-template/package.json#prebuild`<br>`sites/_starter-template/package.json#sitemap:index`<br>`sites/_starter-template/package.json#assets:check` |
| `sites/_starter-template/scripts/check-browser-render.mjs` | mjs | `sites/_starter-template/package.json#check:render` |
| `sites/_starter-template/scripts/check-launch.mjs` | mjs | `sites/_starter-template/package.json#check:launch` |
| `sites/_starter-template/scripts/check-site.mjs` | mjs | `sites/_starter-template/package.json#check:site` |
| `sites/_starter-template/scripts/check-static-site.mjs` | mjs | `sites/_starter-template/package.json#check:static` |
| `sites/_starter-template/scripts/sync-checkout-kit.mjs` | mjs; shebang /usr/bin/env node |  |
| `sites/_starter-template/src/scripts/hero-scene.ts` | ts |  |
| `sites/leadcarvan/scripts/build-icon-index.mjs` | mjs | `sites/leadcarvan/package.json#prebuild`<br>`sites/leadcarvan/package.json#build:ci`<br>`sites/leadcarvan/package.json#icons:index`<br>`sites/leadcarvan/package.json#assets:index`<br>`sites/leadcarvan/package.json#assets:check` |
| `sites/leadcarvan/scripts/build-sitemap-index.mjs` | mjs | `sites/leadcarvan/package.json#prebuild`<br>`sites/leadcarvan/package.json#build:ci`<br>`sites/leadcarvan/package.json#sitemap:index` |
| `sites/leadcarvan/scripts/build-sitemap-xml.mjs` | mjs | `sites/leadcarvan/package.json#postbuild`<br>`sites/leadcarvan/package.json#build:ci`<br>`sites/leadcarvan/package.json#sitemap:xml`<br>`sites/leadcarvan/package.json#sitemap:check` |
| `sites/leadcarvan/scripts/build-token-index.mjs` | mjs | `sites/leadcarvan/package.json#prebuild`<br>`sites/leadcarvan/package.json#build:ci`<br>`sites/leadcarvan/package.json#tokens:index`<br>`sites/leadcarvan/package.json#tokens:check` |
| `sites/leadcarvan/scripts/check-asset-system.mjs` | mjs | `sites/leadcarvan/package.json#assets:system-check` |
| `sites/leadcarvan/scripts/check-theme-asset-variants.mjs` | mjs | `sites/leadcarvan/package.json#assets:theme-check` |
| `sites/leadcarvan/scripts/fk.mjs` | mjs; shebang /usr/bin/env bun |  |
| `sites/leadcarvan/scripts/generate-safe-assets.mjs` | mjs | `sites/leadcarvan/package.json#assets:generate` |
| `sites/leadcarvan/scripts/reference-pages.mjs` | mjs |  |
| `sites/leadcarvan/scripts/score-pages.mjs` | mjs; shebang /usr/bin/env bun |  |
| `sites/leadcarvan/scripts/sync-checkout-kit.mjs` | mjs; shebang /usr/bin/env node |  |
| `sites/leadcarvan/src/scripts/hero-scene.ts` | ts |  |
| `sites/oneandonlybenji/src/scripts/hero-scene.ts` | ts |  |
| `sites/yoursolarinfo/scripts/check-compliance-packet.mjs` | mjs |  |
| `sites/yoursolarinfo/scripts/check-paid-campaign-brief.mjs` | mjs |  |
| `sites/yoursolarinfo/scripts/create-video-assets.mjs` | mjs |  |
| `sites/yoursolarinfo/scripts/prove-local-crm-automation.mjs` | mjs |  |
| `sites/yoursolarinfo/scripts/prune-placeholder-assets.mjs` | mjs | `sites/yoursolarinfo/package.json#build` |

### tool (720)

| Path | Kind | Referenced by package scripts |
| --- | --- | --- |
| `tool/_runtime/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/_tool-template/public/app.js` | js |  |
| `tool/_tool-template/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/_tool-template/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/_tool-template/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/airtable-intake/review-init/10-load-runs.sh` | sh; shebang /bin/bash |  |
| `tool/apartment-hunting/public/app.js` | js |  |
| `tool/apartment-hunting/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/apartment-hunting/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/apartment-hunting/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/art-collection/public/app.js` | js |  |
| `tool/art-collection/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/art-collection/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/art-collection/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/blog-editorial-calendar/public/app.js` | js |  |
| `tool/blog-editorial-calendar/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/blog-editorial-calendar/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/blog-editorial-calendar/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/camping-trip-planning/public/app.js` | js |  |
| `tool/camping-trip-planning/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/camping-trip-planning/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/camping-trip-planning/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/car-buying/public/app.js` | js |  |
| `tool/car-buying/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/car-buying/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/car-buying/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/cattle-ranching/public/app.js` | js |  |
| `tool/cattle-ranching/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/cattle-ranching/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/cattle-ranching/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/charitable-donations/public/app.js` | js |  |
| `tool/charitable-donations/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/charitable-donations/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/charitable-donations/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/consulting-lists/public/app.js` | js |  |
| `tool/consulting-lists/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/consulting-lists/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/consulting-lists/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/content-strategy/public/app.js` | js |  |
| `tool/content-strategy/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/content-strategy/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/content-strategy/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/crypto-lists/public/app.js` | js |  |
| `tool/crypto-lists/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/crypto-lists/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/crypto-lists/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/digital-marketing-strategy/public/app.js` | js |  |
| `tool/digital-marketing-strategy/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/digital-marketing-strategy/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/digital-marketing-strategy/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/ecommerce-lists/public/app.js` | js |  |
| `tool/ecommerce-lists/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/ecommerce-lists/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/ecommerce-lists/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/event-management/public/app.js` | js |  |
| `tool/event-management/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/event-management/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/event-management/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/event-proposal/public/app.js` | js |  |
| `tool/event-proposal/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/event-proposal/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/event-proposal/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/expense-tracking/public/app.js` | js |  |
| `tool/expense-tracking/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/expense-tracking/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/expense-tracking/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/frequent-flyer-numbers/public/app.js` | js |  |
| `tool/frequent-flyer-numbers/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/frequent-flyer-numbers/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/frequent-flyer-numbers/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/game/Game - Auction/src/components/ui/use-mobile.ts` | ts |  |
| `tool/game/Game - Auction/src/components/ui/utils.ts` | ts |  |
| `tool/game/Game - Auction/src/data/mockData.ts` | ts |  |
| `tool/game/Game - Auction/src/types/auction.ts` | ts |  |
| `tool/game/Game - Auction/vite.config.ts` | ts |  |
| `tool/game/Game - game/src/components/ui/use-mobile.ts` | ts |  |
| `tool/game/Game - game/src/components/ui/utils.ts` | ts |  |
| `tool/game/Game - game/vite.config.ts` | ts |  |
| `tool/game/Game - Loadout/src/components/ui/use-mobile.ts` | ts |  |
| `tool/game/Game - Loadout/src/components/ui/utils.ts` | ts |  |
| `tool/game/Game - Loadout/src/data/items.ts` | ts |  |
| `tool/game/Game - Loadout/src/types/inventory.ts` | ts |  |
| `tool/game/Game - Loadout/vite.config.ts` | ts |  |
| `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/use-mobile.ts` | ts |  |
| `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/utils.ts` | ts |  |
| `tool/game/Game - Map_ Inventory_ Guild/src/data/mockItems.ts` | ts |  |
| `tool/game/Game - Map_ Inventory_ Guild/src/types/inventory.ts` | ts |  |
| `tool/game/Game - Map_ Inventory_ Guild/vite.config.ts` | ts |  |
| `tool/game/Game - Vehicle/postcss.config.mjs` | mjs |  |
| `tool/game/Game - Vehicle/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/Game - Vehicle/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/Game - Vehicle/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Animated Glow Card Display (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Animated Glow Card Display (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Animated Glow Card Display (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Audio Waveform Visualizer (Community)/postcss.config.mjs` | mjs |  |
| `tool/game/game-interactive/Audio Waveform Visualizer (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Audio Waveform Visualizer (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Audio Waveform Visualizer (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Card Stack (Community)/postcss.config.mjs` | mjs |  |
| `tool/game/game-interactive/Card Stack (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Card Stack (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Card Stack (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Confetti Burst Animation (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Confetti Burst Animation (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Confetti Burst Animation (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/dot matrix background (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/dot matrix background (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/dot matrix background (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Emotional Faces Display (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Emotional Faces Display (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Emotional Faces Display (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/FrankenFigs (Community)/postcss.config.mjs` | mjs |  |
| `tool/game/game-interactive/FrankenFigs (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/FrankenFigs (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/FrankenFigs (Community)/src/app/imports/svg-9dovsjk6o1.ts` | ts |  |
| `tool/game/game-interactive/FrankenFigs (Community)/src/app/imports/svg-l5xrq5oncm.ts` | ts |  |
| `tool/game/game-interactive/FrankenFigs (Community)/src/app/imports/svg-nqmpmmm13c.ts` | ts |  |
| `tool/game/game-interactive/FrankenFigs (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Gooey (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Gooey (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Gooey (Community)/src/imports/svg-4deehsgp9w.ts` | ts |  |
| `tool/game/game-interactive/Gooey (Community)/src/imports/svg-ef2s3ska44.ts` | ts |  |
| `tool/game/game-interactive/Gooey (Community)/src/imports/svg-tqxvpdpp3m.ts` | ts |  |
| `tool/game/game-interactive/Gooey (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Interactive Eye-Following Card (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Interactive Eye-Following Card (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Interactive Eye-Following Card (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/postcss.config.mjs` | mjs |  |
| `tool/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/src/app/physics/ClothPhysics.ts` | ts |  |
| `tool/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Rekah_ Interactive Grid Gallery (Community)/postcss.config.mjs` | mjs |  |
| `tool/game/game-interactive/Rekah_ Interactive Grid Gallery (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Rekah_ Interactive Grid Gallery (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Rekah_ Interactive Grid Gallery (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Rotating Spherical Plexus Animation (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Rotating Spherical Plexus Animation (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Rotating Spherical Plexus Animation (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/postcss.config.mjs` | mjs |  |
| `tool/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/data/defaultImages.js` | js |  |
| `tool/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/hooks/useTextureManager.js` | js |  |
| `tool/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/utils/textureUtils.js` | js |  |
| `tool/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/webgl/materials/MeshDisplayMaterial.js` | js |  |
| `tool/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/webgl/materials/MeshMarqueeMaterial.js` | js |  |
| `tool/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/postcss.config.mjs` | mjs |  |
| `tool/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/imports/svg-r1lmrb4lsz.ts` | ts |  |
| `tool/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Spinning Wheel Icebreaker Game (Community)/postcss.config.mjs` | mjs |  |
| `tool/game/game-interactive/Spinning Wheel Icebreaker Game (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Spinning Wheel Icebreaker Game (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Spinning Wheel Icebreaker Game (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Tarot Reading Web App (Community)/postcss.config.mjs` | mjs |  |
| `tool/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Tarot Reading Web App (Community)/src/app/data/tarot-deck.ts` | ts |  |
| `tool/game/game-interactive/Tarot Reading Web App (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Vinyl Record Player Music App (Community)/postcss.config.mjs` | mjs |  |
| `tool/game/game-interactive/Vinyl Record Player Music App (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Vinyl Record Player Music App (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Vinyl Record Player Music App (Community)/vite.config.ts` | ts |  |
| `tool/game/game-interactive/Viro Particles (Community)/postcss.config.mjs` | mjs |  |
| `tool/game/game-interactive/Viro Particles (Community)/src/app/components/Particle.ts` | ts |  |
| `tool/game/game-interactive/Viro Particles (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/game-interactive/Viro Particles (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/game-interactive/Viro Particles (Community)/src/app/components/VirusConfig.ts` | ts |  |
| `tool/game/game-interactive/Viro Particles (Community)/src/app/components/VirusMeshRenderer.ts` | ts |  |
| `tool/game/game-interactive/Viro Particles (Community)/vite.config.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/postcss.config.mjs` | mjs |  |
| `tool/game/Genshin Impact TCG (Community)/src/app/components/announcer.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/src/app/components/useBgMusic.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/src/imports/svg-06zh3695vz.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/src/imports/svg-16qp268ado.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/src/imports/svg-2yrc6vclh3.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/src/imports/svg-bntdjjxan7.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/src/imports/svg-ckhft3gg6s.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/src/imports/svg-cos2ndu0hb.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/src/imports/svg-t0u6vixipv.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/src/imports/svg-tg67f9ul0r.ts` | ts |  |
| `tool/game/Genshin Impact TCG (Community)/vite.config.ts` | ts |  |
| `tool/gift-ideas-tracker/public/app.js` | js |  |
| `tool/gift-ideas-tracker/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/gift-ideas-tracker/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/gift-ideas-tracker/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/go-to-market-strategy/public/app.js` | js |  |
| `tool/go-to-market-strategy/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/go-to-market-strategy/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/go-to-market-strategy/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/grocery-list/public/app.js` | js |  |
| `tool/grocery-list/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/grocery-list/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/grocery-list/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/home-remodel/public/app.js` | js |  |
| `tool/home-remodel/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/home-remodel/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/home-remodel/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/indie-film-production/public/app.js` | js |  |
| `tool/indie-film-production/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/indie-film-production/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/indie-film-production/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/issues-and-communications/public/app.js` | js |  |
| `tool/issues-and-communications/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/issues-and-communications/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/issues-and-communications/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/job-hunting/public/app.js` | js |  |
| `tool/job-hunting/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/job-hunting/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/job-hunting/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/kanban-project-management/public/app.js` | js |  |
| `tool/kanban-project-management/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/kanban-project-management/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/kanban-project-management/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/lemonade-stand-inventory/public/app.js` | js |  |
| `tool/lemonade-stand-inventory/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/lemonade-stand-inventory/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/lemonade-stand-inventory/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/management/public/app.js` | js |  |
| `tool/management/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/management/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/management/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/marketing-campaign-tracker/public/app.js` | js |  |
| `tool/marketing-campaign-tracker/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/marketing-campaign-tracker/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/marketing-campaign-tracker/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/marketing-strategy/public/app.js` | js |  |
| `tool/marketing-strategy/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/marketing-strategy/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/marketing-strategy/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/nonprofit-gala/public/app.js` | js |  |
| `tool/nonprofit-gala/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/nonprofit-gala/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/nonprofit-gala/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/normalized-data/public/app.js` | js |  |
| `tool/normalized-data/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/normalized-data/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/normalized-data/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/novel-planning/public/app.js` | js |  |
| `tool/novel-planning/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/novel-planning/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/novel-planning/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/personal-workbench/public/app.js` | js |  |
| `tool/personal-workbench/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/personal-workbench/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/personal-workbench/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/pet-medical-history/public/app.js` | js |  |
| `tool/pet-medical-history/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/pet-medical-history/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/pet-medical-history/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/pr-media-lists/public/app.js` | js |  |
| `tool/pr-media-lists/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/pr-media-lists/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/pr-media-lists/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/products/public/app.js` | js |  |
| `tool/products/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/products/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/products/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/project-roadmap-template/public/app.js` | js |  |
| `tool/project-roadmap-template/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/project-roadmap-template/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/project-roadmap-template/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/prototype-previews/shims/primitives/index.ts` | ts |  |
| `tool/recruitment-strategy/public/app.js` | js |  |
| `tool/recruitment-strategy/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/recruitment-strategy/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/recruitment-strategy/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/resolve-cli/apps/cli/src/commands/bridge.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/captions.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/doctor.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/ingest.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/jobs.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/markers.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/media-ops.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/projects.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/render.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/roughcut.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/selects.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/status.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/timeline.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/timelines.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/commands/transcript.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/index.ts` | ts; shebang /usr/bin/env bun | `tool/resolve-cli/package.json#cli` |
| `tool/resolve-cli/apps/cli/src/lib/bin-template.test.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/lib/bin-template.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/lib/context.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/lib/output.ts` | ts |  |
| `tool/resolve-cli/apps/cli/src/lib/render-presets.test.ts` | ts |  |
| `tool/resolve-cli/apps/control-panel/src/server.ts` | ts; shebang /usr/bin/env bun |  |
| `tool/resolve-cli/apps/mcp-server/src/context.ts` | ts |  |
| `tool/resolve-cli/apps/mcp-server/src/index.ts` | ts; shebang /usr/bin/env bun |  |
| `tool/resolve-cli/apps/mcp-server/src/tools.test.ts` | ts |  |
| `tool/resolve-cli/apps/mcp-server/src/tools.ts` | ts |  |
| `tool/resolve-cli/apps/resolve-bridge/dev_stdlib_server.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/__init__.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/adapters/__init__.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/adapters/base.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/adapters/fake.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/adapters/official.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/api/__init__.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/api/app.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/capabilities.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/services/__init__.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/services/doctor.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/services/ingest.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/services/inspect.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/services/jobs.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/services/media_ops.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/services/render.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/services/timeline.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/resolve_bridge/store.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/tests/__init__.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/tests/test_bridge_core.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/tests/test_ingest.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/tests/test_media_ops.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/tests/test_render.py` | py |  |
| `tool/resolve-cli/apps/resolve-bridge/tests/test_timeline.py` | py |  |
| `tool/resolve-cli/packages/config/src/index.ts` | ts |  |
| `tool/resolve-cli/packages/contracts/src/build.ts` | ts |  |
| `tool/resolve-cli/packages/contracts/src/captions.ts` | ts |  |
| `tool/resolve-cli/packages/contracts/src/config.ts` | ts |  |
| `tool/resolve-cli/packages/contracts/src/edit-plan.ts` | ts |  |
| `tool/resolve-cli/packages/contracts/src/index.ts` | ts |  |
| `tool/resolve-cli/packages/contracts/src/ingest.ts` | ts |  |
| `tool/resolve-cli/packages/contracts/src/marker.ts` | ts |  |
| `tool/resolve-cli/packages/contracts/src/media-ops.ts` | ts |  |
| `tool/resolve-cli/packages/contracts/src/render.ts` | ts |  |
| `tool/resolve-cli/packages/contracts/src/resolve.ts` | ts |  |
| `tool/resolve-cli/packages/contracts/src/transcript.ts` | ts |  |
| `tool/resolve-cli/packages/logger/src/index.ts` | ts |  |
| `tool/resolve-cli/packages/planning/src/captions.test.ts` | ts |  |
| `tool/resolve-cli/packages/planning/src/captions.ts` | ts |  |
| `tool/resolve-cli/packages/planning/src/index.ts` | ts |  |
| `tool/resolve-cli/packages/planning/src/orchestration.ts` | ts |  |
| `tool/resolve-cli/packages/planning/src/render-presets.ts` | ts |  |
| `tool/resolve-cli/packages/planning/src/roughcut.ts` | ts |  |
| `tool/resolve-cli/packages/planning/src/selects.test.ts` | ts |  |
| `tool/resolve-cli/packages/planning/src/selects.ts` | ts |  |
| `tool/resolve-cli/packages/planning/src/transcript.test.ts` | ts |  |
| `tool/resolve-cli/packages/planning/src/transcript.ts` | ts |  |
| `tool/resolve-cli/packages/resolve-client/src/index.ts` | ts |  |
| `tool/resolve-cli/packages/shared/src/envelope.ts` | ts |  |
| `tool/resolve-cli/packages/shared/src/errors.ts` | ts |  |
| `tool/resolve-cli/packages/shared/src/ids.ts` | ts |  |
| `tool/resolve-cli/packages/shared/src/index.ts` | ts |  |
| `tool/resolve-cli/packages/shared/src/shared.test.ts` | ts |  |
| `tool/resolve-cli/packages/validation/src/edit-plan.test.ts` | ts |  |
| `tool/resolve-cli/packages/validation/src/edit-plan.ts` | ts |  |
| `tool/resolve-cli/packages/validation/src/index.ts` | ts |  |
| `tool/resolve-cli/packages/validation/src/names.test.ts` | ts |  |
| `tool/resolve-cli/packages/validation/src/names.ts` | ts |  |
| `tool/resolve-cli/packages/validation/src/paths.test.ts` | ts |  |
| `tool/resolve-cli/packages/validation/src/paths.ts` | ts |  |
| `tool/resolve-cli/packages/validation/src/timecode.test.ts` | ts |  |
| `tool/resolve-cli/packages/validation/src/timecode.ts` | ts |  |
| `tool/resolve-cli/packages/validation/src/versioning.test.ts` | ts |  |
| `tool/resolve-cli/packages/validation/src/versioning.ts` | ts |  |
| `tool/resolve-cli/scripts/health-check.ps1` | ps1 |  |
| `tool/resolve-cli/scripts/install-windows.ps1` | ps1 |  |
| `tool/resolve-cli/scripts/setup-resolve.ps1` | ps1 |  |
| `tool/resolve-cli/scripts/start-dev.ps1` | ps1 |  |
| `tool/roadmap/editor-workbench/180-Degree Product Rotation Viewer (Community)/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/180-Degree Product Rotation Viewer (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/180-Degree Product Rotation Viewer (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/180-Degree Product Rotation Viewer (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/2. Graphic Editing App/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/BrushPresets.ts` | ts |  |
| `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/FontLibrary.ts` | ts |  |
| `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/types.ts` | ts |  |
| `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/2. Graphic Editing App/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/3. Video Editing Tool/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/creativeVideoProjectApi.test.ts` | ts |  |
| `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/creativeVideoProjectApi.ts` | ts |  |
| `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/timelineModel.test.ts` | ts |  |
| `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/timelineModel.ts` | ts |  |
| `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/types.ts` | ts |  |
| `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/3. Video Editing Tool/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/4. Sound Editing App/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/4. Sound Editing App/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/5. 3D Object Editor App/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/5. 3D Object Editor App/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ide-store.ts` | ts |  |
| `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ide-types.ts` | ts |  |
| `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/svg-78z9imz65q.ts` | ts |  |
| `tool/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/svg-96s7bploxu.ts` | ts |  |
| `tool/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/svg-ajhjv7r1f3.ts` | ts |  |
| `tool/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/svg-oi2qg7uzl0.ts` | ts |  |
| `tool/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/svg-prcrhp3bxx.ts` | ts |  |
| `tool/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/svg-yklnnax45g.ts` | ts |  |
| `tool/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/Color Compass (Community)/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/Color Compass (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/Color Compass (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Color Compass (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Custom Suit Designer Tool/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/FigPals Filters (Community)/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/FigPals Filters (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/FigPals Filters (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/FigPals Filters (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/src/imports/svg-4s1gnmg8kz.ts` | ts |  |
| `tool/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/src/lib/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/src/utils/color-conversion.ts` | ts |  |
| `tool/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/Halftone Image Converter (Community)/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/Halftone Image Converter (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/Halftone Image Converter (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Halftone Image Converter (Community)/src/lib/halftone-logic.ts` | ts |  |
| `tool/roadmap/editor-workbench/Halftone Image Converter (Community)/src/lib/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Halftone Image Converter (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/Pattern Generator Tool (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/Pattern Generator Tool (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Pattern Generator Tool (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/Pixel Pal Maker (Community)/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/Pixel Pal Maker (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/Pixel Pal Maker (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Pixel Pal Maker (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/imports/svg-chpl081iwp.ts` | ts |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/imports/svg-eye2ai5arv.ts` | ts |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/imports/svg-pt6dibih0d.ts` | ts |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/imports/svg-rq3i628o72.ts` | ts |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/imports/svg-tjox0hseua.ts` | ts |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/imports/svg-wfle1t4tmv.ts` | ts |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/utils/presets.ts` | ts |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/utils/shaders.ts` | ts |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/utils/three.ts` | ts |  |
| `tool/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/Tonal Pattern Generator (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/Tonal Pattern Generator (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Tonal Pattern Generator (Community)/src/imports/svg-1vzbdg3ugc.ts` | ts |  |
| `tool/roadmap/editor-workbench/Tonal Pattern Generator (Community)/src/imports/svg-91bsqhlokv.ts` | ts |  |
| `tool/roadmap/editor-workbench/Tonal Pattern Generator (Community)/src/imports/svg-gxuc4z6n7p.ts` | ts |  |
| `tool/roadmap/editor-workbench/Tonal Pattern Generator (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/Video Storyboard Generator (Community)/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/Video Storyboard Generator (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/Video Storyboard Generator (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Video Storyboard Generator (Community)/vite.config.ts` | ts |  |
| `tool/roadmap/editor-workbench/Wave Animation Generator (Community)/postcss.config.mjs` | mjs |  |
| `tool/roadmap/editor-workbench/Wave Animation Generator (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/roadmap/editor-workbench/Wave Animation Generator (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/roadmap/editor-workbench/Wave Animation Generator (Community)/src/app/hooks/useLocalStorage.ts` | ts |  |
| `tool/roadmap/editor-workbench/Wave Animation Generator (Community)/vite.config.ts` | ts |  |
| `tool/sales-strategy/public/app.js` | js |  |
| `tool/sales-strategy/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/sales-strategy/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/sales-strategy/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/sandbox-apps/data-tools/Add Mermaid Diagram (Community)/postcss.config.mjs` | mjs |  |
| `tool/sandbox-apps/data-tools/Add Mermaid Diagram (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Add Mermaid Diagram (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Add Mermaid Diagram (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/imports/svg-inw3ql206o.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/imports/svg-mpjoadzamf.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/imports/svg-tsla6hlia5.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/lib/api.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/lib/canvas.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/lib/deepgaze-client.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/lib/hooks/useAppState.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/lib/hooks/useDebugMode.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/lib/hooks/useExport.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/lib/hooks/useHeatmapGeneration.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/lib/hooks/useImageHandling.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/lib/interface-evaluation.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/lib/round-spot.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/src/lib/types.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Attention Heat Map (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Design Circular Organogram (Community)/postcss.config.mjs` | mjs |  |
| `tool/sandbox-apps/data-tools/Design Circular Organogram (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Design Circular Organogram (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Design Circular Organogram (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/data-tools/IoT Water Level Monitoring Flowchart (Copy) (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/data-tools/IoT Water Level Monitoring Flowchart (Copy) (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/data-tools/IoT Water Level Monitoring Flowchart (Copy) (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/postcss.config.mjs` | mjs |  |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/src/app/data/historical-events.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/src/app/types.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/src/app/utils/audio-manager.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/src/imports/historical-events.js` | js |  |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/src/imports/svg-5hjnyk6tya.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/src/imports/svg-88vl1fbse1.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/src/imports/svg-hva816qr48.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/src/imports/wikidata-event-categorizer.js` | js |  |
| `tool/sandbox-apps/data-tools/Mappistry (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/data-tools/n8n Workflow Diagram Visualization (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/data-tools/n8n Workflow Diagram Visualization (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/data-tools/n8n Workflow Diagram Visualization (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Organizational Structure Chart (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Organizational Structure Chart (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Organizational Structure Chart (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Swimlane Diagram Creation (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Swimlane Diagram Creation (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/data-tools/Swimlane Diagram Creation (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/6. Incoming Call Screen (Community)/postcss.config.mjs` | mjs |  |
| `tool/sandbox-apps/mobile-device/6. Incoming Call Screen (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/6. Incoming Call Screen (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/6. Incoming Call Screen (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Analog clock (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Analog clock (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Analog clock (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Bluetooth Searching Animation (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Bluetooth Searching Animation (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Bluetooth Searching Animation (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Futuristic Battery Icon Design (Community)/postcss.config.mjs` | mjs |  |
| `tool/sandbox-apps/mobile-device/Futuristic Battery Icon Design (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Futuristic Battery Icon Design (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Futuristic Battery Icon Design (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/IOS Style Timer (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/IOS Style Timer (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/IOS Style Timer (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Mobile Breathing App (Community)/postcss.config.mjs` | mjs |  |
| `tool/sandbox-apps/mobile-device/Mobile Breathing App (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Mobile Breathing App (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Mobile Breathing App (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Mobile Game Joystick Interface (Community)/postcss.config.mjs` | mjs |  |
| `tool/sandbox-apps/mobile-device/Mobile Game Joystick Interface (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Mobile Game Joystick Interface (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Mobile Game Joystick Interface (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Modern Car Gauge Cluster (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Modern Car Gauge Cluster (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Modern Car Gauge Cluster (Community)/vite.config.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Responsive Digital Clock (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Responsive Digital Clock (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/sandbox-apps/mobile-device/Responsive Digital Clock (Community)/vite.config.ts` | ts |  |
| `tool/scripts/build-airtable-tool-fleet.mjs` | mjs; shebang /usr/bin/env bun | `package.json#tools:airtable:fleet`<br>`package.json#tools:airtable:fleet:dry-run` |
| `tool/scripts/create-tool.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#tools:create`<br>`package.json#tools:create` |
| `tool/scripts/design-airtable-tool-ux.mjs` | mjs; shebang /usr/bin/env bun | `package.json#tools:design`<br>`package.json#tools:design:check` |
| `tool/scripts/generate-tool-compose.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/scripts/generate-tool-final-docs.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/scripts/smoke-tool.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/scripts/tool-doctor.mjs` | mjs; shebang /usr/bin/env bun | `launch/package.json#tools:doctor`<br>`package.json#tools:doctor` |
| `tool/scripts/tools-all.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/scripts/tools-local-docker-cutover.mjs` | mjs; shebang /usr/bin/env bun | `package.json#tools:docker:check`<br>`package.json#tools:docker:up`<br>`package.json#tools:docker:status`<br>`package.json#tools:docker:smoke`<br>`package.json#tools:docker:down` |
| `tool/scripts/vendor-ds-tokens.mjs` | mjs; shebang /usr/bin/env bun | `package.json#tools:tokens:sync`<br>`package.json#tools:tokens:check` |
| `tool/shell-apps/admin-dashboard/AI - Traffic/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/AI - Traffic/vite.config.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/routes.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/vite.config.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/CV Upload and Processing Interface (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/admin-dashboard/CV Upload and Processing Interface (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/CV Upload and Processing Interface (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/CV Upload and Processing Interface (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/Smart City Dashboard UI (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/admin-dashboard/Smart City Dashboard UI (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/Smart City Dashboard UI (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/admin-dashboard/Smart City Dashboard UI (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/6. Before_After Image Slider (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/public-frontend/6. Before_After Image Slider (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/6. Before_After Image Slider (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/6. Before_After Image Slider (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/Cart Offer Progress Bar (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/Cart Offer Progress Bar (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/Cart Offer Progress Bar (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/DBS Multi-Step Form Application (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/DBS Multi-Step Form Application (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/DBS Multi-Step Form Application (Community)/src/constants/form-steps.ts` | ts |  |
| `tool/shell-apps/public-frontend/DBS Multi-Step Form Application (Community)/src/types/form-data.ts` | ts |  |
| `tool/shell-apps/public-frontend/DBS Multi-Step Form Application (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-0vdskp0pbr.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-0yd4h4fp69.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-3j39cy0ahv.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-54cleh10y6.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-96b0h3gors.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-c4qgjywbw1.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-dyte3z9non.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-ee7lrdj1tq.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-eothjecbne.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-hzf3y8n0hn.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-ii5lm0rq0e.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-jdnlbo7o90.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-kjf11eoqt4.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-oel8xny45r.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-qq4b8ugrjt.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-qw4qvyuyf6.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-tdv8f6ydqa.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-trplqkh1s3.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-udj34wbgu1.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-vpvdgy7etz.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-xclgs882iy.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/src/imports/svg-y40jl8unzh.ts` | ts |  |
| `tool/shell-apps/public-frontend/Digital magazine generator (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/Draincore Youth Website Homepage (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/Draincore Youth Website Homepage (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/Draincore Youth Website Homepage (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/Film Strip Photo Template (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/public-frontend/Film Strip Photo Template (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/Film Strip Photo Template (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/Film Strip Photo Template (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/Glassmorphism Website Showcase (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/Glassmorphism Website Showcase (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/Glassy Blue Crystal Search Bar (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/public-frontend/Glassy Blue Crystal Search Bar (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/Glassy Blue Crystal Search Bar (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/Glassy Blue Crystal Search Bar (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/Google Play Feature Graphic (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/public-frontend/Google Play Feature Graphic (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/Google Play Feature Graphic (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/Google Play Feature Graphic (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/Instagram Profile Mockup (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/Instagram Profile Mockup (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/Language Selector Dropdown Design (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/Language Selector Dropdown Design (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/Language Selector Dropdown Design (Community)/src/hooks/useTranslations.ts` | ts |  |
| `tool/shell-apps/public-frontend/Language Selector Dropdown Design (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/Newspaper Cuttings Template (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/public-frontend/Newspaper Cuttings Template (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/Newspaper Cuttings Template (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/Newspaper Cuttings Template (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/Phone Number Login Design (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/public-frontend/Phone Number Login Design (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/Phone Number Login Design (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/Phone Number Login Design (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/QR Code Scanning Animation (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/public-frontend/QR Code Scanning Animation (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/QR Code Scanning Animation (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/QR Code Scanning Animation (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/Tooltip Onboarding Flow (Community)/src/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/Tooltip Onboarding Flow (Community)/src/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/Tooltip Onboarding Flow (Community)/src/imports/svg-tmg89cxpy3.ts` | ts |  |
| `tool/shell-apps/public-frontend/Tooltip Onboarding Flow (Community)/vite.config.ts` | ts |  |
| `tool/shell-apps/public-frontend/تطبيق جديد (Community)/postcss.config.mjs` | mjs |  |
| `tool/shell-apps/public-frontend/تطبيق جديد (Community)/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/shell-apps/public-frontend/تطبيق جديد (Community)/src/app/components/ui/utils.ts` | ts |  |
| `tool/shell-apps/public-frontend/تطبيق جديد (Community)/vite.config.ts` | ts |  |
| `tool/simple-applicant-tracker/public/app.js` | js |  |
| `tool/simple-applicant-tracker/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/simple-applicant-tracker/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/simple-applicant-tracker/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/sneaker-collection/public/app.js` | js |  |
| `tool/sneaker-collection/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/sneaker-collection/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/sneaker-collection/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/soccer-club/public/app.js` | js |  |
| `tool/soccer-club/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/soccer-club/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/soccer-club/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/social-media-marketing-strategy/public/app.js` | js |  |
| `tool/social-media-marketing-strategy/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/social-media-marketing-strategy/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/social-media-marketing-strategy/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/social-media-performance-tracker/public/app.js` | js |  |
| `tool/social-media-performance-tracker/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/social-media-performance-tracker/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/social-media-performance-tracker/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/study-guides/public/app.js` | js |  |
| `tool/study-guides/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/study-guides/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/study-guides/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/wedding-planning/public/app.js` | js |  |
| `tool/wedding-planning/scripts/build-seed.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/wedding-planning/scripts/vendor-tokens.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/wedding-planning/serve.mjs` | mjs; shebang /usr/bin/env bun |  |
| `tool/XX.&4. Creative Manager Plugin - Figma/next-env.d.ts` | ts |  |
| `tool/XX.&4. Creative Manager Plugin - Figma/next.config.ts` | ts |  |
| `tool/XX.&4. Creative Manager Plugin - Figma/postcss.config.mjs` | mjs |  |
| `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/use-mobile.ts` | ts |  |
| `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/utils.ts` | ts |  |
| `tool/XX.&4. Creative Manager Plugin - Figma/src/app/lib/asset-naming.ts` | ts |  |
| `tool/XX.&5. Creative Management - Plugin - Video/next-env.d.ts` | ts |  |
| `tool/XX.&5. Creative Management - Plugin - Video/next.config.ts` | ts |  |
| `tool/XX.&5. Creative Management - Plugin - Video/postcss.config.mjs` | mjs |  |
| `tool/XX.&5. Creative Management - Plugin - Video/src/app/hooks/useCreativeTimelineProjects.ts` | ts |  |
| `tool/XX.&5. Creative Management - Plugin - Video/src/app/hooks/useLocalStorage.ts` | ts |  |
| `tool/XX.&5. Creative Management - Plugin - Video/src/app/lib/asset-naming.ts` | ts |  |
| `tool/XX.&5. Creative Management - Plugin - Video/src/app/lib/creativeTimelineStorage.test.ts` | ts |  |
| `tool/XX.&5. Creative Management - Plugin - Video/src/app/lib/creativeTimelineStorage.ts` | ts |  |
| `tool/XX.&5. Creative Management - Plugin - Video/src/app/lib/resolveScript.test.ts` | ts |  |
| `tool/XX.&5. Creative Management - Plugin - Video/src/app/lib/resolveScript.ts` | ts |  |

