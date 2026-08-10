# Stack Rollout Waves — W0 → W3 (Checklist)

_Generated 2026-06-09, branch `cleanup/app-shell-structure`. Grounded in direct reads of `turbo.json`,
`package.json`, `scripts/dev/run-root-build.mjs` + `dev-stack-config.mjs`, `compose.yaml`, the
Gradle/Micronaut build files, `launch/env/registry.mjs`, and the existing `.agents/reports/*`._

> **Naming note — read this first.** This doc uses **Wave 0–3 (W0–W3)** for *tech-introduction* phases.
> That is a **different axis** from `TECH_STACK_IMPROVEMENT_CHECKLIST.md`, which uses **P0–P3** for
> *risk priority* (backups, observability). They are orthogonal: a W1 item (Temporal) can carry a P2
> risk. Don't conflate the two numbering schemes.
>
> **How to use this file.** It's an **index + sequencer + execution checklist**, not a re-derivation.
> ~25 analysis reports already exist; this is the connective tissue over them. Check items off as you
> land them. Pre-checked `[x]` items are already satisfied in the repo today (evidence inline); `[ ]`
> items are open work. **Legend:** ✅ done · ⚠️ partial/dormant · ❌ greenfield · 🔒 blocked until a prior item.

---

## Progress dashboard

| Wave | Theme | State | Open items |
|---|---|---|---|
| **W0** | astro · next · micronaut · postgres · redis · compose | ⚠️ ~90% present, **build red** | build-green, astro decision, compose app-tier |
| **W1** | redpanda · temporal · ktor · go router | ⚠️ wired/dormant + 1 greenfield | producer/consumer, temporal worker, ktor decision, go router |
| **W2** | rust hotspot rewrites | ❌ greenfield, gated on perf baseline | profile → pick → rewrite |
| **W3** | zig · helm · terraform · kubernetes | ❌ greenfield, furthest out | terraform → helm/k8s → migrate; zig parallel |

**The one gate over everything: a green `bun run build`.** Until it exits 0, every wave is blocked on
build artifacts that don't exist.

> ### ⛔ BLOCKER discovered 2026-06-09 — repo is mid-restructure, build entrypoint temporarily broken
> While executing W0.1 this session, the working tree was being **actively rewritten by an in-progress
> rename restructure** (`apps/app-shell-next` → `apps/app-shell-app`). Evidence:
> - `git status` shows **2051 changed files** — 1746 `RD` + 158 `R` + 5 `RM` (a staged mass-rename), caught mid-flight.
> - The build orchestrator `scripts/dev/run-root-build.mjs` (reached via the `scripts → services/App-Shell/scripts` symlink) is **absent from the working tree right now**; git tracks it at the *new* path `apps/app-shell-app/platform-ops/scripts/dev/run-root-build.mjs`.
> - `package.json` (rewritten this session) still invokes the **old** `scripts/dev/run-root-build.mjs` path → every `build:*`/`dev:*`/`start` script currently fails with `Module not found`.
>
> **What this means:** builds cannot pass until the rename restructure is finished and committed and
> `package.json`'s script paths are reconciled with the new layout. This is the **owner's in-flight work**
> on branch `cleanup/app-shell-structure` — not a code bug to "fix" from outside (doing so would collide
> with the ~1900 staged renames). **Resolve the restructure first; then re-run W0.1 verification.**
>
> **Verified-good before the tree shifted (hold as the baseline once it settles):** keystone graph break
> is fixed (no transitive-closure warning, all `@wa-aas/*-contracts` in scope); `bun run build:frontend`
> built `front-end` + `app-shell-next` + `crm-tool` **green** (~6m cold); Group-A npm deps (rxjs/sonner/
> chroma-js/…) resolved; remaining malformed `pkg@version` imports are confined to non-scoped
> `apps/sandbox/sandbox-apps` + `apps/game/*` scaffold (not in the turbo build graph).

---

## Inventory — what exists vs. what's net-new (verified this session)

