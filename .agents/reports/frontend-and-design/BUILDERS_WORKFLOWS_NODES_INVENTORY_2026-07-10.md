# WA-AAS Builders · Workflows · Nodes — Inventory Report

**Date:** 2026-07-10 · **Method:** 6-agent parallel fan-out (one per high-density app + a sweep agent + a dev/infra agent), primary-source verified against the filesystem. · **Companion index:** [`BUILDERS_WORKFLOWS_NODES_INDEX.md`](./BUILDERS_WORKFLOWS_NODES_INDEX.md)

## Scope

Two layers, kept separate:
- **Part A — Product-facing** builders/workflows/node-editors that ship inside `apps/**` (what a user of CRM, Creative, Finance, etc. touches).
- **Part B — Dev/infra orchestration** — the repo's own build/agent/workflow tooling (`builder` subagents, Claude `Workflow` scripts, the `workflows` service boundary, the `spreadsheet_2_Logic` compiler, `create-*` commands).

Status legend: **real** = backend/contract-wired · **partial** = real in parts · **mock** = localStorage/`useState` · **prototype** = interactive but unrouted/alpha · **stub** = boundary reserved, no runtime.

---

## Executive summary

- **30 product-facing systems** live across **8 of 12 apps**; 4 apps (chat, customer-success, game, front-end) have none.
- The systems fall into four shapes: **node-and-edge canvases** (12), **rule/filter builders** (Smart List, Audience), **linear wizards** (Campaign, Forms, Finance approvals), and **document-assembly** builders (Email blocks, Legal/Contract clauses, World Builder).
- **Maturity is bimodal.** A handful are genuinely production-wired — CRM Workflow Builder, Landing Page Builder, Project Task Workflow Builder, Email Builder, Campaign Wizard. The **entire app-shell `sandbox/` automation suite** and the product-app funnel builder are localStorage/`useState` prototypes.
- **Two structural findings dominate (see Part C):**
  1. **Graph-model fragmentation.** At least **6 mutually-incompatible node/graph models** coexist; the shared `@wa-aas/workflow-contract` built to unify them is **imported by no builder**.
  2. **No workflow runtime.** The `workflows` and `workflows-platform` module boundaries (both pointed at `services/finance`) are **reserved but empty** — there is no scheduler/retry/activity/execution engine. Only `spreadsheet_2_Logic` *emits* node contracts; nothing *executes* a graph.

---

# Part A — Product-facing builders / workflows / nodes

## A. CRM (`apps/crm-app`)

### A1 — CRM Workflow Builder (React) · **real** · node canvas
The flagship automation canvas — a GoHighLevel/Customer.io-style drag-and-drop flow builder.
- **Key files:** `src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx`, `.../config.ts` (1138 lines of step/trigger/palette defs), `src/features/growth/models/workflow-builder-models.ts`, `.../models/automations.ts`, `src/features/crm-core/automations-api.ts`.
- **Node/step model:** canvas node kinds `trigger | step | end | branch-label | add-button` joined by `Connector` edges; `condition`/`ab_split`/`crm.control.if`/`crm.control.switch` fan out into `true`/`false` branch sub-trees. **~14 trigger types** (`tag_added`, `form_submitted`, `email_opened`, `purchase_completed`, `cart_abandoned`, `webhook_received`, schedules…) and **~45+ step types** across communication / action / timing / logic / integration / **ai** (`ai_generate`, `agent_runner` swarm) categories, plus runtime **schema-generated** step types (`schema.<namespace>.<provider>.<objectId>`) from the `@wa-aas/content-*` packs. Data model: `Automation`, recursive `AutomationStep`, `AutomationTemplate`, `AutomationRunSummary/Detail`, `AutomationVersionSummary`.
- **Backing:** REAL. `automations-api.ts` → `/backend/crm/automations` with full CRUD + `publish` + `versions` + `restore` + `runs` + `dryRun` + `execute` + `updateStatus`. In-app comment names React mode "the authoritative, production CRM workflow builder."
- **Gaps:** all per-node analytics/sparklines are **synthetic** (`mock-data-workflow-builder.ts::getStepAnalytics()` seeded pseudo-random); several generated schema triggers carry `status: "planned"` (e.g. `deal.created`, `task.created`).

