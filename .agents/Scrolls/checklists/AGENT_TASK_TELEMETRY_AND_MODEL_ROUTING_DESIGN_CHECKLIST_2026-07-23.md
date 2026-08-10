---
status: active
source-report: .agents/reports/agents-and-models/AGENT_TASK_TELEMETRY_AND_MODEL_ROUTING_DESIGN.md
source-basename: AGENT_TASK_TELEMETRY_AND_MODEL_ROUTING_DESIGN.md
category: agents-and-models
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10
queued-from: .agents/Scrolls/checklists-queue/AGENT_TASK_TELEMETRY_AND_MODEL_ROUTING_DESIGN_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# AGENT_TASK_TELEMETRY_AND_MODEL_ROUTING_DESIGN — execution checklist

Source report: `AGENT_TASK_TELEMETRY_AND_MODEL_ROUTING_DESIGN.md` (`.agents/reports/agents-and-models/AGENT_TASK_TELEMETRY_AND_MODEL_ROUTING_DESIGN.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Agent task telemetry → model routing — assessment & design — sections: 1. What exists today (confirmed); 2. The load-bearing decision: which agents are we optimizing?; 3. The core: a realized run ledger keyed to task_id; 4. Complexity needs both directions (this is what enables routing); 5. The optimization read model ("which model gets which task"); 6. Prerequisites / cleanups this exposes; 7. Suggested phasing; 8. Boundaries / placement (per launch/boundaries.yml).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/model-management-airtable-intake-agent-checklist-2026-06-26.md` — 9/10 done (90%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/agents-and-models/AGENT_TASK_TELEMETRY_AND_MODEL_ROUTING_DESIGN.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. What exists today (confirmed)

- [ ] Assess & close: Domain types: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsStateModels.kt`
- [ ] Assess & close: Tables (Flyway, Postgres): `services/chat/chat-gateway/src/main/resources/db/migration/V96__create_project_management_entities.sql`
- [ ] Assess & close: `project_management_tasks`: `id`, `project_id`, `title`, `status`, `priority`, `assignee_id`,
- [ ] Assess & close: `project_management_time_entries`: **`hours numeric(12,2)`**, `task_id`, `member_name`.
- [ ] Assess & close: Summary endpoint already aggregates `totalEstimatedHours` / `totalLoggedHours`
- [ ] Assess & close: `services/project-management/code-pipeline/src/pipeline.js` — model profiles
- [ ] Assess & close: `services/finance/token-manager/src/manager.js` — spend approval + billing ledger; already carries
- [ ] Assess & close: `services/creative/design-pipeline/src/class-pass-agent.js` — a **concrete** per-model pricing registry

### Phase 3 — 2. The load-bearing decision: which agents are we optimizing?

- [ ] Assess & close: **(A) Chat-product LLM calls** — flow through `services/chat/llm-plugin` (`providers.js`,
- [ ] Assess & close: **(B) Dev / coding agents** — the `.agents/models/{claude,codex,gemini,grok,on_prem}` trees (this

### Phase 4 — 4. Complexity needs both directions (this is what enables routing)

- [ ] Assess & close: **A-priori:** add `complexity` (enum S/M/L/XL or points) + optional `complexity_score` to
- [ ] Assess & close: **Realized:** `realized_complexity_json` in the ledger (§3).
- [ ] Assess & close: **Calibration:** realized rows correct the estimator that `code-pipeline` already implements — so this

### Phase 5 — 5. The optimization read model ("which model gets which task")

- [ ] Assess & close: **Model scorecards (batch / view):** aggregate the ledger by `(task_type × complexity bucket × model)`
- [ ] Assess & close: **Router (payoff phase, not Phase 1):** given a new task (type + a-priori complexity + budget/latency

### Phase 6 — 6. Prerequisites / cleanups this exposes

- [ ] Assess & close: **Canonical pricing = code-pipeline `MODEL_PROFILES`** (decided). Three pricing tables exist
- [ ] Assess & close: **Implied prerequisite — a `model_id → coder_profile` map.** code-pipeline prices by *profile*, not by
- [ ] Assess & close: **Known trade-off (accepted):** profile pricing is class-level, so two models in the same profile bill
- [ ] Assess & close: **Promote the `TokenUsage` contract off localStorage.** `apps/tech/src/lib/tokenTracking.ts` is the right
- [ ] Assess & close: **Disambiguate "agent."** `ProjectAgentRecord` = human team member. The new ledger introduces the *model*
- [ ] Assess & close: **Alternative (A):** if the target is chat-product LLM calls, the only change is the capture point —

### Phase 7 — 7. Suggested phasing

- [ ] Assess & close: **Phase 0 (decide):** ~~B vs A~~ → **B confirmed**; ~~canonical pricing~~ → **code-pipeline `MODEL_PROFILES` confirmed**. Only build-step left here: write the `model_id → coder_profile` map for the `.agents/models/*` candidates.
- [ ] Assess & close: **Phase 1 (the join — smallest valuable slice):** `project_management_agent_runs` table + `POST
- [ ] Assess & close: **Phase 2 (complexity loop):** add a-priori `complexity` to tasks; populate `realized_complexity_json`;
- [ ] Assess & close: **Phase 3 (payoff):** the router — task → model from the `.agents/models/*` candidates, driven by

### Phase 8 — 8. Boundaries / placement (per launch/boundaries.yml)

- [ ] Assess & close: Ledger table + write controller + scorecard view → **chat-gateway** (where the projects backend lives).
- [ ] Assess & close: Shared contract types → `libraries/platform/contracts` (alongside the existing billing-credit contract).
- [ ] Assess & close: Estimator calibration → extend `services/project-management/code-pipeline`.
- [ ] Assess & close: Router → new module under `services/project-management` (or extend code-pipeline); reads scorecards +

### Phase 9 — 9. Phase 1 — implemented (this change)

- [ ] Assess & close: `…/db/migration/V131__create_project_management_agent_runs.sql` — `project_management_agent_runs`
- [ ] Assess & close: `…/projects/AgentRunModels.kt` — `@Serdeable` `AgentRunRequest` / `AgentRunAck` /
- [ ] Assess & close: `…/projects/AgentRunRepository.kt` — `@Singleton`, raw JDBC, upsert-by-id (`record`) + scope-filtered
- [ ] Assess & close: `…/projects/AgentRunController.kt` — `@Controller("/backend/projects/agent-runs")`,
- [ ] Assess & close: `src/model-profiles.js` — extracted `MODEL_PROFILES` into its own module (single source; `pipeline.js`
- [ ] Assess & close: `src/model-profile-map.js` — `resolveCoderProfile(modelId, agentRole)` (longest-prefix match over the
- [ ] Assess & close: `scripts/test-model-profile-map.js` + `package.json` `test:model-profiles` — 12 checks, **passing**.
- [ ] Assess & close: JS: `node --check` clean on all touched files; `test:model-profiles` 12/12 pass.

### Phase 10 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/agents-and-models/AGENT_TASK_TELEMETRY_AND_MODEL_ROUTING_DESIGN.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
