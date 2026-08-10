# Agent Work Index — who works on what

> Generated 2026-06-10. One-page router across the four execution agents and the detailed
> per-agent work plans. For the full backlog of each lane, open the linked `PLAN_*.md`.
>
> **Companions:** [`PLAN_CLAUDE_PRO.md`](./PLAN_CLAUDE_PRO.md) (Opus) · [`PLAN_FABLE.md`](./PLAN_FABLE.md) (Fable) · [`PLAN_CODEX_GPT55.md`](./PLAN_CODEX_GPT55.md) (Codex) · [`PLAN_CODEX_SPARK.md`](./PLAN_CODEX_SPARK.md) (Codex Spark).

## The flow

Most checklists are **one workstream at several stages**, not separate piles:

```
OPUS                FABLE                   CODEX (GPT-5.5)         CODEX SPARK
decide / design  →  structure / wire     →  implement to spec   →  verify / close out
the hard calls      the contracts & glue    + full test suites     mechanical + evidence
```

`OPUS → FABLE → CODEX → SPARK`. Anything not owned by your lane is owned by an adjacent one — if a
decision/contract you need is missing, that's the signal it belongs upstream; ping for it, don't guess.

## The four agents at a glance

| Agent | Tier / model | Owns | Strengths | Plan |
|---|---|---|---|---|
| **Opus** (Claude Pro) | opus | Decisions expensive to get wrong: security/RLS/RBAC policy, boundary & packaging ownership, schema ownership, event/queue/observability architecture, product scoping. Produces specs/ADRs/contracts that unblock the others. | Ambiguous cross-cutting architecture, security & tenancy reasoning, nuanced ADRs, judgment-heavy refactors. | [`PLAN_CLAUDE_PRO.md`](./PLAN_CLAUDE_PRO.md) |
| **Fable** | fable | Structural follow-through on Opus decisions: planning + acceptance criteria, schema/contract & generated-model sync, cross-boundary wiring (events, workflows, webhooks, app-registry, auth/identity, observability hookups). | Fast structured work that needs repo context but not open-ended judgment; keeping contracts and generated code in sync; gluing modules together. | [`PLAN_FABLE.md`](./PLAN_FABLE.md) |
| **Codex** (GPT-5.5) | gpt-5.5 | Heavy implementation: substantial well-specified features & services with full test coverage. Turns Opus specs + Fable contracts into working code. | Contained backend & frontend features, algorithmic/state-machine work, complex specified TS & Kotlin, per-app build at scale. | [`PLAN_CODEX_GPT55.md`](./PLAN_CODEX_GPT55.md) |
| **Codex Spark** | spark | Fast, mechanical, bounded closeout: scaffolding/boilerplate, lint/TS-suppression fixes, file moves & alias rewrites, config/YAML wiring, guards/checkers, verification & smoke runs, checklist closeout with durable evidence. | Highly-scoped slices with a clear definition-of-done and a verification command attached. | [`PLAN_CODEX_SPARK.md`](./PLAN_CODEX_SPARK.md) |

> The same tiering drives the Claude-harness subagents (`.agents/models/claude/ORCHESTRATION.md`):
> `repo-orchestrator`/`schema-migrator`/`integration-engineer` are pinned to **fable**; `backend-builder`/`frontend-builder` to **opus**; `research-navigator`→haiku, `qa-verifier`→sonnet.

## Opus — decision lanes (detail in `PLAN_CLAUDE_PRO.md`)

1. **Security, Auth & Tenancy** — global authorization model, RLS context-setting, step-up/MFA flow design, ownership-transfer & webhook signature/replay policy, canonical SQL ownership + the RLS architectural decision.
2. **App/Service Boundaries & Packaging** — allowed app-API route classes, app-shell package extraction (kill app-imports-app), sandbox-bridge retirement sequencing, backend ownership for content/theme/deck/lead-magnet records.
3. **Design System & Docs Strategy** — audit-gating policy, the relocate-DS-vs-facade big bet, bridge-file keep/migrate/remove calls, canonical-doc ownership.
4. **Cross-App Integration, Events & Observability** — PostHog provider + privacy architecture, event-catalog/router mapping & backlog ordering, webhook queue/stream technology selection, foundational contracts (codex tasks 001–006).
5. **Product Scoping & Orchestration** — v0.1 first-user app-set + the single launch gate, the WAVE_2/3/4 escalation (needs a human call), Creative/CRM/PM strategy, game-spawn design/legal/safety.

