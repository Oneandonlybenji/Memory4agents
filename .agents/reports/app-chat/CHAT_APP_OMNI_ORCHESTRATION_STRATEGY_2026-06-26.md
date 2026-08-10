# Chat App — Omni-App Orchestration & Tool-Use Strategy

**Date:** 2026-06-26
**Status:** Strategy proposal grounded in the current repo. Not code.
**Goal:** Make the chat app able to (a) talk to **every** sub-app and (b) **use tools when needed** — i.e. let the model decide and act, not just answer.
**Builds on:** [`CHAT_APP_CROSS_APP_CONNECTIVITY_MAP_2026-06-26.md`](./CHAT_APP_CROSS_APP_CONNECTIVITY_MAP_2026-06-26.md) (current wiring) and the broader [`AI-NATIVE-OS-ARCHITECTURE.md`](../strategy-and-assessments/AI-NATIVE-OS-ARCHITECTURE.md) (the Agent Orchestration Runtime vision). **This strategy is the concrete, chat-scoped first slice of that AOR kernel.**

---

## The reframe (the spine of this doc)

Because the backend is **one Micronaut JVM, one Postgres, one bean context** (CRM/Creative/Projects compiled in via `kotlin.srcDirs`; every other domain aggregated through `app-shell`), "have chat talk to all sub-apps" is **not a transport/integration problem.** Chat already *can* reach every domain — they're in the same process. The actual problem is two missing layers:

1. **Capability layer (mechanical, per-domain).** Every domain must expose its reads and actions as **typed, described capabilities** in one registry — so both the route layer and the model see the same source of truth. Mostly adapter work, repeated per app, following the CRM precedent that already exists.

