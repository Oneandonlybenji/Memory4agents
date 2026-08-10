# Work Plan — Codex GPT-5.5

> Generated 2026-06-09 from a full sweep of `.agents/Scrolls/checklists/**` (70+ top-level checklists), the 11 `.agents/apps/*scrolls/` dirs, the 6 `.agents/models/codex/tasks/` specs, and their subdirs.
>
> **Companion files:** [`PLAN_CLAUDE_PRO.md`](./PLAN_CLAUDE_PRO.md) · [`PLAN_CODEX_SPARK.md`](./PLAN_CODEX_SPARK.md).

## How the three lanes relate

Most checklists are **one workstream at three stages**:

```
CLAUDE (decide / design / sequence)  →  GPT55 (implement to spec + tests)  →  SPARK (wire / verify / close out)
```

- **GPT-5.5** is the heavy-implementation lane: substantial, well-specified features and services with full test coverage. It turns Claude's specs/ADRs/contracts into working code.
- A **⛔ Blocked-on-Claude** tag means the upstream decision (policy, contract, ownership call) must exist first — see the matching row in `PLAN_CLAUDE_PRO.md`. If the decision artifact isn't there yet, ping for it rather than guessing the architecture.
- A **→ SPARK closes** note means once the feature lands, the mechanical verification/guard/smoke work belongs to the Spark lane — don't also do it here.

## GPT-5.5 strengths (why these landed here)

Substantial, well-specified implementation · contained backend & frontend features · algorithmic / state-machine work · complex specified TypeScript & Kotlin · full unit/integration/E2E test suites · per-app feature build at scale.

---

## Lane 1 — Auth & Access implementation

| Source | Build | Notes |
| --- | --- | --- |
| `auth-pages-best-practices-checklist.md` (103) | Sign-in (enumeration-resistant, MFA challenge, session rotation, passkey), create-account, forgot/reset (token crypto, single-use, short-lived), OAuth callbacks (PKCE, state/nonce, allow-list) + comprehensive test coverage (unit/route/backend-failure/browser/a11y/password-manager/security). | ⛔ Blocked-on-Claude: password/session policy decisions. → SPARK closes: universal a11y/HTML fixes. |
| `auth-flow-hardening-checklist.md` (21) | Auth controllers + proxy-route hardening; step-up challenge + session-binding impl; completion-gate validation tests. | ⛔ Blocked-on-Claude: step-up flow design, MFA product decisions. |
| `rbac-rls-resource-ownership-checklist.md` (40) | Per-module RBAC permission resolution + RLS policies for 40+ tenant-scoped tables + session-variable context; create/read/update/delete/transfer/audit enforcement; unit/integration/DB tests. | ⛔ Blocked-on-Claude: authorization model + ownership contracts. → SPARK closes: audit tables, migration guards. |
| `security-improvement-checklist-2026-06-06.md` | Authenticated App-Shell runtime gate + live security-dashboard proof. | ⛔ Blocked-on-Claude: step-up/RLS design. |
| `Shellscrolls` (auth slice) | Auth-flow implementations (sign-in/2FA/reset), workspace-ID reconciliation. | ⛔ Blocked-on-Claude: session/token lifecycle policy. |

## Lane 2 — Data, Schema & Persistence

