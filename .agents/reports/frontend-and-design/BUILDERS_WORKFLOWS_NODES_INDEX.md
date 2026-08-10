# Builders · Workflows · Nodes — Master Index

> Living index of every builder / workflow / node-based system in the WA-AAS repo.
> Companion to the deep-profile report: `BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md`.
> Generated 2026-07-10 via a 6-agent fan-out. Status legend: **real** = backend/contract-wired · **partial** = real in parts, gaps noted · **mock** = localStorage/useState only · **prototype** = interactive but unrouted/alpha · **stub** = boundary reserved, no runtime.

## Legend — kind
- **canvas** = node-and-edge graph editor (drag nodes, connect ports/edges)
- **rules** = grouped condition / filter builder
- **wizard** = linear multi-step flow
- **doc** = clause/block/section document assembly
- **runtime/contract** = non-UI model, service, or control-plane

---

## Part A — Product-facing (in `apps/**`)

| # | Name | App | Kind | Backend? | Status | Primary path |
|---|------|-----|------|----------|--------|--------------|
| A1 | **CRM Workflow Builder (React)** | crm-app | canvas | real (`/backend/crm/automations`) | **real** | `src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx` |
| A2 | Solid Workflow Builder (experimental port) | crm-app | canvas | shares A1 save path | partial (flag-gated, untyped) | `.../WorkflowBuilder/SolidWorkflowBuilder.solid.tsx` |
| A3 | Smart List Filter Builder | crm-app | rules | via host contacts page | real | `src/features/people/pages/list/SmartListFilterBuilder.tsx` |
| A4 | Forms & Surveys Builder | crm-app | wizard | real (`crm-core/forms-api.ts`) | real | `src/features/growth/pages/FormsAndSurveysPage.tsx` |
| A5 | Conversation Tree Sheet Import | crm-app | canvas (importer) | emits real `Automation` | partial (logic-complete, UI-unwired) | `src/features/growth/logic/conversationTreeSheetImport.ts` |
| A6 | Conversation Tree Optimizer | crm-app | canvas (advisory) | none | prototype | `src/features/growth/pages/ConversationOptimizerPage.tsx` |
| A7 | **Landing Page Builder** | creative-app | canvas (page) | real (`CREATIVE_API_ENDPOINTS`) | **real** (most mature) | `src/app/features/landing-page-builder/` |
| A8 | **Creative Builder** (AI media graph) | creative-app | canvas | real (`CreativeAiWorkflow*`) | real (lab/preview) | `src/app/features/creative-builder/` |
| A9 | Email Builder | creative-app | doc (blocks) | real (`/backend/email`) | real | `src/app/features/email-builder/` |
| A10 | Audience Builder | creative-app | rules | real save; client-side analytics | partial | `creative_components/audience-builder/` |
| A11 | Campaign Wizard | creative-app | wizard | real (`createCreativeCampaign`) | real | `creative_components/CampaignWizard.tsx` |
| A12 | Asset Naming Builder | creative-app | wizard/form | mock template config | partial | `creative_components/asset_components/AssetNamingBuilder.tsx` |
| A13 | **Workflow Builder (Next runtime)** | app-shell-app | canvas (xyflow+elk) | real (`/backend/crm/automations`) | partial (backend-gated) | `src/app/tools/workflow-builder/page.tsx` |
| A14 | **Agent Workflow Builder** (repo-agent codegen) | app-shell-app ⟷ tech-app | canvas (xyflow) | real fs ingestion; **run = 501 stub** | partial (route+API in tech-app, UI unrouted in shell) | `src/sandbox/src/features/agent-workflows/` · route `apps/tech-app/src/app/api/agent-workflows/` |
| A15 | Automation Workspace / Workflow Builder (sandbox) | app-shell-app ⟷ tech-app | canvas | localStorage | mock/prototype | `src/sandbox/src/pages/automation/WorkflowBuilderPage.tsx` (models: `apps/tech-app/src/features/automation/`) |
| A16 | Agentic Workflow Builder (sandbox) | app-shell-app | canvas (own engine) | none | mock | `src/sandbox/src/pages/automation/AgenticWorkflowBuilderPage.tsx` |
| A17 | Automations Manager (sandbox) | app-shell-app | list/manage | localStorage | prototype | `src/sandbox/src/pages/automation/AutomationsManagerPage.tsx` |
| A18 | Workflows Overview (sandbox) | app-shell-app | dashboard | inline mock | mock | `src/sandbox/src/pages/automation/WorkflowsOverviewPage.tsx` |
| A19 | Workflow Logs (sandbox) | app-shell-app | log viewer | inline mock | mock | `src/sandbox/src/pages/automation/WorkflowLogsPage.tsx` |
| A20 | Node Manager (sandbox) | app-shell-app | node registry | static catalog | prototype | `src/sandbox/src/pages/tech/NodeManager.tsx` |
| A21 | Creative Builder (sandbox node graph) | app-shell-app | canvas (own engine) | none | mock | `src/sandbox/src/pages/tools/CreativeBuilderPage.tsx` |
| A22 | World Builder (sandbox) | app-shell-app | doc/form | none | prototype | `src/sandbox/src/pages/tools/WorldBuilderPage.tsx` |
| A23 | Contract Builder (sandbox) | app-shell-app | doc | none | prototype | `src/sandbox/src/pages/legal/ContractBuilderPage.tsx` |
| A24 | **`@wa-aas/workflow-contract`** (shared model) | app-shell-app | contract | types+validation only | real types, **adopted by none** | `contracts/workflow/src/{index,catalog,validate}.ts` |
| A25 | Workflows Control-Plane (admin) | app-shell-app | runtime | in-memory arrays | partial (MVP scaffold) | `platform/control-plane-services/src/workflows.ts` |
| A26 | **Project Task Workflow Builder** | project-management-app | canvas | real (Kotlin `ProjectWorkflowController`) | **real** (most complete backend) | `src/features/projects-workflows/api.ts` · `contracts/projects/src/task-workflows.ts` |
| A27 | Finance Accounting Adjustment Workflow | finance-app | stage machine | schema + read plumbing, no UI | partial | `db/postgres-schema/3004_finance_070_finance_adjustment_workflows.sql` |
| A28 | Finance Expense Approval Workflow | finance-app | stage machine | real write path | real (lab-seed fallback) | `src/app/pages/approvals.tsx` |
| A29 | Legal Contract Builder | legal-app | doc (4-step) | real draft-write | real/partial | `src/features/legal/pages/contract-builder.tsx` |
| A30 | Offer Funnel Builder | product-app | canvas (react-dnd) | mock only, unmounted | prototype (alpha-gated) | `product_components/offer-creation/screens/funnel-builder.tsx` |

