# Design System Library Upgrade Plan

Date: 2026-06-12

## Goal

Make `@wa-aas/ui-kit` richer without turning every app into a dependency sink.
Libraries and assets should enter the repo through catalog review first, then
through a narrow design-system adapter, then through app adoption.

## Best Storage Model

Keep library decisions in three layers:

1. `design_system/base/library-catalog.json`
   - Non-3D UI library intake.
   - Stores package names, source URLs, license, promotion state, adapter target,
     lazy/eager policy, and validation requirements.
   - Candidate libraries stay here until there is a concrete shared component.

2. `design_system/assets/asset-catalog.json`
   - Media, icons, illustrations, animation files, hero assets, and future asset
     packs.
   - Installed assets must resolve to a design-system-owned file or an existing
     CSS asset variable in `design_system/tokens/CSS/assets/asset-variables.css`.

3. `design_system/base/mirrored-components`
   - Runtime component package: `@wa-aas/ui-kit`.
   - Apps import this package, never raw vendor packages or app-local duplicated
     component files for shared UI.

3D and WebGL libraries remain in `design_system/three-system`, because that
catalog has separate canvas, fallback, performance, and GPU constraints.

## Current Repo Snapshot

Already in the mirrored `@wa-aas/ui-kit` package:

- Radix primitives
- `class-variance-authority`, `clsx`, `tailwind-merge`
- `cmdk`
- `motion`
- `embla-carousel-react`
- `react-day-picker`
- `react-dnd`
- `react-hook-form`
- `recharts`
- `lucide-react`
- `sonner`
- `vaul`
- `zod`

Found but not promoted to mirrored `@wa-aas/ui-kit`:

- `@tanstack/react-virtual`: installed in Chat only.
- `@rive-app/canvas`: present in legacy `apps/app-shell-app/platform/ui`, not in
  the mirrored package.
- `@react-three/drei`: installed only in sandbox/game/editor surfaces and already
  belongs to the separate `three-system` path.

Not currently installed in the scanned package manifests:

- `@tanstack/react-table`
- `react-aria-components`
- `@base-ui-components/react`
- `@floating-ui/react`
- `@ariakit/react`
- `@ark-ui/react`
- `@dnd-kit/core`, `@dnd-kit/sortable`
- `react-virtuoso`
- `@visx/*`
- `lottie-react`
- `@rive-app/react-canvas`
- `@storybook/react`
- `@chromatic-com/storybook`
- `@iconify/react`
- `@svgr/core`
- `@tiptap/react`, `@tiptap/starter-kit`

## Candidate Library Findings

| Area | Candidate | Why It Fits | Status |
| --- | --- | --- | --- |
| Complex accessible controls | React Aria Components | Style-free accessible components for custom design systems. Useful for date fields, combo boxes, and collection controls where Radix coverage is thin. | Approved candidate |
| Headless primitive comparison | Base UI, Ariakit, Ark UI | Good references for accessible primitive behavior, but overlap with Radix is high. | Reference only |
| Data grids | TanStack Table | Headless table engine for sorting, filtering, grouping, pagination, row selection, and controlled state. | Approved candidate |
| Virtualized lists | TanStack Virtual | Headless virtualization with full control over markup/styles. Promote from Chat-local use into a shared adapter only after proof. | Approved candidate |
| Message/list virtualization | React Virtuoso | Strong candidate for variable-height lists and chat-like feeds. Compare only if TanStack Virtual is too manual. | Reference only |
| Custom overlays | Floating UI | Low-level positioning for anchored overlays, inspectors, and canvas/editor popovers beyond standard Radix popovers. | Approved candidate |
| Drag/drop | Dnd Kit | Candidate replacement or supplement for feature-tier drag/drop where React DnD is too heavy. | Approved candidate |
| Charts | Visx | Lower-level chart building blocks when Recharts is too opinionated. | Approved candidate |
| Component docs | Storybook | Isolated component development, documentation, and state coverage. | Approved candidate |
| Visual tests | Chromatic | Storybook visual regression after story coverage exists. | Reference only |
| Icon intake | Iconify | Good browsing/staging source, but Lucide remains runtime default. Promote only materialized icons with license metadata. | Reference only |
| SVG pipeline | SVGR | Build-time conversion for approved SVG assets into React components. | Approved candidate |
| Animation media | Lottie React, Rive React | Useful for richer states, but must stay lazy with static/reduced-motion fallbacks. | Approved candidate |
| Rich text | Tiptap | Useful future editor stack, but needs product/schema decision first. | Reference only |

Sources checked:

- React Aria Components: https://react-aria.adobe.com/
- Base UI: https://base-ui.com/
- Ariakit: https://ariakit.com/
- Ark UI: https://ark-ui.com/
- TanStack Table: https://tanstack.com/table/latest/docs/introduction
- TanStack Virtual: https://tanstack.com/virtual/latest/docs/introduction
- Floating UI: https://floating-ui.com/docs/getting-started
- React Virtuoso: https://virtuoso.dev/
- Storybook: https://storybook.js.org/docs
- Chromatic: https://www.chromatic.com/storybook
- Iconify React: https://iconify.design/docs/icon-components/react/
- SVGR: https://react-svgr.com/

