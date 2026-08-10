# CRM Dependency and Platform Adoption Strategy

Date: 2026-07-16  
Status: Executed; residual App Shell proof is time-boxed  
Source report: [CRM Dependency and Platform Adoption Report](../analysis/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_REPORT_2026-07-16.md)  
Execution checklist: [CRM Dependency and Platform Adoption Checklist](../checklists/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_CHECKLIST_2026-07-16.md)

## Objective

Give CRM one honest dependency graph and move its remaining shell-like behavior onto shared platform contracts without breaking CRM navigation, search, realtime, department chat, or responsive layout behavior.

## Execution Result

The four phases were executed in order:

1. CRM's nested manifest is authoritative and guarded.
2. Search and hotkeys use shared provider and shortcut contracts.
3. CRM composes the shared workspace frame.
4. Dependency drift protection runs in the CRM production quality lane.

CRM source/type/build/runtime/browser exit criteria are satisfied. App Shell
type/build and shell-browser proof are time-boxed because the exact checkout
lacks the App Shell local install, not because of a known CRM regression.

## Operating Principles

1. The lockfile-owned nested CRM manifest is the dependency source of truth.
2. A source file imports from the narrowest package that owns the contract.
3. App Shell owns cross-app aggregation; CRM owns CRM-specific behavior.
4. Shared components gain only generally reusable capabilities.
5. Source, type, build, runtime, and browser proof remain separate.
6. Compatibility is temporary and must have an explicit removal condition.

## Target State

At completion:

- `apps/crm-app/src/app/package.json` declares every direct package import and no verified transitive-only implementation dependency.
- `apps/crm-app/package.json` has a documented, mechanically checked wrapper role.
- CRM has no source import from aggregate `@wa-aas/contracts`.
- one App Shell global search palette is mounted and one CRM app-scoped search flow is intentionally wired;
- shell and CRM shortcut scopes do not conflict;
- CRM's global shortcuts use `@wa-aas/hotkeys`;
- CRM uses `WorkspaceAppFrame`, or any remaining local frame behavior is documented as a proven CRM-specific requirement;
- automated guards catch dependency and manifest drift.

This target state is implemented for CRM. The shell-global search mount has
source and test proof; its exact-checkout browser proof is the only remaining
target-state verification obligation.

## Phase 1: Establish Dependency Truth

### Outcome

CRM can be installed, typechecked, and built from its actual workspace manifest without relying on undeclared hoisting.

### Actions

1. Document `apps/crm-app/src/app/package.json` as the authoritative dependency manifest.
2. Add direct declarations for:
   - `@wa-aas/experience-contracts`
   - `@wa-aas/search-contract`
   - `@wa-aas/workspace-ui`
3. Replace aggregate contract imports:
   - database environment helper to `@wa-aas/platform-contracts`;
   - CRM model types to `@wa-aas/crm-contracts/data-models`.
4. Remove `@wa-aas/contracts` when the CRM source tree has no remaining aggregate import.
5. Remove direct `ably` after confirming all realtime access remains through `@wa-aas/realtime`.
6. Decide the outer manifest's wrapper contract:
   - preferred: remove dependency declarations that tooling does not consume;
   - fallback: generate or verify them against the nested manifest.
7. Align wrapper and workspace toolchain versions where both must remain declared.
8. Add a focused drift guard that compares direct CRM imports with active manifest declarations.

### Exit Criteria

- no unresolved CRM workspace-package import;
- no CRM aggregate contract import;
- no direct `ably` dependency without a direct import;
- wrapper/active manifest responsibilities are documented and checked;
- CRM lint, typecheck, focused tests, and CI build pass.

Status: complete.

## Phase 2: Complete Search and Shortcut Integration

### Outcome

Search becomes a reachable platform capability rather than parallel, partially wired implementations.

### Architecture Decision

- App Shell owns federated providers, cross-app recents, global result routing, and the shell-level palette mount.
- CRM owns an app-scoped provider for CRM entities.
- The shared command-palette API supports provider-driven results consistently.
- Shortcut scope determines whether shell or CRM search opens; both must never open for one keystroke.

### Actions

1. Reconcile `WorkspaceCommandPalette` with the provider props already expected by `GlobalSearchPalette`.
2. Add shared API tests for item-only and provider-backed modes.
3. Mount `GlobalSearchPalette` once in the active shell root.
4. Wire `crmSearchProvider` into the CRM command palette.
5. Keep `/backend/crm/search` endpoint configuration aligned between app-scoped and shell-scoped search.
6. Define and test shell-versus-CRM `mod+k` precedence.
7. Move CRM sidebar `mod+b` to `useHotkey` with an app scope and registry metadata.
8. Preserve component-local keyboard semantics outside the global registry.

