---
status: active
source-report: .agents/reports/data-security-compliance/SQL_RENAME_STRATEGY.md
source-basename: SQL_RENAME_STRATEGY.md
category: data-security-compliance
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/SQL_RENAME_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# SQL_RENAME_STRATEGY — execution checklist

Source report: `SQL_RENAME_STRATEGY.md` (`.agents/reports/data-security-compliance/SQL_RENAME_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Live SQL Files — Index & Renaming Strategy — sections: 1. The core conflict (read first); 2. Index of all live SQL (295 files); 3. Why the literal format can't apply to live migrations; 4. Five-phase execution checklist; 5. What NOT to do; Appendix — port map (scripts/config/ports.mjs).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/data-security-compliance/SQL_RENAME_STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Confirm and land the chat-gateway `V143` fix on the target branch. Current worktree has `V143__add_telephony_call_activity_types.sql` plus `V144__extend_telephony_production_readiness.sql`; if the target branch still has two `V143` files, renumber the not-yet-applied one or use a documented Flyway repair path if both are applied.
- [ ] Diff every drifted duplicate tree from §2b and choose one canonical source tree per app.
- [ ] Merge or delete stale duplicate SQL trees only after their content differences are resolved.
- [ ] Rebuild every generated `999_*-schema-pack.sql` from the canonical source tree; do not hand-edit pack files.
- [ ] Confirm which schema packs are applied to any live DB versus dev-only/local-docker usage.
- [ ] Update hardcoded tooling references that still point at removed duplicate trees.
- [ ] Normalize known outliers such as `project-management/db/postgres-schema/0000_warm_clint_barton.sql` into the canonical source-tree policy before renaming.
- [ ] Per-app schema-pack generators regenerate packs byte-identically after consolidation, except for intentional stale-tree removal.
- [ ] `bun run check-types` is green.
- [ ] `check-flyway-applied-migrations.mjs` is green.
- [ ] Repo search shows no unresolved duplicate source trees for the apps marked canonicalized.
- [ ] There is one trusted SQL source tree per app for renameable schema packs.
- [ ] Frozen Flyway histories still have their original filenames.
- [ ] Rename one app at a time with `git mv` so history follows.
- [ ] Convert each canonical `NNN_*.sql` source file to `{port}-{app}-V0001.sql`, `{port}-{app}-V0002.sql`, and so on.
- [ ] Rename each generated pack to the approved pack convention, for example `{port}-{app}-V0999-pack.sql`, or explicitly document the alternate pack name.
- [ ] Update each app's `generate-*-schema-pack.mjs` to glob, sort, and emit the new pattern.
- [ ] Update appliers, smoke scripts, docs, and repo-structure checks that hardcode `NNN_` or `999_` sentinels.
- [ ] Keep §2a Flyway migrations out of this phase.
- [ ] Land each app as a separate PR/change set where possible: chat-app, crm-tool, project-management, finance-app, creative-app, product-app, customer-success, legal-app, tech, app-shell-app.
- [ ] Regenerated pack content is byte-identical to the pre-rename pack content; only filenames and tool references change.
- [ ] App-local `test` or `check-types` passes for the renamed app.
- [ ] `bun run check:repo-structure` passes.
- [ ] Repo search finds no stale references to the renamed app's old `NNN_` files.
- [ ] All renameable §2b schema-pack sources use the approved convention.
- [ ] Tooling understands the new convention without touching live Flyway histories.
- [ ] Start with the smallest isolated apps first: legal, tech, or product. Do not start with chat or crm.
- [ ] Add per-app Postgres services or databases to `launch/compose*.yaml` using the approved DB host-port block.
- [ ] Extend `scripts/config/ports.mjs` only if DB ports become first-class repo config.
- [ ] Create per-app Flyway config, migration folder, datasource/env names, and local bootstrap docs.

### Phase 3 — 2. Index of all live SQL (295 files)

- [ ] Assess & close: 🟢 **Duplicate `V143` no longer present in the current worktree.** The telephony files are now `V143__add_telephony_call_activity_types.sql` and `V144__extend_telephony_production_readiness.sql`. Phase 1 verified the duplicate-version guard with a temporary `V143` fixture so this class of collision is blocked before Phase 2 restructuring.
- [ ] Assess & close: app-shell migrations own runtime tables for *many* apps (product/tech/finance/customer-success/lead-caravan). This is the central warm DB whose per-app contents must be **carved out** to split DBs per app.
- [ ] Assess & close: ⚠ **Drifted duplicate trees are pervasive.** Verified example: `crm-tool/db/postgres-schema/010_crm_core.sql` **differs** from `schema_crm/postgres/010_crm_core.sql`, and the `999` packs differ. Renaming before consolidating means renaming a *stale* copy.
- [ ] Assess & close: The `999_*-schema-pack.sql` files are **generated concatenations** — never hand-edit or rename independently of their generator.
- [ ] Assess & close: `project-management/db/postgres-schema/0000_warm_clint_barton.sql` uses a 4-digit + codename scheme — an outlier to normalize.

### Phase 4 — 3. Why the literal format can't apply to live migrations

- [ ] Assess & close: **Flyway requires the version to lead** (`V<version>__<description>`). A `3002-` prefix won't parse as a migration at all.
- [ ] Assess & close: **Renaming an applied migration breaks `flyway_schema_history`** — Flyway matches on version+checksum; the rename triggers re-execution or a validation failure on the live DB.
- [ ] Assess & close: The CI guard `check-flyway-applied-migrations.mjs` already exists to *prevent exactly this*.

### Phase 5 — 4. Five-phase execution checklist

- [ ] Assess & close: Backend Flyway history: backend-builder + chat-gateway owner.
- [ ] Assess & close: App-shell shared warm DB carve-out: schema-migrator + app-shell platform owner.
- [ ] Assess & close: Per-app schema packs: each app owner + schema-migrator.
- [ ] Assess & close: Platform compose/env updates: integration-engineer + repo-orchestrator.
- [ ] Assess & close: Phase evidence/checklist maintenance: qa-verifier + research-navigator.

### Phase 6 — 5. What NOT to do

- [ ] Assess & close: ❌ Do not `git mv` any file in §2a (live migrations) until Phase 4/5 — it breaks live DBs.
- [ ] Assess & close: ❌ Do not rename a §2b file before its tree is de-duplicated in Phase 2 — you'll rename a stale copy.
- [ ] Assess & close: ❌ Do not hand-edit a `999_*-pack.sql` — regenerate it.
- [ ] Assess & close: ❌ Do not put spaces in any filename (shell/`psql -f`/glob/Flyway hostile) — kebab only.
- [ ] Assess & close: ❌ Do not start with chat/crm — start the DB split with a small single-tree app (legal/tech/product).

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/data-security-compliance/SQL_RENAME_STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
