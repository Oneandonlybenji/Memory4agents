# CRM Dependency and Platform Adoption Report

Date: 2026-07-16  
Status: Implemented with explicit App Shell proof deferrals  
Scope: `apps/crm-app`, the CRM workspace manifest, and the App Shell capabilities CRM is expected to consume

## Executive Summary

CRM was already using the repository's core UI kit, backend fetch wrapper,
forms packages, department chat, realtime package, App Shell components, and
hotkey registry. The largest gaps were dependency truth, incomplete platform
adoption, and duplicated shell behavior.

The audit found four priority issues:

1. The active CRM workspace manifest does not declare three packages imported by CRM source: `@wa-aas/experience-contracts`, `@wa-aas/search-contract`, and `@wa-aas/workspace-ui`.
2. CRM has two package manifests with different dependency sets. The nested manifest is the install/build truth, while the outer manifest behaves as a command wrapper but still carries a divergent dependency list.
3. CRM's local search provider and App Shell's global search palette are implemented but not completed as a mounted, tested experience.
4. CRM duplicates workspace-frame and sidebar behavior that is now available in the shared App Shell, including responsive navigation, collapse persistence, and shortcut handling.

All four issues were addressed. The active nested manifest is authoritative,
aggregate contract and direct `ably` ownership were removed, search and
hotkeys use shared platform contracts, and CRM now composes
`WorkspaceAppFrame`. Exact-checkout App Shell type/build and shell-browser
proof remain explicitly deferred because that app's local install is absent.

## Implementation Outcome

| Area | Outcome |
| --- | --- |
| Dependency truth | The nested CRM manifest declares every detected direct workspace import; the outer manifest is command-only and mechanically checked. |
| Direct owners | CRM database and model imports use `platform-contracts` and `crm-contracts/data-models`; aggregate `@wa-aas/contracts` is removed. |
| Realtime | CRM depends on `@wa-aas/realtime` and no longer declares or imports `ably`. |
| Search | The shared palette supports providers, global search is mounted once in source, and the CRM palette consumes `crmSearchProvider`. |
| Hotkeys | CRM collapse uses app-scoped `useHotkey`; editable controls are protected. |
| Frame | CRM composes `WorkspaceAppFrame`; duplicated local Sidebar files are removed. |
| Guardrails | A JS/TS/CSS import-to-manifest guard runs in CRM production quality. |
| Runtime | CRM build, backend search, desktop/mobile layout, canonical result navigation, header actions, and department chat are proven. |

Implementation surfaced one additional legitimate dependency:
`@wa-aas/design-system-base`, directly imported by CRM CSS. The guard was
expanded to inspect CSS so this class of drift is now enforced.

## Audit Method

The review compared:

- workspace globs and lockfile ownership;
- both CRM `package.json` files;
- direct package imports under `apps/crm-app`;
- App Shell search, command-palette, hotkey, and workspace-frame implementations;
- current CRM layout, sidebar, forms, realtime, and backend-access code;
- package ownership boundaries for contract and realtime libraries.

The original review was a source audit. The linked checklist now carries
source, type, build, authenticated backend, runtime-layout, and browser proof.

## Dependency Topology

The root workspace includes `apps/*/src/app`, so the authoritative CRM workspace manifest is:

`apps/crm-app/src/app/package.json`

The outer manifest:

`apps/crm-app/package.json`

is not the lockfile-owned workspace package. It remains a command-facing
wrapper, has no dependency declarations, and records the nested manifest path.
The CRM dependency guard enforces this policy.

### Original active manifest gaps

| Imported package | Evidence of use | Active manifest state | Required disposition |
| --- | --- | --- | --- |
| `@wa-aas/experience-contracts` | Experience intelligence API, merge, analytics, and realtime modules | Added | Retain while directly imported |
| `@wa-aas/search-contract` | `features/search/crmSearchProvider.ts` | Added and consumed | Retain while provider-backed search remains |
| `@wa-aas/workspace-ui` | `SandboxCrmRouteBridge.tsx` | Added | Retain while directly imported |
| `@wa-aas/design-system-base` | `src/style/app.css` | Added during implementation | Retain while the CSS import remains |

TypeScript path mappings made these imports resolvable, masking the
package-manifest defect until the guard was added.

### Baseline manifest drift

At baseline, the nested manifest contained dependencies absent from the outer
manifest, including:

- `@wa-aas/department-chat`
- `@wa-aas/forms-react`
- `@wa-aas/forms-schema`
- `@wa-aas/realtime`
- `ably`

The outer manifest contained `@wa-aas/search-contract`, which was absent from
the active nested manifest. The manifests also used different TypeScript
versions. The command-only wrapper policy removed that ambiguity.

## Original Findings

| Priority | Finding | Consequence | Recommendation |
| --- | --- | --- | --- |
| P0 | Three source imports are missing from the active manifest | Hoisting and TS paths hide undeclared coupling; isolated builds can fail | Declare direct dependencies in the nested workspace manifest |
| P0 | Outer and nested manifests describe different dependency graphs | Install, tooling, and maintenance decisions can target the wrong file | Make the nested manifest authoritative and turn the outer file into a verified command wrapper |
| P0 | CRM imports through aggregate `@wa-aas/contracts` entry points | Broader coupling and circular dependency risk | Import database environment helpers from `@wa-aas/platform-contracts` and CRM models from `@wa-aas/crm-contracts/data-models` |
| P0 | CRM directly declares `ably` without importing it | CRM owns a transitive implementation detail already owned by `@wa-aas/realtime` | Remove the direct dependency after focused verification |
| P1 | CRM search provider is defined but not consumed | App-scoped search code is dead and the search contract dependency has no user-visible outcome | Wire it into the CRM palette or deliberately retire it |
| P1 | App Shell global search exists but is not mounted in a shell root | Federated search remains unreachable | Mount one global palette and prove route/result behavior |
| P1 | Shared command-palette API and global-search usage have drifted | Provider props are passed to a component that currently exposes item-only behavior | Reconcile the shared palette API and add contract tests |
| P1 | CRM sidebar owns a raw `mod+b` listener | Shortcut conflict handling and help-overlay registration are inconsistent | Move the shortcut to `@wa-aas/hotkeys` |
| P2 | CRM recreates workspace frame/sidebar state and responsive behavior | Duplicate shell logic will continue to diverge | Migrate to `WorkspaceAppFrame` in capability-gated phases |
| P2 | There is no automated direct-import/dependency drift check for CRM | The same defects can recur silently | Add a focused manifest/import guard |

