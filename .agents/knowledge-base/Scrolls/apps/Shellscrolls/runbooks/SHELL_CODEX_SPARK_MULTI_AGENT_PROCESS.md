# Shell Codex Spark Multi-Agent Process

Use this runbook with `.agents/knowledge-base/Scrolls/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md` for delegated App Shell work.

## App Ownership

- Current source: `apps/app-shell-app/src/app`
- Platform packages: `apps/app-shell-app/platform/*`
- App contracts/content: `apps/app-shell-app/contracts/*`, `apps/app-shell-app/content/*`
- Platform ops: `apps/app-shell-app/platform-ops/scripts/*`
- Scrolls lane: `.agents/apps/Shellscrolls`
- Important path note: lane README still says `apps/app-shell-next`; current source is `apps/app-shell-app`.
- Key entry points:
  - `checklists/APP_SHELL_NEXT_WORKING_CHECKLIST.md`
  - `checklists/APP_SHELL_FINISH_WORKING_CHECKLIST.md`
  - `checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md`
  - `checklists/APP_LOADING_EXPERIENCE_CHECKLIST.md`
  - `docs/APP_LOADING_EXPERIENCE_INDEX.md`
  - `strategies/APP_LOADING_EXPERIENCE_STRATEGY.md`

## Spark-Safe Work

- Read-only checklist, index, route-map, and command scans.
- Static contract tests and path-shape checks:
  - `apps/app-shell-app/src/app/route-contract.test.ts`
  - Shell registry and manifest tests when assigned exact files.
  - Content/contract package scans that do not change runtime behavior.
- Stale path debt inventory for `app-shell-next` references.

## Main-Agent Owned Work

- Auth, session, proxy, registry, route gating, billing, launchpad, onboarding, and cross-app handoff behavior.
- `apps/app-shell-app/src/app/api/*`, `proxy.ts`, and backend-affecting changes.
- Runtime stack, Docker, browser proof, and cross-app launch readiness.
- Managed data, permissions, or tenant semantics.

## Standard Agent Split

- Checklist Scout: rank Shell blockers, loading experience rows, and data gap rows.
- Source Scout: map static route/manifest/contract tests versus runtime-owned changes.
- Verification Scout: map source, shell quality, healthcheck, and e2e commands.
- Main Orchestrator: owns Shell runtime, auth, proxy, and final proof.

## Verification Gates

- `bun run shell:check-types`
- `bun run shell:healthcheck`
- `bun run quality:app-shell-data`
- `bun run quality:shell`
- `bun run test:e2e:app-shell`
- `bun run --cwd apps/app-shell-app/src/app lint`
- `bun run --cwd apps/app-shell-app/src/app test`
- `bun run --cwd apps/app-shell-app/src/app build`

## Closure Rules

- Shell rows that affect another app require proof on the named app route plus Shell handoff proof.
- Auth/session/proxy rows require runtime probes or browser checks, not source-only tests.
- Path-drift rows remain open until current `apps/app-shell-app` references are recorded.
