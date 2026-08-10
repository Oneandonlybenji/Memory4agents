# App Shell App Structure Checklist - P0: Discovery And Safety Net

> Parent plan: [APP_SHELL_APP_STRUCTURE_PLAN.md](../frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md)
> Source phase: Phase 0 - Discovery + safety net
> Sibling phases: [P1 - UI Kit Unification And Local Dedup](./APP_SHELL_APP_STRUCTURE_CHECKLIST_P1_UI_KIT_UNIFICATION.md) |
> [P2 - Sandbox, Structure, And Guardrails](./APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_STRUCTURE_GUARDRAILS.md)
> Status: **complete** | Completed 2026-06-12. P1 can start, but its first task must be package-resolution and source-boundary repair before removing the app bypass alias.

## Purpose

Resolve the copied-mirror unknown, capture a drift/import baseline, and decide whether Phase 1 can
safely point `apps/app-shell-app` at the generated `@wa-aas/ui-kit` package.

## Ground rules

- Do not remove the `next.config.ts` bypass alias until the mirror sync mechanism and drift baseline
  are known.
- Treat `apps/app-shell-app/shell_components/` as the authored source unless the generator proves a
  different canonical path.
- Treat `src/app/components/*` as app page/feature code unless evidence proves a file is a design-system
  duplicate.
- Record command, exit code, and notable output for every verification step.

## 1. Pin the mirror sync mechanism | Effort: S-M | Risk: HIGH

- [x] Search repo scripts and package manifests for the command that populates
      `design_system/base/mirrored-components/apps/**`.
- [x] Inspect `design_system/base/mirrored-components/package.json`, root/launch package scripts, and
      any `generate`, `sync`, `mirror`, or `drift` scripts that mention `shell_components`.
- [x] Trace `design_system/base/mirrored-components/tooling/generate-kit.mjs` enough to confirm whether
      it copies component source or only writes package wiring.
- [x] Identify the owner command for keeping the physical copy current, or record that the copy appears
      manual/stale.
- [x] Write the finding into this checklist under "P0 Evidence" before Phase 1 starts.

**Acceptance:** the repo has a named sync/copy command and inputs/outputs documented here, or a documented
"no automated sync found" finding with the searches used to prove it.

## 2. Snapshot current drift | Effort: S | Risk: MED

- [x] Run `bun run --cwd design_system/base/mirrored-components check:drift`.
- [x] Record exit code, ORPHAN count, GAP count, and the highest-risk paths below.
- [x] Decide whether Phase 1 can proceed with the current mirror or must first refresh/repair the mirror.
- [x] If the command fails for reasons unrelated to drift, record the blocker and the smallest command
      that reproduces it.

**Acceptance:** P1 has a concrete drift baseline and a yes/no readiness decision.

## 3. Inventory the real app-shell UI import graph | Effort: S-M | Risk: MED

- [x] Inventory every live `apps/app-shell-app` import of `@wa-aas/ui-kit`, `@wa-aas/ui-kit/*`,
      `@wa-aas/ui`, `@wa-aas/ui/*`, and relative imports into `shell_components`.
- [x] Separate page/feature imports from reusable primitive imports.
- [x] Identify which imports currently resolve through the app's bypass alias and which resolve through
      the generated package.
- [x] Save the migration worklist in "P0 Evidence" with file paths and import specifiers.

**Acceptance:** P1 has a file-level import worklist for removing bypass/legacy imports without broad
guesswork.

## 4. Confirm package resolution and host aliases | Effort: S | Risk: MED

- [x] Confirm whether `apps/app-shell-app` declares `@wa-aas/ui-kit: workspace:*`.
- [x] Confirm how package manager/workspace resolution points `@wa-aas/ui-kit` to
      `design_system/base/mirrored-components`.
