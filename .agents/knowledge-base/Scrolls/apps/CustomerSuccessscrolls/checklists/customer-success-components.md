# Customer Success Component Checklist

> **SUPERSEDED / STALE (updated 2026-06-25):** This is an out-of-date hand-copy that
> predates the app-shell restructure: it lists only 8 components under the dead
> `apps/customer-success/` path. The **authoritative, auto-generated inventory** now
> lives at
> [`design_system/checklists/app-components/customer-success-components.md`](<../../../../design_system/checklists/app-components/customer-success-components.md>)
> (34 components under `apps/customer-success-app/src/app/customer_succes_components`).
> Regenerate it with `node design_system/scripts/generate-app-component-checklists.mjs`.
> The snapshot below is kept only as a historical record — do not rely on it.

Generated inventory for app-owned component and UI source files. Each checked item means the file exists in the current app surface and should be considered when design-system coverage, migration, or QA work touches this app.

## Summary

- App: Customer Success
- Component files: 8
- UI primitive files: 0
- Source roots: 1

## Coverage Tasks

- [ ] Confirm each checked source file still belongs in this app-owned component surface.
- [ ] Mark components that should migrate to `@wa-aas/ui` or another shared package.
- [ ] Add or link Storybook/API/a11y coverage for reusable components.
- [ ] Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive UI.

## Source Roots

- [x] [apps/customer-success/src/app/customer_succes_components](<../../../../apps/customer-success/src/app/customer_succes_components>)

## Component Inventory

### apps/customer-success/src/app/customer_succes_components

- [x] [App.tsx](<../../../../apps/customer-success/src/app/customer_succes_components/App.tsx>)
- [x] [Layout.tsx](<../../../../apps/customer-success/src/app/customer_succes_components/Layout.tsx>)
- [x] [SuccessPageFrame.tsx](<../../../../apps/customer-success/src/app/customer_succes_components/SuccessPageFrame.tsx>)
- [x] [SuccessRouteDataState.tsx](<../../../../apps/customer-success/src/app/customer_succes_components/SuccessRouteDataState.tsx>)
- [x] [SuccessRouteLoadingState.tsx](<../../../../apps/customer-success/src/app/customer_succes_components/SuccessRouteLoadingState.tsx>)
- [x] [layout.next.tsx](<../../../../apps/customer-success/src/app/customer_succes_components/layout.next.tsx>)
- [x] [loading.tsx](<../../../../apps/customer-success/src/app/customer_succes_components/loading.tsx>)
- [x] [routes.tsx](<../../../../apps/customer-success/src/app/customer_succes_components/routes.tsx>)