## Fable — structural / wiring lanes (detail in `PLAN_FABLE.md`)

1. **Contracts & generated-model sync** — pick the canonical contract source + generator/drift guard so hand-written models stop being source-of-truth; schema-pack freshness + mirror-drift guards.
2. **Events / workflows / webhooks wiring** — event-catalog edits + router mapping, per-workflow idempotency keys + task-queue registration, transactional-outbox + HMAC-signature contracts.
3. **App-registry / service-catalog / boundary glue** — `apps/navigation/feature-flags/permissions.yml` source-of-truth, service-workspace-catalog registration + existence guard, route-class + import guards, app promotion gate.
4. **Auth/identity & observability wiring** — identity-service contract, operator error-envelope + browser-mutation-protection, health/metric/trace/log contracts, PostHog provider + env/privacy contract.
5. **Planning, acceptance criteria & sequencing** — the `repo-orchestrator` role: codex-task dependency graph (001–006), per-slice definition-of-done, platform-wiring P0→P1→P2 ordering.

> **Acceptance bar:** every Fable seam ships with a stable interface + a CI guard + one consuming app/service that passes — then it hands to Codex/Spark.

## Codex (GPT-5.5) — implementation lanes (detail in `PLAN_CODEX_GPT55.md`)

1. **Auth & Access impl** — sign-in/create-account/reset/OAuth with full test coverage, auth controllers + proxy hardening, per-module RBAC + RLS policies. *(⛔ blocked on Opus policy/contracts.)*
2. **Data, Schema & Persistence** — schema-pack regen, generated contracts, Creative fixture→runtime write paths + builder state machine, PM native-entity write paths + lazy backfill, asset variant-generation worker.
3. **Platform Services & Integrations** — typed Temporal workflows per app, webhook outbox/fanout/workers, PostHog provider impl, Mailgun cold-email workflow, LinkedIn hosted-browser service, codex tasks 001–006 impl.
4. **Feature Build at scale** — CRM market-parity (pipeline/forecasting/automation/reporting), CRM workflow executors, user-profile page, Vite→Next migration (78 apps), game store metadata + a11y matrix.
5. **Quality at scale** — TS strictness migration, Bun build-speed, E2E infra + full-suite zero-fail.

## Codex Spark — closeout lanes (detail in `PLAN_CODEX_SPARK.md`)

1. **Pre-framed Spark backlog (start here)** — the sales-send P0/P1 slices (backup/scheduler proof, monitoring baseline, secrets/env validation, route-authorization matrix, etc.) + YAML governance audit. Highest-confidence, already scoped.
2. **Config, Governance & Guard wiring** — structured-log enforcement, alias replacement + service-catalog guards, schema-pack/Flyway/mirror-drift guards, DS Phase-1 token-drift guards, universal auth-page a11y/CSRF fixes.
3. **Verification, Smoke & Closeout runs** — operational-readiness dashboards, CRM staging probes, public-page Lighthouse/CWV, SEO account linkage, per-app scroll smoke (Legal/Tech/CustomerSuccess/Sandbox/Finance/Product), Creative Playwright flows.
4. **Docs, Inventory & TS hygiene** — AGENTS docs reorg, markdown triage, `any`/suppression inventory cleanup, testing-script wiring, Bun test-infra cleanup, mock/seed removal + row-count evidence.

## Dispatch order (across the board)

1. **Opus unblocks** the decisions everything waits on (RLS/RBAC contracts, boundary/package ownership, task-spec contracts 001–006, v0.1 app-set + launch gate).
2. **Fable wires** the contracts and registry/event glue so Codex has stable seams to build against.
3. **Codex builds** the big contained services that aren't blocked, then per-app features, then quality-at-scale.
4. **Spark closes out** — start with the pre-framed sales-send/YAML lane, then unblocked guards/wiring, then verification runs; pick up `⛔ Needs upstream` items as Opus/Fable/Codex land.
