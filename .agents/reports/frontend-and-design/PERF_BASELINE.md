# PERF_BASELINE.md — Phase 1 measurement (the gate)

This file is the **gate** for the performance plan
(`~/.claude/plans/can-you-make-a-tingly-ullman.md`). A candidate advances to
Phase 2 (in-language optimization) or Phase 3 (Rust/WASM pilot) **only if the
numbers below prove it is actually hot on a real execution path.** No
optimization merges without a before/after number measured by the same harness.

- Harness: `scripts/perf/benchmark-hotspots.cjs` (zero-dependency; runs under
  `node` and `bun`). Re-run: `node scripts/perf/benchmark-hotspots.cjs` or
  `bun scripts/perf/benchmark-hotspots.cjs [--json] [name-filter]`.
- Method: each candidate's real hot function is driven with its real example
  fixture, scaled up to expose algorithmic complexity; warmup then timed for
  ~400 ms/scale.
- Machine: WSL2 Linux 6.6, single-threaded. Treat numbers as *relative*, not
  absolute SLAs — re-measure on the target host before drawing hard conclusions.

## Runtime — TS/JS batch pipelines (measured)

`node v22.22.2`:

| candidate | scale | ms/op | ops/sec | complexity read |
| --- | ---: | ---: | ---: | --- |
| `spreadsheet:formula-parser` | 1 formula | 0.011 | 87,352 | — |
| | 100 | 0.428 | 2,337 | linear |
| | 10,000 | 40.86 | 24 | **linear**, ~0.004 ms/formula |
| `crm:enrichRequest` | 1× fixture | 0.515 | 1,943 | — |
| | 50× | 13.59 | 74 | linear |
| | 500× | 139.8 | 7 | **linear**, ~0.28 ms/record |
| `chat:buildMatrix` | 1× | 0.075 | 13,385 | — |
| | 100 segments | 5.17 | 194 | linear |
| | 2,000 segments | 115.9 | 9 | **linear** in segments |
| `creative:reconcileCreativeMediaAssets` | N=10 | 0.188 | 5,307 | corrected fixture (see note) |
| | N=50 | 1.01 | 992 | superlinear |
| | N=200 | 7.53 | 133 | **O(N²)** all-pairs token match |

> **Fixture correction:** the first pass used a degenerate fixture (asset
> `type: "image"`, which never matches any requirement type), so every
> comparison early-exited *before* the token-matching work — it measured an
> empty loop (~4.6 ms at N=200 was meaningless). The corrected fixture uses
> matching types (`copy/graphics/video/sound`) and realistic text length, so the
> token-matching path is actually exercised. Numbers above are the **optimized**
> code (post Phase 2); they include a per-call deep-clone of the input.

`bun 1.3.14` (production runtime) tracks node within noise; `bun` was ~1.2–1.5×
slower on `buildMatrix`/`reconcile` at large N. Full table:
`bun scripts/perf/benchmark-hotspots.cjs`.

## Phase 0 results — DB foreign-key indexes (applied)

The single highest-ROI win in the repo (SQL, flagged aside). Two forward Flyway
migrations add `IF NOT EXISTS` indexes on confirmed-unindexed FK columns
(verified against the source DDL — Postgres does not auto-index FK columns):

- **app-shell** `V121__add_finance_card_fk_indexes.sql` —
  `finance_card_authorizations(card_id)`, `finance_card_transactions(card_id)`,
  `finance_card_transactions(authorization_id)`.
- **chat-gateway** `V125__add_crm_creative_fk_indexes.sql` —
  `crm_form_submissions(form_id, contact_id, company_id)` and `snapshot_id` on
  all 8 `creative_reporting_*` child tables.

Only `src/main/resources` was edited (never the `build/` artifact copies). Index
DDL doesn't change table structure, so no generated model/contract regeneration
is needed. **Verification pending a live DB:** apply the migrations and confirm
`EXPLAIN` switches the FK-join/lookup queries from Seq Scan to Index Scan. Source:
`DATABASE_STRUCTURE_REPORT.md` S3.

## Phase 2 results (applied)

### `creative:reconcileCreativeMediaAssets` — DONE ✅

