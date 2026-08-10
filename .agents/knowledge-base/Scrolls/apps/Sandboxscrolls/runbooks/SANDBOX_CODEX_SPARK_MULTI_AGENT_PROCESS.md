# Sandbox Codex Spark Multi-Agent Process

Use this runbook with `.agents/knowledge-base/Scrolls/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md` for delegated Sandbox work.

## App Ownership

- Current source: `apps/app-shell-app/src/sandbox/src`
- Current route mount: `apps/app-shell-app/src/app/sandbox`
- Scrolls lane: `.agents/apps/Sandboxscrolls`
- Important path note: no top-level `apps/sandbox` directory exists in this checkout.
- Key entry points:
  - `readiness/PRODUCTION_READINESS.md`
  - `checklists/SANDBOX_APP_COMPLETION_CHECKLIST.md`
  - `checklists/SANDBOX_INITIAL_STAGE_FINISH_CHECKLIST.md`
  - `runbooks/tech-access-runbook.md`

## Spark-Safe Work

- Read-only scans for stale `apps/sandbox` references.
- Route/redirect/style contract scout work under the current Shell-hosted source.
- Playwright config review for `apps/app-shell-app/platform-ops/scripts/testing/playwright.sandbox.config.ts`.
- Local runtime doctor command mapping.

## Main-Agent Owned Work

- `apps/app-shell-app/src/app/sandbox` route mounting and proxy behavior.
- Sandbox policy/config, manifest artifacts, and Shell integration.
- Browser proof and runtime lifecycle.
- Any migration from stale `apps/sandbox` documentation to current Shell-hosted paths.

## Standard Agent Split

- Checklist Scout: identify completion rows blocked by legacy path drift.
- Source Scout: map current Shell-hosted source and stale references.
- Verification Scout: classify style, build, runtime doctor, and Playwright proof.
- Main Orchestrator: owns route/proxy/runtime evidence and path-migration changes.

## Verification Gates

- `bun run quality:sandbox:class-contract` only after confirming the alias targets the current path.
- `bun --no-install scripts/dev/run-root-build.mjs --scope profile:sandbox`
- `bun run dev:sandbox`
- `bun run start:sandbox`
- `node_modules/.bin/playwright test -c apps/app-shell-app/platform-ops/scripts/testing/playwright.sandbox.config.ts --project=desktop-chrome --reporter=list`
- Runtime doctor under `apps/app-shell-app/platform-ops/scripts/dev/check-local-runtime.mjs` when using current path conventions.

## Closure Rules

- Rows using stale `apps/sandbox` paths cannot close until remapped or explicitly marked legacy.
- Runtime rows require Shell-hosted route proof.
- Browser rows require the sandbox Playwright config or equivalent route-specific screenshot/probe.
