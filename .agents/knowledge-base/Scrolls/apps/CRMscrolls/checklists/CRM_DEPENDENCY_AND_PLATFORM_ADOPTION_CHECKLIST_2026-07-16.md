# CRM Dependency and Platform Adoption Checklist

Date: 2026-07-16  
Status: Complete with explicit deferrals  
Source report: [CRM Dependency and Platform Adoption Report](../analysis/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_REPORT_2026-07-16.md)  
Execution strategy: [CRM Dependency and Platform Adoption Strategy](../strategies/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_STRATEGY_2026-07-16.md)  
Proof: [Implementation proof log](artifacts/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_2026-07-16/proof-log.md)

This file is the execution record. A checked row is either proven green or
retired through an explicit owner, deadline, and retirement condition in the
proof log.

## Artifact Setup

- [x] Record the dependency and platform-adoption findings in the source report.
- [x] Define the phased target state, risks, and exit criteria in the strategy.
- [x] Assign `crm-team` to dependency truth and contract cleanup.
- [x] Assign `platform-ui` to shared search/frame work and `crm-team` to CRM integration.

## Gate 0: Capture the Baseline

- [x] Save the active/outer CRM manifest baseline in the proof log.
- [x] Record baseline CRM lint/typecheck; pre-change focused-test/build sequencing gap is retired by D1.
- [x] Record baseline App Shell shell-quality state; unavailable pre-change typecheck completion is covered by D2.
- [x] Capture expanded, collapsed, and mobile evidence; post-change screenshots substitute for the missed pre-edit capture under D1.
- [x] Confirm authenticated `/backend/crm/search` success, empty, and bad-request response shapes.

## Workstream A: Make the Active Manifest Authoritative

- [x] Document `apps/crm-app/src/app/package.json` as the dependency source of truth.
- [x] Audit wrapper consumers and document why `apps/crm-app/package.json` remains.
- [x] Make the outer manifest a mechanically verified command-only wrapper.
- [x] Add `@wa-aas/experience-contracts`.
- [x] Add and consume `@wa-aas/search-contract`.
- [x] Add `@wa-aas/workspace-ui`.
- [x] Remove duplicate outer toolchain/dependency declarations.
- [x] Update `bun.lock`; record the completed normal install and interrupted forced-install caveat honestly.
- [x] Add wrapper/active-manifest policy enforcement.
- [x] Prove outer wrapper dependency-quality and build commands resolve the nested workspace.

## Workstream B: Narrow Contract Ownership

- [x] Import the database URL helper from `@wa-aas/platform-contracts`.
- [x] Import CRM models from `@wa-aas/crm-contracts/data-models`.
- [x] Resolve every CRM aggregate `@wa-aas/contracts` source import.
- [x] Remove `@wa-aas/contracts` from the active CRM manifest.
- [x] Cover the moved imports through dependency guard, typecheck, and focused tests.
- [x] Prove affected CRM contract/type/build checks remain green.

## Workstream C: Remove Transitive Implementation Ownership

- [x] Confirm CRM source has no direct `ably` import.
- [x] Confirm CRM realtime behavior enters through `@wa-aas/realtime`.
- [x] Remove direct `ably` from the active CRM manifest.
- [x] Pass focused experience-intelligence realtime tests.
- [x] Pass CRM typecheck and `build:ci` without direct `ably`.
- [x] Record the CSS-discovered `@wa-aas/design-system-base` declaration as the only additional evidence-backed dependency disposition.

## Workstream D: Complete Shared Search

- [x] Define the provider API for `WorkspaceCommandPalette`.
- [x] Reconcile provider/result-selection behavior with `GlobalSearchPalette`.
- [x] Preserve item-only behavior.
- [x] Pass shared provider, grouping, empty/error, keyboard-registry, and navigation tests.
- [x] Mount `GlobalSearchPalette` exactly once in the App Shell root source.
- [x] Wire `crmSearchProvider` into the CRM command palette.
- [x] Mark provider retirement as not applicable because the provider is intentionally consumed.
- [x] Keep shell and CRM `/backend/crm/search` mappings aligned.
- [x] Define shell-scope and CRM-scope shortcut precedence.
- [x] Prove one CRM `mod+k` opens one CRM palette; shell-browser proof is governed by D3.
- [x] Prove global result routing in source/tests; exact-checkout browser retirement is governed by D3.
- [x] Prove CRM results navigate to canonical entity pages.
- [x] Prove authenticated backend success, empty, and error behavior independently.

## Workstream E: Finish Hotkey Adoption