| Source | Build | Notes |
| --- | --- | --- |
| `sql-gap-improvement-checklist.md` (P0) | Regenerate/refresh Chat, Creative, Projects schema-packs to correctness. | ⛔ Blocked-on-Claude: ownership/dual-migration decision. → SPARK closes: rebuild-validation + duplicate guards. |
| `BLOCKED_GAP_COMPLETION_CHECKLIST.md` | Generated contracts/clients replacing hand-written models. | ⛔ Blocked-on-Claude: ROUTE_AUDIT ownership classification. |
| `CREATIVE_DATA_FULLY_WORKING_CHECKLIST.md` + `PRODUCTION_READINESS_CHECKLIST.md` (creative) + `Creativescrolls` (798) | Backend snapshot queries + row validation; fixture→runtime write paths; write-path **integration tests** (persistence, read-after-write, refresh); tenant/workspace isolation matrix; landing-page-builder canvas state machine + live-view rendering + payload parity (asset keys, responsive styles, custom values); Ably realtime invalidation. | ⛔ Blocked-on-Claude: fixture-to-runtime arch, builder scope, asset/tenant boundaries. → SPARK closes: Playwright create/edit/publish flows. |
| `PMscrolls` (487) | Native-entity write-path regeneration; lazy backfill state→native rows; backend service-contract impl. | ⛔ Blocked-on-Claude: state-versioning + preservation strategy. → SPARK closes: contract-test scaffolding. |
| `Productscrolls` (60) | Backend promotion: offers/tracking/workspace schema, list operations for real workloads. | → SPARK closes: a11y harness, route smoke. |
| `asset-storage-implementation-checklist.md` (7) | Variant-generation worker: image variants (thumb/card/hero/og/avatar/logo), AVIF/WebP transcode, video poster/duration, audio duration/waveform, document preview/thumbnail. | → SPARK closes: Gradle/KSP test unblock + validation. |

## Lane 3 — Platform Services & Integrations

| Source | Build | Notes |
| --- | --- | --- |
| `PLATFORM_EVENTS_TEMPORAL_WORKFLOW_CHECKLIST.md` (127) | Typed workflows + Activities per app: App-Shell (billing/workspace/team/auth + idempotency), Chat (conversation/reply recovery, provider calls as Activities, Continue-As-New), CRM (lead-capture/document-lifecycle/scheduling/snapshot), Finance (expense-approval/report-export/ingestion-recovery), PM (SLA/dependency/sync-conflict/GH-triage/weekly-review), Creative (campaign/launch/asset-intake/report). | ⛔ Blocked-on-Claude: catalog edits, router mapping, backlog ordering. |
| `WEBHOOK_SCALING_IMPLEMENTATION_CHECKLIST.md` (147) | Transactional outbox, fanout service, horizontally-scalable workers, HMAC signing, idempotency, retry/DLQ, per-endpoint/per-tenant isolation, immutable attempt logs; tier acceptance tests (1M/10M/100M). | ⛔ Blocked-on-Claude: queue/stream selection, ordering, gate design. → SPARK closes: HTTP delivery policy, gate test runs. |
| `posthog-all-apps-implementation-checklist-2026-06-06.md` (79) | Shared client-provider impl + per-app bootstrap across 11+ apps; server-side capture, feature flags, flush behavior, identity/groups/session-reset. | ⛔ Blocked-on-Claude: provider architecture + privacy defaults. → SPARK closes: env contract, reverse-proxy/CSP. |
| `mailgun-cold-email-agentic-workflow-checklist.md` (84) | Mailgun integration (SPF/DKIM/DMARC, webhooks, tags, suppression); agentic workflow (research/qualification/personalization/compliance/deliverability agents); pre-send QA + auto-stop rules; custom-value template rendering. | Well-specified external contract. |
| `linkedin-hosted-browser-service-checklist.md` (66) | Hosted-browser session service: session mgmt, IP/proxy consistency per account, login + 2FA + credential vault, campaign execution with rate-limit + pause/resume, sync-back to DB. | Contained service; careful security handling. |
| `.agents/models/codex/tasks/001..006` | Implement shell bootstrap/registry, identity service, app-registry, CRM subapp, auth-flow, observability layer **against Claude's contracts**. | ⛔ Blocked-on-Claude: contract definitions. → SPARK closes: healthcheck/log wiring. |
| `Chatscrolls` (140) | Payment webhook verification handlers; onboarding/offboarding state machine; channel credential/send/inbound paths. | ⛔ Blocked-on-Claude: payment/channel integration arch. |
| `Financescrolls` (51) + `PRODUCTION_CHECKLIST.md` (30) | Live ingestion scheduler + upstream adapter wiring; service lifecycle (token-manager/bill-boy/front-man promotion); billing/token/receivables workflow repositories; failure-state UX; Gradle/Kotlin class-loading troubleshooting. | → SPARK closes: staging flag validation, route smoke, service-smoke runs. |

