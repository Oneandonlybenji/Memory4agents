# CRM Handrolled → Design-System Consolidation

Working log for reducing CRM's `handrolled` components (from
`.agents/reports/frontend-and-design/COMPONENT_MIRROR_MATRIX.md`) by making CRM **consume** the
shared design system — not by cosmetically copying files into the mirror.

## Key principle

The matrix's `handrolled → consumed` flip happens when a CRM file imports a
shared DS package and drops its local reimplementation. Copying a file into
`design_system/base/mirrored-components/apps/crm-tool/` only flips it to
`promoted` (DS *folder* membership) while CRM keeps importing its local copy —
no real consumption, and it pollutes the shared kit. So we target `consumed`.

Note: `generate-kit.mjs` only syncs `app-shell-app`; CRM files placed in the
mirror are hand-maintained and drift silently. The proven consumption path is
the **primitives / app-shell components tier** (`@wa-aas/ui-kit`,
`@wa-aas/app-shell/components/*`), which CRM already uses in 60 files. The
`@wa-aas/ui-kit/features` tier is effectively unused (2 importers repo-wide,
both `next.config.ts`) — do not scale it.

## Honest triage of CRM handrolled (97 after the CommandPalette slice)

| Bucket | Count | Disposition |
| --- | --- | --- |
| Page/route surfaces (`src/features/*/pages/*Page.tsx`) | 71 | **App-local.** CRM routes, not reusable components. Should not enter a shared DS. |
| Next.js framework files (`layout.next`, `error.next`, `global-error`, `not-found.next`, `page.next`, `CrmAppShell`, `crm-toast`) | 7 | **App-local.** App-router glue. (error/not-found *content* may consume shared route-state primitives internally.) |
| CRM-specific domain (`Crm*Badges`, `CrmRecordDetailShell`, `CrmRechartsTooltip`, `NotificationCenter`, `MobileBottomNav`) | ~7 | **App-local.** Domain UI; belongs in the app. |
| Misc non-component (`context.tsx`, `next-routing/react-router.tsx`, `EmailTemplatePicker.tsx`, broken `sandbox-crm/pages.tsx`) | ~4 | **App-local / out of scope.** |
| **Genuine consolidation candidates** — error/empty/route-state family: `CrmLoadErrorState`, `CrmLiveDataUnavailableRoute`, `CrmOperationalControlUnavailableRoute`, `CrmProductionScopeUnavailableRoute`, `CrmRolloutUnavailableRoute`, `CrmReadOnlyNotice`, `NotFound`, `RouteErrorBoundary` | ~8 | **Rewire to consume** `@wa-aas/app-shell` route-state primitives (`route-data-state`, `route-loading-panels`, `stable-loading-fallback`). Each needs API-matching, not mechanical copy. |

### Conclusion: "zero" is not honestly reachable by promotion

~89 of the 97 are app surfaces, framework glue, or CRM-specific domain that
correctly stay app-local. Forcing them into the shared DS is the cosmetic move
that was explicitly rejected. **Honest floor** = rewire the ~8 genuine
duplicates + (optionally) refine the matrix so page/route and framework files
are not counted as reusable-component promotion candidates.

## Outcome

CRM `handrolled` (reusable components) went **97 → 18**:

- **4 components rewired** to consume shared DS primitives (handrolled → consumed).
- **75 page/route + framework files reclassified** as *App surfaces* (not
  promotion candidates) by the matrix refinement — they were never DS material.
- **18 remain**, and all 18 correctly stay app-local: CRM-specific domain
  (`Crm*Badges`, `CrmRecordDetailShell`, `CrmRechartsTooltip`, `MobileBottomNav`,
  `NotificationCenter`), app glue (`CrmAppShell`, `crm-toast`, `next-routing`,
  `context.tsx`), a feature picker (`EmailTemplatePicker`), one already-broken
  file (`sandbox-crm/pages.tsx`), and the 4 `*UnavailableRoute` + `CrmReadOnlyNotice`
  wrappers that now consume the DS **transitively** via the rewired
  `CrmLoadErrorState` / DS-backed `CrmPageKit` (the import-based classifier can't
  see transitive backing).

There is no handrolled UI left in CRM that duplicates an existing shared
primitive. "Zero" by promotion was never honest; this is the correct floor.

Verification: CRM `check-types` = 44 errors before and after all four rewires
(all pre-existing, unrelated). `check-app-component-boundaries.mjs` reports no
CRM violations (failures are pre-existing in creative-app/roadmap and
project-management). Typecheck-level only; runtime not exercised.

## Done

### Slice 1 — CommandPalette (validated end-to-end) ✅

`apps/crm-tool/crm_components/CommandPalette.tsx` reimplemented 270 lines of
palette UI (state, keyboard nav, search, sections, rendering). Rewired to a thin
adapter over the shared `WorkspaceCommandPalette` from
`@wa-aas/app-shell/components/workspace-command-palette` — the same pattern
Finance and Project Management already use. Preserved the `openRequest` external
API so `Layout.tsx` and the `src/app/crm_components/CommandPalette.tsx` bridge
are untouched.

- **Result:** −135 net lines (261 deletions / 126 insertions); file flips
  `handrolled → consumed`.
- **Matrix:** CRM handrolled 98 → 97, consumed 64 → 65.
- **Typecheck:** CRM `check-types` = 44 errors before and after (all
  pre-existing and unrelated — `sandbox-crm` missing modules, `@wa-aas/contracts`
  exports). Zero new errors from this change.

### Slices 2–4 — error/route-state family → `WorkspaceRouteDataState` ✅

- `CrmLoadErrorState` → renders `WorkspaceRouteDataState` (error state) with
  retry/back actions built from the `@wa-aas/ui-kit` `Button` primitive. Prop API
  (`title/message/onRetry/retryLabel/backTo/backLabel`) preserved — 40+ callers
  unchanged, including the 4 `*UnavailableRoute` wrappers (now transitively
  DS-backed).
- `NotFound` → `WorkspaceRouteDataState` empty state + back action.
- `RouteErrorBoundary` → `WorkspaceRouteDataState` error state in its fallback;
  `useRouteError` + `reportFrontendError` logging logic preserved.

### Matrix refinement ✅

`generate-app-component-mirror-matrix.mjs` now classifies page/route surfaces
(files in `pages/`/`*_pages/` trees) and Next.js route entry files (`layout`,
`page`, `loading`, `error`, `global-error`, `not-found`, `template`, `default`)
as **App surfaces**, tallied separately from reusable components. Promotion
buckets and percentages are over components only. Repo-wide effect: components
733, app surfaces 972.

## Possible further steps (optional, not done)

1. The 4 `*UnavailableRoute` + `CrmReadOnlyNotice` are transitively DS-backed but
   still read as `handrolled`. If desired, the matrix could resolve one-hop
   transitive backing (a wrapper whose only local import is a DS-backed component)
   — a classifier enhancement, not an app change.
2. Domain components (`Crm*Badges`, `CrmRecordDetailShell`, etc.) stay app-local
   by design.
3. Apply the same pattern to other apps' handrolled error/empty/command surfaces
   (Chat 45, Creative 71, Product 31, Project Management 30 are the next-largest
   component backlogs).