`services/creative/media-management/src/media-management.js`. The token sets for
each creative and each asset were recomputed **inside the all-pairs comparison
loop** — every creative re-tokenized once per asset, every asset once per
creative. Fix: memoize tokenization by object identity (module-scope
`WeakMap`s), so each object is tokenized exactly once per run; plus iterate the
smaller set in `hasSharedToken`. No change to matching semantics.

Head-to-head, original (HEAD) vs optimized, **fresh input per call**:

| text | N | OLD | NEW | speedup |
| --- | ---: | ---: | ---: | ---: |
| tiny | 200 | 134.9 ms | 7.2 ms | **18.7×** |
| tiny | 800 | 2227 ms | 78.6 ms | **28.3×** |
| realistic | 200 | 300.0 ms | 6.0 ms | **49.6×** |
| realistic | 800 | 4268 ms | 62.2 ms | **68.6×** |

Correctness: byte-identical output (SHA-256 of the full result matched across
N=20/60/120 with a mix of `collected`/`placeholder-created`); the service's
`scripts/smoke-test.js` still passes. The underlying loop is still O(N²) — an
inverted token→assets index would make it near-linear, but that is a larger
refactor with real behavior-equivalence risk and is **not justified** until
production shows N (creatives × assets per call) is large. The memoization is a
free, behavior-preserving win that lands now.

### `crm:enrichRequest` — DONE ✅ (constant-factor, profile-led)

`--prof` showed **`compactObject` (utils.js) as the dominant self-time (~47% of
parent ticks)**, called for nearly every enriched sub-object, and the workload is
allocation/GC-bound (~16% GC). Two behavior-preserving fixes:

1. `compactObject` rewritten from `Object.entries().filter() ->
   Object.fromEntries()` (three allocations/call) to a single `Object.keys`
   loop. Same own-enumerable keys + order ⇒ byte-identical.
2. `crmContext` (pipeline.js): hoisted the `refFields` `Set` to module scope
   (was rebuilt every call) and removed a double `normalizeRefs()` evaluation.

Result at 300× fixture (frozen clock): **85.9 ms → 65.6 ms (~1.31×, −24%)**.
Output byte-identical (SHA-256 matched old vs new with the clock frozen).
Service `scripts/smoke-test.js` passes.

> **Correctness finding (separate from perf):** `enrichRequest` output is
> **non-deterministic** — it embeds `new Date()` (deal forecast/risk defaults),
> so two runs on identical input differ. This defeats output caching/snapshot
> tests and made the first differential check misleading until the clock was
> frozen. Worth a follow-up: thread an injectable `now`/`asOf` through the deal
> functions so output is reproducible. Not fixed here (behavior change, needs
> owner sign-off).

## Gate verdicts

| candidate | verdict | rationale | next phase |
| --- | --- | --- | --- |
| `creative:reconcileCreativeMediaAssets` | **DONE ✅** | Memoized per-object tokenization → 18–68× faster, byte-identical output. See Phase 2 results above. | complete |
| `crm:enrichRequest` | **DONE ✅** | Profile found `compactObject` hot; rewrote it + `crmContext` → ~1.31× (−24%), byte-identical. See Phase 2 results above. | complete |
| `chat:buildMatrix` | **AMBER — hold** | Linear and modest. Only act if a real conversation exceeds ~thousands of segments. | hold for data |
| `spreadsheet:formula-parser` | **RED for Rust (for now)** | Already ~0.004 ms/formula and linear. WASM/FFI call overhead could *erase* gains for typical per-request formula counts. | **Phase 3 BLOCKED** until real-world formula volume per request is known. |

### Decision: Rust/WASM pilot is **not yet justified**

The plan's primary Rust candidate (the formula parser) is already fast and
linear. A Rust/WASM port only pays off if a single request parses formulas in
very high volume (≫10k) AND that path is hot in production. **Before Phase 3
proceeds, capture real formula-volume-per-request** (instrument
`spreadsheet_2_Logic` compile, or pull from production usage). If volume is low,
Phase 3 stays closed and the in-language Phase 2 wins stand — which is the
measure-first outcome the plan was designed to surface.

## Build / CI baseline (measured)

