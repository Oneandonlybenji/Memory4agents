<!-- bucket 0070 -->

#### server-launcher/launch/apps/OS/src/app/components/ui

All 21 files below are one-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`) that alias the shadcn-style local `ui/` path to the shared `@wa-aas/ui-kit` primitives package. Each is listed tersely.

- **navigation-menu** `server-launcher/launch/apps/OS/src/app/components/ui/navigation-menu.tsx` — re-exports ui-kit navigation-menu primitives _(barrel re-export)_
- **pagination** `server-launcher/launch/apps/OS/src/app/components/ui/pagination.tsx` — re-exports ui-kit pagination primitives _(barrel re-export)_
- **popover** `server-launcher/launch/apps/OS/src/app/components/ui/popover.tsx` — re-exports ui-kit popover primitives _(barrel re-export)_
- **progress** `server-launcher/launch/apps/OS/src/app/components/ui/progress.tsx` — re-exports ui-kit progress primitives _(barrel re-export)_
- **radio-group** `server-launcher/launch/apps/OS/src/app/components/ui/radio-group.tsx` — re-exports ui-kit radio-group primitives _(barrel re-export)_
- **resizable** `server-launcher/launch/apps/OS/src/app/components/ui/resizable.tsx` — re-exports ui-kit resizable primitives _(barrel re-export)_
- **scroll-area** `server-launcher/launch/apps/OS/src/app/components/ui/scroll-area.tsx` — re-exports ui-kit scroll-area primitives _(barrel re-export)_
- **select** `server-launcher/launch/apps/OS/src/app/components/ui/select.tsx` — re-exports ui-kit select primitives _(barrel re-export)_
- **separator** `server-launcher/launch/apps/OS/src/app/components/ui/separator.tsx` — re-exports ui-kit separator primitives _(barrel re-export)_
- **sheet** `server-launcher/launch/apps/OS/src/app/components/ui/sheet.tsx` — re-exports ui-kit sheet primitives _(barrel re-export)_
- **sidebar** `server-launcher/launch/apps/OS/src/app/components/ui/sidebar.tsx` — re-exports ui-kit sidebar primitives _(barrel re-export)_
- **skeleton** `server-launcher/launch/apps/OS/src/app/components/ui/skeleton.tsx` — re-exports ui-kit skeleton primitives _(barrel re-export)_
- **slider** `server-launcher/launch/apps/OS/src/app/components/ui/slider.tsx` — re-exports ui-kit slider primitives _(barrel re-export)_
- **sonner** `server-launcher/launch/apps/OS/src/app/components/ui/sonner.tsx` — re-exports ui-kit sonner/toast primitives _(barrel re-export)_
- **switch** `server-launcher/launch/apps/OS/src/app/components/ui/switch.tsx` — re-exports ui-kit switch primitives _(barrel re-export)_
- **table** `server-launcher/launch/apps/OS/src/app/components/ui/table.tsx` — re-exports ui-kit table primitives _(barrel re-export)_
- **tabs** `server-launcher/launch/apps/OS/src/app/components/ui/tabs.tsx` — re-exports ui-kit tabs primitives _(barrel re-export)_
- **textarea** `server-launcher/launch/apps/OS/src/app/components/ui/textarea.tsx` — re-exports ui-kit textarea primitives _(barrel re-export)_
- **toggle-group** `server-launcher/launch/apps/OS/src/app/components/ui/toggle-group.tsx` — re-exports ui-kit toggle-group primitives _(barrel re-export)_
- **toggle** `server-launcher/launch/apps/OS/src/app/components/ui/toggle.tsx` — re-exports ui-kit toggle primitives _(barrel re-export)_
- **tooltip** `server-launcher/launch/apps/OS/src/app/components/ui/tooltip.tsx` — re-exports ui-kit tooltip primitives _(barrel re-export)_

#### server-launcher/launch/apps/OS/src (contexts, entry)

### ThemeProvider / useTheme
- **Path:** `server-launcher/launch/apps/OS/src/app/contexts/ThemeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Provides a `theme` value (`'dark' | 'light' | 'glass'`) and `setTheme` setter to descendants via React context; `useTheme()` hook reads it and throws if used outside the provider.
- **Props:** `{ children: ReactNode }` (ThemeProvider); `useTheme()` takes none
- **Variants/State:** Local `useState<Theme>` defaulting to `'dark'`; three theme variants (dark/light/glass)
- **Uses:** — (plain React context, no design-system imports)

### main (entry point)
- **Path:** `server-launcher/launch/apps/OS/src/main.tsx`
- **Kind:** util-with-jsx
- **Purpose:** App bootstrap — creates the React root and renders `<App />`, importing the OS design-system stylesheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `App` (local root component), design_system OS `style/index.css`
