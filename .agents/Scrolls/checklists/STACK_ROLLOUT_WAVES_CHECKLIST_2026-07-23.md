---
status: active
source-report: .agents/reports/platform-and-devops/STACK_ROLLOUT_WAVES.md
source-basename: STACK_ROLLOUT_WAVES.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/STACK_ROLLOUT_WAVES_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# STACK_ROLLOUT_WAVES — execution checklist

Source report: `STACK_ROLLOUT_WAVES.md` (`.agents/reports/platform-and-devops/STACK_ROLLOUT_WAVES.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Stack Rollout Waves — W0 → W3 (Checklist) — sections: Progress dashboard; Inventory — what exists vs. what's net-new (verified this session); How the turborepo compiles (reference — confirm understanding before touching the build); Wave 0 — Foundation (astro · next · micronaut · postgres · redis · compose); Wave 1 — Eventing & workflows (redpanda · temporal · ktor · go router) 🔒 W0.1; Wave 2 — Rust hotspot rewrites 🔒 W0+W1 green AND PERF_BASELINE.md; Wave 3 — Edge & IaC (zig · helm · terraform · kubernetes) 🔒 W0–W2; Critical path (what unblocks what).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/STACK_ROLLOUT_WAVES.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] **Go event router** — ❌ greenfield, no `go.mod` anywhere.
- [ ] **Rust** — ❌ greenfield, no `Cargo.toml`.
- [ ] **Zig** — ❌ greenfield, no `build.zig`.
- [ ] **Helm / Terraform / Kubernetes** — ❌ greenfield; only the `micronaut-kubernetes` *library* in a gradle cache, no manifests/charts/tf.
- [ ] **Cache levers (W0 Phase 4):** apps forced read-only on `/tmp`, no remote cache despite CI `TURBO_TOKEN`. Flipping apps writable proved 2m27s→10s (repo memory `build-cache-apps-readonly`) — see `CACHE_OPTIMIZATION_REPORT.md`.
- [ ] **Phase 2b — scaffold hygiene (non-blocking):** the `pkg@version` imports in `apps/sandbox/sandbox-apps` + `apps/game/*` are dead Figma-Make export scaffold; either register+fix them or move them out of `apps/` so they stop tripping greps/lint.
- [ ] **Phase 3 — green + boot — BLOCKED by the restructure (see ⛔ above):** `bun run build:frontend` reached **exit 0 / green** for the 3 promoted units ~15 min into the session; minutes later the rename restructure removed the orchestrator from the working tree, so `bun run build`/`start` now fail at the entrypoint. Re-confirm once the restructure settles. `--scope all-apps` (the other ~11 surfaces) was **never exercised green** — still open.
- [ ] **Phase 4 — cache wins (parallel, after green):** apps writable · cache off `/tmp` · stop deleting `.next/cache` · wire remote cache (`CACHE_OPTIMIZATION_REPORT.md`).
- [ ] **Action (owner):** if you instead want to **promote** it (option a), add an Astro build target to `dev-stack-config.mjs` + a compose/deploy path + a `module-catalog.yml` entry. _Otherwise no action — the POC stays as-is._
- [ ] Give `backend` a JDK/Gradle image (or prebuilt jar) — it's JVM/Micronaut but currently points at the Bun `Dockerfile.dev` (`compose.yaml:112-137`).
- [ ] Confirm/repair the inferred `app-shell` and `project-management` build contexts + commands (`compose.yaml:139-177`).
- [ ] Reconcile the `postgres` vs `cold-postgres` naming mismatch (`restart-p0-smoke.mjs` `P0_SERVICES` vs `env/registry.mjs`).
- [ ] `bun run smoke:restart-p0` passes against the booted app-tier.
- [ ] Freeze the **event schema/contract** first (shared by redpanda + temporal + go router — see W1.4).
- [ ] Add a Micronaut Kafka **producer** on a domain event (backend already references `REDPANDA_BROKERS`, `compose.yaml:129`).
- [ ] Add a Micronaut Kafka **consumer**; verify the intended outbox pattern against `check-backend-action-inventory.mjs` (already greps `Outbox`/`DeadLetter`/`Workflow`).
- [ ] E2E test: produce → consume one event across the bus.
- [ ] Add a **Temporal server** to compose.
- [ ] Implement a **worker** + one workflow + activity (transactional-outbox → Temporal relay implied by the existing `TEMPORAL_OUTBOX_*` knobs).
- [ ] Flip `TEMPORAL_ENABLED` / set `TEMPORAL_MODE`, `TEMPORAL_NAMESPACE` (vars already in `registry.mjs:555+`).
- [ ] E2E: one workflow runs start→finish against the real worker.
- [ ] **Action (owner):** delete the `alias(libs.plugins.ktor) apply false` line (+ the `libs.versions.toml` entry if unused elsewhere), **or** if keeping it, file the specific streaming requirement that justifies Ktor over Micronaut. _Deferred: editing the gradle file now would collide with the in-flight `app-shell-next → app-shell-app` rename (see ⛔)._
- [ ] **Spec:** which topics it routes + why Go over a Micronaut consumer (latency / fan-out / protocol bridging). Pin to the **same event schema** as W1.1.
- [ ] Scaffold under `services/` with `go.mod`; register in `module-catalog.yml`; honor `launch/boundaries.yml`.
- [ ] Add a **Go build step** to `run-root-build.mjs` (parallel to the Java preflight).
- [ ] E2E: router consumes a topic and routes correctly.
- [ ] **Track A:** Redis connection pooling for `RedisCommandClient.kt` (mid-read-error eviction invariant; add first tests).
- [ ] **Track B:** move chosen mock/seeded surfaces (finance, success) to live; close legal's missing DB migration.
- [ ] Shortlist remaining candidates *to measure on a running stack*: hand-rolled RESP/Redis client (`RedisCommandClient.kt`, hot rate-limit path), event serialization/routing, CPU-bound pipeline transforms. (JS-side candidates already profiled — read the verdict table in `PERF_BASELINE.md` before picking.)
- [ ] **Pick integration shape per hotspot:** (a) sidecar over existing contracts [lowest-risk, recommended default] · (b) native lib via JNI/UniFFI from Micronaut [fastest in-process, couples build+ABI] · (c) standalone worker.

### Phase 3 — Companion reports (don't re-derive — read these)

- [ ] Assess & close: Build green: `SERVER_END_TO_END_STRATEGY.md`, `BUILD_ALL_STACK_CHECKLIST.md`, `CACHE_OPTIMIZATION_REPORT.md`
- [ ] Assess & close: Stack context: `WA_AAS_TECH_STACK_ASSESSMENT.md`, `TECH_STACK_IMPROVEMENT_CHECKLIST.md` (P0–P3 *risk* axis)
- [ ] Assess & close: W1 adjacent: `P1_PLAN.md` (Redis pooling, mock→live surfaces)
- [ ] Assess & close: Compose: `DOCKER_WIRING_REPORT.md`
- [ ] Assess & close: W2 gate: `PERF_BASELINE.md`
- [ ] Assess & close: Servers: `SERVER_FIX_CHECKLIST.md`, `SERVERS_CONTROL_PLANE_CHECKLIST.md`

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/STACK_ROLLOUT_WAVES.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
