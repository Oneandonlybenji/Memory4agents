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
