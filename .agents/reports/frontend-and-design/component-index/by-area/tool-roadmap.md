# Component index — `tool/roadmap`

_385 source files across 10 bucket(s); 293 catalogued entries._

[← master index](../INDEX.md)

---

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

<!-- bucket 0130 -->

#### tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui

All 20 files below are identical one-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`), pointing shadcn-style local `ui/*` import paths at the shared design-system primitives package. Listed tersely as a group.

- **navigation-menu** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/navigation-menu.tsx` — re-exports `@wa-aas/ui-kit/primitives` navigation menu _(mirror/variant copy)_
- **pagination** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/pagination.tsx` — re-exports `@wa-aas/ui-kit/primitives` pagination _(mirror/variant copy)_
- **popover** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/popover.tsx` — re-exports `@wa-aas/ui-kit/primitives` popover _(mirror/variant copy)_
- **progress** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/progress.tsx` — re-exports `@wa-aas/ui-kit/primitives` progress bar _(mirror/variant copy)_
- **radio-group** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/radio-group.tsx` — re-exports `@wa-aas/ui-kit/primitives` radio group _(mirror/variant copy)_
- **resizable** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/resizable.tsx` — re-exports `@wa-aas/ui-kit/primitives` resizable panels _(mirror/variant copy)_
- **scroll-area** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/scroll-area.tsx` — re-exports `@wa-aas/ui-kit/primitives` scroll area _(mirror/variant copy)_
- **select** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/select.tsx` — re-exports `@wa-aas/ui-kit/primitives` select dropdown _(mirror/variant copy)_
- **separator** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/separator.tsx` — re-exports `@wa-aas/ui-kit/primitives` separator line _(mirror/variant copy)_
- **sheet** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/sheet.tsx` — re-exports `@wa-aas/ui-kit/primitives` slide-out sheet _(mirror/variant copy)_
- **sidebar** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/sidebar.tsx` — re-exports `@wa-aas/ui-kit/primitives` sidebar shell _(mirror/variant copy)_
- **skeleton** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/skeleton.tsx` — re-exports `@wa-aas/ui-kit/primitives` loading skeleton _(mirror/variant copy)_
- **slider** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/slider.tsx` — re-exports `@wa-aas/ui-kit/primitives` slider control _(mirror/variant copy)_
- **sonner** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/sonner.tsx` — re-exports `@wa-aas/ui-kit/primitives` toast notifications _(mirror/variant copy)_
- **switch** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/switch.tsx` — re-exports `@wa-aas/ui-kit/primitives` toggle switch _(mirror/variant copy)_
- **table** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/table.tsx` — re-exports `@wa-aas/ui-kit/primitives` table components _(mirror/variant copy)_
- **tabs** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/tabs.tsx` — re-exports `@wa-aas/ui-kit/primitives` tabs component _(mirror/variant copy)_
- **textarea** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/textarea.tsx` — re-exports `@wa-aas/ui-kit/primitives` textarea input _(mirror/variant copy)_
- **toggle-group** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/toggle-group.tsx` — re-exports `@wa-aas/ui-kit/primitives` toggle group _(mirror/variant copy)_
- **toggle** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/toggle.tsx` — re-exports `@wa-aas/ui-kit/primitives` toggle button _(mirror/variant copy)_
- **tooltip** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/ui/tooltip.tsx` — re-exports `@wa-aas/ui-kit/primitives` tooltip component _(mirror/variant copy)_

### main.tsx (Graphic Editing App)
- **Path:** `tool/roadmap/editor-workbench/2. Graphic Editing App/src/main.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Vite/React entry point; mounts `<App />` into `#root` and imports the app's compiled design-system CSS.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `App` (local), `createRoot` from `react-dom/client`

#### tool/roadmap/editor-workbench/3. Video Editing Tool/src/app

### App
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Top-level DaVinci-Resolve-style video editor shell: wires an `EditorErrorBoundary` + `EditorProvider` around `EditorLayout`, which renders the menu bar, page switcher (Media/Cut/Edit/Fusion/Color/Fairlight/Deliver), resizable Edit-page panel layout (ToolsPanel, ProjectPanel, SourceMonitor, ProgramMonitor, PropertiesPanel, Timeline), global keyboard shortcuts, drag-and-drop media import, and export/AI dialogs.
- **Props:** `none` (default export `App`)
- **Variants/State:** local `showExport`/`showHuggingFace` dialog visibility state; page routing driven by `state.activePage` from `useEditor()`; error boundary auto-retries on HMR/temporal-dead-zone errors.
- **Uses:** `EditorProvider`/`useEditor` (EditorContext), `MenuBar`, `ToolsPanel`, `ProjectPanel`, `SourceMonitor`, `ProgramMonitor`, `Timeline`, `ExportDialog`, `PropertiesPanel`, `HuggingFacePanel`, `PageSwitcher`, page components (`MediaPage`, `CutPage`, `FusionPage`, `ColorPage`, `FairlightPage`, `DeliverPage`), `Resizable*` from local `ui/resizable`

### EditorContext (EditorProvider / useEditor)
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/EditorContext.tsx`
- **Kind:** context/provider
- **Purpose:** Central reducer-based state store for the video editor: manages media files, sequences/tracks/clips, playback state, selected tool/clip, undo/redo stacks (max 50), bins, clipboard, and editor preferences (snap, linked selection, safe margins, guides/rulers, playback resolution).
- **Props:** `EditorProvider` takes `{ children: React.ReactNode }`; `useEditor()` hook exposes `{ state, dispatch, addMediaFile, addClipToTimeline, formatTime, ... }`.
- **Variants/State:** Large `Action` union (ADD_MEDIA, REMOVE_MEDIA, ADD_CLIP, UNDO/REDO, SET_TOOL, SET_PAGE, etc.); default sequence has 3 video + 3 audio tracks at 1920x1080/30fps.
- **Uses:** `createTimelineClipFromMedia` (timelineModel), editor `types.ts`

### ExportDialog
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/ExportDialog.tsx`
- **Kind:** react
- **Purpose:** Modal dialog to configure and run a media export (format/quality/resolution/fps/codec) using an in-browser FFmpeg WASM build, showing progress/status/error states.
- **Props:** `{ open: boolean; onClose: () => void }`
- **Variants/State:** `exportStatus`: `idle | loading | processing | done | error`; local `settings`, `progress`, `errorMessage` state.
- **Uses:** `useEditor`, `buildSequenceRenderGraph` (timelineModel), dynamic `@ffmpeg/ffmpeg` + `@ffmpeg/util` imports, lucide-react icons

### HuggingFacePanel
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/HuggingFacePanel.tsx`
- **Kind:** react
- **Purpose:** Informational panel enumerating planned "backend AI job types" (text-to-video, transcription, voiceover, music/audio, etc.) each with a status note on backend requirements; a design/spec surface rather than a working feature.
- **Props:** likely `{ open: boolean; onClose: () => void }` (consistent with sibling dialogs)
- **Variants/State:** static `BACKEND_AI_JOB_TYPES` list
- **Uses:** lucide-react icons

### KeyboardShortcutsDialog
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/KeyboardShortcutsDialog.tsx`
- **Kind:** react
- **Purpose:** Searchable modal listing all editor keyboard shortcuts grouped by category (File, Edit, etc.), with a large static `defaultShortcuts` reference table.
- **Props:** dialog-style, includes search/filter state
- **Variants/State:** `useState`/`useMemo` for search query and filtered results
- **Uses:** lucide-react icons (Search, Keyboard, RotateCcw, etc.)

### MediaEncoderPopup
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/MediaEncoderPopup.tsx`
- **Kind:** react
- **Purpose:** Encoder-queue popup managing a list of `EncoderJob`s (format/codec/resolution/bitrate/status/progress) across tabs for queue, active encoding, presets, and watch folders — mimics a render-queue manager UI.
- **Props:** dialog-style props (open/onClose implied by usage in `DeliverPage`)
- **Variants/State:** `TabId`: `queue | encoding | presets | watch`; per-job `status`: `queued | encoding | done | error | paused | waiting`
- **Uses:** `useEditor`, many lucide-react icons

### MenuBar
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/MenuBar.tsx`
- **Kind:** react
- **Purpose:** Application menu bar (File/Edit/... dropdowns) driving editor actions, plus wiring for saving projects to a backend via `saveCreativeVideoProject`, and hosting `PreferencesDialog`/`KeyboardShortcutsDialog`.
- **Props:** `{ onExport: () => void; onImport: () => void; onAIGenerate: () => void }`
- **Variants/State:** nested `MenuGroup`/`MenuItem` structures with dividers, checkmarks, submenus
- **Uses:** `useEditor`, `PreferencesDialog`, `KeyboardShortcutsDialog`, `creativeVideoProjectApi` (`canPersistVideoProjectToBackend`, `saveCreativeVideoProject`, `CreativeVideoBackendPersistenceError`), lucide-react icons

### PageSwitcher
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/PageSwitcher.tsx`
- **Kind:** react
- **Purpose:** Bottom tab bar switching between the DaVinci-Resolve-style pages (Media, Cut, Edit, Fusion, Color, Fairlight, Deliver).
- **Props:** `none`
- **Variants/State:** active page highlight driven by `state.activePage`
- **Uses:** `useEditor`, lucide-react icons

### PreferencesDialog
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/PreferencesDialog.tsx`
- **Kind:** react
- **Purpose:** Large tabbed preferences modal (General, Appearance, Audio, Auto Save, Capture, Control Surface, Device Control, Graphics, Labels, Media, Media Cache, Memory, Playback, Sync, Timeline, Trim) mirroring editor state like snap/linked-selection/safe-margins/guides/rulers/playback resolution.
- **Props:** `{ open: boolean; onClose: () => void; initialTab?: PrefTab }`
- **Variants/State:** `PrefTab` union of 17 tab ids; local mirrored state for toggles
- **Uses:** `useEditor`, lucide-react icons

### ProgramMonitor
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/ProgramMonitor.tsx`
- **Kind:** react
- **Purpose:** Main sequence preview player — renders the active sequence's composited video/image layers at the playhead time via a `<video>`/`<canvas>` pair, with transport controls (play/pause/skip/frame-step).
- **Props:** `none`
- **Variants/State:** playhead sync via refs/animation frame
- **Uses:** `useEditor`, `buildSequenceRenderGraph`, `getClipPlaybackSourceTime` (timelineModel), lucide-react icons

### ProjectPanel
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/ProjectPanel.tsx`
- **Kind:** react
- **Purpose:** Project media bin browser: lists/searches imported media files (list or icon view), organized into bins, with tabs for Project/Effects/Media.
- **Props:** `{ onImport: () => void }`
- **Variants/State:** `viewMode`: `list | icon`; `activeTab`: `project | effects | media`; `searchQuery`
- **Uses:** `useEditor`, lucide-react icons

### PropertiesPanel
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/PropertiesPanel.tsx`
- **Kind:** react
- **Purpose:** Right-side inspector for the selected timeline clip, editing opacity/volume/speed and other clip properties.
- **Props:** `none`
- **Variants/State:** local `opacity`/`volume`/`speed` state synced from the selected clip via `useEffect`
- **Uses:** `useEditor`, lucide-react icons

### SourceMonitor
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/SourceMonitor.tsx`
- **Kind:** react
- **Purpose:** Preview player for the currently-loaded source media (pre-timeline), with play/pause/skip controls and in/out point insert-to-timeline actions.
- **Props:** `none`
- **Variants/State:** local `currentTime`/`isPlaying`
- **Uses:** `useEditor`, lucide-react icons

### Timeline
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/Timeline.tsx`
- **Kind:** react
- **Purpose:** Multi-track timeline editor: renders video/audio tracks with clips, drag/trim interactions, deterministic pseudo-random waveform rendering, zoom, snapping, and mute/lock/visibility toggles per track.
- **Props:** `none`
- **Variants/State:** `draggingClip`, `trimming` (edge left/right) local drag state; zoom level from editor state
- **Uses:** `useEditor`, `TimelineClip`/`Track` types, lucide-react icons

### ToolsPanel
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/ToolsPanel.tsx`
- **Kind:** react
- **Purpose:** Narrow left-edge toolbar of timeline editing tools (Selection, Razor, Ripple, Slip, Pen, Hand, Zoom, Text) with keyboard-shortcut tooltips.
- **Props:** `none`
- **Variants/State:** active tool highlight from `state.selectedTool`
- **Uses:** `useEditor`, lucide-react icons

#### tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages

### ColorPage
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/ColorPage.tsx`
- **Kind:** react
- **Purpose:** DaVinci-style "Color" grading page: color wheels, scopes, and grading tool panels laid out with resizable panels.
- **Props:** `none`
- **Variants/State:** `ColorWheelState` (x/y offsets) local state per wheel
- **Uses:** `useEditor`, `Resizable*` (local `ui/resizable`), lucide-react icons

### CutPage
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/CutPage.tsx`
- **Kind:** react
- **Purpose:** Simplified fast-cut editing page (source viewer + condensed timeline) as an alternative to the full Edit page.
- **Props:** `none`
- **Variants/State:** local time-code formatting helper `formatTC`
- **Uses:** `useEditor`, `MediaFile`/`TimelineClip` types, `Resizable*` (local `ui/resizable`), lucide-react icons

### DeliverPage
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/DeliverPage.tsx`
- **Kind:** react
- **Purpose:** Export/delivery page for configuring render presets (per-platform: Monitor/Smartphone/YouTube/TV/etc.) and launching the `MediaEncoderPopup` render queue.
- **Props:** `{ onExport: () => void }`
- **Variants/State:** encoder job/preset selection state
- **Uses:** `useEditor`, `MediaEncoderPopup`, `Resizable*` (local `ui/resizable`), lucide-react icons

<!-- bucket 0131 -->

#### tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages

### FairlightPage
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/FairlightPage.tsx`
- **Kind:** react
- **Purpose:** Large DaVinci-Resolve-style "Fairlight" audio mixing page: track headers, channel strips, EQ/dynamics/effects editors, loudness/spectrum meters, bus routing matrix, and automation lanes for the video-editor roadmap prototype.
- **Props:** `none` (top-level `FairlightPage()`)
- **Variants/State:** Heavy local state for mixer tracks, selected channel, EQ bands, meter levels, automation keyframes; many internal subcomponents (`StereoMeter`, `Fader`, `PanKnob`, `EQEditor`, `DynamicsEditor`, `EffectsPanel`, `LoudnessMeter`, `SpectrumAnalyzer`, `VoiceoverPanel`, `BusRoutingMatrix`, `TrackIndex`, `SoundLibrary`, `ChannelStrip`, `MasterVolumeStrip`, `TrackContextMenu`, `AutomationLane`, `EditableTrackHeader`).
- **Uses:** `useEditor` context, `ResizablePanelGroup/Panel/Handle` from local `ui/resizable` (re-exports `@wa-aas/ui-kit/primitives`), lucide-react icons.

### FusionPage
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/FusionPage.tsx`
- **Kind:** react
- **Purpose:** Node-based compositing ("Fusion") page prototype: node graph canvas, parameter inspector, spline/keyframe editors for a video-editor roadmap tool.
- **Props:** `none` (top-level `FusionPage()`)
- **Variants/State:** Local node-graph state (nodes, connections, selection); subcomponents `NodeGraph`, `Inspector`, `ParamControl`, `SplineEditor`, `KeyframeEditor`.
- **Uses:** `useEditor` context, `ResizablePanelGroup/Panel/Handle`, lucide-react icons.

### MediaPage
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/MediaPage.tsx`
- **Kind:** react
- **Purpose:** Media-bin/asset-browser page: storage tree, bin tree, clip viewer/preview, metadata panel, and file import UI for the video-editor prototype.
- **Props:** `{ onImport: () => void }`
- **Variants/State:** List/grid view toggle, selected media/bin, context menu state; subcomponents `StorageTree`, `BinTree`, `ClipViewer`, `MetadataPanel`, `ContextMenu`, `SortableHeader`.
- **Uses:** `useEditor` context, `MediaFile`/`Bin` types, `ResizablePanelGroup/Panel/Handle`, lucide-react icons.

#### tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/figma

### ImageWithFallback
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** Image wrapper that swaps to a built-in inline SVG error placeholder if the given `src` fails to load.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src, alt, style, className, plus passthrough)
- **Variants/State:** `didError` boolean local state toggled on `onError`.
- **Uses:** none (plain `<img>`/`<div>`).

#### tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui

All 44 files below are one-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`) providing shadcn-style names (Accordion, AlertDialog, Alert, AspectRatio, Avatar, Badge, Breadcrumb, Button, Calendar, Card, Carousel, Chart, Checkbox, Collapsible, Command, ContextMenu, Dialog, Drawer, DropdownMenu, Form, HoverCard, InputOTP, Input, Label, Menubar, NavigationMenu, Pagination, Popover, Progress, RadioGroup, Resizable, ScrollArea, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Sonner, Switch, Table, Tabs, Textarea, ToggleGroup, Toggle, Tooltip) for local `../ui/<name>` imports, re-pointed at the shared `@wa-aas/ui-kit/primitives` package.

- **accordion** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/accordion.tsx` — re-exports ui-kit accordion primitives _(mirror/variant copy)_
- **alert-dialog** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/alert-dialog.tsx` — re-exports ui-kit alert-dialog primitives _(mirror/variant copy)_
- **alert** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/alert.tsx` — re-exports ui-kit alert primitives _(mirror/variant copy)_
- **aspect-ratio** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/aspect-ratio.tsx` — re-exports ui-kit aspect-ratio primitives _(mirror/variant copy)_
- **avatar** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/avatar.tsx` — re-exports ui-kit avatar primitives _(mirror/variant copy)_
- **badge** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/badge.tsx` — re-exports ui-kit badge primitives _(mirror/variant copy)_
- **breadcrumb** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/breadcrumb.tsx` — re-exports ui-kit breadcrumb primitives _(mirror/variant copy)_
- **button** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/button.tsx` — re-exports ui-kit button primitives _(mirror/variant copy)_
- **calendar** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/calendar.tsx` — re-exports ui-kit calendar primitives _(mirror/variant copy)_
- **card** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/card.tsx` — re-exports ui-kit card primitives _(mirror/variant copy)_
- **carousel** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/carousel.tsx` — re-exports ui-kit carousel primitives _(mirror/variant copy)_
- **chart** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/chart.tsx` — re-exports ui-kit chart primitives _(mirror/variant copy)_
- **checkbox** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/checkbox.tsx` — re-exports ui-kit checkbox primitives _(mirror/variant copy)_
- **collapsible** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/collapsible.tsx` — re-exports ui-kit collapsible primitives _(mirror/variant copy)_
- **command** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/command.tsx` — re-exports ui-kit command primitives _(mirror/variant copy)_
- **context-menu** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/context-menu.tsx` — re-exports ui-kit context-menu primitives _(mirror/variant copy)_
- **dialog** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/dialog.tsx` — re-exports ui-kit dialog primitives _(mirror/variant copy)_
- **drawer** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/drawer.tsx` — re-exports ui-kit drawer primitives _(mirror/variant copy)_
- **dropdown-menu** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/dropdown-menu.tsx` — re-exports ui-kit dropdown-menu primitives _(mirror/variant copy)_
- **form** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/form.tsx` — re-exports ui-kit form primitives _(mirror/variant copy)_
- **hover-card** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/hover-card.tsx` — re-exports ui-kit hover-card primitives _(mirror/variant copy)_
- **input-otp** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/input-otp.tsx` — re-exports ui-kit input-otp primitives _(mirror/variant copy)_
- **input** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/input.tsx` — re-exports ui-kit input primitives _(mirror/variant copy)_
- **label** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/label.tsx` — re-exports ui-kit label primitives _(mirror/variant copy)_
- **menubar** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/menubar.tsx` — re-exports ui-kit menubar primitives _(mirror/variant copy)_
- **navigation-menu** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/navigation-menu.tsx` — re-exports ui-kit navigation-menu primitives _(mirror/variant copy)_
- **pagination** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/pagination.tsx` — re-exports ui-kit pagination primitives _(mirror/variant copy)_
- **popover** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/popover.tsx` — re-exports ui-kit popover primitives _(mirror/variant copy)_
- **progress** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/progress.tsx` — re-exports ui-kit progress primitives _(mirror/variant copy)_
- **radio-group** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/radio-group.tsx` — re-exports ui-kit radio-group primitives _(mirror/variant copy)_
- **resizable** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/resizable.tsx` — re-exports ui-kit resizable primitives _(mirror/variant copy)_
- **scroll-area** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/scroll-area.tsx` — re-exports ui-kit scroll-area primitives _(mirror/variant copy)_
- **select** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/select.tsx` — re-exports ui-kit select primitives _(mirror/variant copy)_
- **separator** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/separator.tsx` — re-exports ui-kit separator primitives _(mirror/variant copy)_
- **sheet** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/sheet.tsx` — re-exports ui-kit sheet primitives _(mirror/variant copy)_
- **sidebar** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/sidebar.tsx` — re-exports ui-kit sidebar primitives _(mirror/variant copy)_

Note: the file list for this bucket ends at `sidebar.tsx`; remaining ui/* files (skeleton, slider, sonner, switch, table, tabs, textarea, toggle-group, toggle, tooltip) exist in the same directory but were not part of this bucket's input list.

<!-- bucket 0132 -->

#### tool/roadmap/editor-workbench/3. Video Editing Tool

- **skeleton** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/skeleton.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **slider** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/slider.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **sonner** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/sonner.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **switch** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/switch.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **table** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/table.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **tabs** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/tabs.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **textarea** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/textarea.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **toggle-group** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/toggle-group.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **toggle** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/toggle.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **tooltip** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/ui/tooltip.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`

### main (entry)
- **Path:** `tool/roadmap/editor-workbench/3. Video Editing Tool/src/main.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Vite/React entry point; mounts `App` into `#root` and imports global stylesheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `./app/App.tsx`

#### tool/roadmap/editor-workbench/4. Sound Editing App

### App (default export)
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/App.tsx`
- **Kind:** page-level
- **Purpose:** Root shell of "SoundForge", a DAW-style sound-editing prototype; owns the menu bar, transport, workflow-page routing (create/media/edit/arrange/mix/sound-design/master/deliver), track state, undo/redo stacks, and all modal/dialog visibility.
- **Props:** `none` (default-exported top-level component)
- **Variants/State:** `viewMode`/`workflowPage`, `tracks`, `isPlaying`/`isRecording`, `showBrowser`/`showMixer`/`showDetail`, undo/redo stacks, zoom level, snap/grid settings, multiple modal-open booleans; global keydown handler drives most shortcuts.
- **Uses:** `TransportBar`, `BrowserPanel`, `SessionView`, `ArrangementView`, `MixerPanel`, `DetailPanel`, `DropdownMenu`, `KeyboardShortcutsModal`, `ExportDialog`, `PreferencesModal`, `AddTrackDialog`, `PianoRoll`, `MidiPluginRack`, `WorkflowNav`, `MediaPage`, `MixPage`, `SoundDesignPage`, `MasteringPage`, `DeliverPage`, `CreatePage`, `sonner` Toaster, `react-dnd` DndProvider.

### AddTrackDialog
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/AddTrackDialog.tsx`
- **Kind:** react
- **Purpose:** Modal dialog for adding a new audio/MIDI/return track with name and color selection.
- **Props:** `{ isOpen: boolean; onClose: () => void; onAdd: (name: string, type: "audio"|"midi"|"return", color: string) => void }`
- **Variants/State:** track-type selection (audio/MIDI/return via icons), color swatch picker.
- **Uses:** lucide-react icons (X, Music, Mic, Layers, ArrowLeftRight).

### ArrangementView
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ArrangementView.tsx`
- **Kind:** react
- **Purpose:** Timeline/arrangement editor showing clips, markers, and per-track automation lanes across a bars/time/samples ruler.
- **Props:** `{ tracks: Track[]; isPlaying: boolean; bpm: number; loopEnabled: boolean; onLoopToggle: () => void }`
- **Variants/State:** `TimeRulerMode` ("bars"|"time"|"samples"), per-track automation visibility/state, marker list, playhead follow.
- **Uses:** `Track` type from `./SessionView`, lucide-react icons.

### BrowserPanel
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/BrowserPanel.tsx`
- **Kind:** react
- **Purpose:** Left-side file/sample/device browser rendered as an expandable tree.
- **Props:** `none`
- **Variants/State:** expandable `TreeItem` tree nodes.
- **Uses:** lucide-react icons.

### CreatePage
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/CreatePage.tsx`
- **Kind:** react
- **Purpose:** Workflow page simulating MIDI device/port setup — connections, message monitor, and MIDI mapping table.
- **Props:** `{ isPlaying: boolean }`
- **Variants/State:** `ConnectionType` (usb/bluetooth/network), `DeviceStatus`, `MidiMessageType`; lists of `MidiPort`/`MidiDevice`/`MidiMessage`/`MidiMapping`.
- **Uses:** lucide-react icons.

### DeliverPage
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/DeliverPage.tsx`
- **Kind:** react
- **Purpose:** Export/render workflow page — export presets and a render-job queue/status list.
- **Props:** `{ isPlaying: boolean; bpm: number; trackCount: number }`
- **Variants/State:** `ExportPreset` list, `RenderJob` queue with progress/status.
- **Uses:** lucide-react icons.

### DetailPanel
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/DetailPanel.tsx`
- **Kind:** react
- **Purpose:** Bottom detail/inspector panel with rotary knob controls for a selected device/clip.
- **Props:** `none`
- **Variants/State:** `KnobProps`-driven rotary knobs, power toggle.
- **Uses:** lucide-react icons (X, ChevronDown, Power).

### DropdownMenu
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/DropdownMenu.tsx`
- **Kind:** react
- **Purpose:** Generic app-menu-bar dropdown supporting nested submenus, checkmarks, shortcuts, and dividers; used to build File/Edit/Create/View/Options/Help menus.
- **Props:** `{ label: string; items: MenuItem[]; isOpen: boolean; onToggle: () => void; onClose: () => void }` (exports `MenuItem` interface: label, shortcut?, action?, checked?, disabled?, divider?, submenu?)
- **Variants/State:** open/closed, nested submenu hover state.
- **Uses:** lucide-react icons (Check, ChevronRight).

### ExportDialog
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ExportDialog.tsx`
- **Kind:** react
- **Purpose:** Modal for exporting audio or MIDI with format/quality options.
- **Props:** `{ isOpen: boolean; onClose: () => void; type: "audio" | "midi" }`
- **Variants/State:** audio vs midi export mode.
- **Uses:** lucide-react icons (X, Download, Music, FileAudio).

### KeyboardShortcutsModal
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/KeyboardShortcutsModal.tsx`
- **Kind:** react
- **Purpose:** Modal listing all app keyboard shortcuts grouped by category.
- **Props:** `{ isOpen: boolean; onClose: () => void }`
- **Variants/State:** —
- **Uses:** lucide-react `X`.

### MasteringPage
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/MasteringPage.tsx`
- **Kind:** react
- **Purpose:** Mastering workflow page with a chain of mastering devices (EQ/limiter/etc.) and parameter controls, LUFS/peak readouts.
- **Props:** `{ isPlaying: boolean }`
- **Variants/State:** `MasterParam`/`MasterDevice` chain, per-device power toggle and expand/collapse.
- **Uses:** lucide-react icons (Power, Settings, ChevronDown, AlertTriangle, CheckCircle, ToggleLeft/Right, Upload).

### MediaPage
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/MediaPage.tsx`
- **Kind:** react
- **Purpose:** Media bin/browser workflow page for imported audio/media assets with bins, favorites, recent, and tags.
- **Props:** `{ isPlaying: boolean }`
- **Variants/State:** `ViewMode` (list/grid), `SortBy` (name/date/size/duration), `SideTab` (bins/favorites/recent/tags).
- **Uses:** lucide-react icons.

### MidiPluginRack
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/MidiPluginRack.tsx`
- **Kind:** react
- **Purpose:** Modal rack UI for stacking/configuring MIDI plugins/effects on a track, with parameters and presets.
- **Props:** `{ isOpen: boolean; onClose: () => void; trackName: string; trackColor: string }`
- **Variants/State:** `MidiPlugin`/`PluginParam`/`PluginPreset` lists, per-plugin enable/expand.
- **Uses:** lucide-react icons.

### MixPage
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/MixPage.tsx`
- **Kind:** react
- **Purpose:** Full mixing-console workflow page — per-track channel strips with I/O, inserts, EQ, sends, and dynamics sections plus automation modes; largest file in this set (1200+ lines).
- **Props:** `{ tracks: Track[]; onTrackUpdate: (id: string, updates: Partial<Track>) => void; isPlaying: boolean }`
- **Variants/State:** `AutomationMode` (read/write/touch/latch/off), `StripSection` (io/inserts/eq/sends/dynamics).
- **Uses:** `Track` type from `./SessionView`, lucide-react icons.

### MixerPanel
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/MixerPanel.tsx`
- **Kind:** react
- **Purpose:** Compact bottom mixer strip showing volume/pan faders and mute/solo per track.
- **Props:** `{ tracks: Track[]; onTrackUpdate: (id: string, updates: Partial<Track>) => void; isPlaying: boolean }`
- **Variants/State:** —
- **Uses:** `Track` type from `./SessionView`, lucide-react `Headphones`.

### PianoRoll
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/PianoRoll.tsx`
- **Kind:** react
- **Purpose:** Modal MIDI piano-roll note editor for a track.
- **Props:** `{ isOpen: boolean; onClose: () => void; trackName: string; trackColor: string; isPlaying: boolean; bpm: number }`
- **Variants/State:** `Tool` (select/draw/erase), `MidiNote[]` note data.
- **Uses:** lucide-react icons.

### PreferencesModal
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/PreferencesModal.tsx`
- **Kind:** react
- **Purpose:** Tabbed app preferences modal (audio/MIDI/appearance/recording/general settings).
- **Props:** `{ isOpen: boolean; onClose: () => void }`
- **Variants/State:** `Tab` = "audio"|"midi"|"appearance"|"recording"|"general".
- **Uses:** lucide-react icons (X, Volume2, Cpu, Keyboard, Palette, Monitor).

### SessionView
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/SessionView.tsx`
- **Kind:** react
- **Purpose:** Ableton-style session/clip-grid view with drag-and-drop clip launching per track/scene; defines the shared `Track` and `ClipData` types used across the app.
- **Props:** `SessionViewProps` (tracks, onTrackUpdate, isPlaying, activeScene, onScenePlay, onOpenPianoRoll, onOpenPluginRack) — exports `Track` and `ClipData` interfaces used by sibling components.
- **Variants/State:** `LaunchMode` (trigger/gate/toggle/repeat), drag/drop clip state via react-dnd.
- **Uses:** `react-dnd` (`useDrag`/`useDrop`), lucide-react icons.

### SoundDesignPage
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/SoundDesignPage.tsx`
- **Kind:** react
- **Purpose:** Sound-design workflow page with synthesis/effects device chain and parameter controls (`SDParam`/`SDDevice`).
- **Props:** `{ isPlaying: boolean }`
- **Variants/State:** device chain expand/power state.
- **Uses:** lucide-react icons.

### TransportBar
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/TransportBar.tsx`
- **Kind:** react
- **Purpose:** Top transport control bar (play/stop/record, BPM, loop, metronome).
- **Props:** `TransportBarProps` (isPlaying, isRecording, bpm, onPlayToggle, onStop, onRecord, onBpmChange, loopEnabled, onLoopToggle, metronomeOn, onMetronomeToggle).
- **Variants/State:** —
- **Uses:** lucide-react icons.

### WorkflowNav
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/WorkflowNav.tsx`
- **Kind:** react
- **Purpose:** Bottom DaVinci-Resolve-style workflow-page navigation bar (Create/Media/Edit/Arrange/Mix/Sound Design/Master/Deliver tabs); exports the `WorkflowPage` union type used app-wide.
- **Props:** `{ activePage: WorkflowPage; onPageChange: (page: WorkflowPage) => void }`
- **Variants/State:** active tab highlight.
- **Uses:** lucide-react icons.

### ImageWithFallback
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps to a fallback placeholder image on load error.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>`
- **Variants/State:** errored/loaded.
- **Uses:** —

#### tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui

- **accordion** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/accordion.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **alert-dialog** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/alert-dialog.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **alert** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/alert.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **aspect-ratio** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/aspect-ratio.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **avatar** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/avatar.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **badge** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/badge.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`
- **breadcrumb** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/breadcrumb.tsx` — barrel re-export of `@wa-aas/ui-kit/primitives`

<!-- bucket 0133 -->

#### tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui

All 39 files below are identical one-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`), re-exporting the shared ui-kit primitives under shadcn-style local filenames for this sandbox app.

- **button** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/button.tsx` — re-exports ui-kit primitives as Button _(mirror/variant copy)_
- **calendar** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/calendar.tsx` — re-exports ui-kit primitives as Calendar _(mirror/variant copy)_
- **card** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/card.tsx` — re-exports ui-kit primitives as Card _(mirror/variant copy)_
- **carousel** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/carousel.tsx` — re-exports ui-kit primitives as Carousel _(mirror/variant copy)_
- **chart** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/chart.tsx` — re-exports ui-kit primitives as Chart _(mirror/variant copy)_
- **checkbox** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/checkbox.tsx` — re-exports ui-kit primitives as Checkbox _(mirror/variant copy)_
- **collapsible** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/collapsible.tsx` — re-exports ui-kit primitives as Collapsible _(mirror/variant copy)_
- **command** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/command.tsx` — re-exports ui-kit primitives as Command _(mirror/variant copy)_
- **context-menu** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/context-menu.tsx` — re-exports ui-kit primitives as ContextMenu _(mirror/variant copy)_
- **dialog** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/dialog.tsx` — re-exports ui-kit primitives as Dialog _(mirror/variant copy)_
- **drawer** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/drawer.tsx` — re-exports ui-kit primitives as Drawer _(mirror/variant copy)_
- **dropdown-menu** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/dropdown-menu.tsx` — re-exports ui-kit primitives as DropdownMenu _(mirror/variant copy)_
- **form** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/form.tsx` — re-exports ui-kit primitives as Form _(mirror/variant copy)_
- **hover-card** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/hover-card.tsx` — re-exports ui-kit primitives as HoverCard _(mirror/variant copy)_
- **input-otp** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/input-otp.tsx` — re-exports ui-kit primitives as InputOTP _(mirror/variant copy)_
- **input** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/input.tsx` — re-exports ui-kit primitives as Input _(mirror/variant copy)_
- **label** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/label.tsx` — re-exports ui-kit primitives as Label _(mirror/variant copy)_
- **menubar** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/menubar.tsx` — re-exports ui-kit primitives as Menubar _(mirror/variant copy)_
- **navigation-menu** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/navigation-menu.tsx` — re-exports ui-kit primitives as NavigationMenu _(mirror/variant copy)_
- **pagination** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/pagination.tsx` — re-exports ui-kit primitives as Pagination _(mirror/variant copy)_
- **popover** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/popover.tsx` — re-exports ui-kit primitives as Popover _(mirror/variant copy)_
- **progress** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/progress.tsx` — re-exports ui-kit primitives as Progress _(mirror/variant copy)_
- **radio-group** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/radio-group.tsx` — re-exports ui-kit primitives as RadioGroup _(mirror/variant copy)_
- **resizable** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/resizable.tsx` — re-exports ui-kit primitives as Resizable _(mirror/variant copy)_
- **scroll-area** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/scroll-area.tsx` — re-exports ui-kit primitives as ScrollArea _(mirror/variant copy)_
- **select** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/select.tsx` — re-exports ui-kit primitives as Select _(mirror/variant copy)_
- **separator** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/separator.tsx` — re-exports ui-kit primitives as Separator _(mirror/variant copy)_
- **sheet** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/sheet.tsx` — re-exports ui-kit primitives as Sheet _(mirror/variant copy)_
- **sidebar** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/sidebar.tsx` — re-exports ui-kit primitives as Sidebar _(mirror/variant copy)_
- **skeleton** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/skeleton.tsx` — re-exports ui-kit primitives as Skeleton _(mirror/variant copy)_
- **slider** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/slider.tsx` — re-exports ui-kit primitives as Slider _(mirror/variant copy)_
- **sonner** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/sonner.tsx` — re-exports ui-kit primitives as Sonner (toast) _(mirror/variant copy)_
- **switch** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/switch.tsx` — re-exports ui-kit primitives as Switch _(mirror/variant copy)_
- **table** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/table.tsx` — re-exports ui-kit primitives as Table _(mirror/variant copy)_
- **tabs** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/tabs.tsx` — re-exports ui-kit primitives as Tabs _(mirror/variant copy)_
- **textarea** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/textarea.tsx` — re-exports ui-kit primitives as Textarea _(mirror/variant copy)_
- **toggle-group** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/toggle-group.tsx` — re-exports ui-kit primitives as ToggleGroup _(mirror/variant copy)_
- **toggle** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/toggle.tsx` — re-exports ui-kit primitives as Toggle _(mirror/variant copy)_
- **tooltip** `tool/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ui/tooltip.tsx` — re-exports ui-kit primitives as Tooltip _(mirror/variant copy)_

#### tool/roadmap/editor-workbench/4. Sound Editing App/src

### main.tsx (entry point)
- **Path:** `tool/roadmap/editor-workbench/4. Sound Editing App/src/main.tsx`
- **Kind:** util-with-jsx
- **Purpose:** App bootstrap entry point; mounts the root `<App />` component into `#root` via React 18 `createRoot`, and imports the sandbox's design-system stylesheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `./app/App.tsx` (App), cross-checkout design_system stylesheet import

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

<!-- bucket 0135 -->

#### tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui

All 17 files below are identical single-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`) — shadcn-style local wrappers pointing at the shared ui-kit, not original implementations.

- **Progress** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/progress.tsx` — re-exports ui-kit progress primitive
- **RadioGroup** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/radio-group.tsx` — re-exports ui-kit radio-group primitive
- **Resizable** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/resizable.tsx` — re-exports ui-kit resizable primitive
- **ScrollArea** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/scroll-area.tsx` — re-exports ui-kit scroll-area primitive
- **Select** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/select.tsx` — re-exports ui-kit select primitive
- **Separator** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/separator.tsx` — re-exports ui-kit separator primitive
- **Sheet** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/sheet.tsx` — re-exports ui-kit sheet primitive
- **Sidebar** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/sidebar.tsx` — re-exports ui-kit sidebar primitive
- **Skeleton** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/skeleton.tsx` — re-exports ui-kit skeleton primitive
- **Slider** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/slider.tsx` — re-exports ui-kit slider primitive
- **Sonner** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/sonner.tsx` — re-exports ui-kit toast/sonner primitive
- **Switch** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/switch.tsx` — re-exports ui-kit switch primitive
- **Table** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/table.tsx` — re-exports ui-kit table primitive
- **Tabs** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/tabs.tsx` — re-exports ui-kit tabs primitive
- **Textarea** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/textarea.tsx` — re-exports ui-kit textarea primitive
- **ToggleGroup** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/toggle-group.tsx` — re-exports ui-kit toggle-group primitive
- **Toggle** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/toggle.tsx` — re-exports ui-kit toggle primitive
- **Tooltip** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ui/tooltip.tsx` — re-exports ui-kit tooltip primitive

#### tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces

Blender-style 3D editor workspaces (roadmap prototype). Each is a self-contained top-level workspace panel with its own local type/data tables and heavy `lucide-react` icon usage; none import `../Viewport3D`'s `SceneObject` except LayoutWorkspace.

### AnimationWorkspace
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/AnimationWorkspace.tsx`
- **Kind:** react
- **Purpose:** Full animation/timeline editor workspace — timeline, keyframes, dope sheet/graph-style controls, easing preset picker, and playback transport (play/pause/skip), driven by GSAP for tweening.
- **Props:** `none` (self-contained, no props)
- **Variants/State:** Local state for playhead/frame position, selected keyframes/tracks, easing preset selection; constants `FPS=24`, `TOTAL_FRAMES=250`.
- **Uses:** `gsap`; `lucide-react` icons (Play, Pause, SkipBack, Diamond, Spline, etc.)

### AssetsWorkspace
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/AssetsWorkspace.tsx`
- **Kind:** react
- **Purpose:** Asset library/browser workspace (objects, collections, materials, textures, HF models) with grid/list views, search, filtering, tagging, favorites, and library-source switching (current file / user library / essentials / huggingface / online).
- **Props:** `none` (self-contained, no props)
- **Variants/State:** `AssetType`, `LibrarySource`, `SortMode`, `DisplaySize` unions; local state for selected asset, view mode, filters, sort.
- **Uses:** `lucide-react` (Package, Grid3x3, List, Filter, etc.)

### LayoutWorkspace
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/LayoutWorkspace.tsx`
- **Kind:** react
- **Purpose:** Main scene layout workspace — outliner (scene/collection tree with visibility/lock toggles) plus a properties panel (object/modifiers/particles/physics/material/render tabs) wrapping the 3D viewport passed as `children`.
- **Props:** `{ objects: SceneObject[]; selectedId: string | null; onSelect: (id: string | null) => void; onUpdateObject: (id: string, updates: Partial<SceneObject>) => void; onDeleteObject: (id: string) => void; children: React.ReactNode }`
- **Variants/State:** `PropertiesTab` union (scene/world/object/modifiers/particles/physics/constraints/data/material/render); local collection/outliner expand state.
- **Uses:** `SceneObject` type from `../Viewport3D`; `lucide-react` icons

### ModelingWorkspace
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/ModelingWorkspace.tsx`
- **Kind:** react
- **Purpose:** Mesh-modeling workspace with a large tool palette (select/move/rotate/scale, extrude, inset, bevel, loop cut, knife, bisect, etc.) and vertex/edge/face selection-mode switching.
- **Props:** `none` (self-contained, no props)
- **Variants/State:** `SelectionMode` ("vertex"|"edge"|"face"), `ToolId` union of ~25 modeling tools, `TOOLS: ToolDef[]` catalog.
- **Uses:** `lucide-react` (many icons, typed via `LucideIcon`)

### RenderingWorkspace
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/RenderingWorkspace.tsx`
- **Kind:** react
- **Purpose:** Render-settings and render-job workspace — engine selection (Eevee/Cycles/Workbench), output format/color management, denoise options, render log, and start/pause render controls, built from a local collapsible `Section` helper.
- **Props:** `none` (self-contained, no props)
- **Variants/State:** `RenderEngine`, `RenderStatus`, `OutputFormat`, `ColorMode`, `ViewTransform`, `DenoiseAlgo`, `PropsTab` unions; local `Section` subcomponent with `defaultOpen`.
- **Uses:** `lucide-react` icons (Camera, Cpu, Film, etc.)

### ScriptingWorkspace
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/ScriptingWorkspace.tsx`
- **Kind:** react
- **Purpose:** In-app scripting/console workspace — file tree of scripts, code editing area, console output log with typed entries, and a bottom panel switcher (console/output/problems/debug).
- **Props:** `none` (self-contained, no props)
- **Variants/State:** `ScriptFile`, `ConsoleEntry`, `FileTreeNode` local types; `BottomPanel` union.
- **Uses:** `lucide-react` (Code, Terminal, Bug, etc.)

### SculptingWorkspace
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/SculptingWorkspace.tsx`
- **Kind:** react
- **Purpose:** Sculpting workspace with a large brush palette (draw, clay, smooth, grab, mask, cloth, filters, etc.) grouped by category, plus brush settings controls.
- **Props:** `none` (self-contained, no props)
- **Variants/State:** `BrushId` union of ~40 brushes, `BRUSHES: BrushDef[]` catalog grouped by "group".
- **Uses:** `lucide-react` icons typed via `LucideIcon`

### ShadingWorkspace
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/ShadingWorkspace.tsx`
- **Kind:** react
- **Purpose:** Node-based shader editor workspace — draggable shader nodes with typed input/output sockets and connections between them, resembling a Blender shading graph.
- **Props:** `none` (self-contained, no props)
- **Variants/State:** `NodeSocket`, `ShaderNode`, `Connection` local types; per-node collapsed state.
- **Uses:** `lucide-react` icons

### UVEditingWorkspace
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/UVEditingWorkspace.tsx`
- **Kind:** react
- **Purpose:** UV-unwrap editing workspace — 2D UV grid with vertex/edge/island selection modes, seam marking, and transform tools (move/rotate/scale/mirror).
- **Props:** `none` (self-contained, no props)
- **Variants/State:** `UVVertex`, `UVEdge`, `UVIsland` local types; `SelectionMode` ("vertex"|"edge"|"island"), `ToolId` union.
- **Uses:** `lucide-react` icons typed via `LucideIcon`

### main.tsx (3D Object Editor App entry)
- **Path:** `tool/roadmap/editor-workbench/5. 3D Object Editor App/src/main.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Vite/React entry point — mounts `<App />` into `#root` and imports the app's vendored design-system stylesheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `createRoot` from `react-dom/client`; local `App` from `./app/App.tsx`; imports `design_system/apps/roadmap/sandbox-apps/editor-workbench/5. 3D Object Editor App/src/style/index.css`

#### tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app

VS Code-style IDE roadmap prototype composed of a top-level `App` shell plus panel components wired together via props/callbacks and shared `ide-types`/`ide-store` modules.

### App (IDE shell)
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Top-level IDE layout shell — composes MenuBar, ActivityBar, FileExplorer, CodeEditor, AgentPanel, TerminalPanel, StatusBar, SettingsPanel, SearchPanel, SourceControlPanel, DebugPanel, ExtensionsPanel, AgentsSidebar and CommandPalette into a resizable-panel workspace.
- **Props:** `none` (default export, top-level app component)
- **Variants/State:** Holds top-level state for open files/tabs, agents, terminal lines, IDE settings (`IDESettings`/`defaultSettings`), and active view/panel visibility.
- **Uses:** `react-resizable-panels` (`Panel`, `PanelGroup`, `PanelResizeHandle`); all sibling IDE components; `ide-types`

### ActivityBar
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ActivityBar.tsx`
- **Kind:** react
- **Purpose:** Left-edge vertical icon rail for switching between IDE views (files, search, git, debug, extensions, agents, settings) with badges and a local hover `Tooltip`.
- **Props:** `{ activeView: string; onViewChange: (view: string) => void; agentCount: number; gitChangeCount?: number }`
- **Variants/State:** Local `ActivityItem[]` list with optional badge/badgeColor; hover state for tooltip.
- **Uses:** `lucide-react` icons; local `Tooltip` subcomponent

### AgentPanel
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/AgentPanel.tsx`
- **Kind:** react
- **Purpose:** Chat-style AI agent panel — message thread, input box with attachments, streaming/loading states, and per-message actions (copy, retry, thumbs up/down).
- **Props:** `AgentPanelProps` (chat/session data + callbacks; not fully enumerated — large prop interface starting at line 85)
- **Variants/State:** Local input/draft state, scroll-to-bottom effect, loading/streaming indicators.
- **Uses:** `lucide-react` icons (Bot, Send, Sparkles, etc.)

### AgentsSidebar
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/AgentsSidebar.tsx`
- **Kind:** react
- **Purpose:** Sidebar listing available/running agents with status (running/paused/stopped/error), search/filter, and actions to select an agent or open its chat.
- **Props:** `{ agents; activeAgent; onSelectAgent; onAgentStatusChange; onOpenChat }` (from `AgentsSidebarProps`)
- **Variants/State:** Search/filter state; per-agent status icon mapping (CircleDot/Play/Pause/Square/CheckCircle2/XCircle/AlertTriangle/Loader2).
- **Uses:** `lucide-react` icons

### CodeEditor
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/CodeEditor.tsx`
- **Kind:** react
- **Purpose:** Multi-tab code editor built on CodeMirror 6 (JS/CSS/HTML/JSON/Python language support, one-dark theme) with a custom breakpoint gutter marker.
- **Props:** `{ files: FileNode[]; openTabs: OpenTab[]; activeTabId: string | null; onTabSelect: (fileId: string) => void; onTabClose: (fileId: string) => void; onContentChange: (fileId: string, content: string) => void; showMinimap?: boolean }`
- **Variants/State:** Local `BreakpointMarker` (CodeMirror `GutterMarker` subclass) for the breakpoint gutter.
- **Uses:** `@uiw/react-codemirror` + `@codemirror/lang-*`, `@codemirror/theme-one-dark`, `@codemirror/view`; `ide-types`, `ide-store` (`getFileById`, `getFilePath`); `lucide-react`

### CommandPalette
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/CommandPalette.tsx`
- **Kind:** react
- **Purpose:** Cmd-K style fuzzy command palette overlay; also exports a `buildCommands` factory that assembles the full command list from IDE action callbacks.
- **Props:** `{ open: boolean; onClose: () => void; commands: Command[] }`; `buildCommands(opts: CommandBuilderOpts): Command[]`
- **Variants/State:** Local search query + keyboard-navigated selection index.
- **Uses:** `lucide-react` icons (Search, Bot, Bug, Keyboard, etc.)

### DebugPanel
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/DebugPanel.tsx`
- **Kind:** react
- **Purpose:** Debugger UI — breakpoints list, call stack, variables/watch panes, and run/step/pause/stop transport controls.
- **Props:** `DebugPanelProps` (large interface starting line 451: debug session state + step/breakpoint callbacks)
- **Variants/State:** Local expand/collapse state per stack frame/variable group.
- **Uses:** `lucide-react` icons (Play, Square, StepForward, Bug, etc.)

### ExtensionsPanel
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ExtensionsPanel.tsx`
- **Kind:** react
- **Purpose:** Extensions marketplace/manager view — browse, search, install/uninstall/enable/disable extensions, view details.
- **Props:** `none` (self-contained, no props)
- **Variants/State:** Local search/filter, installed vs marketplace tab, per-extension enabled/disabled state.
- **Uses:** `lucide-react` icons (Download, Power, PowerOff, Star, etc.)

### FileExplorer
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/FileExplorer.tsx`
- **Kind:** react
- **Purpose:** File-tree explorer panel with expand/collapse folders, file-type color icons (by extension), and new file/folder creation.
- **Props:** `{ files: FileNode[]; activeFileId: string | null; onFileSelect: (fileId: string) => void; onFileCreate?: (parentId: string, name: string, type: "file" | "folder") => void }`
- **Variants/State:** Local expanded-folder state; `getFileIcon` extension→color map.
- **Uses:** `ide-types` (`FileNode`); `lucide-react` icons

### MenuBar
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/MenuBar.tsx`
- **Kind:** react
- **Purpose:** Top application menu bar (File/Edit/View/Run/Terminal/Help-style dropdowns) driving IDE-wide actions like save, undo/redo, panel toggles, and settings.
- **Props:** `MenuBarProps` (large interface starting line 81: mostly action callbacks)
- **Variants/State:** Local open-menu tracking with outside-click-close via ref/effect.
- **Uses:** `lucide-react` icons (Save, Undo2, GitBranch, PanelLeft/Bottom/Right, etc.)

### SearchPanel
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/SearchPanel.tsx`
- **Kind:** react
- **Purpose:** Project-wide find/replace panel with case-sensitive, regex, and whole-word toggles, and per-match navigation across files.
- **Props:** `{ files: FileNode[]; onFileSelect: (fileId: string) => void; onReplaceInFile?: (fileId: string, search: string, replace: string) => void }`
- **Variants/State:** Local `SearchMatch[]` results, search options (case/regex/wholeWord).
- **Uses:** `ide-types`, `ide-store` (`getFileById`, `getFilePath`); `lucide-react` icons

### SettingsPanel
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/SettingsPanel.tsx`
- **Kind:** react
- **Purpose:** IDE settings screen with categorized sections (editor, appearance/theme, terminal, agents, source control, keyboard shortcuts, extensions, accessibility) and search-within-settings.
- **Props:** `{ settings; onSettingsChange; onClose }` (from `SettingsPanelProps`)
- **Variants/State:** Local settings-search query, active settings category/section.
- **Uses:** `lucide-react` icons (Palette, Terminal, Bot, Keyboard, Accessibility, etc.)

<!-- bucket 0136 -->

#### tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components

### SourceControlPanel
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/SourceControlPanel.tsx`
- **Kind:** react
- **Purpose:** Git source-control sidebar panel: staged/unstaged file lists with diff stats, branch info, commit history, and commit/push/pull actions for a mock IDE.
- **Props:** `{ onFileSelect?: (file: GitFile) => void }`
- **Variants/State:** Internal state for staged files, commit message, branch selector, expanded diff previews, file status types (modified/added/deleted/renamed/untracked/conflict).
- **Uses:** lucide-react icons; local `ui/` primitives (button, badge, etc. likely).

### StatusBar
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/StatusBar.tsx`
- **Kind:** react
- **Purpose:** Bottom status bar showing active AI agent, cursor position, and current file type for the IDE mock.
- **Props:** `{ activeAgent: string; cursorPosition: {...}; fileType: string }` (exact shape from `StatusBarProps`)
- **Variants/State:** none
- **Uses:** lucide-react icons.

### TerminalPanel
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/TerminalPanel.tsx`
- **Kind:** react
- **Purpose:** Embedded terminal panel rendering command lines/output with a command input, for the IDE mock.
- **Props:** `{ lines: TerminalLine[]; onCommand: (cmd: string) => void; onClear: () => void }`
- **Variants/State:** Local input state, scroll-to-bottom behavior.
- **Uses:** lucide-react icons.

### ImageWithFallback
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps to a fallback placeholder image on load error (Figma-import helper).
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>`
- **Variants/State:** Local error state toggling fallback src.
- **Uses:** —

#### tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui (shadcn/ui primitives)

Standard shadcn/ui (Radix-based) primitive components, one file per primitive; each wraps the corresponding Radix primitive with Tailwind class-variance-authority styling and forwards props/refs.

- **Accordion** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/accordion.tsx` — Radix accordion wrapper, collapsible sections _(mirror/variant copy)_
- **AlertDialog** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/alert-dialog.tsx` — Radix alert-dialog wrapper, confirm/destructive modal _(mirror/variant copy)_
- **Alert** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/alert.tsx` — Styled alert box with title/description variants _(mirror/variant copy)_
- **AspectRatio** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/aspect-ratio.tsx` — Radix aspect-ratio container wrapper _(mirror/variant copy)_
- **Avatar** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/avatar.tsx` — Radix avatar image/fallback wrapper _(mirror/variant copy)_
- **Badge** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/badge.tsx` — Small status/label pill with tone variants _(mirror/variant copy)_
- **Breadcrumb** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/breadcrumb.tsx` — Breadcrumb nav list with separators _(mirror/variant copy)_
- **Button** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/button.tsx` — Styled button with variant/size props (cva) _(mirror/variant copy)_
- **Calendar** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/calendar.tsx` — react-day-picker wrapped date picker _(mirror/variant copy)_
- **Card** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/card.tsx` — Card container with header/content/footer subparts _(mirror/variant copy)_
- **Carousel** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/carousel.tsx` — embla-carousel based slider component _(mirror/variant copy)_
- **Chart** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/chart.tsx` — Recharts wrapper with themed tooltip/legend _(mirror/variant copy)_
- **Checkbox** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/checkbox.tsx` — Radix checkbox wrapper _(mirror/variant copy)_
- **Collapsible** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/collapsible.tsx` — Radix collapsible wrapper _(mirror/variant copy)_
- **Command** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/command.tsx` — cmdk command-palette wrapper _(mirror/variant copy)_
- **ContextMenu** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/context-menu.tsx` — Radix context-menu wrapper _(mirror/variant copy)_
- **Dialog** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/dialog.tsx` — Radix dialog/modal wrapper _(mirror/variant copy)_
- **Drawer** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/drawer.tsx` — vaul drawer wrapper _(mirror/variant copy)_
- **DropdownMenu** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/dropdown-menu.tsx` — Radix dropdown-menu wrapper _(mirror/variant copy)_
- **Form** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/form.tsx` — react-hook-form field/label/message bindings _(mirror/variant copy)_
- **HoverCard** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/hover-card.tsx` — Radix hover-card wrapper _(mirror/variant copy)_
- **InputOTP** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/input-otp.tsx` — input-otp one-time-code field wrapper _(mirror/variant copy)_
- **Input** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/input.tsx` — Styled text input element _(mirror/variant copy)_
- **Label** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/label.tsx` — Radix label wrapper _(mirror/variant copy)_
- **Menubar** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/menubar.tsx` — Radix menubar wrapper, app menu bar _(mirror/variant copy)_
- **NavigationMenu** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/navigation-menu.tsx` — Radix navigation-menu wrapper _(mirror/variant copy)_
- **Pagination** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/pagination.tsx` — Pagination link list with prev/next _(mirror/variant copy)_
- **Popover** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/popover.tsx` — Radix popover wrapper _(mirror/variant copy)_
- **Progress** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/progress.tsx` — Radix progress bar wrapper _(mirror/variant copy)_
- **RadioGroup** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/radio-group.tsx` — Radix radio-group wrapper _(mirror/variant copy)_
- **Resizable** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/resizable.tsx` — react-resizable-panels wrapper for split panes _(mirror/variant copy)_
- **ScrollArea** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/scroll-area.tsx` — Radix scroll-area wrapper _(mirror/variant copy)_
- **Select** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/select.tsx` — Radix select dropdown wrapper _(mirror/variant copy)_
- **Separator** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/separator.tsx` — Radix separator/divider wrapper _(mirror/variant copy)_
- **Sheet** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/sheet.tsx` — Radix dialog-based slide-out sheet wrapper _(mirror/variant copy)_
- **Sidebar** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/sidebar.tsx` — Composable app sidebar layout primitive set _(mirror/variant copy)_

<!-- bucket 0137 -->

#### tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui

All ten files below are identical thin re-export shims (`export * from "@wa-aas/ui-kit/primitives";`), aliasing the shared design-system kit under the shadcn-style filename so the roadmap prototype's imports resolve.

- **Skeleton** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/skeleton.tsx` — re-exports ui-kit primitives as skeleton
- **Slider** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/slider.tsx` — re-exports ui-kit primitives as slider
- **Sonner (toaster)** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/sonner.tsx` — re-exports ui-kit primitives as sonner
- **Switch** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/switch.tsx` — re-exports ui-kit primitives as switch
- **Table** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/table.tsx` — re-exports ui-kit primitives as table
- **Tabs** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/tabs.tsx` — re-exports ui-kit primitives as tabs
- **Textarea** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/textarea.tsx` — re-exports ui-kit primitives as textarea
- **ToggleGroup** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/toggle-group.tsx` — re-exports ui-kit primitives as toggle-group
- **Toggle** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/toggle.tsx` — re-exports ui-kit primitives as toggle
- **Tooltip** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ui/tooltip.tsx` — re-exports ui-kit primitives as tooltip

### main.tsx (editor-workbench entry)
- **Path:** `tool/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/main.tsx`
- **Kind:** react (app entry point)
- **Purpose:** Bootstraps the React app: creates a root on `#root`, imports the app-local compiled CSS, and renders `<App />`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `react-dom/client` createRoot, local `./app/App.tsx`, a design_system sandbox-apps stylesheet import.

#### tool/roadmap/editor-workbench/Custom Suit Designer Tool/src

### App (Custom Suit Designer Tool)
- **Path:** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/App.tsx`
- **Kind:** react (page-level)
- **Purpose:** Top-level suit-customizer app: holds client photo + fabric/style/button customization state, composes ImageUpload, FabricSelector, StyleSelector, ButtonSelector and SuitPreview, and offers save/download/share actions.
- **Props:** `none` (default export root component)
- **Variants/State:** local state for `clientImage` and `customization` (fabric/style/buttons), with `updateFabric`/`updateStyle`/`updateButtons`/`handleSaveDesign` handlers.
- **Uses:** `Button`, `Card` from `@wa-aas/ui-kit/primitives`; local `ImageUpload`, `FabricSelector`, `StyleSelector`, `ButtonSelector`, `SuitPreview`; `lucide-react` icons.

### ButtonSelector
- **Path:** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ButtonSelector.tsx`
- **Kind:** react
- **Purpose:** Lets the user pick button count (via slider), button style (radio cards: standard/horn/mother-of-pearl), and button color swatch.
- **Props:** `{ buttons: SuitCustomization['buttons']; onButtonsChange: (buttons: Partial<SuitCustomization['buttons']>) => void }`
- **Variants/State:** static `buttonStyles`/`buttonColors` option lists; no internal state (controlled by parent).
- **Uses:** `Label`, `RadioGroup`/`RadioGroupItem`, `Slider` from `@wa-aas/ui-kit/primitives`.

### FabricSelector
- **Path:** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/FabricSelector.tsx`
- **Kind:** react
- **Purpose:** Lets the user pick fabric type (wool/cotton/linen, with preview images), pattern (solid/pinstripe/herringbone/check), and color swatch for the suit.
- **Props:** `{ fabric: SuitCustomization['fabric']; onFabricChange: (fabric: Partial<SuitCustomization['fabric']>) => void }`
- **Variants/State:** static option arrays (`fabricTypes`, `fabricPatterns`, `fabricColors`); controlled by parent.
- **Uses:** `Label`, `RadioGroup`/`RadioGroupItem` from `@wa-aas/ui-kit/primitives`.

### ImageUpload
- **Path:** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ImageUpload.tsx`
- **Kind:** react
- **Purpose:** Handles client photo capture: file upload via `<input type=file>` or webcam capture via `getUserMedia`/canvas snapshot, with a remove button once an image is set.
- **Props:** `{ onImageUpload: (image: string | null) => void; currentImage: string | null }`
- **Variants/State:** uses `useRef` for file input and video element; async camera-capture flow with try/catch and alert fallback.
- **Uses:** `Button` from `@wa-aas/ui-kit/primitives`; `lucide-react` (Camera, Upload, X) icons.

### StyleSelector
- **Path:** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/StyleSelector.tsx`
- **Kind:** react
- **Purpose:** Lets the user pick suit type (single/double breasted, illustrated with small custom SVG-like div silhouettes), lapel style via a Select dropdown, and (per truncated tail) presumably vents/fit controls.
- **Props:** `{ style: SuitCustomization['style']; onStyleChange: (style: Partial<SuitCustomization['style']>) => void }`
- **Variants/State:** controlled by parent; no local state.
- **Uses:** `Label`, `RadioGroup`/`RadioGroupItem`, `Select`/`SelectContent`/`SelectItem`/`SelectTrigger`/`SelectValue` from `@wa-aas/ui-kit/primitives`.

### SuitPreview
- **Path:** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/SuitPreview.tsx`
- **Kind:** react (util-with-jsx / canvas renderer)
- **Purpose:** Renders a `<canvas>` that draws the uploaded client photo (or a placeholder) plus a hand-drawn suit-jacket overlay shape reflecting the current fabric color and single/double-breasted style.
- **Props:** `{ clientImage: string | null; customization: SuitCustomization }`
- **Variants/State:** `useRef` canvas ref; `useEffect` redraw on `[clientImage, customization]`; internal helper functions `drawPlaceholder`/`drawSuitOverlay`.
- **Uses:** raw Canvas 2D API only, no design-system imports.

### ImageWithFallback
- **Path:** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps to an inline base64 SVG "broken image" placeholder if the real image fails to load (Figma-make scaffolding helper).
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src, alt, style, className, plus passthrough rest props)
- **Variants/State:** local `didError` boolean state toggled by `onError`.
- **Uses:** none (no design-system imports).

#### tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui

All twenty files below are identical thin re-export shims (`export * from "@wa-aas/ui-kit/primitives";`), aliasing the shared design-system kit under shadcn-style filenames.

- **Accordion** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/accordion.tsx` — re-exports ui-kit primitives as accordion
- **AlertDialog** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/alert-dialog.tsx` — re-exports ui-kit primitives as alert-dialog
- **Alert** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/alert.tsx` — re-exports ui-kit primitives as alert
- **AspectRatio** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/aspect-ratio.tsx` — re-exports ui-kit primitives as aspect-ratio
- **Avatar** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/avatar.tsx` — re-exports ui-kit primitives as avatar
- **Badge** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/badge.tsx` — re-exports ui-kit primitives as badge
- **Breadcrumb** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/breadcrumb.tsx` — re-exports ui-kit primitives as breadcrumb
- **Button** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/button.tsx` — re-exports ui-kit primitives as button
- **Calendar** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/calendar.tsx` — re-exports ui-kit primitives as calendar
- **Card** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/card.tsx` — re-exports ui-kit primitives as card
- **Carousel** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/carousel.tsx` — re-exports ui-kit primitives as carousel
- **Chart** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/chart.tsx` — re-exports ui-kit primitives as chart
- **Checkbox** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/checkbox.tsx` — re-exports ui-kit primitives as checkbox
- **Collapsible** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/collapsible.tsx` — re-exports ui-kit primitives as collapsible
- **Command** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/command.tsx` — re-exports ui-kit primitives as command
- **ContextMenu** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/context-menu.tsx` — re-exports ui-kit primitives as context-menu
- **Dialog** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/dialog.tsx` — re-exports ui-kit primitives as dialog
- **Drawer** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/drawer.tsx` — re-exports ui-kit primitives as drawer
- **DropdownMenu** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/dropdown-menu.tsx` — re-exports ui-kit primitives as dropdown-menu
- **Form** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/form.tsx` — re-exports ui-kit primitives as form
- **HoverCard** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/hover-card.tsx` — re-exports ui-kit primitives as hover-card
- **InputOTP** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/input-otp.tsx` — re-exports ui-kit primitives as input-otp

<!-- bucket 0138 -->

#### tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui

All 24 files below are one-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`) providing shadcn/ui-style local names for the shared ui-kit primitives; each is listed tersely.

- **Input** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/input.tsx` — re-exports ui-kit primitives as `input` _(mirror/variant copy)_
- **Label** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/label.tsx` — re-exports ui-kit primitives as `label` _(mirror/variant copy)_
- **Menubar** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/menubar.tsx` — re-exports ui-kit primitives as `menubar` _(mirror/variant copy)_
- **NavigationMenu** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/navigation-menu.tsx` — re-exports ui-kit primitives as `navigation-menu` _(mirror/variant copy)_
- **Pagination** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/pagination.tsx` — re-exports ui-kit primitives as `pagination` _(mirror/variant copy)_
- **Popover** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/popover.tsx` — re-exports ui-kit primitives as `popover` _(mirror/variant copy)_
- **Progress** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/progress.tsx` — re-exports ui-kit primitives as `progress` _(mirror/variant copy)_
- **RadioGroup** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/radio-group.tsx` — re-exports ui-kit primitives as `radio-group` _(mirror/variant copy)_
- **Resizable** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/resizable.tsx` — re-exports ui-kit primitives as `resizable` _(mirror/variant copy)_
- **ScrollArea** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/scroll-area.tsx` — re-exports ui-kit primitives as `scroll-area` _(mirror/variant copy)_
- **Select** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/select.tsx` — re-exports ui-kit primitives as `select` _(mirror/variant copy)_
- **Separator** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/separator.tsx` — re-exports ui-kit primitives as `separator` _(mirror/variant copy)_
- **Sheet** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/sheet.tsx` — re-exports ui-kit primitives as `sheet` _(mirror/variant copy)_
- **Sidebar** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/sidebar.tsx` — re-exports ui-kit primitives as `sidebar` _(mirror/variant copy)_
- **Skeleton** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/skeleton.tsx` — re-exports ui-kit primitives as `skeleton` _(mirror/variant copy)_
- **Slider** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/slider.tsx` — re-exports ui-kit primitives as `slider` _(mirror/variant copy)_
- **Sonner** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/sonner.tsx` — re-exports ui-kit primitives as `sonner` toast _(mirror/variant copy)_
- **Switch** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/switch.tsx` — re-exports ui-kit primitives as `switch` _(mirror/variant copy)_
- **Table** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/table.tsx` — re-exports ui-kit primitives as `table` _(mirror/variant copy)_
- **Tabs** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/tabs.tsx` — re-exports ui-kit primitives as `tabs` _(mirror/variant copy)_
- **Textarea** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/textarea.tsx` — re-exports ui-kit primitives as `textarea` _(mirror/variant copy)_
- **ToggleGroup** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/toggle-group.tsx` — re-exports ui-kit primitives as `toggle-group` _(mirror/variant copy)_
- **Toggle** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/toggle.tsx` — re-exports ui-kit primitives as `toggle` _(mirror/variant copy)_
- **Tooltip** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ui/tooltip.tsx` — re-exports ui-kit primitives as `tooltip` _(mirror/variant copy)_

#### tool/roadmap/editor-workbench/Custom Suit Designer Tool/src

### main.tsx (entry point)
- **Path:** `tool/roadmap/editor-workbench/Custom Suit Designer Tool/src/main.tsx`
- **Kind:** util-with-jsx
- **Purpose:** App bootstrap; mounts the root `App` component into `#root` via React 18 `createRoot`, and imports the site's compiled design-system stylesheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `App` (`./App.tsx`), design_system stylesheet import