- [x] Confirm the exact `next.config.ts` alias currently bypassing the package.
- [x] Identify any `@wa-aas/ui-kit/tokens.css` special handling that must remain after bypass removal.
- [x] Inventory host aliases the kit's `/features` tier expects (`@/...`, `@crm/...`, or similar).

**Acceptance:** P1 has the package-resolution facts needed to remove only the bypass that is actually
unsafe.

## 5. P0 exit decision | Effort: S | Risk: HIGH

- [x] Decide whether to start P1 immediately, repair mirror sync first, or stop on a blocker.
- [x] Record the decision, owner, and next command.
- [x] Leave P1/P2 unchecked unless their acceptance evidence already exists from current command output.

**Acceptance:** there is a written P0 decision backed by the mirror sync finding, drift baseline, and
import graph.

## P0 Evidence

### Mirror sync mechanism

- [x] Commands inspected:
  - `rg -n "copyFile|cp -|fs\\.cp|fs\\.copyFile|shell_components.*mirrored|mirrored.*shell_components|apps/app-shell-app/shell_components|design_system/base/mirrored-components/apps" design_system apps/app-shell-app scripts services libraries -g '*.mjs' -g '*.js' -g '*.ts' -g '*.tsx' -g 'package.json'`
  - `sed -n '1,260p' design_system/base/mirrored-components/tooling/generate-kit.mjs`
  - `sed -n '1,260p' design_system/base/mirrored-components/tooling/check-drift.mjs`
  - `sed -n '1,140p' design_system/base/mirrored-components/README.md`
  - `sed -n '1,100p' apps/app-shell-app/shell_components/README.md`
- [x] Finding: no automated copy/sync script was found that populates
  `design_system/base/mirrored-components/apps/**` from `apps/app-shell-app/shell_components`.
  `tooling/generate-kit.mjs` writes package wiring only: `host-shims.d.ts`, `shims/`,
  `tokens.css`, `index.ts`, `features.ts`, `package.json`, and `tsconfig.json`.
- [x] Current repo policy is internally inconsistent:
  `design_system/base/mirrored-components/README.md` says the ui-kit tree is the canonical shared
  component source, while `apps/app-shell-app/shell_components/README.md` says the app folder has
  "the real files" and is "the only place to edit." Treat this as the first P1 source-boundary fix.
- [x] Extra safety check: `diff -qr apps/app-shell-app/shell_components design_system/base/mirrored-components/apps/app-shell-app/shell_components`
  exited 1 with 54 differing files. Most differences are import-path normalization, but after replacing
  deep `@wa-aas/ui-kit/apps/app-shell-app/shell_components/...` imports with relative imports, two files
  still have real source drift:
  `image-tooltips.tsx` and `motion.tsx`.

### Drift baseline

- [x] `bun run --cwd design_system/base/mirrored-components check:drift` exited 0.
- [x] Baseline: 313 canonical files, 313/313 origin present, 0 ORPHAN, 40 GAP.
- [x] GAP is informational without `--strict`; highest-risk app-shell gaps are
  `apps/app-shell-app/platform/app-shell/src/hooks/index.ts`,
  `useShellManifestApp.ts`, `useShellOfflineMode.ts`, `useShellOperatingMode.ts`,
  `useShellPlatformEvents.ts`, `useShellPreferences.ts`, and `useShellRouteState.tsx`.
  The remaining 33 gaps are chat app files/features.
- [x] Readiness implication: no orphaned ui-kit source blocks P1, but the byte-drift finding above means
  P1 must choose/sync the primitive source before the app bypass can be removed safely.

### Import graph worklist

- [x] Focused scan roots: `apps/app-shell-app/src`, `apps/app-shell-app/platform`,
  `apps/app-shell-app/shell_pages`, `apps/app-shell-app/shell_components`, and
  `apps/app-shell-app/content` (1780 source files scanned).
