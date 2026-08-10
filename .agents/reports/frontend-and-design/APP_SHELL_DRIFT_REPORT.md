# App-Shell Drift Report

_Generated 2026-06-08. Scope: all surfaces under `apps/` and their backing `services/` groups.
Every finding was confirmed by direct file read / `grep` / `ls` — not inference. Each cites an
exact path so any claim can be spot-checked in one command._

## How to read this

WA-AAS is a **mother-child** monorepo. `apps/app-shell-next` is the mother/router: it registers
and mounts the child app surfaces, and everything routes through it. Each child is meant to share
a **canonical shape** (scaffolding, scripts, deps) and is backed by a **layered service group**
under `services/<domain>/`, with generated code flowing down from the app-shell
`model-management` generator into the `chat-gateway` hub.

"Drift" = where a child has diverged from that canonical shape. Two independent axes:

- **Severity** — magnitude of the divergence only: `HIGH` / `MEDIUM` / `LOW`.
- **Intent** — `drift` (genuine, unexplained), `owner-confirm` (plausibly deliberate but **no
  file substantiates it** — you decide), `by-design` (a file proves it was intended — cited).

> **Honesty note.** Earlier automated passes claimed several apps were "documented as
> backend-light by design" via `data-ownership.json`, and that `subapps.json` carries
> `backendCapabilities`/`maturity` intent fields. **Both are false** — no `data-ownership.json`
> exists under `libraries/contracts/<domain>/`, and `subapps.json` exposes only `authPolicy`.
> So nothing here is labelled `by-design` unless a real file backs it. Undocumented-but-plausible
> variance is `owner-confirm`, which means: _this needs a human call, I couldn't verify intent._

Baselines for "canonical": **`legal-app`** and **`product-app`** — the two cleanest children.

---

## 1. Executive summary

### Drift heatmap

| App | Scaffolding | Service layer | Registration | Worst severity |
|---|---|---|---|---|
| **project-management** | 🔴 stub pkg + npm lock + 3 naming prefixes | 🟠 backend stub | 🟢 | **HIGH** |
| **crm-tool** | 🔴 dup root pkg + TS `^5` | 🟢 full | 🟡 double-listed | **HIGH** |
| **sandbox** | 🔴 Vite/ESLint, missing scripts | ⚪ none (admin-only) | 🟢 | **HIGH** |
| **tech** | 🟠 stray `schema_finance` + Electron | 🟠 no group | 🟢 | **MEDIUM** |
| **finance-app** | 🟠 missing `schema_finance` | 🟢 full | 🟢 | **MEDIUM** |
| **chat-app** | 🟡 non-canonical build-path spelling (same file via alias) | 🟢 full (hub) | 🟢 | **LOW** |
| **customer-success** | 🟠 naming split + client sites + root-symlink backdoor | ⚪ no group | 🟢 | **MEDIUM** |
| **legal-app** | 🟢 clean | ⚪ no group | 🟢 | **LOW** |
| **product-app** | 🟢 clean (baseline) | ⚪ no group | 🟢 | — |
| **creative-app** | 🟢 clean | 🟠 no DB layer | 🟢 | **LOW** |

🟢 conformant · 🟡 minor · 🟠 medium · 🔴 high · ⚪ absent (intent unconfirmed)

### Top genuine issues (act on these first)

1. **`finance-app` is missing its `schema_finance/` pack and it has landed in `apps/tech/`** —
   `apps/tech/schema_finance/` contains finance-shaped schema (`airtable-raw` + `postgres`).
   Two apps, one misplaced folder. **Confirmed drift.**
2. **`project-management` carries an npm `package-lock.json` in a Bun-only monorepo**, plus a
   stub root `package.json` and a **misspelled `project_mangement_components/` folder** that the
   lint scripts depend on (lint only passes because the folder is misspelled to match).
3. **`crm-tool` has a duplicate root `package.json` pinning TypeScript `^5`** while every other
   surface (including its own `src/app/package.json`) uses `^6.0.3` — a real version skew.
