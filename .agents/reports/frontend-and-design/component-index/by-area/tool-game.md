# Component index — `tool/game`

_296 source files across 8 bucket(s); 237 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0121 -->

#### tool/game/Game - Auction/src

### App
- **Path:** `tool/game/Game - Auction/src/App.tsx`
- **Kind:** page-level
- **Purpose:** Top-level Auction House page: search bar, filter sidebar, per-category tabs of auction items, player wallet, and bid dialog; owns filtering/bid/buyout state and toast notifications.
- **Props:** `none` (default export, root App component)
- **Variants/State:** local state for items, selected item, bid dialog open, search query, show-filters toggle, and a filters object (category/faction/class/race/rarity/price range)
- **Uses:** `AuctionItem`, `BidDialog`, `FilterPanel`, `PlayerWallet`, `@wa-aas/ui-kit/primitives` (Input, Button, Tabs*, Toaster), lucide-react icons, `sonner` toast

### AuctionItem
- **Path:** `tool/game/Game - Auction/src/components/AuctionItem.tsx`
- **Kind:** react
- **Purpose:** Card displaying one auction listing (image, name, rarity, stats, seller/faction, time remaining, bid count, current bid/buyout) with Bid and Buyout action buttons.
- **Props:** `{ item: AuctionItemType; onBid: (item) => void; onBuyout: (item) => void }`
- **Variants/State:** none (stateless); conditional sections for stats/class/quantity/speed/location/energy/buyout
- **Uses:** `@wa-aas/ui-kit/primitives` (Card, CardContent, CardFooter, Badge, Button), local `ImageWithFallback`, lucide-react icons

### BidDialog
- **Path:** `tool/game/Game - Auction/src/components/BidDialog.tsx`
- **Kind:** react
- **Purpose:** Modal for placing a bid on an auction item; tabs between a bid form (gold/silver/crystals inputs, min-bid calc, wallet display) and item detail info.
- **Props:** `{ item: AuctionItem | null; open: boolean; onClose: () => void; onSubmit: (itemId, amount) => void; playerWallet: Currency }`
- **Variants/State:** local gold/silver/crystals input state; tabs "bid" | "info"
- **Uses:** `@wa-aas/ui-kit/primitives` (Dialog*, Button, Input, Label, Tabs*)

### FilterPanel
- **Path:** `tool/game/Game - Auction/src/components/FilterPanel.tsx`
- **Kind:** react
- **Purpose:** Accordion of checkbox filter groups (category, rarity, faction, class, race) plus min/max gold price inputs; calls back with an updated filters object.
- **Props:** `{ filters: {categories, factions, classes, races, rarities, priceRange}; onFilterChange: (filters) => void }`
- **Variants/State:** none local; accordion defaultValue opens category/rarity/faction sections
- **Uses:** `@wa-aas/ui-kit/primitives` (Label, Checkbox, Input, Accordion*)

### PlayerWallet
- **Path:** `tool/game/Game - Auction/src/components/PlayerWallet.tsx`
- **Kind:** react
- **Purpose:** Card summarizing the player (avatar icon, name, race/class, faction badge) and their gold/silver/crystal wallet balances.
- **Props:** `{ player: PlayerData }`
- **Variants/State:** — (stateless)
- **Uses:** `@wa-aas/ui-kit/primitives` (Card, CardContent, Badge), lucide-react icons (Coins, Gem, User2)

### ImageWithFallback
- **Path:** `tool/game/Game - Auction/src/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps in a placeholder "broken image" SVG on load error, preserving the original src in `data-original-url`.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src, alt, style, className, ...rest)
- **Variants/State:** local `didError` boolean toggled on `onError`
- **Uses:** — (plain `<img>`/`<div>`)

#### tool/game/Game - Auction/src/components/ui (shadcn re-export shims)
All 26 files below are one-line re-export shims (`export * from "@wa-aas/ui-kit/primitives";`) providing shadcn-style local import paths for the shared ui-kit primitives; no local logic.

- **accordion** `tool/game/Game - Auction/src/components/ui/accordion.tsx` — re-exports Accordion primitives _(mirror/variant copy)_
- **alert-dialog** `tool/game/Game - Auction/src/components/ui/alert-dialog.tsx` — re-exports AlertDialog primitives _(mirror/variant copy)_
- **alert** `tool/game/Game - Auction/src/components/ui/alert.tsx` — re-exports Alert primitives _(mirror/variant copy)_
- **aspect-ratio** `tool/game/Game - Auction/src/components/ui/aspect-ratio.tsx` — re-exports AspectRatio primitive _(mirror/variant copy)_
- **avatar** `tool/game/Game - Auction/src/components/ui/avatar.tsx` — re-exports Avatar primitives _(mirror/variant copy)_
- **badge** `tool/game/Game - Auction/src/components/ui/badge.tsx` — re-exports Badge primitive _(mirror/variant copy)_
- **breadcrumb** `tool/game/Game - Auction/src/components/ui/breadcrumb.tsx` — re-exports Breadcrumb primitives _(mirror/variant copy)_
- **button** `tool/game/Game - Auction/src/components/ui/button.tsx` — re-exports Button primitive _(mirror/variant copy)_
- **calendar** `tool/game/Game - Auction/src/components/ui/calendar.tsx` — re-exports Calendar primitive _(mirror/variant copy)_
- **card** `tool/game/Game - Auction/src/components/ui/card.tsx` — re-exports Card primitives _(mirror/variant copy)_
- **carousel** `tool/game/Game - Auction/src/components/ui/carousel.tsx` — re-exports Carousel primitives _(mirror/variant copy)_
- **chart** `tool/game/Game - Auction/src/components/ui/chart.tsx` — re-exports Chart primitives _(mirror/variant copy)_
- **checkbox** `tool/game/Game - Auction/src/components/ui/checkbox.tsx` — re-exports Checkbox primitive _(mirror/variant copy)_
- **collapsible** `tool/game/Game - Auction/src/components/ui/collapsible.tsx` — re-exports Collapsible primitives _(mirror/variant copy)_
- **command** `tool/game/Game - Auction/src/components/ui/command.tsx` — re-exports Command palette primitives _(mirror/variant copy)_
- **context-menu** `tool/game/Game - Auction/src/components/ui/context-menu.tsx` — re-exports ContextMenu primitives _(mirror/variant copy)_
- **dialog** `tool/game/Game - Auction/src/components/ui/dialog.tsx` — re-exports Dialog primitives _(mirror/variant copy)_
- **drawer** `tool/game/Game - Auction/src/components/ui/drawer.tsx` — re-exports Drawer primitives _(mirror/variant copy)_
- **dropdown-menu** `tool/game/Game - Auction/src/components/ui/dropdown-menu.tsx` — re-exports DropdownMenu primitives _(mirror/variant copy)_
- **form** `tool/game/Game - Auction/src/components/ui/form.tsx` — re-exports Form primitives _(mirror/variant copy)_
- **hover-card** `tool/game/Game - Auction/src/components/ui/hover-card.tsx` — re-exports HoverCard primitives _(mirror/variant copy)_
- **input-otp** `tool/game/Game - Auction/src/components/ui/input-otp.tsx` — re-exports InputOTP primitives _(mirror/variant copy)_
- **input** `tool/game/Game - Auction/src/components/ui/input.tsx` — re-exports Input primitive _(mirror/variant copy)_
- **label** `tool/game/Game - Auction/src/components/ui/label.tsx` — re-exports Label primitive _(mirror/variant copy)_
- **menubar** `tool/game/Game - Auction/src/components/ui/menubar.tsx` — re-exports Menubar primitives _(mirror/variant copy)_
- **navigation-menu** `tool/game/Game - Auction/src/components/ui/navigation-menu.tsx` — re-exports NavigationMenu primitives _(mirror/variant copy)_
- **pagination** `tool/game/Game - Auction/src/components/ui/pagination.tsx` — re-exports Pagination primitives _(mirror/variant copy)_
- **popover** `tool/game/Game - Auction/src/components/ui/popover.tsx` — re-exports Popover primitives _(mirror/variant copy)_
- **progress** `tool/game/Game - Auction/src/components/ui/progress.tsx` — re-exports Progress primitive _(mirror/variant copy)_
- **radio-group** `tool/game/Game - Auction/src/components/ui/radio-group.tsx` — re-exports RadioGroup primitives _(mirror/variant copy)_
- **resizable** `tool/game/Game - Auction/src/components/ui/resizable.tsx` — re-exports Resizable panel primitives _(mirror/variant copy)_
- **scroll-area** `tool/game/Game - Auction/src/components/ui/scroll-area.tsx` — re-exports ScrollArea primitives _(mirror/variant copy)_
- **select** `tool/game/Game - Auction/src/components/ui/select.tsx` — re-exports Select primitives _(mirror/variant copy)_
- **separator** `tool/game/Game - Auction/src/components/ui/separator.tsx` — re-exports Separator primitive _(mirror/variant copy)_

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

<!-- bucket 0123 -->

#### tool/game/Game - Loadout/src/components/ui

All 29 files in this directory are one-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`) — local shadcn-style shims pointing at the shared ui-kit, not original implementations.

