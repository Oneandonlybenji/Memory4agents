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
