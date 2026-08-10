# Database Upgrade Strategy

> Status: proposed · Owner: TBD · Date: 2026-06-08
> Companion docs (read for detail; this doc sequences them):
> - [DATABASE_STRUCTURE_REPORT.md](./DATABASE_STRUCTURE_REPORT.md) — the findings (what's wrong / weak)
> - [DATABASE_HARDENING_CHECKLIST.md](../checklists/DATABASE_HARDENING_CHECKLIST.md) — the execution checklist (the 14 items)
> - [ASSET_AND_BLOB_STORAGE_INDEX.md](../strategy-and-assessments/ASSET_AND_BLOB_STORAGE_INDEX.md) — the storage map (4 blob paths)

This is the **roadmap**, not the task list. It defines the target state, the order to get there, and
the dependencies between pieces. Execution detail lives in the checklist — this doc does **not**
re-enumerate the 14 items; it sequences them and adds the storage dimension the checklist predates.

---

## 1. Why now

We now have three things mapped that we didn't before: the **schema** (244 tables, one canonical
Flyway DB), its **integrity/tenancy/scale gaps**, and the **blob layer** (4 separate storage paths).
Seeing the database and the object-storage layer *together* is what makes a coherent upgrade plan
possible — several of the highest-value moves (tenant isolation, retention, the storage substrate)
span both.

Two programs are bundled in this strategy; keep them mentally separate:
- **Program A — DB integrity upgrade** (the core ask): tenancy, FKs, indexes, money, retention,
  hygiene. Mostly Flyway migrations.
- **Program B — Storage consolidation** (adjacent, surfaced by the asset map): collapsing the
  fragmented blob layer. This is **application re-engineering** (new endpoints, frontend upload
  changes, object backfills), not just migrations. It can run as its own initiative.

---

## 2. Target state (the north star)

1. **One canonical database**, evolved only via new `V125+` migrations; generated packs regenerate
   from **one** path with a CI drift gate. (True today except the generator emits two drifting copies.)
2. **Tenant isolation is real and fail-closed** — RLS enforced with correct predicates, or an
   explicit, documented decision that isolation is app-layer-only. No middle ground where the schema
   *looks* protected but isn't (today's state).
3. **One object-storage _infrastructure_ substrate** — a single S3/R2 adapter (the real SigV4 client
   already in `gateway/assets`) and one retention/GC worker pattern, shared by every blob-bearing
   subsystem. (Today: 3 separate backends, 2 retention mechanisms — one real, one recorded-not-enforced.)
4. **One _media_ pipeline for true binary files** — upload-intent → AV scan → variants → CDN, backed
   by `asset_records`. Chat attachments and creative media flow through it (today they bypass it).
5. **`service_artifacts` stays its own primitive** — ref-addressable JSON/text run I/O, inline-in-
   Postgres, linked to `service_runs`. It adopts the shared storage adapter and a real retention
   worker, but is **not** folded into `asset_records` or the media pipeline. (See §3 — this is the
   one place "unify everything" would be wrong.)
6. **Money rows are complete and checked**; financial/audit events are append-only.
7. **Bounded growth** — retention enforced and hot tables partitioned across the unbounded set.
8. **Type-safe, single-sourced contracts** — no duplicated contract trees, generated client for the
   asset/upload API instead of hand-rolled `fetch`.

---

## 3. The unification thesis — two levels, deliberately different scope

The storage map invites "merge everything into the asset store." That is **half right**. Split it:

- **Infrastructure level — unify broadly (safe, high value).** One S3/R2 object-storage adapter and
  one retention/GC worker, shared by Assets, chat attachments, and (as a backend, not a pipeline)
  service-artifact spillover. Collapsing the *plumbing* removes 3 backends → 1 and 2 retention
  behaviours → 1, with low blast radius.
- **Pipeline/table level — unify narrowly (only true binary media).** Fold **chat attachments** and
  **creative inline `data:` URLs** into `asset_records` + the upload/variant/AV/CDN pipeline. These
  are binary media that genuinely should share AV scanning, variants, CDN delivery, and tenant RLS.

**Do not push `service_artifacts` into `asset_records`.** It's a different primitive: structured run
input/output resolved by `ref`, inline in Postgres, joined to `service_runs`. Running JSON payloads
through presigned-PUT + variants + AV + CDN is over-abstraction. It keeps its own table and flow and
only borrows the shared adapter + a real retention worker.

---

## 4. The pivotal decision: RLS posture

Everything that **creates or moves tables** (all of Program B, plus new tenancy work) depends on this,
because new tables should be *born* RLS-correct, not retrofitted. Resolve it in Phase 0.