## Upgrade Plan

### Phase 0: Keep Intake Gates Real

Status: ready.

- Keep new libraries in `library-catalog.json` until an adapter is designed.
- Keep new assets in `asset-catalog.json` until source, license, fallback, and
  optimization metadata exist.
- Continue running:

```sh
bun run design-system:intake
bun run quality:design-system-intake
node design_system/scripts/check-app-component-boundaries.mjs --strict-local --verbose
bun run --cwd design_system/base/mirrored-components --no-install check-types
```

Acceptance:

- No uncataloged shared UI library additions.
- No shared asset without catalog metadata.
- Apps consume shared UI through `@wa-aas/ui-kit`.

### Phase 1: Data-Dense App Surfaces

Target package surface:

- `@wa-aas/ui-kit/data`

Promote first:

- `@tanstack/react-table`
- `@tanstack/react-virtual`

Build:

- `DataTable`
- `VirtualList`
- `VirtualTable`
- loading, empty, error, selected, grouped, filtered, and paginated states
- column density and responsive collapse tokens

Pilot surfaces:

- CRM tables
- Project management task/backlog tables
- Chat long-list surfaces already using `@tanstack/react-virtual`

Acceptance:

- 1000+ row smoke with stable scroll performance.
- Keyboard and screen-reader behavior documented.
- No Recharts or TanStack code pulled into primitive button/form imports.
- App imports come from `@wa-aas/ui-kit/data`.

### Phase 2: Advanced Accessibility Gaps

Target package surface:

- `@wa-aas/ui-kit/primitives`

Evaluate first:

- React Aria Components for date fields, combo boxes, list boxes, collections,
  and advanced form controls.
- Base UI, Ariakit, and Ark UI as references only unless they solve a gap better
  than Radix plus React Aria.

Build:

- `DateField`
- `ComboBox`
- `CollectionPicker`
- `FilterCombobox`
- `MultiSelect`

Acceptance:

- APG-style keyboard behavior proof.
- Tokenized styling only.
- Bundle comparison against existing Radix patterns.
- No mixed primitive implementation inside a single component family without a
  documented adapter decision.

### Phase 3: Overlay And Builder Interaction Layer

Target package surfaces:

- `@wa-aas/ui-kit/overlays`
- `@wa-aas/ui-kit/interaction`

Promote only if needed:

- Floating UI for custom anchored overlays.
- Dnd Kit for sortable lists, boards, and builder canvas interactions.

Build:

- `AnchoredPopover`
- `InspectorPopover`
- `TeachingBubble`
- `SortableList`
- `SortableBoard`

Acceptance:

- Collision behavior proof in desktop and mobile viewports.
- Keyboard dismissal and focus return.
- Drag/drop keyboard fallback or explicit non-keyboard scope.
- Feature-tier import only for heavy builder interactions.

### Phase 4: Asset And Icon Pipeline

Target package surface:

- `@wa-aas/design-system-assets`

Use:

- SVGR for build-time conversion of approved SVGs.
- Iconify as a reference/browsing source only, not a runtime default.

Build:

- `icons/` source folder under `design_system/assets`
- generated React icon components
- catalog entries for each promoted asset
- CSS asset variable bindings for reusable slots

Acceptance:

- License/source metadata for every icon or illustration.
- Generated components are tree-shaken.
- No remote icon API dependency in runtime app bundles.
- App components consume assets through helper, token, or UI-kit component.

### Phase 5: Rich Media And Motion Assets

Target package surface:

- `@wa-aas/ui-kit/media`

Promote only with real use cases:

- `lottie-react`
- `@rive-app/react-canvas`

Build:

- `LottieAsset`
- `RiveAsset`
- static poster fallback
- reduced-motion fallback
- asset payload budget check

Acceptance:

- Each animation has a catalog entry.
- Reduced-motion path renders without animation runtime.
- Heavy runtime loads only when the media component is rendered.

### Phase 6: Documentation And Visual Review

Target package surface:

- `design_system/docs` or `design_system/storybook`

Promote:

- Storybook first.
- Chromatic only after local story coverage exists.

Build:

- Primitive stories
- Data component stories
- theme/density/viewport matrix
- asset gallery stories

Acceptance:

- Storybook builds in CI.
- Critical components have default, loading, disabled, error, focus, dark-mode,
  and mobile stories.
- Visual regression is introduced only after baseline approval flow is defined.

## Recommended First Work Packet

1. Create `@wa-aas/ui-kit/data` with TanStack Table and TanStack Virtual behind
   lazy/explicit imports.
2. Build a tokenized `DataTable` and `VirtualList`.
3. Pilot it in one CRM table and one Projects table.
4. Add stories or static fixtures for loading/empty/error/selected states.
5. Run `design-system:intake`, UI-kit type-check, and strict component boundary
   guard.

This gives the most product leverage without disturbing existing primitive UI.
