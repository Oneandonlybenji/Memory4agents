# Work Plan — Codex Spark

> Generated 2026-06-09 from a full sweep of `.agents/Scrolls/checklists/**` (70+ top-level checklists), the 11 `.agents/apps/*scrolls/` dirs, the 6 `.agents/models/codex/tasks/` specs, and their subdirs.
>
> **Companion files:** [`PLAN_CLAUDE_PRO.md`](./PLAN_CLAUDE_PRO.md) · [`PLAN_CODEX_GPT55.md`](./PLAN_CODEX_GPT55.md).

## How the three lanes relate

Most checklists are **one workstream at three stages**:

```
CLAUDE (decide / design / sequence)  →  GPT55 (implement to spec + tests)  →  SPARK (wire / verify / close out)
```

- **Spark** is the fast, mechanical, bounded lane: scoped slices with a clear definition-of-done and (ideally) a verification command attached. It thrives on closeout, wiring, guards, and verification runs — **not** on open-ended design.
- A **⛔ Needs upstream** tag means wait for Claude's decision and/or GPT55's implementation before the mechanical follow-up makes sense — see the matching row in the companion file.
- The canonical Spark template already exists in this repo: [`wa-aas-sales-send-p0-p1-spark-completion-checklist.md`](../../Scrolls/checklists/wa-aas-sales-send-p0-p1-spark-completion-checklist.md) — every slice there is pre-scoped with closure proof/commands. Use it as the model for how tight a Spark item should be.

## Spark strengths (why these landed here)

Fast / cheap / mechanical / highly-scoped · scaffolding & boilerplate · lint/TS-suppression fixes · file moves & alias rewrites · config/YAML wiring · instrumentation boilerplate · guard & checker implementation · verification/command/smoke runs · checklist closeout with durable evidence.

---

## Lane 1 — The pre-framed Spark backlog (start here)

| Source | Slices | Notes |
| --- | --- | --- |
| `wa-aas-sales-send-p0-p1-spark-completion-checklist.md` (15 open, 1 done) | **P0:** off-host backup + scheduler proof, event-replay/consumer decision-exec, API-versioning route-inventory gate, monitoring baseline (Prometheus/Grafana/OTel), secrets/env validation, route-authorization matrix, request-validation standard. **P1:** analytics warehouse, event pipeline, search, reindex, Temporal, archive/lifecycle, dashboards, caching. | Already Spark-scoped with pre-baked verification commands. Highest-confidence lane — do this first. |
| `wa-aas-sales-send-yaml-checklist.md` (31) | YAML governance audit + registry alignment (module-catalog, architecture-map, boundaries, dependency-graph, ownership, task-queue, apps.yml, navigation, feature-flags, permissions); Compose/secrets/CORS/service-deps; workflow YAML; agent-safety YAML for Tech/Sandbox; final syntax/test review. | Deterministic config audit. |

## Lane 2 — Config, Governance & Guard wiring

| Source | Mechanical work | Notes |
| --- | --- | --- |
| `PRODUCTION_LOGGING_CHECKLIST.md` (22) | Structured-log template enforcement (timestamps/levels/request+trace IDs), redaction policy, per-app `PRODUCTION_LOGGING_COVERAGE` records. | Boilerplate + coverage records. |
| `repo-wide-app-service-separation-checklist.md` (P0/P1 mechanical) | Replace `@sandbox/*` aliases, register every service in workspace catalog + existence guard, fix stale governance metadata, disable fallback/mock in prod builds + runtime assertions, package consolidation. | ⛔ Needs upstream: Claude's route-class + ownership decisions for the non-mechanical rows. |
| `sql-gap-improvement-checklist.md` (P1 guards) | Schema-pack rebuild validation, Flyway duplicate guard, mirror-drift guard, CREATE DATABASE exclusion, CREATE TRIGGER guard. | ⛔ Needs upstream: GPT55 schema-pack regen. |
| `security-improvement-checklist-2026-06-06.md` + `auth-flow-hardening-checklist.md` (audit slice) | Branch-protection evidence enforcement; MFA-lifecycle audit-event boilerplate; public auth-endpoint regression coverage. | ⛔ Needs upstream: Claude's step-up design. |
| `DS_OPTIMIZATION_PHASE_1.md` (25) | Token-drift guard in CI, workspace-glob collision guard, `createSubAppNextConfig` boilerplate consolidation, remove 3 exact-duplicate component groups + 161 unused size tokens. | Mechanical pruning + guards. |
| `auth-pages-best-practices-checklist.md` (universal slice) | Universal page fixes: target size, focus management, ARIA labels, error states, CSRF tokens, rate-limit headers, no-token-leak. | ⛔ Needs upstream: GPT55 page impl as the surface to fix. |

## Lane 3 — Verification, Smoke & Closeout runs

