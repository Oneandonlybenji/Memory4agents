# ADR: App Shell UI Kit Boundary

Date: 2026-06-13

## Status

Accepted for the App Shell structure cleanup.

## Context

App Shell reusable UI is authored inside `apps/app-shell-app/shell_components/`.
The generated package in `design_system/base/mirrored-components` mirrors that
source and exposes it as `@wa-aas/ui-kit`. Before P1, App Shell also had local
resolution shortcuts that could bypass the generated package.

The generator and drift guard make `shell_components/` a source path, not a
runtime import target. Moving it in P2 would require generator root changes and
would widen the blast radius beyond structure guardrails.

## Decision

- Keep `apps/app-shell-app/shell_components/` as the design-system authoring
  source.
- Consume reusable UI through `@wa-aas/ui-kit` and documented subpaths.
- Keep `libraries/platform/ui` as a legacy compatibility shim, not a new import
  target.
- Keep sandbox-only UI in `apps/app-shell-app/src/sandbox/sandbox_components`
  until a component is intentionally promoted to the kit.

## Guardrails

The current manual gates are:

```bash
bun run --cwd design_system/base/mirrored-components check:drift
bun run --cwd design_system/base/mirrored-components check-types
node design_system/scripts/check-app-component-boundaries.mjs
bun run check:repo-structure
```

These gates should be wired into CI after the workflow owner confirms the
checkout-specific CI entry point. Until then, phase checklists must record the
command output before marking the structure/UI boundary complete.