### A2 — Solid Workflow Builder · **partial** · node canvas
Experimental SolidJS re-implementation of the same canvas, mounted in React via a bridge.
- **Key files:** `.../WorkflowBuilder/SolidWorkflowBuilder.solid.tsx`, `SolidWorkflowBuilderBridge.tsx`, `solid-workflow-builder-logic.ts`, `src/features/growth/pages/AutomationsSolidPage.tsx`.
- **Model/backing:** reuses A1's `Automation` model and save path (persistence flows through the same mutations). Route `/automations/solid` is production-scoped but gated behind `isSolidAutomationStudioEnabled()` and self-described as a "not-yet-typechecked port." A third `nextjs` mode opens the App-Shell builder externally with **no CRM save-back**.
- **Gaps:** not type-checked; flag-off by default; no independent backend.

### A3 — Smart List Filter Builder · **real** · rules
Grouped condition builder defining saved "smart lists" (dynamic contact segments).
- **Key files:** `src/features/people/pages/list/SmartListFilterBuilder.tsx`, `.../smart-list-filters.ts`, consumed by `ContactsPageV2.tsx`.
- **Model:** `SmartListFilters` → `SmartListCondition[]` with `SmartListOperator`, value kinds `numberRange | dateRange | relative | multiSelect | select | number | string`, fields grouped via `optgroup`.
- **Backing/gaps:** edits filters over the live contacts surface; **no dedicated smart-list persistence contract** was found — persistence rides the host contacts page.

### A4 — Forms & Surveys Builder · **real** · wizard/field builder
Field builder for CRM forms/surveys — the lead-capture surface that fires the `form_submitted` trigger.
- **Key files:** `src/features/growth/pages/FormsAndSurveysPage.tsx`, `.../models/forms-and-surveys.ts`, `src/features/crm-core/forms-api.ts`.
- **Model/backing:** `FormFieldDefinition`/`FormFieldType`; `useCrmFormMutations` wires real `create/update/delete/updateStatus`. Mock helpers are offline-seed only.

### A5 — Conversation Tree Sheet Import · **partial** · canvas importer
Converts a Google-Sheet/CSV/JSON branching conversation tree into a native `Automation` node tree.
- **Key files:** `src/features/growth/logic/conversationTreeSheetImport.ts` (+ `.test.ts`), `.../data/conversation-tree-sheet-import.sample.json`, uses `automationWorkspace.ts::buildCompiledWorkflowPlan`.
- **Model:** canonical sheet columns (`tree_key`, `node_key`, `parent_node_key`, `branch_label`, `node_type`, `trigger_type`, `condition_*`, `crm_field_updates`, `goal_event`, `safety_policy`…) → `Automation` + `AutomationStep` trees with `AutomationSheetImportMetadata` provenance (mapping `conversation-tree-sheet-v1`).
- **Gaps:** produces real persistable `Automation`s **but is referenced only by its own test** — no product page exposes an import button.

### A6 — Conversation Tree Optimizer · **prototype** · advisory canvas
AI-review board scoring conversation-tree nodes and proposing changes for human approval.
- **Key files:** `src/features/growth/pages/ConversationOptimizerPage.tsx`, `conversation-optimizer-logic.ts`.
- **Model/backing:** node types `message|condition|action|goal`, change types `add_branch|merge_branch|pause_risky_node`, decisions `approve|reject|request-changes`. Pure client state; logic hard-codes `activeTreeMutationAllowed: false` — **never mutates a live tree**. Route is production-scoped but has no backend.

> **Also present but not node/workflow systems** (content/WYSIWYG editors, not profiled): `contract-builder.tsx`, `document-editor.tsx`, `deck-creation.tsx`, `lead-magnet-editor.tsx`.

---

## B. Creative (`apps/creative-app`)

### A7 — Landing Page Builder · **real** (most mature builder) · page canvas
Drag-and-drop, multi-page landing-page/site builder — responsive breakpoints, design tokens, templates, publish-to-domain, A/B growth features.
- **Key files:** `src/app/features/landing-page-builder/components/builder/{types.ts, BuilderContext.tsx (1595 lines), ComponentPanel.tsx, Canvas.tsx, ElementRenderer.tsx}`, `.../projectManager/projectStorage.ts`, `.../growthFeatures.ts`.
- **Element model:** recursive `BuilderElement { type, props, children[], styles, responsiveStyles, animation }`; **30 element types** across Basic / Layout / Sections (navbar, hero, features, form, cta, testimonial, pricing, faq, footer, stats, gallery, checkout, countdown, booking…). Supporting: `ResponsiveStyles` (mobile/tablet/desktop/wide), `AnimationConfig` (10 types), `DesignTokens`, `Page`. **Growth sub-workflows:** `LandingPageExperiment` (A/B), `PersonalizationRule` (utm/ad_keyword/crm_segment), `LandingPageLocale`/`CmsCollection`, `AiPageSuggestion`. `clientSuccessSites/htmlToBuilder.ts` imports whole `/sites` microsites into editable `BuilderElement` trees.
- **Backing:** REAL — `projectStorage.ts` → `CREATIVE_API_ENDPOINTS` CRUD + `publishProject`/`addProjectDomain`/`verifyProjectDomain`; templates hydrate from real `CreativeTemplateRecord` (`family: "lander"`). Exercised by real-Chromium `browser-smoke/Builder*` tests.
- **Gaps:** growth features are largely client-side P2-readiness models; `components/figma/` is an empty import stub.

