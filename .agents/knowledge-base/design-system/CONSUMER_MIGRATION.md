# Consumer Migration Map

## Canonical Imports

- Base CSS and tokens: `@wa-aas/design-system-base/...`
- Shared React components: `@wa-aas/ui` and `@wa-aas/ui/<component>`
- App-shell runtime components: `@wa-aas/app-shell/...`

## Retired Imports

- `design_system/base/compontents/...`
- `design_system/base/components/...` for shared React components
- `packages/libraries/platform/ui/src/...`
- app-local aliases that point at `./src/ui/...`

## Current Package Source

`@wa-aas/ui` resolves through `libraries/platform/ui/src`, which links to `apps/app-shell-app/shell_components`.

Keep app TypeScript paths and Next aliases aligned with that package source until a separate compiled package artifact is introduced.

## Migration Checklist

- Replace direct design-system component imports with `@wa-aas/ui`.
- Replace stale `packages/libraries/platform/ui/src` paths with `libraries/platform/ui/src`.
- Keep component consumers on public package subpaths; do not import files from `apps/app-shell-app/shell_components` directly.
- When moving an app-local component into `@wa-aas/ui`, add it to `libraries/platform/ui/package.json`, `apps/app-shell-app/shell_components/index.ts`, and `libraries/platform/ui/package-contract.test.ts` coverage.
