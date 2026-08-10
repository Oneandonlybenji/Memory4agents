# Component index — `tool/XX.&4. Creative Manager Plugin - Figma`

_69 source files across 2 bucket(s); 40 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0118 -->

#### tool/XX.&4. Creative Manager Plugin - Figma/app

### RootLayout
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/app/layout.tsx`
- **Kind:** react (Next.js root layout)
- **Purpose:** Next.js App Router root layout; sets page metadata title and wraps children in `<html>/<body>`, imports the tool's compiled `src/style/index.css`.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** —

### Page
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/app/page.tsx`
- **Kind:** react (Next.js page)
- **Purpose:** Root route entry that renders `NextApp`; forces dynamic rendering (`export const dynamic = "force-dynamic"`).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `NextApp`

#### tool/XX.&4. Creative Manager Plugin - Figma/src/app (top level)

### App
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Top-level client app shell; holds mock `user` auth state and switches between `AuthScreen` (logged out) and `MainDashboard` (logged in).
- **Props:** `none`
- **Variants/State:** local `user` state (`{ id, name, email } | null`)
- **Uses:** `MainDashboard`, `AuthScreen`

### NextApp
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/NextApp.tsx`
- **Kind:** react
- **Purpose:** `"use client"` boundary wrapper that renders `App` for the Next.js page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `App`

### AssetManager
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/AssetManager.tsx`
- **Kind:** react
- **Purpose:** Grid view of mock creative assets (images/icons/illustrations/components/templates) with type-tab filtering, search, and a per-card dropdown (preview/download/duplicate/delete).
- **Props:** `{ searchQuery: string }`
- **Variants/State:** local `filterType` tab state; mock `assets` array
- **Uses:** `Card`, `Badge`, `Button`, `DropdownMenu*`, `Tabs*` from `@wa-aas/ui-kit/primitives`; lucide-react icons

### AuthScreen
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/AuthScreen.tsx`
- **Kind:** react
- **Purpose:** Mock login/signup screen with tabbed Login/Sign Up forms; calls `onLogin` with a fabricated user on submit (no real auth).
- **Props:** `{ onLogin: (user: { id: string; name: string; email: string }) => void }`
- **Variants/State:** local `email`/`password`/`name` form state
- **Uses:** `Button`, `Input`, `Label`, `Card*`, `Tabs*` from `@wa-aas/ui-kit/primitives`; `Palette` icon

### DesignTokens
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/DesignTokens.tsx`
- **Kind:** react
- **Purpose:** Lists mock design tokens (color/typography/spacing) grouped by category with type-tab filtering, copy-to-clipboard per token, and a color swatch preview.
- **Props:** `{ searchQuery: string }`
- **Variants/State:** local `filterType`, `copiedId` state
- **Uses:** `Card*`, `Badge`, `Button`, `Input`, `Tabs*` from `@wa-aas/ui-kit/primitives`; lucide-react icons

### MainDashboard
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/MainDashboard.tsx`
- **Kind:** react
- **Purpose:** Primary app shell after login — sticky header with search, user avatar dropdown/logout, and a horizontal nav of 10 custom tab buttons (Projects/Assets/Setup/Design/Content/Batch/Exporting/QA/Posting/Client Updates) that conditionally render the matching Tab component.
- **Props:** `{ user: { id, name, email }; onLogout: () => void }`
- **Variants/State:** local `searchQuery`, `activeTab` state
- **Uses:** `Button`, `Input`, `Tabs*`, `Avatar*`, `DropdownMenu*` from `@wa-aas/ui-kit/primitives`; `ProjectsTab`, `AssetsLibraryTab`, `SetupTab`, `DesignTab`, `ContentTab`, `BatchWorkTab`, `ExportingTab`, `QATab`, `PostingTab`, `ClientUpdatesTab`

### ProjectDashboard
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ProjectDashboard.tsx`
- **Kind:** react
- **Purpose:** Alternate/earlier dashboard shell (simpler than `MainDashboard`) with header search + user menu and a 4-tab `Tabs` layout (Projects/Assets/Design Tokens/Team) plus a contextual "New X" button.
- **Props:** `{ user: { id, name, email }; onLogout: () => void }`
- **Variants/State:** local `searchQuery`, `activeTab` state
- **Uses:** `ProjectList`, `AssetManager`, `DesignTokens`, `TeamCollaboration`; `Button`, `Input`, `Tabs*`, `Avatar*`, `DropdownMenu*` from `@wa-aas/ui-kit/primitives`

