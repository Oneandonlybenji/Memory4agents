# An AI-Native Operating System — Architecture

**Date:** 2026-06-17
**Status:** Architecture proposal / vision grounded in the current repo
**Scope:** Conceptual + component architecture. Not code. A phased path from today's state to the target sits at the end.

---

## Interpretation (one line)

"An OS built for AI" = a platform where **agents are first-class runtime processes** (humans become one client among many), and the existing launcher / registry / event bus / memory store become its **kernel services**. This is a buildable design within the repo's own boundary rules — not a literal kernel and not a generic SOA dressed in OS metaphors.

---

## The thesis

WA-AAS is **already OS-shaped.** It has nearly every primitive a real OS has — it's just missing the one that makes it "built for AI": a runtime that schedules and supervises *agents* the way an OS schedules processes.

Today the human is the only first-class actor. They drive a UI, the shell routes them to a subapp, the subapp calls a backend, events fan out. Agents exist only as **markdown specifications** (`.agents/agents/multi-agent-system.md`, the swarm manifests) consumed by external tools. There is no in-product executor that spawns an agent, gives it resources, routes its handoffs, persists its state, and gates its output.

**The pivot:** invert the actor model. Make agents the primary processes the system schedules. Humans, cron triggers, inbound webhooks, and other agents all become *clients* that submit work to the same scheduler. Everything else in the design follows from that one decision.

---

## What already exists — the OS primitive map

This mapping is the credibility of the whole design. We are not inventing an OS; we are naming what's here and identifying the one hole.

| OS primitive | What plays that role today | Path |
| --- | --- | --- |
| **init / process supervisor** | Server launcher + `run-root-dev.mjs` (Turbo-driven phased startup, health checks) | `server-launcher/`, `apps/app-shell-app/platform-ops/scripts/dev/run-root-dev.mjs` |
| **process table / device registry** | App registry + subapp manifest (enabled apps, ports, permissions, routes) | `services/App-Shell/platform/app-registry/apps.yml`, `.../manifest/subapps.json` |
| **IPC / message bus** | Temporal (durable workflows) + Redpanda/Kafka + outbox pattern | `services/App-Shell/app-shell/.../events/` |
| **shared memory / state** | Memory service + handoff contract schema | `services/App-Shell/memory/`, `common-agent-output.schema.json` |
| **permission model / capability boundary** | `boundaries.yml` + access/RLS layer | `launch/boundaries.yml`, `.../auth/`, `.../access/` |
| **ABI / syscall interface** | Generated contracts | `apps/app-shell-app/contracts/` |
| **drivers / peripherals** | The three Node tool plugins (LLM, external-MCP, comms-matrix) | `services/chat/llm-plugin`, `external-mcp-handler`, `communication-matrix` |
| **kernel scheduler for agents** | **MISSING — markdown spec only** | `.agents/agents/multi-agent-system.md` (no executor) |

Everything in column 2 is real and running. The last row is the gap. The "next-level OS for AI" is **building that last row and re-rooting the others around it.**

---

## The missing kernel: the Agent Orchestration Runtime (AOR)

A new service — call it the **kernel** — that treats agent tasks as schedulable processes. It is the only genuinely new heavy component; the rest is rewiring existing services to serve it.

### Five kernel responsibilities

1. **Scheduler** — accepts work from any client (human, cron, webhook, another agent), resolves *which agent role* (from the pod spec) and *which model* should run it, places it on a run queue, and respects concurrency/cost budgets. This is where today's manual "pick an agent in the prompt" becomes a runtime decision.

2. **Process model (the agent "PCB")** — every run is a durable record: id, parent run, agent role, model, input context packet, status, resource budget (tokens/time/$), and output envelope. This is just the existing `common-agent-output.schema.json` promoted from a handoff *convention* to a *kernel-owned process control block*.

3. **Router / handoff dispatcher** — when an agent finishes and recommends a next agent (the schema already has `recommended_next_agent`/`recommended_next_step`), the router spawns the child run, threading the artifact forward. Handoffs ride the **existing Temporal + outbox bus** for durability — no new transport.

4. **Memory manager (context virtualization)** — the AI analog of virtual memory. An agent's context window is finite; the kernel decides what gets paged in. It assembles each run's context packet from the memory service (decisions, blockers, prior artifacts) and the `.agents/` knowledge base, rather than every agent re-reading the world. Retrieval requests / context packets already have v1 schemas in `services/App-Shell/memory/`.

5. **QA gate (the protection ring)** — no agent output reaches a client without passing the gate the spec already defines (goal/constraint/assumption/factual/dependency alignment). In OS terms this is the **privilege boundary between kernel and userland**: agent-generated effects are untrusted until verified.

### The load-bearing design decisions

These three are where the design lives or dies — worth stating explicitly:

- **How the scheduler routes (role + model selection).** Decision: route on *declared task intent matched against pod manifests*, not on free-form model guessing. The swarm manifests already declare pod roles; the model tier is a policy table (cheap model for mechanical steps, strong model for synthesis/QA). Keep routing *declarative and inspectable* — an opaque ML router would make the OS undebuggable.

- **How handoffs persist.** Decision: every handoff is an event on the existing outbox→Temporal path, and every run's PCB is persisted before the child spawns. This buys crash-recoverable, replayable agent workflows for free — the durable-execution property is the single biggest reason to reuse Temporal rather than invent a queue.

