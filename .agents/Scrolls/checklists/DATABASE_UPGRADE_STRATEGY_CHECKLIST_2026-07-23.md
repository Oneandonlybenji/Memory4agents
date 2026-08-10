---
status: active
source-report: .agents/reports/data-security-compliance/DATABASE_UPGRADE_STRATEGY.md
source-basename: DATABASE_UPGRADE_STRATEGY.md
category: data-security-compliance
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/DATABASE_UPGRADE_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# DATABASE_UPGRADE_STRATEGY — execution checklist

Source report: `DATABASE_UPGRADE_STRATEGY.md` (`.agents/reports/data-security-compliance/DATABASE_UPGRADE_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Database Upgrade Strategy — sections: 1. Why now; 2. Target state (the north star); 3. The unification thesis — two levels, deliberately different scope; 4. The pivotal decision: RLS posture; 5. Workstreams; 6. Phased roadmap (sequenced by dependency); 7. Migration mechanics (applies throughout); 8. Decision points (need an owner call).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/data-security-compliance/DATABASE_UPGRADE_STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] **RLS posture decision** (§4) — proposed direction is live RLS via the staged restricted-role/GUC path; owner acceptance still required. Gates Program B and new tenancy work.
- [ ] **Fix the pack generator** to emit one canonical path + add a CI drift gate (checklist item 8).
- [ ] **Register asset env keys** (`ASSET_OBJECT_STORE_*`, `ASSET_PUBLIC_BASE_URL`) in `env/registry.mjs`.
- [ ] **W1** index the unindexed FKs (fast, zero-risk — do literally first), then add the missing FKs.
- [ ] **W2** money integrity (expand-contract on the NOT NULL/CHECK adds) + audit append-only / stop cascade.
- [ ] **Idempotency uniques** at the 5 ingest points; **encrypt** TOTP + Google tokens.
- [ ] **W3** if posture = A: execute the coordinated RLS migration + app role/GUC change with fail-closed tests.
- [ ] Extract the S3/R2 adapter behind a shared interface; point service-artifact spillover at it
- [ ] Build **one** retention/GC worker pattern; apply it to assets **and** service-artifacts
- [ ] Harden the Assets substrate: streaming serve, real AV (or signed risk-accept), physical
- [ ] **W5** migrate chat attachments → Assets media pipeline (expand-contract: dual-write → backfill
- [ ] **W6** partition the high-write tables (messages, notifications, event log) and enforce retention
- [ ] **W7** dedupe the contract trees + generate a typed asset client; converge status modeling on

### Phase 3 — 1. Why now

- [ ] Assess & close: **Program A — DB integrity upgrade** (the core ask): tenancy, FKs, indexes, money, retention,
- [ ] Assess & close: **Program B — Storage consolidation** (adjacent, surfaced by the asset map): collapsing the

### Phase 4 — 2. Target state (the north star)

- [ ] Assess & close: **One canonical database**, evolved only via new `V125+` migrations; generated packs regenerate
- [ ] Assess & close: **Tenant isolation is real and fail-closed** — RLS enforced with correct predicates, or an
- [ ] Assess & close: **One object-storage _infrastructure_ substrate** — a single S3/R2 adapter (the real SigV4 client
- [ ] Assess & close: **One _media_ pipeline for true binary files** — upload-intent → AV scan → variants → CDN, backed
- [ ] Assess & close: **`service_artifacts` stays its own primitive** — ref-addressable JSON/text run I/O, inline-in-
- [ ] Assess & close: **Money rows are complete and checked**; financial/audit events are append-only.
- [ ] Assess & close: **Bounded growth** — retention enforced and hot tables partitioned across the unbounded set.
- [ ] Assess & close: **Type-safe, single-sourced contracts** — no duplicated contract trees, generated client for the

### Phase 5 — 3. The unification thesis — two levels, deliberately different scope

- [ ] Assess & close: **Infrastructure level — unify broadly (safe, high value).** One S3/R2 object-storage adapter and
- [ ] Assess & close: **Pipeline/table level — unify narrowly (only true binary media).** Fold **chat attachments** and

### Phase 6 — 6. Phased roadmap (sequenced by dependency)

- [ ] Assess & close: **Exit:** decision recorded; a fresh `db:schema:generate` produces a clean diff; asset env keys validated.
- [ ] Assess & close: **Exit:** orphan/spoofable tenant columns gone; money rows can't be null/negative/uncurrencied;
- [ ] Assess & close: **Exit:** one object-storage adapter; retention enforced everywhere; Assets is safe for large files.
- [ ] Assess & close: **Exit:** one media pipeline; bounded growth; single-sourced contracts.

### Phase 7 — 7. Migration mechanics (applies throughout)

- [ ] Assess & close: **All changes are new canonical `V125+` migrations** under
- [ ] Assess & close: **Expand-contract for anything unsafe in one step.** The system is running, so `NOT NULL` on
- [ ] Assess & close: **Storage data migration (W5) is dual-write + backfill, not a flag flip.** Per source store:
- [ ] Assess & close: **Verify after each step** with the smallest relevant checks (`check:repo-structure`, scoped

### Phase 8 — 8. Decision points (need an owner call)

- [ ] Assess & close: **RLS posture** — live (recommended) vs dormant. §4. *Blocks Program B + new tenancy work.*
- [ ] Assess & close: **Money system-of-record** — is this DB authoritative for any money flow (→ ledger), or a reporting
- [ ] Assess & close: **Canonical pack path** — `db/postgres-schema/` or `schema_*/postgres/`? Pick one for the generator fix.
- [ ] Assess & close: **Storage consolidation as a separate initiative?** — Program B is app re-engineering; confirm
- [ ] Assess & close: **AV scanner** — wire a real engine, or formally risk-accept the no-op stub? Gates whether chat

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/data-security-compliance/DATABASE_UPGRADE_STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
