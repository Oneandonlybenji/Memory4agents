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
