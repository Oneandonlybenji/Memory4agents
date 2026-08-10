# App Shell App Structure Checklist - P1: UI Kit Unification And Local Dedup

> Parent plan: [APP_SHELL_APP_STRUCTURE_PLAN.md](../frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md)
> Source phases: Phase 1 - Unify the design-system entry point; Phase 2 - De-duplicate app-local UI
> Prerequisite: [P0 - Discovery And Safety Net](./APP_SHELL_APP_STRUCTURE_CHECKLIST_P0_DISCOVERY_SAFETY.md)
> Sibling phase: [P2 - Sandbox, Structure, And Guardrails](./APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_STRUCTURE_GUARDRAILS.md)
> Status: **complete** | `@wa-aas/ui-kit` now resolves through the generated package, App Shell bypass aliases are removed, the App Shell build exits 0, and the boundary guard passes.

## Purpose

Make `@wa-aas/ui-kit` the only UI package consumed by `apps/app-shell-app`, retire the legacy
`@wa-aas/ui` path, and replace genuine primitive duplicates without touching app-owned page components.

## Ground rules

- Preserve `apps/app-shell-app/shell_components/` as the authored source unless a separate approved move
  updates generator roots in the same change.
- Do not migrate `src/app/components/*` just because a filename looks reusable; those are out of
  dedup scope unless P0/P1 proves a component is a primitive duplicate.
- Build failures from host-coupled kit feature aliases are evidence; fix the concrete alias or import
  problem surfaced by the build.
- Keep changes commit-sized: package resolution, import rewrite, dedup, and guardrail closure should be
  separable if possible.

## 1. Resolve app-shell-app to the generated kit package | Effort: S-M | Risk: HIGH

- [x] Ensure `apps/app-shell-app` declares `@wa-aas/ui-kit: workspace:*`.
- [x] Confirm the package resolves to `design_system/base/mirrored-components`, not directly to
      `apps/app-shell-app/shell_components`.
- [x] Run the smallest package-resolution check available in the repo and record it below.
- [x] Keep token CSS mapping only if the app still needs a local token stylesheet.

**Acceptance:** a recorded resolution check proves `@wa-aas/ui-kit` points at the generated package.

## 2. Remove the unsafe `next.config.ts` bypass alias | Effort: S-M | Risk: HIGH

- [x] Remove the alias mapping `@wa-aas/ui-kit -> shell_components`.
- [x] Keep or replace any dedicated `@wa-aas/ui-kit/tokens.css` alias based on the P0 token finding.
- [x] Re-run the package-resolution check and confirm the bypass is gone.
- [x] Search the app for any new direct import into `shell_components` introduced during the change.

**Acceptance:** the app no longer bypasses the generated package for `@wa-aas/ui-kit`.

## 3. Retire `@wa-aas/ui` live usage | Effort: M | Risk: MED

- [x] Rewrite live imports from `@wa-aas/ui` or `@wa-aas/ui/*` to `@wa-aas/ui-kit` or
      `@wa-aas/ui-kit/primitives`.
- [x] Check whether `libraries/platform/ui` still has external consumers outside app-shell-app.
- [x] If external consumers remain, leave `libraries/platform/ui` as a thin deprecation re-export.
- [x] If no external consumers remain, delete or archive the legacy shim in the repo-approved way.
      Evaluated and deferred: the shim is retained for compatibility and package-contract coverage.
- [x] Update README/deprecation text so future imports point at `@wa-aas/ui-kit`.

**Acceptance:** `rg "@wa-aas/ui\\b"` shows no live importers that should be migrated.

## 4. Build app-shell-app and fix resolution fallout | Effort: M | Risk: HIGH

- [x] Run `bun run --cwd apps/app-shell-app/src/app build`.
- [x] Fix concrete missing exports, host aliases, CSS imports, or package metadata failures surfaced by
      the build.
- [x] If the kit's `/features` tier needs host aliases, add only the aliases proven by build output.
- [x] Re-run the build after fixes and record the final command/output summary below.

**Acceptance:** `bun run --cwd apps/app-shell-app/src/app build` exits 0 with `@wa-aas/ui-kit` resolving
to the generated package.

## 5. De-duplicate genuine app-local UI primitives | Effort: M | Risk: MED

