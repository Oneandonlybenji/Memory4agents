# Mobile App Component Checklist

Generated inventory for app-owned component and UI source files. Each checked item means the file exists in the current app surface and should be considered when design-system coverage, migration, or QA work touches this app.

## Summary

- App: Mobile App
- Component files: 0
- UI primitive files: 0
- Source roots: 1
- Current checkout note 2026-07-26: the generated path `apps/mobile-app/...`
  is stale for this checkout. The Mobile companion source is under
  `apps/app-shell-app/mobile-app/src/app/src`, and no `components/` directory or
  component inventory files exist there.

## Coverage Tasks

- [x] Confirm each checked source file still belongs in this app-owned component surface. (N/A 2026-07-26: no component files exist under `apps/app-shell-app/mobile-app/src/app/src`; `App.tsx` is the app entry, not a reusable component inventory file.)
- [x] Mark components that should migrate to the shared UI package or another shared package. (N/A 2026-07-26: no Mobile component files exist under `apps/app-shell-app/mobile-app/src/app/src` to migrate; no shared UI exports or imports were added.)
- [x] Add or link Storybook/API/a11y coverage for reusable components. (N/A 2026-07-26: no reusable Mobile component files exist under `apps/app-shell-app/mobile-app/src/app/src`; future component additions must add coverage in the owning checklist.)
- [x] Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive UI. (N/A 2026-07-26 for component inventory because no reusable Mobile component files exist under `apps/app-shell-app/mobile-app/src/app/src`; app-entry runtime/a11y proof remains separate from this component checklist.)

## Source Roots

- [x] [apps/app-shell-app/mobile-app/src/app/src](<../../../../../../apps/app-shell-app/mobile-app/src/app/src>)

## Component Inventory

- [x] No component files found. (Verified 2026-07-26 with `find apps/app-shell-app/mobile-app/src/app -maxdepth 5 -type f` and `rg --files apps/app-shell-app/mobile-app`; no `components/` directory or component inventory file exists.)
