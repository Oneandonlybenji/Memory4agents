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
