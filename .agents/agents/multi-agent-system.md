# Multi-Agent System

This file is the canonical human-readable spec for the agent architecture under `.agents/agents/`.

Use it for:
- system topology
- routing and handoff behavior
- shared contract expectations
- rules for how the core system, domain pods, and specialist pods fit together

Do not use it as a file inventory. The directory index lives in [index.md](index.md).

## Purpose

Turn user intent into reliable, production-ready output by routing work through focused agents, preserving context across handoffs, and enforcing a final quality gate before delivery.

## Source Of Truth

When these sources disagree, follow them in this order:

1. The live filesystem under `.agents/agents/`
2. This file for architecture and operating rules
3. [index.md](index.md) for the human index
4. Pod manifests such as [crm/swarm-manifest.json](.agent.crm/swarm-manifest.json) and [creative/swarm-manifest.json](.agent.creative/swarm-manifest.json)
5. `system-manifest.json` if it has been kept in sync with the current folder layout

## Shared Contracts

All active agents are expected to follow the common output shape in [memory/common-agent-output.schema.json](../../services/App-Shell/memory/common-agent-output.schema.json).

Required fields:
- `agent_name`
- `task_id`
- `status`
- `summary`
- `artifacts`
- `recommended_next_agent`
- `recommended_next_step`

Supported status values:
- `in_progress`
- `complete`
- `blocked`
- `needs_input`

Shared task and handoff structures come from:
- [context-schema.json](../../libraries/platform/contracts/context-schema.json)
- [handoff-schema.json](../../libraries/platform/contracts/handoff-schema.json)
- [task-schema.json](../../libraries/platform/contracts/task-schema.json)

## System Topology

The system is organized into four layers.

### 1. Main Pod

The Main Pod is the default cross-domain workflow and the safest entrypoint for general work.

- `orchestrator`: [agent.md](.agent.project-management/orchestrator/agent.md)
- `research`: [agent.md](.agent.project-management/research/agent.md)
- `strategy`: [agent.md](.agent.project-management/strategy/agent.md)
- `production`: [agent.md](.agent.project-management/production/agent.md)
- `qa`: [agent.md](.agent.project-management/qa/agent.md)
- `memory`: [services/App-Shell/memory](../../services/App-Shell/memory/README.md)

Optional research sub-specialist:
- `optimization`: [agent.md](.agent.project-management/research/optimization/agent.md)

### 2. Domain Pods

Domain pods own domain-specific workflows and can be used directly when the request is clearly scoped.

Sales pod:
- overview: [readme.md](.agent.crm/readme.md)
- manifest: [crm/swarm-manifest.json](.agent.crm/swarm-manifest.json)
- flow: `sales.orchestrator` -> `sales.account-research` -> `sales.campaign-strategy` -> `sales.outreach-production` -> `sales.pipeline-qa`

Creative pod:
- overview: [readme.md](.agent.creative/readme.md)
- manifest: [creative/swarm-manifest.json](.agent.creative/swarm-manifest.json)
- flow: `creative.orchestrator` -> `creative.brand-strategy` -> `creative.content-planning` -> `creative.content-production` -> `creative.creative-qa`

### 3. Coding Specialists

These agents are implementation specialists and should usually be pulled in after the Main Pod has clarified scope or produced an execution plan.

- `frontend-management`: [agent.md](.agent.tech/frontend-management/agent.md)
- `frontend-builder`: [agent.md](.agent.tech/frontend-builder/agent.md)
- `backend-builder`: [agent.md](.agent.tech/backend-builder/agent.md)
- `schema-migrator`: [agent.md](.agent.tech/schema-migrator/agent.md)
- `integration-engineer`: [agent.md](.agent.tech/integration-engineer/agent.md)

### 4. Memory And Workflow Assets

Supporting assets live alongside the active agent definitions:

- common output schema: [memory/common-agent-output.schema.json](../../services/App-Shell/memory/common-agent-output.schema.json)
- workflow catalog: [memory/workflows](../../services/App-Shell/memory/workflows)
- memory root: [services/App-Shell/memory/README.md](../../services/App-Shell/memory/README.md)

## Routing Model

Default entry behavior:
- General or mixed-domain requests start at `main-pod/orchestrator`.
- Clearly sales-scoped work can start at `sales/orchestrator`.
- Clearly creative-scoped work can start at `creative/orchestrator`.
- Stateful follow-up work should consult `memory` before re-entering the prior stage.

Recommended routing:

1. Ambiguous or under-specified request:
- `orchestrator` -> `memory` and/or `research`

2. Research or synthesis request:
- `orchestrator` -> `research`
- use `optimization` only when model, token, or workflow cost selection is part of the task

3. Recommendation or prioritization request:
- `orchestrator` -> `strategy`

4. Execution-readiness request:
- `orchestrator` -> `production`

5. Implementation request:
- `orchestrator` -> `strategy` or `production` first when scoping is unclear
- then route to the relevant coding specialist if the work is code- or integration-specific

6. User-facing completion:
- route through `qa` unless the user explicitly asked for a draft or incomplete work-in-progress

## Handoff Rules

Every handoff should include:
- the common output contract fields
- the current goal
- active constraints
- assumptions that changed since the previous step
- blockers or missing inputs
- the explicit next agent or next action

Behavior rules:
- No silent routing. The next hop should always be named.
- No empty handoffs when substantive work was completed. Put the payload in `artifacts`.
- If an agent is blocked, route back to the coordinating orchestrator instead of continuing fan-out.
- If a correction or scope change occurs, update `memory` before resuming downstream work.
- QA is the last checkpoint before user delivery in normal operation.

## QA Gate

QA reviews should check for:
- goal alignment
- constraint alignment
- unsupported assumptions
- factual consistency
- dependency integrity
- practical usability of the final output

Severity guidance:
- `high`: blocks delivery
- `medium`: delivery allowed only with explicit risk note
- `low`: improvement tracked but not blocking

## Memory Rules

Memory should preserve:
- task summaries
- decisions and why they were made
- user constraints and preferences
- assumptions and revision points
- blockers and resolutions
- final outcomes

Memory should ignore:
- repetitive chat text
- duplicated findings
- non-actionable phrasing

Memory should be updated when:
- scope changes
- a blocker appears
- a blocker is resolved
- the user corrects prior assumptions
- a final delivery changes the durable state of the task

## Failure Rules

If context is missing:
- set `status` to `needs_input`
- return the missing items explicitly
- ask the smallest set of follow-up questions needed to continue safely

If a serious risk is detected:
- set `status` to `blocked`
- route to `qa` or back to the coordinating orchestrator
- include the mitigation path and the decision that must be made

If the task cannot be completed:
- set `status` to `blocked`
- record what was attempted
- include evidence of the failed path
- recommend the correct reroute or required new input

## Documentation Rules

Keep these responsibilities separate:
- [index.md](index.md): directory index and file map
- `multi-agent-system.md`: operating model and topology
- pod README files: pod-local roles and flows
- `og-agents-file.md`: legacy compatibility note only

Avoid maintaining the same agent inventory in multiple large documents unless there is a clear consumer for both.