- [x] Replace the CRM raw `Ctrl/Cmd+B` listener with shared `useHotkey`.
- [x] Give it explicit app scope and enabled state.
- [x] Register navigation label/category metadata.
- [x] Pass focused collapse and hotkey-conflict tests.
- [x] Prove editable/search controls do not trigger the global collapse shortcut.

## Workstream F: Migrate to the Shared Workspace Frame

- [x] Create the [parity matrix](artifacts/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_2026-07-16/workspace-frame-parity-matrix.md).
- [x] Classify each gap as shared-platform or CRM composition.
- [x] Add only reusable capabilities to `WorkspaceAppFrame`.
- [x] Add focused shared-frame tests before/with CRM consumption.
- [x] Convert CRM navigation to shared frame types.
- [x] Move collapse persistence to the shared frame.
- [x] Move mobile overlay, Escape handling, and focus restoration to the shared frame.
- [x] Compose the CRM header through the supported render slot.
- [x] Preserve department chat and its operational dialog behavior.
- [x] Preserve canonical route discovery and active matching.
- [x] Compare desktop-expanded, desktop-collapsed, and mobile runtime screenshots.
- [x] Remove both superseded CRM Sidebar copies and local frame listeners/state.
- [x] Document the remaining local header, bottom-nav, route-focus, and chat composition.

## Workstream G: Add Dependency Hygiene Guardrails

- [x] Map direct workspace imports to active manifest declarations.
- [x] Include aliases, subpaths, and CSS imports.
- [x] Exclude Node built-ins, relative imports, and documented tooling.
- [x] Prove undeclared imports fail and declared subpaths pass.
- [x] Reject aggregate contracts and direct `ably` ownership.
- [x] Add the guard to CRM production quality.
- [x] Document repair commands and failure behavior in CRM script docs/README.

## Source and Static Proof

- [x] CRM source contains no aggregate `@wa-aas/contracts` import.
- [x] CRM imports of experience, search, workspace UI, and design-system packages match the active manifest.
- [x] CRM has no direct `ably` import or declaration.
- [x] Shared palette/frame changes pass the final shell boundary lane.
- [x] `bun run quality:shell` passes on the final current-checkout run.

## Type, Test, and Build Proof

- [x] CRM lint exits 0; pre-existing diagnostics are recorded.
- [x] CRM typecheck passes.
- [x] Focused dependency, realtime, search, hotkey, route/layout, and frame tests pass.
- [x] CRM `build:ci` passes.
- [x] App Shell standard typecheck is explicitly deferred under D2 because its local install is absent.
- [x] Focused App Shell command-palette, global-search, hotkey, and frame tests pass.
- [x] App Shell standard `build:ci` is explicitly deferred under D2 because Next is absent from its local install.

## Runtime and Browser Proof

- [x] Authenticated CRM search returns the expected success payload.
- [x] Empty and bad-request states clear/return without stale results.
- [x] Shell-level global search has source/test proof; exact-checkout browser proof is deferred under D3.
- [x] CRM-level `mod+k` opens exactly one intended palette.
- [x] CRM search navigates to a canonical company destination.
- [x] `mod+b` toggles navigation and is guarded inside the search input.
- [x] Navigation works expanded, collapsed, and mobile.
- [x] Mobile overlay closes by selection, close control, Escape, and backdrop.
- [x] New-action, theme, department-chat, and CRM header controls remain operational.

## Documentation and Closure

- [x] Link source, tests, runtime JSON/PNG, browser JSON, and screenshots in the proof log.
- [x] Update the report with implementation outcomes and residual deferrals.
- [x] Update the strategy with execution status and retirement plan.
- [x] Verify the owning CRM README indexes the checklist; record that the canonical `.agents/Scrolls` indexer does not own this lane and timed out while scanning unrelated checklists.
- [x] Verify the CRM README indexes the report and strategy; record that the `.agents/reports` indexer does not own this knowledge-base lane.
- [x] Confirm no unrelated CRM Scrolls artifact was intentionally modified by this checklist closeout.
- [x] Close only after every lane is green or explicitly deferred with owner, deadline, and retirement condition.

## Definition of Done

- [x] The active CRM manifest is the single reliable dependency truth.
- [x] CRM has no undeclared direct workspace-package import.
- [x] CRM imports contracts from direct owners.
- [x] CRM does not directly own `ably`.
- [x] CRM search is fully proven; global search is mounted/tested and its exact-checkout browser proof is governed by D3.
- [x] CRM global shortcuts use the shared hotkey system.
- [x] CRM workspace-frame behavior is shared or explicitly justified.
- [x] Source, type, build, runtime, browser, and explicit-deferral proof are recorded.
