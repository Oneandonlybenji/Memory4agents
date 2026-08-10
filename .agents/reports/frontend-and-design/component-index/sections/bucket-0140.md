<!-- bucket 0140 -->

#### tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui

All 25 files below are one-line barrel re-exports (`export * from "@wa-aas/ui-kit/primitives";`) — a local shadcn-style `ui/` folder that just forwards to the shared ui-kit primitives package.

- **hover-card** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/hover-card.tsx` — re-exports HoverCard primitives from ui-kit _(mirror/variant copy)_
- **input-otp** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/input-otp.tsx` — re-exports InputOTP primitives from ui-kit _(mirror/variant copy)_
- **input** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/input.tsx` — re-exports Input primitive from ui-kit _(mirror/variant copy)_
- **label** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/label.tsx` — re-exports Label primitive from ui-kit _(mirror/variant copy)_
- **menubar** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/menubar.tsx` — re-exports Menubar primitives from ui-kit _(mirror/variant copy)_
- **navigation-menu** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/navigation-menu.tsx` — re-exports NavigationMenu primitives from ui-kit _(mirror/variant copy)_
- **pagination** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/pagination.tsx` — re-exports Pagination primitives from ui-kit _(mirror/variant copy)_
- **popover** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/popover.tsx` — re-exports Popover primitives from ui-kit _(mirror/variant copy)_
- **progress** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/progress.tsx` — re-exports Progress primitive from ui-kit _(mirror/variant copy)_
- **radio-group** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/radio-group.tsx` — re-exports RadioGroup primitives from ui-kit _(mirror/variant copy)_
- **resizable** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/resizable.tsx` — re-exports Resizable panel primitives from ui-kit _(mirror/variant copy)_
- **scroll-area** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/scroll-area.tsx` — re-exports ScrollArea primitives from ui-kit _(mirror/variant copy)_
- **select** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/select.tsx` — re-exports Select primitives from ui-kit _(mirror/variant copy)_
- **separator** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/separator.tsx` — re-exports Separator primitive from ui-kit _(mirror/variant copy)_
- **sheet** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/sheet.tsx` — re-exports Sheet primitives from ui-kit _(mirror/variant copy)_
- **sidebar** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/sidebar.tsx` — re-exports Sidebar primitives from ui-kit _(mirror/variant copy)_
- **skeleton** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/skeleton.tsx` — re-exports Skeleton primitive from ui-kit _(mirror/variant copy)_
- **slider** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/slider.tsx` — re-exports Slider primitive from ui-kit _(mirror/variant copy)_
- **sonner** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/sonner.tsx` — re-exports Sonner toaster from ui-kit _(mirror/variant copy)_
- **switch** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/switch.tsx` — re-exports Switch primitive from ui-kit _(mirror/variant copy)_
- **table** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/table.tsx` — re-exports Table primitives from ui-kit _(mirror/variant copy)_
- **tabs** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/tabs.tsx` — re-exports Tabs primitives from ui-kit _(mirror/variant copy)_
- **textarea** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/textarea.tsx` — re-exports Textarea primitive from ui-kit _(mirror/variant copy)_
- **toggle-group** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/toggle-group.tsx` — re-exports ToggleGroup primitives from ui-kit _(mirror/variant copy)_
- **toggle** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/toggle.tsx` — re-exports Toggle primitive from ui-kit _(mirror/variant copy)_
- **tooltip** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/tooltip.tsx` — re-exports Tooltip primitives from ui-kit _(mirror/variant copy)_

### main.tsx (AI - Traffic entry)
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/main.tsx`
- **Kind:** util-with-jsx
- **Purpose:** App entry point; mounts `<App />` into `#root` via `createRoot`, importing the app's design-system stylesheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `./app/App.tsx`, roadmap sandbox `style/index.css`

#### tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components

### App
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Root app component; wraps the router in a `ThemeProvider` and renders `RouterProvider` with the app's route table.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ThemeProvider` (./ThemeContext), `router` (./routes), `react-router`

### CalendarApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/CalendarApp.tsx`
- **Kind:** react
- **Purpose:** Full Google-Calendar-style app: month/week/day views, event creation/edit/delete, multiple calendar sources, search, and a mini sidebar calendar.
- **Props:** `none` (top-level page component)
- **Variants/State:** `viewMode` (month/week/day etc.), event form modal, delete-confirm dialog, sidebar open/collapsed, search open/query — all local `useState`.
- **Uses:** local icon set, internal types (`CalEvent`, `CalendarSource`), no shared ui-kit imports noted at a glance.

### ChatApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ChatApp.tsx`
- **Kind:** react
- **Purpose:** Messaging app clone: chat list with tabs, message thread with reactions/replies/editing, emoji picker, and a details panel.
- **Props:** `none`
- **Variants/State:** `sidebarTab`, active chat id, per-chat messages map, emoji/reaction picker toggles, reply/edit-in-progress state, hovered message — all local `useState`.
- **Uses:** mock data (`mockChats`), internal `Chat`/`Message` types.

### ContactsApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ContactsApp.tsx`
- **Kind:** react
- **Purpose:** Contacts manager: list/detail view, labels, sorting, multi-select, add/edit contact modal, label editor, export menu.
- **Props:** `none`
- **Variants/State:** `activeSection`, `sortField`/`sortDir`, selected ids `Set`, modal/editor visibility flags — all local `useState`.
- **Uses:** mock data (`mockContacts`), `defaultLabels`.

### Dashboard
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/Dashboard.tsx`
- **Kind:** react
- **Purpose:** Landing/home dashboard summarizing the suite of apps (short, 124-line component).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### DocsApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/DocsApp.tsx`
- **Kind:** react
- **Purpose:** Document-editor clone (Google Docs style): doc list, rich text content/title editing, side panels, zoom, find/replace, share modal, menu dropdowns.
- **Props:** `none`
- **Variants/State:** `viewMode` (editing/etc.), `sidePanel`, zoom level, find/replace text, share-modal and menu-dropdown visibility — all local `useState`.
- **Uses:** mock data (`mockDocs`).

### DriveApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/DriveApp.tsx`
- **Kind:** react
- **Purpose:** File-storage app clone: grid/list view of files/folders, sorting, multi-select, context menu, rename, detail panel.
- **Props:** `none`
- **Variants/State:** `viewMode` (grid/list), `activeSection`, current folder id, selected-ids `Set`, sort field/dir, context-menu state, rename-in-progress — all local `useState`.
- **Uses:** mock data (`mockFiles`).

### FormsApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/FormsApp.tsx`
- **Kind:** react
- **Purpose:** Form builder: edit form title/description, add/edit questions, toggle preview mode.
- **Props:** `none`
- **Variants/State:** `previewMode` toggle, `activeQ` (active question index), questions array — local `useState`.
- **Uses:** `initialQuestions` seed data.

### KeepApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/KeepApp.tsx`
- **Kind:** react
- **Purpose:** Notes app clone (Google Keep style): grid/list notes, labels, composer with checklist support and color picker, search, multi-select.
- **Props:** `none`
- **Variants/State:** `viewMode` (grid/list), `activeSection`, label filter, composer open/title/content/color/checklist, selected-ids `Set` — all local `useState`.
- **Uses:** mock data (`mockNotes`), `defaultLabels`.

### Layout
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/Layout.tsx`
- **Kind:** layout
- **Purpose:** Shared app shell/chrome for the productivity suite: sidebar + top search bar wrapping the routed sub-app content.
- **Props:** `none`
- **Variants/State:** `sidebarOpen` toggle, `searchQuery` — local `useState`.
- **Uses:** react-router outlet (implied by Layout pattern).

### MailApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/MailApp.tsx`
- **Kind:** react
- **Purpose:** Email client clone (Gmail style): folder/category navigation, email list + reading pane, compose (with fullscreen), labels, snooze, undo actions.
- **Props:** `none`
- **Variants/State:** `activeFolder`, `activeCategory`, `composing`/`composeFullscreen`, selected-ids `Set`, reply-in-progress, search open/query, undo action, label/snooze menu ids — all local `useState`.
- **Uses:** mock data (`mockEmails`).

### MeetApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/MeetApp.tsx`
- **Kind:** react
- **Purpose:** Video-call app clone (Google Meet style): call grid layout, participant list, mic/video/screenshare/recording toggles, reactions, side panels.
- **Props:** `none`
- **Variants/State:** `inCall`, `videoOn`/`micOn`/`screenSharing`/`handRaised`/`captionsOn`/`isRecording`, `layout` (call layout mode), `sidePanel`, reactions/layout/more menus — all local `useState`.
- **Uses:** mock data (`mockParticipants`).

### PhotosApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/PhotosApp.tsx`
- **Kind:** react
- **Purpose:** Photo library app clone: photo/album grid, lightbox viewer, drag-drop upload area, album creation, add-to-album flow, info panel.
- **Props:** `none`
- **Variants/State:** `activeSection`, active album id, selected-ids `Set`, lightbox photo, info panel, drag-over, create-album/add-to-album modal state — all local `useState`.
- **Uses:** mock data (`mockPhotos`, `mockAlbums`).
