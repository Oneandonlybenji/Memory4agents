<!-- bucket 0122 -->

#### tool/game/Game - Auction/src/components/ui

All twelve files below are identical one-line re-export shims pointing at the shared kit; listed tersely.

- **sheet** `tool/game/Game - Auction/src/components/ui/sheet.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **sidebar** `tool/game/Game - Auction/src/components/ui/sidebar.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **skeleton** `tool/game/Game - Auction/src/components/ui/skeleton.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **slider** `tool/game/Game - Auction/src/components/ui/slider.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **sonner** `tool/game/Game - Auction/src/components/ui/sonner.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **switch** `tool/game/Game - Auction/src/components/ui/switch.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **table** `tool/game/Game - Auction/src/components/ui/table.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **tabs** `tool/game/Game - Auction/src/components/ui/tabs.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **textarea** `tool/game/Game - Auction/src/components/ui/textarea.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **toggle-group** `tool/game/Game - Auction/src/components/ui/toggle-group.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **toggle** `tool/game/Game - Auction/src/components/ui/toggle.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **tooltip** `tool/game/Game - Auction/src/components/ui/tooltip.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_

#### tool/game/Game - Auction/src (entry point)

### main.tsx (Auction entry)
- **Path:** `tool/game/Game - Auction/src/main.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Vite/React entry point that mounts `<App />` into `#root` and imports the game's compiled design-system stylesheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `App` (local), `react-dom/client`

#### tool/game/Game - Loadout/src

### App (Loadout)
- **Path:** `tool/game/Game - Loadout/src/App.tsx`
- **Kind:** react
- **Purpose:** Root app component that wraps the loadout/inventory game UI in a react-dnd `DndProvider` (HTML5 backend) and renders the `InventorySystem`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `DndProvider`/`HTML5Backend` (react-dnd), `InventorySystem` (local)

### DraggableItem
- **Path:** `tool/game/Game - Loadout/src/components/DraggableItem.tsx`
- **Kind:** react
- **Purpose:** Renders a single draggable inventory item using react-dnd's `useDrag`, calling `onSelect` when clicked.
- **Props:** `{ item: InventoryItem; onSelect: (item: InventoryItem | null) => void }`
- **Variants/State:** local `isDragging` drag state
- **Uses:** `useDrag` (react-dnd), `InventoryItem` type

### EquipmentSlots
- **Path:** `tool/game/Game - Loadout/src/components/EquipmentSlots.tsx`
- **Kind:** react
- **Purpose:** Renders the set of equipment drop slots (weapon/armor etc.) backed by `InventorySlot`, forwarding drop and select events.
- **Props:** `{ items: Map<string, InventoryItem>; onDrop: (item: InventoryItem, position: GridPosition, slotType?: string) => void; onSelectItem: (...) => void }`
- **Variants/State:** —
- **Uses:** `InventorySlot` (local)

### InventoryGrid
- **Path:** `tool/game/Game - Loadout/src/components/InventoryGrid.tsx`
- **Kind:** react
- **Purpose:** Renders the grid of general inventory slots, delegating each cell to `InventorySlot`.
- **Props:** `{ items: Map<string, InventoryItem>; onDrop: (item: InventoryItem, position: GridPosition) => void; onSelectItem: (item: InventoryItem | null) => void }`
- **Variants/State:** —
- **Uses:** `InventorySlot` (local)

### InventorySlot
- **Path:** `tool/game/Game - Loadout/src/components/InventorySlot.tsx`
- **Kind:** react
- **Purpose:** Single droppable grid cell using react-dnd's `useDrop`; renders a `DraggableItem` if occupied.
- **Props:** `{ position: GridPosition; item?: InventoryItem; onDrop: (item: InventoryItem, position: GridPosition) => void; ... }`
- **Variants/State:** drop-hover state via `useDrop`
- **Uses:** `DraggableItem` (local), `useDrop` (react-dnd)

### InventorySystem
- **Path:** `tool/game/Game - Loadout/src/components/InventorySystem.tsx`
- **Kind:** react
- **Purpose:** Top-level orchestrator composing `StatsPanel`, `ItemBar`, `EquipmentSlots`, and `Overview` into the full loadout/inventory screen, owning selection and item state.
- **Props:** `none` (or minimal; reads from `INITIAL_ITEMS`)
- **Variants/State:** selected item, equipped/inventory item maps (useState)
- **Uses:** `StatsPanel`, `ItemBar`, `EquipmentSlots`, `Overview` (local)

### ItemBar
- **Path:** `tool/game/Game - Loadout/src/components/ItemBar.tsx`
- **Kind:** react
- **Purpose:** Horizontal bar listing available inventory items as `DraggableItem`s, forwarding selection.
- **Props:** `{ items: InventoryItem[]; onSelectItem: (item: InventoryItem | null) => void }`
- **Variants/State:** —
- **Uses:** `DraggableItem` (local)

### Overview
- **Path:** `tool/game/Game - Loadout/src/components/Overview.tsx`
- **Kind:** react
- **Purpose:** Summarizes equipped items, computing aggregate stats (e.g. total damage) from the equipped item map.
- **Props:** `{ items: Map<string, InventoryItem> }`
- **Variants/State:** —
- **Uses:** —

### StatsPanel
- **Path:** `tool/game/Game - Loadout/src/components/StatsPanel.tsx`
- **Kind:** react
- **Purpose:** Detail panel showing the currently selected item's stats with a remove-from-inventory action.
- **Props:** `{ item: InventoryItem | null; onRemoveFromInventory: (item: InventoryItem) => void }`
- **Variants/State:** —
- **Uses:** `Button`, `Badge` (`@wa-aas/ui-kit/primitives`), `Trash2` (lucide-react)

### ImageWithFallback
- **Path:** `tool/game/Game - Loadout/src/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** Figma-import helper `<img>` wrapper that swaps to a baked-in placeholder SVG data URI if the source image fails to load.
- **Props:** standard `<img>` props (`src`, `alt`, etc.)
- **Variants/State:** local error state (useState) toggling fallback src
- **Uses:** —

#### tool/game/Game - Loadout/src/components/ui

All twelve files below are identical one-line re-export shims pointing at the shared kit; listed tersely.

- **accordion** `tool/game/Game - Loadout/src/components/ui/accordion.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **alert-dialog** `tool/game/Game - Loadout/src/components/ui/alert-dialog.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **alert** `tool/game/Game - Loadout/src/components/ui/alert.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **aspect-ratio** `tool/game/Game - Loadout/src/components/ui/aspect-ratio.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **avatar** `tool/game/Game - Loadout/src/components/ui/avatar.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **badge** `tool/game/Game - Loadout/src/components/ui/badge.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **breadcrumb** `tool/game/Game - Loadout/src/components/ui/breadcrumb.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **button** `tool/game/Game - Loadout/src/components/ui/button.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **calendar** `tool/game/Game - Loadout/src/components/ui/calendar.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **card** `tool/game/Game - Loadout/src/components/ui/card.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **carousel** `tool/game/Game - Loadout/src/components/ui/carousel.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **chart** `tool/game/Game - Loadout/src/components/ui/chart.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **checkbox** `tool/game/Game - Loadout/src/components/ui/checkbox.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **collapsible** `tool/game/Game - Loadout/src/components/ui/collapsible.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **command** `tool/game/Game - Loadout/src/components/ui/command.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **context-menu** `tool/game/Game - Loadout/src/components/ui/context-menu.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
- **dialog** `tool/game/Game - Loadout/src/components/ui/dialog.tsx` — re-exports `@wa-aas/ui-kit/primitives` _(mirror/variant copy)_
