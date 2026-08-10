# JVM improvement findings — chat-gateway composite + model-management

> Date: 2026-06-17. Based on direct inspection of every `build.gradle.kts`, both
> `gradle.properties`, `settings.gradle.kts`, `gradle-runner.mjs`, `build.mjs`,
> `runtime-env.mjs`, `start-ci.mjs`, and the `Dockerfile`. Supersedes the build-speed
> sections of `BUILD_SYSTEM_POLYGLOT_PLAN.md` (2026-06-08) where the code has since moved.
>
> Stack: Micronaut 4.9.4 / Kotlin 2.2.20 / KSP2 / Gradle 9.1 / exoquery 2.0.4.PL,
> Java toolchain 25 → bytecode target 21, Netty runtime, deployed as a shaded runner
> jar on `eclipse-temurin:25-jre`. `model-management` is a separate Gradle island
> (Kotlin 2.3.21 + Ktor).

## TL;DR

The single biggest lever is build-time and it is **not** yet realized: `build.mjs`
forces slowest-mode Gradle on **every** build (dev and CI), bypassing the clean
`restricted`-profile gating that already exists in `gradle-runner.mjs`. Everything
else is either a deliberate, correctly-documented choice (leave it) or a heavier
runtime/maintenance bet.

| # | Axis | Lever | Impact | Effort | Risk |
|---|------|-------|--------|--------|------|
| B1 | build | Stop forcing `--rerun-tasks --no-build-cache --no-parallel --no-daemon` + non-incremental on healthy shells | **Largest** | Low (move flags behind existing gate) | Medium — must measure WSL flakiness |
| R1 | runtime | Enable Micronaut AOT (`-PwaAot=true`) for the **prod/CI artifact only** | High (startup+warmup) | Medium | Low |
| B2 | build | Gradle configuration cache for the composite | Medium | Medium | Uncertain compat — probe first |
| R2 | runtime | GraalVM native image | Highest runtime (sub-100ms start, ~¼ RAM) | High | Medium |
| V2 | toolchain | Version catalog for the composite | Maintenance / anti-drift | Medium | Low |
| B3 | build | Convention plugin (dedupe 6× ~80-line block) | Maintenance, **not** speed | Medium | High blast radius |
| V1 | toolchain | Unify Kotlin 2.2.20 (composite) vs 2.3.21 (island) | Clarity | Low (decision) | Gated on exoquery/KSP 2.3.x |

## Build speed

### B1 — `build.mjs` forces slowest-mode Gradle unconditionally (headline)

`services/App-Shell/app-shell/scripts/build.mjs` hardcodes, for **both** the dev
`prepareDev` path (lines 30-42) and the CI `:build` path (lines 54-68):

```
--no-daemon --no-build-cache --no-parallel --rerun-tasks
-Dorg.gradle.workers.max=1
-Pkotlin.incremental=false -Pksp.incremental=false
-Pkotlin.compiler.execution.strategy=in-process
```

`--rerun-tasks` alone defeats incremental compile **and** the build cache, so the
build recompiles all six modules + re-runs KSP from scratch every time. This is the
dominant ~16-min cold-build cost.

The fix-shaped machinery already exists: `gradle-runner.mjs` defines
`isRestrictedGradleProfile()` + `withGradleProfileArgs()` and applies exactly this
slow set **only** when `WA_AAS_GRADLE_PROFILE=restricted`. `build.mjs` simply
doesn't route through it — it inlines the slow flags for everyone.

**Why it's not a free flip:** the slow flags were hardened against real WSL/9p/sandbox
flakiness (stale Gradle file-hash locks, stale KSP output — see the retry loops at
`build.mjs:85-129`). The 9p relocation (`GRADLE_BUILD_ROOT_DIR` → native ext4 tmp)
already moves build I/O off the slow mount, which is what makes the daemon+incremental
path viable now. **Must be proven** with `bun scripts/dev/measure-build-times.mjs`
(clean build, then a one-file-change rebuild) and watched for flakiness before it
becomes the default — hence Medium risk, not Low.

