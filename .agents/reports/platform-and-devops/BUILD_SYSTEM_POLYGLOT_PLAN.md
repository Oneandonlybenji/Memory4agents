# App-Shell Build System: Dedup, Turbo, and Polyglot (Gradle / Cargo / Go / Zig) Plan

**Date:** 2026-06-09
**Scope:** Reduce duplicated backend build work, improve the Turborepo wiring, and design the seam to run Cargo/Go/Zig toolchains where **app-shell consumes the native artifacts** (build order: native → jar).
**Status:** Analysis + phased plan. Phase 0 (foundation) started this session.

---

## TL;DR

Two of the three things this request imagines are **already in place**, and the third (polyglot) has **no code to build yet** — so the deliverable is a *seam*, not scaffolding.

1. **"All other services look to app-shell"** — already true on the JVM side. `chat-gateway` is a Gradle composite that compiles `:app-shell` **once**; every domain service (`legal`, `product`, `tech`, `customer-success`, `game`) consumes it via `implementation(project(":app-shell"))`. There is no per-service rebuild of app-shell.
2. **Turbo already caches the backend jar.** `chat-gateway#build` declares the shadow jar and all six module `build/` dirs as `outputs` and even pre-excludes `!build/native/**` — someone already anticipated native artifacts.
3. **There is zero Rust/Go/Zig in the repo.** Don't scaffold three toolchains for code that doesn't exist. Define the contract; implement it when the first native service lands.

The remaining *real* wins, ranked **by build-time payoff**:

| # | Lever | Buys | Risk | Verifiable cheaply? |
|---|-------|------|------|----------------------|
| 1 | **Stop forcing slowest-mode Gradle in the default build** (see §"The dominant finding") | **Time (largest)** | Medium — needs a measured build | One `build:measure` run |
| 2 | Reconcile 9p relocation vs Turbo output capture so the jar cache actually restores | **Time** | Low | `build:cache-report` |
| 3 | Convention plugin: kill the ~80-line identical block across 6 build.gradle.kts | **DRY / anti-drift** | **High blast radius** | Config-phase only |
| 4 | Native → app-shell artifact seam (Turbo task + Gradle consumption) | Enables polyglot | Medium | Per-toolchain |
| 5 | Decide model-management's fate (separate Gradle island, Kotlin 2.3.21 vs 2.2.20) | DRY + clarity | Low (decision) | N/A |
| 6 | Remote/shared Gradle + Turbo cache across machines/CI | **Time** (CI/multi-dev) | Medium | Needs infra |

**Do not** conflate #3 (maintainability) with the time wins (#1/#2/#6). The convention-plugin refactor stops drift; it does **not** make a clean build faster. The duplication the question asks about is real but it is a *maintenance* cost, not the *build-time* cost.

---

## The dominant finding: the default build deliberately disables every Gradle speed feature

The Turbo task `chat-gateway#build` runs `bun ../../App-Shell/app-shell/scripts/build.mjs`. That wrapper invokes Gradle with these flags **unconditionally** — in both the dev and `--ci` paths:

```
--no-daemon  --no-build-cache  --no-parallel  --rerun-tasks
-Dorg.gradle.workers.max=1
-Pkotlin.incremental=false  -Pksp.incremental=false
-Pkotlin.compiler.execution.strategy=in-process
```

This is the **slowest possible** Gradle configuration. It directly overrides `gradle.properties` (`org.gradle.caching=true`, `org.gradle.parallel=true`, `kotlin.incremental=true`, `kotlin.compiler.execution.strategy=daemon`) — those settings are **dead** in the default path. On top of that, `gradle-runner.mjs` adds a *further* restricted set (`RESTRICTED_GRADLE_ARGS`) only when `WA_AAS_GRADLE_PROFILE=restricted`; but the wrapper has already hard-disabled cache/incremental/daemon for everyone, restricted or not.

