# Live SQL Files — Index & Renaming Strategy

**Branch:** `cleanup/app-shell-structure` · **Date:** 2026-06-12 · **Status:** Phase 1 complete / pre-rename (no SQL rename-strategy moves yet)

**Decisions taken (driving this plan):**
- **Scope:** rename *everything*, including the live Flyway service migrations.
- **Flyway DBs:** *split databases per app* so each app can own a clean `V0001…V0999` sequence.
- **Format:** port-led kebab — `{port}-{app}-V0001.sql` (hyphens, no spaces).

> ⚠️ This is no longer a rename. Two of the three choices above (rename live migrations + split DBs per app) make this a **multi-phase database-architecture project**. The renaming is the *last* step of each phase, not the first. This doc is the index + the safe sequencing.

---

## 1. The core conflict (read first)

The target convention `{port}-{app}-V0001`, numbered 1→999 **per app**, assumes **one database per app**. The repo today does not work that way:

| Assumption in the convention | Reality in the repo |
|---|---|
| Each app has its own DB | Product apps **share one warm Postgres on `5432`**. Only finance gets dedicated DBs (`5433` personal, `5434` airtable-raw, `5435` cold). |
| `{port}` identifies the database | The ports (3001–3010) are **subapp *web* ports** from `libraries/platform/app-shell/src/manifest/subapps.json`. No DB listens on them. |
| Each app owns a `V0001…V0999` line | app-shell Flyway is **one interleaved history** — `V113 product`, `V114 tech`, `V115 finance`, `V107 lead-caravan`… all in the same sequence. chat-gateway is a second single history of 124. |
| Files can be renamed freely | Applied Flyway migrations are **checksum-locked** in `flyway_schema_history` and guarded by `check-flyway-applied-migrations.mjs`. Rename = re-run or validation failure on the live DB. |

**Consequence:** you can only give each app its own `V0001…V0999` line *after* its tables live in their own database. So "split DBs per app" is the **enabling phase**; the rename is downstream of it. The port-led name is fine as a *label*, but note the port is the web port, not a DB port — pick that consciously in Phase 1.

---

## 2. Index of all live SQL (295 files)

Partitioned by **what a rename does to it**, which is the only axis that matters operationally.

### 2a. FROZEN — live Flyway migrations (checksum-locked; cannot be plainly renamed)

| Owner | Path | Files | Naming | DB / port |
|---|---|---|---|---|
| chat-gateway | `services/chat/chat-gateway/src/main/resources/db/migration` | **124** | `V<n>__desc.sql` | warm `5432` (backend `8080`) |
| app-shell | `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration` | **23** | `V<n>__desc.sql` | warm `5432` |
| app-shell seed | `…/db/app-shell/seed` | 2 | `*-seed.sql` (not versioned) | warm `5432` |
| personal-db | `services/finance/personal-db/db/postgres-schema` | 5 | `NNN_*.sql` + `999_pack` | personal `5433` |

- 🟢 **Duplicate `V143` no longer present in the current worktree.** The telephony files are now `V143__add_telephony_call_activity_types.sql` and `V144__extend_telephony_production_readiness.sql`. Phase 1 verified the duplicate-version guard with a temporary `V143` fixture so this class of collision is blocked before Phase 2 restructuring.
- app-shell migrations own runtime tables for *many* apps (product/tech/finance/customer-success/lead-caravan). This is the central warm DB whose per-app contents must be **carved out** to split DBs per app.

### 2b. RENAMEABLE — per-app schema packs (generated, idempotent, order encoded in `NNN_` prefix)

| App | Port | Dirs (⚠ = drifted duplicate trees) | Files |
|---|---|---|---|
| chat-app | 3001 | `db/postgres-schema` ⚠, `db/schema_chat/postgres` ⚠, `db/chat-messaging` | 50 |
| crm-tool | 3002 | `db/postgres-schema` ⚠, `schema_crm/postgres` ⚠ | 16 |
| project-management | 3003 | `db/postgres-schema`, `schema_projects/postgres-transition`, `src/app/drizzle` | 16 |
| finance-app | 3004 | `db/postgres-schema`, `db/schema_finance/postgres` ⚠, `db/schema_finance/airtable-raw` ⚠, `db/airtable-raw-postgres` | 22 |
| creative-app | 3005 | `db/postgres-schema` ⚠, `db/schema_creative/postgres` ⚠ | 11 |
| product-app | 3006 | `schema_product/postgres` | 4 |
| customer-success | 3007 | `schema_customer-success/postgres` | 3 |
| legal-app | 3008 | `schema_legal/postgres` | 5 |
| tech | 3009 | `schema_tech/postgres` | 3 |
| app-shell-app | 3000 | `db/postgres/init`, `schema_shell/postgres`, `src/sandbox/schema_sandbox/postgres` | 11 |

