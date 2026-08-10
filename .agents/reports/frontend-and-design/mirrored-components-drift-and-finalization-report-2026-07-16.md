# Mirrored Components Drift and Finalization Report

> Status: baseline report · Date: 2026-07-16 · Scope: all `apps/**` consumers of `@wa-aas/ui-kit`

## Executive finding

The repository has a viable shared-component pipeline, but drift prevention is not yet a required merge gate. The generated package is `design_system/base/mirrored-components`; its primary source inputs are App Shell primitives and selected App Shell/workspace/app feature folders. Apps consume it through the `@wa-aas/ui-kit` workspace package plus TypeScript/bundler aliases.

The main remaining risks are:

1. Mirror generation is not verified for reproducibility in the root quality path.
2. `check-app-component-boundaries.mjs` only fails on local mirrored imports with `--strict-local`.
3. The duplicate report contains 53 same-name groups with different implementations; these require ownership decisions rather than blind deduplication.
4. Feature-tier components use host shims and therefore need consuming-app runtime/type smoke tests.
5. The legacy `@wa-aas/ui` package remains as a compatibility surface and must stay isolated from new app code.

## Evidence inspected

- `design_system/base/mirrored-components/README.md`
- `design_system/base/mirrored-components/tooling/generate-kit.mjs`
- `design_system/base/mirrored-components/tooling/check-drift.mjs`
- `design_system/scripts/check-app-component-boundaries.mjs`
- `design_system/scripts/migrate-app-ui-kit-consumers.mjs`
- `design_system/scripts/migrate-app-local-component-imports.mjs`
- `design_system/APP_COMPONENT_DUPLICATES.md`
- app `src/app/package.json` and `tsconfig.json` files
- `design_system/base/mirrored-components/vite.mjs` and `astro.mjs`

## Current ingestion model

```text
canonical app-shell/workspace sources
        │
        ├─ generate-kit.mjs
        ▼
design_system/base/mirrored-components (@wa-aas/ui-kit)
        │
        ├─ workspace dependency
        ├─ TS paths / Next resolution
        └─ Vite/Astro alias helpers
        ▼
all app and site consumers
```

Export tiers are intentionally separate:

- `@wa-aas/ui-kit` / `@wa-aas/ui-kit/primitives`: reusable, self-contained UI.
- `@wa-aas/ui-kit/features`: host-dependent components requiring app aliases, contracts, and runtime context.

## Existing guard coverage

`check-drift.mjs` detects orphaned canonical mirror files and, in strict mode, live files in covered folders that are missing from the mirror. It does not by itself prove that generated output is reproducible.

`check-app-component-boundaries.mjs` blocks deprecated `@wa-aas/ui` imports and local primitive imports. It reports app-local imports that resolve to mirrored components as warnings unless `--strict-local` is supplied.

The migration scripts already exist to rewrite deprecated package imports and relative imports to `@wa-aas/ui-kit`.

## Baseline inventory

- App packages already declare `@wa-aas/ui-kit: workspace:*` across the major app surfaces, including Shell, Chat, CRM, Customer Success, Finance, Game, Legal, Product, Project Management, Tech, and `/sites/wa-aas`.
- `design_system/APP_COMPONENT_DUPLICATES.md` reports 698 scanned component files, 1 exact duplicate source group, and 53 same-name groups with differing implementations.
- The legacy `apps/app-shell-app/platform/ui` package is explicitly retained as a compatibility shim.
- Site templates already use `createUiKitViteAliases()` / `createUiKitAstroAliases()` in the Vite/Astro paths inspected.

## Finalization definition

Components are finalized when every reusable component has one recorded owner, every consumer uses a stable package export, generated mirror output is reproducible, deprecated/local duplicate imports fail CI, feature-tier host requirements have app-level smoke coverage, and the remaining intentional app-local variants are documented.

## Open proof gaps

- Root CI wiring for generation reproducibility is not established by this report.
- The 53 same-name groups have not been classified into shared, intentional-local, or accidental duplicates.
- Feature-tier runtime compatibility is not proven for every consuming app.
- No visual/browser parity claim is made here; this is source/contract evidence only.