- **How the QA gate enforces.** Decision: the gate is a *kernel service the router calls*, not an agent the producer politely invokes. Userland (product agents) cannot bypass it because the router, not the agent, releases output to clients. This is what makes "quality" a structural guarantee rather than a hope.

---

## Architecture at a glance

```
            CLIENTS (all equal — none privileged)
   human UI │ cron/schedule │ inbound webhook │ agent-to-agent │ external MCP
        └─────────────┬──────────────────────────────────┘
                      ▼  submit work (intent + context ref)
        ┌──────────────────────────────────────────────┐
        │   AGENT ORCHESTRATION RUNTIME  (the kernel)    │
        │                                                │
        │  Scheduler ─▶ run queue ─▶ Router/Dispatcher   │
        │      │            │              │             │
        │      ▼            ▼              ▼             │
        │  Model policy  Process table   QA Gate         │
        │  (role+tier)   (PCB / runs)   (protection ring)│
        │            Memory Manager (context paging)     │
        └───┬───────────┬───────────────┬───────────────┘
            │ syscalls   │ IPC           │ state
            ▼            ▼               ▼
   ┌──────────────┐ ┌──────────┐ ┌──────────────────┐
   │ DRIVERS      │ │ BUS      │ │ MEMORY + CONTRACTS│
   │ llm-plugin   │ │ Temporal │ │ memory service    │
   │ external-mcp │ │ Redpanda │ │ .agents/ KB       │
   │ comms-matrix │ │ outbox   │ │ generated contracts│
   └──────────────┘ └──────────┘ └──────────────────┘
            │
            ▼  guarded by boundaries.yml (capability model)
   APP SURFACES (CRM, chat, finance, creative, projects … as userland)
```

Two boundaries are sacred and come straight from `boundaries.yml`:
- The kernel lives in `services/**`; **app surfaces never import it directly** — they submit work through contracts (the syscall interface). An AI-OS that violates the repo's own boundary rules is self-defeating.
- **Drivers (LLM/MCP/tool plugins) are swappable** behind the kernel, exactly as device drivers sit behind a real kernel. Model plurality (Claude/Codex/Gemini/Grok/on-prem already in `.agents/models/`) becomes a driver-selection policy, not hardcoded calls.

---

## What makes it "next level" (vs. today's stack)

1. **Agents are scheduled, not invoked.** Today a tool is called at a route. In the target, the kernel owns a run queue with budgets, priorities, and preemption — the difference between running a script and having an OS.

2. **Durable, replayable agent workflows.** Because handoffs are events on Temporal+outbox, a multi-agent job survives a crash and can be replayed/audited. Agent work becomes an operable system, not a fire-and-forget call.

3. **Context as a managed resource.** The memory manager pages context in/out per run. Agents stop re-reading the whole repo; the kernel gives each one exactly the working set it needs — the AI equivalent of virtual memory, and the main lever on cost and latency.

4. **Quality as a structural protection ring.** The QA gate is unbypassable by construction, not by convention.

5. **Humans demoted to clients.** A human request and a cron trigger enter the *same* scheduler. This is the literal meaning of "built for AI": the system's center of gravity is agent execution, and the GUI is one peripheral.

---

## Phased path: spec → runtime

Grounded and incremental — each phase ships something usable and respects current boundaries.

- **Phase 0 — Promote the contract.** Turn `common-agent-output.schema.json` into a kernel-owned PCB contract under `apps/app-shell-app/contracts/`. No behavior change; just make the process record authoritative and generated.

- **Phase 1 — Minimal scheduler + process table.** New service (e.g. `services/App-Shell/agent-runtime/`). Accepts a work request, records a run, invokes one agent role synchronously via the existing `ChatToolRunService` bridge, returns the envelope. Single-step, no handoffs. Proves the syscall path end-to-end.

- **Phase 2 — Router + durable handoffs.** Wire `recommended_next_agent` to spawn child runs over the existing outbox→Temporal path. Now multi-agent pods actually *execute* the swarm manifests instead of describing them.

- **Phase 3 — Memory manager.** Context packets assembled by the kernel from the memory service + `.agents/` KB; retire per-agent whole-repo reads. This is the cost/latency win.

- **Phase 4 — QA gate as protection ring.** Router calls the gate before releasing any output to a client. Make it impossible to bypass.

- **Phase 5 — Model/driver policy + budgets.** Declarative role→model-tier table, per-run token/$ budgets, preemption. The scheduler becomes a real scheduler.

- **Phase 6 — Clients at parity.** Expose the same submit-work interface to cron/schedule, webhooks, and agent-to-agent calls, not just the human UI.

Each phase is independently verifiable with the repo's existing checks (`lint`, `check-types`, `check:repo-structure`, boundary guards) and adds no new root-level folders — the runtime lives inside `services/**` where the catalog already expects backend runtimes.

---

## Risks / honest caveats

- **The kernel is a new single point of coordination.** Mitigate by leaning on Temporal's durability rather than building bespoke state; keep the scheduler stateless over a persisted process table.
- **Routing policy is the hard part.** Keep it declarative and inspectable from day one; resist an opaque learned router until there's data and observability to justify it.
- **Cost can run away** once agents spawn agents. Budgets and preemption (Phase 5) are not optional polish — design the PCB to carry a budget field from Phase 0.
- **Don't over-fit the metaphor.** OS primitives are the organizing *lens*; where the analogy stops helping (there is no literal hardware, no real memory pages), drop it. The win is "agents as first-class scheduled processes," not cosplay.
```
