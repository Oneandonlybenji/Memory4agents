# Tech — Builders / Workflows / Nodes Checklist

Created: 2026-07-10 · App: tech-app
Strategy: `.agents/knowledge-base/Scrolls/strategies/builders-workflows-nodes-consolidation-strategy-2026-07-10.md`
Report: `.agents/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md` (systems A14, A15 — both cross-owned with app-shell)

## A14 — Agent Workflow Builder (route+API in tech-app, UI in app-shell sandbox)
- [ ] Resolve the ownership split — tech-app owns `src/app/api/agent-workflows/{route,run,export}.next.ts` + route `/tech/workflow-builder` (`route-contract.ts` `workflowBuilder`), while the canvas UI lives at `apps/app-shell-app/src/sandbox/src/features/agent-workflows/AgentWorkflowBuilderPage.tsx`
- [ ] Implement or clearly mark the run seam — `run/route.next.ts` proxies `POST /backend/tech/agent-workflows/run`, intercepts the backend 501, returns `{ok:false, status:"not-yet-available", hint:"…Phase 2 stub…"}`; there is no agent runtime behind it
- [ ] Confirm the fs-ingestion path stays valid — `server.ts` reads `.agents/models/claude/agents`, `.agents/Scrolls`, saved workflows via `node:fs`; codegen (`codegen.ts` + `codegen.test.ts`) emits the `cross-cutting-change.js` shape

## A15 — Automation Workspace (models in tech-app, builder UI in app-shell sandbox)
- [ ] Back with real persistence or mark prototype — `src/features/automation/logic/automationStorage.ts` is localStorage-only (`sandbox-automation-workspace:v1`, `mock-automations.ts` fallback); no backend contract
- [ ] PRESERVE the data-model contract test — `apps/tech-app/src/app/app-data-model-contracts.test.ts` references `src/features/automation/models/automations.ts`; any dedupe with the shell sandbox must keep it green (per the 2026-06-29 correction — this is deliberate scaffolding, not dead copy)
- [ ] `WorkflowInsight` health/throughput are heuristic, not real run telemetry — wire real data or label as estimates

## Build/resolution hardening (carry-over)
- [ ] Align tsc vs runtime resolution — `@/*` maps to local `./src/*` under tsc but to the shared sandbox via the next.config webpack alias + the `libraries/platform/app-shell/src/sandbox` symlink; align so `check-types` reflects what ships (route is NOT dangling — resolves via alias)
