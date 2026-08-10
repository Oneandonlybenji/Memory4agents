<!-- bucket 0125 -->

#### tool/game/Game - Map_ Inventory_ Guild/src

### separator.tsx / sheet.tsx / sidebar.tsx / skeleton.tsx / slider.tsx / sonner.tsx / switch.tsx / table.tsx / tabs.tsx / textarea.tsx / toggle-group.tsx / toggle.tsx / tooltip.tsx (ui re-export stubs)
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/{separator,sheet,sidebar,skeleton,slider,sonner,switch,table,tabs,textarea,toggle-group,toggle,tooltip}.tsx`
- **Kind:** react
- **Purpose:** Each file is a one-line barrel: `export * from "@wa-aas/ui-kit/primitives";` — re-exports the shared design-system primitive under the shadcn-style local filename so app code can import from `./components/ui/<name>`.
- **Props:** n/a (re-export only)
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### App (main.tsx entry)
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/main.tsx`
- **Kind:** react
- **Purpose:** Vite/React entry point; mounts `<App />` into `#root` and imports the game's compiled stylesheet.
- **Props:** none
- **Variants/State:** —
- **Uses:** `./App.tsx`, roadmap-scoped `style/index.css`

#### tool/game/Game - Vehicle/src/app (ui re-export stubs)

