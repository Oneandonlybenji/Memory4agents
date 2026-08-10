# Libraries Directory Index — 2026-07-22

Inventory of everything under `libraries/`, the shared-runtime layer of the WA-AAS monorepo.
Companion docs: strategy (`../strategies/libraries-directory-strategy-2026-07-22.md`),
checklist (`../checklists/libraries-directory-cleanup-checklist-2026-07-22.md`),
report (`.agents/reports/strategy-and-assessments/LIBRARIES_DIRECTORY_REPORT_2026-07-22.md`, local-only lane).

## Real packages (Bun workspace members)

Workspace globs in root `package.json`: `libraries/pipeline-runtime`, `libraries/forms-schema`, `libraries/forms-react`, `libraries/search-contract`, `libraries/game/*`.

| Path | Package | Owner (catalog) | Status | What it is |
| --- | --- | --- | --- | --- |
| `libraries/forms-schema` | `@wa-aas/forms-schema` | platform-architecture | active | Source of truth for the niche-aware form system: typed schema + pure validator + one `FormConfig` per niche. Codegen (`bun run forms:generate`) emits `generated/<niche>.form.json`, vendored into `sites/<site>/src/generated/` and backend `resources/forms/`. Drift gate: `bun run forms:check`. |
| `libraries/forms-react` | `@wa-aas/forms-react` | platform-architecture | active | React renderer for a `FormConfig` using `@wa-aas/ui-kit` primitives; app surfaces only (sites use the Astro renderer fed by the same JSON). |
| `libraries/search-contract` | `@wa-aas/search-contract` | platform-architecture | active | Framework-free `SearchResult`/`SearchQuery`/`SearchProvider` shapes + pure helpers (`normalizeQuery`, `matchesQuery`, `mergeRankedResults`, `runProviders`). React bindings live in `@wa-aas/ui-kit`. See `search-platform-strategy-2026-06-29.md`. |
| `libraries/pipeline-runtime` | `@wa-aas/pipeline-runtime` | platform-automation | active | Shared CommonJS runtime helpers for the offline-first service CLIs (~20 consumers under `services/**`). `src/index.js`, `src/crm-contract.js` (CRM function-script contract), `scripts/smoke-test.js`. README added 2026-07-22. |
| `libraries/game/asset-pipeline` | `@wa-aas/game-asset-pipeline` | platform-engineering | experimental | Headless-Blender (bpy) build-time pipeline: GLB models + sprite sheets, glTF-Transform compression, emits `PipelineManifest`. First Python in the repo. ADR `adr-2026-06-15-blender-game-asset-pipeline`. |
| `libraries/game/client-engine` | `@wa-aas/game-client-engine` | platform-engineering | experimental | Dependency-free Canvas2D client runtime rendering the server-authoritative world from `services/game/game-service`; consumes `@wa-aas/game-contracts`. Host: `apps/game-app` (not yet wired; app is build-excluded). Good README. |

## Symlinks (compatibility aliases into `apps/app-shell-app/`)

| Symlink | Real path | Catalog modules behind it |
| --- | --- | --- |
| `libraries/content` | `apps/app-shell-app/content` | (content packages, workspace glob `apps/app-shell-app/content/*`) |
| `libraries/contracts` | `apps/app-shell-app/contracts` | `platform-contracts` (`libraries/contracts/platform`), `game-contracts`, `experience-contracts` (experimental), `checkout-contracts` — all owner platform-architecture. Note: `checkout-contracts` is a MANUAL Kotlin↔TS sync seam (no generator), guarded by its `index.test.ts`. |
| `libraries/platform` | `apps/app-shell-app/platform` | `app-shell-sdk` (platform-ui), `public-ui` (platform-ui), `control-plane-services` (platform-backend — facades for identity, organizations, search, notifications, webhooks, workflows), `department-chat` (registered under its real `apps/...` path). |

The catalog registers these modules under their `libraries/...` alias paths (except `department-chat`); the filesystem truth is `apps/app-shell-app/...`.

## Non-package lanes (run artifacts / data — not code)

| Path | Size | Gitignored? | Contents |
| --- | --- | --- | --- |
| `libraries/tmp` | ~0 | ✅ `.gitignore:89` (`tmp/`) | `backups/main-postgres/` (stale 2026-06-17 postgres dump pruned 2026-07-22) |
| `libraries/test-results` | 19M | ✅ `.gitignore:36` (`**/libraries/test-results/`) | Per-surface Playwright results (app-shell, chat, crm, creative-*, finance-live, projects, sandbox, …) |
| `libraries/artifacts` | 9.8M | tracked **deliberately** (catalog module `artifacts`, owner platform-data) | `Niches/` (compile-time dep of `apps/crm-app` `niche-document-registry.ts` + `wa-aas-release-sbom.spdx.json`), `schema-packs/` (output of `bun run db:schema:generate`), `contracts/schema-overlay.json`, `reports/`, `artifacts/` |
| `libraries/output` | ~0 | ✅ `.gitignore:37` (`libraries/output/`) | Screenshots relocated 2026-07-22 to `.agents/reports/evidence-and-runs/libraries-output-playwright/`; empty `playwright/` dir kept for writer scripts (`crm-pipeline-lab.spec.ts`, `check-creative-routing-runtime.mjs`). |
| `libraries/reports` | 2.2M | ✅ `.gitignore:214` (`**/reports/`) | `design-pipeline/` — regenerable output of `services/creative/creative-service/design-pipeline/src/` |
| `libraries/playwright-cli` | small | ✅ `.gitignore:38` (`libraries/playwright-cli/`) | `console-2026-07-*.log` dump files (untracked, now ignored) |

## Catalog / hygiene gaps

All gaps found on 2026-07-22 were closed the same day via `../checklists/libraries-directory-cleanup-checklist-2026-07-22.md`:
`pipeline-runtime` and `game-client-engine` are now catalog-registered, `libraries/artifacts` is registered in place as a data module,
the `output`/`playwright-cli` ignore gaps are closed (screenshots relocated to the evidence lane), and READMEs exist for
`libraries/pipeline-runtime` and the top-level `libraries/` (symlink seam + placement rules). Remaining known wart: `Niches/ABOUT.txt`
claims its CSVs are "not committed" while git tracks all 102 files under `libraries/artifacts` — flagged in the catalog entry notes.