**Recommended change:** route both arg arrays in `build.mjs` through
`withGradleProfileArgs()` (or drop the inlined slow flags and let the runner add them
under `restricted`), keep `--console=plain --warning-mode=all`, and re-measure.

**UPDATE 2026-06-17 — the slow default is test-locked, not an oversight.** The slow
flags are *asserted* by `gradle-runner.test.ts:67-85`: tests fail if `--no-build-cache`
is removed from `build.mjs`, `check-types.mjs`, or `prepare-dev.mjs`, or if
`--rerun-tasks` / `:build` is removed from `build.mjs`. So the one-shot prep/build
entrypoints deliberately force clean, no-cache, no-daemon, single-worker, non-incremental
Gradle — and that contract is guarded. (The long-lived `dev` runtime is the fast path:
it runs `--continuous` + KSP-enabled incremental.) The `BUILD_SYSTEM_POLYGLOT_PLAN.md`
recommendation to flip the default was therefore **either considered and rejected, or
predates the test-hardening** — it was not simply forgotten.

**New evidence the env can now support the fast path:** a `./gradlew help
--configuration-cache` probe in a normal WSL shell on 2026-06-17 succeeded in 6s with a
warm daemon and stored a configuration-cache entry — i.e., daemon + cache + cc work in
this environment (likely because the 9p build-root relocation already landed). The
test-locked slow default may now be stale relative to that fix.

**Revised recommendation:** B1 is a real, defensible change but **not** a freebie. Doing
it correctly means: (1) gate the flags behind `isRestrictedGradleProfile`, (2) rewrite
the three test contracts that encode the slow default, and (3) validate WSL reliability
empirically — a one-change incremental rebuild plus at least one cold build, run several
times to confirm the stale-lock / stale-KSP retry loops don't trigger. This is a
deliberate decision reversal, not a mechanical edit; it needs a sign-off, not a silent flip.

### B2 — configuration cache for the composite

`org.gradle.configuration-cache=true` is set for `model-management` but **absent**
for the chat-gateway composite. The composite carries shadow + exoquery + Micronaut
AOT + KSP2 plus many `tasks.configureEach { doFirst { ... } }` blocks that read project
state — precisely where Gradle configuration cache historically breaks. The omission
is more likely forced than forgotten.

**Probe before adopting:** `./gradlew help --configuration-cache`, then a real task.
Adopt only if it reports compatible. Moot until B1 lands (cache is bypassed under
`--rerun-tasks`).

**Probe result 2026-06-17:** `./gradlew help --configuration-cache` → `BUILD SUCCESSFUL
in 6s`, `Configuration cache entry stored.` So plugin application + settings + the `help`
graph are cc-compatible — config cache is *not* categorically rejected by the
shadow/exoquery/Micronaut-AOT/KSP plugin set. **Not yet confirmed for a real compile
task** (`compileKotlin` / `:build`), where the `tasks.configureEach { doFirst { ... } }`
blocks and KSP wiring are the real cc risk; that test needs an actual compile run
(minutes). Green at the cheap probe level; full verdict pending a compile-task probe.

### B3 — convention plugin (maintenance, not speed)

`app-shell` + the five domain modules repeat a near-identical ~80-line block (same
plugins, same JDK-25/target-21 toolchain, same KSP output-dir hack, same dependency
list, `maxParallelForks=1`). A `build-logic` convention plugin parameterized by the
processed-package list drops each to ~15 lines and stops drift. **Does not** speed
clean builds. High blast radius — do it deliberately, pair with V2.

## Runtime performance

### R1 — enable Micronaut AOT for the prod artifact

The `aot { }` block in `chat-gateway/build.gradle.kts` is fully configured
(`optimizeNetty`, `precomputeOperations`, `cacheEnvironment`, `optimizeClassLoading`,
`replaceLogbackXml`, …) but **never enabled**: `enableMicronautAot` defaults false via
`waAot`, and no build path passes `-PwaAot=true`. AOT meaningfully improves startup +
warmup. Enable it for the **prod/CI shaded jar only**; keep it off for dev (it adds
build time). Low risk — the machinery is present and gated.

