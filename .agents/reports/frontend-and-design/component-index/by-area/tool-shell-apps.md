# Component index — `tool/shell-apps`

_132 source files across 4 bucket(s); 97 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0139 -->

#### tool/shell-apps/admin-dashboard/AI - Traffic/src/app

### App
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Root entry that renders the `Dashboard` component; no other logic.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Dashboard`

### AIModelPerformance
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/AIModelPerformance.tsx`
- **Kind:** react
- **Purpose:** Card list ranking AI models (OpenAI, Anthropic, Gemini, Meta AI, etc.) by visibility/presence score with trend indicators.
- **Props:** `none`
- **Variants/State:** static mocked `models` array; up/down/flat trend icons
- **Uses:** `Card`, `Progress`, `Badge`, `Button` (@wa-aas/ui-kit/primitives), lucide-react icons

### CompetitorRanking
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/CompetitorRanking.tsx`
- **Kind:** react
- **Purpose:** Ranked list of competitor brands with score/trend/"isYou" highlighting.
- **Props:** `none`
- **Variants/State:** static mocked `competitors` array; up/down trend
- **Uses:** `Card`, `Badge`, `Button` (@wa-aas/ui-kit/primitives), lucide-react icons

### Dashboard
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/Dashboard.tsx`
- **Kind:** react
- **Purpose:** Top-level app shell with sidebar nav (Dashboard/Reports/Prompts/Optimize/Intelligence/Sentiment/Citations/etc.) and page routing via local state.
- **Props:** `none`
- **Variants/State:** `useState` for active nav item; renders one of 10 page components
- **Uses:** `Separator`, all `*Page` components (DashboardPage, ReportsPage, PromptsPage, OptimizePage, IntelligencePage, SentimentPage, CitationsPage, CrawlersPage, LLMTrafficPage, IntegrationsPage), lucide-react icons

### MetricsChart
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/MetricsChart.tsx`
- **Kind:** react
- **Purpose:** Tabbed line-chart card showing visibility/presence and mentions/citations trends over 7 days.
- **Props:** `none`
- **Variants/State:** `Tabs` local state (visibility vs mentions view); mocked time-series data
- **Uses:** `Card`, `Tabs`/`TabsList`/`TabsTrigger`/`TabsContent`, `LineChart`/`Line`/`XAxis`/`YAxis`/`CartesianGrid`/`ChartTooltip`/`ResponsiveContainer` (shell chart wrapper)

### ModelPerformanceGrid
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ModelPerformanceGrid.tsx`
- **Kind:** react
- **Purpose:** Grid/card variant of AI model performance ranking (OpenAI, Claude, Gemini, etc.) with visibility/presence/trend.
- **Props:** `none`
- **Variants/State:** static mocked `models` array
- **Uses:** `Card`, `Progress`, `Badge`, `Button` (@wa-aas/ui-kit/primitives), lucide-react icons

### OptimizationChart
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/OptimizationChart.tsx`
- **Kind:** react
- **Purpose:** Card showing a site optimization score with circular progress and a critical/warning/passing issue breakdown.
- **Props:** `none`
- **Variants/State:** hardcoded `score = 74`; issue severity buckets
- **Uses:** `Card`, `Progress`, `Badge`, `Button`, lucide-react icons

### OptimizationDonut
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/OptimizationDonut.tsx`
- **Kind:** react
- **Purpose:** Donut-chart variant of the optimization score card (passing/warnings/critical breakdown) using a pie chart.
- **Props:** `none`
- **Variants/State:** hardcoded `score = 74`
- **Uses:** `Card`, `Badge`, `Button`, `PieChart`/`Pie`/`Cell`/`ResponsiveContainer`/`ChartTooltip` (shell chart wrapper), lucide-react icons

### TopPerformingPrompts
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/TopPerformingPrompts.tsx`
- **Kind:** react
- **Purpose:** Card listing top-performing prompts with score, mention count, growth %, and status badge (trending/rising).
- **Props:** `none`
- **Variants/State:** static mocked `prompts` array
- **Uses:** `Card`, `Progress`, `Badge`, `Button`, lucide-react icons

### ImageWithFallback
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps in a built-in base64 SVG placeholder on load error.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>`
- **Variants/State:** local `didError` state toggled by `onError`
- **Uses:** —

#### tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages

### CitationsPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/CitationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table/search page listing citing domains with DR, PA, sentiment, visibility, and first-seen date.
- **Props:** `none`
- **Variants/State:** static mocked `citationsData`; search/filter UI (uncontrolled)
- **Uses:** `Card`, `Badge`, `Button`, `Input`, `Table` family, lucide-react icons

### CrawlersPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/CrawlersPage.tsx`
- **Kind:** page-level
- **Purpose:** Bar-chart + table page showing crawler bot activity (Bytespider, ClaudeBot, GPTBot, etc.) and most-crawled pages.
- **Props:** `none`
- **Variants/State:** static mocked `crawlActivityData`, `mostCrawledPages`
- **Uses:** `Card`, `Badge`, `Button`, `Table` family, `BarChart`/`Bar`/`XAxis`/`YAxis`/`CartesianGrid`/`ChartTooltip`/`ResponsiveContainer`/`Legend` (shell chart), lucide-react icons

### DashboardPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/DashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Main dashboard landing page composing metric cards + charts (MetricsChart, OptimizationDonut, ModelPerformanceGrid, TopPerformingPrompts, CompetitorRanking).
- **Props:** `none`
- **Variants/State:** static `metrics` array
- **Uses:** `Badge`, `Button`, `Card`, `MetricsChart`, `OptimizationDonut`, `ModelPerformanceGrid`, `TopPerformingPrompts`, `CompetitorRanking`, lucide-react icons

### IntegrationsPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/IntegrationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Simple grid of integration cards (API, Looker Studio, etc.) with icon/description/CTA.
- **Props:** `none`
- **Variants/State:** static `integrations` array
- **Uses:** `Card`, `Button`, lucide-react icons

### IntelligencePage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/IntelligencePage.tsx`
- **Kind:** page-level
- **Purpose:** Tabbed competitive-intelligence page with mention/rank charts and tables comparing brand vs competitors.
- **Props:** `none`
- **Variants/State:** `Tabs` local state; static `totalMentionsData`, `averageRankData`
- **Uses:** `Card`, `Badge`, `Button`, `Tabs` family, `Table` family, `BarChart`/`LineChart`/etc. (shell chart), lucide-react icons

### LLMTrafficPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/LLMTrafficPage.tsx`
- **Kind:** page-level
- **Purpose:** Area-chart + table page showing traffic volume by LLM source (ChatGPT, Claude, Gemini, Perplexity, Other).
- **Props:** `none`
- **Variants/State:** static `llmTrafficData`, `topLLMsData`
- **Uses:** `Card`, `Badge`, `Button`, `Table` family, `AreaChart`/`Area`/etc. (shell chart), lucide-react icons

### OptimizePage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/OptimizePage.tsx`
- **Kind:** page-level
- **Purpose:** Site optimization checklist/report page with tabs, progress bars, and an accordion of fixable issues.
- **Props:** `none`
- **Variants/State:** `Tabs` local state; `Accordion` expand/collapse
- **Uses:** `Card`, `Button`, `Badge`, `Progress`, `Tabs` family, `Accordion` family, lucide-react icons

### PromptsPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/PromptsPage.tsx`
- **Kind:** page-level
- **Purpose:** Prompt-management table page (list/search/filter prompts, toggle active state, view visibility/presence/run stats).
- **Props:** `none`
- **Variants/State:** `useState` for search/selection; static `promptsData`; `Switch`/`Checkbox` per-row toggles
- **Uses:** `Card`, `Button`, `Badge`, `Table` family, `Checkbox`, `Switch`, `Progress`, `Input`, lucide-react icons

### ReportsPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/ReportsPage.tsx`
- **Kind:** page-level
- **Purpose:** Historical reports table (date, visibility, presence, mentions, rank) with download/filter actions.
- **Props:** `none`
- **Variants/State:** static `reportData`
- **Uses:** `Card`, `Button`, `Badge`, `Table` family, lucide-react icons

### SentimentPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/SentimentPage.tsx`
- **Kind:** page-level
- **Purpose:** Sentiment analytics page with area chart (positive/neutral/negative over time) and radar chart by category (Trust, Innovation, Value, ...).
- **Props:** `none`
- **Variants/State:** static `sentimentOverTimeData`, `sentimentByCategoryData`
- **Uses:** `Card`, `Badge`, `Button`, `AreaChart`/`RadarChart`/etc. (shell chart), lucide-react icons

#### tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui

Note: every file in this directory is a one-line shim `export * from "@wa-aas/ui-kit/primitives";` (no local implementation) — listed tersely.

- **accordion** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/accordion.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **alert-dialog** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/alert-dialog.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **alert** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/alert.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **aspect-ratio** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/aspect-ratio.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **avatar** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/avatar.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **badge** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/badge.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **breadcrumb** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/breadcrumb.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **button** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/button.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **calendar** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/calendar.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **card** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/card.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **carousel** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/carousel.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **chart** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/chart.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **checkbox** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/checkbox.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **collapsible** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/collapsible.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **command** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/command.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **context-menu** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/context-menu.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **dialog** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/dialog.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **drawer** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/drawer.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **dropdown-menu** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/dropdown-menu.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **form** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/form.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_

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

