---
status: active
source-report: .agents/reports/agents-and-models/AGENT_WORK_INDEX.md
source-basename: AGENT_WORK_INDEX.md
category: agents-and-models
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/AGENT_WORK_INDEX_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# AGENT_WORK_INDEX — execution checklist

Source report: `AGENT_WORK_INDEX.md` (`.agents/reports/agents-and-models/AGENT_WORK_INDEX.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Agent Work Index — who works on what — sections: The flow; The four agents at a glance; Opus — decision lanes (detail in PLAN_CLAUDE_PRO.md); Fable — structural / wiring lanes (detail in PLAN_FABLE.md); Codex (GPT-5.5) — implementation lanes (detail in PLAN_CODEX_GPT55.md); Codex Spark — closeout lanes (detail in PLAN_CODEX_SPARK.md); Dispatch order (across the board).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/agents-and-models/AGENT_WORK_INDEX.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Opus — decision lanes (detail in PLAN_CLAUDE_PRO.md)

- [ ] Assess & close: **Security, Auth & Tenancy** — global authorization model, RLS context-setting, step-up/MFA flow design, ownership-transfer & webhook signature/replay policy, canonical SQL ownership + the RLS architectural decision.
- [ ] Assess & close: **App/Service Boundaries & Packaging** — allowed app-API route classes, app-shell package extraction (kill app-imports-app), sandbox-bridge retirement sequencing, backend ownership for content/theme/deck/lead-magnet records.
- [ ] Assess & close: **Design System & Docs Strategy** — audit-gating policy, the relocate-DS-vs-facade big bet, bridge-file keep/migrate/remove calls, canonical-doc ownership.
- [ ] Assess & close: **Cross-App Integration, Events & Observability** — PostHog provider + privacy architecture, event-catalog/router mapping & backlog ordering, webhook queue/stream technology selection, foundational contracts (codex tasks 001–006).
- [ ] Assess & close: **Product Scoping & Orchestration** — v0.1 first-user app-set + the single launch gate, the WAVE_2/3/4 escalation (needs a human call), Creative/CRM/PM strategy, game-spawn design/legal/safety.

### Phase 3 — Fable — structural / wiring lanes (detail in PLAN_FABLE.md)

- [ ] Assess & close: **Contracts & generated-model sync** — pick the canonical contract source + generator/drift guard so hand-written models stop being source-of-truth; schema-pack freshness + mirror-drift guards.
- [ ] Assess & close: **Events / workflows / webhooks wiring** — event-catalog edits + router mapping, per-workflow idempotency keys + task-queue registration, transactional-outbox + HMAC-signature contracts.
- [ ] Assess & close: **App-registry / service-catalog / boundary glue** — `apps/navigation/feature-flags/permissions.yml` source-of-truth, service-workspace-catalog registration + existence guard, route-class + import guards, app promotion gate.
- [ ] Assess & close: **Auth/identity & observability wiring** — identity-service contract, operator error-envelope + browser-mutation-protection, health/metric/trace/log contracts, PostHog provider + env/privacy contract.
- [ ] Assess & close: **Planning, acceptance criteria & sequencing** — the `repo-orchestrator` role: codex-task dependency graph (001–006), per-slice definition-of-done, platform-wiring P0→P1→P2 ordering.

### Phase 4 — Codex (GPT-5.5) — implementation lanes (detail in PLAN_CODEX_GPT55.md)

- [ ] Assess & close: **Auth & Access impl** — sign-in/create-account/reset/OAuth with full test coverage, auth controllers + proxy hardening, per-module RBAC + RLS policies. *(⛔ blocked on Opus policy/contracts.)*
- [ ] Assess & close: **Data, Schema & Persistence** — schema-pack regen, generated contracts, Creative fixture→runtime write paths + builder state machine, PM native-entity write paths + lazy backfill, asset variant-generation worker.
- [ ] Assess & close: **Platform Services & Integrations** — typed Temporal workflows per app, webhook outbox/fanout/workers, PostHog provider impl, Mailgun cold-email workflow, LinkedIn hosted-browser service, codex tasks 001–006 impl.
- [ ] Assess & close: **Feature Build at scale** — CRM market-parity (pipeline/forecasting/automation/reporting), CRM workflow executors, user-profile page, Vite→Next migration (78 apps), game store metadata + a11y matrix.
- [ ] Assess & close: **Quality at scale** — TS strictness migration, Bun build-speed, E2E infra + full-suite zero-fail.

### Phase 5 — Codex Spark — closeout lanes (detail in PLAN_CODEX_SPARK.md)

- [ ] Assess & close: **Pre-framed Spark backlog (start here)** — the sales-send P0/P1 slices (backup/scheduler proof, monitoring baseline, secrets/env validation, route-authorization matrix, etc.) + YAML governance audit. Highest-confidence, already scoped.
- [ ] Assess & close: **Config, Governance & Guard wiring** — structured-log enforcement, alias replacement + service-catalog guards, schema-pack/Flyway/mirror-drift guards, DS Phase-1 token-drift guards, universal auth-page a11y/CSRF fixes.
- [ ] Assess & close: **Verification, Smoke & Closeout runs** — operational-readiness dashboards, CRM staging probes, public-page Lighthouse/CWV, SEO account linkage, per-app scroll smoke (Legal/Tech/CustomerSuccess/Sandbox/Finance/Product), Creative Playwright flows.
- [ ] Assess & close: **Docs, Inventory & TS hygiene** — AGENTS docs reorg, markdown triage, `any`/suppression inventory cleanup, testing-script wiring, Bun test-infra cleanup, mock/seed removal + row-count evidence.

### Phase 6 — Dispatch order (across the board)

- [ ] Assess & close: **Opus unblocks** the decisions everything waits on (RLS/RBAC contracts, boundary/package ownership, task-spec contracts 001–006, v0.1 app-set + launch gate).
- [ ] Assess & close: **Fable wires** the contracts and registry/event glue so Codex has stable seams to build against.
- [ ] Assess & close: **Codex builds** the big contained services that aren't blocked, then per-app features, then quality-at-scale.
- [ ] Assess & close: **Spark closes out** — start with the pre-framed sales-send/YAML lane, then unblocked guards/wiring, then verification runs; pick up `⛔ Needs upstream` items as Opus/Fable/Codex land.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/agents-and-models/AGENT_WORK_INDEX.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