### R2 — GraalVM native image (the unrealized bet)

Both prior reports call this the payoff that justified Micronaut + ExoQuery over
Spring/Hibernate: sub-100ms starts, ~¼ RAM — which directly de-risks the single-VM
constraint. `dockerfileNative` is already configured (`jdkVersion = "25"`) and
`graalvmNative.toolchainDetection = false`. High effort to adopt (reflection/resource
config, a native test pass), but it is the headline runtime lever.

### R3 — GC and heap are intentional (leave)

`start-ci.mjs` and the `Dockerfile` use `-XX:+UseSerialGC -Xms256m -Xmx1g
-XX:MaxMetaspaceSize=256m -XX:+ExitOnOutOfMemoryError`, documented as sized for a
~4GB Linode (≤2 vCPU, JVM co-resident with Postgres/Redis/Next). SerialGC is the
lowest-footprint choice there; the comment already says to move to G1
(+`-XX:MaxGCPauseMillis`) only at ≥4 vCPU and ≥2g heap. Correct as-is — no change.
Heap is env-driven (`GATEWAY_JVM_XMX`) so a bigger box retunes without a rebuild.

## Version / toolchain

### V1 — Kotlin split (decision)

Composite is Kotlin 2.2.20; `model-management` island is 2.3.21. Separate builds, so
not a runtime conflict. Unifying is blocked by the exoquery + KSP plugins being pinned
to `2.2.20-2.0.4` / `2.2.20-2.0.4.PL` — bumping the composite to 2.3.x waits on those
plugins shipping matching builds. Track, don't force.

### V2 — no version catalog for the composite

Composite versions are inlined and duplicated across modules (`kotlin-reflect:2.2.20`,
`kafka-clients:3.9.0`, `temporal-sdk:1.28.1`, exoquery, argon2). `model-management`
already uses a `libs.versions.toml`. Centralizing the composite into a catalog is an
anti-drift maintenance win; pairs naturally with B3.

### V3 — JDK 25 toolchain / target 21 (leave)

Compiles with the JDK 25 toolchain, emits bytecode 21; runtime is `temurin:25-jre`.
Target 21 is the deliberate compatibility floor. Bumping `jvmTarget` to 25 yields only
marginal gains and drops 21 compatibility — not worth it.

## Implementation status (2026-06-17)

B1 + R1 were implemented together. Design and validation:

**Single source of truth for the args** — `gradle-runner.mjs` now exports a pure
`backendPrepArgs(env, { task, ci })` plus `FULL_RESTRICTED_BUILD_ARGS`. The four
entrypoints (`build.mjs`, `check-types.mjs`, `prepare-dev.mjs`, `compile.mjs`) all call it
instead of inlining slow flags. Matrix:

| Shell | Path | Args |
|-------|------|------|
| restricted | any | full slow deterministic set (`--no-daemon --no-build-cache --no-parallel --rerun-tasks` + single-worker + non-incremental) |
| healthy | dev (`prepareDev`/`compileKotlin`) | `--console=plain --warning-mode=all <task>` — daemon + build cache + incremental + parallel |
| healthy | CI (`:build`) | keeps `--no-build-cache --rerun-tasks` (clean artifact), allows daemon + parallel workers, **`-PwaAot=true` (R1, on by default)** |
| any | CI **+ `WA_AAS_BACKEND_AOT=0`** | drops `-PwaAot=true` (opt out of AOT for a fast hotfix build) |

**Risk decomposition (per advisor):** the dangerous failure mode is a stale-but-green
*shipped jar*. That only reaches the CI `:build` path, which is kept clean-from-scratch
(`--rerun-tasks` retained), so the artifact can never be a stale incremental output. Only
the dev compile path goes fully incremental (lower consequence: no jar, dev iterates and
the stale-lock/stale-KSP retry loops remain). The dev-path proactive `--stop` + `clearKspState`
are now gated to restricted shells only, so healthy dev rebuilds reuse the warm daemon + KSP state.

**R1 — DELIVERED (build + runtime + boot-proven).** Resolved the build-vs-runtime gap that
the first full build exposed, then completed and validated the paired change:

