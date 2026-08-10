# App Shell App Structure Checklist - P3: Sandbox Dead Components

> Parent plan: [APP_SHELL_APP_STRUCTURE_PLAN.md](../frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md)
> Prerequisite: [P2 - Sandbox, Structure, And Guardrails](./APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_STRUCTURE_GUARDRAILS.md)
> Source: P2 follow-up deletion candidates in [apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md](../../../apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md)
> Status: **complete** | Completed 2026-06-13. Seven high-confidence zero-import sandbox components were deleted and App Shell build/structure proof is green.

## Purpose

Remove sandbox component files that P2 classified as unused, without widening into route migration or
low-confidence mobile/status cleanup.

## Ground Rules

- Delete only files with search proof showing no live imports outside their own file and docs.
- Do not delete low-confidence demo/status files in this pass.
- Re-run App Shell build after deletion.
- Update the sandbox classification so the inventory remains truthful.

## 1. Confirm High-Confidence Deletion Candidates | Effort: S | Risk: MED

- [x] Re-search importers for `DeviceInfoModal.tsx`.
- [x] Re-search importers for `EnhancedModal.tsx`.
- [x] Re-search importers for `KeyboardShortcuts.tsx`.
- [x] Re-search importers for `MiscModal.tsx`.
- [x] Re-search importers for `PartnerAgentChat.tsx`.
- [x] Re-search importers for `PixelTrackingExample.tsx`.
- [x] Re-search importers for `chat/ChatPreferenceControls.tsx`.

**Acceptance:** each file has no live source importer.

## 2. Delete Confirmed Dead Files | Effort: S | Risk: MED

- [x] Delete confirmed zero-import files.
- [x] Leave `MobileChatDemo.tsx`, `SystemStatusBar.tsx`, and `TokenUsageCard.tsx` for a later route audit. P7 later completed that audit and removed those files plus their private `MobileChatInput.tsx` dependency.
- [x] Update `SANDBOX_COMPONENT_CLASSIFICATION.md`.

**Acceptance:** deleted files are gone, retained low-confidence files remain documented.

## 3. Verify | Effort: S-M | Risk: MED

- [x] Run source searches for deleted symbols and paths.
- [x] Run `bun run --cwd apps/app-shell-app/src/app build`.
- [x] Run `bun run check:repo-structure`.
- [x] Run any focused checks needed by changed docs/tests.

**Acceptance:** searches show no stale live imports, App Shell build exits 0, and structure check exits 0.

## P3 Evidence

- [x] Importer proof: broad source search found no live importers of the App Shell sandbox copies. Remaining symbol-name matches are separate same-named components in Tech, Creative landing-page-builder, workspace-ui, or archived `sandbox-apps`; App Shell pages now import `ChatPreferenceControls` from `@wa-aas/workspace-ui/chat`. Deleted-path search exits 1 with no matches after removing the stale `PixelTrackingExample.tsx` path from `design_system/base/COMPONENT_OVERLAP_AND_GAP_GOAL_AUDIT.md`.
- [x] Deleted files: `DeviceInfoModal.tsx`, `EnhancedModal.tsx`, `KeyboardShortcuts.tsx`, `MiscModal.tsx`, `PartnerAgentChat.tsx`, `PixelTrackingExample.tsx`, and `chat/ChatPreferenceControls.tsx` were removed from `apps/app-shell-app/src/sandbox/sandbox_components/`. `find apps/app-shell-app/src/sandbox/sandbox_components -maxdepth 3 -type f -name '*.tsx'` listed 35 files at P3 close; P4 later added three workspace-ui compatibility shims, bringing the count to 38, and P7 later removed four remaining tail candidates, bringing the current count to 34.
- [x] Verification: `bun run --cwd apps/app-shell-app/src/app build` exits 0 and generates 54 static pages with the known P1/P2 warnings (`motion.tsx` dynamic import and the sandbox `react-router-dom`/`react-router` mismatch). `node design_system/scripts/check-app-component-boundaries.mjs` exits 0. `bun run check:repo-structure` exits 0 after deleting the regenerated root `.turbo` cache. P4 recovered `bun run --cwd apps/app-shell-app/src/app check-types`; it now exits 0 after stale `typeRoots` removal, resolver alignment, CRM compatibility shims, and strict TypeScript fixups.