## Baseline Assessment and Disposition

### 1. Contract ownership

Two aggregate contract imports were moved to their direct owners:

- `apps/crm-app/src/lib/db/env.ts` now imports `getDrizzleDatabaseUrl` from `@wa-aas/platform-contracts`.
- `apps/crm-app/src/app/models/persisted.ts` now imports CRM model types from `@wa-aas/crm-contracts/data-models`.

The source search is empty and `@wa-aas/contracts` is removed from the active
CRM manifest. This follows the existing generated-over-aggregate ownership
model and reduces circular dependency exposure.

### 2. Search adoption

At baseline CRM defined `crmSearchProvider`, but no CRM surface consumed it.
Separately, App Shell registered `/backend/crm/search` and defined
`GlobalSearchPalette` without mounting it. CRM now consumes the provider and
the shell root mounts the global palette once.

The target split should be:

- App Shell owns one mounted cross-app search palette and the shell-level `mod+k` scope.
- CRM owns an app-scoped palette that may consume `crmSearchProvider` for CRM entity results.
- Shared palette/provider APIs carry the common mechanics.
- Shortcut scopes prevent the shell and CRM palettes from opening together.

This preserves app ownership without duplicating the global aggregation layer.

### 3. Workspace frame adoption

Before this work CRM implemented its own layout, sidebar collapse persistence,
responsive overlay, and desktop expansion behavior. `WorkspaceAppFrame` now
owns those reusable capabilities and CRM consumes it.

The migration used a parity matrix, added only reusable capabilities to App
Shell, and moved CRM behavior section by section.

Department chat, CRM header actions, route discovery, mobile focus behavior, and collapsed navigation must remain stable throughout the migration.

### 4. Hotkey adoption

CRM already used `useHotkey` for its command palette and the central registry
for sequence shortcuts. The remaining sidebar `Ctrl/Cmd+B` exception now uses
the shared hotkey registry with app scope and metadata.

Only app/global shortcuts should move into the hotkey system. Local input, dialog, and form keyboard semantics should remain component-owned.

### 5. Realtime dependency ownership

CRM imports `@wa-aas/realtime`, and that package owns `ably`. No direct CRM
source import of `ably` was found, so the direct implementation declaration
was removed.

## Dependencies Already Used Appropriately

The audit does not recommend replacing these current integrations:

- `@wa-aas/department-chat` is mounted in the CRM layout.
- `@wa-aas/forms-react` and `@wa-aas/forms-schema` power form preview and schema behavior.
- `@wa-aas/realtime` is used by experience intelligence.
- `@wa-aas/static-server` is the normal backend access path.
- `@wa-aas/ui-kit` and App Shell components are broadly adopted.
- Direct `fetch` use is limited to signed upload URLs, where bypassing the backend wrapper is appropriate.

CRM should not add direct dependencies on unrelated app contracts unless a concrete cross-app contract is introduced.

## Executed Delivery Order

1. Correct manifest and direct contract ownership.
2. Remove the redundant direct realtime implementation dependency.
3. Add a manifest/import drift guard.
4. Complete App Shell global search and CRM app-scoped search.
5. Normalize the remaining global shortcut.
6. Migrate CRM onto the shared workspace frame in measured phases.
7. Close source, type, build, runtime, and browser proof independently.

## Verification Outcome

- CRM dependency guard: 607 source files and 19 direct workspace packages
  checked; 5 fixtures pass.
- CRM lint, typecheck, focused tests, and `build:ci`: pass.
- Final `bun run quality:shell`: pass.
- Shared command-palette/provider/hotkey tests: 40 pass.
- Authenticated CRM search: success, empty, and bad-request behavior proven.
- CRM runtime: `ok: true`, `layoutOk: true`, route/backend HTTP 200.
- CRM browser interactions: expanded/collapsed/mobile navigation, guarded
  `mod+b`, single CRM palette, canonical result navigation, theme, new-action,
  and department chat pass.

## Residual Deferrals

The exact App Shell app-local install is absent. Standard App Shell typecheck
cannot resolve local React types and its build cannot locate Next. Therefore:

- App Shell type/build proof is owned by `platform-ui`, due 2026-07-23, and
  retires after the repo-owned App Shell install followed by both standard
  commands passing.
- Exact-checkout shell-browser `mod+k` proof is owned by `platform-ui`, due
  2026-07-30, and retires when one global palette opening and cross-app result
  navigation are recorded.

The detailed evidence and retirement conditions are in the
[proof log](../checklists/artifacts/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_2026-07-16/proof-log.md).

## Artifact Chain

- Improvement plan: [CRM Dependency and Platform Adoption Strategy](../strategies/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_STRATEGY_2026-07-16.md)
- Execution record: [CRM Dependency and Platform Adoption Checklist](../checklists/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_CHECKLIST_2026-07-16.md)