**Why it exists (don't just rip it out):** the surrounding code — `--stop` before every run, `clearKspState`, stale-Gradle-lock retry loop, stale-KSP-state retry loop (×4), the socket/daemon failure hints — shows this was hardened against real WSL/9p/sandbox flakiness: daemon socket failures, file-hash lock corruption, stale KSP output. The slow flags buy *determinism* on a hostile filesystem. The 9p relocation (`GRADLE_BUILD_ROOT_DIR`) and the proven apps-cache flip (2m27s→10s, JS side) are the same team chipping away at the root cause.

**The win:** make daemon + build-cache + incremental + parallel the **default for healthy local/CI shells**, and gate the slow `--rerun-tasks --no-build-cache --no-daemon …` set behind the `restricted` profile only (the machinery for that — `isRestrictedGradleProfile` — already exists; it's just not what `build.mjs` keys off). With the 9p relocation already moving build I/O off the slow mount, the daemon + incremental compile should be the single largest build-time reduction available, and it costs no new infrastructure. It **must** be proven with `build:measure` (clean build, then a one-file-change rebuild) and validated for flakiness before becoming the default — hence "Medium risk," not "Low."

This also unblocks #2: with `--rerun-tasks --no-build-cache` gone and the jar either kept in-tree or its relocated path declared, Turbo's `build/libs/**` capture can finally restore a real artifact.

---

## Current topology (verified)

### JVM side — one composite, app-shell at the root of the graph

`services/chat/chat-gateway/settings.gradle.kts` includes app-shell and the five domain modules by `projectDir` path:

```
chat-gateway (composite root, application + shadowJar + Micronaut AOT)
├── :app-shell                  services/App-Shell/app-shell      (io.micronaut.library, test-fixtures)
├── :customer-success-service   services/customer-success/...     → implementation(project(":app-shell"))
├── :legal-service              services/legal/...                → implementation(project(":app-shell"))
├── :product-service            services/product/...              → implementation(project(":app-shell"))
├── :tech-service               services/tech/...                 → implementation(project(":app-shell"))
└── :game-service               services/game/...                 → implementation(project(":app-shell"))
```

- **Plugin versions are already centralized**: domain modules apply plugins *without* versions and inherit them from the chat-gateway root `plugins {}` block. So there is **no version drift inside the composite**.
- **app-shell compiles once**; domains depend on its main + `testFixtures`. The "look to app-shell" property is structural, not something to build.
- **9p/KSP relocation** is wired: `allprojects` redirects `layout.buildDirectory` to `$GRADLE_BUILD_ROOT_DIR/<module>` when the env var is set, to get build I/O off the WSL 9p mount (see memory `backend-build-9p-ksp-relocation`).

### Turbo side — backend is a real, cached task

Both `chat-gateway#build` and `model-management#build` are Turbo tasks with declared `outputs` (jars, classes, generated, resources) and sensible exclusions (`!build/kotlin/**`, `!build/kspCaches/**`, `!build/native/**`, reports/test-results/tmp). `chat-gateway#build` also lists every domain module's `build/**` as an output, so Turbo treats the whole composite's artifacts as one cache entry.

### model-management — a separate island

`services/App-Shell/model-management` is its **own** Gradle build (own `settings.gradle.kts`, own `gradle/libs.versions.toml`, **Kotlin 2.3.21 + Ktor**, generator/shared modules). It does **not** join the chat-gateway composite, does **not** consume app-shell, and is a separate Turbo package. This is the one genuine cross-island divergence (composite is Kotlin 2.2.20 + Micronaut).

---

## The duplication that actually exists

Not versions (centralized in-composite) — **build-script boilerplate**. `app-shell`, `legal-service`, `product-service`, `tech-service`, `customer-success-service`, and `game-service` each repeat a near-identical ~80-line block, verbatim:

- the same `plugins { }` set (kotlin.jvm, ksp, allopen, micronaut.library, exoquery, serialization),
- the same `java {}` / `kotlin {}` toolchain (JDK 25 toolchain, JVM target 21),
- the same `micronaut { processing { incremental(true); ...annotations } }`,
- the **same KSP output-dir hack** (`kspKotlin` doFirst creating `generated/ksp/main/{classes,resources}` + `META-INF/micronaut/...`, disabling `kspTestKotlin`, `ensureMainKspOutputDirs`, `processResources`/`jar` rewiring),
- the same long Micronaut/Flyway/Temporal/Postgres dependency list,
- `maxParallelForks = 1` for tests.

Only two things differ per module: the **processed-package list** and the **module's own dependencies**. That is a textbook **Gradle convention plugin**: one `wa-aas.micronaut-domain` plugin in an `includeBuild("build-logic")`, parameterized by the package list. Each module's build file drops from ~190 lines to ~15.

**Payoff:** stops drift (today a fix to the KSP hack must be applied in 6 places), shrinks the surface, makes "add a new domain service" a 15-line file.
**Cost/risk:** this is the **highest-blast-radius change in the repo** — a wrong convention plugin breaks *every* backend build. Roll out **one service at a time behind `build:measure`**, starting with a leaf (`game-service`), never app-shell first.

---

## Watch-out: 9p relocation vs Turbo output capture

These two optimizations are in tension and must be reconciled before trusting cache numbers:

- `GRADLE_BUILD_ROOT_DIR` relocates each module's `build/` **outside the package directory** (off the 9p mount) for speed.
- Turbo can only capture `outputs` that live **inside the workspace** (`build/libs/**`, etc.).

If the relocation is active during a Turbo-orchestrated build, the jar lands outside the path Turbo snapshots, so **Turbo records a cache entry with no artifact** — a cache "hit" then restores nothing and the next consumer rebuilds. **Action (Phase 1):** run `bun run build:cache-report` / `bun run build:measure`, do a clean build then a no-op rebuild, and confirm `chat-gateway#build` reports `cache hit, replaying` *and* the jar is actually present. If relocation defeats capture, either (a) symlink/copy the jar back into `build/libs` as a final task, or (b) point `outputs` at the relocated dir via a stable path. This is the cheapest potential **time** win and must be checked first.

---

## Polyglot seam: Cargo / Go / Zig consumed by app-shell

Confirmed intent: **imminent, and app-shell consumes the native artifact** (JNI lib, embedded binary, or a sidecar the JVM launches). That means **build order matters**: native must produce its artifact *before* the jar is assembled.

### Principle (the Turbo/Gradle boundary)

- **Gradle owns fine-grained JVM incrementality** (its own task graph + cache). Don't make Turbo model Gradle's internal tasks — you'd double-cache and fight invalidation.
- **Turbo is the single polyglot front door**: each non-JVM toolchain becomes a workspace with a `build` script and **declared `inputs`/`outputs`**, so Turbo content-hashes the source and caches the final artifact. Unchanged Rust = instant cache restore, no `cargo` invocation.
- **app-shell depends on the native artifact, not the toolchain.** The Gradle build consumes a *file* (`.so`/`.a`/binary) from a known location; it neither knows nor cares that Cargo produced it.

### Proposed shape (when the first native service lands)

```
services/<domain>/<name>-native/        # e.g. services/tech/zig-codec
  ├── Cargo.toml | go.mod | build.zig
  ├── package.json    →  "build": "<cargo|go|zig> build … --release; copy artifact to ./artifact/"
  └── turbo task:  <name>-native#build
        inputs:  ["src/**","Cargo.toml"/"go.mod"/"build.zig","build.zig.zon", … ]
        outputs: ["artifact/**"]          # the .so / .a / static binary
```

Wiring app-shell to consume it, two interchangeable layers:

1. **Turbo ordering (coarse):** `chat-gateway#build.dependsOn` gains `"<name>-native#build"` (or via `^build` if the native pkg is a workspace dependency). Turbo guarantees native is built/restored first and its artifact is on disk.
2. **Gradle consumption (fine):** app-shell (or the owning domain module) picks the artifact up — packaged into the jar via `processResources`/`from(file(...))` for an embedded lib, or referenced by path for a launched sidecar. The existing `!build/native/**` Turbo exclusion already reserves `build/native/` as the in-module staging location — copy the artifact there in a Gradle task so the jar's input set is clean and cacheable.

### Why not a Gradle `cargo`/`go` plugin instead?

You *could* (e.g. `wrapper-gradle-cargo`), but it buries the native build inside Gradle's graph and loses Turbo-level cross-language caching + the single front door. Keep native builds as **peer Turbo tasks** and let Gradle consume their output file. One exception: if app-shell needs the native lib *during* KSP/compile (codegen from a native tool), it must be a Gradle task dependency, not just a Turbo one — flag this when the case appears.

**Do not implement any toolchain now.** Phase 3 stubs the contract (a documented `*-native` template + the `dependsOn`/exclusion wiring already present) so the first real service is a fill-in-the-blank.

---

## model-management decision (needs a human call)

It is a separate stack (Ktor, Kotlin 2.3.21) and a separate Gradle island. Options:
- **(a) Leave it.** It's genuinely different; forced unification risks a Kotlin up/downgrade across an unrelated codebase. Lowest risk. Document the divergence so it isn't mistaken for drift.
- **(b) Share only the version catalog** between islands for the libs they *do* share (logback, kotlin-test) while keeping Kotlin/framework versions independent.
- **(c) Fold into the composite.** Largest lift, only worth it if model-management starts depending on app-shell. Not recommended now.

Recommendation: **(a)** with a one-line note in app-shell's README, revisit if a real app-shell dependency appears.

---

## Phased plan

**Phase 0 — Foundation (started this session, additive, zero runtime risk)**
- Add shared `gradle/libs.versions.toml` + a `build-logic` included build with a `wa-aas.micronaut-domain` convention plugin capturing the duplicated block. New files, applied to **nothing** yet → cannot break existing builds.

**Phase 1 — The time story (do first; largest payoff)**
- Baseline: `bun run build:measure` + `bun run build:cache-report`.
- Experiment: in a healthy local shell, run the backend build with daemon + `--build-cache` + incremental + parallel (i.e. *without* the `build.mjs` slow flags), clean build then one-file-change rebuild, and measure. If reliable, refactor `build.mjs` so the slow set is applied **only** under `isRestrictedGradleProfile` and the fast set is the default.
- Then reconcile the 9p-relocation-vs-Turbo-capture question so the jar cache restores a real artifact.

**Phase 2 — Convention-plugin rollout (DRY, high blast radius, incremental)**
- Pilot: convert **`game-service`** (leaf) to the convention plugin; verify config phase, then a real build via `build:measure`.
- One service per step, leaf domains first, **app-shell last**. Each step gated on a green backend build.

**Phase 3 — Native seam (when first Rust/Go/Zig service is scheduled)**
- Land a `*-native` workspace template (package.json wrapper + Turbo inputs/outputs).
- Wire `chat-gateway#build.dependsOn` + Gradle `build/native/` consumption. Keep the `!build/native/**` exclusion.

**Phase 4 — Cross-machine cache (CI/multi-dev time win, optional)**
- Evaluate a remote Gradle build cache and Turbo remote cache so a clean checkout / CI runner restores instead of rebuilds.

**Phase 5 — model-management decision** — adopt option (a), document the divergence.

---

## What was explicitly checked

- `turbo.json` task graph: `chat-gateway#build` / `model-management#build` exist with jar `outputs` + `!build/native/**`.
- `services/chat/chat-gateway/settings.gradle.kts`: composite includes app-shell + 5 domains.
- `build.gradle.kts` for chat-gateway, app-shell, legal-service: confirmed inherited plugin versions, the duplicated ~80-line block, `GRADLE_BUILD_ROOT_DIR` relocation.
- `model-management`: separate settings + `libs.versions.toml` (Kotlin 2.3.21 vs composite 2.2.20).
- No `Cargo.toml` / `go.mod` / `build.zig` anywhere outside `node_modules`.
