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
