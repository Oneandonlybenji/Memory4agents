# Style Ownership

## Base Package

`design_system/base` owns:

- Primitive token files in `tokens/`.
- Generated token staging in `tokens/generated/`.
- Semantic light and dark role definitions in `themes/`.
- Utility classes in `utilities/`.
- The canonical base CSS import order in `style/index.css`.

`design_system/base` does not own React components. Components are owned by `@wa-aas/ui`.

## UI Package

`libraries/platform/ui` owns the shared React component package contract:

- `src` links to `apps/app-shell-app/shell_components`.
- `tokens.css` links to the app-shell token entrypoint.
- `package-contract.test.ts` verifies exported files and importability.

App-specific, onboarding, and documentation showcase files are not part of the shared UI package unless they are explicitly exported.

## App Shell Theme Layers

App style entrypoints should follow this order:

1. Fonts.
2. Tailwind source configuration.
3. Shared UI tokens.
4. App-shell palette, brand, loader, and baseline layers.
5. Base typography.
6. Shared semantic theme.
7. App-local tokens.
8. App-local theme.
9. Legacy bridge files only when required for migration.

App-specific theme overrides live under `libraries/platform/app-shell/src/style/<app>` and are tracked in `THEME_OWNERSHIP.json`.

## Generated Token Boundary

Generated token names are staging artifacts. They should not be used in production components or app surfaces. Promote a generated value into a primitive or semantic token first.
