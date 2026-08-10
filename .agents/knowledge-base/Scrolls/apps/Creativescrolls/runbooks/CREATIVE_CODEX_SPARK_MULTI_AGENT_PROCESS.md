# Creative Codex Spark Multi-Agent Process

Use this runbook with `.agents/knowledge-base/Scrolls/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md` and the active Creative Spark checklist.

## App Ownership

- Current source: `apps/creative-app/src/app`
- Scrolls lane: `.agents/apps/Creativescrolls`
- Key entry points:
  - `checklists/CODEX_SPARK_CREATIVE_APP_EXECUTION_CHECKLIST_2026-06-22.md`
  - `checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md`
  - `checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md`
  - `checklists/CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md`
  - `readiness/CREATIVE_APP_DAY_ONE_LAUNCH_SCOPE.md`
  - `readiness/CREATIVE_LANDING_PAGE_DOMAIN_POLICY.md`

## Spark-Safe Work

- Checklist triage against the existing Creative Spark execution queue.
- Route and component smoke test skeletons:
  - `creative-ga-route-smoke.test.ts`
  - `landing-page-builder.route-smoke.test.ts`
  - `creative-components-coverage.smoke.test.ts`
  - `creative-visible-write-endpoints.smoke.test.ts`
  - `creative-critical-runtime-flows.test.ts`
  - `creative-ga-happy-path-workflows.test.ts`
- Static scans for route registry, visible write endpoints, component coverage, and copy states.

## Main-Agent Owned Work

- Landing-page publish, custom domain, Cloudflare SaaS, and backend publish claims.
- Projects Directory safety changes that cross backend services.
- Video editor proof, asset storage, real uploads, and provider-backed flows.
- Any route promoted to GA based on live browser/runtime evidence.

## Standard Agent Split

- Checklist Scout: rank open rows from the Creative Spark checklist and remaining proof checklist.
- Source Scout: identify route/component/API test slices safe for narrow workers.
- Verification Scout: map source tests versus browser, publish, or Cloudflare proof.
- Main Orchestrator: owns publish/runtime/proof and updates Creative Scrolls evidence.

## Verification Gates

- `bun run --cwd apps/creative-app/src/app lint`
- `bun run --cwd apps/creative-app/src/app check-types`
- `bun run --cwd apps/creative-app/src/app test`
- `bun run --cwd apps/creative-app/src/app build`
- `bun run --cwd apps/creative-app/src/app test creative-ga-route-smoke.test.ts`
- `bun run --cwd apps/creative-app/src/app test landing-page-builder.route-smoke.test.ts`
- `bun run --cwd apps/creative-app/src/app test creative-components-coverage.smoke.test.ts`

## Closure Rules

- GA route rows need route registry and route smoke proof.
- Publish/domain rows require the Cloudflare SaaS staging runbook or equivalent live proof.
- Safety/security rows need the exact red-team or guard test named in the checklist.
