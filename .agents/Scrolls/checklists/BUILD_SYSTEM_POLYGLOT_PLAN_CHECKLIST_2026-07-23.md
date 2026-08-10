---
status: active
source-report: .agents/reports/platform-and-devops/BUILD_SYSTEM_POLYGLOT_PLAN.md
source-basename: BUILD_SYSTEM_POLYGLOT_PLAN.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10
queued-from: .agents/Scrolls/checklists-queue/BUILD_SYSTEM_POLYGLOT_PLAN_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# BUILD_SYSTEM_POLYGLOT_PLAN — execution checklist

Source report: `BUILD_SYSTEM_POLYGLOT_PLAN.md` (`.agents/reports/platform-and-devops/BUILD_SYSTEM_POLYGLOT_PLAN.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** App-Shell Build System: Dedup, Turbo, and Polyglot (Gradle / Cargo / Go / Zig) Plan — sections: TL;DR; The dominant finding: the default build deliberately disables every Gradle speed feature; Current topology (verified); The duplication that actually exists; Watch-out: 9p relocation vs Turbo output capture; Polyglot seam: Cargo / Go / Zig consumed by app-shell; model-management decision (needs a human call); Phased plan.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/BUILD_SYSTEM_POLYGLOT_PLAN.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — TL;DR

- [ ] Assess & close: **"All other services look to app-shell"** — already true on the JVM side. `chat-gateway` is a Gradle composite that compiles `:app-shell` **once**; every domain service (`legal`, `product`, `tech`, `customer-success`, `game`) consumes it via `implementation(project(":app-shell"))`. There is no per-service rebuild of app-shell.
- [ ] Assess & close: **Turbo already caches the backend jar.** `chat-gateway#build` declares the shadow jar and all six module `build/` dirs as `outputs` and even pre-excludes `!build/native/**` — someone already anticipated native artifacts.
- [ ] Assess & close: **There is zero Rust/Go/Zig in the repo.** Don't scaffold three toolchains for code that doesn't exist. Define the contract; implement it when the first native service lands.

### Phase 3 — Current topology (verified)

- [ ] Assess & close: **Plugin versions are already centralized**: domain modules apply plugins *without* versions and inherit them from the chat-gateway root `plugins {}` block. So there is **no version drift inside the composite**.
- [ ] Assess & close: **app-shell compiles once**; domains depend on its main + `testFixtures`. The "look to app-shell" property is structural, not something to build.
- [ ] Assess & close: **9p/KSP relocation** is wired: `allprojects` redirects `layout.buildDirectory` to `$GRADLE_BUILD_ROOT_DIR/<module>` when the env var is set, to get build I/O off the WSL 9p mount (see memory `backend-build-9p-ksp-relocation`).

### Phase 4 — The duplication that actually exists

- [ ] Assess & close: the same `plugins { }` set (kotlin.jvm, ksp, allopen, micronaut.library, exoquery, serialization),
- [ ] Assess & close: the same `java {}` / `kotlin {}` toolchain (JDK 25 toolchain, JVM target 21),
- [ ] Assess & close: the same `micronaut { processing { incremental(true); ...annotations } }`,
- [ ] Assess & close: the **same KSP output-dir hack** (`kspKotlin` doFirst creating `generated/ksp/main/{classes,resources}` + `META-INF/micronaut/...`, disabling `kspTestKotlin`, `ensureMainKspOutputDirs`, `processResources`/`jar` rewiring),
- [ ] Assess & close: the same long Micronaut/Flyway/Temporal/Postgres dependency list,
- [ ] Assess & close: `maxParallelForks = 1` for tests.

### Phase 5 — Watch-out: 9p relocation vs Turbo output capture

- [ ] Assess & close: `GRADLE_BUILD_ROOT_DIR` relocates each module's `build/` **outside the package directory** (off the 9p mount) for speed.
- [ ] Assess & close: Turbo can only capture `outputs` that live **inside the workspace** (`build/libs/**`, etc.).

### Phase 6 — Polyglot seam: Cargo / Go / Zig consumed by app-shell

- [ ] Assess & close: **Gradle owns fine-grained JVM incrementality** (its own task graph + cache). Don't make Turbo model Gradle's internal tasks — you'd double-cache and fight invalidation.
- [ ] Assess & close: **Turbo is the single polyglot front door**: each non-JVM toolchain becomes a workspace with a `build` script and **declared `inputs`/`outputs`**, so Turbo content-hashes the source and caches the final artifact. Unchanged Rust = instant cache restore, no `cargo` invocation.
- [ ] Assess & close: **app-shell depends on the native artifact, not the toolchain.** The Gradle build consumes a *file* (`.so`/`.a`/binary) from a known location; it neither knows nor cares that Cargo produced it.
- [ ] Assess & close: **Turbo ordering (coarse):** `chat-gateway#build.dependsOn` gains `"<name>-native#build"` (or via `^build` if the native pkg is a workspace dependency). Turbo guarantees native is built/restored first and its artifact is on disk.
- [ ] Assess & close: **Gradle consumption (fine):** app-shell (or the owning domain module) picks the artifact up — packaged into the jar via `processResources`/`from(file(...))` for an embedded lib, or referenced by path for a launched sidecar. The existing `!build/native/**` Turbo exclusion already reserves `build/native/` as the in-module staging location — copy the artifact there in a Gradle task so the jar's input set is clean and cacheable.

### Phase 7 — model-management decision (needs a human call)

- [ ] Assess & close: **(a) Leave it.** It's genuinely different; forced unification risks a Kotlin up/downgrade across an unrelated codebase. Lowest risk. Document the divergence so it isn't mistaken for drift.
- [ ] Assess & close: **(b) Share only the version catalog** between islands for the libs they *do* share (logback, kotlin-test) while keeping Kotlin/framework versions independent.
- [ ] Assess & close: **(c) Fold into the composite.** Largest lift, only worth it if model-management starts depending on app-shell. Not recommended now.

### Phase 8 — Phased plan

- [ ] Assess & close: Add shared `gradle/libs.versions.toml` + a `build-logic` included build with a `wa-aas.micronaut-domain` convention plugin capturing the duplicated block. New files, applied to **nothing** yet → cannot break existing builds.
- [ ] Assess & close: Baseline: `bun run build:measure` + `bun run build:cache-report`.
- [ ] Assess & close: Experiment: in a healthy local shell, run the backend build with daemon + `--build-cache` + incremental + parallel (i.e. *without* the `build.mjs` slow flags), clean build then one-file-change rebuild, and measure. If reliable, refactor `build.mjs` so the slow set is applied **only** under `isRestrictedGradleProfile` and the fast set is the default.
- [ ] Assess & close: Then reconcile the 9p-relocation-vs-Turbo-capture question so the jar cache restores a real artifact.
- [ ] Assess & close: Pilot: convert **`game-service`** (leaf) to the convention plugin; verify config phase, then a real build via `build:measure`.
- [ ] Assess & close: One service per step, leaf domains first, **app-shell last**. Each step gated on a green backend build.
- [ ] Assess & close: Land a `*-native` workspace template (package.json wrapper + Turbo inputs/outputs).
- [ ] Assess & close: Wire `chat-gateway#build.dependsOn` + Gradle `build/native/` consumption. Keep the `!build/native/**` exclusion.

### Phase 9 — What was explicitly checked

- [ ] Assess & close: `turbo.json` task graph: `chat-gateway#build` / `model-management#build` exist with jar `outputs` + `!build/native/**`.
- [ ] Assess & close: `services/chat/chat-gateway/settings.gradle.kts`: composite includes app-shell + 5 domains.
- [ ] Assess & close: `build.gradle.kts` for chat-gateway, app-shell, legal-service: confirmed inherited plugin versions, the duplicated ~80-line block, `GRADLE_BUILD_ROOT_DIR` relocation.
- [ ] Assess & close: `model-management`: separate settings + `libs.versions.toml` (Kotlin 2.3.21 vs composite 2.2.20).
- [ ] Assess & close: No `Cargo.toml` / `go.mod` / `build.zig` anywhere outside `node_modules`.

### Phase 10 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/BUILD_SYSTEM_POLYGLOT_PLAN.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
