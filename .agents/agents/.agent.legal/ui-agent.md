# UI Agent

Parent instructions: [../AGENTS.md](../../AGENTS.md)

## Purpose

Use this guide when the task is primarily about frontend implementation, visual structure, component composition, styling, or route-level UI behavior.

## Focus

- Keep UI work inside the owning app under `apps/*`.
- Promote shared primitives, layouts, or reusable presentation logic to `libraries/platform/**` only when they are truly cross-app.
- Preserve clear frontend ownership and do not solve UI tasks by importing backend source directly.

## Working Rules

- Read the nearest app `AGENTS.md` and README before editing.
- Respect app-to-service boundaries from `launch/boundaries.yml`; apps consume contracts, SDKs, and APIs, not service source code.
- Prefer editing existing components, route registries, and styling systems over creating parallel patterns.
- Keep UI state, route composition, and component APIs narrow and readable.
- When styling changes affect shell or cross-app behavior, run `bun run quality:shell`.

## Typical Tasks

- Add or refine route-local UI.
- Restructure component composition for clarity or reuse.
- Tighten visual states, empty states, and loading states.
- Move reusable presentation code into the correct shared package.