Toolchain present: bun 1.3.14, node 22, **JDK 25**, turbo (in `node_modules`),
gradlew for chat-gateway + model-management. Measured on the dev host (WSL2).

### Turbo (TS/JS) cache state

- `turbo run build --dry=json`: **87 packages, 87 build tasks, 100% cache MISS**
  (no local turbo cache populated; remote cache disabled locally). So a cold
  build does all 87 from scratch; warm-cache headroom is the whole 87.
- **BLOCKER found — lockfile drift breaks filtered/affected builds.** Any
  `turbo run build --filter=<pkg>` resolves **0 tasks** and warns
  *"Unable to calculate transitive closures: Workspace
  'apps/app-shell-next/content/projects' not found in lockfile."* Root cause:
  `@wa-aas/content-projects` physically lives at
  `apps/app-shell-next/content/projects` (tracked, real `src/`), but `bun.lock`
  records it at `libraries/content/projects` (empty), and **`libraries/*` is not
  in the root `package.json` `workspaces` globs at all**. This is leftover from an
  incomplete move. Effect: turbo can't compute the package graph, so the
  affected-only CI builds (BO-01) and `--filter` builds silently no-op.
  **Fix (needs owner):** re-run `bun install` to regenerate `bun.lock` against the
  real layout (and/or add the missing `libraries/*` workspace globs). Not done
  here — it mutates the frozen lockfile.

### Gradle (Kotlin) compile — chat-gateway (Gradle 9.1.0, JDK 25)

- `./gradlew :help` (cold daemon start + config): **10.8 s**.
- **Cold `compileKotlin`** (KSP + ~900 `.kt`, incl. `:app-shell` subproject):
  **614 s (10:14)**, peak RSS ~124 MB for the wrapper. Heavily dominated by a
  one-time **~2.7 GB dependency download** + cold KSP — not representative of a
  warm-deps cold compile.
- **Warm / incremental re-run: ❌ FAILS (not just a cache miss).** The second
  `compileKotlin` re-ran `:app-shell:kspKotlin` and errored after ~150 s:

  ```
  e: [ksp] java.nio.file.NoSuchFileException:
     .../app-shell/build/generated/ksp/main/classes/.../$ResendConfirmationRequest$Introspection.class
  > Cannot access output property 'kspConfig.classOutputDir' of task ':app-shell:kspKotlin'.
    Accessing unreadable inputs or outputs is not supported. Declare the task as
    untracked using Task.doNotTrackState().   (Gradle 9.1.0)
  ```

  **This is a real build-health blocker:** Gradle 9.1's strict input/output
  state-tracking can't fingerprint KSP's generated `classOutputDir` between runs,
  so **incremental Kotlin builds are broken — every local build is effectively a
  cold build.** That dwarfs any cache tuning.

  **Fix options (owner / backend):** (a) mark `kspKotlin` with
  `Task.doNotTrackState()` (per the error), (b) align KSP/Kotlin Gradle plugin
  versions with Gradle 9.1 (KSP2 / a version that declares its outputs cleanly),
  or (c) pin Gradle to a version known-good with this KSP. This is the concrete
  evidence the checklist's deferred Gradle-incremental decision (2026-05-26) was
  waiting for — reopen it.

## Kotlin runtime latency — NOT measured (needs a running stack)

Request-duration/JMH baselining requires the backend actually running against
postgres/redis/redpanda. That stack isn't up here, and the `backend` compose
service needs a JVM image (see `DOCKER_WIRING_REPORT.md`). Next step once a stack
is available: add request-duration timing to the hottest Micronaut paths in
`services/App-Shell/app-shell` and `services/chat/chat-gateway` (hang off the
event types in `services/App-Shell/platform/observability/`); add JMH for any
CPU-bound endpoint a profile flags. **No Rust-for-Kotlin** — Micronaut AOT via
the `waAot` flag is the JVM lever.

`report-cycler` also remains un-benchmarked (its hot path reads report files from
disk; needs a synthetic corpus fixture first).

## How to read this going forward

Append a new dated table under each candidate when you re-measure after a change.
A Phase 2/3 change is only "done" when its after-number sits next to its
before-number here.