- **drawer** `tool/game/Game - Loadout/src/components/ui/drawer.tsx` — re-exports ui-kit drawer primitives _(mirror/variant copy)_
- **dropdown-menu** `tool/game/Game - Loadout/src/components/ui/dropdown-menu.tsx` — re-exports ui-kit dropdown-menu primitives _(mirror/variant copy)_
- **form** `tool/game/Game - Loadout/src/components/ui/form.tsx` — re-exports ui-kit form primitives _(mirror/variant copy)_
- **hover-card** `tool/game/Game - Loadout/src/components/ui/hover-card.tsx` — re-exports ui-kit hover-card primitives _(mirror/variant copy)_
- **input-otp** `tool/game/Game - Loadout/src/components/ui/input-otp.tsx` — re-exports ui-kit input-otp primitives _(mirror/variant copy)_
- **input** `tool/game/Game - Loadout/src/components/ui/input.tsx` — re-exports ui-kit input primitives _(mirror/variant copy)_
- **label** `tool/game/Game - Loadout/src/components/ui/label.tsx` — re-exports ui-kit label primitives _(mirror/variant copy)_
- **menubar** `tool/game/Game - Loadout/src/components/ui/menubar.tsx` — re-exports ui-kit menubar primitives _(mirror/variant copy)_
- **navigation-menu** `tool/game/Game - Loadout/src/components/ui/navigation-menu.tsx` — re-exports ui-kit navigation-menu primitives _(mirror/variant copy)_
- **pagination** `tool/game/Game - Loadout/src/components/ui/pagination.tsx` — re-exports ui-kit pagination primitives _(mirror/variant copy)_
- **popover** `tool/game/Game - Loadout/src/components/ui/popover.tsx` — re-exports ui-kit popover primitives _(mirror/variant copy)_
- **progress** `tool/game/Game - Loadout/src/components/ui/progress.tsx` — re-exports ui-kit progress primitives _(mirror/variant copy)_
- **radio-group** `tool/game/Game - Loadout/src/components/ui/radio-group.tsx` — re-exports ui-kit radio-group primitives _(mirror/variant copy)_
- **resizable** `tool/game/Game - Loadout/src/components/ui/resizable.tsx` — re-exports ui-kit resizable primitives _(mirror/variant copy)_
- **scroll-area** `tool/game/Game - Loadout/src/components/ui/scroll-area.tsx` — re-exports ui-kit scroll-area primitives _(mirror/variant copy)_
- **select** `tool/game/Game - Loadout/src/components/ui/select.tsx` — re-exports ui-kit select primitives _(mirror/variant copy)_
- **separator** `tool/game/Game - Loadout/src/components/ui/separator.tsx` — re-exports ui-kit separator primitives _(mirror/variant copy)_
- **sheet** `tool/game/Game - Loadout/src/components/ui/sheet.tsx` — re-exports ui-kit sheet primitives _(mirror/variant copy)_
- **sidebar** `tool/game/Game - Loadout/src/components/ui/sidebar.tsx` — re-exports ui-kit sidebar primitives _(mirror/variant copy)_
- **skeleton** `tool/game/Game - Loadout/src/components/ui/skeleton.tsx` — re-exports ui-kit skeleton primitives _(mirror/variant copy)_
- **slider** `tool/game/Game - Loadout/src/components/ui/slider.tsx` — re-exports ui-kit slider primitives _(mirror/variant copy)_
- **sonner** `tool/game/Game - Loadout/src/components/ui/sonner.tsx` — re-exports ui-kit sonner/toast primitives _(mirror/variant copy)_
- **switch** `tool/game/Game - Loadout/src/components/ui/switch.tsx` — re-exports ui-kit switch primitives _(mirror/variant copy)_
- **table** `tool/game/Game - Loadout/src/components/ui/table.tsx` — re-exports ui-kit table primitives _(mirror/variant copy)_
- **tabs** `tool/game/Game - Loadout/src/components/ui/tabs.tsx` — re-exports ui-kit tabs primitives _(mirror/variant copy)_
- **textarea** `tool/game/Game - Loadout/src/components/ui/textarea.tsx` — re-exports ui-kit textarea primitives _(mirror/variant copy)_
- **toggle-group** `tool/game/Game - Loadout/src/components/ui/toggle-group.tsx` — re-exports ui-kit toggle-group primitives _(mirror/variant copy)_
- **toggle** `tool/game/Game - Loadout/src/components/ui/toggle.tsx` — re-exports ui-kit toggle primitives _(mirror/variant copy)_
- **tooltip** `tool/game/Game - Loadout/src/components/ui/tooltip.tsx` — re-exports ui-kit tooltip primitives _(mirror/variant copy)_

#### tool/game/Game - Loadout/src

### main.tsx (entrypoint)
- **Path:** `tool/game/Game - Loadout/src/main.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Vite/React entrypoint; mounts `<App />` into `#root` and imports the roadmap-generated Loadout stylesheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `App`, `react-dom/client`

#### tool/game/Game - Map_ Inventory_ Guild/src

### App (default export)
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/App.tsx`
- **Kind:** page-level
- **Purpose:** Top-level game shell that switches between World Map, Equipment, Inventory, Guild, and Server Selection views; owns inventory/equipment/stats/resources state and equip/unequip/upgrade/cosmetic handlers.
- **Props:** `none` (default export, root component)
- **Variants/State:** `currentView: 'world'|'equipment'|'inventory'|'guild'|'server'`; `inventory`, `equippedItems`, `selectedItem`, `customizingItem`, `resources` local state.
- **Uses:** `InventoryGrid`, `EquipmentSlots`, `StatsPanel`, `ItemDetails`, `CharacterPreview`, `ItemCustomization`, `WorldMap`, `GuildPage`, `ServerSelection`, `EquipmentOverview`, `Button` (@wa-aas/ui-kit/primitives), lucide-react `ArrowLeft`.

### CharacterPreview
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/CharacterPreview.tsx`
- **Kind:** react
- **Purpose:** Small character card showing avatar, class name ("Warrior"), computed level, and an experience progress bar.
- **Props:** `{ stats: CharacterStats }`
- **Variants/State:** none (pure derived display; level computed from attack/defense/magic)
- **Uses:** lucide-react `User`