- ⚠ **Drifted duplicate trees are pervasive.** Verified example: `crm-tool/db/postgres-schema/010_crm_core.sql` **differs** from `schema_crm/postgres/010_crm_core.sql`, and the `999` packs differ. Renaming before consolidating means renaming a *stale* copy.
- The `999_*-schema-pack.sql` files are **generated concatenations** — never hand-edit or rename independently of their generator.
- `project-management/db/postgres-schema/0000_warm_clint_barton.sql` uses a 4-digit + codename scheme — an outlier to normalize.

### 2c. TOOLING — scripts that hardcode the `NNN_` order and `999` pack sentinel (the rename's blast radius)

These break the moment filenames change and must be updated *in the same change*:

```
apps/chat-app/scripts/generate-postgres-schema-pack.mjs
apps/crm-tool/scripts/generate-postgres-schema-pack.mjs
apps/finance-app/scripts/generate-postgres-schema-pack.mjs
apps/finance-app/scripts/generate-airtable-raw-postgres-pack.mjs
apps/finance-app/scripts/apply-airtable-raw-schema-pack.{sh,mjs}
apps/creative-app/scripts/generate-postgres-schema-pack.mjs
apps/project-management/scripts/generate-postgres-schema-pack.mjs
services/finance/personal-db/scripts/generate-postgres-schema-pack.mjs
services/finance/personal-db/scripts/apply-schema-pack.{sh,mjs}
apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs
apps/app-shell-app/platform-ops/scripts/db/generate-platform-schema-pack.mjs
apps/app-shell-app/platform-ops/scripts/db/flyway-{smoke,docker}.mjs
apps/app-shell-app/platform-ops/scripts/quality/check-flyway-applied-migrations.mjs   # Flyway guard
```

Port source of truth: `scripts/config/ports.mjs` (`PORTS`) ← `libraries/platform/app-shell/src/manifest/subapps.json`.

---

## 3. Why the literal format can't apply to live migrations

`3002-crm-V0001.sql` for an *applied* Flyway file fails on three independent counts:

1. **Flyway requires the version to lead** (`V<version>__<description>`). A `3002-` prefix won't parse as a migration at all.
2. **Renaming an applied migration breaks `flyway_schema_history`** — Flyway matches on version+checksum; the rename triggers re-execution or a validation failure on the live DB.
3. The CI guard `check-flyway-applied-migrations.mjs` already exists to *prevent exactly this*.

So the port-led kebab format is reserved for the **idempotent packs (2b)**. Live migrations only acquire a per-app `V0001…` line **after the DB split**, and even then they keep Flyway-legal naming inside each app's new migration folder (version leads): e.g. `V0001__crm_core.sql` in a `crm` DB, with the `3002-crm` identity carried by the **folder/DB**, not the filename. Decide this explicitly in Phase 1.

---

## 4. Five-phase execution checklist

Use these phases as the execution contract. Do **not** start a phase until the prior phase's verification checklist is green. The rename is intentionally delayed until the live-history and database-topology risks are handled.

### Phase 1 — Freeze, inventory, and decisions

**Goal:** lock the current state, stop new SQL drift, and make the naming/topology decisions that affect every later move.

**Checklist**
- [x] Inventory all live SQL files and classify them as frozen Flyway migrations, renameable schema packs, or tooling blast radius.
- [x] Add a CI check that fails on duplicate Flyway versions in each migration folder. Evidence: `.github/workflows/ci.yml` runs `bun run db:migrations:source-check`, which calls `migration-doctor.mjs --source-only --compat`; `migration-doctor.mjs` fails when `source.duplicateVersions` is non-empty.
- [x] Freeze ad hoc SQL file creation while this plan is active; new SQL must declare owner app, DB target, and whether it is Flyway-managed. Rule: every new SQL file during this plan must include an owner/app in the PR description or checklist entry, state the DB target (`warm-5432`, app DB, finance personal/raw/cold DB), and state `Flyway-managed` or `idempotent-pack`.
- [x] Confirm whether `{port}` in `{port}-{app}-V0001.sql` means the existing web port (`300x`) or a new DB host port (`54xx`). Decision: `{port}` means the stable app web port (`300x`) from `scripts/config/ports.mjs` / `subapps.json`; DB host ports remain internal compose details.
- [x] Confirm Flyway naming policy: keep Flyway-legal filenames (`V0001__desc.sql`) for live migrations, with `{port}-{app}` carried by the DB/folder identity. Literal `3002-crm-V0001.sql` is not approved for Flyway-managed migrations.
- [x] Confirm the per-app DB host-port block if the split proceeds. Decision: reserve `5440+` for per-app Postgres host ports, mirroring the app web identity where practical (`5441` chat, `5442` crm, `5443` projects, `5444` finance, etc.).
- [x] Confirm seed-file policy. Decision: seed files stay descriptive (`*-seed.sql`) because they are data payloads, not schema-order migrations.
- [x] Assign owners for backend Flyway history, app-shell shared DB carve-out, per-app schema packs, and platform compose/env updates.

