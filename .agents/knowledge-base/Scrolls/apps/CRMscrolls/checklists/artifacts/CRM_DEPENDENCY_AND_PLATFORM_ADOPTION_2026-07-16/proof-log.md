# CRM Dependency and Platform Adoption Proof Log

Checklist: [CRM Dependency and Platform Adoption Checklist](../../CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_CHECKLIST_2026-07-16.md)

Date: 2026-07-16  
Outcome: CRM implementation complete; App Shell installation/browser proof explicitly deferred.

## Ownership

- Dependency truth and CRM contract cleanup: `crm-team`.
- Shared search and workspace frame: `platform-ui`, with CRM integration owned
  by `crm-team`.

## Baseline

### Manifest state

- Root workspace glob: `apps/*/src/app`.
- Lockfile-owned CRM package: `apps/crm-app/src/app`.
- The active manifest was missing `@wa-aas/experience-contracts`,
  `@wa-aas/search-contract`, and `@wa-aas/workspace-ui`.
- The outer wrapper had a divergent dependency graph and TypeScript `^5`; the
  active manifest used TypeScript `^6.0.3`.
- The active manifest declared aggregate `@wa-aas/contracts` and direct `ably`.

### Commands

- Baseline CRM lint: exit 0 with 39 warnings and 7 informational diagnostics
  already present in the current worktree.
- Baseline CRM typecheck: exit 0.
- Baseline `quality:shell`: exit 1 at `quality:shell-boundaries`, with 19
  unapproved current-worktree violations outside this checklist's edits.
- Pre-change CRM focused-test/build output and responsive screenshots were not
  captured before implementation began. This irrecoverable sequencing gap is
  governed by D1 below; post-change proof is complete.

## Implementation Evidence

### Dependency truth and contracts

- `apps/crm-app/src/app/package.json` is the active dependency manifest.
- `apps/crm-app/package.json` is command-only and records
  `waAas.role = "command-wrapper"` plus the nested dependency-manifest path.
- `apps/crm-app/README.md` documents the split-layout contract and wrapper
  commands.
- The active manifest now directly declares
  `@wa-aas/experience-contracts`, `@wa-aas/search-contract`,
  `@wa-aas/workspace-ui`, and `@wa-aas/design-system-base`.
- The final package was discovered by the CSS-aware dependency guard because
  `src/style/app.css` directly imports its stylesheet.
- `src/lib/db/env.ts` imports from `@wa-aas/platform-contracts`.
- `src/app/models/persisted.ts` imports CRM models from
  `@wa-aas/crm-contracts/data-models` and platform record types from
  `@wa-aas/platform-contracts`.
- CRM source has no aggregate `@wa-aas/contracts` import and no direct `ably`
  import. Both direct declarations were removed from the active manifest.
- `bun.lock` reflects the active CRM workspace dependency set. A normal Bun
  install linked the workspace dependency; a later forced network install was
  intentionally interrupted after it stopped making useful progress, so this
  log does not claim that forced install completed.

### Dependency guard

- `apps/crm-app/scripts/check-crm-dependency-contract.mjs` scans JavaScript,
  TypeScript, and CSS direct package imports, including aliases and subpaths.
- It rejects dependencies in the command-only wrapper and flags aggregate
  contracts plus direct `ably`.
- `apps/crm-app/scripts/check-crm-dependency-contract.test.mjs` proves
  undeclared-package failure, declared-subpath success, alias detection, CSS
  import detection, and wrapper-policy enforcement.
- The guard runs through `quality:dependencies` and is part of
  `test:production`.
- Final result: 607 CRM source files checked, 19 direct workspace packages,
  5 guard tests passed.

### Shared search and hotkeys

- `WorkspaceCommandPalette` supports provider-backed and item-only modes.
- `GlobalSearchPalette` is mounted once in
  `apps/app-shell-app/src/app/layout.tsx`.
- CRM's command palette consumes `crmSearchProvider`.
- Shell and app shortcut scopes are registered through the shared hotkey
  registry.
- Shared command-palette, provider, and hotkey tests: 40 passed across
  `workspace-command-palette.test.ts`, `shell-search-providers.test.ts`,
  `combo.test.ts`, and `registry.test.ts`.
- The final focused CRM/App Shell set passed 34 tests across global-search
  mount, CRM search, frame integration, runtime layout classifier, realtime,
  and CRM provider suites.

### Shared workspace frame

- CRM now composes `WorkspaceAppFrame`; both superseded local Sidebar copies
  were removed.
- Shared additions cover nested navigation, footer items, header rendering,
  content focus/scroll wiring, collapse persistence, app-scoped `mod+b`,
  desktop-large expansion, route-close behavior, and mobile overlay handling.
- CRM-specific header, mobile bottom navigation, route focus behavior, and
  department chat remain composed locally for the reasons in the
  [parity matrix](workspace-frame-parity-matrix.md).
- CRM owns a local Tailwind entry and PostCSS bridge so shared frame responsive
  utilities compile inside the CRM build boundary.
