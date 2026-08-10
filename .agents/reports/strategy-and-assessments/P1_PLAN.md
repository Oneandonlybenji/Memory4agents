# P1 Plan — Redis pooling, gateway controllers, mock→live app set

_Generated 2026-06-08. Planning only — no code changes. Grounded in direct reads of the code, not the P1 prose._

## TL;DR — the premises shifted, so the three items become **two tracks**

| Original P1 item | Status after investigation |
|---|---|
| **#5** Redis has no connection pooling | **Confirmed.** Genuinely greenfield, self-contained. → **Track A** |
| **#6** "Missing controllers for legal / customer-success / product — no backend" | **Mostly wrong.** Controllers, services, and repos exist for all three. The one real backend gap is **legal's missing DB migration**. → folds into **Track B** as the backend lane |
| **#7** Decide which mock/seeded surfaces enter the first production set | **Confirmed, and bigger than stated** — finance & success are *also* seeded; only chat + projects are live. This is the open product decision (H1) + a per-surface "clear the readiness gate" effort. → **Track B** |

#6 and #7 are the **same problem** (move a surface from mock/seeded to live), seen from the backend vs. frontend side. Sizing them separately double-counts.

---

## Track A — Redis connection pooling (item #5)

**Independent. Can start immediately and run in parallel with everything else.**

### What's there today
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/redis/RedisCommandClient.kt` — hand-rolled RESP over `java.net.Socket`, **one socket opened per command** (`execute()` → `createSocket().use{}`), re-running AUTH + SELECT each time. The no-pool design is deliberate (KDoc lines 41–50): stateless so a command failing mid-read can't leak unread bytes into the next caller.
- **Two consumers, both reconstruct the client per access** via a property getter (no reuse even at the object level today):
  - `http/ratelimit/RateLimitStore.kt` (`RedisRateLimitStore`) — one Lua `eval` per `increment()`, **on the hot HTTP request path**. Most latency-sensitive.
  - `memory/MemoryHotStore.kt` — up to **5 commands per event** (`get`/`lpush`/`ltrim`/`expire`/`setex`/`lrange`) = 5 socket opens. Biggest connection-count amplifier.
- Blocking synchronous IO, **Micronaut** DI, no coroutines. HikariCP (`micronaut-jdbc-hikari`) is the only pooling precedent. **No Lettuce/Jedis/commons-pool dependency.**
- **No tests** cover `RedisCommandClient`, `RedisRateLimitStore`, or `MemoryHotStore`.

### Decision to make (DECISION-A1)
- **(a) Hand-rolled pool** around the existing socket client — zero new deps, matches the codebase's minimalism (recommended default).
- **(b) Adopt Lettuce/Jedis** — new dependency; replaces the bespoke RESP code, but a larger swap and re-validation of the AUTH/SELECT/TLS/Lua-eval behavior.

### Critical safety invariant (do not get this wrong)
A pooled connection that **errors mid-read must be evicted and closed, not returned to the pool** — otherwise the "no leaked unread bytes" guarantee that justified the original no-pool design breaks. This is the one thing a naive pool gets wrong.

### Work
1. Introduce a thread-safe pool (bounded, with acquire timeout); hold the client/pool as a singleton bean instead of the per-access getter.
2. Borrow→use→return semantics with mid-read-error eviction; preserve AUTH/SELECT-once-per-connection (now amortized across the connection's life, not per command).
3. Wire both consumers to the shared pool.
4. **Add the first tests for this client** (socket-level fake or embedded Redis) — covers correctness + the eviction-on-error path.

**Effort: M** (~1 new pool class + 2 call-site changes + a test harness that doesn't exist yet). Risk concentrated in the eviction-on-error path and concurrency correctness.

---

## Track B — mock/seeded → live ("first production app set")

Folds in items #6 and #7. Has three sub-pieces: a **product decision (B0)**, a **backend gap (B1)**, and **per-surface readiness (B2)**.

### Ground truth: maturity + the enforced gate
Canonical manifest `libraries/platform/app-shell/src/manifest/subapps.json` (⚠️ a byte-identical non-symlinked copy lives at `apps/app-shell-next/platform/app-shell/...` — drift risk).

| Surface | status | backendOwner | Gateway controller | Frontend data path |
|---|---|---|---|---|
| chat | **live** | native | gateway core | live |
| projects | **live** | native | serviceruns/artifacts | live, fail-closed |
| front-end | **live** | mixed | frontend/* | live |
| finance | seeded | native | `FinanceController` (612 L) | seed still a continuity fallback |
| success | seeded | mixed | `CustomerSuccessController` | **already calls backend live**, fails closed to empty |
| product | mock | none | `ProductController` (+read/write repos) | **already calls backend live** (incl. write POST), fails closed to empty |
| legal | mock | mixed | `LegalController` | partial; some tabs mock, docs CRM-owned |
| crm | mock | airtable | `CrmReviewQueue`/`CrmForms` | large mock surface; Airtable-owned |
| creative | mock | mixed | **none** | local mock (`creative-runtime`/`sales-fixtures`) |
| tech, sandbox | experimental | none/internal | yes | internal only |

**The gate is the mechanism, not a flag.** `scripts/quality/check-app-shell-data-readiness.mjs:8-23` hard-codes `APPROVED_VISIBLE_APP_IDS = ["chat","projects"]` and forbids any `mock`/`seeded`/`experimental` status from being visible. "Going live" = **clear the surface's readiness conditions → flip its maturity status → add it to the approved-visible list**, or CI fails.

What technically separates live from seeded/mock (the real discriminator — *not* controller existence; finance has a 612-line controller and is still seeded):
- **live**: production queries **fail closed** on non-Postgres sources; seed requires explicit opt-in.
- **seeded**: real backend reads, but seed remains a silent continuity fallback.
- **mock**: frontend still renders parts of the workspace from local fixtures.

### B0 — Product decision (H1) — *blocks visibility flips, not the work*
Open blocker H1 (`.agents/apps/Shellscrolls/checklists/APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md:44`): decide the first-user app set and remove/hide non-v0.1 apps from nav, registry cards, rewrites, launchpad recs, deploy expectations. **This is a product call, not engineering.** Everything in B2 that flips a status depends on it. **Recommend resolving B0 first** so B2 targets the right surfaces.

### B1 — The one real backend gap: legal migration (the actionable core of #6)
`legal/LegalReadRepository.kt` queries 7 tables — `legal_contract_records, legal_contract_reviews, legal_clause_library, legal_obligations, legal_compliance_controls, legal_ip_assets, legal_litigation_matters` — that **no migration creates** (they exist only in `LegalServiceTest`). The repo has **zero `SQLException` handling**, so against the missing tables the endpoint **500s**, while `LegalService.kt:21,57` self-reports `dataMode = "postgres-backed"` / `status = "implemented"` (status drift).

Work:
1. Add `V###__create_legal_runtime_tables.sql` for the 7 tables — template off `V100__add_customer_success_lifecycle_tables.sql` (7-table CS migration) and `V113__create_product_runtime_tables.sql`.
2. Harden `LegalReadRepository` to degrade like `TechReadRepository.kt:51-60` (catch `SQLException` → degraded overview) instead of throwing.
3. Add a seed (optional) and fix the status-drift self-report.

