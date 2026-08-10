# AI-Native OS — Phased Implementation Spec

**Date:** 2026-06-17
**Status:** Implementation spec (companion to `AI-NATIVE-OS-ARCHITECTURE.md`)
**Scope:** Detailed, buildable spec for all 7 phases of the Agent Orchestration Runtime (AOR) — the "kernel." Each phase ships something usable, lives inside `services/**`, respects `launch/boundaries.yml`, and is independently verifiable.

---

## How to read this spec

The architecture doc (`AI-NATIVE-OS-ARCHITECTURE.md`) makes the case that this repo is already OS-shaped and is missing exactly one primitive: a runtime that schedules **agents as first-class processes.** This document specs how to build it, phase by phase.

Each phase below has the same shape:

- **Goal** — the one capability the phase adds.
- **Why now** — what earlier phase it depends on and why this order.
- **Deliverables** — concrete files/modules, with real target paths.
- **Contracts/data** — the schemas or interfaces introduced or changed.
- **Boundaries** — which `boundaries.yml` rules apply.
- **Verification** — the smallest checks that prove it works.
- **Exit criteria** — the binary "done" test.

### Conventions used throughout

- **Home of the kernel:** a new backend runtime at `services/App-Shell/agent-runtime/` (Kotlin/Micronaut, matching the App-Shell gateway stack). It is registered in `launch/module-catalog.yml` as a `service` and added to `launch/architecture-map.yml` ownership.
- **The syscall surface:** all client→kernel calls go through generated contracts under `apps/app-shell-app/contracts/platform/agent-runtime/`. App surfaces never import the runtime service directly (boundary: `apps/** must not import services/**`).
- **The driver bridge:** the kernel invokes models/tools through the existing `ChatToolRunService` path in `services/chat/chat-gateway/src/main/kotlin/chat/gateway/tools/`. We do not call providers directly from the kernel.
- **The bus:** durable handoffs ride the existing `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/` outbox→Temporal path. We add no new transport.
- **Naming:** a **run** = one scheduled agent execution. A **PCB** (process control block) = the durable record of a run. A **job** = a tree of runs descending from one client request.

---

## Phase 0 — Promote the contract (the PCB)

**Goal.** Turn the existing handoff convention into a kernel-owned, generated, authoritative **process control block** contract. No runtime behavior changes — this is the data foundation everything else binds to.

**Why now.** Every later phase reads/writes the run record. If its shape is settled and generated first, phases 1–6 never churn it. Getting the budget field in *now* (even unused) avoids a painful retrofit in Phase 5.