### A8 — Creative Builder (AI media graph) · **real (lab/preview)** · node canvas
`@xyflow/react` canvas chaining AI media-generation ops (prompt → image/video/audio → refine → export).
- **Key files:** `src/app/features/creative-builder/graph-model.ts`, `CreativeBuilderPage.tsx`, `src/app/data/creative-runtime/write-api.ts`, `creative-builder-media-graph.test.ts`.
- **Node model:** `CreativeBuilderGraph {nodes, edges}` with typed `CreativeBuilderPort` (`text|image|mask|video|audio|media`, `input|output`); **18 node kinds** — core (prompt-input, image-gen, image-to-image, mask-inpaint, upscale, output-export) + advanced (branch-compare, style-lora, identity-layer, text-to-video, image-to-video, lipsync…). Templates, node-group templates, share packages, realtime collaboration snapshots.
- **Backing:** REAL contract — node runs call `createCreativeAiGenerationJob` → `CREATIVE_API_ENDPOINTS`; saved graphs persist/execute via the `CreativeAiWorkflow*` contract (`createCreativeAiWorkflow`, `runCreativeAiWorkflow`). Uses `@wa-aas/realtime`.
- **Gaps:** routed `/creative/studios/creative-builder` with `badge:"Lab"`, `alphaReadiness:"preview"`; default provider `local-dev` yields synthetic placeholder outputs; graph persistence is localStorage per-browser (server save is a separate opt-in path).

### A9 — Email Builder · **real** · block/doc builder
Drag-and-drop email composer with block palette, inspector, AI subject/body generation, and send.
- **Key files:** `src/app/features/email-builder/{EmailBuilder.tsx, state.ts, api.ts, Inspector.tsx, SendDialog.tsx}`.
- **Model:** `EmailDocument { blocks: EmailBlock[] }` edited via pure ops (add/update/move/duplicate + undo/redo). **10 block types** (heading, text, button, image, columns, divider, spacer, logo, social, html) — the block model + `BLOCK_CATALOG` are owned by the **shared** lib `@wa-aas/content-email-templates/builder` (`apps/app-shell-app/content/email-templates`), not creative-app.
- **Backing:** REAL — `api.ts` → `/backend/email` (chat-gateway) for messages/subscribers/lists.
- **Gaps:** creative-app owns only the editor UI + send wiring; core types live in the shared lib.

### A10 — Audience Builder · **partial** · rules
AND/OR rule-group targeting builder with overlap analysis, lookalike expansion, reach forecasting.
- **Key files:** `creative_components/AudienceBuilder.tsx` + `creative_components/audience-builder/{RulesEditor, LookalikeBuilderPanel, OverlapAnalysisPanel, ForecastPanel, VennDiagram}.tsx`.
- **Model:** `RuleGroup { logic: AND|OR, conditions: RuleCondition[] }`; catalog `DataCatalogCategory → DataCatalogField`; tabs rules/overlap/lookalike/forecast.
- **Backing:** MIXED — save calls real `createCreativeAudience` (`CreativeAudienceWriteRequest`), but **reach/overlap/lookalike/forecast numbers are computed client-side** from a hardcoded catalog (`audience-builder-data.ts`); no backend estimation service.

### A11 — Campaign Wizard · **real** · wizard
Guided 6-step ad-campaign flow (objective → budget/schedule → audience → placement → creative → review).
- **Key files:** `creative_components/CampaignWizard.tsx` + `wizard-steps/*`, `src/app/models/campaign-wizard.ts`, `campaign-action-state.ts`.
- **Backing:** REAL — submit → `createCreativeCampaign` (`CreativeCampaignWriteRequest`). Gaps: in-memory step state, no draft-resume.

### A12 — Asset Naming Builder · **partial/prototype** · form
Composes a standardized asset filename (concept/variant/version/type) and optionally saves the pattern.
- **Key files:** `creative_components/asset_components/AssetNamingBuilder.tsx`, `src/app/features/assets/asset-library.ts`, `src/app/data/mock-marketing-assets.ts`.
- **Backing:** naming template + asset types come from **mock** `mock-marketing-assets.ts`; create/save delegated to parent handlers. No stored naming-convention service.

