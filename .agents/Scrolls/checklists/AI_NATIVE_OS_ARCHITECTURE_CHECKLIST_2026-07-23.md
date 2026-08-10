---
status: active
source-report: .agents/reports/strategy-and-assessments/AI-NATIVE-OS-ARCHITECTURE.md
source-basename: AI-NATIVE-OS-ARCHITECTURE.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/AI_NATIVE_OS_ARCHITECTURE_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# AI_NATIVE_OS_ARCHITECTURE — execution checklist

Source report: `AI-NATIVE-OS-ARCHITECTURE.md` (`.agents/reports/strategy-and-assessments/AI-NATIVE-OS-ARCHITECTURE.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** An AI-Native Operating System — Architecture — sections: Interpretation (one line); The thesis; What already exists — the OS primitive map; The missing kernel: the Agent Orchestration Runtime (AOR); Architecture at a glance; What makes it "next level" (vs. today's stack); Phased path: spec → runtime; Risks / honest caveats.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/AI-NATIVE-OS-ARCHITECTURE.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — The missing kernel: the Agent Orchestration Runtime (AOR)

- [ ] Assess & close: **Scheduler** — accepts work from any client (human, cron, webhook, another agent), resolves *which agent role* (from the pod spec) and *which model* should run it, places it on a run queue, and respects concurrency/cost budgets. This is where today's manual "pick an agent in the prompt" becomes a runtime decision.
- [ ] Assess & close: **Process model (the agent "PCB")** — every run is a durable record: id, parent run, agent role, model, input context packet, status, resource budget (tokens/time/$), and output envelope. This is just the existing `common-agent-output.schema.json` promoted from a handoff *convention* to a *kernel-owned process control block*.
- [ ] Assess & close: **Router / handoff dispatcher** — when an agent finishes and recommends a next agent (the schema already has `recommended_next_agent`/`recommended_next_step`), the router spawns the child run, threading the artifact forward. Handoffs ride the **existing Temporal + outbox bus** for durability — no new transport.
- [ ] Assess & close: **Memory manager (context virtualization)** — the AI analog of virtual memory. An agent's context window is finite; the kernel decides what gets paged in. It assembles each run's context packet from the memory service (decisions, blockers, prior artifacts) and the `.agents/` knowledge base, rather than every agent re-reading the world. Retrieval requests / context packets already have v1 schemas in `services/App-Shell/memory/`.
- [ ] Assess & close: **QA gate (the protection ring)** — no agent output reaches a client without passing the gate the spec already defines (goal/constraint/assumption/factual/dependency alignment). In OS terms this is the **privilege boundary between kernel and userland**: agent-generated effects are untrusted until verified.
- [ ] Assess & close: **How the scheduler routes (role + model selection).** Decision: route on *declared task intent matched against pod manifests*, not on free-form model guessing. The swarm manifests already declare pod roles; the model tier is a policy table (cheap model for mechanical steps, strong model for synthesis/QA). Keep routing *declarative and inspectable* — an opaque ML router would make the OS undebuggable.
- [ ] Assess & close: **How handoffs persist.** Decision: every handoff is an event on the existing outbox→Temporal path, and every run's PCB is persisted before the child spawns. This buys crash-recoverable, replayable agent workflows for free — the durable-execution property is the single biggest reason to reuse Temporal rather than invent a queue.
- [ ] Assess & close: **How the QA gate enforces.** Decision: the gate is a *kernel service the router calls*, not an agent the producer politely invokes. Userland (product agents) cannot bypass it because the router, not the agent, releases output to clients. This is what makes "quality" a structural guarantee rather than a hope.

### Phase 3 — Architecture at a glance

- [ ] Assess & close: The kernel lives in `services/**`; **app surfaces never import it directly** — they submit work through contracts (the syscall interface). An AI-OS that violates the repo's own boundary rules is self-defeating.
- [ ] Assess & close: **Drivers (LLM/MCP/tool plugins) are swappable** behind the kernel, exactly as device drivers sit behind a real kernel. Model plurality (Claude/Codex/Gemini/Grok/on-prem already in `.agents/models/`) becomes a driver-selection policy, not hardcoded calls.

### Phase 4 — What makes it "next level" (vs. today's stack)

- [ ] Assess & close: **Agents are scheduled, not invoked.** Today a tool is called at a route. In the target, the kernel owns a run queue with budgets, priorities, and preemption — the difference between running a script and having an OS.
- [ ] Assess & close: **Durable, replayable agent workflows.** Because handoffs are events on Temporal+outbox, a multi-agent job survives a crash and can be replayed/audited. Agent work becomes an operable system, not a fire-and-forget call.
- [ ] Assess & close: **Context as a managed resource.** The memory manager pages context in/out per run. Agents stop re-reading the whole repo; the kernel gives each one exactly the working set it needs — the AI equivalent of virtual memory, and the main lever on cost and latency.
- [ ] Assess & close: **Quality as a structural protection ring.** The QA gate is unbypassable by construction, not by convention.
- [ ] Assess & close: **Humans demoted to clients.** A human request and a cron trigger enter the *same* scheduler. This is the literal meaning of "built for AI": the system's center of gravity is agent execution, and the GUI is one peripheral.

### Phase 5 — Phased path: spec → runtime

- [ ] Assess & close: **Phase 0 — Promote the contract.** Turn `common-agent-output.schema.json` into a kernel-owned PCB contract under `apps/app-shell-app/contracts/`. No behavior change; just make the process record authoritative and generated.
- [ ] Assess & close: **Phase 1 — Minimal scheduler + process table.** New service (e.g. `services/App-Shell/agent-runtime/`). Accepts a work request, records a run, invokes one agent role synchronously via the existing `ChatToolRunService` bridge, returns the envelope. Single-step, no handoffs. Proves the syscall path end-to-end.
- [ ] Assess & close: **Phase 2 — Router + durable handoffs.** Wire `recommended_next_agent` to spawn child runs over the existing outbox→Temporal path. Now multi-agent pods actually *execute* the swarm manifests instead of describing them.
- [ ] Assess & close: **Phase 3 — Memory manager.** Context packets assembled by the kernel from the memory service + `.agents/` KB; retire per-agent whole-repo reads. This is the cost/latency win.
- [ ] Assess & close: **Phase 4 — QA gate as protection ring.** Router calls the gate before releasing any output to a client. Make it impossible to bypass.
- [ ] Assess & close: **Phase 5 — Model/driver policy + budgets.** Declarative role→model-tier table, per-run token/$ budgets, preemption. The scheduler becomes a real scheduler.
- [ ] Assess & close: **Phase 6 — Clients at parity.** Expose the same submit-work interface to cron/schedule, webhooks, and agent-to-agent calls, not just the human UI.

### Phase 6 — Risks / honest caveats

- [ ] Assess & close: **The kernel is a new single point of coordination.** Mitigate by leaning on Temporal's durability rather than building bespoke state; keep the scheduler stateless over a persisted process table.
- [ ] Assess & close: **Routing policy is the hard part.** Keep it declarative and inspectable from day one; resist an opaque learned router until there's data and observability to justify it.
- [ ] Assess & close: **Cost can run away** once agents spawn agents. Budgets and preemption (Phase 5) are not optional polish — design the PCB to carry a budget field from Phase 0.
- [ ] Assess & close: **Don't over-fit the metaphor.** OS primitives are the organizing *lens*; where the analogy stops helping (there is no literal hardware, no real memory pages), drop it. The win is "agents as first-class scheduled processes," not cosplay.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/AI-NATIVE-OS-ARCHITECTURE.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
