<!-- burn-phase: 2 (Core value) — set 2026-07-23 by checklist:phases --apply -->
# App Checklist Gap Audit

Reviewed: 2026-06-11.

This audit reflects the current `/mnt/wsl/.../61c89...` checkout. It replaces stale `apps/app-shell-next` / `apps/front-end` assumptions with the current `apps/app-shell-app`, `.agents/apps/*scrolls`, and dev-stack fallback state.

## Scope And Sources

Primary sources checked:

- `module-catalog.yml`
- `services/App-Shell/platform/app-registry/apps.yml`
- `package.json` workspaces and root scripts
- `scripts/dev/dev-stack-config.mjs`
- `apps/app-shell-app/platform-ops/scripts/dev/build-workspace.mjs`
- `.agents/apps/*scrolls/**`
- `.agents/Scrolls/checklists/**`
- `apps/finance-app/FINANCE_DATA_READINESS_CHECKLIST.md`
- `apps/project-management/public/scrolls-docs/**` as public mirror evidence only

Verification commands run on 2026-06-11:

- `bun run dev -- --dry-run`: passed and planned the all-managed-units dev flow.
- `bun run start -- --dry-run`: passed and printed all-scope Turbo start filters.
- `bun run build -- --dry-run`: failed with `Scope all resolved to unknown workspace filter(s): game, sandbox`.

## Current App Inventory

| App / unit | Current posture | Checklist posture |
| --- | --- | --- |
| `apps/app-shell-app` | Promoted shell app. Current package is `apps/app-shell-app/src/app`. Registry exposes admin plus workspace launch flow. | Active `.agents/apps/Shellscrolls` checklists still contain stale `apps/app-shell-next` command evidence and must be refreshed before shell rows are closed. |
| `front-end` compatibility unit | Promoted in catalog as `projects/wa-aas`, but `projects/` is absent. Dev stack falls back to `apps/customer-success/Active/wa-aas`. | Public-front-end checklists exist centrally, but catalog/runtime path drift blocks trustworthy build/start claims. |
| `apps/chat-app` | Transitional app; registry enabled. | Chat completion, inbox linking, outreach identity, chatbot control, and production readiness checklists remain active. |
| `apps/crm-tool` | Promoted app; registry enabled. | CRM has large UI/UX, testing, launch, runtime, sales readiness, and Docker proof backlogs. |
| `apps/customer-success` | Transitional app; registry disabled. | Completion checklist exists. Account CRUD rows are partially complete; onboarding/renewal/stakeholder/cross-app/RLS/route-smoke rows remain open. |
| `apps/finance-app` | Transitional app; registry disabled. | Finance production readiness and data readiness remain active; live ingestion, row counts, browser smoke, exports, route promotion, and scheduling remain open. |
| `apps/creative-app` | Transitional app; registry disabled. | Largest checklist load. SaaS production, user readiness, AI red team, finish-out, landing-page builder, browser, billing, staging, and domain proof remain open. |
| `apps/product-app` | Transitional app; registry disabled. | Product checklist remains open for seeded/offline fallback removal, mutations, permissions, IA, E2E, URL state, list scale, analytics, and responsive proof. |
| `apps/legal-app` | Transitional app; registry disabled. | Legal completion and promotion checklists remain open for backend action proof, deployed route smoke, CRM signing handoff, and observability. |
| `apps/project-management` | Transitional app; registry enabled. | Workflow builder, credential/testing, App Shell production feature, launch, UI/UX, and completion checklists remain large active queues. |
| `apps/tech` | Internal/admin transitional app; registry enabled for admin/ops. | Completion and component checklists remain open; non-admin denial and fixture-source replacement are the main readiness tasks. |
| `apps/sandbox` | Admin experimental app; registry enabled for admin/ops. | App completion and initial-stage checklists remain active; extraction criteria and standard-user denial proof are open. Root build all currently also fails on the unresolved `sandbox` filter. |
| `apps/game` | Experimental app. `apps/game/src/app/package.json` now exists with Next build/start scripts. | `game-spawn-launch-checklist.md` remains active. Root build still fails because `game` is included in stack profiles but hard-excluded from build inventory. |
| `apps/app-shell-app/mobile-app/src/app` | Transitional shell companion. | No dedicated current mobile checklist found in this pass; add or link one before promotion. |

## Current Service Inventory