### EquipmentOverview
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/EquipmentOverview.tsx`
- **Kind:** react
- **Purpose:** Summary strip showing character avatar/level, computed gear score, equipped-slot progress bar, and a combat-stats mini grid (ATK/DEF/MAG/SPD).
- **Props:** `{ stats: CharacterStats; equippedCount: number; totalSlots: number; resources: { gold: number; materials: number } }`
- **Variants/State:** none (stateless)
- **Uses:** lucide-react `User`, `Shield`, `Swords`, `Sparkles`, `Zap`

### EquipmentSlots
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/EquipmentSlots.tsx`
- **Kind:** react
- **Purpose:** Renders the full 15-slot equipment layout (weapons, accessories, armor, special) in three columns, each slot showing an equipped `ItemCard` with an unequip button or an empty dashed placeholder; includes a set-bonus progress footer.
- **Props:** `{ equippedItems: Record<EquipmentSlot, InventoryItem | null>; onUnequip: (slot: EquipmentSlot) => void; onItemClick: (item: InventoryItem) => void }`
- **Variants/State:** none (all state lifted to parent); internal `slotLabels`/`slotIcons` lookup maps.
- **Uses:** `ItemCard`, lucide-react `X`, `Sword`, `Shield`, `User`, `Hand`

### GuildChat
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/GuildChat.tsx`
- **Kind:** react
- **Purpose:** Two-column guild chat panel: scrollable message list (auto-scrolls to newest via ref) plus a message-composer input, alongside a members/online-status side area.
- **Props:** `{ messages: ChatMessage[]; newMessage: string; onMessageChange: (message: string) => void; onSendMessage: () => void }`
- **Variants/State:** `messagesEndRef` for auto-scroll; Enter-to-send keyboard handling.
- **Uses:** `Button` (@wa-aas/ui-kit/primitives), `ChatMessage` type from `GuildPage`, lucide-react `Send`

### GuildInfo
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/GuildInfo.tsx`
- **Kind:** react
- **Purpose:** "About the Guild" overview tab — description, founding date, member/level stats, and an achievements list with locked/unlocked states.
- **Props:** `{ guildInfo: { name, level, memberCount, maxMembers, description, founded, totalContribution, achievements: Array<{ id, name, description, unlocked }> } }`
- **Variants/State:** none (stateless; derives `levelProgress`)
- **Uses:** lucide-react `Trophy`, `Calendar`, `Users`, `TrendingUp`, `CheckCircle`, `Lock`

### GuildMembersList
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/GuildMembersList.tsx`
- **Kind:** react
- **Purpose:** Roster list of guild members sorted by role (leader/officer/member), each row showing role icon/color, name, level, online status, and contribution.
- **Props:** `{ members: GuildMember[] }`
- **Variants/State:** role-based styling via `roleIcons`/`roleColors`/`roleNames` lookup maps.
- **Uses:** `GuildMember` type from `GuildPage`, lucide-react `Crown`, `Shield`, `User`, `Circle`

### GuildPage
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/GuildPage.tsx`
- **Kind:** react
- **Purpose:** Tabbed guild hub (Overview/Members/Chat/Vault) with a back button; owns mock guild member/chat-message data and message-send handling; also exports the shared `GuildMember`/`ChatMessage` types used by sibling components.
- **Props:** `{ onBack: () => void }`
- **Variants/State:** `selectedTab` ('overview' default), `members`, `chatMessages`, `newMessage` local state; ships mock data (`mockGuildMembers`, `mockChatMessages`).
- **Uses:** `Button`, `Tabs`/`TabsContent`/`TabsList`/`TabsTrigger` (@wa-aas/ui-kit/primitives), `GuildMembersList`, `GuildChat`, `GuildVault`, `GuildInfo`, lucide-react icons (`ArrowLeft`, `Users`, `MessageSquare`, `Package`, `Trophy`, `Crown`, `Shield`, `Send`)

### GuildVault
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/GuildVault.tsx`
- **Kind:** react
- **Purpose:** Shared guild storage view — searchable/filterable grid of vault items (by rarity) with upload/download affordances and a selected-item detail panel; ships its own mock vault-item data.
- **Props:** `none` (self-contained, no external props)
- **Variants/State:** `vaultItems`, `selectedVaultItem`, `searchQuery`, `filterRarity` local state.
- **Uses:** `ItemCard`, `Button` (@wa-aas/ui-kit/primitives), lucide-react `Package`, `Upload`, `Download`, `Search`, `InventoryItem` type

### InventoryGrid
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/InventoryGrid.tsx`
- **Kind:** react
- **Purpose:** Scrollable 4-column grid of inventory `ItemCard`s (click to select, double-click to equip) padded out with empty placeholder slots for visual balance.
- **Props:** `{ items: InventoryItem[]; onItemClick: (item: InventoryItem) => void; onItemDoubleClick: (item: InventoryItem) => void; selectedItem: InventoryItem | null }`
- **Variants/State:** none (fully controlled by parent)
- **Uses:** `ItemCard`

<!-- bucket 0124 -->

#### tool/game/Game - Map_ Inventory_ Guild/src/components

### ItemCard
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/ItemCard.tsx`
- **Kind:** react
- **Purpose:** Renders a single inventory-item square tile with a rarity-colored border/glow and a lucide icon based on the item's `icon` key.
- **Props:** `{ item: InventoryItem; onClick?: () => void; onDoubleClick?: () => void; isSelected?: boolean; size?: 'small' | 'medium' | 'large' }`
- **Variants/State:** size (small/medium/large), rarity-driven color/glow (common..legendary), selected ring state
- **Uses:** lucide-react icons; local `InventoryItem` type

### ItemCustomization
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/ItemCustomization.tsx`
- **Kind:** react
- **Purpose:** Modal dialog for upgrading an item's performance stats and applying cosmetic color/effect/pattern options, gated by gold/materials resources.
- **Props:** `{ item: InventoryItem; onClose: () => void; onApplyUpgrade: (itemId: string, upgradeId: string) => void; onApplyCosmetic: (itemId: string, category: string, value: string) => void; resources: { gold: number; materials: number } }`
- **Variants/State:** local `selectedTab` (performance/cosmetics); local subcomponents `UpgradeCard` and `CosmeticCustomizer`/`CosmeticOptionCard` manage afford/apply/selected states
- **Uses:** `@wa-aas/ui-kit/primitives` Button, Tabs/TabsContent/TabsList/TabsTrigger; lucide-react icons

