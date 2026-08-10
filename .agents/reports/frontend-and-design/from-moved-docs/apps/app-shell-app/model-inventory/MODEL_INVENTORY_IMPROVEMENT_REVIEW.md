# Model Inventory Improvement Review

Generated: 2026-06-03

## Current State

The current model-inventory package is most mature as a design-token audit. The two wired package scripts are:

- `audit:design-tokens`
- `audit:design-tokens:experience`
- `check-types`

The latest experience report passes across 10 experiences with 0 design-token debt findings. That is useful, but it should not be read as full app data coverage. The report proves scoped source files do not match the token-debt rules. It does not yet prove that app data models, route data loaders, mock data, API contracts, or shared component behavior are consistent across apps.

The package already contains useful but under-wired tools:

- `model-extractor`: normalizes TypeScript interfaces, type aliases, enums, icon imports, and icon-like fields from `/models/` directories.
- `inventory-potential-mocks.ts`: finds large top-level constants and inline JSX prop literals that may be mock data or embedded configuration.
- `audit-ui-components.ts`: compares `components/ui` directories across apps and can identify centralization candidates.
- `audit-js-imports.ts`: inventories imports, package usage, barrel-import hotspots, icon package usage, and unused packages, but it is currently hardcoded to `app-shell-app`.
- `tokenize-workspace-surfaces.ts`: rewrites or suggests tokenized workspace surface styling, but it is not part of the model-inventory package scripts.

## Main Gaps

### 1. The Inventory Is Design-First, Not Data-First

The current passing reports mainly answer:

> Are these source scopes clean against design-token debt rules?

The question we need the inventory to answer is broader:

> What data does each app own, where does it come from, where is it mocked, and how does it compare to the other apps?

To support that, the inventory should track:

- App data models from `models/`, `data/`, `api/`, route manifests, route contracts, and service adapters.
- Mock and fixture sources, including large object arrays and inline prop objects.
- Runtime data sources, including backend proxy routes, local fixtures, generated route manifests, and seed/demo fallbacks.
- Shared entity concepts across apps, such as contacts, companies, projects, tasks, accounts, campaigns, invoices, documents, notifications, users, teams, and properties.
- Which screens consume which data models.

### 2. Some Existing Tools Are Not Exposed as Stable Commands

Only design-token audits are in `package.json`. The extractor, mock inventory, UI component audit, import audit, and tokenizer need stable scripts so they can be run repeatably:

- `inventory:models`
- `inventory:mocks`
- `audit:ui-components`
- `audit:imports`
- `audit:data-sources`
- `audit:all`

Each command should write JSON and Markdown reports in a predictable package-local report directory.

### 3. App Scope Discovery Is Too Manual

`experience-route-map.csv` is valuable, but the recent stale-path issue shows the map needs validation and generation helpers. The inventory should discover app scopes from:

- `apps/*/src/app/package.json`
- route manifests and route contracts
- Next `page.tsx` and `route.ts` files
- app-local `routes.ts`, `route-registry.ts`, and `crm-route-manifest.ts`
- known data roots: `models`, `data`, `api`, `services`, `fixtures`, `mocks`

Manual CSV rows should become overrides, not the only source of truth.

### 4. Model Extraction Only Sees `/models/`

That misses a lot of real app data. Current data-bearing roots include:

- `apps/app-shell-app/src/app/api`
- `apps/app-shell-app/src/app/data`
- `apps/chat-app/src/app/api`
- `apps/chat-app/src/app/data`
- `apps/creative-app/src/app/data`
- `apps/crm-app/src/app/data`
- `apps/finance-app/src/app/data`
- `apps/project-management-app/src/app/api`
- `apps/project-management-app/src/app/data`
- `apps/sandbox/src/app/api`
- `apps/tech-app/src/app/api`

The extractor should support configurable source roots and classify declarations by role:

- `model`
- `dto`
- `api-contract`
- `route-contract`
- `fixture`
- `mock`
- `view-model`
- `form-schema`
- `table-schema`
- `analytics-event`
- `permission-policy`

### 5. Import Audit Is Hardcoded To App Shell

`audit-js-imports.ts` currently targets only `app-shell-app`. To improve all apps, it should accept:

- `--app <name>`
- `--all-apps`
- `--scope <path>`
- `--out <path>`

This will make it useful for finding duplicated package usage, unused dependencies, barrel imports, icon imports, and app-specific dependency drift across CRM, Projects, Finance, Creative, Chat, and the rest.

### 6. Reports Do Not Yet Produce Improvement Priorities

The inventory should produce ranked action lists, not only raw findings. Useful rollups:

- Data models duplicated across apps by shape similarity.
- Mock-heavy screens by app and route.
- API routes that return fixture data or local fallback data.
- Components using local UI copies when shared UI exists.
- Screens using hardcoded arrays where app data services exist.
- Apps with models but no corresponding route/data contract.
- Apps with route manifests but missing model coverage.
- Package/import drift that causes inconsistent implementations between apps.

## Recommended Report Set

### App Data Inventory

Output:

- `app-data-inventory.json`
- `app-data-inventory.md`

For each app:

- app name
- package root
- routes
- data roots
- model declarations
- API routes
- service adapters
- fixtures and mocks
- exported entity names
- cross-app entity matches

### Mock And Fixture Inventory

Output:

- `mock-fixture-inventory.json`
- `mock-fixture-inventory.md`

For each app:

- large inline literals
- top-level arrays and objects
- files with `mock`, `fixture`, `sample`, `demo`, `seed`, or `fallback`
- route or screen using the mock source
- whether a real API/data adapter exists nearby
- suggested migration path

### Cross-App Entity Map

Output:

- `cross-app-entity-map.json`
- `cross-app-entity-map.md`

Group declarations by normalized entity concepts:

- `Account`
- `Company`
- `Contact`
- `Customer`
- `Deal`
- `Document`
- `Invoice`
- `Notification`
- `Project`
- `Task`
- `Team`
- `User`

For each concept:

- apps defining it
- shape similarity
- shared fields
- app-specific fields
- candidate shared type package
- risk level for centralization

### Route Data Coverage Report

Output:

- `route-data-coverage.json`
- `route-data-coverage.md`

For each route:

- route path
- route definition file
- screen component
- data source files
- model declarations consumed
- backend API route or external service used
- mock/fallback status
- coverage status: `ready`, `mocked`, `partial`, `unknown`, `broken`

### UI Component Reuse Report

Output:

- `ui-component-reuse.json`
- `ui-component-reuse.md`

For each app:

- local `components/ui` files
- identical or near-identical UI files across apps
- files safe to centralize
- files requiring manual review
- components escaping UI boundaries through app-specific imports

## Implementation Checklist

### Phase 1: Make Existing Tools Runnable

- [ ] Add package scripts for model extraction, mock inventory, UI component audit, import audit, and a full audit.
- [ ] Move generated outputs from `tools/model-inventory/out` to `apps/app-shell-app/model-inventory/out` or document why they are intentionally outside the package.
- [ ] Fix stale generated comments that still reference `packages/tooling/model-inventory`.
- [ ] Add `--app`, `--all-apps`, and `--out` arguments to `audit-js-imports.ts`.
- [ ] Add tests around route-map validation so missing source files fail before reports say `pass`.

### Phase 2: Expand Data Coverage

- [ ] Extend model extraction beyond `/models/` into `data`, `api`, `services`, route contracts, route registries, fixtures, and mocks.
- [ ] Classify declarations by role instead of only TypeScript declaration kind.
- [ ] Add app-level discovery for package roots, route files, and data roots.
- [ ] Generate an app data inventory report.
- [ ] Generate a route data coverage report.

### Phase 3: Compare Apps And Suggest Improvements

- [ ] Build normalized entity signatures from model and DTO declarations.
- [ ] Group similar entities across apps and score similarity.
- [ ] Identify duplicate hardcoded data structures that should become shared models, backend contracts, or seeded data.
- [ ] Connect mock-heavy screens to available real app data services.
- [ ] Rank improvements by impact and risk.

### Phase 4: Add Quality Gates

- [ ] Add `audit:all` to run every inventory audit.
- [ ] Add CI mode with `--check` and `--fail-on-blocked`.
- [ ] Fail when route scopes do not resolve.
- [ ] Fail when generated reports are stale.
- [ ] Warn when an app has routes but no data/model coverage.
- [ ] Warn when an app has many mocks and no live data source mapping.

## Suggested Priority Order

1. Wire existing unused tools into package scripts.
2. Parameterize `audit-js-imports.ts` so it works across all apps.
3. Add app/data-root discovery and route-map validation.
4. Generate `app-data-inventory.md`.
5. Generate `mock-fixture-inventory.md`.
6. Generate `route-data-coverage.md`.
7. Generate `cross-app-entity-map.md`.
8. Add CI check mode once reports are stable.

## Why This Matters

Right now, the inventory can tell us whether a selected scope is clean against design-token rules. The improved inventory should tell us where each app gets its data, whether that data is real or mocked, which models are duplicated, which screens are disconnected from live data, and which improvements should happen first. That makes it a tool for improving CRM, Projects, Finance, Creative, Chat, and the other apps instead of only a style audit.