> **Backing layer:** the `CreativeAiWorkflow*` contract in `write-api.ts` (create/list/get/update/run) is the server-side persistence+execution beneath A8.

---

## C. App Shell (`apps/app-shell-app`)

The shell hosts **two worlds**: a real Next.js surface under `src/app/**` (auth-gated, backend-wired) and a large **sandbox SPA** under `src/sandbox/**` (React Router, mostly localStorage/mock prototypes). An active consolidation strategy exists at `.agents/knowledge-base/Scrolls/strategies/workflow-builder-strategy-2026-06-29.md`.

### A13 — Workflow Builder (Next runtime) · **partial (real, backend-gated)** · node canvas
The only backend-persisting builder in the shell — visual editor for CRM automations.
- **Key files:** `src/app/tools/workflow-builder/page.tsx`, `src/app/components/tools/WorkflowBuilderRuntimePage.tsx` (~800 lines), `platform-ops/scripts/e2e/workflow-builder.spec.ts`.
- **Model:** `WorkflowAutomation` with `steps[]` + an `editorGraph` (`WorkflowEditorGraph`, zod-validated); renders on `@xyflow/react` with `elkjs` auto-layout.
- **Backing:** REAL — loads/saves/publishes/versions/runs via `/backend/crm/automations…`; no browser storage. In-code banner: draft-save/publish/versions/runs disabled until `/backend/crm` is reachable (degrades to read-only).

### A14 — Agent Workflow Builder (repo-agent codegen) · **partial** · node canvas · **cross-owned with tech-app**
Author a graph of repo subagents/prompts and code-generate a runnable Claude Code `Workflow` script. Highest-quality engine in the sandbox tree.
- **Key files:** UI `src/sandbox/src/features/agent-workflows/{AgentWorkflowBuilderPage.tsx, types.ts, codegen.ts (+.test.ts), server.ts, validate.ts}`; **route + API owned by tech-app** — `apps/tech-app/src/app/api/agent-workflows/{route,run,export}.next.ts`, route `/tech/workflow-builder` in `apps/tech-app/src/app/App.tsx`.
- **Model:** `AgentWorkflowGraph` (`schemaVersion "agent-workflow-graph/v1"`) with `AgentWorkflowNode = AgentNode | PromptNode`; nodes carry `phase`, `parallelGroup`, `prompt`, `scrollRefs`, `model (fable|opus|sonnet|haiku|inherit)`.
- **Backing:** REAL inputs — `server.ts` reads actual `.agents/models/claude/agents`, `.agents/Scrolls`, saved workflows via `node:fs`; `codegen.ts` deterministically emits the `cross-cutting-change.js` shape (tested). **Execution is a Phase-2 501 stub** (`run/route.next.ts` intercepts the backend 501 → `{ok:false, status:"not-yet-available"}`).
- **Gaps:** ownership split (tech-app route+API, shell sandbox UI); the shell UI component is **not imported by any live route**; workflows persist as files under `.agents`, not a DB.

### A15 — Automation Workspace / Workflow Builder (sandbox) · **mock/prototype** · node canvas · **cross-owned with tech-app**
Drag-a-node automation authoring over a shared palette.
- **Key files:** UI `src/sandbox/src/pages/automation/WorkflowBuilderPage.tsx` (1245 lines); **models owned by tech-app** — `apps/tech-app/src/features/automation/{models/automations.ts, models/workflowBuilderNavigation.ts, data/workflow-node-catalog.ts, logic/automationWorkspace.ts, logic/automationStorage.ts}`.
- **Model:** node/step types `trigger | action | condition`; `AutomationStep` branches via `trueSteps`/`falseSteps`; palette `WorkflowPaletteNode`/`WorkflowCatalogNode`.
- **Backing:** **localStorage only** (`sandbox-automation-workspace:v1`, seeded from `mock-automations.ts`). Routed at `/tools/workflow-builder` (sandbox) and `/tech/automation-rules` (tech-app). `WorkflowInsight` health/throughput are heuristic, not real telemetry.

### A16 — Agentic Workflow Builder (sandbox) · **mock** · node canvas (own engine)
n8n-style canvas with an "agent" node category.
- **Key file:** `src/sandbox/src/pages/automation/AgenticWorkflowBuilderPage.tsx` (1087 lines).
- **Model/backing:** bespoke file-local `WorkflowNode` (`trigger|action|condition|agent|integration`, `position{x,y}`, `connections[]`) + `WorkflowConnection`; hardcoded palette. Pure `useState`, no persistence/fetch. Its graph model is disjoint from A15 and the shared contract.