4. **`sandbox` runs a completely different toolchain** (Vite + ESLint vs Next + Biome) and is
   missing `test`, `lint:fix`, and all `db:*` scripts. Likely intentional (it's `admin-only`),
   but it is invisible to repo-wide test/lint/db tooling.
5. **`legal`, `customer-success`, `product` run on seed data — their backend isn't built.**
   This is the nuance §4 now settles: the apps have **no `services/` group by design** (they
   fetch `/backend/<domain>` from the central gateway via shared `fetchBackendData`, the
   mother-child hub model — confirmed), but **the gateway has no Legal / CustomerSuccess /
   Product controller**, so they fall back to `*SeedOverviewResponse` and fire `report*BackendMiss`
   telemetry on every load. The missing service group is **not** drift; the **un-built gateway
   controller is** — and it's already instrumented, so the team is tracking it.

---

## 2. Methodology

- **Canonical shape** derived from the two cleanest children, `legal-app` and `product-app`:
  - No root `package.json` — the real one lives at `src/app/package.json`.
  - A `schema_<name>/` folder at app root.
  - A `<name>_components/` + `<name>_pages/` pair.
  - `next.config.ts`, `tsconfig.json`, `next-env.d.ts`.
  - Versions: Next `16.2.4`, React `19.2.4`, TypeScript `^6.0.3`, `react-router 7.14.0`.
  - **Biome** lint; build via `bun ../../../../scripts/dev/run-next-subapp.mjs <name> build`.
  - Full ~14-script set incl. `db:generate/migrate/push/studio`, `test`, `lint:fix`.
- **Registration surfaces** treated as canonical: `route-contract.ts` (per app),
  `services/App-Shell/platform/app-registry/apps.yml`,
  `libraries/platform/app-shell/src/manifest/subapps.json`, `launch/module-catalog.yml`.
- **Service layering** (the "mother→child" code path):
  `apps/app-shell-next/contracts/<domain>/` → `services/App-Shell/model-management/generator`
  (`GenerateKotlinModelsFromTsInventory.kt` → `GenerateBackendCrudFromGeneratedModels.kt`) →
  generated Kotlin models + Flyway migrations + CRUD controllers emitted into
  `services/chat/chat-gateway` → per-domain supporting pipelines under `services/<domain>/`.

`apps/app-shell-next` is the **mother**, not a peer, and is excluded from child comparisons.
`apps/game/` (Figma docs) and `apps/scripts/` (shared tooling) are **not apps** — see §5.

---

## 3. Layer 1 — Scaffolding / tooling

| App | Finding | Path | Sev | Intent |
|---|---|---|---|---|
| **crm-tool** | Duplicate **root** `package.json` (peers have none) pinning `"typescript": "^5"`; its own `src/app/package.json` and all peers use `^6.0.3`. Loose `crm-operational-controls.ts` / `crm-rollout.ts` at app root. | `apps/crm-tool/package.json:75` · `apps/crm-tool/src/app/package.json:75` | HIGH | drift |
| **project-management** | Stub root `package.json` (devDeps only, no name/scripts). **`package-lock.json` (npm) in a Bun repo.** Three inconsistent prefixes: `project_components/` (top), `projects_pages/` (top), `src/app/project_mangement_components/` (**misspelled**). `lint`/`lint:fix` reference the misspelled folder — they only pass because the folder is *also* misspelled. | `apps/project-management/package.json` · `…/package-lock.json` · `…/src/app/package.json:19-20` | HIGH | drift |
| **sandbox** | Entire **Vite + ESLint** toolchain (`vite`, `@vitejs/plugin-react`, `eslint`, `@typescript-eslint/*`) instead of Next + Biome. `react-router-dom ^6` vs peers' `react-router 7.14.0`. **Missing `test`, `lint:fix`, all `db:*`, `schema:postgres` scripts.** | `apps/sandbox/src/app/package.json` | HIGH | owner-confirm¹ |
| **finance-app** | Only app with **no `schema_<name>/` folder** — `schema_finance/` is absent (it has `db/` with `airtable-raw-postgres` + `postgres-schema`, but not the top-level pack peers carry). See its twin in `tech` below. | `apps/finance-app/` | MEDIUM | drift |
| **tech** | **Stray `schema_finance/`** alongside correct `schema_tech/`; `schema_finance/` holds `airtable-raw` + `postgres` — finance's missing pack landed here. Also an Electron toolchain (`electron`, `electron-builder`, `desktop:*`) and `react-router-dom ^6`. | `apps/tech/schema_finance/` · `apps/tech/schema_tech/` · `apps/tech/src/app/package.json:23,24,81,96,97` | MEDIUM | schema=drift; Electron=owner-confirm |
| **chat-app** | Build/dev/start scripts spell the path as `apps/app-shell-next/platform-ops/scripts/dev/run-next-subapp.mjs` instead of peers' `scripts/dev/…`. **Correction:** both resolve to the **same inode** via the committed `scripts` alias — *not* a different pipeline. Cosmetic path-spelling inconsistency only. | `apps/chat-app/src/app/package.json:7-18` | LOW | drift (cosmetic) |
| **customer-success** | Naming split: `customer_success_components/` (underscore) vs `customer-success_pages/` (hyphen). `Active/` holds **checked-in static client sites** (`bookwithbenji`, `leadcarvan`, `oneandonlybenji`, `yoursolarinfo`, `wa-aas`). **Correction:** `services/`, `libraries/`, `scripts/` here are **committed symlinks to the repo root** (not empty dirs) — a **latent backdoor** around `apps/** ⇏ services/**` (nothing imports through it today, so unused, but it defeats the boundary by existence). | `apps/customer-success/{services,libraries,scripts}` → repo root · `…/Active/` | MEDIUM | symlinks=drift; client sites=owner-confirm |

Clean / conformant: **legal-app**, **product-app** (baselines), **creative-app**.

¹ `sandbox` is gated `authPolicy: admin-only` in `subapps.json` — consistent with an internal
experimental surface — but nothing documents the toolchain divergence as sanctioned.

**Uniform across all children (no drift):** Next `16.2.4`, React/React-DOM `19.2.4`,
`drizzle-orm 0.44.5`, `tailwindcss 4.1.12`, `@wa-aas/* → workspace:*`.

---

## 4. Layer 2 — Service-layer coverage

Only **6 service groups exist**: `App-Shell`, `chat`, `creative`, `crm`, `finance`,
`project-management`. The hub is `services/chat/chat-gateway` (Kotlin/Micronaut, `BACKEND_PORT:8080`);
generated CRUD + Flyway migrations land there, and other groups are supporting pipelines.

### How the "no-backend" apps actually source data (the settled question)

Traced end-to-end. **`legal`, `customer-success`, `product`, `tech` having no `services/<domain>`
group is by design, not drift** — the mother-child model means there is one backend (the gateway),
not a runtime per app:

- All four frontends fetch via the shared client `fetchBackendData` (`@wa-aas/static-server`),
  hitting a path declared in their `@wa-aas/<domain>-contracts` package:
  `LEGAL_API_ENDPOINTS.overview === "/backend/legal"`,
  `CUSTOMER_SUCCESS_API_ENDPOINTS.overview === "/backend/customer-success"`,
  `PRODUCT_API_ENDPOINTS.overview === "/backend/product"` (asserted in each contract's
  `index.test.ts`). `tech` reaches the same backend through its own Next route
  `api/backend-proxy/[...path]` → `http://127.0.0.1:8080/backend/...`.
- **The gap:** the gateway has **no Legal / CustomerSuccess / Product controller** (its domain
  dirs are `chat, creative, crm, documents, integrations, notifications, orders, outreach,
  platform, projects, tools`). So `/backend/legal`, `/backend/customer-success`,
  `/backend/product` **404 today**, and each app degrades to its seed payload
  (`legalSeedOverviewResponse`, `successSeedOverviewResponse`, product mock data) while firing
  `reportLegalBackendMiss` / `reportSuccessBackendMiss` / `reportProductMutationFailed` telemetry.

**Verdict:** the per-app service-group absence is `by-design` (cite the contracts + gateway port);
the **un-built gateway controllers** are the genuine `drift`/backlog — and they're instrumented,
so the team already knows. `tech` is further along (working proxy, `internal-external` data
policy, admin-only) but still depends on whatever `/backend/*` the gateway serves it.

### App × layer matrix

`✓` present · `○` stub/README-only · `✗` missing · `—` n/a

| App / group | Contract | model-mgmt (gen) | backend-CRUD (in gateway) | Pipeline | DB / runtime |
|---|---|---|---|---|---|
| chat | ✓ | ✓ | ✓ | ✓ | ✓ (Flyway) |
| crm | ✓ | ✓ | ✓ | ✓ (`data-pipeline`) | ✓ |
| finance | ✓ | ✓ | ✓ | ✓ | ✓ (`personal-db`) |
| creative | ✓ | ✓ | ✓ | ✓ (`design-pipeline`) | **○ no DB layer** |
| project-management | ✓ | ✓ | ✓ | ✓ (`code-pipeline`) | **○ `projects-backend` is a README stub** |
| customer-success | ✓ | — | **✗ gateway controller un-built** | n/a (hub model) | seed fallback |
| legal | ✓ | — | **✗ gateway controller un-built** | n/a (hub model) | seed fallback |
| product | ✓ | — | **✗ gateway controller un-built** | n/a (hub model) | mock fallback |
| tech | ✓ | — | proxy → gateway `:8080` | n/a (hub model) | depends on gateway |
| sandbox | — | — | — | ✗ (by nature) | ✗ |

_"n/a (hub model)" = no per-app `services/` group is expected; data comes from the central
gateway via `/backend/<domain>`. The ✗ is the **un-built gateway controller**, not a missing
per-app service._

### Gaps to confirm

- **Un-built gateway controllers for `legal`, `customer-success`, `product`** (see the traced
  data path above). Endpoints (`/backend/legal`, etc.) are declared in contracts and called by
  the apps, but no controller serves them — the apps run on seed data with `*BackendMiss`
  telemetry. **This is the real backend backlog** — `drift`/incomplete, distinct from the missing
  per-app service group (which is `by-design`).
- **`creative/*`** has pipelines but **no DB/runtime layer**.
- **`project-management/projects-backend`** is a **README stub**, not implemented — yet generated
  CRUD targets `chat-gateway`, so the app cannot stand alone on its own backend.
- **Generator input not located:** `tools/model-inventory/out/inventory.json` (the TS→Kotlin
  inventory feeding `GenerateKotlinModelsFromTsInventory.kt`) was not found. The "code flows
  down from app-shell" path can't be fully traced — **verify the generator input path** before
  assuming the pipeline runs end-to-end. (Not asserted broken — just unverified.)
- **README-only stubs:** `chat/integration-health`, `crm/review-queue`,
  `project-management/{artifact-store,service-run-console,projects-backend}`, and
  `App-Shell/platform/{app-registry,assets,observability}` (the last three are the registry's
  own platform sub-services).

---

## 5. Layer 3 — Router / registration consistency

**Coverage is complete.** All 11 real apps have a `route-contract.ts` **and** appear in all
three registries (`apps.yml` 11 entries, `subapps.json`, `module-catalog.yml`). No app is
unregistered or orphaned. `module-catalog` statuses: `app-shell-next` and `crm-tool` =
`promoted`; every other surface = `transitional`.

Minor inconsistencies (all LOW):

- **`app-shell-next` identity mismatch:** registered as `admin` (path `/workspace/admin`) in
  `apps.yml` but as `front-end` (platformAppId `front-end`, basePath `/`) in `subapps.json`.
  Same surface, two identities across the two registries.
- **Ordering mismatch** between the `apps.yml` child list and the `subapps.json` child list
  (navOrder vs manifest order) — cosmetic, but the two are no longer trivially diff-able.
- **`crm-tool` is double-listed** in `module-catalog.yml` (two `promoted` entries, both
  `path: apps/crm-tool`) — consistent with its duplicate root `package.json` / `crm` alias.
- **`apps/game/` and `apps/scripts/` are misfiled under `apps/`** — neither is an app
  (`game/` = Figma export folders, `scripts/` = shared tooling). No `route-contract.ts`, no
  manifest entry. Not drift in the registries; just folder placement.

---

## 6. Intent triage

Separated from severity so you can decide the undocumented cases.

**`drift` — genuine, act on it**
- `finance-app` missing `schema_finance` + the stray copy in `apps/tech/schema_finance`
- `project-management` npm lockfile, stub root pkg, misspelled `project_mangement_components`,
  three-way prefix inconsistency
- `crm-tool` duplicate root `package.json` + TS `^5` skew + `module-catalog` double entry
- `customer-success` component/pages hyphen-vs-underscore naming split
- `customer-success` committed `services`/`libraries`/`scripts` symlinks to repo root (latent
  boundary backdoor — remove); `chat-app` non-canonical build-path spelling (cosmetic, same inode)

- **`legal`, `customer-success`, `product` gateway controllers un-built** — apps run on seed
  data, `*BackendMiss` telemetry firing. `creative` no DB layer; `project-management/projects-backend` stub.

**`owner-confirm` — plausibly deliberate, but nothing documents it (you decide)**
- `sandbox` Vite/ESLint toolchain + missing `test`/`lint:fix`/`db:*` (gated `admin-only`)
- `tech` Electron desktop toolchain (the stray `schema_finance` part is `drift`, above)
- `customer-success` checked-in `Active/` client sites

**`by-design` — file-substantiated**
- **No per-app `services/` group for `legal`, `customer-success`, `product`, `tech`** is correct,
  not drift. Substantiated: contracts declare `/backend/<domain>` endpoints, frontends use the
  shared `fetchBackendData` client, and the single backend is the gateway (`BACKEND_PORT:8080`).
  The hub *is* the backend — per-app runtimes aren't expected. (What's missing is the gateway's
  controller for those domains — see the `drift` bucket.)