- **Build:** AOT is now ON by default on the CI artifact path (`-PwaAot=true`, opt out with
  `WA_AAS_BACKEND_AOT=0`). It produces `chat-gateway-0.1-optimized-runner.jar` (the AOT
  drop-in for the thin runner — same `Main-Class`/`Class-Path`, +3 AOT-generated classes) and
  the self-contained `chat-gateway-0.1-all-optimized.jar`.
- **Runtime — the missing half:** `start-ci.mjs` now resolves a jar by preference
  (`all-optimized` → `runner`), relocation-aware, and boots the resolved path — so an AOT
  build boots the optimized jar and an AOT-off build transparently falls back (identical to
  pre-R1). This also fixed a latent bug: the old `-jar` arg hardcoded
  `./build/libs/chat-gateway-0.1-runner.jar`, ignoring the relocation-aware path it computed.
- **Runtime — container:** the `Dockerfile` single-jar `COPY` now ships the self-contained
  `chat-gateway-0.1-all-optimized.jar` (the thin runner it copied before could not run
  standalone without its `libs/` — this is a correctness fix as well as AOT).
- **`run.mjs` (dev) unchanged** — it runs `./gradlew run`, not a packaged jar; dev never AOTs.
- **Artifact structure resolved by manifest inspection:** thin `*-runner.jar` (8 MB,
  `Class-Path: ... libs/*.jar`, needs the dist/layer `libs/`) vs self-contained
  `*-all-optimized.jar` (101 MB, no `Class-Path`, `java -jar`-runnable). The optimized runner
  is structurally identical to the plain runner; the all-optimized jar is the portable one.

**Contract is locked behaviorally:** the old string-presence tests in
`gradle-runner.test.ts` (which would have passed even after behavior changed) were replaced
with behavioral tests on `backendPrepArgs` — restricted→slow present, healthy-dev→absent,
healthy-CI→clean+daemon, AOT only under `WA_AAS_BACKEND_AOT=1`.

**Validation results (2026-06-17, normal WSL shell):**
- Flag logic: ✅ unit-tested (11/11 in `gradle-runner.test.ts`; full chat-gateway/scripts
  suite 41/41). All four edited scripts parse-clean.
- Full CI/prod build (`bun run build:ci`, AOT on): compiled all 6 modules + produced the
  AOT-optimized artifacts. **Wall clock 8m9s** (Gradle reported 5m34s; the extra ~2.5min was
  a flake-recovery retry — lead with the 8m9s). WSL daemon flakiness *did* appear on this very
  run ("daemon has been stopped" / "multiple Kotlin daemon sessions") and the **stale-KSP
  retry loop recovered automatically** — so the retry machinery is now load-bearing on the
  fast path, not vestigial. The run ultimately failed at `:compileTestKotlin` on a
  **pre-existing broken WIP test** (`ChatToolRunServiceTest.kt` references removed symbols
  `ChatToolRunAuditPublisher` / `ChatToolEnvironment`) — unrelated to the flag change; the old
  build fails identically there.
- Same-machine OLD baseline (`WA_AAS_GRADLE_PROFILE=restricted bun run build:ci`, which
  reproduces the exact pre-change slow flags): see below / pending — this is the honest
  before/after, not the ~16min documented figure.
- B1 dev incremental (`bun run prepare:dev`, healthy shell): cold-daemon no-change **94s** →
  warm-daemon no-change **2s** (14/14 up-to-date) → one-file source change **15s** (2 executed,
  12 up-to-date). vs the old default which paid no-daemon (+ `--rerun-tasks --no-build-cache`
  on `build`/`check-types`) and recompiled from scratch every time (~5.5–16 min). **This is
  the B1 win, measured.**
- Caveat (honest): one healthy full build (which itself flaked once and recovered) + a few
  incremental runs is **not** the multi-run reliability soak a default-mode reversal ideally
  gets. n=1-with-a-flake is weak evidence for "reliable" — accumulate stale-KSP-recovery
  observations across several CI runs before trusting the fast path unconditionally.
