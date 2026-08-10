# Agent task telemetry → model routing — assessment & design

**Question:** does the project-management backend track tasks, and how do we link "what agents are
doing" + currency / tokens / hours / complexity to it, so we can optimize which model gets which task?

**Short answer:** Tasks exist and are persisted. The *estimation* half of the cost/token/time loop is
already built and substantial. What's missing is a **persisted, realized run ledger keyed to `task_id`** —
the one join nobody has today — plus the feedback loop that turns realized outcomes into routing
decisions. This is closing a loop, not greenfield.

---

## 1. What exists today (confirmed)

### Tasks are there
The projects domain is real (the `projects-backend` dir is a README stub; the runtime lives in
**chat-gateway**, consistent with the known "projects/CRM backend lives in chat-gateway" pattern).

- Domain types: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsStateModels.kt`
- Tables (Flyway, Postgres): `services/chat/chat-gateway/src/main/resources/db/migration/V96__create_project_management_entities.sql`
- `project_management_tasks`: `id`, `project_id`, `title`, `status`, `priority`, `assignee_id`,
  **`estimated_hours`**, `completed`, … (scoped by `organization_id` / `workspace_id` / `user_id`).
- `project_management_time_entries`: **`hours numeric(12,2)`**, `task_id`, `member_name`.
- Summary endpoint already aggregates `totalEstimatedHours` / `totalLoggedHours`
  (`ProjectsSummaryController.kt`).

**Gaps in the task model:** no cost/currency, no tokens, no task-complexity field, and the only "agent"
(`ProjectAgentRecord`: `hourlyRate`, `capacityHours`, `activeTasks`/`completedTasks`) models a **human
team member**, not an LLM/coding agent. There is no agent-*run* (execution) record at all.

### The estimation half of the loop is already built (file-/JSON-based, no DB)
- `services/project-management/code-pipeline/src/pipeline.js` — model profiles
  (`fast/balanced/deep/review-coder` with `costWeight`/`speedWeight`/`accuracyWeight`/`*UsdPer1k`/`bestFor`),
  per-milestone `inputTokens`/`outputTokens`/`dollarEstimate`/`estimatedDurationMinutes`/`primaryModel`,
  and — importantly — **already ingests *actual* usage** if supplied (`normalizeTokenUsageEntries`:
  `inputTokens`/`promptTokens`, `outputTokens`/`completionTokens`, `model`/`modelId`,
  `estimatedDurationMinutes`). Writes `token-usage-report.json` / `billing-ledger.json` artifacts.
- `services/finance/token-manager/src/manager.js` — spend approval + billing ledger; already carries
  `sourceRunId`, `billing {workspaceId/teamId/userId}`, `totalTokens`, `dollarEstimate`, `models`,
  `features`. `services/finance/bill-boy/src/billing.js` turns spend → invoices.
- `services/creative/design-pipeline/src/class-pass-agent.js` — a **concrete** per-model pricing registry
  (real model ids, `inputPerMillion`/`cachedInputPerMillion`/`outputPerMillion`, `currency`, `sourceUrl`,
  `contextWindow`). This is the best pricing source in the repo.
- `apps/tech/src/lib/tokenTracking.ts` — a `TokenUsage` / `ProviderPricing` / `TokenBudget` contract
  (`provider`, `model`, `promptTokens`, `completionTokens`, `cost`, `duration`, `success`, **`projectId`**).
  Currently **localStorage + mock data** ("replace with your state management"). Copied near-verbatim in
  `apps/sandbox` and (per git index) the app-shell platform layer.

### What does NOT exist
- No DB-persisted token/cost/model-usage ledger anywhere (grep over `*.sql`/`*.kt` for
  `token_usage`/`model_run`/`model_usage` → nothing).
- No AI-model registry service (`services/App-Shell/model-management` is a DB-schema graph viewer;
  `model-inventory` is a code/token auditor — both "model" = *data* models).
- No runtime model-routing / "which model for which task" layer. Only in-process planning heuristics.

---

## 2. The load-bearing decision: which agents are we optimizing?

There are two distinct call paths, and the design differs:

- **(A) Chat-product LLM calls** — flow through `services/chat/llm-plugin` (`providers.js`,
  openai/gemini/claude). Optimizing here = per-request model selection inside a product feature.
- **(B) Dev / coding agents** — the `.agents/models/{claude,codex,gemini,grok,on_prem}` trees (this
  session's work), each running in its own harness (Claude Code, Codex CLI, …). **These never touch
  `llm-plugin`.** Their token/cost/hours telemetry comes from harness logs / provider usage exports.

**Target confirmed: (B), dev/coding agents.** It's the plain reading of "optimize what models get what
tasks," and it lines up with the model-tree work and with linking to `project_management_tasks`. (A) is
retained as a future extension in §6 — same table, same scorecards, only the capture point differs
(`llm-plugin` instead of harness usage exports).

Consequence of (B): **do not add fresh provider instrumentation.** The ingestion shape already exists
(`code-pipeline.normalizeTokenUsageEntries`, `token-manager` `sourceRunId`/billing). The missing piece is
**persisting** what they already accept, keyed to `task_id`.

---

## 3. The core: a realized run ledger keyed to `task_id`

One row per agent execution attempt against a task (or sub-unit of work). This is the fact table that
nobody has today and that everything else hangs off.

Proposed `project_management_agent_runs` (new Flyway migration in chat-gateway, same scope columns as the
other `project_management_*` tables):

| column | purpose |
|---|---|
| `run_id` (PK), `organization_id`/`workspace_id`/`user_id` | identity + scope (match existing convention) |
| `task_id` → `project_management_tasks.id`, `project_id` | **the missing join** |
| `model_provider` (anthropic/openai/google/xai/local), `model_id` (`claude-opus-4-8`, `gpt-5.2`, `gemini-2.5-flash`, grok…, local) | which model ran |
| `agent_kind` (the model tree) + `agent_role` (subagent: backend-builder, qa-verifier, …) | what was running |
| `input_tokens`, `cached_input_tokens`, `output_tokens`, `total_tokens` | **tokens** |
| `coder_profile` (fast/balanced/deep/review-coder) | the code-pipeline pricing/routing class the `model_id` maps to |
| `cost_usd numeric`, `pricing_source` (snapshot ref) | **currency** — `cost_usd = profile.inputUsdPer1k·input + profile.outputUsdPer1k·output` (code-pipeline `MODEL_PROFILES`) |
| `started_at`, `ended_at`, `duration_ms` | **hours** (wall-clock the user actually waited) |
| `status` (success/partial/failure), `verification_passed bool`, `retries`, `error_class` | **outcome** — required to optimize on $/successful-task, not just $/call |
| `realized_complexity_json` (files_touched, diff_size, tool_calls, retries) | **realized complexity** signal |
| `spend_request_id` / `billing_ledger_id`, `source_run_id` | links to finance + code-pipeline (no re-implementation) |

Write path: a thin `POST /backend/projects/agent-runs` controller in chat-gateway that accepts the same
normalized usage shape `code-pipeline` already emits, plus `task_id`. Harnesses (or a small adapter that
reads their usage export) post one row per run.

---

## 4. Complexity needs both directions (this is what enables routing)

"Add a complexity field" alone does **not** enable routing. Routing needs an **a-priori estimate**
(available *before* assignment); the ledger captures **realized** complexity *after*. The optimization is
a loop:

```
estimate(task) ──route──▶ model ──execute──▶ ledger(realized) ──calibrate──▶ better estimate(next task)
```

- **A-priori:** add `complexity` (enum S/M/L/XL or points) + optional `complexity_score` to
  `TaskRecord` / `project_management_tasks`. Seed signals already conceptually exist (the unwired
  `personal_airtable.tasks` mirror even has `dfficulty`/`importance`/`urgency`/`estimated_time_to_complete`
  columns — evidence the team already thinks in these terms).
- **Realized:** `realized_complexity_json` in the ledger (§3).
- **Calibration:** realized rows correct the estimator that `code-pipeline` already implements — so this
  *extends* code-pipeline rather than replacing it.

---

## 5. The optimization read model ("which model gets which task")

Two layers, both downstream of the ledger:

1. **Model scorecards (batch / view):** aggregate the ledger by `(task_type × complexity bucket × model)`
   → `avg_cost_usd`, `avg_duration_ms`, `success_rate`, **`usd_per_successful_task`**. A SQL view or
   materialized view over `project_management_agent_runs`. This alone answers the question retrospectively.
2. **Router (payoff phase, not Phase 1):** given a new task (type + a-priori complexity + budget/latency
   constraints), pick a model from the candidate set = the `.agents/models/*` trees. **The class-selection
   half already exists** — `code-pipeline`'s `defaultModelForMilestone()` maps effort/risk → coder profile,
   and `costWeight/speedWeight/accuracyWeight/bestFor` rank profiles. The router's job is the remaining hop:
   profile → a concrete candidate model in that class, tuned by the realized scorecards. Keep it scoped as
   the payoff, after the ledger proves out.

---

## 6. Prerequisites / cleanups this exposes

- **Canonical pricing = code-pipeline `MODEL_PROFILES`** (decided). Three pricing tables exist
  (`code-pipeline` MODEL_PROFILES, `design-pipeline` `modelProfiles`, `tokenTracking` `PROVIDER_PRICING`);
  code-pipeline is canonical for *these dev/coding tasks* because its taxonomy **is** the routing axis —
  `fast/balanced/deep/review-coder` with `inputUsdPer1k`/`outputUsdPer1k`, and `defaultModelForMilestone()`
  (`pipeline.js:649`) already maps effort/risk → profile. The ledger's `cost_usd`, the scorecards, and the
  router all read from it.
  - **Implied prerequisite — a `model_id → coder_profile` map.** code-pipeline prices by *profile*, not by
    concrete model, but the ledger records the concrete `model_id` that ran. So map each `.agents/models/*`
    candidate to a profile (e.g. opus→`deep-coder`, sonnet→`balanced-coder`, haiku→`fast-coder`, a
    review/QA pass→`review-coder`; gemini/grok/local placed by their cost/accuracy tier). This one small
    map is what lets realized `cost_usd` use the right per-1k rate. Store the chosen `coder_profile` on the
    ledger row so historical rows stay correct if the map later changes.
  - **Known trade-off (accepted):** profile pricing is class-level, so two models in the same profile bill
    at the same modeled rate even if vendor list prices differ. That's correct for *routing/optimization*
    (you compare classes). If billing-accurate invoices are ever needed, reconcile against concrete vendor
    rates (`design-pipeline` has them) at the finance/`bill-boy` layer — not in this ledger.
- **Promote the `TokenUsage` contract off localStorage.** `apps/tech/src/lib/tokenTracking.ts` is the right
  *shape* (it even has `projectId`); back it with the ledger API instead of mock/localStorage, and dedupe
  the copies. (Note: the app-shell platform copy was only confirmable via git index this session, not on
  disk — verify the live path before touching it.)
- **Disambiguate "agent."** `ProjectAgentRecord` = human team member. The new ledger introduces the *model*
  agent. Keep them distinct fields; don't overload `assignee_id`.
- **Alternative (A):** if the target is chat-product LLM calls, the only change is the capture point —
  instrument `llm-plugin`'s `callProvider` to emit the same ledger row (provider responses already include
  usage). Same table, same scorecards.

---

## 7. Suggested phasing

- **Phase 0 (decide):** ~~B vs A~~ → **B confirmed**; ~~canonical pricing~~ → **code-pipeline `MODEL_PROFILES` confirmed**. Only build-step left here: write the `model_id → coder_profile` map for the `.agents/models/*` candidates.
- **Phase 1 (the join — smallest valuable slice):** `project_management_agent_runs` table + `POST
  /backend/projects/agent-runs` + a one-shot adapter that posts harness usage exports keyed to `task_id`.
  Now currency/tokens/hours/outcome are persisted against real tasks. Add the read-only scorecard view.
- **Phase 2 (complexity loop):** add a-priori `complexity` to tasks; populate `realized_complexity_json`;
  wire calibration back into `code-pipeline`'s estimator.
- **Phase 3 (payoff):** the router — task → model from the `.agents/models/*` candidates, driven by
  scorecards + budget/latency constraints.

---

## 8. Boundaries / placement (per `launch/boundaries.yml`)

- Ledger table + write controller + scorecard view → **chat-gateway** (where the projects backend lives).
- Shared contract types → `libraries/platform/contracts` (alongside the existing billing-credit contract).
- Estimator calibration → extend `services/project-management/code-pipeline`.
- Router → new module under `services/project-management` (or extend code-pipeline); reads scorecards +
  pricing, never imports app code.

---

*Decisions locked: §2 → B (dev/coding agents); §6 → code-pipeline `MODEL_PROFILES`. All later phases
depend on the Phase-1 ledger existing first.*

---

## 9. Phase 1 — implemented (this change)

Decisions locked (B + code-pipeline pricing), Phase 1 built. Files:

**chat-gateway (Kotlin/Micronaut/Postgres) — the ledger + API**
- `…/db/migration/V131__create_project_management_agent_runs.sql` — `project_management_agent_runs`
  table (scope columns + FKs mirroring the other `project_management_*` tables; `CHECK` constraints on
  `coder_profile` and `status`; partial-unique indexes on `(scope, id)` for idempotent re-POST; task_id /
  model_id / scope indexes) + the `project_management_agent_run_scorecards` analytics view.
  **Version V131 chosen because it's free across *both* Flyway dirs** (chat-gateway max V129, app-shell
  `db/app-shell/migration` already uses V130 — the known cross-dir uniqueness constraint).
- `…/projects/AgentRunModels.kt` — `@Serdeable` `AgentRunRequest` / `AgentRunAck` /
  `AgentRunScorecardRow` / `AgentRunScorecardsResponse` + the profile/status enums.
- `…/projects/AgentRunRepository.kt` — `@Singleton`, raw JDBC, upsert-by-id (`record`) + scope-filtered
  aggregation (`scorecards`). Reuses `scopePredicate`/`bindScope`/`bindScopeColumns` (promoted
  `private`→`internal` in `ProjectsNativeRepository.kt`) — no scope-logic duplication.
- `…/projects/AgentRunController.kt` — `@Controller("/backend/projects/agent-runs")`,
  `POST` (write access) records a run, `GET /scorecards` (read access) returns the scorecards. Same
  `AuthenticatedSessionResolver` + `ProjectsAccessPolicy` pattern as `ProjectsEntityWriteController`.

**code-pipeline (JS) — canonical pricing/profile resolution**
- `src/model-profiles.js` — extracted `MODEL_PROFILES` into its own module (single source; `pipeline.js`
  now imports it). *Done partly to decouple from a **pre-existing** broken require in `pipeline.js`:
  `services/finance/token-manager` requires `…/contracts/billing-credit-contract.cjs`, which does not
  exist anywhere in the tree — so `npm test` (smoke-test) already fails before this change. Flagged, not
  fixed (out of scope; finance-contract relocation drift).*
- `src/model-profile-map.js` — `resolveCoderProfile(modelId, agentRole)` (longest-prefix match over the
  `.agents/models/*` candidates; QA/review role → `review-coder`; unknown → `balanced-coder`) +
  `computeRunCost({…})` → `{ coderProfile, costUsd, pricingSource:'code-pipeline' }`.
- `scripts/test-model-profile-map.js` + `package.json` `test:model-profiles` — 12 checks, **passing**.

**POST `/backend/projects/agent-runs` contract** (caller resolves `coderProfile`+`costUsd` via
code-pipeline, then posts): `{ id, taskId, projectId?, modelProvider, modelId, agentKind, agentRole?,
coderProfile, inputTokens, cachedInputTokens, outputTokens, totalTokens, costUsd, pricingSource,
startedAt?, endedAt?, durationMs?, status, verificationPassed?, retries, errorClass?,
realizedComplexityJson?, spendRequestId?, billingLedgerId?, sourceRunId? }`.

**Verification status**
- JS: `node --check` clean on all touched files; `test:model-profiles` 12/12 pass.
- New files secret-free; Kotlin imports stay within `chat.gateway.*` (no boundary crossing).
- **Pending — Kotlin compile**: requires the full chat-gateway Gradle build (~16 min, off the 9p mount).
  Not run here.
- **Blocked in this working tree**: `bun run check:repo-structure` fails on a stale moved path
  (`apps/app-shell-next/platform-ops/…`) — pre-existing app-shell relocation drift, unrelated.

**Not yet wired (Phase 1.5 / next):** the harness usage-export → `POST` adapter that actually emits rows
keyed to `task_id`. The endpoint, pricing resolver, and scorecards are ready to receive them.
