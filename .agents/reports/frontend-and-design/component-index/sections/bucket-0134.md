<!-- bucket 0134 -->

#### tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app

### App
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Root application for a Blender-style 3D object editor prototype; owns scene objects, selection, workspace switching, and wires the toolbar/menu/viewport/plugin/hotkey subsystems together.
- **Props:** `none` (top-level app component)
- **Variants/State:** Manages scene objects, selected object id, transform mode, viewpoint/projection/shading, active workspace, plugin list, hotkey bindings via useState/useCallback.
- **Uses:** Viewport3D, Toolbar, StatusBar, MenuBar, ViewportHeader, ViewportGizmo, PluginManager, HotkeyManager, WorkspaceBar, per-workspace components (ModelingWorkspace, SculptingWorkspace, etc.), ErrorBoundary, sonner Toaster.

### ErrorBoundary
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ErrorBoundary.tsx`
- **Kind:** react
- **Purpose:** Class-based error boundary that catches render errors in its subtree and shows a fallback message with a reset button.
- **Props:** `{ children: React.ReactNode; fallbackMessage?: string }`
- **Variants/State:** Local `hasError`/`error` state; resets via handleReset.
- **Uses:** lucide-react icons (AlertTriangle, RefreshCw).

### HotkeyManager
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/HotkeyManager.tsx`
- **Kind:** hook + react
- **Purpose:** Defines the app's keyboard-shortcut system (bindings, categories, default keymap) plus a `useHotkeys` hook, a `HotkeyIndicator` UI, and a keymap editor component for customizing bindings.
- **Props:** Exports `HotkeyBinding`/`ActionMap` types; component props vary per exported UI piece (indicator, editor).
- **Variants/State:** Tracks enabled/custom bindings; DEFAULT_KEYMAP constant.
- **Uses:** React hooks only (useEffect/useCallback/useRef/useState).

### MenuBar
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/MenuBar.tsx`
- **Kind:** react
- **Purpose:** Top application menu bar (File/Edit/Add/Select/etc.) driving scene actions like add primitive, delete/duplicate, undo/redo, toggle grid/wireframe, transform reset/apply.
- **Props:** `{ onAddPrimitive, onDeleteSelected, onDuplicateSelected, onSelectAll, onDeselectAll, onUndo, onRedo, onToggleGrid, onToggleWireframe, onResetTransform, onApplyTransform, ... }` (large callback-driven prop set)
- **Variants/State:** Local open/hover menu state via useState/useRef; builds nested MenuItemDef/SeparatorDef trees.
- **Uses:** SceneObject type from Viewport3D, Plugin type from PluginManager.

### PluginManager
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/PluginManager.tsx`
- **Kind:** react
- **Purpose:** Plugin/add-on browser and manager UI (search, categories, enable/disable, details) modeled on Blender's add-ons preferences, plus exports the default plugin list.
- **Props:** Takes plugin list/handlers (component-specific; also exports `Plugin` type and `DEFAULT_PLUGINS`).
- **Variants/State:** Local search/filter/expanded-category state via useState.
- **Uses:** lucide-react icon set, HotkeyBinding type and KeymapEditor from HotkeyManager.

### StatusBar
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/StatusBar.tsx`
- **Kind:** react
- **Purpose:** Bottom status bar showing active workspace, selection name, object count, generation-in-progress indicator, and mock GPU/VRAM/version info.
- **Props:** `{ objectCount: number; selectedName: string | null; isGenerating: boolean; enabledPlugins?: number; activeWorkspace?: string }`
- **Variants/State:** — (pure display component)
- **Uses:** lucide-react icons (Cpu, HardDrive, Zap, Puzzle).

### Toolbar
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/Toolbar.tsx`
- **Kind:** react
- **Purpose:** Left-side vertical toolbar exposing transform mode (translate/rotate/scale), grid/wireframe toggles, primitive-add buttons, and undo/redo; includes a local `ToolButton` helper.
- **Props:** `{ transformMode; onTransformModeChange; showGrid; onToggleGrid; showWireframe; onToggleWireframe; onAddPrimitive; onUndo; onRedo }`
- **Variants/State:** Buttons show `active`/pressed styling via aria-pressed.
- **Uses:** lucide-react icons (Move, RotateCw, Maximize2, Box, Circle, etc.).

### Viewport3D
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/Viewport3D.tsx`
- **Kind:** react
- **Purpose:** Renders the actual Three.js 3D scene/canvas — camera per viewpoint, orbit/transform controls, object selection and drag-transform of scene objects.
- **Props:** `{ objects: SceneObject[]; selectedId: string | null; onSelect; transformMode; onObjectTransform; viewpoint; projection; shadingMode; overlays }`
- **Variants/State:** Manages Three.js scene/camera/controls refs via useRef/useEffect.
- **Uses:** three, OrbitControls, TransformControls; Viewpoint/Projection/ShadingMode/OverlaySettings types from ViewportHeader.

### ViewportGizmo
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ViewportGizmo.tsx`
- **Kind:** react
- **Purpose:** Simplified SVG navigation-cube gizmo (top-right of viewport) that highlights the active viewpoint face and lets the user click to switch views or toggle projection.
- **Props:** `{ viewpoint: Viewpoint; projection: Projection; onViewpoint: (v: Viewpoint) => void; onToggleProjection: () => void }`
- **Variants/State:** Derives `isOrtho` from projection; renders per-face SVG polygons with active/inactive colors.
- **Uses:** Viewpoint/Projection types from ViewportHeader.

