---
status: active
source-report: .agents/reports/strategy-and-assessments/P1_PLAN.md
source-basename: P1_PLAN.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/P1_PLAN_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# P1_PLAN — execution checklist

Source report: `P1_PLAN.md` (`.agents/reports/strategy-and-assessments/P1_PLAN.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** P1 Plan — Redis pooling, gateway controllers, mock→live app set — sections: TL;DR — the premises shifted, so the three items become two tracks; Track A — Redis connection pooling (item 5); Track B — mock/seeded → live ("first production app set"); Recommended sequencing; Open decisions for the user; Drift to fix opportunistically.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/P1_PLAN.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Track A — Redis connection pooling (item 5)

- [ ] Assess & close: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/redis/RedisCommandClient.kt` — hand-rolled RESP over `java.net.Socket`, **one socket opened per command** (`execute()` → `createSocket().use{}`), re-running AUTH + SELECT each time. The no-pool design is deliberate (KDoc lines 41–50): stateless so a command failing mid-read can't leak unread bytes into the next caller.
- [ ] Assess & close: **Two consumers, both reconstruct the client per access** via a property getter (no reuse even at the object level today):
- [ ] Assess & close: `http/ratelimit/RateLimitStore.kt` (`RedisRateLimitStore`) — one Lua `eval` per `increment()`, **on the hot HTTP request path**. Most latency-sensitive.
- [ ] Assess & close: `memory/MemoryHotStore.kt` — up to **5 commands per event** (`get`/`lpush`/`ltrim`/`expire`/`setex`/`lrange`) = 5 socket opens. Biggest connection-count amplifier.
- [ ] Assess & close: Blocking synchronous IO, **Micronaut** DI, no coroutines. HikariCP (`micronaut-jdbc-hikari`) is the only pooling precedent. **No Lettuce/Jedis/commons-pool dependency.**
- [ ] Assess & close: **No tests** cover `RedisCommandClient`, `RedisRateLimitStore`, or `MemoryHotStore`.
- [ ] Assess & close: **(a) Hand-rolled pool** around the existing socket client — zero new deps, matches the codebase's minimalism (recommended default).
- [ ] Assess & close: **(b) Adopt Lettuce/Jedis** — new dependency; replaces the bespoke RESP code, but a larger swap and re-validation of the AUTH/SELECT/TLS/Lua-eval behavior.

### Phase 3 — Track B — mock/seeded → live ("first production app set")

- [ ] Assess & close: **live**: production queries **fail closed** on non-Postgres sources; seed requires explicit opt-in.
- [ ] Assess & close: **seeded**: real backend reads, but seed remains a silent continuity fallback.
- [ ] Assess & close: **mock**: frontend still renders parts of the workspace from local fixtures.
- [ ] Assess & close: Add `V###__create_legal_runtime_tables.sql` for the 7 tables — template off `V100__add_customer_success_lifecycle_tables.sql` (7-table CS migration) and `V113__create_product_runtime_tables.sql`.
- [ ] Assess & close: Harden `LegalReadRepository` to degrade like `TechReadRepository.kt:51-60` (catch `SQLException` → degraded overview) instead of throwing.
- [ ] Assess & close: Add a seed (optional) and fix the status-drift self-report.
- [ ] Assess & close: **success, product — S each.** Frontends already call the gateway live and fail closed; backends + tables exist (V100, V113). Remaining: confirm no seeded continuity path, satisfy the readiness gate, flip status, add to approved-visible. *Closest to done.*
- [ ] Assess & close: **finance — S/M.** Native 612-line controller; remove seed-as-continuity fallback, make reads fail closed, flip status. (`apps/finance-app/FINANCE_DATA_READINESS_CHECKLIST.md`.)

### Phase 4 — Recommended sequencing

- [ ] Assess & close: **Start in parallel now (no blockers):** Track A, and B1 (legal migration).
- [ ] Assess & close: **Unblock first:** B0 (H1) — it's a decision, cheap to make, gates all B2 visibility flips.
- [ ] Assess & close: **Quick wins after B0:** success + product (frontends already live — mostly gate + status flip).
- [ ] Assess & close: **Defer:** crm (ownership decision) and creative (greenfield backend).

### Phase 5 — Open decisions for the user

- [ ] Assess & close: **DECISION-A1:** Redis pool — hand-rolled (recommended, zero deps) vs Lettuce/Jedis.
- [ ] Assess & close: **DECISION-B0 (H1):** which surfaces are in the first visible production set.
- [ ] Assess & close: **DECISION-B2-crm:** Airtable vs native Postgres ownership for CRM.

### Phase 6 — Drift to fix opportunistically

- [ ] Assess & close: `.agents/reports/frontend-and-design/APP_SHELL_CLEANUP_STRATEGY.md:92-95` (ST5) claims the gateway "has no controller" for legal/CS/product and points at `services/chat/chat-gateway` — both false; controllers live in `services/App-Shell/app-shell`. Update ST5.
- [ ] Assess & close: `LegalService` self-reports `postgres-backed`/`implemented` while its tables don't exist (fixed by B1).
- [ ] Assess & close: `subapps.json` exists as two real copies (libraries + apps) rather than a symlink.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/P1_PLAN.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