### Exit Criteria

- global search is visible and usable from App Shell;
- CRM app-scoped search returns CRM entities;
- one `mod+k` press opens exactly one intended palette;
- `mod+b` appears in the hotkey registry/help experience;
- provider, routing, and authenticated endpoint tests pass.

Status: complete for CRM and source/test-complete for global search. Exact
App Shell browser proof is deferred to 2026-07-30.

## Phase 3: Consolidate the CRM Workspace Frame

### Outcome

CRM consumes the shared workspace frame while retaining CRM-specific navigation and controls.

### Migration Sequence

1. Build a parity matrix for CRM navigation, headers, footer actions, collapse state, mobile overlay, and department chat.
2. Identify which gaps are generic App Shell capabilities and which are CRM-specific composition.
3. Extend `WorkspaceAppFrame` only for generic gaps with App Shell tests.
4. Express CRM navigation through shared frame types.
5. Move collapse persistence and responsive overlay ownership to the shared frame.
6. Compose CRM-specific header actions and department chat through supported slots.
7. Remove superseded CRM frame/sidebar state only after desktop and mobile proof.

### Exit Criteria

- all canonical CRM routes remain discoverable;
- nested navigation and active states match current behavior;
- collapsed state persists;
- mobile overlay focus, escape, and close behavior pass;
- CRM header actions and department chat remain available;
- duplicated CRM frame code is removed or explicitly justified.

Status: complete. The parity matrix records the intentionally local CRM header,
mobile bottom navigation, route focus behavior, and department-chat composition.

## Phase 4: Institutionalize Dependency Hygiene

### Outcome

The improvements survive later package and platform changes.

### Actions

1. Add a changed-file guard for undeclared CRM workspace imports.
2. Detect dependencies declared by CRM but owned only as transitive implementation details.
3. Check that the outer wrapper manifest cannot silently diverge.
4. Add focused search integration and shortcut-scope tests.
5. Add CRM shared-frame parity tests and browser snapshots.
6. Keep shell-boundary and route-generation checks in the verification lane.

### Exit Criteria

- a deliberately undeclared import fails the guard fixture;
- a deliberately introduced manifest mismatch fails the wrapper drift check;
- search and frame tests run in affected CI lanes;
- generated indexes and CRM Scrolls entry points reference the completed work.

Status: complete. The app-owned CRM README indexes the artifact chain; the
canonical checklist and `.agents/reports` indexers do not own this
knowledge-base app lane. The attempted canonical refresh timeout is recorded
without claiming success.

## Risk Controls

| Risk | Control |
| --- | --- |
| Dependency cleanup breaks a hoisted build | Apply manifest additions before removals; prove type and build after each group |
| Search creates competing palettes | Use explicit shortcut scopes and a browser test asserting one open dialog |
| Shared palette changes affect other apps | Preserve item-only behavior and add shared API tests before CRM adoption |
| Frame migration removes CRM-only behavior | Use a parity matrix and migrate by behavior, not by file replacement |
| Outer package scripts stop working | Audit every root/outer command consumer before simplifying the wrapper manifest |
| Browser proof is mistaken for backend proof | Exercise `/backend/crm/search` separately with authenticated runtime evidence |

## Success Measures

- zero undeclared direct CRM workspace imports;
- zero CRM aggregate contract imports;
- zero verified transitive-only implementation dependencies;
- one mounted global search palette;
- one intentional CRM app-scoped search integration;
- zero duplicate palette openings for a single shortcut;
- CRM desktop/mobile frame parity with no route discovery regression;
- dependency and manifest drift guards active in CI.

## Deferred Retirement Plan

| Obligation | Owner | Deadline | Retirement condition |
| --- | --- | --- | --- |
| Restore exact-checkout App Shell type/build proof | `platform-ui` | 2026-07-23 | Run `bun run install:app-shell`, then pass standard App Shell `check-types` and `build:ci`. |
| Prove shell-global search in a browser | `platform-ui` | 2026-07-30 | On the exact checkout, one `mod+k` opens one global palette and a CRM result navigates into the owning CRM app. |
| Prevent missing pre-edit baseline evidence in future migrations | `crm-team` | 2026-07-23 | Add a pre-edit baseline gate to the next CRM migration checklist template. |

The [proof log](../checklists/artifacts/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_2026-07-16/proof-log.md)
is the authoritative evidence and retirement record.
