# Frontend Feature Conventions

## Purpose

This repo keeps backend integrations in `services/chat-gateway` and browser-side clients in the frontend app that consumes them.

## Placement Rules

- Put backend controllers, services, and provider integrations in `services/chat-gateway`.
- Put browser-side endpoint wrappers in `apps/<app>/src/features/<feature>/api.ts`.
- Keep React Query hooks next to that feature in `hooks.ts` when a feature has enough query logic to justify it.
- Keep frontend-only shaping in `mappers.ts`.
- Keep shared browser-side clients only in `packages/libraries/platform/static-server` when at least two apps use the same transport and types.

## Feature Layout

Use this layout when a feature grows beyond a single file:

```text
features/<feature>/
  api.ts
  hooks.ts
  types.ts
  mappers.ts
```

Not every feature needs every file. Start with `api.ts` and add the others only when they carry real weight.

## What Does Not Belong In `src/app`

- New backend client wrappers
- Shared provider client code
- Feature-specific data transforms

`src/app` should stay focused on app bootstrap, routing, providers, page composition, and UI wiring.

## Shared Client Criteria

Move a client into `packages/libraries/platform/static-server` only when:

- more than one app calls the same backend surface
- the request and response shapes are materially the same
- the code is transport-oriented rather than view-model-oriented

Good examples:

- Google Calendar client
- current-user/session helpers
- generic backend query helpers

Bad examples:

- finance dashboard record shaping
- CRM-specific aggregate transforms
- UI-specific selection logic

## Loading State Taxonomy

Use one loading surface per scope and keep the naming explicit in code:

- `workspace screen`: blocks app bootstrap or authenticated shell setup. Use an app-level wrapper around `WorkspaceLoadingScreen`.
- `route/page`: blocks a routed screen inside an already selected app shell. Use a page preset or route loader wrapper.
- `panel/card`: blocks one major section inside an otherwise ready page. Use a compact `WorkspaceLoadingCard` wrapper.
- `embedded provider`: blocks a third-party widget or checkout embed inside a ready panel. Use a compact live region that does not take over the page.
- `inline action`: blocks one control, field, or button while a focused query or mutation runs. Keep layout stable and use task-specific copy instead of generic `Loading...`.

When adding a new loader, match the surface to the smallest scope that is actually blocked. Avoid falling back to raw spinners or generic text when an established wrapper already exists.

## Loader Implementation Map

Keep loader entry points small and app-specific even when they delegate to a shared primitive:

- `app shell`: `AppShellPageLoadingState`, `AppShellPanelLoadingState`, `CheckoutPanelLoadingState`, `CheckoutPanelErrorState`
- `chat`: `ChatAppLoadingState`, `ChatListPanelLoadingState`
- `CRM`: `CrmStartupLoadingState`, `CrmPageLoadingState`
- `finance`: `FinanceWorkspaceLoadingScreen`, `FinanceRouteLoadingState`
- `projects`: `ProjectsWorkspaceLoadingScreen`, `ProjectsRouteLoadingState`
- `creative`: `CreativeWorkspaceLoadingScreen`, `CreativeRouteLoadingState`

This keeps copy, heading level, density, and retry behavior consistent inside each app without re-implementing the loading chrome every time.

## Loader Acceptance Checklist

Before shipping a new loading state, confirm all of the following:

- Full-screen startup loaders use a `WorkspaceLoadingScreen` wrapper and expose a level-one heading.
- Route loaders use a route-level wrapper around `WorkspaceLoadingCard` and expose a level-two heading.
- Nested panel or card loaders use the compact card variant and drop to a level-three heading when the page already has a primary heading.
- Blocked surfaces announce themselves with `role="status"`, `aria-live`, `aria-atomic`, and `aria-busy`, or the pending control itself exposes `aria-busy` when only one action is blocked.
- Button-triggered pending states keep the control disabled and show stable visible text or an icon plus label instead of a spinner-only state.
- Animated shimmer or pulse elements opt out under reduced motion with `motion-reduce:animate-none` or the equivalent CSS rule.
- Long waits use task-specific copy such as `Connecting Google Calendar...` instead of raw `Loading...`.
- Failure-prone flows that can leave the user stuck pair the loading state with an adjacent error and retry surface.
- The layout stays stable at mobile widths and high zoom. Loading metadata grids should stack instead of overflowing.
- New work does not introduce one-off loading cards when an existing app wrapper already covers that scope.

Code review can verify the hooks above, but it does not replace an assistive-technology smoke test. For full QA, manually test one example of each loader scope with VoiceOver or NVDA and confirm the announcement timing is acceptable in the target browser.