### A17–A19 — Automations suite (sandbox) · **prototype/mock**
- **A17 Automations Manager** (`AutomationsManagerPage.tsx`) — list/manage; localStorage via `automationStorage`.
- **A18 Workflows Overview** (`WorkflowsOverviewPage.tsx`) — dashboard w/ charts; **inline hardcoded mock arrays**.
- **A19 Workflow Logs** (`WorkflowLogsPage.tsx`) — run-log viewer; inline mock.
- Model: `Automation`/`AutomationStep`/`AutomationTemplate`/`WorkflowInsight`. Overview/Logs are **not fed by the same store** as Manager/Builder → data inconsistency across the suite.

### A20 — Node Manager (sandbox) · **prototype** · node registry
Cross-builder registry to browse/manage reusable "nodes" spanning workflow/agent/creative builders.
- **Key file:** `src/sandbox/src/pages/tech/NodeManager.tsx` (952 lines); consumes `features/automation/data/workflow-node-catalog.ts`.
- **Model/backing:** local `Node` interface (`builder: workflow|agent|creative`, `connections`, `inboundModels`, `outboundDatasets`). Workflow nodes from the static catalog; agent/creative nodes are inline mock. Create/edit dialogs don't persist.

### A21 — Creative Builder (sandbox node graph) · **mock** · node canvas (own engine)
Node-based image pipeline (input → generate → transform → output) — hand-rolled canvas (zoom/pan/drag, **not** xyflow).
- **Key file:** `src/sandbox/src/pages/tools/CreativeBuilderPage.tsx`. AI generator nodes are non-functional stubs; `useState` only. (Distinct from creative-app A8.)

### A22 — World Builder (sandbox) · **prototype** · doc/form
Worldbuilding tool (worlds → storylines → characters); tabbed forms, `useState<World[]>`, no persistence. Named a "builder" but is a content editor, not a node system. `src/sandbox/src/pages/tools/WorldBuilderPage.tsx`.

### A23 — Contract Builder (sandbox) · **prototype** · doc
Assemble contracts from clauses/parties/templates (`ContractClause`/`ContractParty`/`ContractTemplate`); `useState`, mock-seeded. `src/sandbox/src/pages/legal/ContractBuilderPage.tsx`. (Sandbox twin of legal-app A29.)

### A24 — `@wa-aas/workflow-contract` (shared model) · **real types, adopted by none** · contract
The single app-agnostic workflow-graph model every builder is *meant* to collapse onto.
- **Key files:** `contracts/workflow/src/{index.ts, catalog.ts, validate.ts}` (+ `index.test.ts`).
- **Model:** `WorkflowNodeKind` (`trigger|condition|branch|action|agent|output`), `WorkflowNodeType`/`WorkflowNodeConfigField`/`WorkflowPort`, `WorkflowNodeInstance`, `WorkflowEdge`, `WorkflowGraph` (`contractVersion "workflow-graph/v1"`), `WorkflowDefinition`, `WorkflowRunStatus`; `catalog.ts` = queryable node registry. Generalized from `@wa-aas/projects-contracts/task-workflows`.
- **Status:** REAL types/validation, **imported by no builder for its live graph** — this is the central drift (see Part C).

### A25 — Workflows Control-Plane (admin) · **partial (in-memory MVP)** · runtime scaffold
Operator control-plane for workflow triggers/runs/retry state.
- **Key files:** `platform/control-plane-services/src/workflows.ts`; admin routes `src/app/api/admin/workflow_{runs,triggers,rerun}_route.ts`.
- **Model/backing:** `WorkflowRun` (`queued|running|succeeded|failed|retrying`) + `WorkflowTrigger`. Real auth-gated routes, but data is **two module-level in-memory arrays** — no DB, no execution engine, no consuming UI. Seed run error: "Waiting on live backend integration"; summary `status:"degraded"`.

> **Adjacent (not builders):** content schema pack `content/workflows` (a `@wa-aas/content-schema-core` provider describing "Workflow" objects); sandbox `pages/editor/*` content/matrix editors.

---

## D. Project Management (`apps/project-management-app`)