**Owner map**
- Backend Flyway history: backend-builder + chat-gateway owner.
- App-shell shared warm DB carve-out: schema-migrator + app-shell platform owner.
- Per-app schema packs: each app owner + schema-migrator.
- Platform compose/env updates: integration-engineer + repo-orchestrator.
- Phase evidence/checklist maintenance: qa-verifier + research-navigator.

**Verification**
- [x] Duplicate-version check catches the known chat-gateway `V143` collision pattern. Evidence: `bun apps/app-shell-app/platform-ops/scripts/db/migration-doctor.mjs --source-only --migration-roots fixture=/tmp/wa-aas-flyway-duplicate-fixture-phase1` exited `1` with `duplicate version V143` for the two telephony files. The current live folders are clean: `bun run db:migrations:source-check` exited `0` with `Duplicate versions: 0`.
- [x] `check-flyway-applied-migrations.mjs` still runs against the current live Flyway paths. Evidence: `node scripts/quality/check-flyway-applied-migrations.mjs --base HEAD` exited `0` with `OK: no committed Flyway migrations modified/deleted/renamed`.
- [x] Decisions above are recorded in this report before any SQL rename-strategy files are moved.

**Exit criteria**
- [x] No SQL files have been renamed or moved by this Phase 1 pass.
- [x] The repo has a clear freeze rule, owner map, naming policy, and DB-topology direction.

### Phase 2 — Stabilize current histories and schema trees

**Goal:** make the current SQL layout internally consistent before applying any new convention.

**Checklist**
- [ ] Confirm and land the chat-gateway `V143` fix on the target branch. Current worktree has `V143__add_telephony_call_activity_types.sql` plus `V144__extend_telephony_production_readiness.sql`; if the target branch still has two `V143` files, renumber the not-yet-applied one or use a documented Flyway repair path if both are applied.
- [ ] Diff every drifted duplicate tree from §2b and choose one canonical source tree per app.
- [ ] Merge or delete stale duplicate SQL trees only after their content differences are resolved.
- [ ] Rebuild every generated `999_*-schema-pack.sql` from the canonical source tree; do not hand-edit pack files.
- [ ] Confirm which schema packs are applied to any live DB versus dev-only/local-docker usage.
- [ ] Update hardcoded tooling references that still point at removed duplicate trees.
- [ ] Normalize known outliers such as `project-management/db/postgres-schema/0000_warm_clint_barton.sql` into the canonical source-tree policy before renaming.

**Verification**
- [ ] Per-app schema-pack generators regenerate packs byte-identically after consolidation, except for intentional stale-tree removal.
- [ ] `bun run check-types` is green.
- [ ] `check-flyway-applied-migrations.mjs` is green.
- [ ] Repo search shows no unresolved duplicate source trees for the apps marked canonicalized.

**Exit criteria**
- [ ] There is one trusted SQL source tree per app for renameable schema packs.
- [ ] Frozen Flyway histories still have their original filenames.

### Phase 3 — Rename idempotent per-app schema packs

**Goal:** apply the port-led kebab convention only to regenerated, idempotent schema-pack sources.

**Checklist**
- [ ] Rename one app at a time with `git mv` so history follows.
- [ ] Convert each canonical `NNN_*.sql` source file to `{port}-{app}-V0001.sql`, `{port}-{app}-V0002.sql`, and so on.
- [ ] Rename each generated pack to the approved pack convention, for example `{port}-{app}-V0999-pack.sql`, or explicitly document the alternate pack name.
- [ ] Update each app's `generate-*-schema-pack.mjs` to glob, sort, and emit the new pattern.
- [ ] Update appliers, smoke scripts, docs, and repo-structure checks that hardcode `NNN_` or `999_` sentinels.
- [ ] Keep §2a Flyway migrations out of this phase.
- [ ] Land each app as a separate PR/change set where possible: chat-app, crm-tool, project-management, finance-app, creative-app, product-app, customer-success, legal-app, tech, app-shell-app.

