# Component index — `apps/game-app`

_Original snapshot: 9 source files across 1 bucket(s); 9 catalogued entries._

[← master index](../INDEX.md)

> **Disposition (2026-07-24): retained historical catalogue.** A current ignored-file-aware scan (`rg --files apps/game-app -g '*.tsx' -g '*.astro'`) finds 12 source files. This snapshot contains 9 unique explicit paths, all of which still exist. The descriptions remain useful historical context, but this file is not a current completeness claim or an actionable component backlog. Its recorded generator and assembler are absent; the current app-owned component-directory inventory is [`design_system/checklists/app-components/game-app-components.md`](../../../../../design_system/checklists/app-components/game-app-components.md).

---

<!-- bucket 0048 -->

#### apps/game-app/src/app

### App
- **Path:** `apps/game-app/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Top-level Game Studio page component: preset picker, ticks slider, scene JSON editor, live-scene import, drive/record capture, and trajectory playback with scrubbing, wired to a scrollspy sidebar.
- **Props:** `none` (default export, no props)
- **Variants/State:** many local `useState`s (presetId, ticks, result, liveSession, liveEngine, sceneJson, error, isRunning, isCapturing, frame, isPlaying, activeSectionId); RAF playback loop; IntersectionObserver scrollspy; polls live session every 500ms.
- **Uses:** `Sidebar`, `GameHeader`, `GameCanvas`, presets/api helpers, `useHeldDirectionKeys` from `@wa-aas/game-contracts`.

### ClientRoot
- **Path:** `apps/game-app/src/app/ClientRoot.tsx`
- **Kind:** react
- **Purpose:** Client bootstrap wrapper that registers the "game" subapp with the app-shell (`bootstrapSubApp`) then renders `App` inside `StrictMode`.
- **Props:** `none`
- **Variants/State:** one-shot bootstrap guarded by a ref to avoid double-init.
- **Uses:** `bootstrapSubApp` from `@wa-aas/app-shell/bootstrap/subApp`, local `App`.

### SubAppPage
- **Path:** `apps/game-app/src/app/[[...path]]/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js catch-all route entry that renders `ClientRoot`; exports `dynamic = "force-dynamic"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ClientRoot`.

### EngineGameView
- **Path:** `apps/game-app/src/app/game/EngineGameView.tsx`
- **Kind:** react
- **Purpose:** Canvas-mounted demo of `@wa-aas/game-client-engine`: creates a live server-authoritative session and steps it on an interval, falling back to a local synthetic physics loop if the backend is unreachable.
- **Props:** `none` (exported as named `EngineGameView`)
- **Variants/State:** internal timer/session lifecycle via refs and `useEffect`; disposal flag to avoid stale updates.
- **Uses:** `createGameClient` from `@wa-aas/game-client-engine`, `fetchBackendData` from `@wa-aas/static-server/backend-query`.

### GameCanvas
- **Path:** `apps/game-app/src/app/game/GameCanvas.tsx`
- **Kind:** react
- **Purpose:** Renders one frame of a physics trajectory to a 2D canvas, computing a stable world-to-screen transform and drawing static/dynamic/player bodies with theme-derived colors.
- **Props:** `{ trajectory: readonly WorldState[]; frame: number; playerBodyId?: string }`
- **Variants/State:** memoized transform recomputed per trajectory; redraws on frame/transform/playerBodyId change.
- **Uses:** `@wa-aas/game-contracts` types (`BodyState`, `WorldState`).

### GameHeader
- **Path:** `apps/game-app/src/app/game_components/GameHeader.tsx`
- **Kind:** react
- **Purpose:** Static page banner (title + description) for the Game Studio app.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### GameRouteLoadingState (+ related loading helpers)
- **Path:** `apps/game-app/src/app/game_components/GameRouteLoadingState.tsx`
- **Kind:** react
- **Purpose:** Route/workspace loading UI for Game Studio: builds keyword-matched loading configs (preset dashboard, simulation controls, engine session, scene editor, drive mode) and renders them via shared workspace loading panels/screens. Exports `gameLoadingTheme`, `gameWorkspaceLoadingConfig`, `getGameLoadingConfig`, `GameRouteLoadingState`, `GameWorkspaceLoadingScreen`, `GameWorkspaceLoadingPanel`.
- **Props:** `GameRouteLoadingState({ title?: string; compact?: boolean; className?: string })`; the other two exported components take no props.
- **Variants/State:** keyword-driven profile matching (preset/simulation/engine/scene/player), compact vs full display.
- **Uses:** `WorkspaceRouteLoadingPanel`, `WorkspaceRouteLoadingScreen`, `WorkspaceRouteLoadingState`, `createWorkspaceRouteLoadingConfig` from `@wa-aas/app-shell`.

### Sidebar
- **Path:** `apps/game-app/src/app/game_components/Sidebar.tsx`
- **Kind:** react
- **Purpose:** Left navigation for Game Studio matching CRM/chat workspace sidebar styling; collapsible (persisted to localStorage, auto-collapses on mobile media query) with in-page section links (no router).
- **Props:** `{ activeSectionId: GameSectionId; onSelectSection: (id: GameSectionId, targetId: string) => void }`
- **Variants/State:** `collapsed` boolean (persisted + mobile-media-query synced); per-item active/idle styling.
- **Uses:** `LaunchpadBrand` from `@wa-aas/ui-kit/primitives`, `PanelLeft`/`PanelLeftClose` from lucide-react, `gameNavItems` from local `./navigation`.

### RootLayout
- **Path:** `apps/game-app/src/app/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root HTML layout for the game app; injects theme-bootstrap script and a runtime bootstrap script setting backend API base path/app base path globals, sets page metadata title "Game".
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `WorkspaceThemeBootstrapScript` from `@wa-aas/app-shell/components/workspace-theme-bootstrap`, `next/script`.
