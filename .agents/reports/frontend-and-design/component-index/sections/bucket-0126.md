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
