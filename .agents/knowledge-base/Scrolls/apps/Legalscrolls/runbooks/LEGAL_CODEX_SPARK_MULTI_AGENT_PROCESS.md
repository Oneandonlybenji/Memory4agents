# Legal Codex Spark Multi-Agent Process

Use this runbook with `.agents/knowledge-base/Scrolls/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md` for delegated Legal work.

## App Ownership

- Current source: `apps/legal-app/src/app`
- Backend service: `services/legal/legal-service`
- Scrolls lane: `.agents/apps/Legalscrolls`
- Key entry points:
  - `readiness/PRODUCTION_READINESS.md`
  - `checklists/LEGAL_APP_COMPLETION_CHECKLIST.md`
  - `checklists/LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md`
  - `runbooks/DOCUMENT_SIGNING_RUNBOOK.md`

## Spark-Safe Work

- Read-only checklist/readiness scans.
- App-local tests:
  - `legal-api-contract.test.ts`
  - `legal-route-data-state.test.ts`
  - `legal-route-smoke.test.ts`
  - `legal-schema-pack-contract.test.ts`
  - `legal-shell-registry-contract.test.ts`
  - `route-contract.test.ts`
  - `runtime-env.test.ts`
- Component/frame coverage when scoped to app-local files.

## Main-Agent Owned Work

- Document signing, legal-service backend behavior, staging smoke, and production promotion.
- Shell registry, feature policy, proxy behavior, and CRM handoff/proxy boundaries.
- Any workflow that changes legal documents, signatures, or external state.

## Standard Agent Split

- Checklist Scout: identify open completion/promotion rows and signing-runbook requirements.
- Source Scout: map app-local contract tests versus legal-service changes.
- Verification Scout: separate app-local proof from staging/signing proof.
- Main Orchestrator: owns signing, backend, registry, and final evidence.

## Verification Gates

- `bun run --cwd apps/legal-app/src/app lint`
- `bun run --cwd apps/legal-app/src/app check-types`
- `bun run --cwd apps/legal-app/src/app test`
- `bun run --cwd apps/legal-app/src/app build`
- `./gradlew --no-daemon --no-build-cache :legal-service:test` when legal-service behavior changes.
- Legal staging smoke only with explicit deployed environment and main-agent runtime ownership.

## Closure Rules

- Schema/route contract rows can close with focused tests.
- Signing and production promotion rows require runbook-backed runtime proof.
- External document actions require exact user approval before any send/sign operation.