### ViewportHeader
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ViewportHeader.tsx`
- **Kind:** react
- **Purpose:** Viewport overlay header bar with dropdowns for shading mode, overlays, gizmos, pivot point, snapping, and transform orientation; also declares the shared Viewpoint/Projection/OverlaySettings/GizmoSettings types used across the app.
- **Props:** Large controlled-dropdown prop set (mode values + change handlers per dropdown; component-specific).
- **Variants/State:** Local open-dropdown state via useState/useRef/useEffect (click-outside handling).
- **Uses:** lucide-react icons (Eye, Grid3x3, Move, Magnet, etc.).

### WorkspaceBar
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/WorkspaceBar.tsx`
- **Kind:** react
- **Purpose:** Horizontal tab bar for switching between editor workspaces (Layout/Modeling/Sculpting/UV Editing/Shading/Animation/Rendering/Assets/Scripting); also defines the `WORKSPACES` catalog and `WorkspaceId`/`WorkspaceDef` types.
- **Props:** Active workspace id + change handler (component-specific).
- **Variants/State:** —
- **Uses:** lucide-react icons (LayoutGrid, Box, Paintbrush, etc.).

### ImageWithFallback
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps to a built-in placeholder SVG on load error, used for Figma-sourced images.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src, alt, style, className, ...rest)
- **Variants/State:** Local `didError` state toggled by `onError`.
- **Uses:** — (inline base64 SVG placeholder).

#### tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui (shadcn-style primitive barrels)

All 26 files below are one-line re-export barrels (`export * from "@wa-aas/ui-kit/primitives";`) providing shadcn-conventional named entry points for the shared ui-kit primitives; no local logic.

- **accordion** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/accordion.tsx` — re-exports ui-kit accordion primitives _(mirror/variant copy)_
- **alert-dialog** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/alert-dialog.tsx` — re-exports ui-kit alert-dialog primitives _(mirror/variant copy)_
- **alert** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/alert.tsx` — re-exports ui-kit alert primitives _(mirror/variant copy)_
- **aspect-ratio** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/aspect-ratio.tsx` — re-exports ui-kit aspect-ratio primitive _(mirror/variant copy)_
- **avatar** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/avatar.tsx` — re-exports ui-kit avatar primitives _(mirror/variant copy)_
- **badge** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/badge.tsx` — re-exports ui-kit badge primitive _(mirror/variant copy)_
- **breadcrumb** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/breadcrumb.tsx` — re-exports ui-kit breadcrumb primitives _(mirror/variant copy)_
- **button** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/button.tsx` — re-exports ui-kit button primitive _(mirror/variant copy)_
- **calendar** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/calendar.tsx` — re-exports ui-kit calendar primitive _(mirror/variant copy)_
- **card** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/card.tsx` — re-exports ui-kit card primitives _(mirror/variant copy)_
- **carousel** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/carousel.tsx` — re-exports ui-kit carousel primitives _(mirror/variant copy)_
- **chart** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/chart.tsx` — re-exports ui-kit chart primitives _(mirror/variant copy)_
- **checkbox** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/checkbox.tsx` — re-exports ui-kit checkbox primitive _(mirror/variant copy)_
- **collapsible** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/collapsible.tsx` — re-exports ui-kit collapsible primitives _(mirror/variant copy)_
- **command** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/command.tsx` — re-exports ui-kit command-palette primitives _(mirror/variant copy)_
- **context-menu** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/context-menu.tsx` — re-exports ui-kit context-menu primitives _(mirror/variant copy)_
- **dialog** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/dialog.tsx` — re-exports ui-kit dialog primitives _(mirror/variant copy)_
- **drawer** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/drawer.tsx` — re-exports ui-kit drawer primitives _(mirror/variant copy)_
- **dropdown-menu** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/dropdown-menu.tsx` — re-exports ui-kit dropdown-menu primitives _(mirror/variant copy)_
- **form** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/form.tsx` — re-exports ui-kit form primitives _(mirror/variant copy)_
- **hover-card** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/hover-card.tsx` — re-exports ui-kit hover-card primitives _(mirror/variant copy)_
- **input-otp** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/input-otp.tsx` — re-exports ui-kit OTP-input primitives _(mirror/variant copy)_
- **input** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/input.tsx` — re-exports ui-kit input primitive _(mirror/variant copy)_
- **label** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/label.tsx` — re-exports ui-kit label primitive _(mirror/variant copy)_
- **menubar** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/menubar.tsx` — re-exports ui-kit menubar primitives _(mirror/variant copy)_
- **navigation-menu** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/navigation-menu.tsx` — re-exports ui-kit navigation-menu primitives _(mirror/variant copy)_
- **pagination** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/pagination.tsx` — re-exports ui-kit pagination primitives _(mirror/variant copy)_
- **popover** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/popover.tsx` — re-exports ui-kit popover primitives _(mirror/variant copy)_