**Verification**
- [ ] Regenerated pack content is byte-identical to the pre-rename pack content; only filenames and tool references change.
- [ ] App-local `test` or `check-types` passes for the renamed app.
- [ ] `bun run check:repo-structure` passes.
- [ ] Repo search finds no stale references to the renamed app's old `NNN_` files.

**Exit criteria**
- [ ] All renameable §2b schema-pack sources use the approved convention.
- [ ] Tooling understands the new convention without touching live Flyway histories.

### Phase 4 — Split databases per app

**Goal:** create the database architecture that makes per-app `V0001...V0999` live histories possible.

**Checklist**
- [ ] Start with the smallest isolated apps first: legal, tech, or product. Do not start with chat or crm.
- [ ] Add per-app Postgres services or databases to `launch/compose*.yaml` using the approved DB host-port block.
- [ ] Extend `scripts/config/ports.mjs` only if DB ports become first-class repo config.
- [ ] Create per-app Flyway config, migration folder, datasource/env names, and local bootstrap docs.
- [ ] Baseline the new app DB from the canonical schema source.
- [ ] Carve that app's runtime tables out of the shared warm DB/app-shell Flyway ownership.
- [ ] Migrate or backfill data with a documented rollback/export path.
- [ ] Repoint the app's `DATABASE_URL` or datasource binding to the new DB.
- [ ] Remove app-shell runtime ownership for the carved-out tables only after the app passes against its own DB.
- [ ] Repeat per app after the pilot split proves the sequence.

**Verification**
- [ ] `flyway-smoke.mjs` passes against the new app DB.
- [ ] The app boots locally against its own DB.
- [ ] App data-access tests pass against the new DB.
- [ ] Row-count or fixture checks prove expected data moved.
- [ ] App-shell Flyway history no longer owns new changes for the carved-out app tables.

**Exit criteria**
- [ ] Each completed app has its own DB, datasource, Flyway baseline, and runtime proof.
- [ ] The shared warm DB is no longer the source of truth for that app's runtime tables.

### Phase 5 — Rename or baseline live per-app migrations

**Goal:** finish the live-history rename only after each app has an independent DB/Flyway history.

**Checklist**
- [ ] For Flyway-managed apps, use Flyway-legal filenames inside the per-app folder: `V0001__description.sql`, `V0002__description.sql`, etc.
- [ ] Carry `{port}-{app}` identity in the database name, folder path, datasource name, and docs unless Phase 1 explicitly approved a non-Flyway applier.
- [ ] Baseline or repair Flyway history only with a documented production procedure and recorded before/after `flyway_schema_history` evidence.
- [ ] Update `check-flyway-applied-migrations.mjs` to validate every per-app Flyway history.
- [ ] Update app bootstrap, compose, README/runbook, and schema-pack docs to point at the new per-app migration source.
- [ ] Keep old applied shared-history files available as archival evidence until production DB retention and rollback requirements are explicitly cleared.
- [ ] Close the old-to-new mapping for each app so reviewers can trace every prior SQL file to its new owner.

**Verification**
- [ ] Per-app `flyway validate` passes against a fresh DB.
- [ ] Per-app `flyway validate` passes against a restored/live-like DB after baseline or repair.
- [ ] `check-flyway-applied-migrations.mjs` is green for all per-app histories.
- [ ] App runtime smoke passes against the renamed/baselined history.
- [ ] Repo search finds no live tooling that still expects app-owned tables to be migrated by app-shell.

**Exit criteria**
- [ ] Every app has a clean per-app migration line or an explicitly documented non-Flyway applier.
- [ ] The original port-led rename goal is complete without breaking applied Flyway history.

---

## 5. What NOT to do

- ❌ Do not `git mv` any file in §2a (live migrations) until Phase 4/5 — it breaks live DBs.
- ❌ Do not rename a §2b file before its tree is de-duplicated in Phase 2 — you'll rename a stale copy.
- ❌ Do not hand-edit a `999_*-pack.sql` — regenerate it.
- ❌ Do not put spaces in any filename (shell/`psql -f`/glob/Flyway hostile) — kebab only.
- ❌ Do not start with chat/crm — start the DB split with a small single-tree app (legal/tech/product).

---

## Appendix — port map (`scripts/config/ports.mjs`)

```
shell 3000 · chat 3001 · crm 3002 · projects 3003 · finance 3004 · creative 3005
product 3006 · success 3007 · legal 3008 · tech 3009 · game 3010 · front-end 3013
backend 8080 · postgres(warm) 5432 · personalDb 5433 · airtableRaw 5434 · cold 5435
```