---

## 7. Appendix

### Exact paths per finding
- `apps/crm-tool/package.json:75` — `"typescript": "^5"` (vs `^6.0.3` everywhere else)
- `apps/crm-tool/src/app/package.json:75` — `"typescript": "^6.0.3"`
- `apps/project-management/package.json` — stub (devDeps only)
- `apps/project-management/package-lock.json` — npm lockfile in a Bun repo
- `apps/project-management/src/app/package.json:19-20` — lint refs `app/project_mangement_components`
- `apps/project-management/src/app/project_mangement_components/` — misspelled folder
- `apps/sandbox/src/app/package.json` — `vite 8.0.10`, `eslint ^8.57.0`, `react-router-dom ^6.26.2`; no `test`/`lint:fix`/`db:*`
- `apps/finance-app/` — no `schema_finance/` (has `db/{airtable-raw-postgres,postgres-schema}`)
- `apps/tech/schema_finance/` — `airtable-raw` + `postgres` (finance schema, misplaced)
- `apps/tech/src/app/package.json:23-24,81,96-97` — Electron + `react-router-dom ^6`
- `apps/chat-app/src/app/package.json:7-18` — build path via `app-shell-next/platform-ops` alias (same inode as `scripts/dev/…`; cosmetic)
- `apps/customer-success/Active/` — checked-in static client sites; `services/`+`libraries/`+`scripts/` are **committed symlinks to repo root** (latent boundary backdoor)
- `services/App-Shell/platform/app-registry/apps.yml` — 11 app entries (`admin`, …)
- `libraries/platform/app-shell/src/manifest/subapps.json` — `front-end`, … (only `authPolicy`)
- `launch/module-catalog.yml` — `crm-tool` double `promoted` entry

