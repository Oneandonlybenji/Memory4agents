# UI-Kit Ownership And Duplicate Component Checklist

Generated: 2026-06-13

Source index: `design_system/checklists/component-and-asset-debt-index.md`

Scope: CA-003, CA-004, CA-005, and CA-007. This checklist closes mirrored package ownership gaps and app component duplication without promoting domain-specific components blindly.

## Current Baseline

- `@wa-aas/ui-kit` typecheck passes.
- `bun run --cwd design_system/base/mirrored-components --no-install check:drift` passes but reports 48 informational gap files.
- Duplicate report scans 681 component files.
- Exact duplicate report shows 2 exact groups and 4 files.
- Same-name report shows 52 variant groups that require manual review.
- Cross-app exact duplicate groups are currently 0.

## Checklist

- [ ] Classify all UI-kit ownership gaps.
  - Run `bun run --cwd design_system/base/mirrored-components --no-install check:drift`.
  - Copy the 48 gap files into a working triage table.
  - Mark each file as `mirror`, `host-owned`, or `out-of-scope`.
  - Mirror only reusable presentation/components; keep route contracts, runtime wiring, app data, and host-only shims out of the primitive tier unless a feature tier is explicit.

- [ ] Mirror or exclude classified gap files.
  - For `mirror` files, update `design_system/base/mirrored-components/tooling/generate-kit.mjs` or the covered source list.
  - For `host-owned` files, narrow the ownership guard scope or add a documented exclusion.
  - For `out-of-scope` files, move them out of covered folders or document why they should not appear in the guard.
  - Rerun drift until the remaining gap list is intentional.

- [ ] Remove exact duplicate component groups.
  - Review the App Shell `service-worker.js` duplicate group.
  - Review the Chat `crmPanelStyles.ts` duplicate group.
  - Replace duplicate copies with a shared import, a single source bridge, or a generated-artifact note.
  - Rerun `node design_system/scripts/generate-app-component-duplicates.mjs` and confirm exact duplicate groups decrease.

- [ ] Classify same-name component variants.
  - Start with `App`, `Layout`, `loading`, `layout.next`, `Sidebar`, `current-user`, `Dashboard`, and `CommandPalette`.
  - Mark each group as shared primitive, route wrapper, app-domain component, generated/prototype artifact, or false-positive name overlap.
  - Promote only variants with repeatable behavior and at least two real consumers.
  - Keep CRM, Creative, Project Management, Finance, and Chat domain workflows app-owned until another app needs the same behavior.

- [ ] Preserve feature-tier boundaries.
  - Keep broadly reusable components on `@wa-aas/ui-kit` or `@wa-aas/ui-kit/primitives`.
  - Keep host-dependent components on `@wa-aas/ui-kit/features`.
  - Do not move data loaders, route policies, backend clients, or app-specific state into the root primitive barrel.

- [ ] Refresh ownership evidence.
  - Rerun typecheck, drift, duplicate, and overlap reports.
  - Update `design_system/checklists/component-and-asset-debt-index.md` with the new gap, duplicate, and same-name counts.

## Acceptance Criteria

- [ ] UI-kit typecheck passes.
- [ ] UI-kit ownership guard has 0 unclassified gap files.
- [ ] Exact duplicate groups are 0 or documented generated/runtime artifacts.
- [ ] High-frequency same-name variant groups are classified with ownership decisions.
- [ ] Domain component roots remain app-owned unless a concrete shared consumer exists.

## Verification

```sh
bun run --cwd design_system/base/mirrored-components --no-install check-types
bun run --cwd design_system/base/mirrored-components --no-install check:drift
node design_system/scripts/generate-app-component-duplicates.mjs
node design_system/scripts/generate-component-overlap-goal-audit.mjs
```
