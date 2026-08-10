# Work Plan — Fable

> Generated 2026-06-10 from the same sweep that produced the companion plans (`.agents/Scrolls/checklists/**`, the 11 `.agents/apps/*scrolls/` dirs, the 6 `.agents/models/codex/tasks/` specs) plus `.agents/models/claude/ORCHESTRATION.md`.
>
> **Companion files:** [`PLAN_CLAUDE_PRO.md`](./PLAN_CLAUDE_PRO.md) (Opus) · [`PLAN_CODEX_GPT55.md`](./PLAN_CODEX_GPT55.md) (Codex) · [`PLAN_CODEX_SPARK.md`](./PLAN_CODEX_SPARK.md) (Spark) · [`AGENT_WORK_INDEX.md`](./AGENT_WORK_INDEX.md). Read "How the lanes relate" before dispatching.

## How the four lanes relate

Most checklists are **one workstream at several stages**, not separate piles:

```
OPUS                FABLE                   CODEX (GPT-5.5)         CODEX SPARK
decide / design  →  structure / wire     →  implement to spec   →  verify / close out
the hard calls      the contracts & glue    + full test suites     mechanical + evidence
```

- **Fable** is the **seam-maker**: it turns Opus's decisions (ADR, policy, ownership call) into *stable interfaces Codex can build against* — catalog/contract/registry schemas, generated-model sync, event-router mappings, idempotency/observability contracts, and the CI guards that keep those seams from drifting. It plans and sequences; it does not grind out per-feature business logic (that's Codex) or open-ended product/security design (that's Opus).
- An **⛔ Blocked-on-Opus** tag means the upstream decision (policy, ownership, technology selection) must land first — see the matching row in [`PLAN_CLAUDE_PRO.md`](./PLAN_CLAUDE_PRO.md). If the decision artifact isn't there, ping for it rather than inventing the architecture.
- A **→ Codex builds** / **→ Spark closes** note means once the seam exists, the heavy impl / mechanical verification belongs to that lane — Fable stops at a working, tested *contract*, not the full feature.

## Fable strengths (why these landed here)

Contract & schema definition · generated-model / schema-pack sync + drift guards · event-catalog edits + router mapping · app-registry & service-catalog source-of-truth · cross-boundary wiring (events/workflows/webhooks/auth/observability) · idempotency & Activity scaffolding · CI `generate-*`/`check-*` guard authorship · planning + acceptance criteria + dependency sequencing for the other lanes.

**Acceptance bar for every Fable item:** (1) a stable interface/schema (YAML / TS contract / OpenAPI / SQL), (2) a CI validation (`generate-*`, `check-*`, or drift guard), and (3) at least one promoted app/service that consumes the contract and passes. Only then hand to Codex/Spark.

---

## Lane 1 — Contracts & generated-model sync

| Source | Seam to produce | Depends on / hands off |
| --- | --- | --- |
| `sql-gap-improvement-checklist.md` (P0/P1) | Mark app-local schema files generated/read-only; pin canonical Flyway roots per domain; add schema-pack **freshness/rebuild-validation** + mirror-drift + Flyway-duplicate guards in CI. | ⛔ Opus: schema ownership + dual-migration decision. → Codex builds: the actual pack regen. → Spark closes: guard runs. |
| `BLOCKED_GAP_COMPLETION_CHECKLIST.md` (§6) | Pick the canonical contract source for app route APIs (Micronaut annotations vs OpenAPI vs manifest); stand up the generator + freshness check; emit client stubs to replace hand-written models; wire `full-ga-contract-test-matrix.test.ts` as the drift guard. | ⛔ Opus: ROUTE_AUDIT ownership classification. → Codex builds: feature code against the stubs. |
| `repo-wide-app-service-separation-checklist.md` (P1) | Generate the service-owned controller-route + Flyway table-ownership inventory; expose it so app contract-tests consume the generated artifact instead of service source. | ⛔ Opus: app API route-class + ownership policy. |

## Lane 2 — Events, workflows & webhooks (wiring)

| Source | Seam to produce | Depends on / hands off |
| --- | --- | --- |
| `PLATFORM_EVENTS_TEMPORAL_WORKFLOW_CHECKLIST.md` (127) | Edit `libraries/content/tracking/src/data/platform-event-catalog.json` for every workflow-eligible event (`lane`, `allowedOrigins`, `metadataSchema`, `workflow.idempotencyKeys`); update `PlatformEventTemporalWorkflowRouter` per-app mapping; add `generate-platform-event-catalog` + `check-platform-event-catalog` CI. Per-app catalog specs: App-Shell (order/billing/workspace/team/recovery), Chat (conversation/reply/integration), CRM (entity/document), Finance (expense/report/ingestion), PM (task/SLA/sync-conflict). | ⛔ Opus: catalog edits, router-mapping strategy, P0/P1/P2 ordering. → Codex builds: typed workflows + Activities. |
| `PLATFORM_EVENTS_TEMPORAL_WORKFLOW_CHECKLIST.md` (per-app + line 62) | Define per-workflow idempotency-key set (order_id, subscription_id, …) and assert outbox records match catalog keys; register task queues + resolve names through `TemporalConfiguration.taskQueue(...)` with configured prefixes. | ⛔ Opus: per-app workflow scope. → Codex builds: Activity/Signal/Query impl + `TestWorkflowEnvironment` coverage. |
| `WEBHOOK_SCALING_IMPLEMENTATION_CHECKLIST.md` (147) | Define the transactional-outbox schema (`event_id`, `delivery_id`, `tenant_id`, `event_type`, `payload`, `created_at` + delivery-identity uniqueness); the HMAC signature envelope + endpoint-secret rotation audit shape; the per-endpoint rate-limit + observability field set (success rate, p95/p99, DLQ rate, tenant throughput); DLQ/replay contract. | ⛔ Opus: queue/stream tech selection + ordering model + gate design. → Codex builds: outbox/fanout/worker impl + tier tests. → Spark closes: HTTP delivery policy. |

## Lane 3 — App-registry, service-catalog & boundary glue

| Source | Seam to produce | Depends on / hands off |
| --- | --- | --- |
| `.agents/models/codex/tasks/003-create-app-registry.md` | Define `platform/app-registry/{apps,navigation,feature-flags,permissions}.yml` as the registry-backed source of truth; dedup hand-maintained registries; make shell/admin routes resolve through shared access helpers. | ⛔ Opus: app-shell scope (core/promoted/transitional list). → Codex builds: registry loading + flag/permission resolution. |
| `repo-wide-app-service-separation-checklist.md` (P1 §Service Workspace Ownership) | Register every active service in `libraries/contracts/platform/src/service-workspace-catalog.ts` (path, owner app, readiness, verification command) — incl. `services/App-Shell/{app-shell,identity,platform}`, `services/project-management/projects-backend`; add a catalog-path existence guard. | ⛔ Opus: final backend homes for CRM/Creative/Projects. → Spark closes: catalog registration runs. |
| `repo-wide-app-service-separation-checklist.md` (P0 route/import) | Encode the allowed route-class contract (proxy/auth-proxy/facade/plugin/CSP/control-plane); add App-Shell + Chat app-API guards (no durable mutations in `/api/**`, bounded `[...backendPath]` proxying); add app-to-service + app-to-app import guards (allowlisted `Sandbox*RouteBridge` shims, `@sandbox/*` → `@wa-aas/workspace-ui`); wire `quality:app-service-boundaries` + `quality:shell-cross-app`. | ⛔ Opus: route-class + boundary rules. → Spark closes: alias rewrites at scale. |
| `BLOCKED_GAP_COMPLETION_CHECKLIST.md` (§7) | Define the app **promotion gate** (typecheck + build + e2e/smoke must pass before `module-catalog.yml` marks an app promoted); capture failures in an ADR/promotion checklist. | ⛔ Opus: which apps promote. → Spark closes: gate runs + evidence. |

## Lane 4 — Auth/identity & observability wiring

| Source | Seam to produce | Depends on / hands off |
| --- | --- | --- |
| `.agents/models/codex/tasks/002-create-identity-service.md` | Define the `services/identity` contract: resolve session headers → stable identity + a permission-resolution interface reused by shell registries + admin routes; document `platform/security/access-policies.yml` for promoted control-plane routes. | ⛔ Opus: session-context strategy (step-up/CSRF/MFA). → Codex builds: derivation + permission checks. |
| `.agents/models/codex/tasks/005-wire-auth-flow.md` | Define the shared operator **error-envelope** for auth failures; the browser-mutation-protection contract (`apps/app-shell-app/src/lib/security/browser-mutation-protection.ts`); session-derived access-rule alignment between shell + promoted services. | ⛔ Opus: step-up flow + CSRF/session-binding design. → Codex builds: controllers/proxy + completion-gate tests. |
| `.agents/models/codex/tasks/006-create-observability-layer.md` + `PRODUCTION_LOGGING_CHECKLIST.md` | Define the health/readiness contract (`libraries/contracts/platform/src/control-plane.ts`), the shared metric/trace/alert/dashboard schema, and the structured-log template (timestamps/levels/request+trace IDs + redaction policy); declare per-service observability ownership. | ⛔ Opus: observability ownership. → Codex builds: emit + dashboards. → Spark closes: per-app coverage records. |
| `posthog-all-apps-implementation-checklist-2026-06-06.md` (P0 provider/env/privacy) | Extend `libraries/platform/app-shell/src/tracking/config.ts` with the `posthog` provider; define the `NEXT_PUBLIC_POSTHOG_*` env contract + CSP; bake privacy defaults (`before_send` token/secret/session filtering, `autocapture/capture_pageview/capture_pageleave: false`, input masking in sensitive workspaces). | ⛔ Opus: provider architecture + privacy defaults. → Codex builds: per-app bootstrap. → Spark closes: env/CSP wiring. |

## Lane 5 — Planning, acceptance criteria & sequencing (the orchestrator role)

This lane has few standalone checklist rows — it's the `repo-orchestrator` function applied across the whole backlog.

| Item | What Fable produces |
| --- | --- |
| **Codex-task dependency graph (001–006)** | Sequence the foundational contracts: `{002 identity, 003 app-registry} → {001 shell bootstrap, 004 CRM subapp, 005 auth-flow} → {006 observability}` (006 can run in parallel). Publish the order so Codex doesn't start a blocked task. |
| **Per-slice acceptance criteria** | For each Fable seam above, write the checkable definition-of-done (interface + CI guard + one consuming app/service) so Codex/Spark inherit an unambiguous target. |
| **Platform-wiring backlog ordering** | Enforce the gate chain from `PLATFORM_EVENTS_TEMPORAL_WORKFLOW_CHECKLIST.md`: P0 (event capture + router mapping + idempotency schema) → P1 (per-app workflows, Continue-As-New, Activity/Signal/Query) → P2 (100M tier, regional resilience). |

---

## Where these came from (reclassifications)

Fable's lane was previously folded into the other three plans. When Fable picks an item up, update the source checklist + the companion plan so the lanes don't collide:

- **Schema-pack freshness contracts + CI** — was in `PLAN_CODEX_GPT55` (impl). Fable owns the guards/sync; Codex still does the regen.
- **Event-catalog edits + generator + router mapping** — was split across all three. Fable owns the catalog→`generate-*`→CI→router orchestration.
- **service-workspace-catalog registration** — was in `PLAN_CODEX_SPARK` (mechanical). Fable owns the schema + existence guard; Spark runs the registration.
- **App-registry source-of-truth + generated-contract consumption** — was in `PLAN_CLAUDE_PRO` (decision). Opus still decides scope; Fable owns the config schema + import guards.

## Suggested order for Fable

1. **Unblock the foundation** — define the codex-task contracts in dependency order (identity 002 + app-registry 003 first), so Codex's task-spec impl and the shell bootstrap can start.
2. **Stand up the generated-contract pipeline** — canonical contract source + generator + drift guard (`BLOCKED_GAP_COMPLETION_CHECKLIST` §6, `sql-gap` packs) so hand-written models stop being the source of truth.
3. **Wire the platform seams** — event-catalog + router mapping, webhook outbox/signature contract, PostHog provider + env contract (each ⛔ until its Opus decision lands; pull as they do).
4. **Boundary & registry glue** — service-workspace-catalog, route-class + import guards, promotion gate — the seams that keep apps/services from drifting while Codex builds.
5. **Throughout** — maintain the dependency graph + acceptance criteria so Codex and Spark always have an unblocked, checkable target.