### Runtime data path (settles the "no-backend apps" question)
- `apps/legal-app/src/app/api.ts` → `fetchBackendData` from `@wa-aas/static-server`, path
  `LEGAL_API_ENDPOINTS.overview`; same shape in `customer-success` and `product` `api.ts`.
- `libraries/contracts/legal/src/index.test.ts:21` — asserts `LEGAL_API_ENDPOINTS.overview === "/backend/legal"`
  (and `/backend/customer-success`, `/backend/product` in their tests).
- `services/chat/chat-gateway/src/main/resources/application.yml:61` — `port: ${BACKEND_PORT:8080}`.
- `apps/tech/src/app/api/backend-proxy/[...path]/route.next.ts:3` — proxies to `http://127.0.0.1:8080/backend/...`.
- gateway domains present: `chat, creative, crm, documents, integrations, notifications, orders,
  outreach, platform, projects, tools` — **no `legal`/`customer-success`/`product`**.
- Seed fallback + miss telemetry: `apps/<app>/src/app/data.ts` (`*SeedOverviewResponse`),
  `…/observability/platform-events.ts` (`report*BackendMiss`).

### Expected but NOT found (could not verify)
- `libraries/contracts/<domain>/data-ownership.json` — **does not exist** for any domain.
  No runtime-owner declarations to confirm backend-light intent.
- `subapps.json` `backendCapabilities` / `maturity` fields — **absent**; only `authPolicy` present.
- `tools/model-inventory/out/inventory.json` — **not located**; generator input path unverified.

### Verification commands (spot-check any claim)
```bash
grep -n '"typescript"' apps/crm-tool/package.json apps/crm-tool/src/app/package.json
ls apps/finance-app/ | grep schema    # (none) vs:
ls apps/tech/schema_finance/          # airtable-raw  postgres
ls apps/project-management/package-lock.json
ls -d services/*/                     # 6 groups only
for d in apps/*/; do find "$d" -maxdepth 4 -name route-contract.ts | head -1; done
```
