# Tools local Docker cutover — 2026-07-24

## Outcome

The tools surface now has a repo-owned local Docker cutover lane:

- `bun run tools:docker:check`
- `bun run tools:docker:up`
- `bun run tools:docker:status`
- `bun run tools:docker:smoke`
- `bun run tools:docker:down`

The lane coordinates the generated tool fleet plus bespoke stacks without using
`--remove-orphans` in the shared Docker Compose project `tools`.

## App Shell switch

Default behavior remains production/workspace plus sandbox routing. Local Docker
cutover is explicit:

```bash
WA_AAS_TOOLS_RUNTIME_TARGET=local-docker bun run dev:app-shell
# or
WA_AAS_TOOLS_LOCAL_DOCKER=true bun run dev:app-shell
```

Only experimental catalog entries that use `path` can switch to localhost
container URLs. Auth/entitlement checks still use canonical App Shell routes.
Workspace-owned `href` links stay untouched.

## Source of truth

- Docker port/source registry: `tool/ports.generated.json` plus bespoke stack
  definitions in `tool/scripts/generate-tool-compose.mjs`.
- Generated App Shell local-runtime map:
  `apps/app-shell-app/src/app/components/tools/tool-local-docker-runtime.generated.ts`.
- Generator command:
  `bun tool/scripts/generate-tool-compose.mjs`.

Do not hand-edit the generated map.

## Current inventory

- 36 generated generic-runtime containers.
- 4 bespoke/preview containers:
  - `event-management-tool` on 4505
  - `figma-plugin-preview` on 4610
  - `video-plugin-preview` on 4611
  - `airtable-intake-review` on 5544
- 40 expected local Docker tool containers total.

## Proof

- `bun run tools:docker:check` exited 0 and reported 36 generated + 4 bespoke/preview = 40 expected containers.
- `node --check tool/scripts/generate-tool-compose.mjs` exited 0.
- `node --check tool/scripts/tools-local-docker-cutover.mjs` exited 0.
- `bun x biome check tool/scripts/generate-tool-compose.mjs tool/scripts/tools-local-docker-cutover.mjs` exited 0.
- `bun x biome check apps/app-shell-app/src/app/components/tools/tool-local-docker-runtime.generated.ts` exited 0.
- `bun test apps/app-shell-app/src/app/components/tools/tool-catalog.test.ts` exited 0 with 7 tests passing.
- First `bun run tools:docker:status` found `resolve-cli-tool` missing and 39/40 containers healthy.
- `docker compose -f tool/resolve-cli/compose.yml up -d` started only the missing generated container. The expected shared-project orphan warning appeared; `--remove-orphans` was not used.
- Follow-up `bun run tools:docker:status` exited 0 with 40/40 containers running/healthy.
- `bun run tools:docker:smoke` exited 0:
  - 36/36 generated tools healthy.
  - `event-management-tool` API, SPA, and bind-mount CRUD passed.
  - `figma-plugin-preview` and `video-plugin-preview` HTTP probes passed.
  - `airtable-intake-review` Postgres readiness passed.

## Caveats

- `bun run --cwd apps/app-shell-app/src/app check-types` was stopped after roughly 2 minutes with no output. No type error was observed, but the broad App Shell typecheck did not complete in this pass.
- A broader Biome check over touched App Shell page/catalog files still reports existing formatter/style debt. The new tool scripts and generated runtime map pass focused Biome checks.