### ProjectList
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ProjectList.tsx`
- **Kind:** react
- **Purpose:** Card grid of mock projects showing status badge, progress bar, due date/team/asset-count stats, and a per-card actions dropdown.
- **Props:** `{ searchQuery: string }`
- **Variants/State:** status variants (active/in-progress/completed/on-hold) drive badge color/icon
- **Uses:** `Card*`, `Badge`, `Button`, `Progress`, `DropdownMenu*` from `@wa-aas/ui-kit/primitives`; lucide-react icons

### TeamCollaboration
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/TeamCollaboration.tsx`
- **Kind:** react
- **Purpose:** Team panel combining a member list (with online/away/offline status dot + role badge), a scrollable recent-activity feed, and a comment thread with post-comment composer.
- **Props:** `{ user: { id, name, email } }`
- **Variants/State:** local `newComment`, `comments` state; member status/role variant styling
- **Uses:** `Card*`, `Avatar*`, `Badge`, `Button`, `Textarea`, `ScrollArea` from `@wa-aas/ui-kit/primitives`; lucide-react icons

#### tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/figma

### ImageWithFallback
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swallows load errors and swaps in a generic embedded SVG "broken image" placeholder, preserving the original src on a `data-original-url` attribute.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (spreads `src`, `alt`, `style`, `className`, rest)
- **Variants/State:** local `didError` state
- **Uses:** —

#### tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs

### AssetsLibraryTab
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/AssetsLibraryTab.tsx`
- **Kind:** react
- **Purpose:** Full asset-library table view: stat cards (total assets/size/projects/campaigns), search + type/project/campaign/sort filters, a bulk-selectable assets table, an upload dialog, and a preview/edit modal with inline tag/project/campaign editing and delete.
- **Props:** `none`
- **Variants/State:** 8 asset types (image/icon/logo/video/3d/font/document/archive) each with icon/color/bg/border config; local filter/sort/selection/dialog/editing state
- **Uses:** `Card*`, `Badge`, `Button`, `Input`, `Label`, `Checkbox`, `Textarea`, `Select*`, `Dialog*`, `DropdownMenu*`, `Table*` from `@wa-aas/ui-kit/primitives`; many lucide-react icons

### BatchWorkTab
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/BatchWorkTab.tsx`
- **Kind:** react
- **Purpose:** "Batch Work" automation panel with 6 sub-tabs (Templates/Styler/Renamer/Resizer/Naming/Auto QA) for bulk design operations; tracks mock QA issues (errors/warnings) and layer selection.
- **Props:** `none`
- **Variants/State:** local `selectedLayers`, mock `qaIssues` list; error/warning issue-type styling
- **Uses:** `Card*`, `Button`, `Input`, `Label`, `Tabs*`, `Checkbox` from `@wa-aas/ui-kit/primitives`; lucide-react icons

### ClientUpdatesTab
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ClientUpdatesTab.tsx`
- **Kind:** react
- **Purpose:** Client-facing updates panel: approval-status comment thread (approved/pending/changes-requested) and a work-log/hours summary, in a tabbed layout.
- **Props:** `{ user: { id, name, email } }`
- **Variants/State:** local `newComment` state; comment status variant (approved/pending/changes-requested)
- **Uses:** `Card*`, `Button`, `Input`, `Label`, `Textarea`, `Avatar*`, `Badge`, `Tabs*`, `ScrollArea` from `@wa-aas/ui-kit/primitives`; lucide-react icons

### ContentTab
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ContentTab.tsx`
- **Kind:** react
- **Purpose:** Large multi-purpose content panel covering mockup generation, AI copy, image optimization, social resizing (Instagram/Facebook/Twitter), and version tracking, organized via nested tabs.
- **Props:** `none`
- **Variants/State:** local state for mockups/content generation forms (per file structure)
- **Uses:** `Card*`, `Button`, `Input`, `Textarea`, `Tabs*`, `Badge`, `Checkbox`, `Select*`, `Label` from `@wa-aas/ui-kit/primitives`; many lucide-react icons

### DesignSystemTab
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/DesignSystemTab.tsx`
- **Kind:** react
- **Purpose:** Design-system authoring panel — manage color tokens (name/hex value, copy-to-clipboard) and mockup image assets, organized via tabs.
- **Props:** `none`
- **Variants/State:** local `colors`, `mockups` state
- **Uses:** `Card*`, `Button`, `Input`, `Label`, `Textarea`, `Tabs*`, `Select*` from `@wa-aas/ui-kit/primitives`; lucide-react icons

### DesignTab
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/DesignTab.tsx`
- **Kind:** react
- **Purpose:** Design workflow panel covering color/naming tokens, component library links, plus an A/B-test-style variant comparison (play/pause, win/lose trophy) with charts.
- **Props:** `none`
- **Variants/State:** local color/naming-token state
- **Uses:** `Card*`, `Button`, `Input`, `Label`, `Tabs*`, `Select*`, `Badge`, `Alert*` from `@wa-aas/ui-kit/primitives`; many lucide-react icons

