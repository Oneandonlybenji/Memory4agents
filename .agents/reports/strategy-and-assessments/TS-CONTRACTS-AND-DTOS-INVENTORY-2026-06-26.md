# TS Contracts & DTOs — All-Apps Inventory

_Generated 2026-06-26 · branch `cleanup/app-shell-structure` · scope: every app under `apps/**` and the contract packages they consume._

## TL;DR

- **One canonical contract tree:** `apps/app-shell-app/contracts/<domain>/`, published as **14 `@wa-aas/<domain>-contracts` workspace packages** + 4 sub-packages under `contracts/data/`.
- **`libraries/contracts` is a git symlink** → `../apps/app-shell-app/contracts` (mode `120000`). It is **not** a duplicate and there is **no drift / no sync script**. Workspace globs (`apps/app-shell-app/contracts/*`, `/*/*`) register only the app-shell path. This symlink is the structural change introduced on this cleanup branch (commit `c76f526c`).
- **DTOs** live in each package's `data-models.ts` (or inline in a monolithic `index.ts`). They are **plain TypeScript `interface`/`type` definitions — compile-time only, no Zod / no runtime validation** in the contract layer (verified: zero `zod` references across the whole tree). All hand-written; no codegen feeds these TS packages today.
- **Aggregator:** `apps/app-shell-app/platform/contracts` = `@wa-aas/contracts`, which re-exports all domain packages and adds cross-cutting schemas (chat/crm/creative events, task/handoff/context JSON schemas).
- **Biggest hygiene gaps:** apps import 5–7 contract packages but most declare only their **own** in `package.json` (transitive imports resolved implicitly by the workspace), and several apps reach into contract **source** via deep relative paths (`../../../../libraries/contracts/<domain>/src/...`) instead of the package name. `tech-app` declares **zero** contract deps despite importing 5.

---

## 1. The contract packages (canonical home: `apps/app-shell-app/contracts/`)

All hand-written, all **plain TS types/interfaces** (no Zod, no runtime validation — verified zero `zod` usage). DTOs extend shared base types from `@wa-aas/platform-contracts` (e.g. `TenantScopedRecord`, `FrontendRef`). "DTOs" = the data-transfer types, usually in `data-models.ts`; smaller domains inline everything in `index.ts`. API-contract files export endpoint descriptors as `const` objects + their request/response types.

| Domain | Package | DTO surface | Other files | Notes |
|---|---|---|---|---|
| assets | `@wa-aas/assets-contracts` | modular: `asset-record.ts`, `asset-upload.ts`, `asset-delivery.ts`, `policy.ts`, `object-keys.ts` | `export-names.ts`, `index.ts` | most modular layout |
| chat | `@wa-aas/chat-contracts` | `data-models.ts` (~833 L, ~84 exports) | `conversation-control.ts`, `tool-runs.ts`, `chat-events.ts` (re-export) | large |
| checkout | `@wa-aas/checkout-contracts` | `api-contract.ts` (~138 L) | `index.ts` | minimal |
| creative | `@wa-aas/creative-contracts` | `data-models.ts` (~92 L) + `creative-models.ts` (~251 L) | `api-contract.ts` (~1664 L — largest), `live-streaming.ts`, `video-editor.ts`, `creative-events.ts` | split models |
| crm | `@wa-aas/crm-contracts` | `data-models.ts` (~539 L, ~38 exports) | `api-contract.ts`, `routes.ts`, `pipeline-defaults.ts`, `crm-events.ts` | textbook layout |
| customer-success | `@wa-aas/customer-success-contracts` | monolithic `index.ts` (~1139 L, ~110 exports) | — | everything inline |
| finance | `@wa-aas/finance-contracts` | `data-models.ts` (~100 L) | `api-contract.ts` (~937 L), `api-schema.ts`, `routes.ts`, `billing-credit-contract.ts`, `personal-taxes.ts` | deep subpath imports (`/api-schema`, `/personal-taxes`) |
| game | `@wa-aas/game-contracts` | monolithic `index.ts` (~641 L, ~76 exports) | `asset-catalog.ts`, `economy.ts` | |
| legal | `@wa-aas/legal-contracts` | monolithic `index.ts` (~912 L, ~69 exports) | — | everything inline |
| platform | `@wa-aas/platform-contracts` | `platform-data-models.ts` (~93 L) | `route-contracts.ts`, `control-plane.ts`, `domain-management.ts`, `tenant.ts`, `refs.ts`, `database-env.ts`, `service-workspace-catalog.ts`, `platform-integrations.ts`, + 3 `*.schema.json` | most complex; infra concerns |
| product | `@wa-aas/product-contracts` | monolithic `index.ts` (~830 L, ~82 exports) | `routes.ts` (~501 L) | |
| projects | `@wa-aas/projects-contracts` | `api-contract.ts` (~101 L) | `routes.ts`, `collaboration.ts`, `task-workflows.ts` | |
| sandbox | `@wa-aas/sandbox-contracts` | `index.ts` (~60 L) | — | minimal |
| tech | `@wa-aas/tech-contracts` | `index.ts` (~95 L) | — | minimal |

**`contracts/data/` sub-packages** (standalone, not `*-contracts`-named):

| Path | Package | Size |
|---|---|---|
| `contracts/data/airtable` | `@wa-aas/airtable` | ~186 L |
| `contracts/data/analytics` | `@wa-aas/analytics` | ~334 L |
| `contracts/data/permissions` | `@wa-aas/permissions` | ~175 L |
| `contracts/data/mock-data` | `@wa-aas/mock-data` | ~52 L |

