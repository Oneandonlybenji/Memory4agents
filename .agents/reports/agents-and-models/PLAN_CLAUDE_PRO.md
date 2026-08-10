ma# Work Plan — Claude Pro (Opus)

> Generated 2026-06-09 from a full sweep of `.agents/Scrolls/checklists/**` (70+ top-level checklists), the 11 `.agents/apps/*scrolls/` dirs, the 6 `.agents/models/codex/tasks/` specs, and their subdirs.
>
> **Companion files:** [`PLAN_CODEX_GPT55.md`](./PLAN_CODEX_GPT55.md) · [`PLAN_CODEX_SPARK.md`](./PLAN_CODEX_SPARK.md). Read the "How the three lanes relate" section in any of them before dispatching.

## How the three lanes relate

Most checklists are **one workstream at three stages**, not three separate piles. The split below follows the natural flow:

```
CLAUDE (decide / design / sequence)  →  GPT55 (implement to spec + tests)  →  SPARK (wire / verify / close out)
```

- **Claude Pro** owns the calls that are expensive to get wrong: security/RLS/RBAC policy, boundary & packaging ownership, schema ownership, observability/event/queue architecture, product scoping, and the foundational service contracts. Claude produces **specs/ADRs/decisions** that unblock the other two lanes — it should not be the one grinding out per-module boilerplate.
- When an item says **→ hands to GPT55** or **→ hands to SPARK**, finish the decision artifact (ADR, policy doc, interface, or annotated checklist) first; the downstream agent is blocked until it exists.
- Anything **not** in this file is owned by GPT55 or SPARK — don't start their items; if a decision is missing, that's the signal it belongs here.

## Claude Pro strengths (why these landed here)

Ambiguous / cross-cutting architecture · security & tenancy reasoning · boundary and ownership decisions · cross-app integration & observability design · nuanced ADRs/docs · multi-file refactors that need judgment and deep repo context · product scoping where "do nothing" is a valid answer.

---

## Lane 1 — Security, Auth & Tenancy (decisions/specs)

| Source | Decision / design to produce | Hands off to |
| --- | --- | --- |
| `rbac-rls-resource-ownership-checklist.md` | Global authorization model: protected-route inventory, session-context strategy, app-registry enforcement, platform-admin isolation; resource-ownership enforcement **contracts** (create/read/update/delete/transfer/audit) and ownership-field model for the 41 modules. | GPT55 (per-module policy impl + tests), SPARK (audit tables, guards) |
| `security-improvement-checklist-2026-06-06.md` (11 open) | DB-session RLS context-setting design; cross-tenant direct-object-denial probe design; step-up fresh-auth for MFA/sensitive changes; platform-admin MFA enforcement; ownership-transfer & webhook replay/signature/audit policy. | GPT55 (runtime gate impl), SPARK (branch-protection evidence) |
| `auth-flow-hardening-checklist.md` (21 open) | Step-up challenge flow + session binding design; product decisions: CAPTCHA, mandatory-MFA, session `SameSite`, recovery-code policy. | GPT55 (controllers/proxy + completion-gate tests), SPARK (MFA audit-event boilerplate) |
| `auth-pages-best-practices-checklist.md` (103 open) | Create-account & session-policy decisions (password/NIST policy, idle/absolute timeout, privilege regeneration, re-auth on risk). Universal page rules + page impl go to the other lanes. | GPT55 (page impl + tests), SPARK (universal a11y/HTML fixes) |
| `Shellscrolls` (420 open — security/scope slice) | App-shell security policy: CSRF, auth-secret handling, session-cookie lifecycle, token no-store/no-leak/removal, fresh-auth/step-up ordering, workspace-ID parity. | GPT55 (auth-flow impl), SPARK (security-flag injection, smoke) |
| `sql-gap-improvement-checklist.md` (P1/P2) | Canonical SQL ownership per domain (Chat/CRM/Finance/Creative/Projects); mark mirrors generated/compat/deprecated; **the RLS-policy architectural decision**. | GPT55 (schema-pack regen), SPARK (drift/dup guards) |

