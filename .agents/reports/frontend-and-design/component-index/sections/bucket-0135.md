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
