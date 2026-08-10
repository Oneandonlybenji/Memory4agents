# Tech Codex Spark Multi-Agent Process

Use this runbook with `.agents/knowledge-base/Scrolls/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md` for delegated Tech work.

## App Ownership

- Current source: `apps/tech-app/src/app`
- Scrolls lane: `.agents/apps/Techscrolls`
- Important path note: some lane docs still say `apps/tech`; current source is `apps/tech-app`.
- Key entry points:
  - `readiness/PRODUCTION_READINESS.md`
  - `checklists/TECH_APP_COMPLETION_CHECKLIST.md`
  - `checklists/tech.md`
  - `checklists/tech-components.md`
  - `runbooks/tech-access-runbook.md`

## Spark-Safe Work

- Read-only completion/readiness scans.
- Static tests and pure model helpers:
  - `route-contract.test.ts`
  - `next-config.test.ts`
  - `sidebar-model.ts`
  - `sidebar-model.test.ts`
  - `runtime-env.test.ts`
  - `platform-events-readiness.test.ts`
  - `app-data-model-contracts.test.ts`
  - `tech-access-smoke.spec.ts` review and test mapping.

## Main-Agent Owned Work

- Tech entitlement/access behavior and Shell proxy boundaries.
- `TechPromotedRouteDataBoundary.tsx`, `/backend/tech*`, API routes, and any external service integration.
- Browser proof, promoted route gating, and production access claims.

## Standard Agent Split

- Checklist Scout: summarize open Tech completion/readiness rows and stale path debt.
- Source Scout: separate sidebar/route/config tests from runtime access changes.
- Verification Scout: map app-local, style-contract, build, and browser proof.
- Main Orchestrator: owns access boundaries, runtime proof, and final evidence.

## Verification Gates

- `bun run --cwd apps/tech-app/src/app lint`
- `bun run --cwd apps/tech-app/src/app check-types`
- `bun run --cwd apps/tech-app/src/app test`
- `bun run --cwd apps/tech-app/src/app build`
- `bun run --cwd apps/tech-app/src/app check:style-contract`
- `bun test apps/tech-app/src/app/tech-access-smoke.spec.ts`
- Browser proof through the appropriate App Shell Playwright config when route access is claimed.

## Closure Rules

- Static config/route rows can close with app-local tests.
- Access-control rows require runtime or browser proof on the promoted route.
- Stale `apps/tech` references must be remapped to `apps/tech-app` before evidence is considered current.