## Lane 2 — App/Service Boundaries & Packaging (decisions)

| Source | Decision / design to produce | Hands off to |
| --- | --- | --- |
| `repo-wide-app-service-separation-checklist.md` (41 open) | Define allowed app-API route classes + ownership rule; classify app-local `db`/`schema_*`; decide final homes for CRM/Creative/Projects backend domains. | SPARK (alias removal, catalog registration, governance metadata, mock-gating), GPT55 (contract-manifest tests) |
| `BLOCKED_GAP_COMPLETION_CHECKLIST.md` (~70 open) | App-shell cross-app **package extraction** into `libraries/platform/app-shell` (kill app-imports-app); `ROUTE_AUDIT.md` route-ownership classification (shell-core vs app-service vs platform). | GPT55 (generated contracts/clients to replace hand-written models), SPARK (promotion gates) |
| `IMPLEMENTATION_CHECKLIST.md` (12 open) + `app-to-app-sandbox-bridge-inventory.md` | Sequence sandbox-bridge **retirement** per app (Product/CustomerSuccess/CRM/Creative/Finance); service-run adapter contract; package-owned `/backend/*` client standard. | GPT55 (adapter/client impl), SPARK (`quality:scripts:check` wiring) |
| `WHAT_NEEDS_TO_BE_MADE.md` (prose, distinct) | Define backend ownership for content/theme/deck/lead-magnet/channel records; native template-subtype routes; write-API surface for library objects. | GPT55 (write-API impl) |

## Lane 3 — Design System & Docs Strategy (decisions)

| Source | Decision / design to produce | Hands off to |
| --- | --- | --- |
| `DS_OPTIMIZATION_PHASE_2.md` (20) | Audit-gating policy (ui-components/imports/data-sources: warn vs gate); chart/data-viz token strategy. | GPT55 (tokenization refactor), SPARK (turn on audits) |
| `DS_OPTIMIZATION_PHASE_3.md` (14) | The two structural big-bets — relocate design system vs accept `ln/` facade (ADR or extraction RFC); whether measured CSS-dedup is worth doing. Both may resolve to "do nothing." | SPARK (measurement spike inputs) |
| `stylesheet-improvement-strategy-checklist.md` (5) + `DESIGN_SYSTEM_BASE_HARDENING_CHECKLIST.md` (5) | Bridge-file keep/migrate/remove calls (8 files); app-coupling migration plan for the 277 coupled files. | SPARK (mechanical triage/moves) |
| `markdown-management-checklist.md` (40) | Canonical-doc ownership + duplication-resolution decisions for the big clusters (roadmap/sandbox-apps, apps/sandbox, apps/tech, App-Shell/memory). | SPARK (triage execution, link fixes, archive) |

## Lane 4 — Cross-App Integration, Events & Observability (design)

| Source | Decision / design to produce | Hands off to |
| --- | --- | --- |
| `posthog-all-apps-implementation-checklist-2026-06-06.md` (79) | Shared client-provider architecture + privacy-first defaults (sanitization/masking/`before_send`), identity/group model, reverse-proxy/CSP approach. | GPT55 (provider impl + per-app bootstrap), SPARK (env contract, CSP wiring) |
| `PLATFORM_EVENTS_TEMPORAL_WORKFLOW_CHECKLIST.md` (127) | Event-catalog edits + router mapping strategy; cross-app backlog **ordering** (P0 replace dynamic routes → P1 add catalog events → P2 read models); per-app workflow strategy decisions. | GPT55 (typed workflows + Activities) |
| `WEBHOOK_SCALING_IMPLEMENTATION_CHECKLIST.md` (147) | Queue/stream **technology selection** (1M/10M/100M tiers); ordering model (no global order, scoped keys, concurrency constraints); acceptance-gate design. | GPT55 (outbox/fanout/worker impl + delivery tests), SPARK (HTTP delivery policy) |
| `.agents/models/codex/tasks/001..006` | Define the foundational **contracts**: shell bootstrap/registry/healthcheck (001), identity service boundary (002), app-registry source-of-truth (003), CRM subapp boundary (004), shell auth/CSRF/error-envelope (005), observability layer ownership (006). | GPT55 (impl against the contracts), SPARK (healthcheck/log wiring) |

