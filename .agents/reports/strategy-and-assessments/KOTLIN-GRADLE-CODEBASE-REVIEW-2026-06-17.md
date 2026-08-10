# Kotlin & Gradle Codebase Review — 2026-06-17

Scope: the JVM backend of WA-AAS — ~205k LOC of Kotlin across 8 services, built by
two independent Gradle builds. This report has two halves:

1. **Build structure** (Gradle) — reviewed by hand, high-confidence.
2. **Kotlin code quality** — a 12-area multi-agent review (53 agents). Every
   `high`/`critical` finding was adversarially re-verified against the real code;
   **19 of 41 were rejected as false positives**, so only the 22 surviving,
   code-confirmed findings are listed here. Treat the verdict text as evidence.

Verification policy if any of these are fixed: the chat-gateway composite is the
~16 min backend build — run the full build before declaring a build/Gradle change
green; for Kotlin fixes run the owning module's tests + `bun run check-types`/`qa:fast`.

---

## Part 1 — Build structure (Gradle)

### Layout
Two **independent** Gradle builds (a version catalog / convention plugin is per-build,
so they can't be unified into one):

- **`chat-gateway` composite** — one build of 7 modules wired in
  `services/chat/chat-gateway/settings.gradle.kts`: root + `app-shell` + 5 domain
  services (`game`, `legal`, `product`, `tech`, `customer-success`). Micronaut +
  Kotlin 2.2.20. This is the backend that takes ~16 min cold.
- **`model-management`** — separate build, different stack (Ktor, Kotlin 2.3.21),
  and it **already has** a `gradle/libs.versions.toml` + wrapper. Use it as the model.

### Findings — structural & certain

**B1 (high leverage) — Massive build-file duplication → extract a convention plugin.**
`app-shell` + the 5 service `build.gradle.kts` files are near-identical: same
`java{}`/`kotlin{}` toolchain blocks, same `micronaut{}` block, same dependency set
(kotlin-reflect, serde, hikari, kafka, temporal, postgres, flyway, argon2…), and the
same fragile **KSP output-dir `mkdirs` hack** (reads `package` lines from every source
file to pre-create dirs). Move it into a `build-logic`/`buildSrc` convention plugin
(`wa.micronaut-domain-library`) so each module shrinks to *plugins + its own deps +
its `processedPackages` list*. The KSP hack should be **centralized, not removed** — it
is a load-bearing workaround.

**B2 — No version catalog in the chat-gateway build.** Versions are inline and repeated
across files (`kotlin-reflect:2.2.20`, `temporal:1.28.1`, `kafka:3.9.0`, `argon2:2.12`,
`exoquery:2.0.4.PL`, plugin versions in the root). One `libs.versions.toml` (exactly
what `model-management` already does) removes drift. Pairs with B1.

**B3 — No Kotlin linter/formatter at all.** No `detekt`, `ktlint`, or `.editorconfig`
anywhere. The TS side has biome + eslint; Kotlin has nothing enforcing style or catching
smells. Adding **detekt** (wired into the convention plugin, with a baseline so existing
code doesn't block CI) is the highest-value Kotlin-side change and gives a repeatable gate.
Several confirmed findings below (e.g. `!!`/`println`/god-file thresholds) are exactly
what detekt would catch automatically.

### Findings — confirm intent (likely fine; just centralize + document)

**B4 — JDK 25 toolchain / `jvmTarget` 21.** Repeated in all 7 files
(`languageVersion = 25`, `jvmTarget = JVM_21`, `dockerfileNative jdkVersion = 25`).
This is a legitimate "compile on 25, emit 21-compatible bytecode" pattern and is
internally consistent. Assuming intentional, the only issue is the copy-paste — fold
into the convention plugin with a one-line comment.

**B5 — Kotlin 2.2.20 (chat-gateway) vs 2.3.21 (model-management).** Two independent
builds, so not a defect — worth aligning eventually so contributors don't context-switch.

### Non-issues checked and cleared
- `.gradle-local/caches` is **correctly gitignored** (`git ls-files` → 0). Not committed.
- `micronautVersion=4.9.4` (the Micronaut **platform/BOM**, read by the plugin) vs the
  `io.micronaut.application` **plugin** `4.6.2` is **not** a mismatch — different artifacts.

---

## Part 2 — Kotlin code review (22 confirmed findings)

Severity reflects the **verifier's corrected** severity. "v:" = verifier note.

### CRITICAL / HIGH — correctness, security, concurrency (act on these)

**K1 — OTP attempt counter is not atomic → 6-digit code brute-forceable** · security/concurrency
`services/chat/chat-gateway/.../documents/CrmDocumentsService.kt:380-418`
Read-modify-write on `failedAttemptCount` from an in-memory snapshot, written back via a
blind `UPDATE` of the whole `data_json`. Concurrent verify calls all read the same count,
so the 5-attempt lockout is bypassable. Signing sessions are per-recipient/per-document
(stable targets) → only 1M possibilities. **Fix:** atomic SQL increment or
`SELECT … FOR UPDATE` around the counter.

**K2 — Login throttle bucket increment has a read-modify-write race → lockout bypass** · concurrency
`services/App-Shell/app-shell/.../auth/login/LoginAttemptThrottleService.kt:84-107`
`findByBucket` → compute in app code → `upsertBucket`. The upsert is atomic but the
*decision* is computed off a stale read; N concurrent failures all read 0, write 1, so a
`max=5` lockout never trips. No `@Transactional`, no DB-level atomic counter.
**Fix:** Postgres `attempt_count = attempt_count + 1` with `ON CONFLICT`, decide after increment.

**K3 — Game queries leak across workspaces when `workspaceId` is null** · security (tenant isolation)
`services/game/game-service/.../game/GamePersistenceStore.kt:163-169, 194-200, 346-352`
JDBC stores use `(?::uuid IS NULL OR workspace_id = ?)` and bind **both** params NULL when
`workspaceId` is null → predicate is always TRUE → returns rows from *all* workspaces in the
org. The in-memory fake uses exact `==`, so **tests pass while production leaks**.
**Fix:** require `workspace_id IS NULL` when the scope is null; make JDBC match the fake.
(Related: **K4** — `InMemoryGameLeaderboardStore.top` at `:268-273` ignores org/workspace
filters entirely, widening the same test-fidelity gap.)

**K5 — Documents can be re-sent from terminal states** · bug
`services/chat/chat-gateway/.../documents/CrmDocumentsWriteRepository.kt:229-251`
`UPDATE … SET status='sent'` has no `AND status …` guard, so a `signed`/`completed`/`declined`
document can be reopened to `sent`, invalidating active signing sessions and minting fresh
tokens. Service layer doesn't validate either. **Fix:** add `AND status = 'draft'` (or define
the allowed source states explicitly).

**K6 — Tool runs stick in RUNNING forever on most exceptions** · error-handling
`services/chat/chat-gateway/.../tools/ChatToolRunService.kt:184-218`
The try/catch around `packageRunner.execute` only catches `IllegalStateException`; any other
throwable skips the FAILED-marking handler, leaving the run RUNNING with no "run_failed" event.
Only DB surgery recovers it. **Fix:** catch `Throwable`, log, then mark FAILED.

**K7 — Codegen precedence bug silently drops join collections** · bug (multiplies across all generated repos)
`services/App-Shell/model-management/generator/.../BackendCrudGenerator.kt:492-496`
`A + if (cond) ",\n" else "" + joinPart` parses as `A + (if (cond) ",\n" else ("" + joinPart))`,
so when an aggregate has **both** child and join collections, `joinPart` is dropped and joins
never hydrate. Silent because Kotlin allows trailing commas. **Fix:** parenthesize the `if`.

**K8 — Join-only aggregates never hydrate joins on read** · bug
`…/BackendCrudGenerator.kt:497-512`
`hydrateModel` is generated when `child || join` is non-empty, but the read path calls it only
when `child` is non-empty. Join-only aggregates → unused function + joins return empty lists to
clients after being stored. **Fix:** align the read-path condition to `child || join`.

**K9 — Generated parent/child writes aren't transactionally atomic** · concurrency/data-integrity
`…/BackendCrudGenerator.kt:596-616, 1155-1166`
Parent insert runs on one connection; each `sync<Child>()`/`sync<Join>()` opens its **own**
connection with no enclosing transaction. A child failure after the parent commits leaves the
aggregate half-written. **Fix:** thread one `Connection`/transaction through parent + children.

**K10 — `SCHEDULE` workflow command runs immediately (no delay)** · bug
`services/App-Shell/app-shell/.../events/PlatformEventWorkflowCommandHandler.kt:36-42`
Handler maps `schedule`→`start` (fine — delay is enforced at the outbox via `available_at <= now()`).
**But** the router/bridge never populates `available_at` for SCHEDULE, so `availableAt` defaults to
`now()` and scheduled commands are claimable instantly. v: real bug, located in the
router/bridge metadata propagation, not the handler. **Fix:** set the delay metadata upstream.

**K11 — `FinanceService` sandbox state has unsynchronized list mutation** · concurrency
`services/App-Shell/app-shell/.../finance/FinanceService.kt:59-65, 2556-2562`
`ConcurrentHashMap<String, MutableList<…>>` guards the map, not the lists; `replaceCardInScope`
does `cards[index] = card` with no lock in a shared `@Singleton`. Write-write races lose updates.
v: mainly the sandbox/demo fallback (integrated repos early-return), still real. **Fix:**
`synchronized(cards)` or `CopyOnWriteArrayList`.

**K12 — `countRows` reads ResultSet without checking `next()`** · error-handling
`services/chat/chat-gateway/.../creative/CreativeRepository.kt:915`
`resultSet.next()` return value ignored before `getLong(...)`; on zero rows (disconnect/error)
this throws `SQLException` on an unpositioned cursor. **Fix:** `if (!rs.next()) return 0L`.

### MEDIUM — confirmed, lower blast radius

**K13 — SQL built with interpolated table name** · security (latent)
`services/chat/chat-gateway/.../projects/ProjectsNativeRepository.kt:142-148`
`DELETE FROM $tableName WHERE …` interpolates the table name (the predicate is parameterized).
v: method is private and only called with 9 hardcoded names → current attack surface zero, but
a refactor that exposes it makes it injectable. **Fix:** allow-list the table names.

**K14 — Login endpoint leaks user existence via timing** · security
`services/App-Shell/app-shell/.../auth/login/AuthController.kt:92, 99-110, 135-146`
Missing-user path returns in ~µs; existing-user wrong-password path runs argon2 (tens of ms).
Identical messages, but the timing channel enables account enumeration. **Fix:** run a dummy
argon2 verify for missing users (or a fixed response-time floor).

**K15 — Webhook `markDelivered` lacks the transaction + lifecycle-event pattern its siblings use** · error-handling
`services/chat/chat-gateway/.../crm/webhooks/CrmWebhookRuntime.kt:630-651` (vs `markFailed`/`markDeadLettered` 653-743)
v: downgraded — Postgres autocommit prevents partial writes and stale `processing` rows are
reclaimed via `staleProcessingSeconds`. Real issue is the **audit/observability gap** +
inconsistent patterns across the three methods. **Fix:** record a lifecycle event in
`markDelivered` and align its transaction handling.

### God files (confirmed; the structural debt cluster)

All verified as real >1000 LOC multi-responsibility files; medium severity (maintainability,
no correctness bug). Best tackled incrementally **behind a detekt size threshold (B3)**:

| File | LOC | Suggested split |
|---|---|---|
| `app-shell/finance/FinanceService.kt` | 4574 | Card / Tax / Snapshot / Expense services; move sandbox maps to a repo (**K11**) |
| `chat-gateway/integrations/airtable/frontend/PostgresCrmFrontendRepository.kt` | 3402 | per-entity repos + shared `QueryBuilder` + `PostgresSchemaCache` + suppression repo |
| `chat-gateway/chat/ChatRepository.kt` | 2132 | Room / Session / Message / Comment / ConversationState / Access repos |
| `chat-gateway/chat/ChatService.kt` | 1884 | Core / IntegrationCredential / StatusCatalog services + notification orchestrator |
| `chat-gateway/creative/CreativeFrontendRepository.kt` | 1537 | Scope / Aggregate / per-entity readers + `CreativeFormatters` |
| `chat-gateway/crm/webhooks/CrmWebhookRuntime.kt` | 1534 | (see K15) split dispatch / status / lifecycle |
| `chat-gateway/creative/CreativeRepository.kt` | 1376 | Import repo + `CreativeAirtableMapper` + Overview repo |
| `chat-gateway/creative/CreativeWriteRepository.kt` | 1321 | per-entity writers + `CreativeAuditLogger` + SQL helpers (keep the good `writeMutation`) |
| `chat-gateway/integrations/enrichment/CrmContactEnrichmentService.kt` | 985 | one strategy class per provider + a registry |
| `model-management/generator/.../BackendCrudGenerator.kt` | 1305 | (fix K7/K8/K9 first; it generates everything) |

---

## Recommended order

1. **Fix the confirmed security/correctness bugs** K1–K12 (smallest, highest value).
   K7–K9 first inside the generator, since they multiply across every generated repo.
2. **B3 — add detekt + baseline**, wire into `qa`. Cheap, lasting gate; auto-catches god
   files and `!!`/`println` going forward.
3. **B1 + B2 — convention plugin + `libs.versions.toml`** for the chat-gateway composite.
   Heavy (full ~16 min build to verify) but collapses ~6 files of duplication.
4. **God-file decomposition**, incrementally, behind the detekt threshold.

## Method note
12 area finders (agent type `Explore`) read the largest/central files per area and reported
line-anchored findings; each `high`/`critical` finding was re-verified by an independent
skeptic agent that read the cited code. 41 high/critical candidates → **22 confirmed, 19
rejected**. Medium/low findings (45) were not individually re-verified and are not all listed;
detekt (B3) is the durable way to surface that long tail.
