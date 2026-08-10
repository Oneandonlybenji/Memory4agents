# Design System Contribution Guide

## Tokens

- Add raw Figma exports only under `tokens/generated/`.
- Promote production-ready values into primitive, semantic, or component tokens before product use.
- Prefer semantic names that describe role and behavior, not visual appearance.
- Add a replacement before deprecating a token.
- Keep light and dark theme role names symmetric unless a role is explicitly theme-specific.

## Components

- Shared React components belong in `@wa-aas/ui`.
- App-specific shell/onboarding/showcase components should not be exported from `@wa-aas/ui`.
- Components must use semantic/component tokens instead of raw hex, RGB, or generated token names unless they are token-display documentation.
- Icon-only controls need an accessible name.
- Interactive controls should meet a 24 by 24 CSS px target or document a WCAG target-size exception.

## Checks Before Merging

Run the design-system and UI package checks:

```sh
bun --no-install --cwd design_system/base run check:structure
bun --no-install --cwd design_system/base run check-types
bun --no-install --cwd libraries/platform/ui run check-types
bun --no-install --cwd libraries/platform/ui run test
```

Add or update docs when changing token ownership, component exports, theme ownership, or consumer import paths.