**Apps with NO builder/workflow/node feature:** chat-app (backend `automation_rules` table only, no UI), customer-success-app, game-app (game render canvas ≠ authoring), front-end.

---

## Part B — Dev/infra orchestration layer (not in `apps/**`)

| Name | Category | Status | Path |
|------|----------|--------|------|
| backend-builder | builder subagent (opus) | active | `.agents/models/claude/agents/backend-builder.md` |
| frontend-builder | builder subagent (sonnet) | active | `.agents/models/claude/agents/frontend-builder.md` |
| schema-migrator | builder subagent (opus) | active | `.agents/models/claude/agents/schema-migrator.md` |
| integration-engineer | builder subagent (opus) | active | `.agents/models/claude/agents/integration-engineer.md` |
| site-builder | builder subagent (sonnet) | active (no codex peer) | `.agents/models/claude/agents/site-builder.md` |
| design-system-steward | builder subagent (sonnet) | active (no codex peer) | `.agents/models/claude/agents/design-system-steward.md` |
| cross-cutting-change | Claude Workflow script (5-phase) | active | `.agents/models/claude/workflows/cross-cutting-change.js` |
| ryg-scout | Claude Workflow script (2-phase; `/red` `/yellow`) | active | `.agents/models/claude/workflows/ryg-scout.js` |
| green-execute | Claude Workflow script (2-phase; `/green`) | active | `.agents/models/claude/workflows/green-execute.js` |
| workflows | workflow-runtime boundary | **stub** (no runtime code) | `services/finance` (module-catalog L167) |
| workflows-platform | workflow-runtime boundary | **stub** (no runtime code) | `services/finance` (module-catalog L353) |
| spreadsheet-2-logic | workflow-node **compiler** | mvp (real) — emits node/port contracts | `services/finance/finance-service/spreadsheet_2_Logic/` |
| create-workflow / -service / -subapp / -table / -api / -domain / -event | scaffolding slash-commands | active | `.agents/models/claude/commands/create-*.md` |

---

## Rollup

- **30 product-facing systems** across 8 apps (12 node-canvas graph editors, 4 rule/wizard builders, 4 doc-assembly builders, plus runtime/contract layers).
- **Backend-wired (real):** A1, A3, A4, A7, A8, A9, A11, A26, A28 (+ A13/A29 gated/partial).
- **Mock / prototype only:** A6, A15–A23, A30 — the entire app-shell *sandbox* automation suite + product-app funnel builder.
- **The unifier exists but is unused:** `@wa-aas/workflow-contract` (A24) is the intended single graph model; **no builder imports it** — at least 6 disjoint node models coexist.
- **The named "workflow runtime" does not exist:** `workflows` + `workflows-platform` boundaries are reserved but empty; only `spreadsheet_2_Logic` produces node contracts, and nothing executes a graph of them.
