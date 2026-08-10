<!-- bucket 0129 -->

#### tool/roadmap/editor-workbench/2. Graphic Editing App/src/app

### App
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Root shell of a Photoshop-style graphic editing prototype; composes TopBar, Toolbar, Canvas, and a tabbed right-hand panel (Properties/Layers/AI/Assets/Brushes/Fonts/Variables), plus a keyboard-shortcuts reference modal and an error boundary.
- **Props:** `none`
- **Variants/State:** local `RightTab` state, shortcut-modal visibility, panel collapse/expand.
- **Uses:** `EditorProvider`/`useEditor`, `TopBar`, `Toolbar`, `Canvas`, `LayersPanel`, `PropertiesPanel`, `AIAssetsPanel`, `AssetsPanel`, `BrushesPanel`, `FontsPanel`, `VariablesPanel`, lucide-react icons.

### AIAssetsPanel
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/AIAssetsPanel.tsx`
- **Kind:** react
- **Purpose:** Right-panel tab for generating/browsing AI-produced image assets to insert into the canvas.
- **Props:** `none`
- **Variants/State:** internal generation-status/loading state.
- **Uses:** `useEditor` context, ui-kit primitives.

### AssetsPanel
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/AssetsPanel.tsx`
- **Kind:** react
- **Purpose:** Right-panel tab listing reusable image/graphic assets that can be dragged/inserted into the document.
- **Props:** `none`
- **Variants/State:** asset list/selection state.
- **Uses:** `useEditor` context, ui-kit primitives.

### BrushesPanel
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/BrushesPanel.tsx`
- **Kind:** react
- **Purpose:** Right-panel tab for choosing/configuring paint brush presets (size, hardness, opacity, flow).
- **Props:** `none`
- **Variants/State:** selected brush preset, size/hardness/opacity sliders.
- **Uses:** `useEditor` context, ui-kit primitives.

### Canvas
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/Canvas.tsx`
- **Kind:** react
- **Purpose:** The main HTML canvas surface where the document is drawn, panned, zoomed, and edited with the active tool.
- **Props:** `none`
- **Variants/State:** pan/zoom, active-tool-driven pointer handling, layer compositing via blend modes.
- **Uses:** `useEditor` context (document/layers/tool state), canvas 2D API.

### ColorPicker
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/ColorPicker.tsx`
- **Kind:** react + util
- **Purpose:** Color-picking UI plus exported color-space types/conversion helpers (HSB, HSLA, RGBA, CMYK, hex↔rgba).
- **Props:** `none` documented on the panel component itself; module also exports pure conversion functions.
- **Variants/State:** foreground/background swatches, HSB/RGBA/CMYK/hex input modes.
- **Uses:** `useEditor` context.

### EditorContext (EditorProvider / useEditor)
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/EditorContext.tsx`
- **Kind:** context/provider
- **Purpose:** Central editor state store — document, layers, tools, history, blend-mode resolution — exposed via `useEditor()` and supplied by `EditorProvider`.
- **Props:** `EditorProvider({ children: React.ReactNode })`
- **Variants/State:** large reducer/state covering layers, selection, tool, history stack, brush/color settings.
- **Uses:** `BLEND_MODE_MAP`/`resolveBlendMode` (canvas compositing helpers), React context API.

### FloatingMenuPanel
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/FloatingMenuPanel.tsx`
- **Kind:** react
- **Purpose:** Renders a draggable floating context/dropdown menu (actions, separators, submenus) positioned at given coordinates.
- **Props:** `{ menu: FloatingMenuDef; initialX: number; initialY: number; zIndex: number; onClose: () => void; onFocus: () => void; onItemClick: (item: MenuAction) => void }`
- **Variants/State:** drag position, focus/z-index, submenu open state.
- **Uses:** own `FloatingMenuItem`/`FloatingMenuDef` types.

### FontsPanel
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/FontsPanel.tsx`
- **Kind:** react
- **Purpose:** Right-panel tab for browsing/selecting fonts and applying typography settings to text layers.
- **Props:** `none`
- **Variants/State:** font search/filter, selected family/weight/size.
- **Uses:** `useEditor` context, ui-kit primitives.

### LayersPanel
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/LayersPanel.tsx`
- **Kind:** react
- **Purpose:** Right-panel tab listing document layers with visibility/lock toggles, reordering, and selection.
- **Props:** `none`
- **Variants/State:** layer selection, drag-reorder.
- **Uses:** `useEditor` context, ui-kit primitives.

### PropertiesPanel
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/PropertiesPanel.tsx`
- **Kind:** react
- **Purpose:** Right-panel tab showing/editing properties (position, size, opacity, blend mode, etc.) of the selected layer/object.
- **Props:** `none`
- **Variants/State:** derived from current selection.
- **Uses:** `useEditor` context, ui-kit primitives.

### Toolbar
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/Toolbar.tsx`
- **Kind:** react
- **Purpose:** Left-side vertical tool palette (move, select, brush, eraser, shapes, type, etc.) for choosing the active editing tool.
- **Props:** `none`
- **Variants/State:** active `Tool` selection, tool submenus/flyouts.
- **Uses:** `useEditor` context, `Tool` type, lucide-react icons.

### TopBar
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/TopBar.tsx`
- **Kind:** react
- **Purpose:** Large top application bar with file/edit/menus, document title, and global actions (the biggest editor file, 2285 lines).
- **Props:** `none`
- **Variants/State:** open menu tracking, document/save state.
- **Uses:** `useEditor` context, `FloatingMenuPanel` for dropdown menus, lucide-react icons.

### VariablesPanel
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/VariablesPanel.tsx`
- **Kind:** react
- **Purpose:** Right-panel tab for managing design variables/tokens (e.g. reusable colors/values) used across the document.
- **Props:** `none`
- **Variants/State:** variable list, add/edit/delete state.
- **Uses:** `useEditor` context, ui-kit primitives.

### ImageWithFallback
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps in an inline SVG "broken image" placeholder on load error.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src, alt, style, className, ...rest)
- **Variants/State:** `didError` boolean local state.
- **Uses:** none (self-contained data-URI fallback).

#### tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui (shadcn-style barrel re-exports)

All 40 files below are single-line barrels: `export * from "@wa-aas/ui-kit/primitives";` — no local implementation, just re-exporting the shared ui-kit primitives under shadcn-familiar names.

- **accordion** `components/ui/accordion.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **alert-dialog** `components/ui/alert-dialog.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **alert** `components/ui/alert.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **aspect-ratio** `components/ui/aspect-ratio.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **avatar** `components/ui/avatar.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **badge** `components/ui/badge.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **breadcrumb** `components/ui/breadcrumb.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **button** `components/ui/button.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **calendar** `components/ui/calendar.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **card** `components/ui/card.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **carousel** `components/ui/carousel.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **chart** `components/ui/chart.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **checkbox** `components/ui/checkbox.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **collapsible** `components/ui/collapsible.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **command** `components/ui/command.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **context-menu** `components/ui/context-menu.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **dialog** `components/ui/dialog.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **drawer** `components/ui/drawer.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **dropdown-menu** `components/ui/dropdown-menu.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **form** `components/ui/form.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **hover-card** `components/ui/hover-card.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **input-otp** `components/ui/input-otp.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **input** `components/ui/input.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **label** `components/ui/label.tsx` — re-export of ui-kit primitives _(barrel re-export)_
- **menubar** `components/ui/menubar.tsx` — re-export of ui-kit primitives _(barrel re-export)_

(remaining `components/ui/*.tsx` files — navigation-menu through tooltip — are out of this bucket's file list; not catalogued here.)