- [x] Diff `shell_components/*` exports against duplicated primitive implementations elsewhere in
      `apps/app-shell-app`.
- [x] Replace genuine duplicate primitive imports with `@wa-aas/ui-kit` exports.
- [x] Leave app-owned pages/feature components in `src/app/components/*` alone unless they are proven
      primitive duplicates.
- [x] Delete duplicate files only after the build and import graph prove they are unused.
      No duplicate primitive files were deleted in P1; app-owned pages/features remained in place.

**Acceptance:** genuine duplicate primitives have kit imports; app-owned page/feature code remains in
place.

## 6. Boundary guard and P1 closure | Effort: S | Risk: MED

- [x] Run `node design_system/scripts/check-app-component-boundaries.mjs` or the repo wrapper that owns
      the same guard.
- [x] Re-run the app-shell-app build after dedup.
- [x] Record any remaining allowed exceptions with owners.
- [x] Update P0/P1 evidence and parent-plan status links if the phase closes.

**Acceptance:** boundary check passes, build is green, and no live `@wa-aas/ui` importers remain.

## P1 Evidence

- [x] Package resolution proof: `node -e` from `apps/app-shell-app/src/app` resolved
  `@wa-aas/ui-kit` to `design_system/base/mirrored-components/index.ts`,
  `@wa-aas/ui-kit/primitives` to `design_system/base/mirrored-components/apps/app-shell-app/shell_components/index.ts`,
  and `@wa-aas/ui-kit/features` to `design_system/base/mirrored-components/features.ts`.
- [x] Bypass alias removal proof: `rg -n "localUiRoot|\"@wa-aas/ui-kit\"\\s*:" apps/app-shell-app/src/app/next.config.ts apps/app-shell-app/src/app/components/controller/docs/standalone/next.config.ts`
  returned no matches. The local `@wa-aas/ui-kit/tokens.css` alias remains intentionally mapped to
  `apps/app-shell-app/src/style/tokens.css`.
- [x] Direct `shell_components` proof: scoped runtime scan found only
  `apps/app-shell-app/platform/ui/package-contract.test.ts`, `apps/app-shell-app/src/app/index.test.ts`,
  and the package path inside `createSubAppNextConfig.ts`; no live runtime app import bypasses the package.
- [x] `@wa-aas/ui` importer proof: scoped live-source scan showed only the legacy package names in
  `apps/app-shell-app/platform/ui/package.json` and `libraries/platform/ui/package.json`. Repo-wide
  remaining hits are migration/generator tooling references or the retained shim, not App Shell runtime
  imports. Added `apps/app-shell-app/platform/ui/README.md` to mark `@wa-aas/ui` as a compatibility shim.
- [x] Mirror/generator proof: `bun run --cwd design_system/base/mirrored-components generate` now syncs
  mirrored App Shell source, rewrites same-app deep imports to package-local relative imports, excludes
  client-only reference/showcase files from the root barrel, and mirrors the app-shell support files
  required by exported loading chrome. TS/TSX source comparison returned `missing: 0` and
  `normalizedDifferences: 0`.
- [x] Drift proof: `bun run --cwd design_system/base/mirrored-components check:drift` passed with
  `canonical files: 318`, `origin present: 318/318`, `orphan: 0`, and `gap: 48` informational entries.
- [x] Package type-check proof: `bun run --cwd design_system/base/mirrored-components check-types`
  exited 0 (`tsc --noEmit -p tsconfig.json`).
- [x] Build proof: `bun run --cwd apps/app-shell-app/src/app build` exited 0 and generated 54 static
  pages. Remaining warnings are pre-existing/non-blocking: dynamic import warning in ui-kit `motion.tsx`
  and sandbox `react-router-dom@6.30.3` warnings against `react-router@7.13.0`.
- [x] Boundary guard proof: `node design_system/scripts/check-app-component-boundaries.mjs` exited 0.
  It reported 27 non-strict app-local mirrored import warnings after the app-shell support files were
  mirrored; these are allowed P1 exceptions owned by the App Shell/platform authoring source and are not
  direct `shell_components` runtime consumers. Strict local duplicate enforcement remains deferred until
  the duplicate folders are deleted in a later phase.