| Option | What it means | Cost | When it's right |
|---|---|---|---|
| **A. Make RLS live (recommended)** | Fix predicates (recipient/participant/membership), cover the omitted PII tables incl. `users`, `FORCE` RLS, run the app as a **non-owner** role, wire per-request `set_config('wa_aas.*')`, test fail-closed | Real: a role switch + request-path change + a fail-closed test suite | The isolation guarantee must hold at the DB. 1,112 policies are already written — finishing them with corrected predicates is the smaller remaining step, and it closes the genuine PII/tenant gap |
| **B. Declare RLS dormant** | Treat V121 as defense-in-depth only; rely on app-layer `organization_id` filtering as the real control; stop any claim of DB-enforced isolation | Low effort now; weaker guarantee; must audit that every query filters tenant | Isolation is acceptable at the app layer and the team won't invest in the runtime wiring |

**Recommendation: A.** The investment is mostly sunk (policies exist); the missing pieces are
predicate fixes + enforcement wiring, and they close a real gap. But it is a legitimate architectural
call with runtime cost — **owner decides.** This is the one decision that reshapes the roadmap.

> Note: this decision gates table-creating/moving work, **not** the pure integrity work (FK/index
> batch, money checks, idempotency uniques) — those proceed regardless. Don't serialize them behind it.

> Current checkout note (2026-06-12): the tree has moved beyond the original static finding. Dormant
> GUC propagation exists (`TenantContext`, `TenantAwareDataSource`, resolver publishing), V130 exempts
> pre-tenant bootstrap tables, forward RLS coverage migrations exist after V121, and
> `RlsTenantIsolationTest.kt` exists as the intended Testcontainers gate. RLS still is not considered
> live until that harness is run in a Docker/Testcontainers-capable environment, the restricted role is
> provisioned, staging performance is measured with `wa-aas.security.tenant-context.enabled=true`, and
> `DB_USER` is deliberately cut over to the non-owner role.

---

## 5. Workstreams

| WS | Theme | Depends on | Program |
|---|---|---|---|
| **W1** | Integrity: unindexed FKs, missing FKs, idempotency uniques | none — start now | A |
| **W2** | Money: NOT NULL/≥0/currency on invoices & orders; append-only + no-cascade on financial/audit events | none — start now | A |
| **W3** | Tenant isolation: the RLS posture decision + execution | §4 decision | A |
| **W4** | Storage **infrastructure** unification: shared S3/R2 adapter + one retention/GC worker; **harden the Assets substrate** | none to start; precedes W5 | A/B |
| **W5** | Storage **pipeline** consolidation: chat + creative binary media → `asset_records` media pipeline | W4 substrate hardened **and** §4 decision | B |
| **W6** | Scale: partition + enforce retention on the unbounded-growth set; soft-delete | W4 retention pattern | A |
| **W7** | Hygiene: fix pack generator (one path + CI drift gate); dedupe contract trees + generate client; converge status modeling; trigger-maintain `updated_at`; register asset env keys | do generator fix first | A/B |

**W4 substrate hardening is a hard prerequisite for W5.** You cannot move 25 MB chat files onto a
store that buffers whole objects in memory (`readBytes()`) with a stub AV scanner without regressing
on safety and performance. Before any other store migrates onto Assets, the substrate must gain:
streaming (range) serve instead of `readBytes()`, a real AV engine **or** an explicit signed
risk-acceptance, physical object deletion / orphan GC (today deletes are soft only), and registration
of `ASSET_OBJECT_STORE_*` / `ASSET_PUBLIC_BASE_URL` in `env/registry.mjs`.

---

## 6. Phased roadmap (sequenced by dependency)

### Phase 0 — Foundations (small, high-leverage; unblock everything)
- [ ] **RLS posture decision** (§4) — proposed direction is live RLS via the staged restricted-role/GUC path; owner acceptance still required. Gates Program B and new tenancy work.
- [ ] **Fix the pack generator** to emit one canonical path + add a CI drift gate (checklist item 8).
      Do this *first* so the dozens of `V125+` migrations below don't compound the existing two-path drift.
- [ ] **Register asset env keys** (`ASSET_OBJECT_STORE_*`, `ASSET_PUBLIC_BASE_URL`) in `env/registry.mjs`.
- **Exit:** decision recorded; a fresh `db:schema:generate` produces a clean diff; asset env keys validated.

