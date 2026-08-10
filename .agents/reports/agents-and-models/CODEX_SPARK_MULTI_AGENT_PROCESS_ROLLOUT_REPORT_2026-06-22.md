# Codex Spark Multi-Agent Process Rollout Report

Date: 2026-06-22

## Scope

Set up reusable Codex Spark multi-agent operating processes for the app Scrolls lanes, starting from the Project Management process and extending the pattern across the rest of the app-owned lanes.

## Completed

- Created the Project Management process runbook:
  - `.agents/apps/PMscrolls/runbooks/PROJECT_MANAGEMENT_CODEX_SPARK_MULTI_AGENT_PROCESS.md`
- Created the all-app process registry:
  - `.agents/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md`
- Created app-owned process runbooks for:
  - `.agents/apps/CRMscrolls/runbooks/CRM_CODEX_SPARK_MULTI_AGENT_PROCESS.md`
  - `.agents/apps/Chatscrolls/runbooks/CHAT_CODEX_SPARK_MULTI_AGENT_PROCESS.md`
  - `.agents/apps/Creativescrolls/runbooks/CREATIVE_CODEX_SPARK_MULTI_AGENT_PROCESS.md`
  - `.agents/apps/CustomerSuccessscrolls/runbooks/CUSTOMER_SUCCESS_CODEX_SPARK_MULTI_AGENT_PROCESS.md`
  - `.agents/apps/Financescrolls/runbooks/FINANCE_CODEX_SPARK_MULTI_AGENT_PROCESS.md`
  - `.agents/apps/Legalscrolls/runbooks/LEGAL_CODEX_SPARK_MULTI_AGENT_PROCESS.md`
  - `.agents/apps/Productscrolls/runbooks/PRODUCT_CODEX_SPARK_MULTI_AGENT_PROCESS.md`
  - `.agents/apps/Sandboxscrolls/runbooks/SANDBOX_CODEX_SPARK_MULTI_AGENT_PROCESS.md`
  - `.agents/apps/Shellscrolls/runbooks/SHELL_CODEX_SPARK_MULTI_AGENT_PROCESS.md`
  - `.agents/apps/Techscrolls/runbooks/TECH_CODEX_SPARK_MULTI_AGENT_PROCESS.md`
- Linked the app-owned process runbooks from each app Scrolls README:
  - CRM, Chat, Creative, Customer Success, Finance, Legal, Product, Project Management, Sandbox, Shell, and Tech.
- Closed all spawned Spark scout agents after collecting their summaries.

## Process Pattern Added

Each runbook defines:

- current app source path and owning Scrolls lane;
- active checklist/readiness entry points;
- Spark-safe read-only scout and narrow test-skeleton areas;
- main-agent-owned runtime, backend, security, provider, or cross-app surfaces;
- standard agent split for checklist, source, and verification scouts;
- verification gates for app-local and runtime proof;
- closure rules to prevent source-only evidence from closing runtime rows.

## Scout Evidence Used

Three Spark read-only scouts were used for the all-app expansion:

- CRM, Chat, Creative, Customer Success scout.
- Finance, Legal, Product, Sandbox scout.
- Shell, Tech, PM, and central index scout.

The scouts identified:

- current source paths for each app lane;
- active checklist/readiness files;
- safe Spark test-skeleton surfaces;
- main-agent runtime boundaries;
- stale path drift in several lanes;
- app directories without dedicated Scrolls lanes.

## Important Path Findings

- `apps/front-end` has a runnable app package but no direct `.agents/apps/*scrolls` lane. The central index marks it as Shell-owned until a dedicated lane is created.
- `apps/game-app` has a runnable app package but no direct `.agents/apps/*scrolls` lane. The central index marks it as Shell-owned until a dedicated lane is created.
- `Sandboxscrolls` exists, but the current Sandbox runtime is Shell-hosted under `apps/app-shell-app/src/sandbox/src` and `apps/app-shell-app/src/app/sandbox`; there is no top-level `apps/sandbox` directory in this checkout.
- `Shellscrolls` still has older `apps/app-shell-next` wording in its README; the new process runbook and central index point to `apps/app-shell-app`.
- `Techscrolls` still has older `apps/tech` wording in its README; the new process runbook and central index point to `apps/tech-app`.
- PM lane wording may still say `apps/project-management`; the process points to `apps/project-management-app`.

## Verification Performed

- Confirmed the central index exists and lists every app process runbook.
- Confirmed all eleven app process runbooks exist.
- Confirmed README links exist for all eleven app Scrolls lanes.
- Reviewed the generated docs with `sed` and `rg`.

## Not Run

No app builds, app tests, Playwright runs, Docker probes, or live backend checks were run. This was a documentation/process rollout only.

## Follow-Up Options

- Add dedicated Scrolls lanes for `apps/front-end` and `apps/game-app`, or explicitly document them as permanent Shell-owned surfaces.
- Clean stale path wording in Shell, Tech, PM, Customer Success, and Sandbox README files.
- Run a Scrolls/index refresh if these docs need to be reflected in generated search or manifest artifacts.
- Add a small verifier that checks every `.agents/apps/*scrolls/README.md` links to its Codex Spark process runbook.
