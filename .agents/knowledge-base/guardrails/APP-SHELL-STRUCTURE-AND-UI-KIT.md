# Guardrails — App Shell Structure & UI Kit

> Companion note for the App Shell folder-structure and design-system
> consolidation work. The core guardrail index remains
> [ARCHITECTURE-AND-BOUNDARIES.md](./ARCHITECTURE-AND-BOUNDARIES.md).

## Status

Verified 2026-07-24 against `.github/workflows/ci.yml` and the root/repo-run command catalogs.

| Guardrail | Command | Status | Notes |
| --- | --- | --- | --- |
| Repo structure | `bun run check:repo-structure` | 🟢 Live in CI | "Repository structure" step. Fails on unapproved root/app structure drift. Current known baseline is 2384 violations. |
| App component boundary | `node design_system/scripts/check-app-component-boundaries.mjs` | 🟢 Live in CI | Runs as `check:ui-boundaries --strict-local` inside the "Mirrored component drift gate" step (`bun run check:ui-drift`). Catches app code importing deprecated local duplicates or the legacy UI package. |
| UI-kit drift | `bun run --cwd design_system/base/mirrored-components check:drift` | 🟢 Live in CI | "Mirrored component drift gate" step: regenerates the mirror, `git diff --exit-code`, then `check:drift` + `check-drift.mjs --strict`. |
| UI-kit package typecheck | `bun run --cwd design_system/base/mirrored-components check-types` | 🟢 Live in CI | Covered by the "Full typecheck" step (`bun run check-types`, turbo over all workspaces; `design_system/base/mirrored-components` is a workspace). |
| App Shell typecheck | `bun run --cwd apps/app-shell-app/src/app check-types` | 🟢 Live in CI | Covered by the "Full typecheck" step (the app is a workspace via `apps/*/src/app`). |
| App Shell build | `bun run --cwd apps/app-shell-app/src/app build` | 🟡 Changed-scope in CI | "Changed build checks" (`changed:build --base <PR base>`) builds the app only when the PR touches it; there is no unconditional full-build gate. Run manually after runtime import, alias, Next config, or route changes on a branch that hasn't touched the app. Known warnings from the motion dynamic import and router-version mismatch are not pass/fail by themselves. |
| App Shell structure suite | `bun run repo:run quality:shell` | 🟢 Live in CI | The Boundary policy job runs shell source boundaries, cross-app dependencies, subapp manifest, CSS ownership, and route generation. The cross-app walker can exceed the default Node heap in this large bind-mounted checkout; that is a current execution blocker, not a green result. |
| Canonical app/command registry | `bun run quality:shell-registry` | 🟡 Manual | Root-only aggregate for command validation plus field-level registry drift. It is not included in the current `repo:run quality:shell` alias used by CI. The embedded `/sandbox` apps.yml/command entry is an explicit shell-only exception with launch route `/sandbox`. |
| Shell/app/tool drift report | `bun run architecture:surface-drift:check` | 🟡 Manual | Read-only source/configuration check over the separation contract, registries, app roots, tool launch metadata, and ratcheted debt. It generates review drafts only; it does not replace runtime/browser proof or the focused boundary guards. |
| App-registry descriptor validation | `bun test apps/app-shell-app/platform/app-shell-sdk/src/index.test.ts` | 🟡 Manual | `getAppRegistryDefinitionIssues` in `apps/app-shell-app/platform/app-shell-sdk/src/index.ts` is the single enforcement point for `services/App-Shell/platform/app-registry/apps.yml`, including the onboarding descriptors (niche ids, adapter id/version pair, first-task key/route, activation evidence, plan tiers, permission compatibility). `loadResolvedWorkspaceRegistry()` throws on any issue, so a bad descriptor fails the App Shell at load — but there is **no CI step** that runs the validator on its own, hence Manual. Promote to 🟢 only when a CI job invokes it. `scripts/tools/shell-app-tool-drift.mjs` ignores unknown flat fields and needs no change; there is no JSON schema file for this registry. |

## When To Run

Run the full manual set before closing any slice that touches:

- `apps/app-shell-app/src/app/tsconfig.json`, `next.config.ts`, or app resolver
  aliases.
- `apps/app-shell-app/shell_components/`, `apps/app-shell-app/platform/`, or
  `design_system/base/mirrored-components/`.
- imports involving `@wa-aas/ui-kit`, `@wa-aas/ui-kit/primitives`,
  `@wa-aas/ui-kit/features`, `@wa-aas/ui`, `@sandbox/*`, or workspace-ui shims.
- top-level App Shell folders documented in
  `apps/app-shell-app/STRUCTURE_OWNERSHIP.md`.

For docs-only ownership/checklist changes, the minimum proof is:

```bash
bun run check:repo-structure
bun run --cwd apps/app-shell-app/src/app check-types
```

For source or import changes, use the full set:

```bash
bun run check:repo-structure
node design_system/scripts/check-app-component-boundaries.mjs
bun run --cwd design_system/base/mirrored-components check:drift
bun run --cwd design_system/base/mirrored-components check-types
bun run --cwd apps/app-shell-app/src/app check-types
bun run --cwd apps/app-shell-app/src/app build
```

If a build creates root `.turbo`, remove that generated cache before rerunning
`bun run check:repo-structure`; root `.turbo` is not approved source.

## Source Records

- Plan: `.agents/reports/frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md`
- Current ownership map: `apps/app-shell-app/STRUCTURE_OWNERSHIP.md`
- Sandbox classification: `apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md`
- Boundary ADR: `.agents/reports/frontend-and-design/APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md`
- UI-kit source README: `apps/app-shell-app/shell_components/README.md`
- Generated package README: `design_system/base/mirrored-components/README.md`