<!-- bucket 0141 -->

#### tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components

### SettingsApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SettingsApp.tsx`
- **Kind:** react
- **Purpose:** Settings screen for the productivity-suite tool: appearance (light/dark/system theme picker), notifications, and other preference sections rendered as cards.
- **Props:** `none`
- **Variants/State:** theme selection (light/dark/system) via `useTheme`; other toggles likely local state (file truncated at read).
- **Uses:** `useTheme` from local `ThemeContext`, `lucide-react` icons.

### SheetsApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SheetsApp.tsx`
- **Kind:** react
- **Purpose:** Full mock spreadsheet application (Google-Sheets-style) — grid editor with cell formatting (bold/italic/align/currency/percent), multiple sheet tabs, undo/redo, context menu, freeze rows/cols, and toolbar.
- **Props:** `none`
- **Variants/State:** large local state: per-cell data/styles per sheet tab, selected cell, undo history, frozen rows/cols, column widths, context-menu position, zoom/format state.
- **Uses:** `lucide-react` icon set (Bold, Italic, Filter, Sigma, etc.); no design-system imports (standalone mock app).

### SlidesApp
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SlidesApp.tsx`
- **Kind:** react
- **Purpose:** Mock presentation/slides editor (Google-Slides-style) — slide canvas with text/shape elements, presenter mode, speaker notes, themes/layouts/transitions pickers, slide menu, and zoom.
- **Props:** `none`
- **Variants/State:** local state for slides array, current/presenting slide index, selected element, sidebar/zoom/tool-mode, keyboard-shortcut driven navigation (arrow keys, Escape/q to exit present mode).
- **Uses:** `lucide-react` icons; standalone mock app, no design-system imports.

### ThemeProvider / useTheme
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ThemeContext.tsx`
- **Kind:** context/provider, hook
- **Purpose:** Provides a light/dark theme context for the productivity-suite tool, persisted to `localStorage` under `suite-theme`; exposes `theme`, `setTheme`, and `toggle`.
- **Props:** `{ children: ReactNode }` (ThemeProvider)
- **Variants/State:** theme = "dark" | "light", defaults to "dark", synced to localStorage via `useEffect`.
- **Uses:** React context/hooks only.

### ImageWithFallback
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps in a built-in base64 SVG "broken image" placeholder on load error, preserving the original src via `data-original-url`.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src, alt, style, className, ...rest)
- **Variants/State:** `didError` boolean local state toggled by `onError`.
- **Uses:** plain React only (Figma-import boilerplate component).

#### tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui (shadcn re-export barrels)

All 40 files below are one-line barrels: `export * from "@wa-aas/ui-kit/primitives";` — thin shims re-pointing the classic shadcn/ui component names onto the repo's shared `@wa-aas/ui-kit` primitives, with no local logic.

