---
status: active
source-report: .agents/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md
source-basename: BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15
queued-from: .agents/Scrolls/checklists-queue/BUILDERS_WORKFLOWS_NODES_INVENTORY_2026_07_10_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# BUILDERS_WORKFLOWS_NODES_INVENTORY_2026_07_10 — execution checklist

Source report: `BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md` (`.agents/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS Builders · Workflows · Nodes — Inventory Report — sections: Scope; Executive summary; A. CRM (apps/crm-app); B. Creative (apps/creative-app); C. App Shell (apps/app-shell-app); D. Project Management (apps/project-management-app); E. Finance (apps/finance-app); F. Legal (apps/legal-app).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/app-shell-builders-workflows-checklist-2026-07-10.md` — 0/14 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-builders-workflows-checklist-2026-07-10.md` — 0/13 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-builders-workflows-checklist-2026-07-10.md` — 0/9 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-builders-workflows-checklist-2026-07-10.md` — 0/8 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/pm-builders-workflows-checklist-2026-07-10.md` — 0/7 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Scope

- [ ] Assess & close: **Part A — Product-facing** builders/workflows/node-editors that ship inside `apps/**` (what a user of CRM, Creative, Finance, etc. touches).
- [ ] Assess & close: **Part B — Dev/infra orchestration** — the repo's own build/agent/workflow tooling (`builder` subagents, Claude `Workflow` scripts, the `workflows` service boundary, the `spreadsheet_2_Logic` compiler, `create-*` commands).

### Phase 3 — Executive summary

- [ ] Assess & close: **30 product-facing systems** live across **8 of 12 apps**; 4 apps (chat, customer-success, game, front-end) have none.
- [ ] Assess & close: The systems fall into four shapes: **node-and-edge canvases** (12), **rule/filter builders** (Smart List, Audience), **linear wizards** (Campaign, Forms, Finance approvals), and **document-assembly** builders (Email blocks, Legal/Contract clauses, World Builder).
- [ ] Assess & close: **Maturity is bimodal.** A handful are genuinely production-wired — CRM Workflow Builder, Landing Page Builder, Project Task Workflow Builder, Email Builder, Campaign Wizard. The **entire app-shell `sandbox/` automation suite** and the product-app funnel builder are localStorage/`useState` prototypes.
- [ ] Assess & close: **Two structural findings dominate (see Part C):**
- [ ] Assess & close: **Graph-model fragmentation.** At least **6 mutually-incompatible node/graph models** coexist; the shared `@wa-aas/workflow-contract` built to unify them is **imported by no builder**.
- [ ] Assess & close: **No workflow runtime.** The `workflows` and `workflows-platform` module boundaries (both pointed at `services/finance`) are **reserved but empty** — there is no scheduler/retry/activity/execution engine. Only `spreadsheet_2_Logic` *emits* node contracts; nothing *executes* a graph.

### Phase 4 — A. CRM (apps/crm-app)

- [ ] Assess & close: **Key files:** `src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx`, `.../config.ts` (1138 lines of step/trigger/palette defs), `src/features/growth/models/workflow-builder-models.ts`, `.../models/automations.ts`, `src/features/crm-core/automations-api.ts`.
- [ ] Assess & close: **Node/step model:** canvas node kinds `trigger | step | end | branch-label | add-button` joined by `Connector` edges; `condition`/`ab_split`/`crm.control.if`/`crm.control.switch` fan out into `true`/`false` branch sub-trees. **~14 trigger types** (`tag_added`, `form_submitted`, `email_opened`, `purchase_completed`, `cart_abandoned`, `webhook_received`, schedules…) and **~45+ step types** across communication / action / timing / logic / integration / **ai** (`ai_generate`, `agent_runner` swarm) categories, plus runtime **schema-generated** step types (`schema.<namespace>.<provider>.<objectId>`) from the `@wa-aas/content-*` packs. Data model: `Automation`, recursive `AutomationStep`, `AutomationTemplate`, `AutomationRunSummary/Detail`, `AutomationVersionSummary`.
- [ ] Assess & close: **Backing:** REAL. `automations-api.ts` → `/backend/crm/automations` with full CRUD + `publish` + `versions` + `restore` + `runs` + `dryRun` + `execute` + `updateStatus`. In-app comment names React mode "the authoritative, production CRM workflow builder."
- [ ] Assess & close: **Gaps:** all per-node analytics/sparklines are **synthetic** (`mock-data-workflow-builder.ts::getStepAnalytics()` seeded pseudo-random); several generated schema triggers carry `status: "planned"` (e.g. `deal.created`, `task.created`).
- [ ] Assess & close: **Key files:** `.../WorkflowBuilder/SolidWorkflowBuilder.solid.tsx`, `SolidWorkflowBuilderBridge.tsx`, `solid-workflow-builder-logic.ts`, `src/features/growth/pages/AutomationsSolidPage.tsx`.
- [ ] Assess & close: **Model/backing:** reuses A1's `Automation` model and save path (persistence flows through the same mutations). Route `/automations/solid` is production-scoped but gated behind `isSolidAutomationStudioEnabled()` and self-described as a "not-yet-typechecked port." A third `nextjs` mode opens the App-Shell builder externally with **no CRM save-back**.
- [ ] Assess & close: **Gaps:** not type-checked; flag-off by default; no independent backend.
- [ ] Assess & close: **Key files:** `src/features/people/pages/list/SmartListFilterBuilder.tsx`, `.../smart-list-filters.ts`, consumed by `ContactsPageV2.tsx`.

### Phase 5 — B. Creative (apps/creative-app)

- [ ] Assess & close: **Key files:** `src/app/features/landing-page-builder/components/builder/{types.ts, BuilderContext.tsx (1595 lines), ComponentPanel.tsx, Canvas.tsx, ElementRenderer.tsx}`, `.../projectManager/projectStorage.ts`, `.../growthFeatures.ts`.
- [ ] Assess & close: **Element model:** recursive `BuilderElement { type, props, children[], styles, responsiveStyles, animation }`; **30 element types** across Basic / Layout / Sections (navbar, hero, features, form, cta, testimonial, pricing, faq, footer, stats, gallery, checkout, countdown, booking…). Supporting: `ResponsiveStyles` (mobile/tablet/desktop/wide), `AnimationConfig` (10 types), `DesignTokens`, `Page`. **Growth sub-workflows:** `LandingPageExperiment` (A/B), `PersonalizationRule` (utm/ad_keyword/crm_segment), `LandingPageLocale`/`CmsCollection`, `AiPageSuggestion`. `clientSuccessSites/htmlToBuilder.ts` imports whole `/sites` microsites into editable `BuilderElement` trees.
- [ ] Assess & close: **Backing:** REAL — `projectStorage.ts` → `CREATIVE_API_ENDPOINTS` CRUD + `publishProject`/`addProjectDomain`/`verifyProjectDomain`; templates hydrate from real `CreativeTemplateRecord` (`family: "lander"`). Exercised by real-Chromium `browser-smoke/Builder*` tests.
- [ ] Assess & close: **Gaps:** growth features are largely client-side P2-readiness models; `components/figma/` is an empty import stub.
- [ ] Assess & close: **Key files:** `src/app/features/creative-builder/graph-model.ts`, `CreativeBuilderPage.tsx`, `src/app/data/creative-runtime/write-api.ts`, `creative-builder-media-graph.test.ts`.
- [ ] Assess & close: **Node model:** `CreativeBuilderGraph {nodes, edges}` with typed `CreativeBuilderPort` (`text|image|mask|video|audio|media`, `input|output`); **18 node kinds** — core (prompt-input, image-gen, image-to-image, mask-inpaint, upscale, output-export) + advanced (branch-compare, style-lora, identity-layer, text-to-video, image-to-video, lipsync…). Templates, node-group templates, share packages, realtime collaboration snapshots.
- [ ] Assess & close: **Backing:** REAL contract — node runs call `createCreativeAiGenerationJob` → `CREATIVE_API_ENDPOINTS`; saved graphs persist/execute via the `CreativeAiWorkflow*` contract (`createCreativeAiWorkflow`, `runCreativeAiWorkflow`). Uses `@wa-aas/realtime`.
- [ ] Assess & close: **Gaps:** routed `/creative/studios/creative-builder` with `badge:"Lab"`, `alphaReadiness:"preview"`; default provider `local-dev` yields synthetic placeholder outputs; graph persistence is localStorage per-browser (server save is a separate opt-in path).

### Phase 6 — C. App Shell (apps/app-shell-app)

- [ ] Assess & close: **Key files:** `src/app/tools/workflow-builder/page.tsx`, `src/app/components/tools/WorkflowBuilderRuntimePage.tsx` (~800 lines), `platform-ops/scripts/e2e/workflow-builder.spec.ts`.
- [ ] Assess & close: **Model:** `WorkflowAutomation` with `steps[]` + an `editorGraph` (`WorkflowEditorGraph`, zod-validated); renders on `@xyflow/react` with `elkjs` auto-layout.
- [ ] Assess & close: **Backing:** REAL — loads/saves/publishes/versions/runs via `/backend/crm/automations…`; no browser storage. In-code banner: draft-save/publish/versions/runs disabled until `/backend/crm` is reachable (degrades to read-only).
- [ ] Assess & close: **Key files:** UI `src/sandbox/src/features/agent-workflows/{AgentWorkflowBuilderPage.tsx, types.ts, codegen.ts (+.test.ts), server.ts, validate.ts}`; **route + API owned by tech-app** — `apps/tech-app/src/app/api/agent-workflows/{route,run,export}.next.ts`, route `/tech/workflow-builder` in `apps/tech-app/src/app/App.tsx`.
- [ ] Assess & close: **Model:** `AgentWorkflowGraph` (`schemaVersion "agent-workflow-graph/v1"`) with `AgentWorkflowNode = AgentNode | PromptNode`; nodes carry `phase`, `parallelGroup`, `prompt`, `scrollRefs`, `model (fable|opus|sonnet|haiku|inherit)`.
- [ ] Assess & close: **Backing:** REAL inputs — `server.ts` reads actual `.agents/models/claude/agents`, `.agents/Scrolls`, saved workflows via `node:fs`; `codegen.ts` deterministically emits the `cross-cutting-change.js` shape (tested). **Execution is a Phase-2 501 stub** (`run/route.next.ts` intercepts the backend 501 → `{ok:false, status:"not-yet-available"}`).
- [ ] Assess & close: **Gaps:** ownership split (tech-app route+API, shell sandbox UI); the shell UI component is **not imported by any live route**; workflows persist as files under `.agents`, not a DB.
- [ ] Assess & close: **Key files:** UI `src/sandbox/src/pages/automation/WorkflowBuilderPage.tsx` (1245 lines); **models owned by tech-app** — `apps/tech-app/src/features/automation/{models/automations.ts, models/workflowBuilderNavigation.ts, data/workflow-node-catalog.ts, logic/automationWorkspace.ts, logic/automationStorage.ts}`.

### Phase 7 — D. Project Management (apps/project-management-app)

- [ ] Assess & close: **Key files:** `src/features/projects-workflows/api.ts` (+ `.test.ts`), contract `apps/app-shell-app/contracts/projects/src/task-workflows.ts` (node catalog + graph + validation), UI `src/app/project_mangement_components/workflows/{WorkflowBuilderPage, WorkflowDraftEditor, WorkflowNodeConfig, WorkflowTestRunPanel}.tsx`, backend `services/project-management/project-mangement-service/projects/workflows/ProjectWorkflowController.kt`.
- [ ] Assess & close: **Node model:** true node-and-edge graph (`ProjectWorkflowGraph = nodes[] + edges[]`, each node has canvas `position{x,y}`). Four kinds `trigger|condition|action|output` connected by typed **ports** (`trigger|task|task-set|signal|summary|any`). Frozen `PROJECT_WORKFLOW_NODE_CATALOG`: **10 triggers** (task.created/updated/status_changed/due_missed/dependency_completed, schedule.cron…), **9 conditions**, **10 actions** (task.update_status/assign_owner/create_subtask, notify.*, platform.emit_event), **4 outputs**. Nodes carry `configSchema` + `readsTaskFields`/`mutatesTaskFields` allow-lists (mutations restricted to status/priority/assignee/dueDate). `validateProjectWorkflowGraph()` enforces missing-trigger/action, dangling/unreachable edges. Records: `ProjectWorkflowDefinitionRecord` (draft/published/disabled/archived + version), `…VersionRecord`, `…RunRecord`/`…RunStepRecord`.
- [ ] Assess & close: **Backing:** REAL — `api.ts` → `/backend/projects/workflows/*` (catalog/list/versions/runs/create/validate/dry-run/test-run/publish/…); live Micronaut `ProjectWorkflowController` with RBAC + optimistic-concurrency 409, backed by `ProjectWorkflowService`; contract test asserts each endpoint.
- [ ] Assess & close: **Gaps:** phased delivery (code flags "Slice 3/4"); `test-run` is SAFETY-SENSITIVE (mutates real data, relies on caller single-target + idempotency key). *(Unrelated: `AgentWorkflowController.kt` in tech-service is a separate 501 stub.)*

### Phase 8 — E. Finance (apps/finance-app)

- [ ] Assess & close: **Key files:** `db/postgres-schema/3004_finance_070_finance_adjustment_workflows.sql`, `src/features/finance/api.ts` (`buildLabFinanceAdjustments`), `src/features/finance/hooks/useFinanceQueries.ts`, contract `apps/app-shell-app/contracts/finance/src/api-contract.ts` (`accountAdjustments`).
- [ ] Assess & close: **Model:** header `finance_accounting_adjustments.workflow_stage ∈ prepare|review|approve|post|complete|rejected` + parallel `status`; double-entry `finance_accounting_adjustment_lines`; audit `finance_accounting_adjustment_events`.
- [ ] Assess & close: **Backing:** schema is real (Flyway V194); read contract + adapter + React-Query hook exist but fall back to **lab-seed mock** and `useFinanceAdjustments` is **consumed by zero components**. No UI, no write/stage-transition endpoint.
- [ ] Assess & close: **Key files:** `db/postgres-schema/3004_finance_020_finance_workflows.sql`, `src/app/pages/approvals.tsx`, `src/features/finance/api.ts`, contract `createExpense`/`reviewExpense`.
- [ ] Assess & close: **Model/backing:** `finance_employee_expenses.status ∈ pending_review|needs_info|approved|rejected` + `finance_expense_approval_events`. Live UI page + real `POST /finance/employees/expenses` and `PUT /finance/approvals/{id}` gated behind `useShellWriteActionGuard`; lab-seed employees in dev. No visual builder — a fixed two-step approval, not user-configurable.

### Phase 9 — F. Legal (apps/legal-app)

- [ ] Assess & close: **Key files:** `src/features/legal/pages/contract-builder.tsx` (56KB), `src/app/api.ts`, `src/app/hooks/useLegalWorkspaceModel.ts`, contract `@wa-aas/legal-contracts` (`LEGAL_WRITE_ENDPOINTS.contractDraft`).
- [ ] Assess & close: **Model:** 4-step tab wizard (`prepare → recipients → fields → review`) over `ContractClause[]`, `ContractParty[]` (`signatureStatus pending|signed|declined`), `ContractTemplate[]`.
- [ ] Assess & close: **Backing:** REAL draft-write — save → `submitLegalContractDraftWrite` → `postLegalWrite(...contractDraft)`; lifecycle via `submitLegalRuntimeMutation`; clause library from real backend. Gaps: template gallery has **hardcoded** fallback thumbnails/clause counts; signature routing is status-model only (no e-sign provider integration in-file).

### Phase 10 — G. Product (apps/product-app)

- [ ] Assess & close: **Key files:** `product_components/offer-creation/screens/funnel-builder.tsx` (3321 lines, `react-dnd`), `src/app/standalone-imports/offer-creation/App.tsx` (prototype router), **live** page `src/app/pages/OfferCreationPage.tsx` (static tabbed dashboard), `src/app/models/offer-workspace.ts` (mock), `route-registry.ts` (`alpha-gated`).
- [ ] Assess & close: **Backing:** MOCK — all data from `offer-workspace.ts`; the interactive drag-drop builder is a `standalone-imports` prototype **not wired to the live route** (the mounted page is a lighter static dashboard). `route-registry.ts`: *"Offer creation remains alpha until funnels, analytics, and AI suggestions are backed by persisted product workflows."*

### Phase 11 — H. Apps with NO builder/workflow/node feature

- [ ] Assess & close: **chat-app** — backend `automation_rules` table only (`db/chat-messaging/3001_chat_090_automation.sql`: trigger_type/condition_json/action_json) + `writeFlows.ts` helpers; **no visual builder/canvas**.
- [ ] Assess & close: **customer-success-app** — `renewal-playbook.ts` is a rule-based heuristic (self-disclaims it's not a builder).
- [ ] Assess & close: **game-app** — `GameCanvas.tsx`/`EngineGameView.tsx` is a physics render `<canvas>`, not an authoring surface.
- [ ] Assess & close: **front-end** — none.

### Phase 12 — B2 — Claude Workflow scripts (.agents/models/claude/workflows/.js)

- [ ] Assess & close: **cross-cutting-change** (5 phases): Plan (`repo-orchestrator`, opus) → Schema (`schema-migrator`) → Build (`backend-builder` ∥ `frontend-builder`) → Verify (`qa-verifier`) → Review (adversarial diff pass). Input = one-line feature brief via `args`. Real orchestration.
- [ ] Assess & close: **ryg-scout** (2 phases): Scout already-complete `- [ ]` bullets w/ file:line evidence → adversarially Verify+Apply (flip survivors to `[x]`). Driven by `/red` and `/yellow`. Edits live checklist files.
- [ ] Assess & close: **green-execute** (2 phases): Execute (lock, implement doable bullets, run checks) → Verify (flip only verified boxes, release lock). Driven by `/green`; lock via `green-lock.sh`. Never auto-commits/archives.

### Phase 13 — B3 — Workflow runtime / service layer

- [ ] Assess & close: **`workflows`** (module-catalog L167, `services/finance`, owner `platform-backend`) — "Operator-facing workflow runtime boundary." **STUB:** `services/finance` is not a Micronaut service and exposes no controllers; a grep for `WorkflowEngine`/`RetryPolicy`/`ActivityDefinition`/`ExecutionPolicy` returns nothing.
- [ ] Assess & close: **`workflows-platform`** (L353, owner `platform-workflows`) — "Owns schedules, retries, activities, execution policies." **STUB:** none of those four concerns has implementing code. The boundary is reserved+owned (so ownership/import rules apply), but the runtime it names doesn't exist.
- [ ] Assess & close: **`spreadsheet_2_Logic`** (module `spreadsheet-2-logic`, status `mvp`) — **the one tangible workflow asset.** Local-first compiler turning Google-Sheet formulas into `logic_module` JSON artifacts **and workflow-builder node/port contracts.** Actual path `services/finance/finance-service/spreadsheet_2_Logic/` (`src/{index,formula-parser,logic-module,google-sheets,runtime-template}.js`, `schemas/logic-module.schema.json`). Contract surface: `interface.inputs/outputs[]` ports, `workflowNode.ports.inputs/outputs[]` (`workflowPort {id,label,type,required}`) + `workflowNode.nodeType`/`configSchema`, `graph.nodes/edges[]` dependency graph. REAL but MVP (JSON-schema-validated, smoke-tested; Sheets fetch needs `GOOGLE_SHEETS_API_KEY`, no OAuth).
- [ ] Assess & close: **Path drift:** catalog says `services/finance/spreadsheet_2_Logic`, README says `services/workflows/spreadsheet_2_Logic`, code lives at `services/finance/finance-service/spreadsheet_2_Logic` — trust the filesystem.

### Phase 14 — B4 — create- scaffolding commands (.agents/models/claude/commands/create-.md)

- [ ] Assess & close: **Graph-model fragmentation is the headline.** At least **6 mutually-incompatible node/graph models** coexist:
- [ ] Assess & close: sandbox `WorkflowBuilderSeedNode` (A15), sandbox `WorkflowNode` (A16), sandbox CreativeBuilder `Node` (A21), NodeManager `Node` (A20), the Next runtime `WorkflowEditorGraph` (A13), and the agent-workflows `AgentWorkflowGraph` (A14) — plus the *product* graphs in CRM (A1 `Automation`), Creative (A8 `CreativeBuilderGraph`), and Projects (A26 `ProjectWorkflowGraph`).
- [ ] Assess & close: The shared **`@wa-aas/workflow-contract` (A24)** built to unify them is **imported by no builder for its live graph.** A consolidation strategy exists (`workflow-builder-strategy-2026-06-29.md`) but migration is unstarted.
- [ ] Assess & close: **The "workflow runtime" is aspirational.** `workflows` + `workflows-platform` boundaries are reserved but empty. `spreadsheet_2_Logic` *emits* node contracts; **nothing executes a graph of them.** The only real execution engines are per-product and backend-specific: CRM automations (`/backend/crm/automations`), Project workflows (`ProjectWorkflowController.kt`), and the Creative AI workflow contract.
- [ ] Assess & close: **Sandbox ≠ production.** Every builder under `apps/app-shell-app/src/sandbox/**` is localStorage/`useState` (A15–A23). The real shell builder is A13 (Next runtime), and it degrades to read-only when `/backend/crm` is down. Several sandbox surfaces in the same suite don't even share a store (A17 vs A18/A19).
- [ ] Assess & close: **Cross-owned features.** A14 and A15 have their **route/API/models in tech-app** but their **UI in the app-shell sandbox** — split ownership that complicates the sandbox-ownership-move effort.
- [ ] Assess & close: **"Real" often hides synthetic analytics.** A1's per-node metrics, A10's reach/overlap/forecast, and A25's observability summary are computed client-side or seeded, not from run telemetry.
- [ ] Assess & close: **Orphaned high-quality logic.** A5 (Conversation Tree Sheet Import) and A14's codegen engine are tested and production-grade but have **no user-facing entry point.**

### Phase 15 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