### ItemDetails
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/ItemDetails.tsx`
- **Kind:** react
- **Purpose:** Detail panel showing an item's icon, rarity, base stats, applied upgrade bonuses, and a "Customize Item" action button.
- **Props:** `{ item: InventoryItem; onCustomize?: () => void }`
- **Variants/State:** —
- **Uses:** local `ItemCard`; `@wa-aas/ui-kit/primitives` Button; lucide-react icons

### ServerSelection
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/ServerSelection.tsx`
- **Kind:** react
- **Purpose:** Full-screen server/world-type picker (PvE/PvP/PvPvE) showing cards with population, difficulty, features, and a join flow with animated delay.
- **Props:** `{ onSelectServer: (serverType: 'pve' | 'pvp' | 'pvpve') => void }`
- **Variants/State:** local `selectedServer`/`hoveredServer` state; hardcoded `servers` data array with status (online/busy/full)
- **Uses:** `@wa-aas/ui-kit/primitives` Button; lucide-react icons

### StatsPanel
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/StatsPanel.tsx`
- **Kind:** react
- **Purpose:** Displays a character's stat bars (health, attack, defense, magic, speed, critical, stamina, resistance) plus derived Power/Toughness summary tiles.
- **Props:** `{ stats: CharacterStats }`
- **Variants/State:** per-stat icon/color mapping; progress bars scaled to max value
- **Uses:** lucide-react icons; local `CharacterStats` type

### WorldMap
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/WorldMap.tsx`
- **Kind:** react
- **Purpose:** Explorable world-map screen with quick-action buttons (inventory, guild, server select), a decorative grid map with location markers/tooltips, and side panels for active quests and character info.
- **Props:** `{ onOpenInventory: () => void; onOpenGuild: () => void; onOpenServerSelection?: () => void }`
- **Variants/State:** hardcoded `locations` array with unlocked/locked state
- **Uses:** `@wa-aas/ui-kit/primitives` Button; lucide-react icons

### ImageWithFallback
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps to a built-in inline SVG "broken image" placeholder on load error.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src, alt, style, className, ...rest)
- **Variants/State:** local `didError` state
- **Uses:** —

#### tool/game/Game - Map_ Inventory_ Guild/src/components/ui (shadcn re-export shims)

