# DB Guards & Typecheck Validation — All Apps

- **Date:** 2026-06-26
- **Branch:** `cleanup/app-shell-structure` (recent commit `c76f526c feat(app-shell): structure cleanup + asset/source consolidation`)
- **Scope:** All 12 app surfaces + the DB migration guards. Inventory (what's wired, CI vs manual) **and** live results.
- **Verdict:** 🔴 **Multiple reds, several traceable to the in-flight structure cleanup.** DB *source* guards are currently **broken by path drift** (they point at a deleted `services/sandbox/scripts/db/` tree). Typecheck fails on **17 of 75** workspace tasks; for the 12 app surfaces specifically, **10 pass, 2 fail** (`crm-app`, `project-management-app`), and the **app-shell platform sub-packages fail** even though the top-level `app-shell-app` task is green.

> ⚠️ **Read the caveats.** Some reds are *expected local state* (one migration pending in local Docker), not repo breakage. Others are *source-level* and reproduce anywhere. They are separated below — don't read "red" as "the repo is on fire."

---

## Method & environment caveats

Commands run from repo root on this machine (WSL2, local Docker Postgres `wa_aas` on volume `wa_aas_postgres_data`):

| Check | Command | Reproducibility |
|---|---|---|
| Migration doctor | `bun run db:migrations:doctor` | **Mixed** — source analysis is repo-level; applied-history checks read the **local Docker volume** |
| Duplicate versions | `bun run db:migrations:check-duplicates` | Repo-level (source only) |
| Flyway validate | `bun run db:flyway:validate` | **Local DB state** — reflects this machine's volume |
| Source guard (CI) | `bun run repo:run db:migrations:source-check` | Repo-level |
| Applied-edit guard (CI) | `bun run db:migrations:applied-edit-check` | Repo-level |
| Full typecheck | `bun run check-types` (turbo, `--continue=always`) | Repo-level |

**Interpretation rules used:** (1) *source-file* guard results (gaps, duplicates, edit-guard) are real repo signals; (2) *applied-history / flyway-validate* results depend on this local Docker volume and may not reproduce in clean CI; (3) the doctor's own `allowed`/`unallowed` labels are used for severity rather than re-derived.

---

## Part A — DB guards

### A.1 Inventory (what's wired, and where)

| Guard | Script | Enforcement | Notes |
|---|---|---|---|
| Migration **source** guard | `repo:run db:migrations:source-check` → `migration-doctor.mjs --source-only --compat` | 🟢 wired in `ci.yml` (PR + main) | **Currently broken — see A.4.** Alias resolves to a deleted path. |
| Applied-migration **edit** guard | `db:migrations:applied-edit-check` | 🟢 referenced in `ci.yml` (lines 71, 265) | **Script does not exist** in root or `launch/package.json` — see A.4. Guardrails docs flag this 🟢 LIVE; that flag is now stale. |
| Duplicate-version check | `db:migrations:check-duplicates` | 🟡 manual / via doctor | Standalone script exists and passes. |
| Migration doctor (full) | `db:migrations:doctor` | 🟡 manual | Combines source analysis + local applied-history reconciliation. |
| Flyway validate | `db:flyway:validate` | 🟡 manual (needs Docker) | Local-DB-state check. |

### A.2 Live results — source-level (repo signals)

- ✅ **Duplicate versions:** clean. `OK: no duplicate Flyway versions across 2 migration root(s).`
- ⚠️ **Version gaps (source):** doctor reports **4 gaps, 2 unallowed** — `missing source after V188: V189` and `missing source after V201: V202`.
- ✅ **Duplicate bodies:** 2, both **allowed** (creative `V98/V108`, platform throttle-buckets `V106/V109`).
- Migration roots scanned: `services/chat/chat-gateway/.../db/migration` and `services/App-Shell/app-shell/.../db/app-shell/migration`. 228 source migrations; latest `V232__add_crm_ui_backed_fields.sql`; suggested next `V233`.

### A.3 Live results — local-DB-state (this machine's Docker volume; may not reproduce in CI)

- 🟡 **`V232` resolved-but-not-applied / "1 pending"** — **expected/benign.** This is the single latest migration head (the CRM UI-backed fields added on this branch — see memory `crm-ui-backed-fields`). Local Docker is simply one migration behind; not a gap. Frame as "local DB one behind," not a failure.
- 🔴 **`V202` applied-with-no-source** — **genuine drift.** Doctor: `applied migration V202 has no source file: add customer success escalations`. Flyway confirms `Detected applied migration not resolved locally: 202`.
- 🔴 **`V179` applied-not-resolved** — flagged by flyway (`Detected applied migration not resolved locally: 179`). Likely the same class as V202 (applied locally, source since moved/removed).
- These three (V179, V202, and the V189/V202 source gaps) point at migrations that were **applied to the local DB but whose source files no longer resolve** — consistent with file moves during the structure cleanup. **Action:** decide whether to restore the source files or `flyway repair`/baseline the local volume. In clean CI these applied-history reds should not appear; the **source gaps (V189, V202) will**.

### A.4 🔴 CI db guards are broken by path drift (highest-priority finding)

Both CI-wired DB guards currently fail to even run on this branch:

1. **`db:migrations:source-check` resolves to a deleted path.**
   `bun run repo:run db:migrations:source-check` → `error: Module not found "services/sandbox/scripts/db/migration-doctor.mjs"`.
   The alias map `services/App-Shell/scripts/root-command-aliases.json` still points at `services/sandbox/scripts/db/` — a tree that **no longer exists** (the cleanup moved these scripts to `apps/app-shell-app/platform-ops/scripts/db/`). `launch/package.json`'s own `db:migrations:source-check` entry points at the *new* path, but `repo:run` reads the stale alias.
   - **11 tracked files still reference `services/sandbox/scripts/db/`:** the alias map, 9 `apps/app-shell-app/contracts/*/data-ownership.json` contract files (`check-data-authority.mjs`, `check-schema-model-contracts.mjs`, `check-packed-drizzle-contracts.mjs`), and `apps/project-management-app/public/scrolls-search-index.json`.

2. **`db:migrations:applied-edit-check` has no script definition.**
   `ci.yml` lines 71 and 265 run `bun run db:migrations:applied-edit-check`, but no such script exists in root `package.json` or `launch/package.json` (grep finds it **only** in `ci.yml`). On CI this step fails with `Script not found`. The guardrails docs (`CODE-QUALITY-AND-CI.md`, `RELEASE-AND-RUNTIME-OPS.md`) flag this 🟢 LIVE — that flag is now **drifted** and should be corrected per the `update-guardrail-flag` skill once fixed.

**Net:** the repo's two automated DB guards are effectively non-functional on this branch. This is the single most important thing to fix.

---

## Part B — Typecheck validation

### B.1 Inventory

- Root `check-types` = `scripts/dev/run-turbo-task.mjs check-types --continue=always` → turbo `check-types` task across the workspace (75 tasks).
- 🟢 **CI runs full `bun run check-types`** on PR + main (`ci.yml` lines 142, 327), plus targeted `design_system/base` and `libraries/platform/ui` typechecks (lines 119–120, 310–311).
- ⚠️ Guardrails note an existing 🟡 caveat: typecheck matrix breadth (`mobile-app`, `game` added; no `sandbox` package). Both `mobile-app` and `webApp` tasks ran and passed here.

### B.2 Coverage — all 12 app surfaces produced a result (no silent gaps)

| App surface | check-types |
|---|---|
| app-shell-app | ✅ PASS¹ |
| chat-app | ✅ PASS |
| creative-app | ✅ PASS |
| **crm-app** | 🔴 **FAIL** |
| customer-success-app | ✅ PASS |
| finance-app | ✅ PASS |
| front-end | ✅ PASS |
| game-app | ✅ PASS |
| legal-app | ✅ PASS |
| product-app | ✅ PASS |
| **project-management-app** | 🔴 **FAIL** |
| tech-app | ✅ PASS |

¹ **Misleading green.** The top-level `app-shell-app:check-types` passes, but the **app-shell platform sub-packages fail**: `@wa-aas/app-shell`, `@wa-aas/workspace-ui`, `@wa-aas/static-server` (all under `apps/app-shell-app/platform/`). Treat app-shell as effectively red.

### B.3 Workspace-wide result

**`58 successful, 17 failed` of 75 tasks** (8m27s; 57 cached). Failed tasks:

- **App surfaces:** `crm-app`, `project-management-app`
- **App-shell platform pkgs:** `@wa-aas/app-shell`, `@wa-aas/workspace-ui`, `@wa-aas/static-server`
- **Libraries:** `@wa-aas/forms-react`, `@wa-aas/ui`, `@wa-aas/ui-kit`, `@wa-aas/airtable`
- **Contracts:** `@wa-aas/contracts`, `@wa-aas/chat-contracts`, `@wa-aas/creative-contracts`, `@wa-aas/finance-contracts`, `@wa-aas/sandbox-contracts`
- **Creative plugins:** `…creative-manager-plugin-figma`, `…creative-management-plugin-video`
- **Backend:** `chat-gateway`

### B.4 Root-cause clustering (errors grouped by *owning package*, not file path)

Error-code histogram is dominated by module resolution: **714× TS2307** (cannot find module), then 24× TS2322, 15× TS2339, 14× TS2353, 14× TS1434, 10× TS2305. The TS2307s collapse into a few causes:

1. **`@sandbox/*` alias drift (≈212 errors)** — `@sandbox/sandbox_components/Layout` (155), `@sandbox/notifications/sandbox-toast` (57). The sandbox path aliases broke in the structure cleanup. **Largest single cause.**
2. **`@wa-aas/workspace-ui/*` subpath exports (≈120+ errors)** — `Footer` (31), `LandingHeader` (25), `DataTableWithPagination` (17), `UserAvatar` (14), `chat/*`, `store/StoreHeader`, etc. The `@wa-aas/workspace-ui` package's export map no longer exposes these subpaths; it also fails its own typecheck.
3. **Mirrored design-system components missing deps** — `design_system/base/mirrored-components/apps/app-shell-app/shell_components/*.tsx` reference `gsap` (8), `gsap/ScrollTrigger` (7), `@wa-aas/checkout-core/view-models` (15), `@wa-aas/static-server/lib/api`, plus `recharts` `Rectangle` (TS2305) and `verbatimModuleSyntax` type-only-import violations (TS1484). This generated code is what surfaces failures under `@wa-aas/forms-react`, `@wa-aas/static-server`, `@wa-aas/ui-kit`, `@wa-aas/workspace-ui` — **the failures are in the mirrored source, not in those consumer libraries' own code.**
4. **`@wa-aas/contracts/*` subpath exports** — `@wa-aas/contracts/chat-events`, `/creative-events`, `/billing-credit-contract` not resolvable → cascades into the `*-contracts` package failures and `@wa-aas/app-shell`.
5. **Missing third-party deps in specific app typecheck contexts** — `react-router-dom` (107), `@tanstack/react-query`, `date-fns`, `lucide-react`, `ably`, `drizzle-orm`(+`/pg-core`,`/postgres-js`), `postgres`, `motion/react`. Concentrated in `project-management-app` (see B.5) and creative plugins.

### B.5 The two failing app surfaces in detail

- **`crm-app` — 1 error, isolated & trivial:**
  `next.config.ts(6,40): error TS5097: An import path can only end with a '.ts' extension when 'allowImportingTsExtensions' is enabled.` Single config-file fix (drop the `.ts` extension or enable the flag). Not a structural problem.

- **`project-management-app` — many errors, two kinds:**
  - *Unresolved dependencies* (the bulk): `@tanstack/react-query`, `date-fns`, `lucide-react`, `react-router`, `ably`, `drizzle-orm`/`drizzle-orm/pg-core`/`drizzle-orm/postgres-js`, `postgres`, `@wa-aas/ui/dialog`. Reads as missing/unhoisted deps or a tsconfig path issue in this app's typecheck context.
  - *Real type errors:* `Layout.tsx` — `Property 'notifications'/'unreadCount' does not exist on type 'unknown'` (untyped value needs a type/guard).

---

## Top findings — prioritized action list

1. 🔴 **Fix the CI DB guards (broken).** Repoint `services/App-Shell/scripts/root-command-aliases.json` (and the 9 `data-ownership.json` contracts) from the deleted `services/sandbox/scripts/db/` to `apps/app-shell-app/platform-ops/scripts/db/`; and either add the missing `db:migrations:applied-edit-check` script or remove/replace the two `ci.yml` references. Then update the 🟢/🔴 flags in `guardrails/CODE-QUALITY-AND-CI.md` + `RELEASE-AND-RUNTIME-OPS.md`.
2. 🔴 **Resolve the migration source gaps & local applied drift:** restore/relocate the missing sources behind `V189` and `V202` (and reconcile applied `V179`/`V202`), or `flyway repair`/baseline the local volume. `V232` pending is benign (apply locally to clear).
3. 🔴 **Fix `@sandbox/*` and `@wa-aas/workspace-ui/*`/`@wa-aas/contracts/*` resolution** — the top two typecheck causes (~330+ errors) and almost certainly cleanup fallout. Restore the path aliases / package `exports` maps; this clears most of the 714 TS2307s and most of the contract + app-shell-platform failures at once.
4. 🟡 **Fix mirrored-components deps** (`gsap`, `@wa-aas/checkout-core/view-models`, `recharts` `Rectangle`, `verbatimModuleSyntax` imports) at the **mirrored source**, which clears `forms-react`/`static-server`/`ui-kit`/`workspace-ui` consumer reds.
5. 🟡 **`crm-app`:** one-line `next.config.ts` extension fix.
6. 🟡 **`project-management-app`:** restore its missing deps/tsconfig paths, then fix the 2 real `unknown`-type errors in `Layout.tsx`.
7. ℹ️ **Note the misleading `app-shell-app` green** — its platform sub-packages fail; don't trust the top-level task alone.

---

## Appendix — evidence

Raw logs in the session scratchpad: `db-doctor.log`, `db-dupes.log`, `db-flyway.log`, `db-sourcecheck.log`, `db-editguard.log`, `check-types.log`.