**Effort: M** (~1 migration file + ~50 LOC repo hardening + status fix). Independent of B0; can start now.

### B2 — Per-surface mock→live (after B0 picks the set)
Ordered by remaining gap (smallest first):

1. **success, product — S each.** Frontends already call the gateway live and fail closed; backends + tables exist (V100, V113). Remaining: confirm no seeded continuity path, satisfy the readiness gate, flip status, add to approved-visible. *Closest to done.*
2. **finance — S/M.** Native 612-line controller; remove seed-as-continuity fallback, make reads fail closed, flip status. (`apps/finance-app/FINANCE_DATA_READINESS_CHECKLIST.md`.)
3. **legal — M.** Depends on **B1**. After tables exist: port remaining mock tabs to backend; resolve CRM-owned document/signing ownership.
4. **crm — L.** Large mock surface area + Airtable-vs-native ownership decision.
5. **creative — XL.** **No gateway controller exists** — needs controller + service + repository built from scratch (use `create-api`/`create-table` recipes) plus full frontend migration. Sequence last.

---

## Recommended sequencing

```
Track A (Redis pool)      ─────────────────────────►  independent, start now
                          DECISION-A1 (hand-rolled vs lib) up front

Track B:
  B0 (H1 product decision) ──►  needed before any B2 status flip
  B1 (legal migration)     ─────────────────────────►  independent eng, start now
  B2 success/product (S) ──►  finance (S/M) ──►  legal (M, needs B1) ──►  crm (L) ──►  creative (XL)
```

- **Start in parallel now (no blockers):** Track A, and B1 (legal migration).
- **Unblock first:** B0 (H1) — it's a decision, cheap to make, gates all B2 visibility flips.
- **Quick wins after B0:** success + product (frontends already live — mostly gate + status flip).
- **Defer:** crm (ownership decision) and creative (greenfield backend).

## Open decisions for the user
- **DECISION-A1:** Redis pool — hand-rolled (recommended, zero deps) vs Lettuce/Jedis.
- **DECISION-B0 (H1):** which surfaces are in the first visible production set.
- **DECISION-B2-crm:** Airtable vs native Postgres ownership for CRM.

## Drift to fix opportunistically
- `.agents/reports/frontend-and-design/APP_SHELL_CLEANUP_STRATEGY.md:92-95` (ST5) claims the gateway "has no controller" for legal/CS/product and points at `services/chat/chat-gateway` — both false; controllers live in `services/App-Shell/app-shell`. Update ST5.
- `LegalService` self-reports `postgres-backed`/`implemented` while its tables don't exist (fixed by B1).
- `subapps.json` exists as two real copies (libraries + apps) rather than a symlink.