- **accordion** `.../ui/accordion.tsx` — re-exports ui-kit primitives as `accordion` _(barrel re-export)_
- **alert-dialog** `.../ui/alert-dialog.tsx` — re-exports ui-kit primitives as `alert-dialog` _(barrel re-export)_
- **alert** `.../ui/alert.tsx` — re-exports ui-kit primitives as `alert` _(barrel re-export)_
- **aspect-ratio** `.../ui/aspect-ratio.tsx` — re-exports ui-kit primitives as `aspect-ratio` _(barrel re-export)_
- **avatar** `.../ui/avatar.tsx` — re-exports ui-kit primitives as `avatar` _(barrel re-export)_
- **badge** `.../ui/badge.tsx` — re-exports ui-kit primitives as `badge` _(barrel re-export)_
- **breadcrumb** `.../ui/breadcrumb.tsx` — re-exports ui-kit primitives as `breadcrumb` _(barrel re-export)_
- **button** `.../ui/button.tsx` — re-exports ui-kit primitives as `button` _(barrel re-export)_
- **calendar** `.../ui/calendar.tsx` — re-exports ui-kit primitives as `calendar` _(barrel re-export)_
- **card** `.../ui/card.tsx` — re-exports ui-kit primitives as `card` _(barrel re-export)_
- **carousel** `.../ui/carousel.tsx` — re-exports ui-kit primitives as `carousel` _(barrel re-export)_
- **chart** `.../ui/chart.tsx` — re-exports ui-kit primitives as `chart` _(barrel re-export)_
- **checkbox** `.../ui/checkbox.tsx` — re-exports ui-kit primitives as `checkbox` _(barrel re-export)_
- **collapsible** `.../ui/collapsible.tsx` — re-exports ui-kit primitives as `collapsible` _(barrel re-export)_
- **command** `.../ui/command.tsx` — re-exports ui-kit primitives as `command` _(barrel re-export)_
- **context-menu** `.../ui/context-menu.tsx` — re-exports ui-kit primitives as `context-menu` _(barrel re-export)_
- **dialog** `.../ui/dialog.tsx` — re-exports ui-kit primitives as `dialog` _(barrel re-export)_
- **drawer** `.../ui/drawer.tsx` — re-exports ui-kit primitives as `drawer` _(barrel re-export)_
- **dropdown-menu** `.../ui/dropdown-menu.tsx` — re-exports ui-kit primitives as `dropdown-menu` _(barrel re-export)_
- **form** `.../ui/form.tsx` — re-exports ui-kit primitives as `form` _(barrel re-export)_
- **hover-card** `.../ui/hover-card.tsx` — re-exports ui-kit primitives as `hover-card` _(barrel re-export)_
- **input-otp** `.../ui/input-otp.tsx` — re-exports ui-kit primitives as `input-otp` _(barrel re-export)_
- **input** `.../ui/input.tsx` — re-exports ui-kit primitives as `input` _(barrel re-export)_
- **label** `.../ui/label.tsx` — re-exports ui-kit primitives as `label` _(barrel re-export)_
- **menubar** `.../ui/menubar.tsx` — re-exports ui-kit primitives as `menubar` _(barrel re-export)_
- **navigation-menu** `.../ui/navigation-menu.tsx` — re-exports ui-kit primitives as `navigation-menu` _(barrel re-export)_
- **pagination** `.../ui/pagination.tsx` — re-exports ui-kit primitives as `pagination` _(barrel re-export)_
- **popover** `.../ui/popover.tsx` — re-exports ui-kit primitives as `popover` _(barrel re-export)_
- **progress** `.../ui/progress.tsx` — re-exports ui-kit primitives as `progress` _(barrel re-export)_
- **radio-group** `.../ui/radio-group.tsx` — re-exports ui-kit primitives as `radio-group` _(barrel re-export)_
- **resizable** `.../ui/resizable.tsx` — re-exports ui-kit primitives as `resizable` _(barrel re-export)_
- **scroll-area** `.../ui/scroll-area.tsx` — re-exports ui-kit primitives as `scroll-area` _(barrel re-export)_
- **select** `.../ui/select.tsx` — re-exports ui-kit primitives as `select` _(barrel re-export)_
- **separator** `.../ui/separator.tsx` — re-exports ui-kit primitives as `separator` _(barrel re-export)_
- **sheet** `.../ui/sheet.tsx` — re-exports ui-kit primitives as `sheet` _(barrel re-export)_

Note: the file list for this bucket ends mid-directory at `sheet.tsx` (line 40 of the source list); the remaining `ui/*.tsx` barrels (sidebar, skeleton, slider, sonner, switch, table, tabs, textarea, toggle*, tooltip) belong to the next bucket.

<!-- bucket 0142 -->

#### tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui

All eleven files below are identical one-line barrel re-exports of `@wa-aas/ui-kit/primitives` (shadcn-style ui folder pointing at the shared kit instead of local implementations).

### Sidebar
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/sidebar.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Sidebar primitive(s) from the shared ui-kit; no local implementation.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### Skeleton
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/skeleton.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Skeleton primitive(s) from the shared ui-kit; no local implementation.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### Slider
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/slider.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Slider primitive(s) from the shared ui-kit; no local implementation.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### Sonner
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/sonner.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Sonner toast primitive(s) from the shared ui-kit; no local implementation.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### Switch
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/switch.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Switch primitive(s) from the shared ui-kit; no local implementation.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### Table
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/table.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Table primitive(s) from the shared ui-kit; no local implementation.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### Tabs
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/tabs.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Tabs primitive(s) from the shared ui-kit; no local implementation.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### Textarea
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/textarea.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Textarea primitive(s) from the shared ui-kit; no local implementation.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### ToggleGroup
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/toggle-group.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the ToggleGroup primitive(s) from the shared ui-kit; no local implementation.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### Toggle
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/toggle.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Toggle primitive(s) from the shared ui-kit; no local implementation.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

### Tooltip
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ui/tooltip.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports the Tooltip primitive(s) from the shared ui-kit; no local implementation.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives`

#### tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src

### main.tsx (entry point)
- **Path:** `tool/shell-apps/admin-dashboard/All-in-One Productivity Tool/src/main.tsx`
- **Kind:** util-with-jsx
- **Purpose:** App entry point; mounts `App` from `./app/App.tsx` into `#root` via `createRoot`, and imports the sandbox-app's design_system stylesheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `App` (./app/App.tsx), `react-dom/client`