## Lane 5 — Product Scoping & Orchestration (decisions)

| Source | Decision / design to produce | Hands off to |
| --- | --- | --- |
| `app-checklist-gap-audit-2026-06-04.md` + `master-unfinished-checklist-2026-06-04.md` + `wa-aas-finish-out-current-inventory-2026-06-06.md` | **v0.1 first-user app-set selection** + the single integrated launch gate (auth→onboarding→entitlement→real-data→direct-URL denial); cross-app scope alignment. | SPARK (mock/seed removal, doc-drift repair, row-count evidence) |
| `WAVE_2/3/4_CHECKLIST.md` ⚠️ | **Escalation/decision:** the net-new platform service buildout (`services/search` operator search, `services/webhooks` runtime, `services/workflows` runtime, forecast depth) is **not** captured in the master inventory. Decide: abandoned/superseded vs still in scope. Needs a human call — surface it. | GPT55 (impl if in scope) |
| `Creativescrolls` (798) + `CREATIVE_DATA_FULLY_WORKING_CHECKLIST.md` + `PRODUCTION_SCOPE.md`/`ALPHA_READINESS.md` | Fixture-to-runtime architecture; landing-page-builder renderer scope; public asset-access & tenant-isolation boundaries; production-URL/domain & launch-scope/pricing strategy; lab/preview feature-flag model. | GPT55 (builder/canvas + write tests), SPARK (route/pricing scaffolding, Playwright) |
| `APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md` (P1) | Provider/checkout **entitlement state machine** + webhook gating + drift detection; CRM mock→live data-migration cutover strategy. | GPT55 (Projects delivery/GitHub-sync impl) |
| `PMscrolls` (487) | State-versioning conflict-resolution strategy; native-entity preservation + bridge/derived-data lifecycle; lazy-backfill policy. | GPT55 (entity write-path + backfill impl), SPARK (contract-test scaffolding) |
| `MARKET_PARITY_CHECKLIST.md` (37) ⚠️ distinct CRM surface | Admin/governance design (field-level governance, audit trails, retention) + AI-assist behavior (summaries, next-best-action). | GPT55 (pipeline/activity/automation/reporting impl) |
| `game-spawn-launch-checklist.md` (~288) | Game-design promise/core-loop/difficulty judgment; legal/rating nuance (FTC COPPA, EU child-consent, IARC/ESRB, dark-pattern/loot-box analysis); multiplayer online-safety report/moderation/appeal flow design. | GPT55 (store metadata, a11y QA matrix), SPARK (spawn-script scaffolding, runbooks) |
| `pa-driver-license-renewal-tool-checklist.md` (P2) | State-module interface + availability-index design; reminder-scheduling storage/consent decisions. | GPT55 (browser finish), SPARK (source/link health tooling) |

---

## Suggested order for Claude

1. **Unblockers first** — the decisions other agents are waiting on: RLS/RBAC contracts (Lane 1), boundary/ownership & package extraction (Lane 2), task-spec contracts 001–006 (Lane 4), v0.1 app-set + launch gate (Lane 5).
2. **Architecture set-pieces** — webhook queue selection, Temporal ordering, PostHog provider design (Lane 4).
3. **Strategy/scope** — DS Phase 2/3 big-bets (Lane 3), Creative/CRM/PM strategy, the WAVE_2/3/4 escalation (Lane 5).
4. **Judgment-heavy product** — game-spawn design/legal/safety.

Update the source checklist in place as each decision lands so GPT55/SPARK can pick up from the annotated item.