- [x] **Next.js** (Next 16 / React 19) — ✅ live across `apps/**`; per-app `#build` tasks in `turbo.json`.
- [x] **Micronaut** (Kotlin 2.2, Java 21, ExoQuery) — ✅ live in most `services/*/*/build.gradle.kts`.
- [x] **Postgres 16** — ✅ `cold-postgres` in `compose.yaml:24` (+ main/hot tiers, `cold:up`).
- [x] **Redis 7** — ✅ `hot-redis` in `compose.yaml:44` (`hot:up`).
- [x] **Redpanda 24.3** — ✅ already in `compose.yaml:59` + `events:up`/`events:down` scripts.
- [x] **Temporal 1.28** — ⚠️ wired but dormant: 16 `TEMPORAL_*` env vars + outbox/relay knobs at `launch/env/registry.mjs:555-563`; no running worker/server.
- [x] **Ktor** — ⚠️ declared but dormant: `apply false` at `services/App-Shell/model-management/build.gradle.kts:6`.
- [x] **Astro** — ⚠️ POC only: "non-canonical proof of concept; production public runtime is the Next app" (`apps/customer-success/Active/wa-aas/src/astro.config.mjs:6`).
- [x] **Docker Compose** — ⚠️ infra services solid; app services (`backend`/`app-shell`/`project-management`) are inferred "NEEDS REVIEW" scaffolds (`compose.yaml:109-177`).
- [ ] **Go event router** — ❌ greenfield, no `go.mod` anywhere.
- [ ] **Rust** — ❌ greenfield, no `Cargo.toml`.
- [ ] **Zig** — ❌ greenfield, no `build.zig`.
- [ ] **Helm / Terraform / Kubernetes** — ❌ greenfield; only the `micronaut-kubernetes` *library* in a gradle cache, no manifests/charts/tf.

---

## How the turborepo compiles (reference — confirm understanding before touching the build)

- [x] **Entrypoint mapped:** `bun run build` → `scripts/dev/run-root-build.mjs` → `turbo-runner.mjs` → `turbo run build`. Not stock turbo.
- [x] **Orchestration layers identified:** `dev-stack-config.mjs` (scope profiles), `build-workspace.mjs` (cache mode), `preflight-runtime.mjs` (Java check for `backend`/`model-management`).
- [x] **Scope profiles known:** `all` = every managed unit (~14-unit stack); `full` = promoted 4-unit subset (Public Frontend, App Shell, CRM, backend); per-surface profiles (`crm`/`chat`/`finance`/…). Root `build`/`dev`/`start` default to `--scope all`.
- [x] **JVM path known:** `backend` + `model-management` build via Gradle outside turbo's JS pipeline; KSP/Flyway need the WSL-9p relocation (repo memory `backend-build-9p-ksp-relocation`).
- [ ] **Cache levers (W0 Phase 4):** apps forced read-only on `/tmp`, no remote cache despite CI `TURBO_TOKEN`. Flipping apps writable proved 2m27s→10s (repo memory `build-cache-apps-readonly`) — see `CACHE_OPTIMIZATION_REPORT.md`.

---

## Wave 0 — Foundation (astro · next · micronaut · postgres · redis · compose)

**Exit criteria:** `bun run build --scope all` exits 0 · `docker compose up` boots infra **and** app
services without "NEEDS REVIEW" guesswork · one canonical decision on Astro recorded.

### W0.1 — Make the build green (THE blocker — per `SERVER_END_TO_END_STRATEGY.md`)
- [x] **Re-baseline (2026-06-09):** turbo dry-run computes the package graph cleanly — **no "Unable to calculate transitive closures" warning**, all 88 packages in scope incl. every `@wa-aas/*-contracts`. Cold `bun run build:frontend` re-run captured to `/tmp/wa-build.log`.
- [x] **Phase 1 — repair the workspace graph (keystone) — ALREADY RESOLVED:** `apps/app-shell-next/content/landers` (`@wa-aas/content-landers`) is now present in root `bun.lock:133` and visible to `turbo ls`. Group-C transitive-closure break from the report no longer reproduces. _Residual cleanup: stray nested `bun.lock` files under `content/landers`, `content/posts`, `platform/realtime`, `platform/ui`, `contracts/data/{airtable,analytics}` — harmless to the graph but should be removed._
- [x] **Phase 2 — dependencies — Group A resolved (verified 2026-06-09):** the report's missing third-party deps (`rxjs`, `sonner`, `chroma-js`, `@tanstack/react-virtual`, `@remix-run/router`) no longer fail the promoted frontend build. Remaining malformed `pkg@version` import specifiers are **confined to non-build-scoped scaffold** (`apps/sandbox/sandbox-apps` ≈2642 files, `apps/game/*` ≈206 files) — not in the turbo graph, so non-blocking. The 1 hit in `app-shell-next/shell_pages/DesignSystemPage.tsx` is inside a code-sample string, not a real import.
- [ ] **Phase 2b — scaffold hygiene (non-blocking):** the `pkg@version` imports in `apps/sandbox/sandbox-apps` + `apps/game/*` are dead Figma-Make export scaffold; either register+fix them or move them out of `apps/` so they stop tripping greps/lint.
- [~] **Phase 3 — green + boot — BLOCKED by the restructure (see ⛔ above):** `bun run build:frontend` reached **exit 0 / green** for the 3 promoted units ~15 min into the session; minutes later the rename restructure removed the orchestrator from the working tree, so `bun run build`/`start` now fail at the entrypoint. Re-confirm once the restructure settles. `--scope all-apps` (the other ~11 surfaces) was **never exercised green** — still open.
- [ ] **Phase 4 — cache wins (parallel, after green):** apps writable · cache off `/tmp` · stop deleting `.next/cache` · wire remote cache (`CACHE_OPTIMIZATION_REPORT.md`).

