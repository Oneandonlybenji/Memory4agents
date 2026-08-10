# Customer Success Codex Spark Multi-Agent Process

Use this runbook with `.agents/knowledge-base/Scrolls/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md` for delegated Customer Success work.

## App Ownership

- Current source: `apps/customer-success-app/src/app`
- Current component path includes the existing typo: `customer_succes_components`
- Scrolls lane: `.agents/apps/CustomerSuccessscrolls`
- Key entry points:
  - `checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md`
  - `checklists/customer-success.md`
  - `checklists/customer-success-components.md`
  - `readiness/PRODUCTION_READINESS.md`

## Spark-Safe Work

- Checklist/readiness scans and component inventory updates.
- Focused tests:
  - `customer-success-route-smoke.test.ts`
  - `customer-success-api-contract.test.ts`
  - `success-route-data-state.test.ts`
  - `route-contract.test.ts`
  - `SuccessRouteLoadingState.test.ts`
- Pure model, hook, and route-data-state tests when the target file is explicit.

## Main-Agent Owned Work

- App Shell route proof for `/success`, `/success/overview`, `/success/accounts`, `/success/onboarding`, `/success/renewals`, and `/success/portal`.
- Backend contract proof for `/backend/customer-success`.
- Cross-app handoffs to Chat, Project Management, CRM, Finance, or Shell.
- Live account/onboarding/renewal persistence proof.

## Standard Agent Split

- Checklist Scout: summarize completion/readiness rows and cross-app blockers.
- Source Scout: classify route/API/data-state tests safe for Spark workers.
- Verification Scout: map backend route and browser proof prerequisites.
- Main Orchestrator: owns live data, cross-app handoffs, and final evidence.

## Verification Gates

- `bun run --cwd apps/customer-success-app/src/app lint`
- `bun run --cwd apps/customer-success-app/src/app check-types`
- `bun run --cwd apps/customer-success-app/src/app test`
- `bun run --cwd apps/customer-success-app/src/app build`
- `bun run --cwd apps/customer-success-app/src/app test customer-success-route-smoke.test.ts`
- Authenticated probes for `/backend/session/check` and `/backend/customer-success` before live readiness closure.

## Closure Rules

- Component/source rows close with focused tests or build proof.
- Customer/account lifecycle rows require backend or browser proof on the named `/success` route.
- Cross-app dependencies remain blocked until the owning lane records its proof.
