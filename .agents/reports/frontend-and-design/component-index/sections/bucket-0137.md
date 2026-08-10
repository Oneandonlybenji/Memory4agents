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