## Lane 4 — Feature Build at scale

| Source | Build | Notes |
| --- | --- | --- |
| `MARKET_PARITY_CHECKLIST.md` (37) ⚠️ distinct CRM surface | Pipeline/forecasting (stages, MEDDPICC/PANT/CLOSER, forecast rollups), activity/productivity (tasks, notes, dedupe/merge, bulk, saved views), automation (lead routing, sequences/cadences, rule preview/rollback), reporting dashboards. | ⛔ Blocked-on-Claude: admin/governance + AI-assist design. |
| `CRMscrolls` (394) | Workflow step executors + backend runtime; publish/version/run-history persistence; dry-run validation. | ⛔ Blocked-on-Claude: workflow integration boundaries. → SPARK closes: validation rules, test scaffolding. |
| `agents/user-profile-page-benchmark-checklist.md` (37) | Profile page: identity/account, preferences, org/workspace context, integrations, billing lifecycle, audit states. | Security/trust slice ⛔ Blocked-on-Claude. |
| `migrations/VITE_TO_NEXT_MIGRATION_CHECKLIST.md` (21) ⚠️ distinct | Build/fix 3 product-app offer/tracking apps; migrate `apps/roadmap/sandbox-apps` (78 Vite apps) per-app. | → SPARK closes: batch verifier/report tooling. |
| `game-spawn-launch-checklist.md` | Store/platform metadata + build checklists (Steam/Epic/mobile/console, localization, review timelines); accessibility QA matrix (input remap, keyboard-only, contrast, motion-reduction). | ⛔ Blocked-on-Claude: design/legal/safety calls. → SPARK closes: spawn-script scaffolding. |
| `pa-driver-license-renewal-tool-checklist.md` (finish-out) | Browser/mobile finish: test-fixture setup, screenshot capture, form a11y, empty/error-state rendering. | → SPARK closes: source/link health tooling. |

## Lane 5 — Quality at scale

| Source | Build | Notes |
| --- | --- | --- |
| `wa-aas-typescript-completion-checklist.md` (62) | Strictness migration: replace broad `any` at scale, then flip `strict: false` apps; run the 9 production-app checks; reduce 252-token `any` baseline on platform/contracts. | → SPARK closes: inventory re-run, suppression cleanup. |
| `BUN_BUILD_SPEED_CHECKLIST.md` (13) | Next-config serialization-limit reduction; workspace build-order optimization. | → SPARK closes: baselines, profiling, script additions. |
| `testing-scripts-improvement-checklist.md` (39) + `full-suite-zero-fail-checklist.md` (~133) | E2E infrastructure (Playwright app-shell config, drift test), fixture standardization & flaky-test reliability; app/route/GA inventory reconciliation + app-specific behavioral regressions. | → SPARK closes: CI env aliases, test-collection split, env-key registration. |

---

## Suggested order for GPT-5.5

1. **Start where Claude has already decided** — check `PLAN_CLAUDE_PRO.md` for landed ADRs/contracts; pull those items first (auth pages once policy lands, schema-pack regen once ownership lands, task-spec impl once 001–006 contracts land).
2. **Big contained services** that aren't blocked — mailgun, linkedin, asset-storage variant worker, finance ingestion.
3. **Per-app feature build** — CRM market-parity, CRMscrolls workflows, PMscrolls write-paths, Vite→Next migration.
4. **Quality at scale** — TS strictness, E2E infra, zero-fail.

Leave mechanical guard/smoke/verification follow-ups to SPARK (tagged **→ SPARK closes**) so the lanes don't collide.
