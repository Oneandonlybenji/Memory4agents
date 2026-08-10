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