All of the following files are one-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`) that alias the classic shadcn/ui `components/ui/*` import paths onto the shared `@wa-aas/ui-kit` primitives package — no component logic of their own.

- **accordion** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/accordion.tsx` — re-exports ui-kit primitives under shadcn accordion path _(mirror/variant copy)_
- **alert-dialog** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/alert-dialog.tsx` — re-exports ui-kit primitives under shadcn alert-dialog path _(mirror/variant copy)_
- **alert** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/alert.tsx` — re-exports ui-kit primitives under shadcn alert path _(mirror/variant copy)_
- **aspect-ratio** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/aspect-ratio.tsx` — re-exports ui-kit primitives under shadcn aspect-ratio path _(mirror/variant copy)_
- **avatar** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/avatar.tsx` — re-exports ui-kit primitives under shadcn avatar path _(mirror/variant copy)_
- **badge** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/badge.tsx` — re-exports ui-kit primitives under shadcn badge path _(mirror/variant copy)_
- **breadcrumb** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/breadcrumb.tsx` — re-exports ui-kit primitives under shadcn breadcrumb path _(mirror/variant copy)_
- **button** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/button.tsx` — re-exports ui-kit primitives under shadcn button path _(mirror/variant copy)_
- **calendar** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/calendar.tsx` — re-exports ui-kit primitives under shadcn calendar path _(mirror/variant copy)_
- **card** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/card.tsx` — re-exports ui-kit primitives under shadcn card path _(mirror/variant copy)_
- **carousel** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/carousel.tsx` — re-exports ui-kit primitives under shadcn carousel path _(mirror/variant copy)_
- **chart** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/chart.tsx` — re-exports ui-kit primitives under shadcn chart path _(mirror/variant copy)_
- **checkbox** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/checkbox.tsx` — re-exports ui-kit primitives under shadcn checkbox path _(mirror/variant copy)_
- **collapsible** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/collapsible.tsx` — re-exports ui-kit primitives under shadcn collapsible path _(mirror/variant copy)_
- **command** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/command.tsx` — re-exports ui-kit primitives under shadcn command path _(mirror/variant copy)_
- **context-menu** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/context-menu.tsx` — re-exports ui-kit primitives under shadcn context-menu path _(mirror/variant copy)_
- **dialog** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/dialog.tsx` — re-exports ui-kit primitives under shadcn dialog path _(mirror/variant copy)_
- **drawer** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/drawer.tsx` — re-exports ui-kit primitives under shadcn drawer path _(mirror/variant copy)_
- **dropdown-menu** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/dropdown-menu.tsx` — re-exports ui-kit primitives under shadcn dropdown-menu path _(mirror/variant copy)_
- **form** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/form.tsx` — re-exports ui-kit primitives under shadcn form path _(mirror/variant copy)_
- **hover-card** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/hover-card.tsx` — re-exports ui-kit primitives under shadcn hover-card path _(mirror/variant copy)_
- **input-otp** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/input-otp.tsx` — re-exports ui-kit primitives under shadcn input-otp path _(mirror/variant copy)_
- **input** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/input.tsx` — re-exports ui-kit primitives under shadcn input path _(mirror/variant copy)_
- **label** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/label.tsx` — re-exports ui-kit primitives under shadcn label path _(mirror/variant copy)_
- **menubar** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/menubar.tsx` — re-exports ui-kit primitives under shadcn menubar path _(mirror/variant copy)_
- **navigation-menu** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/navigation-menu.tsx` — re-exports ui-kit primitives under shadcn navigation-menu path _(mirror/variant copy)_
- **pagination** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/pagination.tsx` — re-exports ui-kit primitives under shadcn pagination path _(mirror/variant copy)_
- **popover** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/popover.tsx` — re-exports ui-kit primitives under shadcn popover path _(mirror/variant copy)_
- **progress** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/progress.tsx` — re-exports ui-kit primitives under shadcn progress path _(mirror/variant copy)_
- **radio-group** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/radio-group.tsx` — re-exports ui-kit primitives under shadcn radio-group path _(mirror/variant copy)_
- **resizable** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/resizable.tsx` — re-exports ui-kit primitives under shadcn resizable path _(mirror/variant copy)_
- **scroll-area** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/scroll-area.tsx` — re-exports ui-kit primitives under shadcn scroll-area path _(mirror/variant copy)_
- **select** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/select.tsx` — re-exports ui-kit primitives under shadcn select path _(mirror/variant copy)_

<!-- bucket 0125 -->

#### tool/game/Game - Map_ Inventory_ Guild/src

### separator.tsx / sheet.tsx / sidebar.tsx / skeleton.tsx / slider.tsx / sonner.tsx / switch.tsx / table.tsx / tabs.tsx / textarea.tsx / toggle-group.tsx / toggle.tsx / tooltip.tsx (ui re-export stubs)
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/components/ui/{separator,sheet,sidebar,skeleton,slider,sonner,switch,table,tabs,textarea,toggle-group,toggle,tooltip}.tsx`
- **Kind:** react
- **Purpose:** Each file is a one-line barrel: `export * from "@wa-aas/ui-kit/primitives";` — re-exports the shared design-system primitive under the shadcn-style local filename so app code can import from `./components/ui/<name>`.
- **Props:** n/a (re-export only)
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### App (main.tsx entry)
- **Path:** `tool/game/Game - Map_ Inventory_ Guild/src/main.tsx`
- **Kind:** react
- **Purpose:** Vite/React entry point; mounts `<App />` into `#root` and imports the game's compiled stylesheet.
- **Props:** none
- **Variants/State:** —
- **Uses:** `./App.tsx`, roadmap-scoped `style/index.css`

#### tool/game/Game - Vehicle/src/app (ui re-export stubs)

### accordion.tsx / alert-dialog.tsx / alert.tsx / aspect-ratio.tsx / avatar.tsx / badge.tsx / breadcrumb.tsx / button.tsx / calendar.tsx / card.tsx / carousel.tsx / chart.tsx / checkbox.tsx / collapsible.tsx / command.tsx / context-menu.tsx / dialog.tsx
- **Path:** `tool/game/Game - Vehicle/src/app/components/ui/{accordion,alert-dialog,alert,aspect-ratio,avatar,badge,breadcrumb,button,calendar,card,carousel,chart,checkbox,collapsible,command,context-menu,dialog}.tsx`
- **Kind:** react
- **Purpose:** One-line barrels: `export * from "@wa-aas/ui-kit/primitives";` — same shadcn-local-name-to-shared-primitive re-export pattern as the Guild tool above.
- **Props:** n/a (re-export only)
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### App
- **Path:** `tool/game/Game - Vehicle/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Top-level screen router/state owner for the vehicle-selection racing game prototype. Holds the vehicle/achievement data, screen-switch state (customization, course selection, racing), and renders the vehicle-select grid with a 3D preview, vehicle card grid, and achievements panel, plus Back/Customize/Start-Race actions.
- **Props:** none (default export, root screen)
- **Variants/State:** local state: `selectedVehicleId`, `showCustomization`, `showCourseSelection`, `showRacingGame`, `selectedCourseId`, `credits`; conditionally renders `RacingGame`, `CourseSelectionScreen`, or `CustomizationScreen` based on state.
- **Uses:** `VehicleCard`, `Vehicle3DPreview`, `AchievementsPanel`, `CustomizationScreen`, `CourseSelectionScreen`, `RacingGame`, `Button` (ui-kit primitives), `motion/react`, `lucide-react`

### AchievementBadge
- **Path:** `tool/game/Game - Vehicle/src/app/components/AchievementBadge.tsx`
- **Kind:** react
- **Purpose:** Renders a single achievement card with icon, name, unlocked badge, description, and (if locked) an animated progress bar.
- **Props:** `{ achievement: Achievement }` where `Achievement = { id: string; name: string; description: string; icon: "trophy"|"target"|"flag"|"star"|"zap"|"award"; isUnlocked: boolean; progress?: number; maxProgress?: number } ` (interface also exported from this file)
- **Variants/State:** unlocked vs locked visual treatment (glow/gradient vs muted); progress bar only shown when locked and progress/maxProgress defined.
- **Uses:** `Badge` (ui-kit primitives), `motion/react`, `lucide-react` icon map

### AchievementsPanel
- **Path:** `tool/game/Game - Vehicle/src/app/components/AchievementsPanel.tsx`
- **Kind:** react
- **Purpose:** Sidebar panel listing all achievements with an overall completion percentage/progress bar header, rendering an `AchievementBadge` per item in a scrollable list.
- **Props:** `{ achievements: Achievement[] }`
- **Variants/State:** computes unlocked/total counts and overall % locally (no internal state, pure derived render); staggered entrance animation per item.
- **Uses:** `AchievementBadge`, `motion/react`, `lucide-react` (Trophy)

### CourseSelectionScreen
- **Path:** `tool/game/Game - Vehicle/src/app/components/CourseSelectionScreen.tsx`
- **Kind:** react
- **Purpose:** Full-screen course picker shown after choosing a vehicle; lists race courses (difficulty, length, laps, rewards, lock state) and lets the player start a race on an unlocked course. Also defines a `CourseCard` sub-component.
- **Props:** `CourseSelectionScreenProps` (vehicle context + `onBack`/`onStartRace`-style callbacks — see local `Course`/`Vehicle` interfaces in file for full field list)
- **Variants/State:** internal selection/hover state for course cards; locked vs unlocked course rendering; weather/track-type badges.
- **Uses:** `ImageWithFallback`, `Button`, `Badge` (ui-kit primitives), `motion/react` (incl. `AnimatePresence`), `lucide-react`

### CustomizationScreen
- **Path:** `tool/game/Game - Vehicle/src/app/components/CustomizationScreen.tsx`
- **Kind:** react
- **Purpose:** Vehicle customization/garage screen — tabbed UI (paint/decals/wheels/spoiler + performance upgrades) letting the player spend credits on cosmetic and stat upgrades. Also defines `StatBar`, `ColorOption`, `CosmeticOption`, and `UpgradeCard` sub-components.
- **Props:** `{ vehicle: Vehicle; onBack: () => void; credits: number }` (`CustomizationScreenProps`)
- **Variants/State:** tab state via `Tabs`/`TabsContent`/`TabsList`/`TabsTrigger`; per-option locked/unlocked/owned state.
- **Uses:** `ImageWithFallback`, `Button`, `Badge`, `Tabs*` (ui-kit primitives), `motion/react`, `lucide-react`

### RacingGame
- **Path:** `tool/game/Game - Vehicle/src/app/components/RacingGame.tsx`
- **Kind:** react
- **Purpose:** The actual pseudo-3D racing gameplay screen (canvas/road-segment based driving sim) with lap tracking, HUD (speed/time/position), and exit-to-menu control.
- **Props:** `{ courseName: string; courseId: string; vehicleName: string; totalLaps: number; onExit: () => void }` (`RacingGameProps`)
- **Variants/State:** heavy local state/refs for game loop (car position/speed, road segments, timers) via `useState`/`useEffect`/`useRef`/`useCallback`; race-complete/results overlay.
- **Uses:** `Button`, `Badge` (ui-kit primitives), `motion/react` (incl. `AnimatePresence`), `lucide-react`

### Vehicle3DPreview
- **Path:** `tool/game/Game - Vehicle/src/app/components/Vehicle3DPreview.tsx`
- **Kind:** react
- **Purpose:** Drag-to-rotate (mouse/touch) pseudo-3D showcase of the selected vehicle image with an auto-rotate button and a locked-state overlay.
- **Props:** `{ name: string; type: string; imageUrl: string; isLocked?: boolean; unlockRequirement?: string }`
- **Variants/State:** `rotationY`, `isDragging` local state; drag handlers for mouse and touch; locked overlay variant.
- **Uses:** `ImageWithFallback`, `Button` (ui-kit primitives), `motion/react`, `lucide-react`

### VehicleCard
- **Path:** `tool/game/Game - Vehicle/src/app/components/VehicleCard.tsx`
- **Kind:** react
- **Purpose:** Selectable grid card for a vehicle showing image, type badge, and animated speed/acceleration/handling stat bars (via local `StatBar` sub-component); shows a lock overlay when locked and a "SELECTED" pill when active.
- **Props:** `{ name: string; type: string; imageUrl: string; stats: { speed: number; acceleration: number; handling: number }; isLocked?: boolean; unlockRequirement?: string; isSelected: boolean; onClick: () => void }`
- **Variants/State:** selected / locked / default hover-tap animation variants.
- **Uses:** `ImageWithFallback`, `Badge` (ui-kit primitives), `motion/react`, `lucide-react`

### ImageWithFallback
- **Path:** `tool/game/Game - Vehicle/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** Generic `<img>` wrapper (Figma-import convention) that swaps to an inline base64 SVG "broken image" placeholder on load error.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src/alt/style/className plus passthrough rest props)
- **Variants/State:** local `didError` state toggling error-placeholder rendering.
- **Uses:** —

<!-- bucket 0126 -->

#### tool/game/Game - Vehicle/src/app/components/ui (shadcn-style barrel re-exports)

All 29 files below are one-line barrel modules (`export * from "@wa-aas/ui-kit/primitives";`) re-exporting the shared UI kit under a shadcn-style local filename; none contain component logic locally.

- **Drawer** `tool/game/Game - Vehicle/src/app/components/ui/drawer.tsx` — re-exports ui-kit primitives as `drawer` _(mirror/variant copy)_
- **DropdownMenu** `tool/game/Game - Vehicle/src/app/components/ui/dropdown-menu.tsx` — re-exports ui-kit primitives as `dropdown-menu` _(mirror/variant copy)_
- **Form** `tool/game/Game - Vehicle/src/app/components/ui/form.tsx` — re-exports ui-kit primitives as `form` _(mirror/variant copy)_
- **HoverCard** `tool/game/Game - Vehicle/src/app/components/ui/hover-card.tsx` — re-exports ui-kit primitives as `hover-card` _(mirror/variant copy)_
- **InputOTP** `tool/game/Game - Vehicle/src/app/components/ui/input-otp.tsx` — re-exports ui-kit primitives as `input-otp` _(mirror/variant copy)_
- **Input** `tool/game/Game - Vehicle/src/app/components/ui/input.tsx` — re-exports ui-kit primitives as `input` _(mirror/variant copy)_
- **Label** `tool/game/Game - Vehicle/src/app/components/ui/label.tsx` — re-exports ui-kit primitives as `label` _(mirror/variant copy)_
- **Menubar** `tool/game/Game - Vehicle/src/app/components/ui/menubar.tsx` — re-exports ui-kit primitives as `menubar` _(mirror/variant copy)_
- **NavigationMenu** `tool/game/Game - Vehicle/src/app/components/ui/navigation-menu.tsx` — re-exports ui-kit primitives as `navigation-menu` _(mirror/variant copy)_
- **Pagination** `tool/game/Game - Vehicle/src/app/components/ui/pagination.tsx` — re-exports ui-kit primitives as `pagination` _(mirror/variant copy)_
- **Popover** `tool/game/Game - Vehicle/src/app/components/ui/popover.tsx` — re-exports ui-kit primitives as `popover` _(mirror/variant copy)_
- **Progress** `tool/game/Game - Vehicle/src/app/components/ui/progress.tsx` — re-exports ui-kit primitives as `progress` _(mirror/variant copy)_
- **RadioGroup** `tool/game/Game - Vehicle/src/app/components/ui/radio-group.tsx` — re-exports ui-kit primitives as `radio-group` _(mirror/variant copy)_
- **Resizable** `tool/game/Game - Vehicle/src/app/components/ui/resizable.tsx` — re-exports ui-kit primitives as `resizable` _(mirror/variant copy)_
- **ScrollArea** `tool/game/Game - Vehicle/src/app/components/ui/scroll-area.tsx` — re-exports ui-kit primitives as `scroll-area` _(mirror/variant copy)_
- **Select** `tool/game/Game - Vehicle/src/app/components/ui/select.tsx` — re-exports ui-kit primitives as `select` _(mirror/variant copy)_
- **Separator** `tool/game/Game - Vehicle/src/app/components/ui/separator.tsx` — re-exports ui-kit primitives as `separator` _(mirror/variant copy)_
- **Sheet** `tool/game/Game - Vehicle/src/app/components/ui/sheet.tsx` — re-exports ui-kit primitives as `sheet` _(mirror/variant copy)_
- **Sidebar** `tool/game/Game - Vehicle/src/app/components/ui/sidebar.tsx` — re-exports ui-kit primitives as `sidebar` _(mirror/variant copy)_
- **Skeleton** `tool/game/Game - Vehicle/src/app/components/ui/skeleton.tsx` — re-exports ui-kit primitives as `skeleton` _(mirror/variant copy)_
- **Slider** `tool/game/Game - Vehicle/src/app/components/ui/slider.tsx` — re-exports ui-kit primitives as `slider` _(mirror/variant copy)_
- **Sonner** `tool/game/Game - Vehicle/src/app/components/ui/sonner.tsx` — re-exports ui-kit primitives as `sonner` toast _(mirror/variant copy)_
- **Switch** `tool/game/Game - Vehicle/src/app/components/ui/switch.tsx` — re-exports ui-kit primitives as `switch` _(mirror/variant copy)_
- **Table** `tool/game/Game - Vehicle/src/app/components/ui/table.tsx` — re-exports ui-kit primitives as `table` _(mirror/variant copy)_
- **Tabs** `tool/game/Game - Vehicle/src/app/components/ui/tabs.tsx` — re-exports ui-kit primitives as `tabs` _(mirror/variant copy)_
- **Textarea** `tool/game/Game - Vehicle/src/app/components/ui/textarea.tsx` — re-exports ui-kit primitives as `textarea` _(mirror/variant copy)_
- **ToggleGroup** `tool/game/Game - Vehicle/src/app/components/ui/toggle-group.tsx` — re-exports ui-kit primitives as `toggle-group` _(mirror/variant copy)_
- **Toggle** `tool/game/Game - Vehicle/src/app/components/ui/toggle.tsx` — re-exports ui-kit primitives as `toggle` _(mirror/variant copy)_
- **Tooltip** `tool/game/Game - Vehicle/src/app/components/ui/tooltip.tsx` — re-exports ui-kit primitives as `tooltip` _(mirror/variant copy)_

#### tool/game/Game - Vehicle/src (entry)

### main.tsx (entry point)
- **Path:** `tool/game/Game - Vehicle/src/main.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Vite/React entry point; mounts `<App />` into `#root` and imports the roadmap design-system stylesheet for this game prototype.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `./app/App.tsx`, roadmap `style/index.css`

#### tool/game/Game - game/src (top-level game screens)

### App (Game - game root)
- **Path:** `tool/game/Game - game/src/App.tsx`
- **Kind:** react
- **Purpose:** Root game-shell component; owns a hardcoded roster of playable characters and stitches together character select, customization, info, map, guild, server-select, leaderboard, party, settings, and auction-house screens with `useState`-driven view switching.
- **Props:** `none` (top-level app)
- **Variants/State:** local `useState` for current screen/selected character; character roster data (Warrior/Mage/Rogue etc.) defined inline.
- **Uses:** `CharacterCard`, `CharacterCustomization`, `CharacterInfo`, `MapOverlay`, `GuildOverlay` (from GuildOverlayNew), `ServerSelect`, `LeaderboardScreen`, `PartyScreen`, `SettingsScreen`, `AuctionHouse`, ui-kit `Button`, `lucide-react` icons

### AuctionHouse
- **Path:** `tool/game/Game - game/src/components/AuctionHouse.tsx`
- **Kind:** react
- **Purpose:** Full in-game auction house UI — browse/search/filter listings by item category, view current bids/buyout, and place bids or purchases; large local mock item catalog.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** local `useState` for search text, selected category/filter, list vs grid view, cart/selection; `ItemCategory` union type (materials, weapons, armor, etc.)
- **Uses:** ui-kit `Button`, `Badge`, `Input`, `Tabs`/`TabsContent`/`TabsList`/`TabsTrigger`, `Progress`, `Select` family; `lucide-react` icons

### CharacterCard
- **Path:** `tool/game/Game - game/src/components/CharacterCard.tsx`
- **Kind:** react
- **Purpose:** Selectable card summarizing one playable character (name, class, description, image, stat block, difficulty) used in the character-select screen.
- **Props:** `{ character: Character; isSelected: boolean; onSelect: (id: string) => void }` (also exports the `Character` interface: id, name, class, description, image, stats, difficulty)
- **Variants/State:** selected/unselected visual state
- **Uses:** —

### CharacterCustomization
- **Path:** `tool/game/Game - game/src/components/CharacterCustomization.tsx`
- **Kind:** react
- **Purpose:** Multi-step character-creation/customization flow (appearance, name, class options) producing a `CustomCharacter` before entering the game.
- **Props:** `{ onComplete: (character: CustomCharacter) => void; onBack: () => void }` (also exports `CustomCharacter` interface)
- **Variants/State:** local `useState` for in-progress customization fields/step
- **Uses:** likely ui-kit form/input primitives (not fully enumerated)

### CharacterInfo
- **Path:** `tool/game/Game - game/src/components/CharacterInfo.tsx`
- **Kind:** react
- **Purpose:** Character detail/stat/equipment overview screen shown before entering the game world.
- **Props:** `{ character: Character; customCharacter?: CustomCharacter; onBack: () => void }` (also exports `EquipmentSlot` interface)
- **Variants/State:** —
- **Uses:** `Character`/`CustomCharacter` types, likely ui-kit primitives

### FactionScreen
- **Path:** `tool/game/Game - game/src/components/FactionScreen.tsx`
- **Kind:** react
- **Purpose:** Faction selection/overview screen for the game (browse and pick an in-game faction).
- **Props:** `FactionScreenProps` (`onBack`-style callback; not fully enumerated)
- **Variants/State:** —
- **Uses:** ui-kit primitives (implied by pattern)

### GameWorld
- **Path:** `tool/game/Game - game/src/components/GameWorld.tsx`
- **Kind:** react
- **Purpose:** Canvas-based 2D action gameplay screen — renders player/enemies/items via `<canvas>`, handles movement/attack/collection loop, HUD for health/mana/experience/level, and links to inventory/quests.
- **Props:** `{ characterName: string; characterClass: string; stats: { strength; defense; vitality; magic; agility; speed }; onBack: () => void; onOpenInventory: () => void; onOpenQuests: () => void }`
- **Variants/State:** internal `Player`/`Enemy`/`Item` interfaces drive a canvas game loop via `useRef`/animation frame; direction enum ('up'|'down'|'left'|'right').
- **Uses:** `motion/react` for animation, `ServerSelect`, `LeaderboardScreen`, `lucide-react` icons

### GuildOverlay (stub)
- **Path:** `tool/game/Game - game/src/components/GuildOverlay.tsx`
- **Kind:** react
- **Purpose:** Thin/likely-superseded guild overlay stub (only imports ui-kit `Button`, `Badge`, `Tabs`, `Progress`, `Input` and declares `GuildOverlayProps`); superseded by `GuildOverlayNew.tsx` which is what `App.tsx` actually imports as `GuildOverlay`.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** —
- **Uses:** ui-kit `Button`, `Badge`, `Tabs`/`TabsContent`/`TabsList`/`TabsTrigger`, `Progress`, `Input`

### GuildOverlay (GuildOverlayNew)
- **Path:** `tool/game/Game - game/src/components/GuildOverlayNew.tsx`
- **Kind:** react
- **Purpose:** Full guild management overlay (members, ranks, guild bank/activity, chat-like panels) — the active implementation aliased to `GuildOverlay` in `App.tsx`.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** large local state for tabs/lists/selection (1000+ line component)
- **Uses:** ui-kit primitives, `lucide-react` icons (implied)

### InventoryScreen
- **Path:** `tool/game/Game - game/src/components/InventoryScreen.tsx`
- **Kind:** react
- **Purpose:** Player inventory/equipment management screen — view and change equipped items across slots.
- **Props:** `{ equipment: EquipmentSlot[]; onEquipmentChange: (...) => void; onBack: () => void }`
- **Variants/State:** local `useState` for selected slot/item, drag or click-to-equip interaction
- **Uses:** `EquipmentSlot` type (from `CharacterInfo`), ui-kit primitives (implied)

<!-- bucket 0127 -->

#### tool/game/Game - game/src/components

### LeaderboardScreen
- **Path:** `tool/game/Game - game/src/components/LeaderboardScreen.tsx`
- **Kind:** react
- **Purpose:** Full-screen overlay showing ranked player leaderboards with filters by faction/class/server, search, and trend indicators.
- **Props:** `{ onBack?: () => void; onClose?: () => void; currentPlayerName?: string }`
- **Variants/State:** local search/filter state, tabbed views (Tabs), trend up/down/same badges
- **Uses:** @wa-aas/ui-kit primitives (Button, Card*, Badge, Tabs*, Input, Select*), lucide-react icons, motion/react

### MapOverlay
- **Path:** `tool/game/Game - game/src/components/MapOverlay.tsx`
- **Kind:** react
- **Purpose:** Overlay showing a world map with discoverable regions plotted by percentage x/y position.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** discovered vs undiscovered region markers
- **Uses:** @wa-aas/ui-kit primitives (Button, Badge), lucide-react icons

### PartyScreen
- **Path:** `tool/game/Game - game/src/components/PartyScreen.tsx`
- **Kind:** react
- **Purpose:** Party management panel listing members (health/mana/status), invites, and party quests.
- **Props:** `{ onClose?: () => void }`
- **Variants/State:** member online/offline/in-combat/afk status, invite accept/decline
- **Uses:** @wa-aas/ui-kit primitives (Button, Card*, Badge, Tabs*, Input, Avatar), lucide-react icons, motion/react

### QuestsScreen
- **Path:** `tool/game/Game - game/src/components/QuestsScreen.tsx`
- **Kind:** react
- **Purpose:** Quest log showing main/side/daily/faction quests with objectives, rewards, and progress.
- **Props:** `{ onBack: () => void }`
- **Variants/State:** quest type/difficulty/status filters, objective progress bars
- **Uses:** @wa-aas/ui-kit primitives (Button, Card*, Badge, Progress, Tabs*), lucide-react icons, motion/react (AnimatePresence)

### ServerSelect
- **Path:** `tool/game/Game - game/src/components/ServerSelect.tsx`
- **Kind:** react
- **Purpose:** Server browser listing PVE/PVP/PVPVE game servers with population, ping, and status; lets player pick a server.
- **Props:** `{ onBack?: () => void; onClose?: () => void; onSelectServer?: (server: GameServer) => void; currentServer?: string }`
- **Variants/State:** search/filter, recommended/new server badges
- **Uses:** @wa-aas/ui-kit primitives (Button, Card*, Badge, Tabs*, Input), lucide-react icons, motion/react

### SettingsScreen
- **Path:** `tool/game/Game - game/src/components/SettingsScreen.tsx`
- **Kind:** react
- **Purpose:** Large tabbed settings panel covering graphics, audio, gameplay, controls, UI, and social preferences.
- **Props:** `{ onBack?: () => void; onClose?: () => void }`
- **Variants/State:** many local useState toggles/sliders (graphics quality, resolution, vsync, brightness, etc.)
- **Uses:** @wa-aas/ui-kit primitives (Button, Card*, Badge, Tabs*, Label, Input, Select*, Switch, Slider), lucide-react icons, motion/react

### SkillTreeScreen
- **Path:** `tool/game/Game - game/src/components/SkillTreeScreen.tsx`
- **Kind:** react
- **Purpose:** Skill tree UI for spending skill points across combat/defense/magic/utility categories with prerequisite locking.
- **Props:** `{ characterClass: string; onBack: () => void }`
- **Variants/State:** skillPoints counter, unlockedSkill highlight, showOverview toggle
- **Uses:** @wa-aas/ui-kit primitives (Button, Card*, Badge), lucide-react icons, motion/react (AnimatePresence)

### StatsScreen
- **Path:** `tool/game/Game - game/src/components/StatsScreen.tsx`
- **Kind:** react
- **Purpose:** Player statistics dashboard covering combat, exploration, and inventory stats with sorting/filtering.
- **Props:** `none` (reads/derives internal game stats state)
- **Variants/State:** search, filter, sort-order controls; useEffect-driven stat updates
- **Uses:** @wa-aas/ui-kit primitives (Button, Card*, Badge, Progress, Tabs*, Input, Select*), lucide-react icons, motion/react

### ImageWithFallback
- **Path:** `tool/game/Game - game/src/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that renders a fallback placeholder graphic if the source image errors, per Figma Make convention.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (spread), tracks error via local state
- **Variants/State:** error vs loaded image state
- **Uses:** —

#### tool/game/Game - game/src/components/ui (shadcn re-export shims)

All of the following files are one-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`) that alias the shadcn-style local `ui/` import path to the shared design-system primitives package. Kind: `util-with-jsx` (re-export shim, no JSX authored). Props: `none`. Uses: `@wa-aas/ui-kit/primitives`.

- **accordion** `tool/game/Game - game/src/components/ui/accordion.tsx` — re-export shim for Accordion primitive
- **alert-dialog** `tool/game/Game - game/src/components/ui/alert-dialog.tsx` — re-export shim for AlertDialog primitive
- **alert** `tool/game/Game - game/src/components/ui/alert.tsx` — re-export shim for Alert primitive
- **aspect-ratio** `tool/game/Game - game/src/components/ui/aspect-ratio.tsx` — re-export shim for AspectRatio primitive
- **avatar** `tool/game/Game - game/src/components/ui/avatar.tsx` — re-export shim for Avatar primitive
- **badge** `tool/game/Game - game/src/components/ui/badge.tsx` — re-export shim for Badge primitive
- **breadcrumb** `tool/game/Game - game/src/components/ui/breadcrumb.tsx` — re-export shim for Breadcrumb primitive
- **button** `tool/game/Game - game/src/components/ui/button.tsx` — re-export shim for Button primitive
- **calendar** `tool/game/Game - game/src/components/ui/calendar.tsx` — re-export shim for Calendar primitive
- **card** `tool/game/Game - game/src/components/ui/card.tsx` — re-export shim for Card primitive family
- **carousel** `tool/game/Game - game/src/components/ui/carousel.tsx` — re-export shim for Carousel primitive
- **chart** `tool/game/Game - game/src/components/ui/chart.tsx` — re-export shim for Chart primitive
- **checkbox** `tool/game/Game - game/src/components/ui/checkbox.tsx` — re-export shim for Checkbox primitive
- **collapsible** `tool/game/Game - game/src/components/ui/collapsible.tsx` — re-export shim for Collapsible primitive
- **command** `tool/game/Game - game/src/components/ui/command.tsx` — re-export shim for Command palette primitive
- **context-menu** `tool/game/Game - game/src/components/ui/context-menu.tsx` — re-export shim for ContextMenu primitive
- **dialog** `tool/game/Game - game/src/components/ui/dialog.tsx` — re-export shim for Dialog primitive
- **drawer** `tool/game/Game - game/src/components/ui/drawer.tsx` — re-export shim for Drawer primitive
- **dropdown-menu** `tool/game/Game - game/src/components/ui/dropdown-menu.tsx` — re-export shim for DropdownMenu primitive
- **form** `tool/game/Game - game/src/components/ui/form.tsx` — re-export shim for Form primitive helpers
- **hover-card** `tool/game/Game - game/src/components/ui/hover-card.tsx` — re-export shim for HoverCard primitive
- **input-otp** `tool/game/Game - game/src/components/ui/input-otp.tsx` — re-export shim for InputOTP primitive
- **input** `tool/game/Game - game/src/components/ui/input.tsx` — re-export shim for Input primitive
- **label** `tool/game/Game - game/src/components/ui/label.tsx` — re-export shim for Label primitive
- **menubar** `tool/game/Game - game/src/components/ui/menubar.tsx` — re-export shim for Menubar primitive
- **navigation-menu** `tool/game/Game - game/src/components/ui/navigation-menu.tsx` — re-export shim for NavigationMenu primitive
- **pagination** `tool/game/Game - game/src/components/ui/pagination.tsx` — re-export shim for Pagination primitive
- **popover** `tool/game/Game - game/src/components/ui/popover.tsx` — re-export shim for Popover primitive
- **progress** `tool/game/Game - game/src/components/ui/progress.tsx` — re-export shim for Progress primitive
- **radio-group** `tool/game/Game - game/src/components/ui/radio-group.tsx` — re-export shim for RadioGroup primitive
- **resizable** `tool/game/Game - game/src/components/ui/resizable.tsx` — re-export shim for Resizable panel primitive

<!-- bucket 0128 -->

#### tool/game/Game - game/src/components/ui

All 15 files below are identical one-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`) — thin local shims that forward the shared ui-kit primitives under the shadcn-style filenames the scaffolded game tool expects.

### scroll-area
- **Path:** `tool/game/Game - game/src/components/ui/scroll-area.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the ScrollArea primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### select
- **Path:** `tool/game/Game - game/src/components/ui/select.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Select primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### separator
- **Path:** `tool/game/Game - game/src/components/ui/separator.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Separator primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### sheet
- **Path:** `tool/game/Game - game/src/components/ui/sheet.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Sheet primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### sidebar
- **Path:** `tool/game/Game - game/src/components/ui/sidebar.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Sidebar primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### skeleton
- **Path:** `tool/game/Game - game/src/components/ui/skeleton.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Skeleton primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### slider
- **Path:** `tool/game/Game - game/src/components/ui/slider.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Slider primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### sonner
- **Path:** `tool/game/Game - game/src/components/ui/sonner.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Sonner toast primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### switch
- **Path:** `tool/game/Game - game/src/components/ui/switch.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Switch primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### table
- **Path:** `tool/game/Game - game/src/components/ui/table.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Table primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### tabs
- **Path:** `tool/game/Game - game/src/components/ui/tabs.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Tabs primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### textarea
- **Path:** `tool/game/Game - game/src/components/ui/textarea.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Textarea primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### toggle-group
- **Path:** `tool/game/Game - game/src/components/ui/toggle-group.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the ToggleGroup primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### toggle
- **Path:** `tool/game/Game - game/src/components/ui/toggle.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Toggle primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### tooltip
- **Path:** `tool/game/Game - game/src/components/ui/tooltip.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Tooltip primitive from `@wa-aas/ui-kit/primitives`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

#### tool/game/Game - game/src

### main
- **Path:** `tool/game/Game - game/src/main.tsx`
- **Kind:** page-level
- **Purpose:** App entry point; mounts `<App />` into the `#root` DOM node via `createRoot` and imports the game tool's compiled stylesheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `App` (`./App.tsx`), `react-dom/client`