**Deliverables.**
- New contract package `apps/app-shell-app/contracts/platform/agent-runtime/` containing the PCB schema and the work-request/envelope types.
- Generated TS + Kotlin bindings via the existing contract generator pipeline (same one that produces `contracts/platform/*`).
- Migrate `services/App-Shell/memory/common-agent-output.schema.json` to *reference* the new envelope rather than duplicate it (keep a back-compat alias so existing memory consumers don't break).

**Contracts/data.** The PCB (`AgentRun`):

| Field | Type | Notes |
| --- | --- | --- |
| `run_id` | string (uuid) | primary key |
| `job_id` | string (uuid) | groups a tree of runs |
| `parent_run_id` | string? | null for root runs |
| `agent_role` | string | matches a pod role in the swarm manifests |
| `model` | string? | resolved in Phase 5; null = default |
| `status` | enum | `queued`/`running`/`succeeded`/`failed`/`rejected`/`preempted` |
| `input_context_ref` | string | pointer into memory service, not inline blob |
| `output_envelope` | object? | the existing `common-agent-output` shape |
| `budget` | object | `{ max_tokens, max_wall_ms, max_usd }` — carried now, enforced Phase 5 |
| `spent` | object | `{ tokens, wall_ms, usd }` |
| `created_at`/`updated_at` | timestamp | |

`WorkRequest` (client→kernel): `{ intent, context_ref?, requested_role?, budget?, client_kind }` where `client_kind ∈ {human, cron, webhook, agent}`.

**Boundaries.** Contracts layer only; no service code. `domains/**` stays pure — the PCB is a contract, not a domain model.

**Verification.** `bun run check-types` (generated bindings compile), contract audit, and a snapshot test that the old `common-agent-output` consumers still type-check against the alias.

**Exit criteria.** A `WorkRequest` and `AgentRun` can be constructed and serialized in both TS and Kotlin; existing memory-service consumers compile unchanged.

---

## Phase 1 — Minimal scheduler + process table

**Goal.** Accept a `WorkRequest`, persist a single `AgentRun`, invoke **one** agent role synchronously through the existing tool bridge, persist the envelope, return it. Single-step, no handoffs, no queue.

**Why now.** Proves the full syscall path (contract → kernel → driver → memory) end-to-end with the least possible machinery. Everything later is "more than this."

**Deliverables.**
- `services/App-Shell/agent-runtime/` service skeleton (Micronaut app, health endpoint, registered in the launcher's `dev-stack-config.mjs` as a unit + a launch profile entry so it boots).
- `SchedulerController` — exposes `POST /backend/agent-runtime/runs` (the syscall), validated against the `WorkRequest` contract.
- `RunStore` — Postgres-backed process table persisting `AgentRun` rows (reuse the warm Postgres from `launch/compose.yaml`; new Flyway migration via the `db-change` flow).
- `AgentInvoker` — adapter that calls `ChatToolRunService` (`services/chat/chat-gateway/.../tools/`) to actually run the agent's LLM step, then writes the envelope back to the PCB.
- Audit hook reusing the pattern in `ChatToolRunAudit.kt`.

**Contracts/data.** No new contracts (uses Phase 0). One new DB table `agent_runs` + migration.

**Boundaries.** Kernel is in `services/**`; the UI calls it via the generated client only. The kernel→tool call stays within `services/**` (service-to-service is allowed). Add the new service to `launch/boundaries.yml` ownership if it needs an explicit entry.

**Verification.** `bun run check-types`, `check:repo-structure`, the `db-change` migration guards, and an integration test: submit a `WorkRequest`, assert a `succeeded` `AgentRun` with a populated envelope comes back.

**Exit criteria.** One real agent role runs end-to-end via an HTTP call and leaves a durable, auditable `AgentRun` row. No handoffs yet.

---

## Phase 2 — Router + durable handoffs

**Goal.** Make multi-agent pods actually *execute*. When a run finishes with `recommended_next_agent`, the router spawns a child run, threading the artifact forward — over the existing durable bus, so a job survives a crash and is replayable.

**Why now.** This is the first phase that delivers the headline capability (the swarm manifests stop being inert markdown). It depends on Phase 1's run lifecycle and Phase 0's parent/child fields.

**Deliverables.**
- `HandoffRouter` — reads a completed run's envelope; if `recommended_next_agent` is set and the job budget allows, emits a `RunRequested` event.
- Wire `RunRequested`/`RunCompleted` into the **existing** outbox→Temporal path (`PlatformEventWorkflowOutboxBridge.kt`, `PlatformEventTemporalWorkflowRouter.kt`). A Temporal workflow per *job* owns the run tree, giving crash-recovery and replay for free.
- `JobController` — `GET /backend/agent-runtime/jobs/{id}` returns the run tree (status of every run).
- Cycle/again guard: max depth + visited-role tracking so pods can't loop forever.

**Contracts/data.** Add `RunRequested`/`RunCompleted` to the platform event catalog (`PlatformEventCatalog.kt`). No PCB change (parent/child already in Phase 0).

**Boundaries.** Events ride the App-Shell event layer; no new transport. Pods remain userland roles; the router (kernel) decides spawning.

**Verification.** Integration test: a 3-agent pod (research → production → qa from the swarm manifest) runs to completion as a job; kill the process mid-job and assert Temporal replays it to completion. Boundary + type checks.

**Exit criteria.** A multi-agent job executes from the manifest, is observable as a run tree, and is crash-recoverable.

---

## Phase 3 — Memory manager (context paging)

**Goal.** The AI analog of virtual memory. The kernel assembles each run's `input_context_ref` working set from the memory service + `.agents/` knowledge base, so agents stop re-reading the whole repo. This is the primary cost/latency lever.

**Why now.** Once jobs spawn many runs (Phase 2), per-run context cost dominates. Centralizing context assembly is where the savings are, and it needs the run tree to know what's relevant.

**Deliverables.**
- `ContextManager` in the kernel — given an `AgentRun`, builds a context packet from: (a) the job's prior run envelopes (decisions/blockers/artifacts), (b) targeted retrieval from `services/App-Shell/memory/` (the v1 retrieval-request/context-packet schemas already exist), (c) relevant `.agents/` KB slices resolved by role.
- A retrieval policy per agent role (declarative table: which memory namespaces + KB paths a role may page in).
- Replace the Phase 1 `AgentInvoker` "pass the raw input" behavior with "pass the assembled packet."
- Eviction/summarization: when a packet exceeds a role's window budget, summarize older run artifacts rather than truncate blindly.

**Contracts/data.** Formalize `ContextPacket` + `RetrievalRequest` as generated contracts (promote the existing memory-service v1 schemas). PCB `input_context_ref` now points at a packet.

**Boundaries.** Memory service is the system-of-record; the kernel reads through its API. `.agents/` is read-only context (never written by the runtime).

**Verification.** Measure tokens-per-job before/after on the Phase 2 pod test; assert a meaningful reduction and that QA-relevant facts still reach the qa role. Type + contract checks.

**Exit criteria.** Agents receive assembled working sets, not whole-repo reads; measured token-per-job drops with no loss of needed context.

---

## Phase 4 — QA gate as a protection ring

**Goal.** Make quality structural: no agent output reaches a client until the QA gate (goal/constraint/assumption/factual/dependency alignment) passes. The **router** releases output, so the gate is unbypassable by construction.

**Why now.** With multi-agent jobs (Phase 2) producing real artifacts (Phase 3), uncontrolled output to clients is the biggest correctness risk. The gate belongs before any client-facing release path.

**Deliverables.**
- `QaGateService` — a kernel-owned step the router invokes on any run whose output is destined for a client (job result or external-effect run).
- Verdict contract: `{ passed, failing_dimensions[], evidence[], remediation_hint }`. On fail, the router either spawns a remediation run (loops back to the producing role with the verdict as context) or marks the job `rejected`.
- Release path: a run's `output_envelope` is only exposed via `JobController`/result webhook **after** a passing verdict; pre-gate envelopes are internal-only.
- Configurable gate strictness per `client_kind` (e.g. external webhook = strict, internal agent-to-agent = lighter).

**Contracts/data.** `QaVerdict` contract. PCB gains `gate_verdict` (nullable).

**Boundaries.** The gate is a kernel service; product/pod agents cannot call the release path themselves — only the router can. This is the kernel/userland privilege boundary.

**Verification.** Test that a deliberately bad agent output is blocked and triggers remediation; assert no path exposes a pre-gate envelope to a client. Negative test: attempt direct release from a pod role and confirm it's impossible.

**Exit criteria.** Every client-facing output carries a passing `QaVerdict`; bypass is structurally impossible.

---

## Phase 5 — Model/driver policy + budgets (the real scheduler)

**Goal.** Turn the placeholder scheduler into a real one: declarative role→model-tier routing, per-run and per-job token/$/time budgets, and preemption when budgets are exceeded.

**Why now.** Once jobs can sprawl (Phase 2) and remediation loops exist (Phase 4), cost can run away. Budgets and model-tier policy are the control plane that makes the system operable at scale.

**Deliverables.**
- `ModelPolicy` — a declarative table (config, not code) mapping `agent_role` × task signal → model tier (cheap model for mechanical steps, strong model for synthesis/QA). Drivers (Claude/Codex/Gemini/Grok/on-prem from `.agents/models/`) sit behind the existing tool bridge; policy picks the driver. **No opaque learned router** — keep it inspectable.
- `BudgetEnforcer` — debits `spent` against `budget` on every run; when a job exceeds budget, the scheduler preempts pending runs (`status = preempted`) and returns a partial result with a clear reason.
- Run queue + concurrency limits per `client_kind` so a runaway agent job can't starve human requests.
- Cost/usage emitted to `services/App-Shell/platform/observability/` (structured logs already define the required fields).

**Contracts/data.** `ModelPolicy` config schema; PCB `budget`/`spent`/`model` now actively used. Add usage events to the observability stream.

**Boundaries.** Policy is config under the runtime's ownership; drivers stay behind the tool bridge. Observability via the existing platform observability layer.

**Verification.** Test: a job with a low budget preempts cleanly with a partial result and a logged reason; assert model-tier routing picks the cheap tier for a mechanical role and the strong tier for qa. Confirm usage shows up in structured logs with `trace_id`.

**Exit criteria.** Jobs run under enforced budgets with declarative, inspectable model routing; cost/usage is observable; runaway jobs are preempted, not unbounded.

---

## Phase 6 — Clients at parity

**Goal.** Expose the *same* submit-work syscall to cron/schedule, inbound webhooks, and agent-to-agent calls — not just the human UI. This is the literal payoff of "built for AI": the human GUI becomes one peripheral among equal clients.

**Why now.** Only safe once budgets (Phase 5) and the QA gate (Phase 4) exist — opening non-human entry points without those is how an AI system runs away or ships bad output. Parity comes last by design.

**Deliverables.**
- **Cron client:** a scheduled trigger (via the repo's schedule/cron facility) that submits `WorkRequest{client_kind: cron}`.
- **Webhook client:** an inbound endpoint that maps external events to `WorkRequest{client_kind: webhook}` (reuse the external-MCP-handler driver for shape translation).
- **Agent-to-agent client:** a kernel-internal capability letting a running agent submit a *sibling* job (distinct from a handoff child) — e.g. a long-running agent kicking off background research. Subject to the same budgets/gate.
- A single `ClientGateway` that all four entry points funnel through, so admission control / rate limits / `client_kind` budgets are enforced in one place.
- Per-`client_kind` quotas and priority (human interactive > webhook > cron > background agent) wired into the Phase 5 queue.

**Contracts/data.** No new PCB fields; `client_kind` (Phase 0) now fully exercised. Quota/priority config per client kind.

**Boundaries.** All entry points use the generated contract; none import the runtime internals. External-facing webhook ingress respects the security/secrets rules (`security-secrets` skill) — authenticate before admission.

**Verification.** Test each client kind submits and completes a job under the gate + budgets; assert human-interactive priority preempts background agent work under contention. Security review of the webhook ingress.

**Exit criteria.** A cron trigger, an inbound webhook, an agent-initiated job, and a human request all enter the *same* scheduler, are admission-controlled by `client_kind`, and are gated + budgeted identically. The OS is "built for AI": agents are first-class scheduled processes and the human UI is one client among many.

---

## Cross-phase concerns

**Sequencing rationale (one line).** Data shape (0) → prove the path (1) → durable multi-agent (2) → make it affordable (3) → make it correct (4) → make it operable (5) → open it to non-human clients (6). Correctness and budgets (4,5) deliberately precede client parity (6) so the system is never both autonomous and ungoverned.

**Verification ladder (applies every phase).** `bun run lint` → `bun run check-types` → `bun run check:repo-structure` → boundary guards → phase integration test → (when schema touched) `db-change` migration guards. Widen to `qa:fast` when contracts/routing change. Per the `verify` skill, treat a green that doesn't exercise the new path as a lie.

**Boundaries are non-negotiable.** Every phase keeps: `apps/** ↛ services/**` (UI uses generated contracts), `domains/**` pure, drivers behind the tool bridge, `.agents/` read-only to the runtime. An AI-OS that breaks the repo's own boundary rules is self-defeating.

**Documentation per phase.** Update the nearest README + `launch/module-catalog.yml`/`architecture-map.yml`; add an ADR for the boundary/runtime decision; run `bun run memory:refresh`; update guardrail flags (`update-guardrail-flag`) when enforcement wiring changes.

**Risks carried across phases.**
- Kernel as a coordination chokepoint → keep the scheduler stateless over a persisted process table; lean on Temporal for durability.
- Routing policy is the hard part → declarative + inspectable from Phase 5; resist a learned router until observability justifies it.
- Runaway cost once agents spawn agents → the `budget` field exists from Phase 0; enforcement lands in Phase 5 *before* client parity in Phase 6.
- Metaphor over-fit → OS primitives are the organizing lens, dropped where they stop helping. The win is "agents as first-class scheduled processes," not cosplay.

---

## Phase summary table

| Phase | Capability added | Key new component | Depends on | Exit test |
| --- | --- | --- | --- | --- |
| 0 | PCB contract | `contracts/platform/agent-runtime/` | — | WorkRequest/AgentRun serialize in TS+Kotlin |
| 1 | Single-step scheduler + process table | `agent-runtime` service, `RunStore` | 0 | One agent runs end-to-end, durable run row |
| 2 | Durable multi-agent handoffs | `HandoffRouter` + Temporal job workflow | 1 | Pod job completes + crash-replays |
| 3 | Context paging | `ContextManager` | 2 | Token/job drops, no context loss |
| 4 | QA gate (protection ring) | `QaGateService` | 2,3 | Every client output gated, bypass impossible |
| 5 | Budgets + model policy | `ModelPolicy`, `BudgetEnforcer` | 2,4 | Budget-preempted job, inspectable routing |
| 6 | Client parity | `ClientGateway` (cron/webhook/agent) | 4,5 | 4 client kinds, same scheduler + gate + budgets |