### A26 — Project Task Workflow Builder · **real (most complete backend)** · node canvas
Visual node-graph automation for project tasks ("if task X happens, do Y") with draft/publish/version lifecycle, dry-run preview, and a safety-gated live test-run.
- **Key files:** `src/features/projects-workflows/api.ts` (+ `.test.ts`), contract `apps/app-shell-app/contracts/projects/src/task-workflows.ts` (node catalog + graph + validation), UI `src/app/project_mangement_components/workflows/{WorkflowBuilderPage, WorkflowDraftEditor, WorkflowNodeConfig, WorkflowTestRunPanel}.tsx`, backend `services/project-management/project-mangement-service/projects/workflows/ProjectWorkflowController.kt`.
- **Node model:** true node-and-edge graph (`ProjectWorkflowGraph = nodes[] + edges[]`, each node has canvas `position{x,y}`). Four kinds `trigger|condition|action|output` connected by typed **ports** (`trigger|task|task-set|signal|summary|any`). Frozen `PROJECT_WORKFLOW_NODE_CATALOG`: **10 triggers** (task.created/updated/status_changed/due_missed/dependency_completed, schedule.cron…), **9 conditions**, **10 actions** (task.update_status/assign_owner/create_subtask, notify.*, platform.emit_event), **4 outputs**. Nodes carry `configSchema` + `readsTaskFields`/`mutatesTaskFields` allow-lists (mutations restricted to status/priority/assignee/dueDate). `validateProjectWorkflowGraph()` enforces missing-trigger/action, dangling/unreachable edges. Records: `ProjectWorkflowDefinitionRecord` (draft/published/disabled/archived + version), `…VersionRecord`, `…RunRecord`/`…RunStepRecord`.
- **Backing:** REAL — `api.ts` → `/backend/projects/workflows/*` (catalog/list/versions/runs/create/validate/dry-run/test-run/publish/…); live Micronaut `ProjectWorkflowController` with RBAC + optimistic-concurrency 409, backed by `ProjectWorkflowService`; contract test asserts each endpoint.
- **Gaps:** phased delivery (code flags "Slice 3/4"); `test-run` is SAFETY-SENSITIVE (mutates real data, relies on caller single-target + idempotency key). *(Unrelated: `AgentWorkflowController.kt` in tech-service is a separate 501 stub.)*

---

## E. Finance (`apps/finance-app`)

### A27 — Accounting Adjustment Workflow · **partial (schema + read plumbing, no UI)** · stage machine
CFO month-end close adjustments (accrual/prepaid/deferral/depreciation/rev-rec) with a prepare→review→approve→post stage machine.
- **Key files:** `db/postgres-schema/3004_finance_070_finance_adjustment_workflows.sql`, `src/features/finance/api.ts` (`buildLabFinanceAdjustments`), `src/features/finance/hooks/useFinanceQueries.ts`, contract `apps/app-shell-app/contracts/finance/src/api-contract.ts` (`accountAdjustments`).
- **Model:** header `finance_accounting_adjustments.workflow_stage ∈ prepare|review|approve|post|complete|rejected` + parallel `status`; double-entry `finance_accounting_adjustment_lines`; audit `finance_accounting_adjustment_events`.
- **Backing:** schema is real (Flyway V194); read contract + adapter + React-Query hook exist but fall back to **lab-seed mock** and `useFinanceAdjustments` is **consumed by zero components**. No UI, no write/stage-transition endpoint.

### A28 — Employee Expense Approval Workflow · **real (lab-seed fallback)** · stage machine
Expense submit → review → approve/reject/needs-info.
- **Key files:** `db/postgres-schema/3004_finance_020_finance_workflows.sql`, `src/app/pages/approvals.tsx`, `src/features/finance/api.ts`, contract `createExpense`/`reviewExpense`.
- **Model/backing:** `finance_employee_expenses.status ∈ pending_review|needs_info|approved|rejected` + `finance_expense_approval_events`. Live UI page + real `POST /finance/employees/expenses` and `PUT /finance/approvals/{id}` gated behind `useShellWriteActionGuard`; lab-seed employees in dev. No visual builder — a fixed two-step approval, not user-configurable.

---

## F. Legal (`apps/legal-app`)

### A29 — Legal Contract Builder · **real/partial** · doc (4-step wizard)
Tabbed contract-authoring wizard: assemble from clauses + parties, route for e-signature, review.
- **Key files:** `src/features/legal/pages/contract-builder.tsx` (56KB), `src/app/api.ts`, `src/app/hooks/useLegalWorkspaceModel.ts`, contract `@wa-aas/legal-contracts` (`LEGAL_WRITE_ENDPOINTS.contractDraft`).
- **Model:** 4-step tab wizard (`prepare → recipients → fields → review`) over `ContractClause[]`, `ContractParty[]` (`signatureStatus pending|signed|declined`), `ContractTemplate[]`.
- **Backing:** REAL draft-write — save → `submitLegalContractDraftWrite` → `postLegalWrite(...contractDraft)`; lifecycle via `submitLegalRuntimeMutation`; clause library from real backend. Gaps: template gallery has **hardcoded** fallback thumbnails/clause counts; signature routing is status-model only (no e-sign provider integration in-file).

