# Codex Spark Multi-Agent Process Index

This index routes app work to the app-owned multi-agent process runbooks under `.agents/knowledge-base/Scrolls/apps/*scrolls/runbooks/`.

Use these processes when an app task benefits from parallel read-only scouting, test-skeleton drafting, checklist triage, or verification mapping. Spark agents are fast helpers; the main agent remains accountable for integration, runtime proof, checklist closure, and final claims.

## Universal Rules

- Spawn subagents only when the user asks for multi-agent, subagent, delegated, or parallel work.
- Use `gpt-5.3-codex-spark` for bounded read-only scouts and narrow test-skeleton workers.
- Keep Spark write scopes explicit, small, and disjoint.
- Main agent owns source integration, shared runtime stack lifecycle, backend/API semantics, tenant/security decisions, and final evidence.
- Do not close runtime, live-data, permission, deployment, or browser-proof rows from source-only evidence.
- Each scout returns the same handoff: scope, files inspected, rows or behaviors found, recommended owner, safe Spark tasks, main-agent tasks, required proof, blockers.

## App Process Registry

| App Lane | Current Source Path | Process Runbook | Notes |
| --- | --- | --- | --- |
| CRM | `apps/crm-app/src/app` | `CRMscrolls/runbooks/CRM_CODEX_SPARK_MULTI_AGENT_PROCESS.md` | CRM owns `/crm` app surfaces; backend proof runs through `/backend/crm*` and service smoke tests. |
| Chat | `apps/chat-app/src/app` | `Chatscrolls/runbooks/CHAT_CODEX_SPARK_MULTI_AGENT_PROCESS.md` | Chat owns `/chat` UI and chat API facade; external send/provider actions need main-agent review. |
| Creative | `apps/creative-app/src/app` | `Creativescrolls/runbooks/CREATIVE_CODEX_SPARK_MULTI_AGENT_PROCESS.md` | Creative has an existing Spark execution checklist plus landing-page/domain runtime proof. |
| Customer Success | `apps/customer-success-app/src/app` | `CustomerSuccessscrolls/runbooks/CUSTOMER_SUCCESS_CODEX_SPARK_MULTI_AGENT_PROCESS.md` | Runtime route is `success`; some lane wording still says `apps/customer-success`. |
| Finance | `apps/finance-app/src/app` | `Financescrolls/runbooks/FINANCE_CODEX_SPARK_MULTI_AGENT_PROCESS.md` | Finance proof often crosses contracts, backend finance services, and ingestion data. |
| Legal | `apps/legal-app/src/app` | `Legalscrolls/runbooks/LEGAL_CODEX_SPARK_MULTI_AGENT_PROCESS.md` | Legal staging smoke and signing flows require main-agent/runtime ownership. |
| Product | `apps/product-app/src/app` | `Productscrolls/runbooks/PRODUCT_CODEX_SPARK_MULTI_AGENT_PROCESS.md` | Product has local data proof and product-service backend boundaries. |
| Project Management | `apps/project-management-app/src/app` | `PMscrolls/runbooks/PROJECT_MANAGEMENT_CODEX_SPARK_MULTI_AGENT_PROCESS.md` | PM already has the full process; lane wording may still say `apps/project-management`. |
| Sandbox | `apps/app-shell-app/src/sandbox/src`, `apps/app-shell-app/src/app/sandbox` | `Sandboxscrolls/runbooks/SANDBOX_CODEX_SPARK_MULTI_AGENT_PROCESS.md` | No top-level `apps/sandbox` exists in this checkout; Sandbox is Shell-hosted. |
| Shell | `apps/app-shell-app/src/app`, `apps/app-shell-app/platform-*` | `Shellscrolls/runbooks/SHELL_CODEX_SPARK_MULTI_AGENT_PROCESS.md` | Shell lane README still says `apps/app-shell-next`; use current `apps/app-shell-app`. |
| Tech | `apps/tech-app/src/app` | `Techscrolls/runbooks/TECH_CODEX_SPARK_MULTI_AGENT_PROCESS.md` | Some lane docs still say `apps/tech`; use current `apps/tech-app`. |

## Unmapped App Directories

- `apps/front-end` has a runnable app package but no dedicated `.agents/knowledge-base/Scrolls/apps/*scrolls` lane in this checkout. Treat it as Shell-owned until a `FrontEndscrolls` lane is created.
- `apps/game-app` has a `Gamescrolls/checklists/` lane but no dedicated Codex Spark process runbook. Treat orchestration as Shell-owned until that runbook exists.
- `Sandboxscrolls` is intentionally retained as an app lane, but its current source is Shell-hosted rather than `apps/sandbox`.

## Standard All-App Spawn Plan

1. Checklist Scout, Spark, read-only:
   inspect the app Scrolls lane and return active checklists, stale evidence, blockers, and rows needing proof.
2. Source Scout, Spark, read-only:
   inspect app source and return safe Spark test targets versus main-agent implementation targets.
3. Verification Scout, Spark, read-only:
   map the smallest commands/probes that match the requested evidence level.
4. Main Orchestrator:
   integrates scout findings, assigns narrow workers, performs or reviews edits, runs proof, and updates app-owned artifacts.

## Closure Levels

| Level | Acceptable Evidence |
| --- | --- |
| Source-only | file path plus focused test, type check, lint, or build result. |
| App-local | app package test/build plus route/contract proof. |
| Mocked browser | Playwright or browser smoke with mocks explicitly recorded. |
| Live backend | authenticated backend/API probe with expected source/tenant/workspace. |
| Full runtime | App Shell route, backend, browser, and data proof on the named surface. |
| Release/deploy | launch-readiness, migration/rollback, monitoring, and owner evidence. |