| Service / group | Current posture | Checklist posture |
| --- | --- | --- |
| `services/App-Shell/app-shell` | Transitional shared Kotlin/Micronaut backend surface consumed by chat-gateway. | Covered by App Shell, production logging, RBAC/RLS, root script, and platform ops checklists. Runtime proof must include backend/session/profile/app-domain probes. |
| `services/chat/chat-gateway` | Active executable backend runtime. | Covered by Chat production readiness and chat-gateway cleanup checklists; provider, webhook, billing, channel, and smoke evidence remain open. |
| `services/customer-success/customer-success-service` | Active library module consumed by chat-gateway. | Evidence should land in Customer Success completion checklist before app promotion. |
| `services/legal/legal-service` | Active library module consumed by chat-gateway. | Evidence should land in Legal completion/promotion checklists before app promotion. |
| `services/product/product-service` | Active library module consumed by chat-gateway. | Evidence should land in Product checklists before app promotion. |
| `services/tech/tech-service` | Active library module consumed by chat-gateway. | Evidence should land in Tech completion checklist before production claims. |
| `services/game/game-service` | MVP library module for `/backend/game`. | Backend skeleton exists, but app/service launch remains blocked by root build profile drift. |
| CRM service-local tools | Data pipeline, sales pipeline, external API handler, and review queue are staging/doc/service-run surfaces. | Keep CRM service-run evidence tied to CRM testing/runtime checklists. |
| Finance service tools | Workflow boundary active; spreadsheet-to-logic MVP; finance tools present. | Tie workflow/source execution proof to Finance readiness and operational readiness checklists. |
| Project Management service tools | Memory refresh active; code/report/service-run tools present. | Keep service-run and memory/markdown evidence separate from Project Management app UI proof. |

## Checklist Load Summary

Canonical active `.agents` checklists currently contain 5,583 open rows and 4,892 done rows across 207 files. Legacy/archive files add 1,806 open rows; generated design-system audit families add 50,837 open rows; Project Management public mirror copies add 57,724 open rows.

Highest active app owner queues:

| Owner | Open | Done | Main sources |
| --- | ---: | ---: | --- |
| Creative | 805 | 787 | `PRODUCTION_SAAS_CHECKLIST.md`, `CREATIVE_APP_FINISH_OUT_CHECKLIST.md`, `CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md` |
| Project Management | 487 | 278 | `PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md`, `APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md`, `CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md` |
| CRM | 393 | 237 | UI/UX checklists, `CRM_TESTING_FINISH_CHECKLIST.md`, `PRODUCTION_LAUNCH_CHECKLIST.md` |
| App Shell | 375 | 551 | `APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md`, `APP_LOADING_EXPERIENCE_CHECKLIST.md`, `APP_SHELL_FINISH_WORKING_CHECKLIST.md` |
| Chat | 140 | 473 | `CHAT_APP_COMPLETION_CHECKLIST.md`, `PERSONAL_INBOX_LINKING_CHECKLIST.md`, `PRODUCTION_READINESS_CHECKLIST.md` |
| Sandbox | 72 | 68 | `SANDBOX_APP_COMPLETION_CHECKLIST.md`, `SANDBOX_INITIAL_STAGE_FINISH_CHECKLIST.md` |
| Product | 60 | 132 | `PRODUCT_APP_CHECKLIST.md`, `PRODUCT_APP_COMPLETION_CHECKLIST.md` |
| Finance | 45 | 364 | `finance-production-readiness.md`, `FINANCE_DATA_READINESS_CHECKLIST.md` |
| Legal | 45 | 26 | `LEGAL_APP_COMPLETION_CHECKLIST.md`, `LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md` |
| Tech | 44 | 99 | `TECH_APP_COMPLETION_CHECKLIST.md`, `tech-components.md` |
| Customer Success | 31 | 33 | `CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md` |

## Cross-App Gaps

### P0 - Root Runtime And Catalog Truth

- [ ] Fix root build profile drift: `bun run build -- --dry-run` must produce a plan instead of failing on unknown `game` and `sandbox`.
- [ ] Decide whether `apps/game` should be removed from all/root stack filters until green, or removed from `HARD_EXCLUDED_WORKSPACE_DIRS` after proving `game#build`.
- [ ] Decide whether `sandbox` needs a build inventory target, a dedicated excluded/internal profile, or removal from aggregate build filters until ready.
- [ ] Reconcile public front-end paths: either restore/create `projects/wa-aas` or update `module-catalog.yml` and docs to the current fallback `apps/customer-success/Active/wa-aas`.
- [ ] Refresh stale App Shell checklist commands from `apps/app-shell-next/src/app` to `apps/app-shell-app/src/app`.
- [ ] Add a current mobile app checklist or link `apps/app-shell-app/mobile-app/src/app` into an existing App Shell readiness checklist.

### P0 - Production Runtime Evidence

- [ ] Prove `/backend/session/check`, `/backend/profile`, `/backend/app-domains`, and selected app data endpoints through the integrated shell surface.
- [ ] Run one integrated launch gate that covers auth, onboarding, registry visibility, entitlement checks, app entry, real backend data, direct-url denial, and backend-degraded states.
- [ ] Record DB row/count evidence for production workflows before marking real-data checklist rows complete.
- [ ] Run deployed/staging route smoke for each promoted route once a real staging URL and credentials are available.
- [ ] Remove, gate, or prove unavailable mock/seed/lab/fixture/offline success paths from production-user flows.

