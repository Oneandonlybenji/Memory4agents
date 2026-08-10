# Chat Omni-App Orchestration & Tool-Use Checklist

Date: 2026-06-26
Owner: Chat app
Strategy: `.agents/reports/app-chat/CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md`
Connectivity map: `.agents/reports/app-chat/CHAT_APP_CROSS_APP_CONNECTIVITY_MAP_2026-06-26.md`
Related: `OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md`, `.agents/reports/strategy-and-assessments/AI-NATIVE-OS-ARCHITECTURE.md`

Goal: let the chat app (a) reach every sub-app as typed capabilities and (b) let the model decide and call tools — a bounded agentic loop. Build Track A (capabilities) before Track B (loop). Keep dry-run-first and per-capability authz throughout.

## P0 Capability Registry (Track A foundation, no behavior change)

- [ ] Define a `Capability` type in the gateway: `id`, `domain`, `kind` (READ/ACTION), `description`, `inputSchema` (JSON Schema), `requiredScope`, `handler`, `safety` (dryRunDefault/allowNetwork/idempotent).
- [ ] Implement `CapabilityRegistry` bean with register/lookup/`require(id)` and scope-filtered enumeration for a session.
- [ ] Add `registry.toolSchemasFor(session)` that emits provider-ready tool schemas from registered capabilities, filtered by `requiredScope`.
- [ ] Promote the Node `TOOL_DEFINITIONS` (`llm-plugin/src/tool.js`, `external-mcp-handler/src/service.js`) into registry entries — no new behavior.
- [ ] Register CRM's existing reads (`liveCrmData` path) and writes (`DataPipelineServiceRunHandler`, `SalesPipelineServiceRunHandler`) as capabilities. CRM is the reference adapter.
- [ ] Seed the capability list from `AppDomainApiService.kt` (`backendMount` + `implementedRoutes`) so every surface has a known starting route set.
- [ ] Add unit tests proving registry lookup, scope filtering, and schema emission.
- [ ] Verify zero regression: existing `/backend/chat/tools/*` and `/backend/service-runs` behavior unchanged (`bun run check-types`, gateway tests).

## P0 Authz & Safety Rails (must precede any agentic write)

- [ ] Add a per-capability scope check (`requiredScope`) enforced on every dispatch — not just `requireWorkspaceScope`.
- [ ] Enforce `dryRunDefault=true` for every new capability; live/write requires explicit `allowNetwork && !dryRun`.
- [ ] Require ACTION capabilities to declare idempotent or confirmation-gated; block un-gated writes.
- [ ] Emit `auditPublisher` events for every capability dispatch: requested, scope-denied, executed, dry-run, failed.
- [ ] Define loop budget guards: max steps, max tokens, max wall-clock, max $ per run; add loop-detection.

## P1 Orchestration Loop (Track B — "use tools when needed")

- [ ] Add provider tool-calling to `llm-plugin/src/providers.js`: pass `tools` param, parse `tool_calls` from the response (author against the `claude-api` skill).
- [ ] Keep `llm-plugin` stateless — one model turn in, `tool_calls` or final answer out. No dispatch/state in Node.
- [ ] Implement `ChatOrchestrationService` (Kotlin) bounded loop: assemble context → call model with tools → dispatch tool_calls → feed results back → repeat until final answer or budget hit.
- [ ] Run the loop on the async `ServiceRunWorker` path (NOT the synchronous blocking `ServicePackageExecutor`/`process.waitFor()` chat-tool path).
- [ ] Persist each loop run as a durable `ServiceRun` record (the run's process-control-block).
- [ ] Stream loop progress + final answer to the browser over the existing Ably channel.
- [ ] Implement `ContextAssembler`: build a scoped context packet from READ capabilities (active contact, open projects, finance overview) so the model starts situated.
- [ ] Default orchestration model to latest Claude (Opus tier), with a cheaper tier selectable per conversation.
- [ ] Add tests for the loop: tool selection, dispatch, budget cut-off, loop-detection, scope denial mid-loop.

## P1 First End-to-End Slice (the proof — CRM + Projects)

- [ ] Expose Projects capabilities: `projects.list`, `projects.task.create`, `projects.task.update` (wrap `project-mangement-service` beans/handlers).
- [ ] Add Projects backend routes to the chat frontend allowlist `apps/chat-app/src/app/api/backend/route-policy.ts`.
- [ ] Prove end-to-end: model reads CRM contact + creates a Projects task + returns a final answer, streamed over Ably.
- [ ] Adversarially verify authz: a session lacking Projects scope cannot create a task via the loop.
- [ ] Adversarially verify dry-run: an ACTION capability does not write when `dryRun` is set.
- [ ] Verify boundaries: chat frontend imports no `services/**`; dispatch goes server-side through the registry (`bun run quality:backend-boundaries`).

## P2 Fan Out Capabilities To Remaining Domains

- [ ] Finance: `finance.snapshot.get`, `finance.txns.search` (extend beyond the existing Plaid manual sync).
- [ ] Creative: `creative.assets.search`, `creative.brief.create`.
- [ ] Customer Success: `success.account.get`, `success.ticket.create`.
- [ ] Product: `product.catalog.search`, `product.order.get`.
- [ ] Tech: `tech.workflow.list`, `tech.agent-run.status`.
- [ ] Legal: `legal.doc.search`, `legal.clause.lookup`.
- [ ] Game: `game.state.get` (lowest priority).
- [ ] For each domain: add routes to the frontend allowlist, register capabilities, add scope checks, add a dispatch test.
- [ ] Confirm each adapter wraps a clean handler interface so a future service split changes only the handler binding (not the model contract).

## P3 Context Depth, Budgets & Observability

- [ ] Richer context packets (memory service decisions/blockers/prior artifacts) per conversation.
- [ ] Per-conversation model + budget selection surfaced in the chat UI.
- [ ] Surface cost/token/usage per loop run to the operator.
- [ ] Add loop observability: step traces, tool-call timeline, failure reasons.

## P4 Real External Tools (MCP) — net-new, deferred

- [ ] Document that `external-mcp-handler` is a planner/scaffolder, NOT an MCP client (no protocol, no live server connection).
- [ ] Build a new Node plugin embedding an MCP client SDK (`@modelcontextprotocol/sdk`).
- [ ] Surface external MCP tools into the same `CapabilityRegistry` as `external.*` capabilities (with their own scope + dry-run gates).
- [ ] Prove one external MCP server connected end-to-end through the loop.

## Verification gates (run as items complete)

- [ ] `bun run check-types`
- [ ] `bun run lint`
- [ ] gateway/chat service tests for registry + loop
- [ ] `bun run quality:backend-boundaries`
- [ ] `bun run check:repo-structure`
- [ ] Update guardrail flags if any CI check/boundary/gate wiring changes (see `update-guardrail-flag`).