### ExportingTab
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ExportingTab.tsx`
- **Kind:** react
- **Purpose:** Social/export panel: builds standardized export filenames via `buildExportName`/`SOCIAL_PLATFORM_PRESETS` from local lib `@/lib/asset-naming`, tracks export history, and surfaces per-platform (Instagram/Facebook/Twitter) presets; uses `sonner` toasts.
- **Props:** `none`
- **Variants/State:** local `campaign`, `concept` naming-metadata state
- **Uses:** `Card*`, `Button`, `Label`, `Input`, `Checkbox`, `Select*` from `@wa-aas/ui-kit/primitives`; `toast` (sonner); local `@/lib/asset-naming`; lucide-react icons

### PostingTab
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/PostingTab.tsx`
- **Kind:** react
- **Purpose:** Social posting/scheduling panel — compose and schedule posts across Instagram/Twitter/Facebook/LinkedIn/YouTube with status (scheduled/posted/draft) and engagement stats (views/likes/comments/shares).
- **Props:** `none`
- **Variants/State:** local `ScheduledPost` list, status variants
- **Uses:** `Card*`, `Button`, `Input`, `Label`, `Textarea`, `Tabs*`, `Badge`, `Select*`, `Alert*` from `@wa-aas/ui-kit/primitives`; many lucide-react social icons

### ProjectsTab
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ProjectsTab.tsx`
- **Kind:** react
- **Purpose:** Projects tab (dashboard-embedded variant of `ProjectList`/`ProjectDashboard` project cards) with create/edit dialogs, progress bars, and status badges.
- **Props:** `none`
- **Variants/State:** project status variants; local dialog/form state
- **Uses:** `Card*`, `Badge`, `Button`, `Progress`, `Input`, `Textarea`, `Label`, `Select*`, `Dialog*`, `DropdownMenu*`, `Tabs*` from `@wa-aas/ui-kit/primitives`; lucide-react icons

### QATab
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/QATab.tsx`
- **Kind:** react
- **Purpose:** Project-management sync panel showing mock PM tasks with sync status (synced/pending/conflict) and last-sync timestamps.
- **Props:** `none`
- **Variants/State:** `PMTask.status` variant (synced/pending/conflict) drives badge color/icon
- **Uses:** `Card*`, `Button`, `Input`, `Label`, `Badge`, `Select*` from `@wa-aas/ui-kit/primitives`; lucide-react icons

### SetupTab
- **Path:** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/SetupTab.tsx`
- **Kind:** react
- **Purpose:** Project/brand setup panel — create/manage projects, link brand assets/tags, and an onboarding checklist, via nested tabs and dialogs.
- **Props:** `none`
- **Variants/State:** local dialog/form state
- **Uses:** `Card*`, `Button`, `Input`, `Label`, `Textarea`, `Badge`, `Tabs*`, `Select*`, `Dialog*` from `@wa-aas/ui-kit/primitives`; lucide-react icons

#### tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui

All 17 files in this directory are identical one-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`) — thin shadcn-style shim modules pointing at the shared ui-kit, not independent component implementations. Listed as terse duplicates:

- **accordion** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/accordion.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **alert-dialog** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/alert-dialog.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **alert** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/alert.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **aspect-ratio** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/aspect-ratio.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **avatar** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/avatar.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **badge** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/badge.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **breadcrumb** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/breadcrumb.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **button** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/button.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **calendar** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/calendar.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **card** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/card.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **carousel** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/carousel.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **chart** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/chart.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **checkbox** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/checkbox.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **collapsible** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/collapsible.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **command** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/command.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **context-menu** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/context-menu.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_
- **dialog** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/dialog.tsx` — re-exports ui-kit primitives _(mirror/variant copy)_

<!-- bucket 0119 -->

#### tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui

All 29 files in this directory are identical one-line barrel re-export stubs (`export * from "@wa-aas/ui-kit/primitives";`) — shadcn-style local aliases that just forward to the shared design-system primitives package, with no local component logic.

- **Drawer** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/drawer.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **DropdownMenu** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/dropdown-menu.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Form** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/form.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **HoverCard** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/hover-card.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **InputOTP** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/input-otp.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Input** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/input.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Label** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/label.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Menubar** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/menubar.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **NavigationMenu** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/navigation-menu.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Pagination** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/pagination.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Popover** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/popover.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Progress** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/progress.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **RadioGroup** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/radio-group.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Resizable** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/resizable.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **ScrollArea** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/scroll-area.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Select** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/select.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Separator** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/separator.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Sheet** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/sheet.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Sidebar** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/sidebar.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Skeleton** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/skeleton.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Slider** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/slider.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Sonner (Toaster)** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/sonner.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Switch** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/switch.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Table** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/table.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Tabs** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/tabs.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Textarea** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/textarea.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **ToggleGroup** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/toggle-group.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Toggle** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/toggle.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
- **Tooltip** `tool/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/tooltip.tsx` — re-export barrel to @wa-aas/ui-kit primitives _(barrel re-export)_