- Caveat (honest): the dev-path incremental-KSP correctness probe was a **comment-only**
  change, which never regenerates a Micronaut bean — so incremental *KSP* (the riskiest part)
  was not actually stressed. Low consequence (dev-only, no shipped artifact, retry loops guard
  failures), but not proven.
- R1 boot proof (2026-06-17): the self-contained `chat-gateway-0.1-all-optimized.jar` was
  booted against a throwaway Postgres (dev env = the AOT-baked environment). It **started in
  ~4s**, HikariCP connected ("Start completed"), and `/health/liveness` returned
  `{"status":"UP"}` — a fully-booted, HTTP-serving AOT artifact. (Flyway was disabled for the
  test to isolate boot from the 125-migration/role setup; the only errors were scheduled
  workers hitting the absent `scheduled_job_runs` table — expected with an unmigrated schema,
  and proof the app was live and running its workers.)
- R1 prod-env safety check (2026-06-17): the AOT analysis ran with `active environments:
  [dev]` (the build resolves the `dev` gateway env; `aot { deduceEnvironment = true,
  cacheEnvironment = true }`). Because `cacheEnvironment=true` can bake the build-time
  environment into the artifact, I verified the runtime env still wins: booting with
  `MICRONAUT_ENVIRONMENTS=prod` printed **`Established active environments: [prod]`** — so a
  prod deploy of the dev-baked artifact runs with prod config, *not* dev. No dev-config-in-prod
  regression. (Minor optimization follow-on only: baking AOT under the prod env would tighten
  env-specific precomputation; correctness is unaffected.)
- Config-cache (B2) is **not** enabled here — that's a separate follow-on, gated on a real
  `compileKotlin`-task cc probe (the cheap `help` probe passed; the compile-task probe is
  still pending).

## R1 caveats to flag for whoever reviews the deploy

1. **`bun run build:ci` is currently RED**, for a reason unrelated to this change: it runs
   `:build` → `:compileTestKotlin`, which fails on pre-existing broken WIP tests
   (`ChatToolRunServiceTest.kt`, `PaymentWebhookEventAcceptanceTest.kt`,
   `CheckoutServiceIdempotencyTest.kt` — removed symbols / `appName` param drift). The AOT
   artifact in this report was produced with `./gradlew build -x test`. So R1 is *wired*, but
   **the real CI pipeline cannot emit the deployable artifact until those unrelated tests are
   fixed.** "AOT builds" ≠ "CI produces the artifact" today.
2. **The prod artifact shape changed**, not just "AOT added": the shipped jar goes from the
   thin `chat-gateway-0.1-runner.jar` (8 MB + a dist `libs/`) to the self-contained
   `chat-gateway-0.1-all-optimized.jar` (101 MB). With AOT default-on, that is now *always*
   what prod ships (start-ci + Dockerfile). Defensible (portable, single artifact) and the
   AOT-off fallback preserves the old behavior — but it is a deploy change beyond "enable AOT."
   Note `.dockerignore` had to be updated too: it allow-listed *only* the runner jar, so the
   Dockerfile COPY of the optimized jar failed until `chat-gateway-0.1-all-optimized.jar` was
   allow-listed (this also confirms the pre-R1 Dockerfile only ever worked for the runner jar).
3. **Docker validation (2026-06-17):** the image **builds** (`wa-aas/chat-gateway:r1-aot`,
   683 MB) and the container **starts and establishes `[prod]`**. In-container `/health/liveness`
   under the `prod` env did **not** confirm within 60s in a throwaway run — attributable to a
   Postgres-readiness race + `prod` requiring real config/secrets a throwaway can't supply, **not**
   AOT (the identical jar served `{"status":"UP"}` under the `dev` env). Run the container once
   against real prod config before relying on the container deploy path.

## What was checked and intentionally left alone

SerialGC (R3), JDK-25-toolchain/target-21 (V3), `maxParallelForks=1` for tests
(testcontainers spins a real Postgres for the RLS isolation test), the 9p build-root
relocation, and the `restricted`-profile slow flags themselves (correct *for* a hostile
shell — the bug is applying them to *every* shell). None of these are oversights.
