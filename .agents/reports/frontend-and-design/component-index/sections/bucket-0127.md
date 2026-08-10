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
