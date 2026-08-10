---
status: active
source-report: .agents/reports/strategy-and-assessments/AI-NATIVE-OS-PHASE-SPEC.md
source-basename: AI-NATIVE-OS-PHASE-SPEC.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11
queued-from: .agents/Scrolls/checklists-queue/AI_NATIVE_OS_PHASE_SPEC_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# AI_NATIVE_OS_PHASE_SPEC — execution checklist

Source report: `AI-NATIVE-OS-PHASE-SPEC.md` (`.agents/reports/strategy-and-assessments/AI-NATIVE-OS-PHASE-SPEC.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** AI-Native OS — Phased Implementation Spec — sections: How to read this spec; Phase 0 — Promote the contract (the PCB); Phase 1 — Minimal scheduler + process table; Phase 2 — Router + durable handoffs; Phase 3 — Memory manager (context paging); Phase 4 — QA gate as a protection ring; Phase 5 — Model/driver policy + budgets (the real scheduler); Phase 6 — Clients at parity.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/AI-NATIVE-OS-PHASE-SPEC.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — How to read this spec

- [ ] Assess & close: **Goal** — the one capability the phase adds.
- [ ] Assess & close: **Why now** — what earlier phase it depends on and why this order.
- [ ] Assess & close: **Deliverables** — concrete files/modules, with real target paths.
- [ ] Assess & close: **Contracts/data** — the schemas or interfaces introduced or changed.
- [ ] Assess & close: **Boundaries** — which `boundaries.yml` rules apply.
- [ ] Assess & close: **Verification** — the smallest checks that prove it works.
- [ ] Assess & close: **Exit criteria** — the binary "done" test.
- [ ] Assess & close: **Home of the kernel:** a new backend runtime at `services/App-Shell/agent-runtime/` (Kotlin/Micronaut, matching the App-Shell gateway stack). It is registered in `launch/module-catalog.yml` as a `service` and added to `launch/architecture-map.yml` ownership.

### Phase 3 — Phase 0 — Promote the contract (the PCB)

- [ ] Assess & close: New contract package `apps/app-shell-app/contracts/platform/agent-runtime/` containing the PCB schema and the work-request/envelope types.
- [ ] Assess & close: Generated TS + Kotlin bindings via the existing contract generator pipeline (same one that produces `contracts/platform/*`).
- [ ] Assess & close: Migrate `services/App-Shell/memory/common-agent-output.schema.json` to *reference* the new envelope rather than duplicate it (keep a back-compat alias so existing memory consumers don't break).

### Phase 4 — Phase 1 — Minimal scheduler + process table

- [ ] Assess & close: `services/App-Shell/agent-runtime/` service skeleton (Micronaut app, health endpoint, registered in the launcher's `dev-stack-config.mjs` as a unit + a launch profile entry so it boots).
- [ ] Assess & close: `SchedulerController` — exposes `POST /backend/agent-runtime/runs` (the syscall), validated against the `WorkRequest` contract.
- [ ] Assess & close: `RunStore` — Postgres-backed process table persisting `AgentRun` rows (reuse the warm Postgres from `launch/compose.yaml`; new Flyway migration via the `db-change` flow).
- [ ] Assess & close: `AgentInvoker` — adapter that calls `ChatToolRunService` (`services/chat/chat-gateway/.../tools/`) to actually run the agent's LLM step, then writes the envelope back to the PCB.
- [ ] Assess & close: Audit hook reusing the pattern in `ChatToolRunAudit.kt`.

### Phase 5 — Phase 2 — Router + durable handoffs

- [ ] Assess & close: `HandoffRouter` — reads a completed run's envelope; if `recommended_next_agent` is set and the job budget allows, emits a `RunRequested` event.
- [ ] Assess & close: Wire `RunRequested`/`RunCompleted` into the **existing** outbox→Temporal path (`PlatformEventWorkflowOutboxBridge.kt`, `PlatformEventTemporalWorkflowRouter.kt`). A Temporal workflow per *job* owns the run tree, giving crash-recovery and replay for free.
- [ ] Assess & close: `JobController` — `GET /backend/agent-runtime/jobs/{id}` returns the run tree (status of every run).
- [ ] Assess & close: Cycle/again guard: max depth + visited-role tracking so pods can't loop forever.

### Phase 6 — Phase 3 — Memory manager (context paging)

- [ ] Assess & close: `ContextManager` in the kernel — given an `AgentRun`, builds a context packet from: (a) the job's prior run envelopes (decisions/blockers/artifacts), (b) targeted retrieval from `services/App-Shell/memory/` (the v1 retrieval-request/context-packet schemas already exist), (c) relevant `.agents/` KB slices resolved by role.
- [ ] Assess & close: A retrieval policy per agent role (declarative table: which memory namespaces + KB paths a role may page in).
- [ ] Assess & close: Replace the Phase 1 `AgentInvoker` "pass the raw input" behavior with "pass the assembled packet."
- [ ] Assess & close: Eviction/summarization: when a packet exceeds a role's window budget, summarize older run artifacts rather than truncate blindly.

### Phase 7 — Phase 4 — QA gate as a protection ring

- [ ] Assess & close: `QaGateService` — a kernel-owned step the router invokes on any run whose output is destined for a client (job result or external-effect run).
- [ ] Assess & close: Verdict contract: `{ passed, failing_dimensions[], evidence[], remediation_hint }`. On fail, the router either spawns a remediation run (loops back to the producing role with the verdict as context) or marks the job `rejected`.
- [ ] Assess & close: Release path: a run's `output_envelope` is only exposed via `JobController`/result webhook **after** a passing verdict; pre-gate envelopes are internal-only.
- [ ] Assess & close: Configurable gate strictness per `client_kind` (e.g. external webhook = strict, internal agent-to-agent = lighter).

### Phase 8 — Phase 5 — Model/driver policy + budgets (the real scheduler)

- [ ] Assess & close: `ModelPolicy` — a declarative table (config, not code) mapping `agent_role` × task signal → model tier (cheap model for mechanical steps, strong model for synthesis/QA). Drivers (Claude/Codex/Gemini/Grok/on-prem from `.agents/models/`) sit behind the existing tool bridge; policy picks the driver. **No opaque learned router** — keep it inspectable.
- [ ] Assess & close: `BudgetEnforcer` — debits `spent` against `budget` on every run; when a job exceeds budget, the scheduler preempts pending runs (`status = preempted`) and returns a partial result with a clear reason.
- [ ] Assess & close: Run queue + concurrency limits per `client_kind` so a runaway agent job can't starve human requests.
- [ ] Assess & close: Cost/usage emitted to `services/App-Shell/platform/observability/` (structured logs already define the required fields).

### Phase 9 — Phase 6 — Clients at parity

- [ ] Assess & close: **Cron client:** a scheduled trigger (via the repo's schedule/cron facility) that submits `WorkRequest{client_kind: cron}`.
- [ ] Assess & close: **Webhook client:** an inbound endpoint that maps external events to `WorkRequest{client_kind: webhook}` (reuse the external-MCP-handler driver for shape translation).
- [ ] Assess & close: **Agent-to-agent client:** a kernel-internal capability letting a running agent submit a *sibling* job (distinct from a handoff child) — e.g. a long-running agent kicking off background research. Subject to the same budgets/gate.
- [ ] Assess & close: A single `ClientGateway` that all four entry points funnel through, so admission control / rate limits / `client_kind` budgets are enforced in one place.
- [ ] Assess & close: Per-`client_kind` quotas and priority (human interactive > webhook > cron > background agent) wired into the Phase 5 queue.

### Phase 10 — Cross-phase concerns

- [ ] Assess & close: Kernel as a coordination chokepoint → keep the scheduler stateless over a persisted process table; lean on Temporal for durability.
- [ ] Assess & close: Routing policy is the hard part → declarative + inspectable from Phase 5; resist a learned router until observability justifies it.
- [ ] Assess & close: Runaway cost once agents spawn agents → the `budget` field exists from Phase 0; enforcement lands in Phase 5 *before* client parity in Phase 6.
- [ ] Assess & close: Metaphor over-fit → OS primitives are the organizing lens, dropped where they stop helping. The win is "agents as first-class scheduled processes," not cosplay.

### Phase 11 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/AI-NATIVE-OS-PHASE-SPEC.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
