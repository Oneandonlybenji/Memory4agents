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