**Layout inconsistency worth noting:** four domains (customer-success, legal, game, product) inline all DTOs + endpoints in one large `index.ts`; the rest split `data-models.ts` / `api-contract.ts` / `routes.ts`. No functional problem, but it makes "where are the DTOs" non-uniform.

## 2. The aggregator — `@wa-aas/contracts`

`apps/app-shell-app/platform/contracts/` (package name `@wa-aas/contracts`) depends on every `@wa-aas/*-contracts` (`workspace:*`) and adds cross-cutting surface:
- TS: `app-data-models.ts`, `chat-events.ts`, `crm-events.ts`, `creative-events.ts`, `billing-credit-contract.ts`, barrel `index.ts`.
- JSON schemas: `chat-api-contract.json`, `task-schema.json`, `handoff-schema.json`, `context-schema.json` (+ examples).

This is the "import everything" entry point (e.g. `getDrizzleDatabaseUrl` is imported from `@wa-aas/contracts` by chat/finance/creative/crm `lib/db/env.ts`).

## 3. Per-app consumption map

12 apps (excluding `apps/scripts`). "Imported" = distinct `@wa-aas/*-contracts` packages referenced; "Declared" = listed in that app's `package.json`.

> **Correction (2026-06-26, post-remediation):** the "Declared/Undeclared" column below read the **outer** `apps/<app>/package.json`, but the real workspace member (per root glob `apps/*/src/app`) is `apps/<app>/src/app/package.json`. Re-checking the correct manifests, most apps were **already fully declared**; the only real gaps were `tech-app` (+5), `crm-app`/`creative-app`/`project-management-app` (+1 `platform-contracts` each). The table's undeclared counts are therefore overstated — treat the per-app remediation notes in the checklist as authoritative.

| App | Imported | Declared | Undeclared (workspace-resolved) | Local DTO/contract code |
|---|---|---|---|---|
| app-shell-app | 8 | 8 | 0 ✅ | hosts the canonical tree |
| chat-app | 6 | 4 | creative, finance | `route-contract.ts`; relative imports into `app-shell-app/contracts/{platform,projects}/src` |
| creative-app | 6 | 1 | 5 | `src/app/data/creative-runtime/contract.ts`; relative import `libraries/contracts/platform/src/feature-flags` |
| crm-app | 6 | 1 | 5 | **`src/app/models/crm-core-dtos.ts`**, **`crm-feature-dtos.ts`** (substantial local DTOs) |
| customer-success-app | 6 | 1 | 5 | `src/app/contract.ts` |
| finance-app | 6 | 1 | 5 | `route-contract.ts` re-exports `libraries/contracts/finance/src/routes` (relative) |
| front-end | 0 | 0 | 0 | none — no contracts used |
| game-app | 1 | 1 | 0 ✅ | clean, single-package surface |
| legal-app | 7 | 1 | 6 | `src/app/contract.ts` |
| product-app | 7 | 2 | 5 | `src/app/contract.ts`; relative imports into `libraries/contracts/{platform,product}/src` |
| project-management-app | 7 | 1 | 6 | relative import `libraries/contracts/platform/src/feature-flags` |
| tech-app | 5 | **0** | 5 ⚠️ | declares no contract deps at all |

Nearly every app also defines a local `src/app/route-contract.ts` that re-exports its domain routes.

## 4. Findings & recommendations

1. **Declared-dependency hygiene (medium).** Most apps import 5–7 contract packages but declare only their own. It works because Bun workspaces hoist everything, but it hides the real dependency graph and would break a stricter `boundaries`/isolation check or any non-hoisted install. `tech-app` (0 declared, 5 imported) is the worst case. → Add the imported `@wa-aas/*-contracts` to each app's `package.json` as `workspace:*`.

2. **Deep relative imports into contract source (medium).** creative / finance / product / project-management / chat reach into `…/contracts/<domain>/src/<file>` by relative path instead of the package name (sometimes via the `libraries/contracts` symlink, sometimes via `app-shell-app/contracts`). This bypasses the package's public barrel and couples apps to internal file layout. → Export those symbols from the package `index` and import by package name (e.g. `feature-flags`, `routes`).

3. **`libraries/contracts` symlink — document, don't "fix" (low).** It is intentional (back-compat alias for the old `libraries/`-layer path). Anyone running a "deduplicate contracts" pass should know it's a symlink, not a copy. Worth a one-line note in `apps/app-shell-app/contracts/README` and `module-catalog.yml`.

4. **Layout uniformity (low).** Consider splitting the four monolithic `index.ts` packages (customer-success, legal, game, product) into `data-models.ts` + `api-contract.ts` to match the rest, so "the DTOs" are findable in a consistent place.

5. **No runtime validation at the contract boundary (medium, by-design call-out).** DTOs are compile-time TypeScript only — there is no Zod/schema parsing in the contract packages. Untrusted payloads (API responses, request bodies) are trusted structurally at the type level; any runtime guard lives in app/service code, not the shared contract. Fine if intentional, but worth an explicit decision — if runtime safety is wanted, the contract layer is the natural place to add it (e.g. paired Zod schemas or generated validators).

6. **Codegen (informational).** Despite a Kotlin/TS model generator under `services/App-Shell/model-management`, these TS contract packages are hand-written. `apps/app-shell-app/model-inventory/out/contracts` holds JSON introspection artifacts only — it does not emit these packages. If/when generated-over-hand-written is enforced for the TS surface, this is the gap.

---

_Method: read-only sweep (3 parallel explorers) over `apps/**`, `libraries/contracts` (→ symlink), and root `package.json`/tsconfig. Line counts are approximate (`wc -l`). No files were modified._