### accordion.tsx / alert-dialog.tsx / alert.tsx / aspect-ratio.tsx / avatar.tsx / badge.tsx / breadcrumb.tsx / button.tsx / calendar.tsx / card.tsx / carousel.tsx / chart.tsx / checkbox.tsx / collapsible.tsx / command.tsx / context-menu.tsx / dialog.tsx
- **Path:** `tool/game/Game - Vehicle/src/app/components/ui/{accordion,alert-dialog,alert,aspect-ratio,avatar,badge,breadcrumb,button,calendar,card,carousel,chart,checkbox,collapsible,command,context-menu,dialog}.tsx`
- **Kind:** react
- **Purpose:** One-line barrels: `export * from "@wa-aas/ui-kit/primitives";` — same shadcn-local-name-to-shared-primitive re-export pattern as the Guild tool above.
- **Props:** n/a (re-export only)
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### App
- **Path:** `tool/game/Game - Vehicle/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Top-level screen router/state owner for the vehicle-selection racing game prototype. Holds the vehicle/achievement data, screen-switch state (customization, course selection, racing), and renders the vehicle-select grid with a 3D preview, vehicle card grid, and achievements panel, plus Back/Customize/Start-Race actions.
- **Props:** none (default export, root screen)
- **Variants/State:** local state: `selectedVehicleId`, `showCustomization`, `showCourseSelection`, `showRacingGame`, `selectedCourseId`, `credits`; conditionally renders `RacingGame`, `CourseSelectionScreen`, or `CustomizationScreen` based on state.
- **Uses:** `VehicleCard`, `Vehicle3DPreview`, `AchievementsPanel`, `CustomizationScreen`, `CourseSelectionScreen`, `RacingGame`, `Button` (ui-kit primitives), `motion/react`, `lucide-react`

### AchievementBadge
- **Path:** `tool/game/Game - Vehicle/src/app/components/AchievementBadge.tsx`
- **Kind:** react
- **Purpose:** Renders a single achievement card with icon, name, unlocked badge, description, and (if locked) an animated progress bar.
- **Props:** `{ achievement: Achievement }` where `Achievement = { id: string; name: string; description: string; icon: "trophy"|"target"|"flag"|"star"|"zap"|"award"; isUnlocked: boolean; progress?: number; maxProgress?: number } ` (interface also exported from this file)
- **Variants/State:** unlocked vs locked visual treatment (glow/gradient vs muted); progress bar only shown when locked and progress/maxProgress defined.
- **Uses:** `Badge` (ui-kit primitives), `motion/react`, `lucide-react` icon map

### AchievementsPanel
- **Path:** `tool/game/Game - Vehicle/src/app/components/AchievementsPanel.tsx`
- **Kind:** react
- **Purpose:** Sidebar panel listing all achievements with an overall completion percentage/progress bar header, rendering an `AchievementBadge` per item in a scrollable list.
- **Props:** `{ achievements: Achievement[] }`
- **Variants/State:** computes unlocked/total counts and overall % locally (no internal state, pure derived render); staggered entrance animation per item.
- **Uses:** `AchievementBadge`, `motion/react`, `lucide-react` (Trophy)

### CourseSelectionScreen
- **Path:** `tool/game/Game - Vehicle/src/app/components/CourseSelectionScreen.tsx`
- **Kind:** react
- **Purpose:** Full-screen course picker shown after choosing a vehicle; lists race courses (difficulty, length, laps, rewards, lock state) and lets the player start a race on an unlocked course. Also defines a `CourseCard` sub-component.
- **Props:** `CourseSelectionScreenProps` (vehicle context + `onBack`/`onStartRace`-style callbacks — see local `Course`/`Vehicle` interfaces in file for full field list)
- **Variants/State:** internal selection/hover state for course cards; locked vs unlocked course rendering; weather/track-type badges.
- **Uses:** `ImageWithFallback`, `Button`, `Badge` (ui-kit primitives), `motion/react` (incl. `AnimatePresence`), `lucide-react`

### CustomizationScreen
- **Path:** `tool/game/Game - Vehicle/src/app/components/CustomizationScreen.tsx`
- **Kind:** react
- **Purpose:** Vehicle customization/garage screen — tabbed UI (paint/decals/wheels/spoiler + performance upgrades) letting the player spend credits on cosmetic and stat upgrades. Also defines `StatBar`, `ColorOption`, `CosmeticOption`, and `UpgradeCard` sub-components.
- **Props:** `{ vehicle: Vehicle; onBack: () => void; credits: number }` (`CustomizationScreenProps`)
- **Variants/State:** tab state via `Tabs`/`TabsContent`/`TabsList`/`TabsTrigger`; per-option locked/unlocked/owned state.
- **Uses:** `ImageWithFallback`, `Button`, `Badge`, `Tabs*` (ui-kit primitives), `motion/react`, `lucide-react`

### RacingGame
- **Path:** `tool/game/Game - Vehicle/src/app/components/RacingGame.tsx`
- **Kind:** react
- **Purpose:** The actual pseudo-3D racing gameplay screen (canvas/road-segment based driving sim) with lap tracking, HUD (speed/time/position), and exit-to-menu control.
- **Props:** `{ courseName: string; courseId: string; vehicleName: string; totalLaps: number; onExit: () => void }` (`RacingGameProps`)
- **Variants/State:** heavy local state/refs for game loop (car position/speed, road segments, timers) via `useState`/`useEffect`/`useRef`/`useCallback`; race-complete/results overlay.
- **Uses:** `Button`, `Badge` (ui-kit primitives), `motion/react` (incl. `AnimatePresence`), `lucide-react`

### Vehicle3DPreview
- **Path:** `tool/game/Game - Vehicle/src/app/components/Vehicle3DPreview.tsx`
- **Kind:** react
- **Purpose:** Drag-to-rotate (mouse/touch) pseudo-3D showcase of the selected vehicle image with an auto-rotate button and a locked-state overlay.
- **Props:** `{ name: string; type: string; imageUrl: string; isLocked?: boolean; unlockRequirement?: string }`
- **Variants/State:** `rotationY`, `isDragging` local state; drag handlers for mouse and touch; locked overlay variant.
- **Uses:** `ImageWithFallback`, `Button` (ui-kit primitives), `motion/react`, `lucide-react`

### VehicleCard
- **Path:** `tool/game/Game - Vehicle/src/app/components/VehicleCard.tsx`
- **Kind:** react
- **Purpose:** Selectable grid card for a vehicle showing image, type badge, and animated speed/acceleration/handling stat bars (via local `StatBar` sub-component); shows a lock overlay when locked and a "SELECTED" pill when active.
- **Props:** `{ name: string; type: string; imageUrl: string; stats: { speed: number; acceleration: number; handling: number }; isLocked?: boolean; unlockRequirement?: string; isSelected: boolean; onClick: () => void }`
- **Variants/State:** selected / locked / default hover-tap animation variants.
- **Uses:** `ImageWithFallback`, `Badge` (ui-kit primitives), `motion/react`, `lucide-react`

### ImageWithFallback
- **Path:** `tool/game/Game - Vehicle/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** Generic `<img>` wrapper (Figma-import convention) that swaps to an inline base64 SVG "broken image" placeholder on load error.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src/alt/style/className plus passthrough rest props)
- **Variants/State:** local `didError` state toggling error-placeholder rendering.
- **Uses:** —