---

## G. Product (`apps/product-app`)

### A30 — Offer Funnel Builder · **prototype (alpha-gated)** · canvas (react-dnd)
Drag-and-drop funnel construction (page → email → cart → payment → checkout) with revenue simulation + AI optimization.
- **Key files:** `product_components/offer-creation/screens/funnel-builder.tsx` (3321 lines, `react-dnd`), `src/app/standalone-imports/offer-creation/App.tsx` (prototype router), **live** page `src/app/pages/OfferCreationPage.tsx` (static tabbed dashboard), `src/app/models/offer-workspace.ts` (mock), `route-registry.ts` (`alpha-gated`).
- **Backing:** MOCK — all data from `offer-workspace.ts`; the interactive drag-drop builder is a `standalone-imports` prototype **not wired to the live route** (the mounted page is a lighter static dashboard). `route-registry.ts`: *"Offer creation remains alpha until funnels, analytics, and AI suggestions are backed by persisted product workflows."*

---

## H. Apps with NO builder/workflow/node feature
- **chat-app** — backend `automation_rules` table only (`db/chat-messaging/3001_chat_090_automation.sql`: trigger_type/condition_json/action_json) + `writeFlows.ts` helpers; **no visual builder/canvas**.
- **customer-success-app** — `renewal-playbook.ts` is a rule-based heuristic (self-disclaims it's not a builder).
- **game-app** — `GameCanvas.tsx`/`EngineGameView.tsx` is a physics render `<canvas>`, not an authoring surface.
- **front-end** — none.

---

# Part B — Dev/infra orchestration layer

## B1 — Builder subagents (`.agents/models/claude/agents/*.md`)
Six build-role Claude Code subagents (frontmatter: `name`, `model`, `description`, `tools`; loaded via `.claude/agents` symlink).

| Agent | Model pin | Role | Codex peer |
|-------|-----------|------|-----------|
| backend-builder | opus | services/** runtimes, pipelines, service tooling | yes |
| frontend-builder | sonnet | apps/** Next surfaces + UI | yes |
| schema-migrator | opus | tables, domain models, generated Kotlin/TS models | yes |
| integration-engineer | opus | cross-boundary wiring: events, workflows, webhooks, app-registry | yes |
| site-builder | sonnet | sites/** Astro marketing sites | **no** |
| design-system-steward | sonnet | design_system/base tokens + `@wa-aas/ui-kit` promotion | **no** |

**Notes:** consistent model split — data-correctness builders (backend/schema/integration) are `opus`, surface builders (frontend/site/DS) are `sonnet`. **Codex peer coverage has drifted:** the codex `manifest.json` (2026-06-27) mirrors only 8 agents; `site-builder`, `design-system-steward`, `platform-ops`, `docs-scribe`, `test-author` have no codex peer.

## B2 — Claude Workflow scripts (`.agents/models/claude/workflows/*.js`)
Saved multi-agent `Workflow` scripts; each exports `meta` and enforces JSON handoff schemas. Driven by slash commands, not invoked directly.

- **cross-cutting-change** (5 phases): Plan (`repo-orchestrator`, opus) → Schema (`schema-migrator`) → Build (`backend-builder` ∥ `frontend-builder`) → Verify (`qa-verifier`) → Review (adversarial diff pass). Input = one-line feature brief via `args`. Real orchestration.
- **ryg-scout** (2 phases): Scout already-complete `- [ ]` bullets w/ file:line evidence → adversarially Verify+Apply (flip survivors to `[x]`). Driven by `/red` and `/yellow`. Edits live checklist files.
- **green-execute** (2 phases): Execute (lock, implement doable bullets, run checks) → Verify (flip only verified boxes, release lock). Driven by `/green`; lock via `green-lock.sh`. Never auto-commits/archives.

## B3 — Workflow runtime / service layer
- **`workflows`** (module-catalog L167, `services/finance`, owner `platform-backend`) — "Operator-facing workflow runtime boundary." **STUB:** `services/finance` is not a Micronaut service and exposes no controllers; a grep for `WorkflowEngine`/`RetryPolicy`/`ActivityDefinition`/`ExecutionPolicy` returns nothing.
- **`workflows-platform`** (L353, owner `platform-workflows`) — "Owns schedules, retries, activities, execution policies." **STUB:** none of those four concerns has implementing code. The boundary is reserved+owned (so ownership/import rules apply), but the runtime it names doesn't exist.
- **`spreadsheet_2_Logic`** (module `spreadsheet-2-logic`, status `mvp`) — **the one tangible workflow asset.** Local-first compiler turning Google-Sheet formulas into `logic_module` JSON artifacts **and workflow-builder node/port contracts.** Actual path `services/finance/finance-service/spreadsheet_2_Logic/` (`src/{index,formula-parser,logic-module,google-sheets,runtime-template}.js`, `schemas/logic-module.schema.json`). Contract surface: `interface.inputs/outputs[]` ports, `workflowNode.ports.inputs/outputs[]` (`workflowPort {id,label,type,required}`) + `workflowNode.nodeType`/`configSchema`, `graph.nodes/edges[]` dependency graph. REAL but MVP (JSON-schema-validated, smoke-tested; Sheets fetch needs `GOOGLE_SHEETS_API_KEY`, no OAuth).
  - **Path drift:** catalog says `services/finance/spreadsheet_2_Logic`, README says `services/workflows/spreadsheet_2_Logic`, code lives at `services/finance/finance-service/spreadsheet_2_Logic` — trust the filesystem.

## B4 — `create-*` scaffolding commands (`.agents/models/claude/commands/create-*.md`)
Each is a conductor that fans out to one specialist subagent then a `qa-verifier` pass.

| Command | Scaffolds | Specialist |
|---------|-----------|-----------|
| create-workflow | a workflow in the workflows layer, steps wired through contracts | integration-engineer |
| create-service | a backend service under services/**, registered in module-catalog | backend-builder |
| create-subapp | a thin subapp shell under apps/subapps/* | frontend-builder |
| create-table | a table/data model + regenerated Kotlin/TS models | schema-migrator |
| create-api | a contract-backed API endpoint under services/** | backend-builder |
| create-domain | a pure domain model under domains/** | schema-migrator |
| create-event | an event in the eventing layer, producer→consumer | integration-engineer |

---

# Part C — Cross-cutting findings, drift & gaps

1. **Graph-model fragmentation is the headline.** At least **6 mutually-incompatible node/graph models** coexist:
   - sandbox `WorkflowBuilderSeedNode` (A15), sandbox `WorkflowNode` (A16), sandbox CreativeBuilder `Node` (A21), NodeManager `Node` (A20), the Next runtime `WorkflowEditorGraph` (A13), and the agent-workflows `AgentWorkflowGraph` (A14) — plus the *product* graphs in CRM (A1 `Automation`), Creative (A8 `CreativeBuilderGraph`), and Projects (A26 `ProjectWorkflowGraph`).
   - The shared **`@wa-aas/workflow-contract` (A24)** built to unify them is **imported by no builder for its live graph.** A consolidation strategy exists (`workflow-builder-strategy-2026-06-29.md`) but migration is unstarted.
2. **The "workflow runtime" is aspirational.** `workflows` + `workflows-platform` boundaries are reserved but empty. `spreadsheet_2_Logic` *emits* node contracts; **nothing executes a graph of them.** The only real execution engines are per-product and backend-specific: CRM automations (`/backend/crm/automations`), Project workflows (`ProjectWorkflowController.kt`), and the Creative AI workflow contract.
3. **Sandbox ≠ production.** Every builder under `apps/app-shell-app/src/sandbox/**` is localStorage/`useState` (A15–A23). The real shell builder is A13 (Next runtime), and it degrades to read-only when `/backend/crm` is down. Several sandbox surfaces in the same suite don't even share a store (A17 vs A18/A19).
4. **Cross-owned features.** A14 and A15 have their **route/API/models in tech-app** but their **UI in the app-shell sandbox** — split ownership that complicates the sandbox-ownership-move effort.
5. **"Real" often hides synthetic analytics.** A1's per-node metrics, A10's reach/overlap/forecast, and A25's observability summary are computed client-side or seeded, not from run telemetry.
6. **Orphaned high-quality logic.** A5 (Conversation Tree Sheet Import) and A14's codegen engine are tested and production-grade but have **no user-facing entry point.**
7. **Naming collisions.** Three distinct "Creative Builder" surfaces (creative-app A8 real, sandbox A21 mock), two "Contract Builder" surfaces (legal-app A29 real, sandbox A23 mock), and two "Workflow Builder" families (CRM/shell-runtime real vs sandbox mock) — the word "builder" spans real graph engines, doc assemblers, and mock prototypes.

---

## Method & provenance
Produced by a 6-agent parallel fan-out over the git worktree on 2026-07-10: dedicated agents for crm-app, creative-app, app-shell-app, and (finance+projects+legal); a sweep agent over the remaining 6 apps; and a dev/infra agent over `.agents/models/**` + `module-catalog.yml`. Every profile is primary-source-verified (paths cited). This report is regenerable — re-run the same fan-out to refresh.