| Source | Verification work | Notes |
| --- | --- | --- |
| `operational-readiness-completion-checklist.md` (20) | Verify `crm.workspace.*`/`crm.operational.alert` emit; confirm dashboards (error-rate, latency, CSRF, mutation-failures, DLQ, search, integrations, auth, reviews, providers, applications) exist; validate paging policies. | Runbook execution. |
| `COMPLETION_CHECKLIST.md` (13) ⚠️ CRM services | Staging-manifest validation, sales/data-pipeline real-data probe, external-API live probe, review-queue e2e, secret-store/sign-off evidence. | Evidence/validation runs. |
| `wa-aas-public-page-best-practices-completion-checklist.md` (4 P2) | Verify `/site-preview/:shareToken` + `/custom-hostname` with real tokens/hosts; Lighthouse runs + Core Web Vitals (LCP/INP/CLS) for `/`, `/pricing`, `/lead-caravan`, published preview. | Perf lab + live verification. |
| `SEO_AEO_AVATAR_COMPLETION_CHECKLIST.md` (3) | Google Search Console property verification, Bing Webmaster Tools setup, weekly performance-review automation. | External account linkage. |
| `BUILD_OPTIMIZATION_CHECKLIST.md` (1) + `root-bun-script-improvement-checklist-2026-06-07.md` (1) | Full release-path dry-run + one full release build; dedupe repeated build-profile constants (optional polish). | ⛔ Needs upstream: backend network/socket env for the release build. |
| `pa-driver-license-renewal-tool-checklist.md` (tooling slice) | Source-freshness check, official-link health-validation command, rule-ID assertions, localStorage guards, plain-language disclaimer copy. | |
| **App-scroll smoke/verification** — `Legalscrolls` (45), `Techscrolls` (44), `CustomerSuccessscrolls` (26), `Sandboxscrolls` (72), `Financescrolls` (51 flags), `Productscrolls` (60 a11y) | Route redirect/smoke tests, authenticated browser smoke, nav-visibility filtering, telemetry injection, alias/test-path fixes + Playwright webserver config, staging-flag validation, a11y test harness. | Bounded per-app verification. |
| `Creativescrolls` / `CREATIVE_DATA` (Playwright slice) + `PRODUCTION_READINESS_CHECKLIST.md` | Playwright create/edit/save/reload/publish/unpublish/fallback scenarios; staging GA-route validation; snapshot-freshness checks. | ⛔ Needs upstream: GPT55 write-path impl. |

## Lane 4 — Docs, Inventory & TS hygiene (mechanical)

| Source | Mechanical work | Notes |
| --- | --- | --- |
| `AGENTS_DOCS_REORG_PHASE_1.md` (18) | Canonical-taxonomy map + alias→app-id table in `.agents/Scrolls/README.md`; repair stale `knowledge-base/Scrolls` pointers; supersede the 2026-06-04 abandoned plan; Phase-2 inventory snapshot. (Phases 2 & 3 already **DONE 2026-06-08**.) | Pointer/inventory work. |
| `markdown-management-checklist.md` (40) | Triage big clusters (roadmap/sandbox-apps 263, apps/sandbox 259, apps/tech 257, App-Shell/memory 161), README hygiene, file-relative link fixes, archive completed, run `quality:readmes`. | ⛔ Needs upstream: Claude's canonical-doc ownership calls. |
| `wa-aas-typescript-completion-checklist.md` (inventory/cleanup slice) | Re-run `any`/file counts + record owner/status per app; remove/justify 3 `@ts-ignore`, 4 eslint-disable, 15 biome-ignore, 9 TODO/FIXME; route validation. | ⛔ Needs upstream: GPT55 strictness migration for the at-scale rows. |
| `testing-scripts-improvement-checklist.md` (wiring slice) | Restore CI env aliases (`env:generate:check`, `env:check`, `test:env`), add Turbo test task + root test command, extend `test-changed.mjs`, sync `run-e2e-all.mjs` list, normalize test/check-types/lint per workspace. | Script wiring + inventory sync. |
| `full-suite-zero-fail-checklist.md` (infra slice) | Separate Playwright `.spec.ts` from Bun unit collection, env-contract-key registration, observability/logging-contract repair, shared theme/UI-token contract repair, restore missing shell-visible search module, fix chat provider-parser test. | Bun-test-infra cleanup. |
| `app-checklist-gap-audit-2026-06-04.md` (cleanup slice) | Remove mock/seed/bridge/offline success paths; record DB row-count evidence; doc-drift repair (broken matrix links, narrative→checkbox conversion, mobile-app/front-end reconcile). | ⛔ Needs upstream: Claude's v0.1 app-set decision. |
| `asset-storage-implementation-checklist.md` (test slice) | Unblock Gradle/KSP stale-output test failures (bind-mount cache churn) + validation passes. | ⛔ Needs upstream: GPT55 variant-worker impl. |
| `game-spawn-launch-checklist.md` (script slice) | Spawn-script scaffolding, validation rules, report generation, quality-gate checks; post-launch runbooks (patch pipeline, rollback, dashboards, support triage). | ⛔ Needs upstream: Claude's design/legal calls. |

---

## Suggested order for Spark

1. **Lane 1** — the pre-framed sales-send Spark slices + YAML governance: highest-confidence, already scoped, do first.
2. **Unblocked guards/wiring** — DS Phase-1 guards, logging boilerplate, AGENTS_DOCS_REORG Phase-1, TS suppression cleanup, testing-scripts wiring.
3. **Verification runs** that don't need upstream — operational-readiness, public-page Lighthouse, SEO/Bing, per-app smoke.
4. **⛔ Needs-upstream items** — pick up as Claude decisions and GPT55 implementations land; the tag tells you what to wait for.

Keep every Spark item shaped like the sales-send template: a contained slice + a verification command + durable evidence on close.
