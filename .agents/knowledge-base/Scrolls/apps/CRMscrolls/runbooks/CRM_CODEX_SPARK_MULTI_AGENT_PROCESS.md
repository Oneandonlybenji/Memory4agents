# CRM Codex Spark Multi-Agent Process

Use this runbook with `.agents/knowledge-base/Scrolls/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md` for delegated CRM work.

## App Ownership

- Current source: `apps/crm-app/src/app`
- Scrolls lane: `.agents/apps/CRMscrolls`
- Key entry points:
  - `checklists/CRM_SALES_READINESS_CHECKLIST.md`
  - `checklists/CRM_RUNTIME_COMPLETION_CHECKLIST.md`
  - `checklists/PRODUCTION_LAUNCH_CHECKLIST.md`
  - `checklists/QUALITY_GATES.md`
  - `readiness/PRODUCTION_SCOPE.md`

## Spark-Safe Work

- Read-only checklist/readiness triage.
- Route, scope, readiness, and production contract tests:
  - `crm-production-scope.test.ts`
  - `crm-route-manifest.test.ts`
  - `crm-production-readiness.test.ts`
  - `crm-operational-observability.test.ts`
  - `route-contract.test.ts`
- Thin frontend API path-shape or error-message test skeletons when assigned exact files.

## Main-Agent Owned Work

- App Shell `/crm` route handoff and rollout gating.
- Backend CRM endpoint semantics under `/backend/crm*`.
- Real data, enrichment, lead routing, workflow builder, and production launch claims.
- Docker, service smoke tests, and live browser proof.

## Standard Agent Split

- Checklist Scout: summarize open rows from CRM readiness and quality gates.
- Source Scout: classify route/manifest/API tests versus runtime-owned changes.
- Verification Scout: map exact app-local, service, and browser proof needed.
- Main Orchestrator: implements, integrates, updates CRM Scrolls evidence.

## Verification Gates

- `bun run --cwd apps/crm-app/src/app lint`
- `bun run --cwd apps/crm-app/src/app check-types`
- `bun run --cwd apps/crm-app/src/app test:readiness`
- `bun run --cwd apps/crm-app/src/app test:production`
- `bun run --cwd apps/crm-app/src/app build`
- `bun run quality:crm-launch`
- `bun run quality:crm-e2e`
- Service smoke tests under `services/crm/*/scripts/smoke-test.js` when the row is service-backed.

## Closure Rules

- CRM runtime rows need authenticated `/backend/crm*` proof, not static route checks.
- Production readiness rows must record the exact quality gate and command result.
- Cross-app handoffs to Chat, Projects, Finance, or Shell stay open until the owning app proof is recorded.