- The runtime layout classifier now rejects a desktop sidebar that overlays the
  main region.

## Final Verification

| Lane | Command or artifact | Result |
| --- | --- | --- |
| Dependency | `bun run --cwd apps/crm-app/src/app quality:dependencies` | Pass: 607 files, 19 workspace packages, 5 tests |
| CRM lint | `bun run --cwd apps/crm-app/src/app lint` | Exit 0; 39 warnings and 7 informational diagnostics were pre-existing |
| CRM types | `bun run --cwd apps/crm-app/src/app check-types` | Pass |
| CRM focused tests | dependency, realtime, search, hotkey, frame, route/layout suites | Pass |
| CRM build | `bun run --cwd apps/crm-app/src/app build:ci` | Pass; production catch-all route compiled |
| Shell boundaries | `bun run quality:shell` | Pass on final current-checkout run |
| Shared tests | four command-palette/provider/hotkey suites | 40 pass, 0 fail |
| CRM runtime | [runtime JSON](runtime/crm-ui-runtime.json) and [screenshot](runtime/crm-ui-runtime.png) | `ok: true`, `layoutOk: true`, CRM route/backend 200 |
| CRM browser | [interaction JSON](runtime/crm-interaction-proof.json) | Desktop, mobile, search, hotkey, header, and chat interactions pass |

### Authenticated backend search

- `/backend/crm/search?query=acme&limit=5`: HTTP 200, one result with
  `id`, `type`, `title`, `appId`, `href`, `score`, and `group`.
- An impossible query: HTTP 200 with an empty result array.
- A missing query: HTTP 400 with code `BAD_REQUEST` and message
  `Search query is required.`
- No session cookie value is stored in this artifact.

### Runtime and browser measurements

- Exact CRM route: `http://127.0.0.1:3002/crm?dataSource=backend`.
- Desktop sidebar: static, 217.48 px expanded and 72.23 px collapsed.
- Desktop main: begins at 217.48 px and occupies 1222.52 px of a 1440 px shell.
- One CRM `mod+k` opens one palette; `acme` selects
  `Acm Capital Partners LLC` and navigates to its canonical company URL.
- `mod+b` does not collapse navigation while the search combobox is focused.
- Mobile navigation closes by Escape, close control, backdrop, and route
  selection.
- New-action, theme-toggle, and Sales & CRM department-chat controls remain
  operational.
- Screenshots:
  `output/playwright/crm-desktop-expanded.png`,
  `output/playwright/crm-desktop-collapsed.png`,
  `output/playwright/crm-mobile-navigation-open.png`, and
  `output/playwright/crm-mobile-navigation-closed.png`.

## Explicit Deferrals

| ID | Deferred proof | Owner | Deadline | Retirement condition |
| --- | --- | --- | --- | --- |
| D1 | Pre-change focused-test/build output and responsive screenshots were not captured before the first edit. | `crm-team` | 2026-07-23 | Add a pre-edit baseline gate to the next CRM migration checklist template; this checklist retires the gap with complete post-change source/build/runtime/browser proof. |
| D2 | Standard App Shell typecheck and build cannot run in this checkout because `apps/app-shell-app/src/app/node_modules` is absent. Typecheck fails on missing `@types/react/index.d.ts`; build says to run `bun run install:app-shell` because Next is unavailable. | `platform-ui` | 2026-07-23 | Run the repo-owned App Shell install for this exact checkout, then record passing `bun run --cwd apps/app-shell-app/src/app check-types` and `build:ci`. |
| D3 | Shell-level `mod+k` has source/mount/test proof but not exact-checkout browser proof because D2 prevents starting the current App Shell runtime; the existing App Shell container is mounted from another checkout and was rejected as evidence. | `platform-ui` | 2026-07-30 | On an exact-checkout App Shell runtime, prove one `mod+k` opens one global palette and a CRM result routes to the owning CRM app; link the browser artifact here. |

## Index Closure

- The app-owned index
  `.agents/knowledge-base/Scrolls/apps/CRMscrolls/README.md` already links this
  report, strategy, and checklist as current readiness entry points.
- The canonical checklist indexer owns `.agents/Scrolls/checklists` and only
  inspects `*.final.md` rollups under the knowledge-base app lanes; it does not
  index this individual CRM checklist path.
- `bun run checklists:refresh` was attempted and remained silent for more than
  five minutes while verifying the unrelated canonical tree, so it was stopped.
  No canonical-index completion is claimed and no generated index was changed
  for this app-owned artifact.
- The repository strategy/report indexer owns `.agents/reports`, not this
  knowledge-base app lane. The CRM README is therefore the correct index for
  this artifact chain.

## Known Unrelated Runtime Signals

The CRM core route and backend proof pass. The browser log also contains
pre-existing 403 responses for service-run/platform-event calls and 500
responses for telephony endpoints. They were not introduced by this work and
do not change the dependency, search, hotkey, or workspace-frame result.