### W0.2 — DECISION-W0-A: Astro's fate
- [x] **DECISION RECORDED (recommended; owner may override): keep Astro as a POC — option (b).** Rationale grounded in the code: the Astro surface self-documents as "retained only as a non-canonical proof of concept; the production public runtime is the Next app" (`apps/customer-success/Active/wa-aas/src/astro.config.mjs:6`). It is **not** in any `--scope` build profile and has no deploy path. Running two public-web frameworks without a concrete reason is pure carrying cost. → **Astro is dropped from the W0 production-tech count** and left sandboxed.
- [ ] **Action (owner):** if you instead want to **promote** it (option a), add an Astro build target to `dev-stack-config.mjs` + a compose/deploy path + a `module-catalog.yml` entry. _Otherwise no action — the POC stays as-is._

### W0.3 — Make the compose app-tier real (`DOCKER_WIRING_REPORT.md`)
- [ ] Give `backend` a JDK/Gradle image (or prebuilt jar) — it's JVM/Micronaut but currently points at the Bun `Dockerfile.dev` (`compose.yaml:112-137`).
- [ ] Confirm/repair the inferred `app-shell` and `project-management` build contexts + commands (`compose.yaml:139-177`).
- [ ] Reconcile the `postgres` vs `cold-postgres` naming mismatch (`restart-p0-smoke.mjs` `P0_SERVICES` vs `env/registry.mjs`).
- [ ] `bun run smoke:restart-p0` passes against the booted app-tier.

---

## Wave 1 — Eventing & workflows (redpanda · temporal · ktor · go router) 🔒 W0.1

**Exit criteria:** an event flows producer → redpanda → consumer · one Temporal workflow runs E2E against
a real worker · the Go router consumes/routes a topic · ktor decision recorded.

### W1.1 — Redpanda: wire a real producer/consumer (broker already boots)
- [ ] Freeze the **event schema/contract** first (shared by redpanda + temporal + go router — see W1.4).
- [ ] Add a Micronaut Kafka **producer** on a domain event (backend already references `REDPANDA_BROKERS`, `compose.yaml:129`).
- [ ] Add a Micronaut Kafka **consumer**; verify the intended outbox pattern against `check-backend-action-inventory.mjs` (already greps `Outbox`/`DeadLetter`/`Workflow`).
- [ ] E2E test: produce → consume one event across the bus.

### W1.2 — Temporal: activate the dormant wiring (sequence AFTER W1.1) 🔒 W1.1
- [ ] Add a **Temporal server** to compose.
- [ ] Implement a **worker** + one workflow + activity (transactional-outbox → Temporal relay implied by the existing `TEMPORAL_OUTBOX_*` knobs).
- [ ] Flip `TEMPORAL_ENABLED` / set `TEMPORAL_MODE`, `TEMPORAL_NAMESPACE` (vars already in `registry.mjs:555+`).
- [ ] E2E: one workflow runs start→finish against the real worker.

### W1.3 — Ktor: resolve the `apply false`
- [x] **DECISION RECORDED (recommended; owner may override): drop the dormant Ktor plugin.** It is declared `apply false` in exactly one service (`services/App-Shell/model-management/build.gradle.kts:6`) — i.e. referenced but never applied, so it contributes nothing at runtime today. Every active backend is Micronaut. Carrying a half-declared second JVM framework is confusing dead config. → Remove the alias unless a concrete async/SSE/streaming need for model-management materializes; re-introduce deliberately if/when it does.
- [ ] **Action (owner):** delete the `alias(libs.plugins.ktor) apply false` line (+ the `libs.versions.toml` entry if unused elsewhere), **or** if keeping it, file the specific streaming requirement that justifies Ktor over Micronaut. _Deferred: editing the gradle file now would collide with the in-flight `app-shell-next → app-shell-app` rename (see ⛔)._

### W1.4 — Go event router (the one new service) ❌ greenfield
- [ ] **Spec:** which topics it routes + why Go over a Micronaut consumer (latency / fan-out / protocol bridging). Pin to the **same event schema** as W1.1.
- [ ] Scaffold under `services/` with `go.mod`; register in `module-catalog.yml`; honor `launch/boundaries.yml`.
- [ ] Add a **Go build step** to `run-root-build.mjs` (parallel to the Java preflight).
- [ ] E2E: router consumes a topic and routes correctly.

_Adjacent (same wave, separate effort — `P1_PLAN.md`):_
- [ ] **Track A:** Redis connection pooling for `RedisCommandClient.kt` (mid-read-error eviction invariant; add first tests).
- [ ] **Track B:** move chosen mock/seeded surfaces (finance, success) to live; close legal's missing DB migration.

