# Finance Codex Spark Multi-Agent Process

Use this runbook with `.agents/knowledge-base/Scrolls/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md` for delegated Finance work.

## App Ownership

- Current source: `apps/finance-app/src/app`
- Related data/services: `services/finance/personal-db`, `services/finance/*`, `services/chat/chat-gateway`, `apps/app-shell-app/contracts/finance`
- Scrolls lane: `.agents/apps/Financescrolls`
- Key entry points:
  - `readiness/READINESS_BACKLOG.md`
  - `readiness/PERSONAL_TAXES_WORKSPACE_CHECKLIST.md`
  - `checklists/finance-production-readiness.md`
  - `checklists/cfo-finance-workspace-feature-gap-checklist.md`
  - `checklists/card-management-service-checklist.md`
  - `runbooks/CARD_PROGRAM_RUNBOOK.md`
  - `runbooks/INGESTION_RUNBOOK.md`

## Spark-Safe Work

- Read-only readiness/backlog scans.
- App-local contract and route tests:
  - `finance-api-contract.test.ts`
  - `finance-card-management.test.ts`
  - `finance-ga-route-smoke.test.ts`
  - `finance-write-surfaces.test.ts`
  - `route-contract.test.ts`
  - `route-visibility.test.ts`
- Contract package scans in `apps/app-shell-app/contracts/finance`.

## Main-Agent Owned Work

- Money movement, accounting, tax, treasury, card-program, ingestion, and provider-backed behavior.
- Backend finance service tests and migrations.
- Live staging browser proof and production data readiness.
- Any write path touching real financial data or credentials.

## Standard Agent Split

- Checklist Scout: rank finance production, CFO gap, tax, card, and ingestion rows.
- Source Scout: map app-local tests versus finance contracts and backend-owned code.
- Verification Scout: identify source-only, backend, data-ingestion, and live-browser gates.
- Main Orchestrator: owns financial correctness, provider safety, and final proof.

## Verification Gates

- `bun run --cwd apps/finance-app/src/app lint`
- `bun run --cwd apps/finance-app/src/app check-types`
- `bun run --cwd apps/finance-app/src/app test`
- `bun run --cwd apps/finance-app/src/app build`
- `bun run --cwd apps/app-shell-app/contracts/finance check-types`
- Backend/service tests for finance packages when the row touches backend behavior.
- Finance live Playwright/staging smoke only under main-agent runtime ownership.

## Closure Rules

- App-only route rows can close with route smoke and type/build proof.
- Financial-data rows require data-source, workspace, and persistence evidence.
- Card/tax/provider rows require the relevant runbook evidence and no source-only closure.