### Phase 1 — Correctness & security (mostly parallel; Program A)
These have few interdependencies — run them concurrently.
- [ ] **W1** index the unindexed FKs (fast, zero-risk — do literally first), then add the missing FKs.
- [ ] **W2** money integrity (expand-contract on the NOT NULL/CHECK adds) + audit append-only / stop cascade.
- [ ] **Idempotency uniques** at the 5 ingest points; **encrypt** TOTP + Google tokens.
- [ ] **W3** if posture = A: execute the coordinated RLS migration + app role/GUC change with fail-closed tests.
- **Exit:** orphan/spoofable tenant columns gone; money rows can't be null/negative/uncurrencied;
  audit trails survive deletes; (if A) a non-member reads zero rows in test.

### Phase 2 — Storage infrastructure unification (W4; Program B groundwork)
- [ ] Extract the S3/R2 adapter behind a shared interface; point service-artifact spillover at it
      (keep its own table/flow); retire the artifact local-dir-only backend.
- [ ] Build **one** retention/GC worker pattern; apply it to assets **and** service-artifacts
      (today artifact retention is recorded but never enforced).
- [ ] Harden the Assets substrate: streaming serve, real AV (or signed risk-accept), physical
      delete/GC, finalize public-prefix promotion.
- **Exit:** one object-storage adapter; retention enforced everywhere; Assets is safe for large files.

### Phase 3 — Pipeline consolidation + scale (W5/W6/W7 finish)
- [ ] **W5** migrate chat attachments → Assets media pipeline (expand-contract: dual-write → backfill
      objects + checksums → flip reads → decommission `chat_attachments/` + retire the forgeable
      pre-V77 token path). Then migrate creative inline `data:` URLs → Assets.
- [ ] **W6** partition the high-write tables (messages, notifications, event log) and enforce retention
      across the growth set; add soft-delete to top-level entities.
- [ ] **W7** dedupe the contract trees + generate a typed asset client; converge status modeling on
      enums/reference tables; trigger-maintain `updated_at`.
- **Exit:** one media pipeline; bounded growth; single-sourced contracts.

---

## 7. Migration mechanics (applies throughout)

- **All changes are new canonical `V125+` migrations** under
  `services/chat/chat-gateway/.../db/migration/` (or `…/db/app-shell/migration/`); never hand-edit the
  generated `apps/*/**.sql` packs — they regenerate.
- **Expand-contract for anything unsafe in one step.** The system is running, so `NOT NULL` on
  amount/currency, `FORCE ROW LEVEL SECURITY`, and the app-role switch to a non-owner role cannot be
  flipped atomically. Pattern: **add (nullable/permissive) → backfill → validate → enforce** across
  two or more deploys.
- **Storage data migration (W5) is dual-write + backfill, not a flag flip.** Per source store:
  dual-write new uploads to both old + Assets → backfill-copy existing objects and verify checksums →
  flip reads to Assets → monitor → decommission the old store. Keep the old path readable until backfill is verified.
- **Verify after each step** with the smallest relevant checks (`check:repo-structure`, scoped
  `lint`/`check-types`, `security:secrets`), widening when contracts/routing change.

---

## 8. Decision points (need an owner call)

1. **RLS posture** — live (recommended) vs dormant. §4. *Blocks Program B + new tenancy work.*
2. **Money system-of-record** — is this DB authoritative for any money flow (→ ledger), or a reporting
   mirror of external books (→ just snapshot immutability)? Decides the scope of the finance work.
3. **Canonical pack path** — `db/postgres-schema/` or `schema_*/postgres/`? Pick one for the generator fix.
4. **Storage consolidation as a separate initiative?** — Program B is app re-engineering; confirm
   whether it's funded alongside Program A or sequenced after.
5. **AV scanner** — wire a real engine, or formally risk-accept the no-op stub? Gates whether chat
   (untrusted user uploads) can safely move onto Assets in W5.

---

## 9. Sequencing at a glance

```
Phase 0   RLS decision ─┬─────────────────────────────► (gates table-creating work)
          generator fix ┘ env keys
                         │
Phase 1   W1 index/FK ───┼── W2 money ── idempotency ── secrets ── [W3 RLS exec if "live"]
          (parallel, no cross-deps)
                         │
Phase 2   W4 shared adapter ── retention/GC worker ── harden Assets substrate
                         │  (substrate ready)
Phase 3   W5 chat→Assets ── creative→Assets    W6 partition+retention+soft-delete    W7 contracts/status/updated_at
```

---

## 10. What success looks like

A single canonical database whose tenant isolation actually holds (or is honestly app-layer), where
every money row is complete, every audit trail survives, FKs and indexes are consistent, growth is
bounded — and a single object-storage substrate under one media pipeline for binary files, with
`service_artifacts` left as the lean JSON/text run-I/O primitive it should be. The 14 checklist items
are the bricks; this strategy is the order to lay them and the two walls (schema + storage) they build.