### P0 - Checklist And Mirror Hygiene

- [ ] Treat `.agents/apps/*scrolls` and `.agents/Scrolls/checklists` as canonical for this checkout until a sync tool says otherwise.
- [ ] Refresh Project Management public mirror docs from canonical sources instead of hand-editing mirror rows first.
- [ ] Convert generated design-system audit rows into targeted active checklist tasks before using them as app completion criteria.
- [ ] Keep app/service evidence in the owning app checklist first, then update [app-completion-matrix.md](app-completion-matrix.md) and [checklist-completion-matrix.md](checklist-completion-matrix.md).

## App-Specific Next Tasks

### App Shell

- [ ] Replace stale `apps/app-shell-next` evidence with current `apps/app-shell-app` command and runtime evidence.
- [ ] Prove integrated shell/backend auth/session/profile/app-domain behavior.
- [ ] Make `bun run test:e2e:app-shell` pass against the current integrated route map or record current failures.

### Public Front End

- [ ] Reconcile `projects/wa-aas` catalog path with the current fallback `apps/customer-success/Active/wa-aas`.
- [ ] Run current public route smoke after the path decision.
- [ ] Record whether `front-end` is a standalone project, customer-success active site, or compatibility alias.

### Chat

- [ ] Verify non-empty backend snapshot with local/dev seed disabled.
- [ ] Select first-launch provider/channel subset and test real send/receive.
- [ ] Complete billing, webhook replay, retry/dead-letter, and abuse-control evidence.

### CRM

- [ ] Finish backend/session Docker proof and `/backend/crm` live Postgres proof.
- [ ] Triage CRM UI/UX P0/P1/P2 queues into launch-critical versus post-launch.
- [ ] Capture live write, payment-link/provider, observability, and runbook evidence.

### Customer Success

- [ ] Finish onboarding/renewal/stakeholder write paths.
- [ ] Add cross-app ingestion/backfill and DB-level RLS proof.
- [ ] Run route smoke for `/success` routes before enabling registry visibility.

### Finance

- [ ] Submit a real snapshot through `PUT /backend/finance/snapshot`.
- [ ] Verify `/backend/finance/status`, finance table row counts, and authenticated browser smoke.
- [ ] Decide promotion/gating for `/finance/approvals` and `/finance/reports`.

### Creative

- [ ] Freeze GA route scope and hide non-launch surfaces.
- [ ] Decide checkout/billing posture or explicitly remove it from first launch.
- [ ] Prove real `/backend/creative/status`, `/backend/creative`, and `/backend/creative/overview` data plus browser-level builder/publish flows.

### Product

- [ ] Remove or gate seeded/offline production success paths.
- [ ] Add real mutation flows and post-mutation refresh behavior.
- [ ] Add E2E for dashboard load, drilldown, missing-record recovery, tab deep-linking, and failed-data retry.

### Legal

- [ ] Prove `/backend/legal` reads/actions and CRM signing/document handoff.
- [ ] Run staging route smoke for Legal routes.
- [ ] Map legal telemetry to dashboards before promotion.

### Project Management

- [ ] Reconcile active Project Management checklists and public mirrors.
- [ ] Prove live `postgres-projects` data through App Shell auth with no lab/offline banner.
- [ ] Capture credential/testing, workflow-builder, route smoke, realtime auth, and rollback evidence.

### Tech

- [ ] Prove non-admin denial for `/tech/*`.
- [ ] Replace static fixture sources for production-relevant metadata or keep routes internal.
- [ ] Keep market/tool rows separate from production readiness rows.

### Sandbox

- [ ] Prove standard users cannot access `/sandbox/*`.
- [ ] Promote or retire stable tool candidates using explicit extraction criteria.
- [ ] Keep internal seeded routes out of production-user completion claims.

### Game

- [ ] Decide whether `game` is part of root `all` build/start now.
- [ ] If yes, prove `apps/game/src/app` build and remove/adjust the hard build exclusion.
- [ ] If no, remove `game` from aggregate build/start filters until it is ready.

### Mobile

- [ ] Create or link a mobile readiness checklist for `apps/app-shell-app/mobile-app/src/app`.
- [ ] Capture Expo/web/mobile build and launch proof before promotion.

## Recommended Closure Order

1. Fix root build/catalog drift for `game`, `sandbox`, and public front-end paths.
2. Refresh App Shell checklist evidence from `app-shell-next` to `app-shell-app`.
3. Prove integrated shell/backend session/profile/app-domain behavior.
4. Close CRM promoted-surface runtime proof.
5. Reconcile Project Management checklist/mirror drift.
6. Convert or update remaining app/service-specific checklist rows with current evidence.
7. Run staging/browser/DB proof only after the route/catalog sources stop drifting.