---

## Wave 2 — Rust hotspot rewrites 🔒 W0+W1 green AND `PERF_BASELINE.md`

**Exit criteria:** a *measured* hotspot shows a real latency/throughput win vs. the JVM baseline, behind a
flag, with the JVM path retained as fallback.

- [x] **HARD PREREQ — substantially satisfied (verified 2026-06-09):** `PERF_BASELINE.md` ships a zero-dep benchmark harness (`scripts/perf/benchmark-hotspots.cjs`) with concrete numbers **and per-candidate Rust verdicts** — e.g. `spreadsheet:formula-parser` is already graded **"RED for Rust (for now)"** (already ~0.004 ms/formula + linear; FFI overhead would erase gains). Measured candidates show 18.7×–68.6× headroom on some JS paths. **Gap:** Kotlin runtime latency is "NOT measured (needs a running stack)" — so JVM-side hotspots remain unprofiled until W0/W1 boot a stack.
- [ ] Shortlist remaining candidates *to measure on a running stack*: hand-rolled RESP/Redis client (`RedisCommandClient.kt`, hot rate-limit path), event serialization/routing, CPU-bound pipeline transforms. (JS-side candidates already profiled — read the verdict table in `PERF_BASELINE.md` before picking.)
- [ ] **Pick integration shape per hotspot:** (a) sidecar over existing contracts [lowest-risk, recommended default] · (b) native lib via JNI/UniFFI from Micronaut [fastest in-process, couples build+ABI] · (c) standalone worker.
- [ ] Scaffold `Cargo.toml` + add a cargo build step to the orchestrator + `module-catalog.yml` entry.
- [ ] Implement behind a flag; benchmark vs. JVM baseline; keep JVM fallback path.

---

## Wave 3 — Edge & IaC (zig · helm · terraform · kubernetes) 🔒 W0–W2

**Exit criteria:** `terraform apply` stands up the cluster · `helm install` deploys the stack · one service
serves production traffic from k8s · a documented rollback to the VM exists. (Today = single Linode VM +
systemd + Caddy + Cloudflare Tunnel — W3 is a deployment-model change, not just new tools.)

### W3.1 — Terraform (cluster + managed deps)
- [ ] Provision the cluster + managed Postgres/Redis (directly addresses the P0 backup/observability risks in `TECH_STACK_IMPROVEMENT_CHECKLIST.md`).
- [ ] `terraform apply` stands up infra reproducibly; state stored off-host.

### W3.2 — Kubernetes + Helm 🔒 W3.1 + W0.3 (real container images)
- [ ] Every service has a real container image (the W0.3 JDK-image fix is the prerequisite).
- [ ] Author Helm charts per service; `helm install` deploys the stack.
- [ ] Migrate one service to serve production traffic from k8s; document VM rollback.
- [ ] **Note:** k8s obsoletes the inferred compose app-tier — don't over-polish W0.3 compose app services beyond local-dev needs.

### W3.3 — Zig CLI / edge agents (parallel, independent of IaC)
- [ ] **Spec what the edge agent does** (edge compute? a fast CLI replacing Bun scripts?) before picking Zig over the Go/Rust already in-tree — three systems languages is a real maintenance tax; justify each.
- [ ] Scaffold `build.zig`; register in `module-catalog.yml`; add a build step.
- [ ] Pilot one agent independently of W3.1/W3.2.

---

## Critical path (what unblocks what)

```
W0 build-green ──┬─► W0.3 compose app-tier ──► W1.1 redpanda producer/consumer
                 │                                   │
                 └─► W0.4 cache wins (parallel)      ├─► W1.2 temporal worker (after redpanda)
                                                     ├─► W1.4 go router (after event contract frozen)
                                                     └─► W1.3 ktor decision (independent)
                                                           │
                       PERF_BASELINE (must exist) ─────────┴─► W2 rust (only measured hotspots)
                                                                    │
                                            W0.3 JDK images ────────┴─► W3 helm/terraform/k8s
                                                                           (zig parallel, independent)
```

---

## Companion reports (don't re-derive — read these)
- Build green: `SERVER_END_TO_END_STRATEGY.md`, `BUILD_ALL_STACK_CHECKLIST.md`, `CACHE_OPTIMIZATION_REPORT.md`
- Stack context: `WA_AAS_TECH_STACK_ASSESSMENT.md`, `TECH_STACK_IMPROVEMENT_CHECKLIST.md` (P0–P3 *risk* axis)
- W1 adjacent: `P1_PLAN.md` (Redis pooling, mock→live surfaces)
- Compose: `DOCKER_WIRING_REPORT.md`
- W2 gate: `PERF_BASELINE.md`
- Servers: `SERVER_FIX_CHECKLIST.md`, `SERVERS_CONTROL_PLANE_CHECKLIST.md`