2. **Orchestration layer (hard, net-new).** The missing **LLM tool-calling loop**: assemble context → call the model *with the tool schemas* → parse `tool_calls` → dispatch to capability handlers → feed results back → repeat until done. **This does not exist today** — there is no agentic loop anywhere in the codebase (gap #1 of the research).

The user asked for both. "Talk to all sub-apps" = Track A (capability layer extended to every domain). "Use tools when needed" = Track B (the loop). They are separable and should be built in that order — A makes B's tools exist; B makes A useful.

---

## What we have to build on (don't reinvent)

| Existing asset | Path | Role in this strategy |
|---|---|---|
| Sync tool-run plumbing | `services/chat/chat-gateway/.../tools/ChatToolRunService.kt`, `ChatToolRunController.kt` | The capability *dispatch* path (short tools). |
| Async tool-run plumbing | `ServiceRunWorker` + `ServiceRunHandlers.kt` (`/backend/service-runs`) | The capability *dispatch* path (slow tools + the loop). |
| Node tool executor | `services/App-Shell/.../serviceruns/ServicePackageExecutor.kt` | Runs `node script --input <json> --output <dir>`. Already the driver model. |
| Tool definitions (seed) | `llm-plugin/src/tool.js`, `external-mcp-handler/src/service.js` (`TOOL_DEFINITIONS`) | The nascent capability descriptors — promote these to the registry. |
| LLM provider plugin | `services/chat/chat-service/llm-plugin/` | Extend to pass `tools` and return `tool_calls`. |
| CRM cross-domain precedent | `apps/chat-app/src/features/crm/shared/liveCrmData.ts` + `DataPipelineServiceRunHandler` | The reference pattern for a domain read+write capability. |
| App-domain catalog | `services/App-Shell/.../appdomains/AppDomainApiService.kt` | Source of truth for every surface's `backendMount` + routes — the capability seed list. |
| Audit / tenancy / artifacts | `auditPublisher`, `requireWorkspaceScope`, `ArtifactStore` | Reused as-is by every capability. |

---

## The load-bearing decision: where the loop lives

**Put the orchestration loop in a Kotlin orchestrator bean in the gateway — NOT in the Node `llm-plugin`.** Recommended, not surveyed. Three reasons straight from the research:

1. **Tool handlers are already Kotlin.** `ServiceRunHandler` beans, CRM/sales pipeline handlers, authz/tenancy/audit beans all live in the JVM. The dispatcher belongs next to what it dispatches.
2. **The sync path blocks threads.** `ServicePackageExecutor` calls `process.waitFor()` on a `TaskExecutors.BLOCKING` thread. A multi-turn loop on the synchronous `/backend/chat/tools/*` path would pin threads per conversation. **The loop must ride the async `ServiceRunWorker` path**, with results streamed back to the browser over the existing **Ably** channel.
3. **Authz is per-step.** Chat becoming a cross-domain *actor* is a real privilege expansion. Each tool dispatch needs its own scope/permission check — cleaner to enforce in the Kotlin bean that already holds the session than to push tenancy into Node.

`llm-plugin` still changes: `providers.js` `callProvider()` gains a `tools` parameter; the plugin returns the model's `tool_calls` for *one* turn. **State, dispatch, and the loop stay in Kotlin.** Node stays a stateless "one model turn" driver.

---

## Track A — Capability layer: chat reaches every sub-app

### A1. One capability registry
Create a single in-JVM registry where each domain registers capabilities:

```
Capability {
  id            // "crm.contacts.search", "finance.snapshot.get", "projects.task.create"
  domain        // crm | finance | projects | creative | customer_success | game | legal | product | tech
  kind          // READ | ACTION
  description   // model-facing natural language (this is what the LLM sees)
  inputSchema   // JSON Schema — doubles as the tool-calling schema
  requiredScope // permission/tenancy gate
  handler       // -> existing ServiceRunHandler or in-process service bean
  safety        // dryRunDefault, allowNetwork, idempotent
}
```

This registry is the **single source of truth** consumed by three things: the REST route layer (today's explicit endpoints), the model (tool schemas), and the audit log. The seed entries already exist as `TOOL_DEFINITIONS` in the Node plugins — promote them.

### A2. Per-domain adapters (the repeated mechanical work)
Each domain implements a handful of capabilities by **wrapping its existing service beans / `ServiceRunHandler`s** — no new transport, since it's the same process and DB. The canonical model is CRM's `DataPipelineServiceRunHandler` (write) + `liveCrmData.ts` (read). Status to close, per the research:

| Domain | Today | First capabilities to expose |
|---|---|---|
| CRM | **Connected** (reads + pipeline writes) | Promote existing to registry; done as reference |
| Finance | **Partial** (Plaid manual sync only) | `finance.snapshot.get`, `finance.txns.search` |
| Projects | Routes exist, no chat bridge | `projects.list`, `projects.task.create`, `projects.task.update` |
| Creative | Routes exist, no chat bridge | `creative.assets.search`, `creative.brief.create` |
| Customer Success | None | `success.account.get`, `success.ticket.create` |
| Product | None | `product.catalog.search`, `product.order.get` |
| Tech | None | `tech.workflow.list`, `tech.agent-run.status` |
| Legal | None | `legal.doc.search`, `legal.clause.lookup` |
| Game | None | `game.state.get` (lowest priority) |

### A3. Frontend stays on the proxy + allowlist
Per `launch/boundaries.yml`, the chat **frontend** must never import `services/**`. It reaches new capabilities only by adding their `/backend/<domain>/*` routes to `apps/chat-app/src/app/api/backend/route-policy.ts` and calling through the existing proxy. Capability dispatch from the *model* goes server-side through the registry, never through the browser allowlist.

---

## Track B — Orchestration layer: "use tools when needed"

### B1. The loop (new Kotlin bean, async path)
```
ChatOrchestrationService.run(conversation, userTurn):
  context = ContextAssembler.assemble(conversation)        // B2
  tools   = capabilityRegistry.toolSchemasFor(session)     // scope-filtered
  loop (bounded: maxSteps, maxTokens, maxWallclock):
    turn = llmPlugin.ask(context, tools)                   // model picks tool(s) or final answer
    if turn.isFinalAnswer: emit to Ably; persist; return
    for call in turn.toolCalls:
      cap = registry.require(call.name); cap.requireScope(session)
      result = dispatch(cap, call.args)                    // ServiceRunHandler / bean
      context += toolResult(call, result)                  // feed back
    emit progress to Ably
```
Runs as a `ServiceRun` (durable record = the run's process-control-block, per the AOR vision). Bounded by budget. Every step audited.

### B2. Context assembly (the reason cross-app actually helps)
Today nothing injects project/finance/CRM state into the prompt — a caller must hand-fetch it (gap #5). `ContextAssembler` pulls a scoped context packet (active contact, open projects, finance overview) from the same registry's READ capabilities, so the model starts each conversation *situated*. This is the chat-scoped version of the AOR "memory manager / context virtualization."

### B3. Provider tool-calling
Wire real function-calling into `llm-plugin/src/providers.js`: pass `inputSchema`s as the provider `tools` parameter, parse `tool_calls` from the response. **This is LLM-tool-use-shaped work — author it against the `claude-api` skill** (tool-use block format, streaming, the tool_result turn) rather than from memory. Default provider/model: latest Claude (Opus for orchestration quality, with a cheaper tier selectable per conversation).

### B4. External tools / real MCP (later)
**Naming trap to flag loudly:** `external-mcp-handler` is a *planner/scaffolder*, **not** an MCP client — it does not speak the protocol or connect to any server (gap #2). Genuine external tool use (real MCP servers, third-party APIs as tools) is **net-new**: a new Node plugin embedding `@modelcontextprotocol/sdk` as a client, surfaced into the same registry as `external.*` capabilities. Defer to Phase 4; the internal capability layer delivers most of the value first.

---

## Constraints & risks (must stay visible)

- **In-process coupling is debt, not the design.** The `kotlin.srcDirs` domain includes are flagged *transitional*. The capability registry **must** define a clean interface (typed `Capability` + handler) so that when domains split into real services, only the handler binding changes — not the model contract. Do not let this strategy entrench the monolith.
- **`boundaries.yml` holds.** Frontend → domains only via `/backend/*` proxy + allowlist; never an import of `services/**`. Domains stay import-clean of each other where the rules say so; the registry mediates.
- **Authz is a real expansion.** Chat as a cross-domain actor needs **per-capability** scope checks (`requiredScope`), not just `requireWorkspaceScope`. Treat agent-initiated writes as untrusted until gated — the AOR "protection ring."
- **Dry-run-first carries over.** Every new capability inherits `dryRunDefault=true`; live/network/writes require explicit `allowNetwork && !dryRun`. ACTION capabilities that write should be idempotent or confirmation-gated.
- **Loop safety.** Hard caps on steps, tokens, $, wall-clock per run; loop detection; every tool call audited via `auditPublisher`. No unbounded agentic runs.
- **Blocking executor.** Anything slow goes through `ServiceRunWorker`, never the synchronous chat-tool path.

---

## Phasing

**Phase 0 — Registry + promote existing (1 sprint).** Stand up `CapabilityRegistry`; register CRM's existing reads/writes + the Node `TOOL_DEFINITIONS` into it. No model changes yet. Proves the registry mediates today's behavior with zero regression.

**Phase 1 — The loop, one domain (the proof).** Build `ChatOrchestrationService` + `ContextAssembler` on the async path; wire `llm-plugin` tool-calling; expose **CRM + one net-new domain (Projects)**. Model can now read CRM, create a project task, and answer — end-to-end agentic. Streams over Ably. This is the make-or-break slice.

**Phase 2 — Fan out capabilities.** Add Finance, Creative, Customer Success, Product, Tech, Legal adapters following the Projects template. Each is mechanical: a few READ + ACTION handlers + registry entries + route-policy allowlist additions.

**Phase 3 — Context depth + budgets.** Richer context packets, per-conversation model/budget selection, cost/usage surfacing, loop observability.

**Phase 4 — Real external tools (MCP).** New MCP-client plugin; `external.*` capabilities; third-party APIs as tools. Only after internal value is proven.

**Convergence note:** Phases 0–1 *are* the first runnable increment of the AOR kernel from the AI-Native-OS architecture (scheduler = the loop, process table = the ServiceRun record, drivers = the Node plugins, QA gate = per-capability scope + dry-run). Build them so the orchestrator can later accept work from cron/webhooks/other agents, not just chat.

---

## First concrete steps

1. Spec `Capability` + `CapabilityRegistry` interfaces in the gateway (Phase 0).
2. Register CRM's existing handlers + Node `TOOL_DEFINITIONS` — no behavior change.
3. Prototype `llm-plugin` tool-calling against the `claude-api` skill (one tool, dry-run).
4. Build the bounded loop on the `ServiceRunWorker` path; wire Ably progress.
5. Ship CRM + Projects end-to-end; adversarially verify authz + dry-run gating before fan-out.

Track this in a checklist under `.agents/apps/Chatscrolls/checklists/` (e.g. `CHAT_OMNI_ORCHESTRATION_CHECKLIST.md`) and cross-link the existing `OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md`.