- [x] Summary:
  - `@wa-aas/ui-kit`: 5 files.
  - `@wa-aas/ui-kit/primitives`: 588 files.
  - `@wa-aas/ui-kit/features`: 0 files.
  - `@wa-aas/ui-kit/tokens.css`: 2 files.
  - Deep `@wa-aas/ui-kit/apps/...`: 124 files / 142 unique specifiers.
  - Legacy `@wa-aas/ui` or `@wa-aas/ui/*`: 0 files.
  - Relative/direct imports containing `shell_components`: 0 files in the focused scan.
- [x] Deep ui-kit import worklist by file area:
  - `shell_components`: 54 files, mostly self-imports that currently rely on the app bypass.
  - `platform/app-shell`: 18 files.
  - `src/app/components`: 47 files.
  - `src/app`: 4 files.
  - `src/components`: 1 file.
- [x] Top deep specifiers to address first:
  `@wa-aas/ui-kit/apps/app-shell-app/shell_components/utils` (51),
  `.../shell_components/button` (10),
  `.../src/app/components/frontend/FrontendHeader` (7),
  `.../platform/app-shell/src/components/route-loading-types` (6),
  `.../src/app/components/auth/AuthLayout` (6), and
  `.../src/app/components/frontend/publicNavigation` (6).

### Package resolution notes

- [x] `apps/app-shell-app/src/app/package.json` declares `"@wa-aas/ui-kit": "workspace:*"`.
- [x] Root `package.json` includes `design_system/*/*` in workspaces, and `bun.lock` maps
  `@wa-aas/ui-kit` to `workspace:design_system/base/mirrored-components`.
- [x] Current install state is not usable for plain Node resolution:
  `node -e "require('node:module').createRequire(process.cwd() + '/').resolve('@wa-aas/ui-kit')"`
  exits 1 from both repo root and `apps/app-shell-app/src/app`; neither `node_modules/@wa-aas/ui-kit`
  nor `apps/app-shell-app/src/app/node_modules/@wa-aas/ui-kit` exists in this checkout.
- [x] TypeScript resolution already points to the generated package:
  `apps/app-shell-app/src/app/tsconfig.json` maps `@wa-aas/ui-kit`,
  `@wa-aas/ui-kit/*`, `@wa-aas/ui-kit/features`, and `@wa-aas/ui-kit/primitives` to
  `design_system/base/mirrored-components`.
- [x] App webpack bypass remains active in `apps/app-shell-app/src/app/next.config.ts`:
  `@wa-aas/ui-kit/tokens.css -> appShellTokenCss` and `@wa-aas/ui-kit -> localUiRoot`
  (`localUiRoot` resolves to `apps/app-shell-app/platform/ui/src`, a symlink to `shell_components`).
  This is the bypass P1 must remove only after install/package resolution and source drift are settled.
- [x] Sub-app webpack config already models the target package mapping:
  `createSubAppNextConfig.ts` aliases `@wa-aas/ui-kit`, `/primitives`, and `/features` to
  `design_system/base/mirrored-components`.
- [x] Feature-tier host aliases required by generated `host-shims.d.ts` include broad roots
  `@/*`, `@crm/*`, `@whop/*`, and non-ui-kit `@wa-aas/*`, plus concrete modules under
  `@/app-shell`, `@/app`, `@/components`, `@/features`, `@/lib`, `@crm/app`,
  `@crm/features`, and selected `@wa-aas/*` package subpaths.

### Phase 1 readiness decision

- [x] Decision: P0 is complete. P1 can start, but do **not** remove the app-shell-app webpack bypass as
  the first edit.
- [x] First P1 command/action: restore and verify package resolution for `@wa-aas/ui-kit` from
  `apps/app-shell-app/src/app` (normally via `bun run install:app-shell`, then a `require.resolve` or
  equivalent resolver check).
- [x] First P1 source action: reconcile the source-boundary contradiction and sync/accept the two
  semantic primitive drifts (`image-tooltips.tsx`, `motion.tsx`) before pointing app-shell-app at the
  generated package.
- [x] After those are true, proceed with P1 alias removal and build verification.
