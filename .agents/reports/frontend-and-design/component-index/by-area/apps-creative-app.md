# Component index — `apps/creative-app`

_Original snapshot: 281 source files across 8 bucket(s); 281 catalogued entries._

[← master index](../INDEX.md)

> **Disposition (2026-07-24): retained historical catalogue.** A current ignored-file-aware scan (`rg --files apps/creative-app -g '*.tsx' -g '*.astro'`) finds 265 source files. This snapshot contains 264 unique explicit paths; 248 still exist and 16 no longer do. The descriptions remain useful historical context, but this file is not a current completeness claim or an actionable component backlog. Its recorded generator and assembler are absent; the current app-owned component-directory inventory is [`design_system/checklists/app-components/creative-app-components.md`](../../../../../design_system/checklists/app-components/creative-app-components.md).

---

<!-- bucket 0029 -->

#### apps/creative-app/XX.&4. Creative Manager Plugin - Figma (Next.js scaffold export from Figma Make, unwired standalone prototype)

### RootLayout
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/app/layout.tsx`
- **Kind:** layout
- **Purpose:** Next.js root HTML layout for the standalone Figma-exported prototype; sets page title and wraps children in `<html>/<body>`.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** imports local `src/style/index.css`

### Page (app/page.tsx)
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/app/page.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route entry that renders `NextApp`, forced to dynamic rendering.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `NextApp`

### App
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Top-level app switch: shows `AuthScreen` until a mock user is set in local state, then renders `MainDashboard`.
- **Props:** `none`
- **Variants/State:** local `user` state (id/name/email or null)
- **Uses:** `MainDashboard`, `AuthScreen`

### NextApp
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/NextApp.tsx`
- **Kind:** react
- **Purpose:** Client-component wrapper that simply mounts `App` for the Next.js router.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `App`

### AssetManager
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/AssetManager.tsx`
- **Kind:** react
- **Purpose:** Displays a mock grid of design assets (images/icons/illustrations) with type filter tabs, thumbnails, and a per-item actions dropdown (download/copy link).
- **Props:** `{ searchQuery: string }`
- **Variants/State:** local mock `Asset[]` data; asset type filter tabs
- **Uses:** ui-kit `Card`, `Badge`, `Button`, `DropdownMenu*`, `Tabs*`; lucide icons

### AuthScreen
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/AuthScreen.tsx`
- **Kind:** react
- **Purpose:** Mock sign-in/sign-up card with email/password/name fields; calls `onLogin` with a fabricated user object (no real auth).
- **Props:** `{ onLogin: (user: { id; name; email }) => void }`
- **Variants/State:** local email/password/name input state
- **Uses:** ui-kit `Card`, `Tabs`, `Input`, `Label`, `Button`; lucide `Palette`

### DesignTokens
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/DesignTokens.tsx`
- **Kind:** react
- **Purpose:** Renders a searchable/tabbed catalog of mock design tokens (colors, typography, spacing) with copy-to-clipboard affordance.
- **Props:** `{ searchQuery: string }`
- **Variants/State:** local mock `DesignToken[]`; copied-state per token; category tabs
- **Uses:** ui-kit `Card`, `Badge`, `Button`, `Input`, `Tabs`; lucide icons

### MainDashboard
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/MainDashboard.tsx`
- **Kind:** react
- **Purpose:** Primary shell after login — header with search/user menu plus a large tabbed workspace (Projects, Assets, Setup, Design, Content, Batch Work, Exporting, QA, Posting, Client Updates).
- **Props:** `{ user: { id; name; email }; onLogout: () => void }`
- **Variants/State:** `searchQuery`, `activeTab` local state
- **Uses:** ui-kit `Button`, `Input`, `Tabs*`, `DropdownMenu*`, `Avatar*`; the 10 `tabs/*Tab` components

### ProjectDashboard
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ProjectDashboard.tsx`
- **Kind:** react
- **Purpose:** Alternate/earlier dashboard shell (simpler header/tab set: Projects, Assets, Design Tokens, Team) composing `ProjectList`, `AssetManager`, `DesignTokens`, `TeamCollaboration`.
- **Props:** `{ user: { id; name; email }; onLogout: () => void }`
- **Variants/State:** `searchQuery`, `activeTab` local state
- **Uses:** `ProjectList`, `AssetManager`, `DesignTokens`, `TeamCollaboration`; ui-kit `Button`, `Input`, `Tabs*`, `DropdownMenu*`, `Avatar*`

### ProjectList
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ProjectList.tsx`
- **Kind:** react
- **Purpose:** Grid of mock project cards showing status, progress bar, due date, team size, and asset count with a per-card actions dropdown.
- **Props:** `{ searchQuery: string }`
- **Variants/State:** local mock `Project[]`; status badges (active/in-progress/completed/on-hold)
- **Uses:** ui-kit `Card`, `Badge`, `Button`, `Progress`, `DropdownMenu*`; lucide icons

### TeamCollaboration
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/TeamCollaboration.tsx`
- **Kind:** react
- **Purpose:** Team panel showing member list with online/away status, an activity feed, and a comment thread with a send box.
- **Props:** `{ user: ... }` (via `TeamCollaborationProps`)
- **Variants/State:** local mock `TeamMember[]`, `ActivityItem[]`, `Comment[]`
- **Uses:** ui-kit `Card`, `Avatar`, `Badge`, `Button`, `Textarea`, `ScrollArea`; lucide icons

### ImageWithFallback
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps to an inline base64 SVG error placeholder if the image fails to load.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>`
- **Variants/State:** local `didError` boolean
- **Uses:** —

#### apps/creative-app/.../components/tabs (MainDashboard's tab panels — mock UI, no live wiring)

### AssetsLibraryTab
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/AssetsLibraryTab.tsx`
- **Kind:** react
- **Purpose:** Asset library tab with upload dialog, tagging fields, and asset browsing UI (mock data).
- **Props:** `none`
- **Variants/State:** local dialog-open/form state
- **Uses:** ui-kit `Card`, `Dialog*`, `Select*`, `Checkbox`, `Badge`, `Input`, `Label`, `Textarea`, `Button`

### BatchWorkTab
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/BatchWorkTab.tsx`
- **Kind:** react
- **Purpose:** Batch design operations tab (renaming/resizing/QA checks across many layers) with a QA-issue checklist.
- **Props:** `none`
- **Variants/State:** local `QAIssue[]`, checkbox selections
- **Uses:** ui-kit `Card`, `Tabs`, `Checkbox`, `Input`, `Label`, `Button`; lucide icons

### ClientUpdatesTab
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ClientUpdatesTab.tsx`
- **Kind:** react
- **Purpose:** Client-facing update tab: comment thread, engagement stats, and locked preview-link sharing.
- **Props:** `{ user: ... }` (`ClientUpdatesTabProps`)
- **Variants/State:** local `Comment[]`, tab state
- **Uses:** ui-kit `Card`, `Avatar`, `Badge`, `Tabs`, `ScrollArea`, `Textarea`, `Input`, `Button`; lucide icons

### ContentTab
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ContentTab.tsx`
- **Kind:** react
- **Purpose:** Content generation/localization tab (copy, translations, image variants) with mock generation actions.
- **Props:** `none`
- **Variants/State:** local generation/upload state
- **Uses:** ui-kit `Card`, `Tabs`, `Select`, `Checkbox`, `Badge`, `Input`, `Textarea`, `Button`; lucide icons

### DesignSystemTab
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/DesignSystemTab.tsx`
- **Kind:** react
- **Purpose:** Design-system authoring tab for color/typography/spacing tokens with copy-to-clipboard.
- **Props:** `none`
- **Variants/State:** local `ColorToken[]`, copied-state, tabs
- **Uses:** ui-kit `Card`, `Tabs`, `Select`, `Input`, `Label`, `Textarea`, `Button`; lucide icons

### DesignTab
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/DesignTab.tsx`
- **Kind:** react
- **Purpose:** Larger design workspace tab covering layout/palette/typography plus rule validation (checks/warnings) and A/B variant tracking.
- **Props:** `none`
- **Variants/State:** local tab state, validation results
- **Uses:** ui-kit `Card`, `Tabs`, `Input`, `Label`, `Button`; lucide icons

### ExportingTab
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ExportingTab.tsx`
- **Kind:** react
- **Purpose:** Export tab for generating social/platform-sized asset exports (naming presets) with export history and toast feedback.
- **Props:** `none`
- **Variants/State:** local `ExportHistoryEntry[]`, form state
- **Uses:** ui-kit `Card`, `Checkbox`, `Select`, `Input`, `Label`, `Button`; `sonner` toast; local `@/lib/asset-naming` helpers; lucide icons

### PostingTab
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/PostingTab.tsx`
- **Kind:** react
- **Purpose:** Social posting/scheduling tab across platforms (Instagram/Twitter/Facebook/LinkedIn/YouTube) with mock scheduled-post list.
- **Props:** `none`
- **Variants/State:** local post-composer + schedule state
- **Uses:** ui-kit `Card`, `Tabs`, `Badge`, `Input`, `Label`, `Textarea`, `Button`; lucide icons

### ProjectsTab
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ProjectsTab.tsx`
- **Kind:** react
- **Purpose:** Projects overview tab with create-project dialog and mock project cards/progress.
- **Props:** `none`
- **Variants/State:** local dialog-open, form fields
- **Uses:** ui-kit `Card`, `Badge`, `Progress`, `Dialog*`, `Select*`, `Input`, `Textarea`, `Label`, `Button`

### QATab
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/QATab.tsx`
- **Kind:** react
- **Purpose:** Project-management sync/QA tab showing task sync status (synced/pending/conflict) with a refresh action.
- **Props:** `none`
- **Variants/State:** local mock `PMTask[]`
- **Uses:** ui-kit `Card`, `Badge`, `Select`, `Input`, `Label`, `Button`; lucide icons

### SetupTab
- **Path:** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/SetupTab.tsx`
- **Kind:** react
- **Purpose:** Project setup/config tab (integrations, brand kit dialog, tabs of settings groups).
- **Props:** `none`
- **Variants/State:** local dialog/form state
- **Uses:** ui-kit `Card`, `Tabs`, `Dialog*`, `Select*`, `Input`, `Label`, `Textarea`, `Badge`, `Button`

#### apps/creative-app/.../components/ui (shadcn-style primitive shims — all pure barrel re-exports)

- **accordion** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/accordion.tsx` — one-line `export * from "@wa-aas/ui-kit/primitives"` re-export _(mirror/variant copy)_
- **alert-dialog** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/alert-dialog.tsx` — one-line re-export of ui-kit primitives _(mirror/variant copy)_
- **alert** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/alert.tsx` — one-line re-export of ui-kit primitives _(mirror/variant copy)_
- **aspect-ratio** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/aspect-ratio.tsx` — one-line re-export of ui-kit primitives _(mirror/variant copy)_
- **avatar** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/avatar.tsx` — one-line re-export of ui-kit primitives _(mirror/variant copy)_
- **badge** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/badge.tsx` — one-line re-export of ui-kit primitives _(mirror/variant copy)_
- **breadcrumb** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/breadcrumb.tsx` — one-line re-export of ui-kit primitives _(mirror/variant copy)_
- **button** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/button.tsx` — one-line re-export of ui-kit primitives _(mirror/variant copy)_
- **calendar** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/calendar.tsx` — one-line re-export of ui-kit primitives _(mirror/variant copy)_
- **card** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/card.tsx` — one-line re-export of ui-kit primitives _(mirror/variant copy)_
- **carousel** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/carousel.tsx` — one-line re-export of ui-kit primitives _(mirror/variant copy)_
- **chart** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/chart.tsx` — one-line re-export of ui-kit primitives _(mirror/variant copy)_
- **checkbox** `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ui/checkbox.tsx` — one-line re-export of ui-kit primitives _(mirror/variant copy)_

#### apps/creative-app/browser-smoke (Playwright/Bun browser-runtime smoke harnesses for the landing-page Builder)

### BuilderContext.browser-entry
- **Path:** `apps/creative-app/browser-smoke/BuilderContext.browser-entry.tsx`
- **Kind:** react
- **Purpose:** Test-only entry that mounts the real `BuilderProvider` plus Canvas/BreakpointControls/CommandPalette/EnhancedLayersPanel/ProjectSeoModal/PropertiesPanel/PublishDropdown/ScreenReaderAnnouncer, exposing a JSON state dump and an imperative action API on `window` for Playwright to drive undo/redo, asset/SEO edits, publish, and preview flows.
- **Props:** `none` (top-level `RuntimeHarness` component)
- **Variants/State:** extensive local state (seoOpen, assetModalOpen, publishOpen, commandPaletteOpen, exportCount, etc.); mounted flag set on `window`
- **Uses:** `BuilderProvider`/`useBuilder`, `AssetLibraryModal`, `BreakpointControls`, `Canvas`, `CommandPalette`, `EnhancedLayersPanel`, `ProjectSeoModal`, `PropertiesPanel`, `PublishDropdown`, `ScreenReaderAnnouncer` from `landing-page-builder/components/builder`; `@tanstack/react-query`, `react-dnd`

### BuilderContext.browser.test
- **Path:** `apps/creative-app/browser-smoke/BuilderContext.browser.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun+Playwright test suite that bundles the browser-entry harness, launches headless Chromium, and drives real end-to-end interactions (undo/redo, responsive style copy/reset, asset library, SEO modal, publish/unpublish, drag-reorder, command palette, a11y focus/announcements).
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `bun:test`, `@playwright/test` (`chromium`)

### BuilderExportRuntime.browser-entry
- **Path:** `apps/creative-app/browser-smoke/BuilderExportRuntime.browser-entry.tsx`
- **Kind:** react
- **Purpose:** Test-only entry mounting `BuilderProvider` + `EnhancedExportModal`, exposing actions to add/update heading/text/image elements and a JSON state dump, for verifying generated HTML/React export output in a real browser.
- **Props:** `none` (top-level `ExportRuntimeHarness` component)
- **Variants/State:** local `exportOpen` boolean; mounted flag on `window`
- **Uses:** `BuilderProvider`/`useBuilder`, `EnhancedExportModal`; `@tanstack/react-query`

### BuilderExportRuntime.browser.test
- **Path:** `apps/creative-app/browser-smoke/BuilderExportRuntime.browser.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun+Playwright suite that bundles the export-runtime harness, opens the Export modal, and verifies both generated static HTML and generated React export code render correctly (heading/text/image) when loaded in fresh Chromium pages.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `bun:test`, `@playwright/test` (`chromium`), Node `fs`/`path` for writing a temp generated React export file

<!-- bucket 0030 -->

#### apps/creative-app/browser-smoke

### PaletteDragHarness (BuilderPaletteDrag.browser-entry)
- **Path:** `apps/creative-app/browser-smoke/BuilderPaletteDrag.browser-entry.tsx`
- **Kind:** react
- **Purpose:** Standalone browser-smoke entry that mounts a real BuilderProvider/ComponentPanel/Canvas pair inside a DnD/QueryClient harness and dumps builder state to a `<pre>` for a Playwright test to read.
- **Props:** `none` (mounts to `#palette-drag-root`)
- **Variants/State:** Sets `window.__creativePaletteDragMounted` after mount; renders live `builder.elements`/history JSON for assertions.
- **Uses:** `BuilderProvider`/`useBuilder`, `Canvas`, `ComponentPanel` (landing-page-builder), `DndProvider`/`HTML5Backend`, `QueryClientProvider`.

### BuilderPaletteDrag browser test
- **Path:** `apps/creative-app/browser-smoke/BuilderPaletteDrag.browser.test.tsx`
- **Kind:** util-with-jsx (test harness, not a UI component)
- **Purpose:** Bun-build-bundles the palette-drag entry, serves it via Playwright-intercepted route, and asserts a drag-drop of a Hero palette item onto the canvas updates builder state/history.
- **Props:** `none`
- **Variants/State:** Builds an in-memory esm bundle with stubs for telemetry/project/asset storage; drives `chromium` headless.
- **Uses:** `bun:test`, `@playwright/test`, `Bun.build`.

### ParityHarness (BuilderPublicParity.browser-entry)
- **Path:** `apps/creative-app/browser-smoke/BuilderPublicParity.browser-entry.tsx`
- **Kind:** react
- **Purpose:** Mounts the builder's `ElementRenderer` next to the public `CreativeLandingPageRenderer` with a fixed set of sample elements (heading/text/image/button) to visually/DOM-compare editor output vs public rendering parity across viewport widths.
- **Props:** `none` (mounts to `#parity-root`)
- **Variants/State:** `viewportForWidth` helper picks responsive breakpoints; toggles rendering mode/viewport via internal state; sets `window.__creativeParityMounted`.
- **Uses:** `BuilderProvider`/`useBuilder`, `ElementRenderer`, `CreativeLandingPageRenderer` (app-shell-app public-ui), `QueryClientProvider`.

### BuilderPublicParity browser test
- **Path:** `apps/creative-app/browser-smoke/BuilderPublicParity.browser.test.tsx`
- **Kind:** util-with-jsx (test harness)
- **Purpose:** Bundles the parity entry and runs Playwright assertions comparing builder-editor rendering to public landing-page rendering for parity regressions.
- **Props:** `none`
- **Variants/State:** Similar bundling/stub pattern to the palette-drag test.
- **Uses:** `bun:test`, `@playwright/test`, `Bun.build`.

#### apps/creative-app/creative_components (top level)

### ApiAccess
- **Path:** `apps/creative-app/creative_components/ApiAccess.tsx`
- **Kind:** react
- **Purpose:** Full API-key management page: usage stat cards, hourly usage bar chart, create-key panel with permission toggles, key list with reveal/copy/revoke/delete, and a quick API reference table.
- **Props:** `none` (self-contained, reads `useCreativeData()`)
- **Variants/State:** Local state for keys, visible key, create-panel open, new key name/permissions; animated via `motion`/`AnimatePresence`.
- **Uses:** `useCreativeData`, `creative-toast`, lucide icons, `creativeFieldMutedClass`.

### App / CreativeAppShell
- **Path:** `apps/creative-app/creative_components/App.tsx`
- **Kind:** react (top-level app shell / provider)
- **Purpose:** Root Creative app component: wraps workspace-preferences provider, builds the router lazily from an initial visitor-fingerprint snapshot, and lazily mounts the toaster after idle/timeout.
- **Props:** `{ initialPassiveSnapshot: PassiveVisitorFingerprintSnapshot }`
- **Variants/State:** `router` state populated via effect from `createCreativeRouter`; `showToaster` gated by `requestIdleCallback` or timeout fallback.
- **Uses:** `CreativeWorkspacePreferencesProvider`, `RouterProvider`, `createCreativeRouter`, `CreativeRouteLoadingState`, `StableLoadingFallback`, `CreativeToaster` (lazy), `MotionConfig`.

### AudienceBuilder
- **Path:** `apps/creative-app/creative_components/AudienceBuilder.tsx`
- **Kind:** react (page-level container)
- **Purpose:** Orchestrates the audience-builder workflow (rules/overlap/lookalike/forecast tabs), computing reach/impression/CPM estimates client-side and saving via `useCreativeWriteMutations`.
- **Props:** `none`
- **Variants/State:** Tab state, rule groups (with AND/OR group logic), drag-reorder of conditions via refs, lookalike slider/source, overlap selection.
- **Uses:** `AudienceBuilderHeader`, `AudienceBuilderTabs`, `AudienceNameField`, `RulesEditor`, `OverlapAnalysisPanel`, `LookalikeBuilderPanel`, `ForecastPanel`, `EstimatePanel`, `useCreativeWriteMutations`.

### AuditLog
- **Path:** `apps/creative-app/creative_components/AuditLog.tsx`
- **Kind:** react (page-level)
- **Purpose:** Renders a filterable/searchable audit trail of workspace activity with category icons, severity badges, and tone-coded action labels.
- **Props:** `none` (reads `useCreativeData()`)
- **Variants/State:** Search query, category filter, severity filter local state; per-entry animated list via `motion`.
- **Uses:** `useCreativeData`, `creative-toast`, `creativeFieldClass`, lucide icons, `cn` from `@wa-aas/ui-kit`.

### CampaignDetail
- **Path:** `apps/creative-app/creative_components/CampaignDetail.tsx`
- **Kind:** react (page-level container)
- **Purpose:** Campaign detail workspace with tabbed sub-views (overview, ad groups, activity, A/B tests), live impression/click simulation, and campaign relationship context.
- **Props:** `none` (route param `id` via `useParams`)
- **Variants/State:** `tab` state, live campaign metrics ticking, expanded ad-group id; tabs animate with `AnimatePresence`.
- **Uses:** `CampaignOverviewTab`, `CampaignAdGroupsTab`, `CampaignActivityTab`, `CampaignAbTestsTab`, `CampaignDetailHeader`, `CampaignDetailTabs`, `CampaignBudgetProgress`, `useCampaignActions`, `useCampaignById`, `useCreativeWriteMutations`.

### CampaignWizard
- **Path:** `apps/creative-app/creative_components/CampaignWizard.tsx`
- **Kind:** react (page-level multi-step wizard)
- **Purpose:** Multi-step campaign creation wizard (objective → budget/schedule → audience → placement → creative → review) that assembles `CampaignData` and launches/creates a campaign, reporting platform events and onboarding activation.
- **Props:** `none`
- **Variants/State:** Step index/state machine driving `ObjectiveStep`/`BudgetScheduleStep`/`AudienceStep`/`PlacementStep`/`CreativeStep`/`ReviewStep`; loading state while launching.
- **Uses:** wizard-steps components, `CreativeSurfaceStatusNotice`, `createCampaignFromWizardData`, `useCreativeWriteMutations`, `activateOnboarding`, `motion`/`AnimatePresence`.

### CreativeCommandPalette
- **Path:** `apps/creative-app/creative_components/CreativeCommandPalette.tsx`
- **Kind:** react
- **Purpose:** Cmd-K style global command palette for the Creative app — searches pages/campaigns/creatives/audiences/assets and actions, with a mobile trigger button and hotkey binding.
- **Props:** `{ menusReady?: boolean }`
- **Variants/State:** `open` state, `useHotkey` binding to toggle; builds `items` via `useMemo` from route catalog + query data.
- **Uses:** `WorkspaceCommandPalette` (`@wa-aas/app-shell`), `useHotkey`, `getCreativeDataQueryOptions`, asset/audience/creative deep-link helpers, `getCreativeCatalogRoutes`.

### CreativePageKit
- **Path:** `apps/creative-app/creative_components/CreativePageKit.tsx`
- **Kind:** react (shared local UI-kit / primitives file, multiple exports)
- **Purpose:** Local building-block library for Creative pages: page intro header, metric grid, toolbar surface, filter chips/pill groups, search field, view toggle, selection toggle, clear-filters button, and empty state — used across asset/audience/campaign pages.
- **Props:** Each export has its own prop shape, e.g. `CreativePageIntro({ eyebrow?, eyebrowIcon?, title, description, actions?, className? })`; others similar with `children`/callback props — see file for the full set (`CreativeMetricGrid`, `CreativeToolbarSurface`, `CreativeFilterChip`, `CreativeFilterPillGroup`, `CreativeSearchField`, `CreativeViewToggle`, `CreativeSelectionToggleButton`, `CreativeClearFiltersButton`, `CreativeToolbarInfoChip`, empty-state component).
- **Variants/State:** Stateless presentational components.
- **Uses:** `Input`, `cn` (`@wa-aas/ui-kit`), `creativeFieldMutedClass`, lucide icons (`CheckSquare`, `Search`, `Square`).

### CreativeStudio (re-export)
- **Path:** `apps/creative-app/creative_components/CreativeStudio.tsx`
- **Kind:** util (barrel re-export)
- **Purpose:** One-line re-export of `CreativeStudio` from `@/app/features/creatives/studio-page`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@/app/features/creatives/studio-page`.

### CreativeSurfaceStatusNotice
- **Path:** `apps/creative-app/creative_components/CreativeSurfaceStatusNotice.tsx`
- **Kind:** react
- **Purpose:** Currently a no-op stub component (always returns `null`) despite accepting title/description props — placeholder for a surface status banner.
- **Props:** `{ title?: string; description: string }`
- **Variants/State:** None; always renders nothing.
- **Uses:** —

### Layout (Creative)
- **Path:** `apps/creative-app/creative_components/Layout.tsx`
- **Kind:** layout
- **Purpose:** Top-level Creative app shell layout: theme application, responsive sidebar/topbar composition, mobile nav overlay, department chat panel, workspace bootstrap/reconnect event reporting, and `<Outlet/>` for routed pages.
- **Props:** likely `none` (route layout, uses hooks internally) — consumes context/hooks rather than explicit props.
- **Variants/State:** Tracks theme, responsive breakpoints (tablet/desktop-large media queries), mobile nav open/close, workspace connectivity mode.
- **Uses:** `Sidebar`, `TopBar`, `CreativeCurrentUserProvider`, `CreativeDateRangeProvider`, `CreativeDataProvider`, `DepartmentChatPanel`, `CreativeWorkspaceErrorPanel`/`CreativeWorkspaceLoadingPanel`, `useCreativeWorkspaceShell`, `useMobileNavigationOverlay`.

### Sidebar (Creative)
- **Path:** `apps/creative-app/creative_components/Sidebar.tsx`
- **Kind:** react (navigation component)
- **Purpose:** Collapsible/foldered Creative app sidebar nav with active-state accent rail styling, grouped nav sections, and mobile close button.
- **Props:** `{ collapsed?: boolean; menusReady?: boolean; workspaceMode?: "live"|"offline"; onToggle?: () => void; onClose?: () => void; closeButtonRef?: Ref<HTMLButtonElement> }`
- **Variants/State:** Open/closed folder & group ids (persisted via `sidebar-model` helpers); active-item highlighting via `useLocation`.
- **Uses:** `LaunchpadBrand`, `getCreativeNavigationSections`, `sidebar-model` helpers, `getCreativeLabRuntimeConfig`, lucide icons.

### TeamManagement
- **Path:** `apps/creative-app/creative_components/TeamManagement.tsx`
- **Kind:** react (page-level)
- **Purpose:** Team roster management: role tiles (admin/editor/viewer) with descriptions, invite flow, per-member edit/delete, search/filter via `useEntityFilter`.
- **Props:** `none` (reads `useCreativeData()`)
- **Variants/State:** members list, invite panel open/email/role, editing member id; role config table drives icon/tone per role.
- **Uses:** `useCreativeData`, `useEntityFilter`, `creative-toast`, `creativeFieldClass`/`creativeFieldMutedClass`, lucide icons, `motion`/`AnimatePresence`.

### TopBar (Creative)
- **Path:** `apps/creative-app/creative_components/TopBar.tsx`
- **Kind:** react (header component)
- **Purpose:** Workspace top header: mobile menu trigger, page title with status chips, `CreativeCommandPalette`, primary action button, theme toggle, date-range control.
- **Props:** `{ menusReady?: boolean; workspaceMode?: "live"|"offline"; onMenuClick?: () => void; theme: AppTheme; nextTheme: AppTheme; onThemeToggle: () => void }`
- **Variants/State:** Header-local date range via `useCreativeDateRange`.
- **Uses:** `CreativeCommandPalette`, `LaunchpadBrand`, `getCreativeShellPrimaryAction`, `getCreativeDataQueryOptions`, `getCreativePageLabel`, `date-range-context`.

#### apps/creative-app/creative_components/asset_components

### AssetBulkActionsBar
- **Path:** `apps/creative-app/creative_components/asset_components/AssetBulkActionsBar.tsx`
- **Kind:** react
- **Purpose:** Sticky action bar shown when assets are selected, offering queue-for-testing, approve, archive, and clear-selection actions.
- **Props:** `{ selectedCount: number; onApprove: () => void; onArchive: () => void; onClear: () => void; onQueueForTesting: () => void }`
- **Variants/State:** Renders `null` when `selectedCount <= 0`.
- **Uses:** `Button` (`@wa-aas/ui-kit`), lucide icons.

### AssetDetailPanel
- **Path:** `apps/creative-app/creative_components/asset_components/AssetDetailPanel.tsx`
- **Kind:** react
- **Purpose:** Slide-over detail sheet for a single marketing asset: preview, metadata grid, performance block, placement chips, and status transition actions.
- **Props:** `{ asset: MarketingAssetRecord | null; onClose: () => void; onOpenBrief: (asset) => void; onSetStatus: (assetId, status) => void; onUpdateAssetStatus: (assetId) => void }`
- **Variants/State:** Sheet open/closed driven by `asset !== null`.
- **Uses:** `Sheet`/`SheetContent`/etc (`@wa-aas/ui-kit`), `AssetMetaGrid`/`PerformanceBlock`/`PlacementChips` (from `AssetGrid`), `AssetPreview`, `asset-library` helpers.

### AssetGrid (+ AssetMetaGrid, PerformanceBlock, PlacementChips)
- **Path:** `apps/creative-app/creative_components/asset_components/AssetGrid.tsx`
- **Kind:** react
- **Purpose:** Grid-card layout of marketing assets with per-card selection toggle, quick-open, and status update action; also exports shared sub-pieces (`AssetMetaGrid`, `PerformanceBlock`, `PlacementChips`) reused by the detail panel.
- **Props:** `{ assets: MarketingAssetRecord[]; selectedSet: Set<number>; onOpenAsset, onToggleSelection, onUpdateAssetStatus }`
- **Variants/State:** Stateless; driven by parent-owned selection set.
- **Uses:** `AssetPreview`, `asset-library` (`getStatusActionLabel`), `formatNumber`, `Button`.

### AssetLibraryFilters
- **Path:** `apps/creative-app/creative_components/asset_components/AssetLibraryFilters.tsx`
- **Kind:** react (toolbar)
- **Purpose:** Asset library toolbar: search field, status/type filter chips, grid/list view toggle, select-all, and clear-filters, plus concept/placement coverage indicators.
- **Props:** `{ activeConcepts, allFilteredSelected, placementCoverage, searchQuery, selectedStatus, selectedType, view, onClearFilters, onSearchQueryChange, ... }` (full callback set for filter/view state changes)
- **Variants/State:** `view: "grid" | "list"` type; all state lifted to parent.
- **Uses:** `CreativePageKit` primitives (`CreativeClearFiltersButton`, `CreativeFilterChip`, `CreativeFilterPillGroup`, `CreativeSearchField`, `CreativeSelectionToggleButton`, `CreativeToolbarInfoChip`, `CreativeToolbarSurface`, `CreativeViewToggle`), `asset-library` `typeConfig`.

### AssetLibraryHeader
- **Path:** `apps/creative-app/creative_components/asset_components/AssetLibraryHeader.tsx`
- **Kind:** react
- **Purpose:** Page header for the Assets library with eyebrow label, title/description, and "Naming Rules"/create-asset action buttons.
- **Props:** `{ onCreateAsset: () => void; onOpenNamingRules: () => void }`
- **Variants/State:** —
- **Uses:** `Button` (`@wa-aas/ui-kit`), lucide icons (`FolderOpen`, `Plus`, `Tag`).

### AssetLibraryMix
- **Path:** `apps/creative-app/creative_components/asset_components/AssetLibraryMix.tsx`
- **Kind:** react
- **Purpose:** Coverage/mix summary cards showing per-type asset counts alongside approved/testing/CTR stats.
- **Props:** `{ assets: MarketingAssetRecord[]; approvedAssets: number; averageCtr: number; placementCoverage: number; testingAssets: number }`
- **Variants/State:** Derives per-type coverage cards via `Object.entries(typeConfig)`.
- **Uses:** `Card`/`CardContent`/`CardHeader`/`CardTitle` (`@wa-aas/ui-kit`), `formatNumber`, `asset-library` (`defaultPlacements`, `typeConfig`).

### AssetListTable
- **Path:** `apps/creative-app/creative_components/asset_components/AssetListTable.tsx`
- **Kind:** react
- **Purpose:** Table/list view (with mobile card fallback) of marketing assets with select-all, per-row selection, open, and status-update actions.
- **Props:** `{ allFilteredSelected, assets, selectedSet, onOpenAsset, onToggleSelectAllFiltered, onToggleSelection, onUpdateAssetStatus }`
- **Variants/State:** Responsive: card list on mobile (`md:hidden`), table otherwise.
- **Uses:** `AssetPreview`, `asset-library` (`getStatusActionLabel`, `statusStyles`, `typeConfig`), `formatNumber`, `Button`.

### AssetNamingBuilder
- **Path:** `apps/creative-app/creative_components/asset_components/AssetNamingBuilder.tsx`
- **Kind:** react (form)
- **Purpose:** Form for building a standardized asset name from type/concept/variant/version fields plus a note, with save-pattern and create-asset actions.
- **Props:** `{ assetType, concept, generatedAssetName, note, variant, version, onAssetTypeChange, onConceptChange, onCreateAsset, onNoteChange, onSaveNamingPattern, onVariantChange, onVersionChange }`
- **Variants/State:** Fully controlled by parent.
- **Uses:** `Button`, `Card`/`CardContent`/`CardHeader`/`CardTitle`, `Input`, `Textarea` (`@wa-aas/ui-kit`), `marketingAssetNamingTemplate`, `asset-library` helpers.

### AssetPreview
- **Path:** `apps/creative-app/creative_components/asset_components/AssetPreview.tsx`
- **Kind:** react
- **Purpose:** Renders a type-aware visual preview tile for a marketing asset (image/video/sound waveform/etc.) with gradient background keyed off asset type accent color.
- **Props:** `{ asset: MarketingAssetRecord }`
- **Variants/State:** Type-specific rendering branch (e.g. sound waveform bars for audio assets).
- **Uses:** `asset-library` (`statusStyles`, `typeConfig`), lucide icons (`ArrowUpRight`, `Video`, `Volume2`).

### AssetStatsCards
- **Path:** `apps/creative-app/creative_components/asset_components/AssetStatsCards.tsx`
- **Kind:** react
- **Purpose:** KPI card row summarizing total/approved/testing asset counts and average CTR.
- **Props:** `{ totalAssets: number; approvedAssets: number; testingAssets: number; averageCtr: number }`
- **Variants/State:** Stateless.
- **Uses:** `formatNumber`, lucide icons (`Activity`, `BarChart3`, `CheckCircle2`, `FolderOpen`).

#### apps/creative-app/creative_components/audience-builder

### AttributePickers
- **Path:** `apps/creative-app/creative_components/audience-builder/AttributePickers.tsx`
- **Kind:** react
- **Purpose:** Expandable "Netflix 1P Data Layers" catalog picker letting users add targeting rule conditions from categorized attribute lists.
- **Props:** `{ expandedCatalog: string | null; ruleGroups: RuleGroup[]; onAddCondition, onSetExpandedCatalog }`
- **Variants/State:** Category expand/collapse driven by `expandedCatalog`; `AnimatePresence` for expand transitions.
- **Uses:** `dataCatalog` (`audience-builder-data`), `creative-toast`, lucide icons.

### AudienceBuilderHeader
- **Path:** `apps/creative-app/creative_components/audience-builder/AudienceBuilderHeader.tsx`
- **Kind:** react
- **Purpose:** Header for the Audience Builder page with back button, title/subtitle, and Save action.
- **Props:** `{ onBack: () => void; onSave: () => void }`
- **Variants/State:** —
- **Uses:** lucide icons (`ArrowLeft`, `CheckCircle`).

### AudienceBuilderTabs
- **Path:** `apps/creative-app/creative_components/audience-builder/AudienceBuilderTabs.tsx`
- **Kind:** react
- **Purpose:** Horizontal tab strip (rules/overlap/lookalike/forecast) for switching Audience Builder views.
- **Props:** `{ tabs: BuilderTabConfig[]; activeTab: BuilderTab; onTabChange: (tab) => void }`
- **Variants/State:** Active-tab styling.
- **Uses:** `BuilderTab`/`BuilderTabConfig` types.

### AudienceNameField
- **Path:** `apps/creative-app/creative_components/audience-builder/AudienceNameField.tsx`
- **Kind:** react
- **Purpose:** Labeled text input for naming the audience being built.
- **Props:** `{ audienceName: string; onAudienceNameChange: Dispatch<SetStateAction<string>> }`
- **Variants/State:** Controlled input.
- **Uses:** `creativeFieldMutedClass`.

### EstimatePanel
- **Path:** `apps/creative-app/creative_components/audience-builder/EstimatePanel.tsx`
- **Kind:** react (sidebar panel)
- **Purpose:** Sticky "Live Estimate" sidebar showing reach/impressions/CPM figures and the active-rules summary while building an audience.
- **Props:** `{ ruleGroups, totalConditions, estimatedReach, estimatedImpressions, estimatedCPM, reachMultiplier, formatNumber }`
- **Variants/State:** —
- **Uses:** `SegmentSummary`, `motion`, lucide `Target`.

### ForecastPanel
- **Path:** `apps/creative-app/creative_components/audience-builder/ForecastPanel.tsx`
- **Kind:** react
- **Purpose:** "Audience Forecast" tab content visualizing projected reach/impressions/CPM/rule-group impact, with an empty state when no conditions exist.
- **Props:** `{ totalConditions, estimatedReach, estimatedImpressions, estimatedCPM, reachMultiplier, ruleGroupCount, formatNumber }`
- **Variants/State:** Empty-state branch when `totalConditions === 0`.
- **Uses:** `motion`, lucide icons (`BarChart3`, `DollarSign`, `Eye`, `GitBranch`, `Info`, `SlidersHorizontal`, `Target`).

### LogicToggle
- **Path:** `apps/creative-app/creative_components/audience-builder/LogicToggle.tsx`
- **Kind:** react
- **Purpose:** Small pill toggle button switching a rule group's logic between AND/OR.
- **Props:** `{ logic: LogicOp; onChange: (logic: LogicOp) => void }`
- **Variants/State:** Two visual states (AND vs OR coloring).
- **Uses:** `LogicOp` type only.

### LookalikeBuilderPanel
- **Path:** `apps/creative-app/creative_components/audience-builder/LookalikeBuilderPanel.tsx`
- **Kind:** react
- **Purpose:** "Lookalike Audience Builder" tab: source-segment selector and similarity slider producing reach/match-rate estimates.
- **Props:** `{ lookalikeSource, lookalikeSlider, lookalikeReach, lookalikeMatch, onLookalikeSourceChange, onLookalikeSliderChange }`
- **Variants/State:** Slider-driven.
- **Uses:** `overlapSegments` (mock data), `creativeFieldMutedClass`/`creativeRangeClass`, `formatNum`, `motion`, lucide icons.

### OverlapAnalysisPanel
- **Path:** `apps/creative-app/creative_components/audience-builder/OverlapAnalysisPanel.tsx`
- **Kind:** react
- **Purpose:** "Overlap" tab: lets users select 2+ segments and computes combined reach/overlap size/overlap rate, rendering a Venn diagram.
- **Props:** `{ selectedOverlap: string[]; onSelectedOverlapChange: Dispatch<SetStateAction<string[]>> }`
- **Variants/State:** Overlap stats computed only when ≥2 segments selected.
- **Uses:** `VennDiagram`, `overlapSegments`, `formatNum`, `creative-toast`, `motion`.

### RulePill
- **Path:** `apps/creative-app/creative_components/audience-builder/RulePill.tsx`
- **Kind:** react
- **Purpose:** Draggable pill representing one targeting rule condition, with category icon, remove button, and drag-start handoff for reordering.
- **Props:** `{ condition: RuleCondition; onRemove: () => void; onDragStart: (event) => void }`
- **Variants/State:** Draggable (`draggable`, `onDragStartCapture`); animated mount/unmount via `motion`.
- **Uses:** `dataCatalog`, lucide icons (`GripVertical`, `Target`, `X`).

### RulesEditor
- **Path:** `apps/creative-app/creative_components/audience-builder/RulesEditor.tsx`
- **Kind:** react
- **Purpose:** "Rules" tab: renders rule groups with AND/OR logic toggles, drag-and-drop condition pills, add-condition catalog picker, and add/remove group controls.
- **Props:** `{ expandedCatalog, groupLogic, ruleGroups, onAddCondition, onAddGroup, onDrop, onDragStart, onRemoveCondition, onRemoveGroup, onSetExpandedCatalog, onSetGroupLogic, onToggleGroupLogic }`
- **Variants/State:** Delegates most local UI state to parent; animates additions via `AnimatePresence`.
- **Uses:** `AttributePickers`, `LogicToggle`, `RulePill`, lucide icons (`Plus`, `Trash2`).

### SegmentSummary
- **Path:** `apps/creative-app/creative_components/audience-builder/SegmentSummary.tsx`
- **Kind:** react
- **Purpose:** Compact scrollable list of all active rule conditions across groups, shown in the estimate sidebar.
- **Props:** `{ ruleGroups: RuleGroup[] }`
- **Variants/State:** Stateless.
- **Uses:** `RuleGroup` type only.

### VennDiagram
- **Path:** `apps/creative-app/creative_components/audience-builder/VennDiagram.tsx`
- **Kind:** react
- **Purpose:** SVG-based 2–3-circle Venn diagram visualizing selected audience segment overlap, with gradient fills per segment.
- **Props:** `{ segments: { name: string; color: string; size: number }[]; formatNumber: (value: number) => string }`
- **Variants/State:** Renders `null` for zero segments; supports up to 3 displayed circles.
- **Uses:** `motion` (`motion/react`).

<!-- bucket 0031 -->

#### apps/creative-app/creative_components/audience-builder

### VennDiagram
- **Path:** `apps/creative-app/creative_components/audience-builder/VennDiagram.tsx`
- **Kind:** react
- **Purpose:** Renders an animated SVG 3-circle Venn diagram of audience segments with gradient fills, segment labels/sizes, and an overlap estimate.
- **Props:** `{ segments: { name: string; color: string; size: number }[]; formatNumber: (value: number) => string }`
- **Variants/State:** Shows up to 3 segments; overlap text only if ≥2 segments; returns null if empty.
- **Uses:** `motion/react` (motion.circle)

#### apps/creative-app/creative_components/campaign-detail

### CampaignAbTestsTab
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignAbTestsTab.tsx`
- **Kind:** react
- **Purpose:** Displays a campaign's A/B tests with confidence bars, winner badges, and per-variant metrics; includes local `VariantMetric` subcomponent.
- **Props:** `{ campaign: CreativeCampaignRecord }`
- **Variants/State:** Confidence-based color thresholds (>=95 success, >=80 warning); winner highlight styling.
- **Uses:** lucide-react icons, motion/react, creative-toast, formatNumber util

### CampaignActivityTab
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignActivityTab.tsx`
- **Kind:** react
- **Purpose:** Renders a timeline/activity log for a campaign with icon-coded entry types and staggered fade-in animation.
- **Props:** `{ campaign: CreativeCampaignRecord }`
- **Variants/State:** Color map per activity type (audience/budget/create/creative/status).
- **Uses:** motion/react, campaign-detail-utils (activityIcons)

### CampaignAdGroupsTab
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignAdGroupsTab.tsx`
- **Kind:** react
- **Purpose:** Expandable list of a campaign's ad groups with budget/impression/CTR metrics and per-group actions (edit/pause/duplicate); local `Metric`, `Stat`, `ActionButton` subcomponents.
- **Props:** `{ campaign: CreativeCampaignRecord; expandedAdGroup: string | null; onExpandedAdGroupChange: (id: string | null) => void }`
- **Variants/State:** Expand/collapse animation via AnimatePresence; placement icon varies by CTV/Mobile/Desktop.
- **Uses:** lucide-react, motion/react (AnimatePresence), creative-toast, formatNumber, campaign-detail-utils (statusColors)

### CampaignBudgetProgress
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignBudgetProgress.tsx`
- **Kind:** react
- **Purpose:** Animated budget utilization progress bar showing spent/remaining/percent values.
- **Props:** `{ budgetPct: number; budgetValue: number; remainingValue: number; spentValue: number }`
- **Variants/State:** Bar color changes by budgetPct threshold (>80 primary, >50 warning, else success).
- **Uses:** motion/react

### CampaignDetailHeader
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignDetailHeader.tsx`
- **Kind:** react
- **Purpose:** Campaign detail page header: back button, name, status badge, live indicator, meta line, pause/activate and settings actions.
- **Props:** `{ campaign: CreativeCampaignRecord; onBack: () => void; onToggleActive: () => void }`
- **Variants/State:** Status icon/colors from campaign-detail-utils; "Live" pulse shown when active.
- **Uses:** lucide-react, campaign-detail-utils (statusColors, statusIcons)

### CampaignDetailTabs
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignDetailTabs.tsx`
- **Kind:** react
- **Purpose:** Horizontal tab bar for switching between campaign detail sub-views.
- **Props:** `{ activeTab: CampaignDetailTab; onTabChange: (tab: CampaignDetailTab) => void }`
- **Variants/State:** Active tab highlighted via `bg-muted`.
- **Uses:** campaign-detail-utils (campaignDetailTabs)

### CampaignKpiCard
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignKpiCard.tsx`
- **Kind:** react
- **Purpose:** Single KPI stat card with icon, label, value, optional trend delta and "LIVE" pulse indicator.
- **Props:** `{ icon: LucideIcon; label: string; value: string; change?: string; positive?: boolean; live?: boolean }`
- **Variants/State:** positive/negative trend coloring (TrendingUp/TrendingDown); optional live badge.
- **Uses:** lucide-react, motion/react

### CampaignOverviewTab
- **Path:** `apps/creative-app/creative_components/campaign-detail/CampaignOverviewTab.tsx`
- **Kind:** react
- **Purpose:** Campaign overview dashboard: KPI card row, brief/team/deliverables/assets cards, relationship groups, and two Recharts (area + bar) performance charts. Composes several local subcomponents (`CampaignBriefCard`, `CampaignTeamCard`, `CampaignDeliverablesCard`, `CampaignAssetsCard`, `CampaignRelationshipCard`, `CampaignPerformanceChart`, `CampaignSpendChart`).
- **Props:** `{ campaign: CreativeCampaignRecord; liveClicks: number; liveImpressions: number; relationshipContext?: CreativeCampaignContext }`
- **Variants/State:** Relationship card renders only if context present; charts have animation disabled.
- **Uses:** `@wa-aas/ui-kit` chart components (Area/Bar/ResponsiveContainer/Tooltip/XAxis/YAxis), CampaignKpiCard, creative-data selectors, lucide-react, motion/react

#### apps/creative-app/creative_components (top-level)

### creative-data (barrel)
- **Path:** `apps/creative-app/creative_components/creative-data.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export module exposing creative-runtime provider/hooks, query options, diagnostics, context-pack builders, content-model selectors, and data selectors/types.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@/app/data/creative-runtime/*` modules

### CreativeToaster / toast
- **Path:** `apps/creative-app/creative_components/creative-toast.tsx`
- **Kind:** react
- **Purpose:** Wraps sonner's `Toaster` with themed styling and a `toast` helper object (success/info/warning/error/loading/promise) applying default durations.
- **Props:** `ToasterProps` (passthrough) for `CreativeToaster`; `toast` export takes no props.
- **Variants/State:** —
- **Uses:** sonner (Toaster, toast)

### CreativeCurrentUserProvider / useCreativeCurrentUser
- **Path:** `apps/creative-app/creative_components/current-user.tsx`
- **Kind:** context/provider
- **Purpose:** React Query-backed current-user provider for the creative app with offline/seed-data fallback and "not yet implemented" handling for the profile API; exposes `useCreativeCurrentUser` hook.
- **Props:** `{ children: ReactNode; loadingFallback?: ReactNode }`
- **Variants/State:** live vs offline bootstrap mode; localStorage-persisted last-sync timestamp.
- **Uses:** `@tanstack/react-query`, `@wa-aas/static-server` (fetchCurrentUser), `@wa-aas/app-shell/offline/messaging`

### CreativeDateRangeProvider / useCreativeDateRange
- **Path:** `apps/creative-app/creative_components/date-range-context.tsx`
- **Kind:** context/provider
- **Purpose:** Provides a selectable date-range (today/7d/30d/quarter) context plus date-window/parsing helper functions used across the creative app.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** Default range "7d"; exposes label/shortLabel/setDateRange.
- **Uses:** React context/useState/useMemo

### RootLayout
- **Path:** `apps/creative-app/creative_components/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root layout for the creative app; imports design-system/app CSS and renders `<html><body>{children}</body></html>`.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** app-shell creative CSS, app.css, sandbox-design-tokens.css, creative-animation-examples.css

### loading (re-export shim)
- **Path:** `apps/creative-app/creative_components/loading.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Thin re-export shim pointing to the canonical `src/app/loading.next` route loader so component-dir imports resolve to one source.
- **Props:** none (re-export)
- **Variants/State:** —
- **Uses:** `../src/app/loading.next`

### createCreativeRouter
- **Path:** `apps/creative-app/creative_components/routes.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Builds the creative app's React Router `createBrowserRouter` config: lazy-loads ~60 page components (dashboard, campaigns, audiences, studio, sales workspace pages, roadmap pages, templates, analytics, settings redirects, etc.) and wires them under the creative base path with Suspense fallbacks.
- **Props:** function `createCreativeRouter(initialPassiveSnapshot: PassiveVisitorFingerprintSnapshot)` — not component props.
- **Variants/State:** Includes a `CreativeBillingRedirect` inline component that reports checkout status and redirects to profile billing.
- **Uses:** react-router, StableLoadingFallback, CreativeRouteLoadingState, dozens of lazily-imported page modules

### SkeletonChart
- **Path:** `apps/creative-app/creative_components/skeleton-loaders.tsx`
- **Kind:** react
- **Purpose:** Simple aria-hidden skeleton placeholder for a chart (title/action/plot blocks).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

#### apps/creative-app/creative_components/creative_components (creative library UI kit)

### CreativeActionMenu
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeActionMenu.tsx`
- **Kind:** react
- **Purpose:** Dropdown menu of per-creative actions (preview/edit/duplicate/send to review/approve/request changes/archive).
- **Props:** `{ creative: CreativeRecord; openMenuId: number | null; onMenuOpenChange: (creativeId: number, open: boolean) => void; actions: CreativeLibraryActions }`
- **Variants/State:** Controlled open state keyed by creative id.
- **Uses:** `@wa-aas/ui-kit` DropdownMenu*, lucide-react

### CreativeBulkActionsBar
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeBulkActionsBar.tsx`
- **Kind:** react
- **Purpose:** Bulk-action toolbar shown when creatives are selected (send to review, duplicate, archive, clear selection).
- **Props:** `{ selectedCount: number; onSendToReview: () => void; onDuplicate: () => void; onArchive: () => void; onClear: () => void }`
- **Variants/State:** Renders null when `selectedCount <= 0`.
- **Uses:** lucide-react

### CreativeCardGrid
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeCardGrid.tsx`
- **Kind:** react
- **Purpose:** Grid of creative cards (preview, type badge, selection toggle, action menu, name/status/metrics) with staggered entrance animation.
- **Props:** `{ creatives: CreativeRecord[]; selectedSet: Set<number>; openMenuId: number | null; onToggleSelection; onMenuOpenChange; actions: CreativeLibraryActions }`
- **Variants/State:** Selected vs unselected checkbox icon; hover reveal of action menu.
- **Uses:** motion/react, CreativePreview, CreativeActionMenu, list-logic (statusColors/typeColors)

### CreativeDetailSheet
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeDetailSheet.tsx`
- **Kind:** react
- **Purpose:** Slide-over sheet showing full creative detail: preview, KPI stats, next-actions, details, placements, campaigns, note, reviewer comments (with add-comment form), and approval history, plus footer action buttons.
- **Props:** `{ creative: CreativeRecord | null; comments: CreativeReviewComment[]; approvalHistory: CreativeApprovalHistoryEntry[]; commentDraft: string; onCommentDraftChange; onAddComment: () => void; onClose: () => void; actions: CreativeLibraryActions }`
- **Variants/State:** Sheet open bound to `creative !== null`; empty states for comments.
- **Uses:** `@wa-aas/ui-kit` Sheet*, CreativePreview, list-logic (statusColors), fieldTokens

### CreativeEmptyState
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeEmptyState.tsx`
- **Kind:** react
- **Purpose:** Empty-state panel shown when no creatives match search/filters, with a "Clear filters" action.
- **Props:** `{ onClearFilters: () => void }`
- **Variants/State:** —
- **Uses:** lucide-react (Sparkles)

### CreativeLibraryHeader
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeLibraryHeader.tsx`
- **Kind:** react
- **Purpose:** Page header for the creative library: title, filtered/total count summary, and Upload/Loader Lab/Create Creative actions.
- **Props:** `{ filteredCount: number; totalCount: number; dateRangeLabel: string; onUpload; onOpenLoaderLab; onCreate }`
- **Variants/State:** —
- **Uses:** lucide-react, motion/react

### CreativeLibrarySections (barrel)
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeLibrarySections.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of the creative library UI pieces (bulk actions bar, card grid, empty state, header, toolbar, list table, saved views bar) and shared types.
- **Props:** none (re-export)
- **Variants/State:** —
- **Uses:** sibling components in this directory

### CreativeLibraryToolbar
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeLibraryToolbar.tsx`
- **Kind:** react
- **Purpose:** Search/filter/sort toolbar for the creative library: search field, grid/list view toggle, select-all toggle, status/type/performance filters, sort select, clear filters.
- **Props:** Large controlled-props object covering searchQuery, view, filters (status/type/performance), sortBy, and their change handlers plus `onClearFilters`.
- **Variants/State:** —
- **Uses:** CreativePageKit primitives (CreativeSearchField, CreativeViewToggle, CreativeToolbarSelect, etc.), lucide-react

### CreativeListTable
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeListTable.tsx`
- **Kind:** react
- **Purpose:** Responsive creative list: card layout on mobile, full data table (checkbox, preview, type, format, status, impressions, CTR, actions) on desktop.
- **Props:** `{ creatives: CreativeRecord[]; selectedSet: Set<number>; allFilteredSelected: boolean; openMenuId: number | null; onToggleSelection; onToggleSelectAllFiltered; onMenuOpenChange; actions: CreativeLibraryActions }`
- **Variants/State:** Mobile card view vs desktop table view (Tailwind responsive classes).
- **Uses:** motion/react, CreativePreview, CreativeActionMenu, list-logic (statusColors/typeColors)

### CreativePreview
- **Path:** `apps/creative-app/creative_components/creative_components/CreativePreview.tsx`
- **Kind:** react
- **Purpose:** Mock ad-preview renderer showing video/display/interactive layout mockups (headline, body, CTA, QR-style grid) with gradient background keyed by index.
- **Props:** `{ creative: CreativeRecord; previewIndex: number; compact?: boolean }`
- **Variants/State:** Three layout variants (video/display/interactive); compact sizing mode.
- **Uses:** lucide-react (Play)

### CreativeSavedViewsBar
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeSavedViewsBar.tsx`
- **Kind:** react
- **Purpose:** Row of saved-view selector cards (label, count, description) for quickly applying a saved creative library filter.
- **Props:** `{ savedViews: SavedViewOption[]; activeSavedView: SavedViewId; onApplySavedView: (savedView: SavedViewId) => void }`
- **Variants/State:** Active-view highlighted styling.
- **Uses:** —

### CreativeStudioPreviewTab
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeStudioPreviewTab.tsx`
- **Kind:** react
- **Purpose:** Studio "preview" tab simulating how a creative appears on CTV, mobile, and desktop placements with mocked player/browser chrome.
- **Props:** `{ previewPlacement: "ctv" | "desktop" | "mobile"; onPreviewPlacementChange: (value) => void }`
- **Variants/State:** Three placement-specific mock layouts.
- **Uses:** motion/react, lucide-react, studio-config (browserPreviewTiles, formatPreviewPlacementLabel)

### CreativeStudioSpecsTab
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeStudioSpecsTab.tsx`
- **Kind:** react
- **Purpose:** Expandable accordion of placement creative specs (resolution, aspect ratio, size, codec, fps, bitrate, audio) linking out to design-system spec pages.
- **Props:** `{ expandedSpec: string | null; onExpandedSpecChange: (value: string | null) => void }`
- **Variants/State:** Expand/collapse per placement via AnimatePresence.
- **Uses:** motion/react, react-router Link, studio-config (placementSpecs, getPlacementSpecDesignSystemHref)

### CreativeStudioUploadTab
- **Path:** `apps/creative-app/creative_components/creative_components/CreativeStudioUploadTab.tsx`
- **Kind:** react
- **Purpose:** Asset upload tab: placement/format/campaign selectors, drag-and-drop upload zone, per-asset validation status/progress/checks list, and attach/remove actions. Includes local `StatusBadge` subcomponent.
- **Props:** Large controlled-props object: `assetValidationResults`, `assets`, `campaigns`, `fileInputRef`, `handleDrop`, `handleFileSelect`, `isDraggingOver`, selection/placement/format state + setters, `validationSummary`, `linkedAssetCount`.
- **Variants/State:** Per-asset status (uploading/transcoding/validating/ready/error); drag-over highlight.
- **Uses:** motion/react (AnimatePresence), react-router Link, lucide-react, studio-config (placementSpecs, validFormats, formatSizeLimit)

#### apps/creative-app/creative_components/wizard-steps

### AudienceStep
- **Path:** `apps/creative-app/creative_components/wizard-steps/AudienceStep.tsx`
- **Kind:** react
- **Purpose:** Campaign wizard step for defining an audience: choose existing vs new, demographics (age range/gender), searchable location/interest pickers, and an estimated-size summary.
- **Props:** `{ data: CampaignData; updateData: (data: Partial<CampaignData>) => void }`
- **Variants/State:** create vs existing audience mode; local search state for locations/interests.
- **Uses:** lucide-react, motion/react, mock-audience-steps data, fieldTokens

### BudgetScheduleStep
- **Path:** `apps/creative-app/creative_components/wizard-steps/BudgetScheduleStep.tsx`
- **Kind:** react
- **Purpose:** Campaign wizard step for budget type/amount, start/end date scheduling, bid strategy choice, and a live campaign summary with reach estimate.
- **Props:** `{ data: CampaignData; updateData: (data: Partial<CampaignData>) => void }`
- **Variants/State:** daily vs lifetime budget; auto vs manual bidding.
- **Uses:** lucide-react, motion/react, fieldTokens

### CreativeStep
- **Path:** `apps/creative-app/creative_components/wizard-steps/CreativeStep.tsx`
- **Kind:** react
- **Purpose:** Campaign wizard step for selecting creatives from a mock library (grid with select-all/clear), plus an upload-new placeholder tile and recommendations list.
- **Props:** `{ data: CampaignData; updateData: (data: Partial<CampaignData>) => void }`
- **Variants/State:** Video vs image thumbnail icon; selected-count summary.
- **Uses:** lucide-react, motion/react, mock-creative-steps data

### ObjectiveStep
- **Path:** `apps/creative-app/creative_components/wizard-steps/ObjectiveStep.tsx`
- **Kind:** react
- **Purpose:** Campaign wizard step for naming the campaign and picking one of six objectives (awareness/traffic/engagement/conversions/app installs/reach) via gradient cards.
- **Props:** `{ data: CampaignData; updateData: (data: Partial<CampaignData>) => void }`
- **Variants/State:** Selected-objective highlight/shadow.
- **Uses:** lucide-react, motion/react, fieldTokens

### PlacementStep
- **Path:** `apps/creative-app/creative_components/wizard-steps/PlacementStep.tsx`
- **Kind:** react
- **Purpose:** Campaign wizard step for choosing ad placements (CTV/Mobile/Desktop/Tablet) with reach/CPM info, device-type targeting, and a placement summary.
- **Props:** `{ data: CampaignData; updateData: (data: Partial<CampaignData>) => void }`
- **Variants/State:** Multi-select placements; single-select device type.
- **Uses:** lucide-react, motion/react

### ReviewStep
- **Path:** `apps/creative-app/creative_components/wizard-steps/ReviewStep.tsx`
- **Kind:** react
- **Purpose:** Final campaign wizard review step: warning banner, estimated daily spend/reach/status summary cards, per-section detail review (objective, budget, audience, placements, creatives), expanded audience details, and a static pre-launch checklist.
- **Props:** `{ data: CampaignData }`
- **Variants/State:** Section list varies content based on audienceType (existing vs create).
- **Uses:** lucide-react, motion/react

#### apps/creative-app/src/app (dated Next.js snapshot-clone pages)

### ShopifyReportAdvancedDupePage
- **Path:** `apps/creative-app/src/app/2026-05-27T20-39-29-857Z_advanced_dupe/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js page that reads a captured Shopify Editions Winter '26 HTML snapshot from disk (with fallback HTML) and renders it in a full-viewport iframe.
- **Props:** none (Next.js page component, no props)
- **Variants/State:** Falls back to inline HTML if the snapshot file can't be read.
- **Uses:** node:fs, next Metadata

### IglooReportAdvancedDupePage
- **Path:** `apps/creative-app/src/app/2026-05-27T23-31-32-468Z_advanced_dupe/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js page that renders a hardcoded Igloo Inc. HTML snapshot (with full meta/OG tags) inside a full-viewport iframe.
- **Props:** none (Next.js page component, no props)
- **Variants/State:** —
- **Uses:** next Metadata

### LandoNorrisReportAdvancedDupePage
- **Path:** `apps/creative-app/src/app/2026-05-28T00-04-07-764Z_advanced_dupe/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js page that reads a captured landonorris.com HTML snapshot from disk (with fallback HTML) and renders it in a full-viewport iframe.
- **Props:** none (Next.js page component, no props)
- **Variants/State:** Falls back to inline HTML if the snapshot file can't be read.
- **Uses:** node:fs, next Metadata

<!-- bucket 0032 -->

#### apps/creative-app/src/app (root)

### SubAppPage
- **Path:** `apps/creative-app/src/app/[[...path]]/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js catch-all route entry for the creative subapp; resolves the current path, builds a passive visitor-fingerprint snapshot from headers/cookies, and renders `ClientRoot`.
- **Props:** `{ params?: Promise<{ path?: string[] }>; searchParams?: Promise<Record<string,string|string[]|undefined>> }`
- **Variants/State:** `dynamic = "force-dynamic"`; local helper `toCreativePath`.
- **Uses:** `ClientRoot`, `buildPassiveVisitorFingerprintSnapshot`, `VISITOR_FINGERPRINT_LAB_ROUTE`.

### creative-data (barrel)
- **Path:** `apps/creative-app/src/app/creative-data.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports everything from `../../creative_components/creative-data`.
- **Props:** none
- **Variants/State:** —
- **Uses:** —

### current-user (barrel)
- **Path:** `apps/creative-app/src/app/current-user.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports everything from `../../creative_components/current-user`.
- **Props:** none
- **Variants/State:** —
- **Uses:** —

### CreativeDataProvider / useCreativeData
- **Path:** `apps/creative-app/src/app/data/creative-runtime/provider.tsx`
- **Kind:** context/provider
- **Purpose:** Provides the loaded creative workspace data (via `useCreativeDataQuery`) through React context, wires an optional realtime channel to invalidate the query cache on updates, and records short-term memory on load failure.
- **Props:** `{ children: ReactNode; loadingFallback?: ReactNode; errorFallback?: (error: Error, retry: () => void) => ReactNode }`
- **Variants/State:** loading / error / ready render branches; `lastReportedLoadFailureRef` dedupes failure logging.
- **Uses:** `useCreativeDataQuery`, `useManagedRealtimeClient`, `recordCreativeShortTermMemory`, realtime channel helpers.

### date-range-context (barrel)
- **Path:** `apps/creative-app/src/app/date-range-context.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports everything from `../../creative_components/date-range-context`.
- **Props:** none
- **Variants/State:** —
- **Uses:** —

### AppError
- **Path:** `apps/creative-app/src/app/error.next.tsx`
- **Kind:** react
- **Purpose:** Next.js app-route error boundary UI showing the error message and a "Try again" reset button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** —

#### apps/creative-app/src/app/features (assets, channels, creatives, creative-builder)

### AssetsPage
- **Path:** `apps/creative-app/src/app/features/assets/page.tsx`
- **Kind:** page-level
- **Purpose:** Marketing asset library page: filters/search/grid/table views, bulk actions, naming builder, detail panel, and asset workflow status transitions (approve/archive/review) with deep-link support.
- **Props:** none (route component)
- **Variants/State:** grid vs list view, selected asset, filters, concept/variant/type/version/note form fields.
- **Uses:** `AssetBulkActionsBar`, `AssetDetailPanel`, `AssetGrid`, `AssetLibraryFilters`, `AssetLibraryHeader`, `AssetLibraryMix`, `AssetListTable`, `AssetNamingBuilder`, `AssetStatsCards`, `useCreativeData`, `useCreativeWriteMutations`, `useAssetLibrary`.

### ChannelMetricCards / CreativeChannelsHubPage / channelRouteDefinitions
- **Path:** `apps/creative-app/src/app/features/channels/pages.tsx`
- **Kind:** react
- **Purpose:** Hub page listing creative channel programs (status, metrics) and defines the route table for individual channel pages (promotions, etc.).
- **Props:** `CreativeChannelsHubPage` takes none; `ChannelMetricCards` takes `{ metrics: readonly Metric[] }`.
- **Variants/State:** status tone mapping (Live/Review/Draft/other).
- **Uses:** `Badge`, `Card`, `CardContent` (ui-kit), `CreativeSurfaceStatusNotice`, `creativeChannelPrograms`, `promotionsProgram`.

### CreativeBuilderPage
- **Path:** `apps/creative-app/src/app/features/creative-builder/CreativeBuilderPage.tsx`
- **Kind:** page-level
- **Purpose:** Full node-graph based AI creative builder (React Flow canvas) supporting AI generation/variation/branch-compare requests, realtime collaboration, workflow templates, telemetry, and local-storage persistence. Very large (2080 lines).
- **Props:** none (route component); also has a default export.
- **Variants/State:** node/edge state via `useNodesState`/`useEdgesState`, realtime connection status, collaboration snapshot.
- **Uses:** `@xyflow/react` (`ReactFlow`, `Background`, `Controls`, `MiniMap`, etc.), `useManagedRealtimeClient`, `useCreativeRuntimeStatus`, creative-builder graph/telemetry/collaboration helpers.

### VideoHookTestPage
- **Path:** `apps/creative-app/src/app/features/creatives/hook-testing/hook-test-page.tsx`
- **Kind:** page-level
- **Purpose:** Video hook A/B-testing lab: manage hook variants, retention metrics, and leaderboard with animated tab transitions.
- **Props:** none (route component)
- **Variants/State:** `HookTab` ("hooks" | "retention" | "leaderboard"); variants state array; `newStyle` selection.
- **Uses:** `motion`/`AnimatePresence` (motion/react), `CreativeSurfaceStatusNotice`, hook-test-data/logic helpers, `toast`.

### CreativesPage
- **Path:** `apps/creative-app/src/app/features/creatives/page.tsx`
- **Kind:** page-level
- **Purpose:** Creative library page: card/list views, saved views, bulk actions, detail sheet, review-workflow status changes (approve/archive/duplicate/request-changes) with deep-linkable creative detail.
- **Props:** none (route component)
- **Variants/State:** view mode, filters, selected creative id (deep link), workflow status history.
- **Uses:** `CreativeDetailSheet`, `CreativeBulkActionsBar`, `CreativeCardGrid`, `CreativeEmptyState`, `CreativeLibraryHeader`, `CreativeLibraryToolbar`, `CreativeListTable`, `CreativeSavedViewsBar`, `useCreativeData`, `useCreativeDateRange`, review/library hooks.

### CreativeStudio
- **Path:** `apps/creative-app/src/app/features/creatives/studio-page.tsx`
- **Kind:** page-level
- **Purpose:** Creative Studio workspace: upload assets, manage A/B variants, generate spec-compliant creative via AI, preview/specs/upload tabs, and validate against placement rules; includes a heatmap tab.
- **Props:** none (route component)
- **Variants/State:** `StudioTab`; upload/variant workflow state via `createCreativeStudioWorkflowState`.
- **Uses:** `CreativeSurfaceStatusNotice`, `CreativeStudioPreviewTab`, `CreativeStudioSpecsTab`, `CreativeStudioUploadTab`, `useGenerateMarketingImage`, `useCampaignActions`, `useCreativeReviewActions`, `motion`/`AnimatePresence`.

#### apps/creative-app/src/app/features/email-builder

### EmailBuilder
- **Path:** `apps/creative-app/src/app/features/email-builder/EmailBuilder.tsx`
- **Kind:** react
- **Purpose:** Drag-and-drop visual email composer: block catalog, inspector, undo/redo, code preview, and save/send flow, rendering to email-safe HTML.
- **Props:** none
- **Variants/State:** desktop/mobile preview mode, block selection, undo/redo history.
- **Uses:** `@wa-aas/content-email-templates/builder` (`BLOCK_CATALOG`, `EmailBlockView`, `renderEmailDocument`), `Inspector`, `SendDialog`.

### GenerateImageField
- **Path:** `apps/creative-app/src/app/features/email-builder/GenerateImageField.tsx`
- **Kind:** react
- **Purpose:** Inline "Generate image" control for an email image block; drives the shared marketing-image generation hook with the email hero preset and patches the block's `src`/`alt` on success.
- **Props:** `{ inputs: MarketingImageInputs; hasAlt: boolean; onGenerated: (patch: { src: string; alt?: string }) => void }`
- **Variants/State:** loading/error/status from `useGenerateMarketingImage`.
- **Uses:** `useGenerateMarketingImage`, `EMAIL_HERO_PRESET`.

### Inspector
- **Path:** `apps/creative-app/src/app/features/email-builder/Inspector.tsx`
- **Kind:** react
- **Purpose:** Property/style inspector panel for the selected email block (text, image, styles, theme), including small `Field`/`TextField` sub-components.
- **Props:** (Inspector) not fully read but takes selected block/theme/onChange-style props; `Field`/`TextField` take `{ label, children }` / `{ label, value, onChange, placeholder, multiline }`.
- **Variants/State:** —
- **Uses:** `GenerateImageField`, `@wa-aas/content-email-templates/builder` types.

### SendDialog
- **Path:** `apps/creative-app/src/app/features/email-builder/SendDialog.tsx`
- **Kind:** react
- **Purpose:** Modal to send a saved email message: pick/create an audience list, add recipients, broadcast via Mailgun-backed endpoint, show per-send result and hosted-archive link.
- **Props:** `{ messageId: string; defaultFromAddress?: string; onClose: () => void }`
- **Variants/State:** selected list, new list/subscriber form fields, error state.
- **Uses:** `useEmailLists`, `useCreateList`, `useCreateSubscriber`, `useAddListMember`, `useSendEmail`.

### EmailBuilderPage
- **Path:** `apps/creative-app/src/app/features/email-builder/page.tsx`
- **Kind:** page-level
- **Purpose:** Thin route wrapper rendering `EmailBuilder`.
- **Props:** none
- **Variants/State:** —
- **Uses:** `EmailBuilder`.

#### apps/creative-app/src/app/features/landing-page-builder/components

### ColorHarmonyGenerator
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/ColorHarmonyGenerator.tsx`
- **Kind:** react
- **Purpose:** Generates color-harmony palettes (complementary, analogous, triadic, tetradic, split-complementary, monochromatic) from a base color and lets the user copy hex values.
- **Props:** none
- **Variants/State:** `HarmonyType` selector, base color, copied-index state.
- **Uses:** `chroma-js`.

### LivePreview
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/LivePreview.tsx`
- **Kind:** react
- **Purpose:** Renders a mock UI (cards, buttons, icons) styled live from a `DesignTokens` object to preview token changes.
- **Props:** `{ tokens: DesignTokens }`
- **Variants/State:** —
- **Uses:** `DesignTokens` type from `TokenImportExport`.

### ThemeWizard
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/ThemeWizard.tsx`
- **Kind:** react
- **Purpose:** Multi-step wizard (5 steps) that generates a `DesignTokens` object from a theme name/style/primary color/spacing/border-radius selections.
- **Props:** `{ onComplete: (tokens: DesignTokens) => void }`
- **Variants/State:** `step`, theme style/spacing/border-radius enums, primary color.
- **Uses:** `chroma-js`, `DesignTokens` type.

### TokenImportExport
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/TokenImportExport.tsx`
- **Kind:** react
- **Purpose:** Import/export UI for design tokens supporting CSS/SCSS/JS/JSON export and CSS/JSON/Figma import formats; also declares the `DesignTokens` interface used across the builder.
- **Props:** `{ tokens: DesignTokens; onImport: (tokens: DesignTokens) => void }`
- **Variants/State:** `importFormat`, `exportFormat`, import text/status/error.
- **Uses:** —

#### apps/creative-app/src/app/features/landing-page-builder/components/builder

### AssetLibraryModal
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/AssetLibraryModal.tsx`
- **Kind:** react
- **Purpose:** Modal asset library: upload/search/select/delete/rename assets (file or remote URL) with usage tracking and retry-on-failure handling.
- **Props:** `{ isOpen: boolean; onClose: () => void; onSelectAsset?: (asset: Asset) => void }`
- **Variants/State:** retry-action union (`files` | `remote`), search, loading/error.
- **Uses:** `useBuilder`, `FocusTrap`, `announce` (a11y), asset storage helpers, `ConfirmationDialog`, telemetry helpers.

### BreakpointControls
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/BreakpointControls.tsx`
- **Kind:** react
- **Purpose:** Toolbar to switch between responsive breakpoints (mobile/tablet/desktop/wide), copy styles across breakpoints, and reset overrides.
- **Props:** `{ currentBreakpoint: Breakpoint; onBreakpointChange; hasBreakpointOverrides?; onCopyStyles?; onResetBreakpoint? }`
- **Variants/State:** `showCopyMenu`.
- **Uses:** `Breakpoint` type.

### BuilderProvider / useBuilder
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/BuilderContext.tsx`
- **Kind:** context/provider
- **Purpose:** Central state/context for the landing-page builder: elements, pages, design tokens, growth features, launch operations, SEO metadata, project persistence (save/load). Very large (1597 lines).
- **Props:** `BuilderProvider` takes `{ children: React.ReactNode }`.
- **Variants/State:** full builder state tree (elements, breakpoints, tokens, growth features, launch ops).
- **Uses:** `@wa-aas/content-templates` types, `useInvalidateCreativeData`, project storage/launch-operations/responsive-utils/growth-features helpers.

### Canvas
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/Canvas.tsx`
- **Kind:** react
- **Purpose:** Main drag-and-drop editing canvas rendering builder elements, drop indicators, grid/ruler overlays, zoom controls, and skeleton/error states.
- **Props:** none
- **Variants/State:** zoom, grid/ruler visibility, drag-over drop-indicator position.
- **Uses:** `react-dnd`, `useBuilder`, `ElementRenderer`, `GridOverlay`, `CanvasRulers`, `CanvasSkeleton`, `ErrorState`, `useScreenSize`.

### CanvasRulers
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/CanvasRulers.tsx`
- **Kind:** react
- **Purpose:** Renders horizontal/vertical pixel rulers over the canvas at a given zoom level.
- **Props:** `{ enabled: boolean; canvasWidth: number; zoom: number }`
- **Variants/State:** —
- **Uses:** —

### CommandPalette
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/CommandPalette.tsx`
- **Kind:** react
- **Purpose:** Keyboard-driven command palette (search/add/edit/view/export/template actions) for the builder.
- **Props:** `{ isOpen: boolean; onClose: () => void; onExport?: () => void }`
- **Variants/State:** search query, filtered commands by category.
- **Uses:** `useHotkey`, `useBuilder`, `ELEMENT_CONFIGS`, `FocusTrap`, `announce`, `ConfirmationDialog`.

### ComponentPanel
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/ComponentPanel.tsx`
- **Kind:** react
- **Purpose:** Sidebar panel with tabs for draggable component palette, layers, design tokens, growth features, and asset library access. Large (1221 lines).
- **Props:** none
- **Variants/State:** active tab, search, drag sources per element type.
- **Uses:** `react-dnd`, `useBuilder`, `EnhancedLayersPanel`, `DesignTokensPanel`, `AssetLibraryModal`, `GrowthPanel`, `PageSelector`, hotkeys.

### ConfirmationDialog
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/ConfirmationDialog.tsx`
- **Kind:** react
- **Purpose:** Generic confirm/cancel modal dialog with default vs danger tone and busy state.
- **Props:** `{ isOpen; title; description; confirmLabel; cancelLabel?; tone?; isBusy?; onConfirm; onClose }`
- **Variants/State:** `tone` ("default" | "danger").
- **Uses:** —

### DesignTokensPanel
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/DesignTokensPanel.tsx`
- **Kind:** react
- **Purpose:** Panel for editing the builder's design tokens (colors, typography, spacing, radius, shadows) with collapsible sections; includes local `Section` helper.
- **Props:** none
- **Variants/State:** per-section open/closed.
- **Uses:** `useBuilder`, `DEFAULT_DESIGN_TOKENS`, `cloneDesignTokens`, `FONT_OPTIONS`.

### DragPreviewLayer
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/DragPreviewLayer.tsx`
- **Kind:** react
- **Purpose:** Custom drag preview layer showing an icon/label ghost while dragging a new element type onto the canvas.
- **Props:** none
- **Variants/State:** derived from `useDragLayer` (isDragging/item/offset).
- **Uses:** `react-dnd`, `ELEMENT_CONFIGS`.

### ElementRenderer / resolveAnimationElementSources
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/ElementRenderer.tsx`
- **Kind:** react
- **Purpose:** Renders an individual builder element (text, image, buttons, animated elements, etc.) on canvas or in preview mode; resolves animation asset sources. Large (1258 lines).
- **Props:** `{ element: BuilderElement; isPreview?: boolean }`
- **Variants/State:** per-element-type rendering branches.
- **Uses:** `useBuilder`, `motion` (motion/react), `resolveBuilderAssetUrl`, many lucide icons.

### EnhancedColorPicker
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/EnhancedColorPicker.tsx`
- **Kind:** react
- **Purpose:** Color picker with hex/rgb/hsl formats, opacity, and localStorage-backed recent-color history.
- **Props:** `{ value: string; onChange: (color: string) => void; onClose: () => void }`
- **Variants/State:** `format`, `opacity`, `history`, `copied`, `errorMessage`.
- **Uses:** `chroma-js`, `announce` (a11y).

### EnhancedExportModal
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/EnhancedExportModal.tsx`
- **Kind:** react
- **Purpose:** Modal to export the current landing page as HTML/React/JSON with minify and copy-to-clipboard/preview options.
- **Props:** `{ isOpen: boolean; onClose: () => void }`
- **Variants/State:** `format`, `minify`, `showPreview`, `exportError`.
- **Uses:** `useBuilder`, `FocusTrap`, `announce`, `resolveBuilderAssetUrl`, telemetry helpers.

### EnhancedLayersPanel
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/EnhancedLayersPanel.tsx`
- **Kind:** react
- **Purpose:** Advanced layer tree panel with drag-reorder, folders, visibility/lock toggles, rename, search, and category color coding.
- **Props:** none
- **Variants/State:** search, expanded folders, editing layer name.
- **Uses:** `useBuilder`, `react-dnd`, `useHotkey`, `LayersSkeleton`, `ConfirmationDialog`.

### GridOverlay
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/GridOverlay.tsx`
- **Kind:** react
- **Purpose:** Renders a configurable pixel-grid overlay on the canvas with a size indicator.
- **Props:** `{ enabled: boolean; gridSize: number; opacity: number }`
- **Variants/State:** —
- **Uses:** —

### GrowthPanel
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/GrowthPanel.tsx`
- **Kind:** react
- **Purpose:** Panel for landing-page growth features: A/B experiments, AI page suggestions, P2-readiness summary, adding growth-related elements (popups, countdown, forms, etc.).
- **Props:** none
- **Variants/State:** experiment traffic split, selected experiment.
- **Uses:** `useBuilder`, `createDefaultElement`, growth-features helpers (`createAiPageSuggestion`, `pickExperimentWinner`, etc.).

### HotkeyShortcutsDialog
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/HotkeyShortcutsDialog.tsx`
- **Kind:** react
- **Purpose:** Registry-generated keyboard-shortcuts cheat sheet dialog for the landing-page builder, sourced live from `@wa-aas/hotkeys`.
- **Props:** `{ open: boolean; onClose: () => void }`
- **Variants/State:** —
- **Uses:** `Dialog`/`DialogContent`/`DialogHeader`/`DialogTitle` (ui-kit), `useHotkeyDirectory`.

### LaunchOperationsModal
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/LaunchOperationsModal.tsx`
- **Kind:** react
- **Purpose:** Modal covering pre-launch operations: analytics config, first-run setup, review workflow, template quality, tracking integrations, lifecycle state.
- **Props:** `{ isOpen: boolean; onClose: () => void; onOpenProjects: ... }` (plus launch-ops types).
- **Variants/State:** active section/tab derived from launch-operations state.
- **Uses:** `useBuilder`, `LandingPage*` operations types.

### LayersPanel
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/LayersPanel.tsx`
- **Kind:** react
- **Purpose:** Simpler (non-enhanced) layer list panel with drag-reorder, visibility/lock, rename, and category color coding; supports standalone mode.
- **Props:** `{ standalone?: boolean }`
- **Variants/State:** editing name, drag state.
- **Uses:** `useBuilder`, `react-dnd`, `ELEMENT_CONFIGS`.

<!-- bucket 0033 -->

#### apps/creative-app/src/app/features/landing-page-builder/components/builder

### PageSelector
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/PageSelector.tsx`
- **Kind:** react
- **Purpose:** Dropdown page switcher for the landing-page builder — create, rename, duplicate, delete pages within a project.
- **Props:** `none`
- **Variants/State:** open/closed dropdown, inline rename editing, per-page context menu
- **Uses:** `useBuilder` (BuilderContext), lucide-react icons

### PreviewOverlay
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/PreviewOverlay.tsx`
- **Kind:** react
- **Purpose:** Full-screen preview modal for the builder canvas with a viewport switcher (wide/desktop/tablet/mobile).
- **Props:** `none`
- **Variants/State:** viewport size toggle, mobile-screen auto-simplification
- **Uses:** `useBuilder`, `ElementRenderer`, `useScreenSize`

### ProjectSeoModal
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/ProjectSeoModal.tsx`
- **Kind:** react
- **Purpose:** Modal for editing project SEO metadata (title, description, slug, OG image) with AI copy/image generation.
- **Props:** `{ isOpen: boolean; onClose: () => void }`
- **Variants/State:** loading state for AI generation, slugify helper
- **Uses:** `useBuilder`, `FocusTrap`, `useGenerateMarketingImage`, creative copy-generation API; internal `Field` subcomponent

### PropertiesPanel
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/PropertiesPanel.tsx`
- **Kind:** react
- **Purpose:** Large right-side inspector panel for editing a selected canvas element's style/content/animation properties (colors, fonts, images, AI image generation).
- **Props:** `{ isMobileDrawer?: boolean }`
- **Variants/State:** mobile drawer mode, style presets library toggle, asset library modal, color picker popovers
- **Uses:** `useBuilder`, `EnhancedColorPicker`, `StylePresetsLibrary`, `AssetLibraryModal`, `PanelSkeleton`, `useGenerateMarketingImage`; local `ColorInput` subcomponent

### PublishDropdown
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/PublishDropdown.tsx`
- **Kind:** react
- **Purpose:** Dropdown for publishing/republishing/unpublishing a landing page project and managing custom domains.
- **Props:** `{ isOpen: boolean; onClose: () => void; onExport: () => void; projectId: string | null; onBeforePublish?: () => Promise<void> }`
- **Variants/State:** publish status (Draft/Published/Changes Pending/Unpublished), domain verification flow
- **Uses:** `projectStorage` API, `ConfirmationDialog`, `FocusTrap`, `announce`, telemetry helpers

### QuickActionsDropdown
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/QuickActionsDropdown.tsx`
- **Kind:** react
- **Purpose:** Overflow-menu dropdown (command palette, duplicate page, export, grid/rulers toggle, clear canvas) for the builder toolbar.
- **Props:** `{ onExport: () => void; onOpenCommandPalette: () => void; onOpenShortcuts: () => void }`
- **Variants/State:** open/closed, clear-canvas confirmation dialog
- **Uses:** `useBuilder`, `ConfirmationDialog`

### QuickAddMenu
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/QuickAddMenu.tsx`
- **Kind:** react
- **Purpose:** Fuzzy-search command palette for quickly adding a new element type to the canvas.
- **Props:** `{ isOpen: boolean; onClose: () => void }`
- **Variants/State:** search query, keyboard-selected index
- **Uses:** `useBuilder`, `ELEMENT_CONFIGS`, `FocusTrap`, `announce`, `useHotkey`

### SaveIndicator
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/SaveIndicator.tsx`
- **Kind:** react
- **Purpose:** Small status badge showing saving/unsaved/saved-with-timestamp state for the builder.
- **Props:** `none`
- **Variants/State:** saving | unsaved | saved(timeAgo)
- **Uses:** `useBuilder`, lucide-react icons

### StylePresetsLibrary
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/StylePresetsLibrary.tsx`
- **Kind:** react
- **Purpose:** Gallery of predefined visual style presets (glass card, gradient button, neon button, gradient background, etc.) that can be applied to a selected element.
- **Props:** `{ onApplyPreset: (preset: StylePreset) => void; onClose: () => void }` (also exports `StylePreset` type)
- **Variants/State:** category filter (cards/buttons/backgrounds/effects), search
- **Uses:** lucide-react icons only

### TemplateModal
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/TemplateModal.tsx`
- **Kind:** react
- **Purpose:** Full template picker modal for starting a new landing page from a category-tagged template gallery with mini previews.
- **Props:** `none`
- **Variants/State:** category filter, search, difficulty labels, screen-size responsive layout
- **Uses:** `useBuilder`, `useCreativeData`/`useCreativeDataQuery`, `getRuntimeBuilderTemplates`, `useScreenSize`

### Toolbar
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/Toolbar.tsx`
- **Kind:** react
- **Purpose:** Top toolbar for the builder — undo/redo, viewport switch, preview, save, publish, templates, asset library, project list, command palette, SEO modal triggers.
- **Props:** `{ onToggleLeft?: () => void; onToggleRight?: () => void; onOpenShortcuts?: () => void }`
- **Variants/State:** many modal/dropdown open states (command palette, export, quick actions, project list, publish, asset library, launch ops, SEO)
- **Uses:** `useBuilder`, `useHotkey`, `useScreenSize`, `CommandPalette`, `EnhancedExportModal`, `QuickActionsDropdown`, `ToolbarSkeleton`, `SaveIndicator`, `ProjectListModal`, `PublishDropdown`, `AssetLibraryModal`, `ConfirmationDialog`, `LaunchOperationsModal`, `ProjectSeoModal`

### ProjectListModal
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/ProjectListModal.tsx`
- **Kind:** react
- **Purpose:** Modal listing saved landing-page projects (including Client Success site imports) with load/rename/duplicate/delete/import/export.
- **Props:** `{ isOpen: boolean; onClose: () => void; onLoadProject: (projectId: string) => Promise<void>; onCreateNew: () => void; currentProjectId: string | null }`
- **Variants/State:** search filter, per-project loading/renaming
- **Uses:** `projectStorage` API, `FocusTrap`, `announce`, `ConfirmationDialog`, `CLIENT_SUCCESS_SITES` registry, `Badge` (ui-kit)

#### apps/creative-app/.../builder/accessibility

### FocusTrap
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/accessibility/FocusTrap.tsx`
- **Kind:** react
- **Purpose:** Traps keyboard focus within its children (for modals/dropdowns), restores previously-focused element, supports Escape callback.
- **Props:** `{ children: ReactNode; active?: boolean; initialFocus?: HTMLElement | null | RefObject<HTMLElement | null>; onEscape?: () => void }`
- **Variants/State:** active/inactive
- **Uses:** —

### ScreenReaderAnnouncer
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/accessibility/ScreenReaderAnnouncer.tsx`
- **Kind:** react + util (also exports `announce()` helper)
- **Purpose:** Renders ARIA live regions (polite/assertive) and listens for a custom `screen-reader-announce` window event to surface transient a11y announcements.
- **Props:** `none`
- **Variants/State:** queued announcements auto-removed after 1s
- **Uses:** —

### useRovingTabIndex
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/accessibility/useRovingTabIndex.tsx`
- **Kind:** hook
- **Purpose:** Implements roving-tabindex keyboard navigation (arrow keys/home/end) across a list of focusable items.
- **Props:** `(itemCount: number, { orientation?, loop?, onSelect? })`
- **Variants/State:** orientation horizontal/vertical/both, loop toggle
- **Uses:** —

#### apps/creative-app/.../builder/ux

### ErrorBoundary
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/ux/ErrorBoundary.tsx`
- **Kind:** react (class component) + util
- **Purpose:** Catches render errors in the builder, shows a fallback UI with expandable error details and a "copy error report" action; also exports an `ErrorState` presentational component.
- **Props:** `{ children: ReactNode; fallback?: ReactNode; onError?: (error, errorInfo) => void }`
- **Variants/State:** hasError, showDetails, reportStatus (idle/copied/failed)
- **Uses:** lucide-react icons

### Skeleton / PanelSkeleton / LayersSkeleton / ComponentsSkeleton / CanvasSkeleton / ToolbarSkeleton
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/components/builder/ux/SkeletonLoading.tsx`
- **Kind:** react (multiple named exports)
- **Purpose:** Animated shimmer skeleton placeholders for the builder's panels/canvas/toolbar while loading.
- **Props:** `Skeleton: { className?: string; animate?: boolean }`; other exports take no props
- **Variants/State:** shimmer animation via `motion/react`
- **Uses:** `motion` from motion/react

### LandingPageBuilderPage
- **Path:** `apps/creative-app/src/app/features/landing-page-builder/page.tsx`
- **Kind:** page-level
- **Purpose:** Top-level landing-page-builder route composing canvas, toolbar, panels, drag-and-drop providers, hotkeys, and mobile drawers.
- **Props:** `none` (route component)
- **Variants/State:** left/right mobile drawer open state, DnD backend (HTML5 vs Touch)
- **Uses:** `BuilderProvider`, `Canvas`, `ComponentPanel`, `DragPreviewLayer`, `HotkeyShortcutsDialog`, `PreviewOverlay`, `PropertiesPanel`, `QuickAddMenu`, `TemplateModal`, `Toolbar`, `ScreenReaderAnnouncer`, `ErrorBoundary`, `useScreenSize`, react-dnd

#### apps/creative-app/src/app/features/live-streaming

### LiveStreamingPage
- **Path:** `apps/creative-app/src/app/features/live-streaming/live-streaming-page.tsx`
- **Kind:** page-level
- **Purpose:** Preview-stage `/creative/live-streaming` surface for managing live stream events/ingest across platforms; masks stream keys for security and gates publishing on provider connections.
- **Props:** `none` (route component)
- **Variants/State:** capability/status-driven UI per `CreativeLiveEventStatus`
- **Uses:** `Badge`, `Card`, `CardContent` (ui-kit), `CREATIVE_LIVE_PLATFORMS` contract types

#### apps/creative-app/src/app/features/marketing-content

### CreatePostModal / NewPost
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/create-post-modal.tsx`
- **Kind:** react
- **Purpose:** Modal to compose and schedule a new social media post (caption, images, platforms, date/time) with AI copy generation.
- **Props:** `{ isOpen: boolean; onClose: () => void; onSubmit: (post: NewPost) => void }`
- **Variants/State:** per-platform character-limit config, image upload
- **Uses:** `motion`/`AnimatePresence`, creative copy-generation API

### StatCard
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/stat-card.tsx`
- **Kind:** react
- **Purpose:** Small metric tile showing a title, value, and up/down percentage change with an icon.
- **Props:** `{ title: string; value: string; change: number; icon: LucideIcon; iconColor?: string; iconBg?: string }`
- **Variants/State:** positive vs negative change styling
- **Uses:** lucide-react icons

### Minimap
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/workflow/minimap.tsx`
- **Kind:** react (memoized)
- **Purpose:** Small overview map of the workflow canvas nodes/viewport, click-to-navigate.
- **Props:** `{ nodes: WorkflowNode[]; connections: Connection[]; viewport: {x,y,width,height}; canvasOffset: {x,y}; zoom: number; onNavigate: (x,y) => void }`
- **Variants/State:** —
- **Uses:** workflow `types` module

### NodeInspector
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/workflow/node-inspector.tsx`
- **Kind:** react
- **Purpose:** Side panel for editing the configurable fields of a selected workflow node (booleans/numbers/other), plus delete/close actions.
- **Props:** `{ node: WorkflowNode | null; onClose: () => void; onUpdate: (id, data) => void; onDelete: (id) => void }`
- **Variants/State:** field type–driven rendering (toggle/number/etc.)
- **Uses:** `NODE_TYPES`, `PORT_COLORS` workflow types, lucide-react icons

### NodePalette
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/workflow/node-palette.tsx`
- **Kind:** react
- **Purpose:** Searchable, category-grouped side palette of node types to add to the marketing-content workflow canvas.
- **Props:** `{ onAddNode: (typeId: string) => void; isOpen: boolean; onClose: () => void }`
- **Variants/State:** search filter, expanded/collapsed categories
- **Uses:** `NODE_TYPES`, `CATEGORIES` workflow types

### WorkflowConnections / BezierConnection / getPortPosition
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/workflow/workflow-connections.tsx`
- **Kind:** react (memoized) + util
- **Purpose:** Renders SVG bezier-curve connections between workflow nodes, including an in-progress "temp" connection while dragging.
- **Props:** `{ connections: Connection[]; nodes: WorkflowNode[]; tempConnection: {...} | null }`
- **Variants/State:** animated dashed line for temp connection
- **Uses:** workflow `types` module; exports `getPortPosition` helper

### WorkflowNodeComponent / getPortId / getNodeType
- **Path:** `apps/creative-app/src/app/features/marketing-content/components/workflow/workflow-node.tsx`
- **Kind:** react (memoized)
- **Purpose:** Renders a single draggable workflow node box with input/output ports, icon, and selection state.
- **Props:** `{ node: WNode; selected: boolean; onSelect; onDragStart; onPortMouseDown; onPortMouseUp; zoom: number }`
- **Variants/State:** selected highlighting, port count-driven height
- **Uses:** workflow `types` module, lucide-react icons

### MarketingContentFrame / MarketingContentPage / MarketingContentCreatorsPage / MarketingContentInfluencersPage / MarketingContentAffiliatesPage / MarketingContentWorkflowsPage / (SettingsPage route wrapper)
- **Path:** `apps/creative-app/src/app/features/marketing-content/page.tsx`
- **Kind:** page-level (multiple route-wrapper exports)
- **Purpose:** Shell frame + tab navigation for the Marketing Content feature (Seeding/Creators/Influencers/Affiliates/Workflows/Settings) and one wrapper export per tab route.
- **Props:** `MarketingContentFrame: { children: React.ReactNode }`; others take none
- **Variants/State:** active-tab highlighting via `NavLink`
- **Uses:** `Affiliates`, `Creators`, `Influencers`, `Seeding`, `SettingsPage`, `Workflows` sub-pages

### Affiliates
- **Path:** `apps/creative-app/src/app/features/marketing-content/pages/affiliates.tsx`
- **Kind:** react (page-level)
- **Purpose:** Affiliate program dashboard — overview stats, affiliate links table, and payouts, with sorting/search.
- **Props:** `none`
- **Variants/State:** tab (overview/links/payouts), sortable columns, search
- **Uses:** mock-data module, `ImageWithFallback` (ui-kit/primitives)

### Creators
- **Path:** `apps/creative-app/src/app/features/marketing-content/pages/creators.tsx`
- **Kind:** react (page-level)
- **Purpose:** Creator roster dashboard — overview, roster list, and collaborations, with status/platform badges.
- **Props:** `none`
- **Variants/State:** tab (overview/roster/collaborations), sortable columns, search
- **Uses:** mock-data module, `ImageWithFallback`

### Influencers
- **Path:** `apps/creative-app/src/app/features/marketing-content/pages/influencers.tsx`
- **Kind:** react (page-level)
- **Purpose:** Influencer roster dashboard mirroring Creators — overview, roster, collaborations.
- **Props:** `none`
- **Variants/State:** tab (overview/roster/collaborations), sortable columns, search
- **Uses:** mock-data module, `ImageWithFallback`

### Seeding
- **Path:** `apps/creative-app/src/app/features/marketing-content/pages/seeding.tsx`
- **Kind:** react (page-level)
- **Purpose:** Product-seeding dashboard — campaigns, products, and shipments tracking with status configs and trend data.
- **Props:** `none`
- **Variants/State:** tab (overview/campaigns/products/shipments)
- **Uses:** mock-data module, `ImageWithFallback`

### SettingsPage
- **Path:** `apps/creative-app/src/app/features/marketing-content/pages/settings.tsx`
- **Kind:** react (page-level)
- **Purpose:** Account/brand settings form (brand name, email, timezone, notification toggles) for the marketing-content feature.
- **Props:** `none`
- **Variants/State:** local form state only, not persisted
- **Uses:** lucide-react icons

### Workflows
- **Path:** `apps/creative-app/src/app/features/marketing-content/pages/workflows.tsx`
- **Kind:** react (page-level)
- **Purpose:** Node-based visual workflow editor/canvas for marketing automation (triggers, content, processing, actions), with pan/zoom, a default demo workflow, palette, inspector, and minimap.
- **Props:** `none`
- **Variants/State:** zoom/pan, selected node, dragging connection state
- **Uses:** `WorkflowNodeComponent`, `WorkflowConnections`, `NodePalette`, `NodeInspector`, `Minimap`, `useHotkey`, `sonner` toast

#### apps/creative-app/src/app/features/product-copy

### ProductCopyGenerator
- **Path:** `apps/creative-app/src/app/features/product-copy/ProductCopyGenerator.tsx`
- **Kind:** react
- **Purpose:** Form-driven tool to generate AI product copy (title, description, bullets) and an accompanying product photo.
- **Props:** `none`
- **Variants/State:** bullet list drafts, loading state during generation
- **Uses:** creative copy-generation API, `useGenerateMarketingImage`; local `TextField` subcomponent

#### apps/creative-app/src/app/features/projects-directory

### FieldDiffRow / DiffReviewGate / DiffPreviewPanel / ChangeSetStatusBadge
- **Path:** `apps/creative-app/src/app/features/projects-directory/diff-preview.tsx`
- **Kind:** react (multiple exports)
- **Purpose:** Change-set diff review UI — shows before/after field diffs, requires an explicit reviewed-confirmation checkbox before allowing "Apply changes".
- **Props:** `FieldDiffRowProps: { field, index }`; `DiffReviewGateProps: { checked, onChange, changeSetId }`; `DiffPreviewPanelProps: {...}` (see file); `ChangeSetStatusBadge` props per lifecycle status
- **Variants/State:** expanded/collapsed diff rows, review-gate checked, applying state
- **Uses:** `@wa-aas/creative-contracts/api-contract` types, lucide-react icons

### PermissionDeniedBanner / EditPanel
- **Path:** `apps/creative-app/src/app/features/projects-directory/edit-panel.tsx`
- **Kind:** react (multiple exports)
- **Purpose:** Permission-gated drawer panel for proposing change-sets (copy/link/style/config) on a projects-directory entry; shows a denial banner when the user lacks the edit permission.
- **Props:** `PermissionDeniedBannerProps: { requiredPermission, reason? }`; `EditPanelProps: {...}` (see file)
- **Variants/State:** locked (no permission) vs editable form state
- **Uses:** `PROJECTS_DIRECTORY_EDIT_PERMISSION` contract constant, `@wa-aas/creative-contracts/api-contract` types, lucide-react icons

### ProjectsDirectoryTable / ProjectsDirectoryDetailPanel / ProjectsDirectoryPage
- **Path:** `apps/creative-app/src/app/features/projects-directory/page.tsx`
- **Kind:** react + page-level
- **Purpose:** Lists all client-success / creative site projects and shows a detail panel (kind, promotion state, domain) for a selected entry.
- **Props:** `ProjectsDirectoryTableProps`, `ProjectsDirectoryDetailPanelProps` (see file); `ProjectsDirectoryPage` takes none
- **Variants/State:** loading/query states via `useQuery`
- **Uses:** `@tanstack/react-query`, `@wa-aas/creative-contracts/api-contract` types, local `fetchProjectsDirectory`/`fetchProjectsDirectoryEntry` API, internal `KindBadge`/`PromotionBadge` helpers

### projects-directory-wave2.test
- **Path:** `apps/creative-app/src/app/features/projects-directory/projects-directory-wave2.test.tsx`
- **Kind:** util-with-jsx (SSR render test suite)
- **Purpose:** Bun-test suite using `renderToString` to verify DiffPreviewPanel, ChangeSetStatusBadge, FieldDiffRow, DiffReviewGate, PermissionDeniedBanner, EditPanel, DeploymentEvidencePanel, and PublishControlsPanel render correctly under various permission/lifecycle states, without a DOM or backend calls.
- **Props:** n/a (test file)
- **Variants/State:** —
- **Uses:** `@wa-aas/creative-contracts/api-contract` fixtures

### projects-directory.render.test
- **Path:** `apps/creative-app/src/app/features/projects-directory/projects-directory.render.test.tsx`
- **Kind:** util-with-jsx (SSR render test suite)
- **Purpose:** SSR render tests for `ProjectsDirectoryTable` and `ProjectsDirectoryDetailPanel` against fixture summary/detail data.
- **Props:** n/a (test file)
- **Variants/State:** —
- **Uses:** `@wa-aas/creative-contracts/api-contract` fixtures

### DeploymentEvidencePanel / PublishControlsPanel
- **Path:** `apps/creative-app/src/app/features/projects-directory/publish-controls.tsx`
- **Kind:** react (multiple exports)
- **Purpose:** Permission-gated publish/republish/unpublish controls plus a deployment-history evidence panel for a projects-directory entry (reuses PublishDropdown's visual/status patterns).
- **Props:** `DeploymentEvidencePanelProps: { history }`; `PublishControlsPanelProps: {...}` (see file)
- **Variants/State:** job status (ARIA live), permission-denied state via `PermissionDeniedBanner`
- **Uses:** `@wa-aas/creative-contracts/api-contract` types, `PermissionDeniedBanner` (from edit-panel.tsx), lucide-react icons

<!-- bucket 0034 -->

#### apps/creative-app/src/app/features/recreate

### RecreateLibraryPage
- **Path:** `apps/creative-app/src/app/features/recreate/RecreateLibraryPage.tsx`
- **Kind:** react
- **Purpose:** Full page listing captured "recreate" reference demos (sites/templates) with stat cards and per-demo action links (Demo/Snapshot/Source).
- **Props:** `none`
- **Variants/State:** Local `StatCard` and `ActionLink` helper components; `ActionLink` has a `primary` boolean variant.
- **Uses:** `recreateDemoCatalog` data, lucide-react icons.

#### apps/creative-app/src/app/features/reporting

### ExportReportModal
- **Path:** `apps/creative-app/src/app/features/reporting/components/ExportReportModal.tsx`
- **Kind:** react
- **Purpose:** Dialog for exporting a report (format pdf/csv/xlsx) with optional scheduled email delivery.
- **Props:** `{ exportFormat: ExportFormat; isOpen: boolean; onClose: () => void; onExport: () => void; scheduleEmail: boolean; scheduleFreq: string; setExportFormat, setScheduleEmail, setScheduleFreq }`
- **Variants/State:** Exports `ExportFormat` type ("pdf"|"csv"|"xlsx").
- **Uses:** `@wa-aas/ui-kit` Dialog/Button family, lucide-react icons.

### FunnelTab
- **Path:** `apps/creative-app/src/app/features/reporting/components/FunnelTab.tsx`
- **Kind:** react
- **Purpose:** Reporting tab rendering a conversion funnel with per-stage drop-off/conversion-rate calculations.
- **Props:** `{ funnelStages: CreativeWorkspaceData["reporting"]["funnelStages"] }`
- **Variants/State:** —
- **Uses:** `motion/react` for fade-in animation, `formatNumber` util.

### OverviewTab
- **Path:** `apps/creative-app/src/app/features/reporting/components/OverviewTab.tsx`
- **Kind:** react
- **Purpose:** Reporting overview tab with KPI cards and charts (area/bar/line) driven by daily reporting data; shows an empty-state when no rows.
- **Props:** `{ dailyData: CreativeWorkspaceData["reporting"]["dailyData"] }`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` chart primitives (Area/Bar/Line/ResponsiveContainer), `reporting-config` chart color tokens.

### ReportingPage
- **Path:** `apps/creative-app/src/app/features/reporting/page.tsx`
- **Kind:** page-level
- **Purpose:** Large reporting workspace page (753 lines) with tabbed views (overview/funnel/etc.), date range, dimension/metric pickers, export modal, and attribution model selection.
- **Props:** `none`
- **Variants/State:** Tabs, filters, export state; uses `useSearchParams` for shareable state.
- **Uses:** `OverviewTab`, `FunnelTab`, `ExportReportModal`, `@wa-aas/ui-kit` charts, `useCreativeData`.

#### apps/creative-app/src/app/features/roadmap-creative

### AffiliatesPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/AffiliatesPage.tsx`
- **Kind:** react
- **Purpose:** Affiliate creatives workspace page: searchable/sortable table plus performance charts and a detail modal.
- **Props:** `none`
- **Variants/State:** Search, status filter, sort, view mode (grid/list) local state.
- **Uses:** `CreativeDetailModal`, `@wa-aas/ui-kit` chart primitives, `mockData`.

### CommunityPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/CommunityPage.tsx`
- **Kind:** react
- **Purpose:** Community creatives workspace page mirroring AffiliatesPage's structure (table + charts + detail modal) for the community channel.
- **Props:** `none`
- **Variants/State:** Search, status filter, sort, view mode local state.
- **Uses:** `CreativeDetailModal`, `@wa-aas/ui-kit` chart primitives, `mockData`.

### CreativeDetailModal
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/CreativeDetailModal.tsx`
- **Kind:** react
- **Purpose:** Tabbed modal (details/comments/files/approvals) for a single creative asset, showing status, comments, attachments and approval actions.
- **Props:** `{ creative: Creative; onClose: () => void }` (via `Props`)
- **Variants/State:** `Tab` union ("details"|"comments"|"files"|"approvals"); local comment/file state.
- **Uses:** `mockData` Creative/Status types, lucide-react icons.

### CreativeTable
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/CreativeTable.tsx`
- **Kind:** react
- **Purpose:** Searchable, filterable, sortable table of creatives with a row action menu and hook into the detail modal.
- **Props:** `{ creatives: Creative[]; title: string; onAdd?: () => void }`
- **Variants/State:** Search/status-filter/sort/menu-open/selected-creative local state.
- **Uses:** `CreativeDetailModal`, `mockData`.

### Dashboard
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/Dashboard.tsx`
- **Kind:** react
- **Purpose:** Roadmap-creative overview dashboard: channel counts, status breakdown pie/bar charts, upcoming due creatives, quick links to per-channel pages.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` chart primitives (Bar/Pie/Composed), `mockData`, `react-router` `NavLink`.

### DirectMailPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/DirectMailPage.tsx`
- **Kind:** react
- **Purpose:** Direct-mail creatives workspace page (table + charts + detail modal), same pattern as Affiliates/Community pages.
- **Props:** `none`
- **Variants/State:** Search, status filter, sort, view mode local state.
- **Uses:** `CreativeDetailModal`, `@wa-aas/ui-kit` chart primitives, `mockData`.

### EmailPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/EmailPage.tsx`
- **Kind:** react
- **Purpose:** Email creatives workspace page with table, performance charts, detail modal, and navigation into email builder.
- **Props:** `none`
- **Variants/State:** Search, status filter, sort, view mode local state.
- **Uses:** `CreativeDetailModal`, `@wa-aas/ui-kit` chart primitives, `mockData`, `react-router` `useNavigate`.

### LandingPagesPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/LandingPagesPage.tsx`
- **Kind:** react
- **Purpose:** Landing-page creatives workspace: list/manage landing pages with copy/edit/delete actions and a confirmation dialog, linking into the landing-page builder.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ConfirmationDialog`, `DEFAULT_DESIGN_TOKENS` from landing-page-builder, `react-router` `useNavigate`.

### PaidTrafficPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/PaidTrafficPage.tsx`
- **Kind:** react
- **Purpose:** Paid-traffic creatives workspace page (table + charts + detail modal), same pattern as sibling channel pages.
- **Props:** `none`
- **Variants/State:** Search, status filter, sort, view mode local state.
- **Uses:** `CreativeDetailModal`, `@wa-aas/ui-kit` chart primitives (Bar), `mockData`.

### SocialPage
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/components/SocialPage.tsx`
- **Kind:** react
- **Purpose:** Social creatives workspace page (table + charts + detail modal), largest of the channel pages (1013 lines).
- **Props:** `none`
- **Variants/State:** Search, status filter, sort, view mode local state.
- **Uses:** `CreativeDetailModal`, `@wa-aas/ui-kit` chart primitives (Bar), `mockData`.

### roadmap-creative/page (barrel)
- **Path:** `apps/creative-app/src/app/features/roadmap-creative/page.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel file re-exporting Dashboard/Social/PaidTraffic/LandingPages/Email/DirectMail/Affiliates/Community page components under `RoadmapCreative*` aliases.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** re-exports of the components above from `@wa-aas/ui-kit`.

#### apps/creative-app/src/app/features/sales

### SalesAccountWorkspacePage
- **Path:** `apps/creative-app/src/app/features/sales/account-detail-page.tsx`
- **Kind:** react
- **Purpose:** Sales account detail page: shows an account record, related handoffs, peer accounts, and route-based navigation within the sales workspace.
- **Props:** `none` (reads route params/location)
- **Variants/State:** —
- **Uses:** `sales/workspace-state` (account/handoff/peer lookups), lucide-react icons.

### SalesAccountInlineLink / SalesAccountChip
- **Path:** `apps/creative-app/src/app/features/sales/components/SalesAccountRouteLink.tsx`
- **Kind:** react
- **Purpose:** Small link/chip components that render an account name as a route link (inline text link vs. badge-chip), or `null` if the account isn't found.
- **Props:** `{ accountId: string; routeKey: SalesWorkspaceRouteKey }` for both
- **Variants/State:** —
- **Uses:** `workspace-state` account lookup, `sandbox-bridge` Badge/Link.

### SalesDrilldownHero
- **Path:** `apps/creative-app/src/app/features/sales/components/SalesDrilldownHero.tsx`
- **Kind:** react
- **Purpose:** Hero header for sales drilldown pages: eyebrow label/icon, title/description, and a set of primary/outline action buttons plus route links.
- **Props:** `{ eyebrowLabel: string; eyebrowIcon: LucideIcon; ... actions/routeLinks }` (SalesDrilldownHeroProps)
- **Variants/State:** Action `variant` "default" | "outline".
- **Uses:** `CreativeSurfaceStatusNotice`, `sandbox-bridge` Link/Button/cn.

### SalesMetricGrid
- **Path:** `apps/creative-app/src/app/features/sales/components/SalesMetricGrid.tsx`
- **Kind:** react
- **Purpose:** Responsive grid of metric cards (label/value/detail) for sales workspace summaries.
- **Props:** `{ items: readonly SalesMetricGridItem[] }`
- **Variants/State:** —
- **Uses:** `sandbox-bridge` Card/CardContent.

### SalesUserAvatar
- **Path:** `apps/creative-app/src/app/features/sales/components/SalesUserAvatar.tsx`
- **Kind:** react
- **Purpose:** Renders a sales user's avatar with initials fallback.
- **Props:** `{ user: SalesUser; size?: "sm"|"md"|"lg"; className?: string }`
- **Variants/State:** Size variant sm/md/lg.
- **Uses:** `sandbox-bridge` Avatar/AvatarFallback/cn.

### SalesWorkspaceConnectionsPanel
- **Path:** `apps/creative-app/src/app/features/sales/components/SalesWorkspaceConnectionsPanel.tsx`
- **Kind:** react
- **Purpose:** Panel listing related accounts and cross-team handoffs for a given sales workspace route, with links into account detail pages.
- **Props:** route-scoped props (route key driven), see `workspace-state` lookups.
- **Variants/State:** —
- **Uses:** `workspace-state`, `sandbox-bridge` Card/Badge/Button/Link.

### sales/pages (barrel + SalesWorkspacePage)
- **Path:** `apps/creative-app/src/app/features/sales/pages.tsx`
- **Kind:** react
- **Purpose:** `SalesWorkspacePage` renders the sales foundation checklist/merge-wave overview; file also re-exports all wave page components (Pipeline/Account/Outreach/Resources/Operations/TeamPerformance/MeetingQuality/TagGovernance/TerritoryAnalytics/DataPipeline/Research) as unified `Sales*WorkspacePage` names.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `sales-data` (checklist/waves/routes), `account-detail-page`.

### SalesOutreachWorkspacePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-one-outreach-page.tsx`
- **Kind:** react
- **Purpose:** Outreach campaigns workspace page: campaign cards, search, and outreach-channel metrics/charts.
- **Props:** `none`
- **Variants/State:** Search/filter local state.
- **Uses:** `wave-one-shared` (CampaignCard, MetricCard, WaveOneHero), `@wa-aas/ui-kit` charts.

- **wave-one-pages** `apps/creative-app/src/app/features/sales/wave-one-pages.tsx` — barrel re-exporting Pipeline/Outreach/Resources wave-one pages.

### SalesPipelineWorkspacePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-one-pipeline-page.tsx`
- **Kind:** react
- **Purpose:** Sales pipeline workspace page: deal stages, search, and pipeline metrics/charts driven by location state.
- **Props:** `none`
- **Variants/State:** Search/filter local state.
- **Uses:** `wave-one-shared` helpers, `@wa-aas/ui-kit` charts, `react-router` `useLocation`.

### SalesResourcesWorkspacePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-one-resources-page.tsx`
- **Kind:** react
- **Purpose:** Sales resources/enablement workspace page listing docs, links, checklist items and related resources.
- **Props:** `none`
- **Variants/State:** Local state for filters.
- **Uses:** `wave-one-shared` helpers, lucide-react icons, `react-router` `useLocation`.

### wave-one-shared (helpers + components)
- **Path:** `apps/creative-app/src/app/features/sales/wave-one-shared.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Shared formatting helpers (currency/percent/average) and shared components (`WaveOneHero`, `MetricCard`, `EmptyFilteredState`, `CampaignCard`) reused across wave-one sales pages.
- **Props:** varies per export; `MetricCard`/`CampaignCard`/`WaveOneHero` each take their own prop shape.
- **Variants/State:** `tagToneClass`/`priorityBadgeClass` map status/tone to style classes.
- **Uses:** lucide-react icons, `react-router` `useLocation`.

### SalesDataPipelinePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-three-data-pipeline-page.tsx`
- **Kind:** react
- **Purpose:** Data pipeline health workspace page: pipeline stage status, alerts, and line/area charts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` charts, `wave-three-shared` helpers.

### SalesResearchWorkspacePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-three-pages.tsx`
- **Kind:** react
- **Purpose:** Research workspace page for sales: prospecting/research task list with status/search filters.
- **Props:** `none`
- **Variants/State:** Search/status local state.
- **Uses:** `wave-three-shared` (`ResearchHero`, `toneClass`, etc.), `react-router` `useLocation`.

### wave-three-shared (helpers + components)
- **Path:** `apps/creative-app/src/app/features/sales/wave-three-shared.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Shared tone/status/priority class helpers plus `EmptyFilteredState` and `ResearchHero` components for wave-three research/analytics pages.
- **Props:** varies per export.
- **Variants/State:** `ResearchTone`/`ResearchStatus`/`ResearchPriority` mapped to classes.
- **Uses:** `sandbox-bridge` Button/Link, `wave-three-data` types.

### SalesTerritoryAnalyticsPage
- **Path:** `apps/creative-app/src/app/features/sales/wave-three-territory-analytics-page.tsx`
- **Kind:** react
- **Purpose:** Territory analytics workspace page with route/region performance line charts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` charts (Line/CartesianGrid/Legend).

### SalesMeetingQualityPage
- **Path:** `apps/creative-app/src/app/features/sales/wave-two-meeting-quality-page.tsx`
- **Kind:** react
- **Purpose:** Meeting-quality workspace page tracking meeting outcomes/quality scoring.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` charts, `wave-two-shared` helpers, lucide-react icons.

### SalesOperationsWorkspacePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-two-pages.tsx`
- **Kind:** react
- **Purpose:** Sales operations workspace page: task/risk matrix and workflow status overview.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `wave-two-shared` (`OperationsHero`, tone/status classes).

### wave-two-shared (helpers + components)
- **Path:** `apps/creative-app/src/app/features/sales/wave-two-shared.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Shared metric/risk/task/matrix status-to-class helpers plus `OperationsHero` component and `formatPercent` for wave-two operations pages.
- **Props:** varies per export.
- **Variants/State:** —
- **Uses:** `CreativeSurfaceStatusNotice`, lucide-react icons.

### SalesTagGovernancePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-two-tag-governance-page.tsx`
- **Kind:** react
- **Purpose:** Tag-governance workspace page showing tag usage/compliance trends via line charts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` charts (Line/CartesianGrid/Legend).

### SalesTeamPerformancePage
- **Path:** `apps/creative-app/src/app/features/sales/wave-two-team-performance-page.tsx`
- **Kind:** react
- **Purpose:** Team-performance workspace page comparing rep/team metrics over time via line charts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit` charts (Line/CartesianGrid/Legend).

#### apps/creative-app/src/app/features/video-editor

### AiVideoClipGenerator
- **Path:** `apps/creative-app/src/app/features/video-editor/AiVideoClipGenerator.tsx`
- **Kind:** react
- **Purpose:** Self-contained AI promo-clip generator form (title/brand inputs) using the shared marketing-generation hook with a video preset; renders the resulting asset in a `<video>` element.
- **Props:** `none`
- **Variants/State:** title/brand input state, loading/error/asset state from `useGenerateMarketingImage`.
- **Uses:** `useGenerateMarketingImage`, `PROMO_VIDEO_PRESET`.

### CreativeVideoEditorPage
- **Path:** `apps/creative-app/src/app/features/video-editor/CreativeVideoEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Composes `AiVideoClipGenerator` with the sandbox video-editor route bridge into the creative video editor page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AiVideoClipGenerator`, `SandboxVideoEditorRoutePage`.

#### apps/creative-app/src/app/features/visitor-fingerprint-lab

### VisitorFingerprintLabPage / VisitorFingerprintNoScriptFallback
- **Path:** `apps/creative-app/src/app/features/visitor-fingerprint-lab/page.tsx`
- **Kind:** react
- **Purpose:** Large (992-line) browser-fingerprinting lab tool: captures/analyzes visitor fingerprint signals (entropy, snapshots, comparisons), with filtering, export, and clearing controls; `VisitorFingerprintNoScriptFallback` renders a static fallback when JS is disabled.
- **Props:** `VisitorFingerprintLabPage({ initialPassiveSnapshot }: VisitorFingerprintLabPageProps)`; fallback takes `none`.
- **Variants/State:** Extensive local state for snapshots, filters, comparisons, entropy calculations.
- **Uses:** `approximateEntropyBits` and other fingerprint-analysis utils, lucide-react icons.

<!-- bucket 0035 -->

#### apps/creative-app/src/app (root)

### GlobalError
- **Path:** `apps/creative-app/src/app/global-error.tsx`
- **Kind:** react
- **Purpose:** Next.js global error boundary rendering a full HTML document with an error message and a retry button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** —

### RootLayout
- **Path:** `apps/creative-app/src/app/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root layout wiring the workspace theme bootstrap script and global/app CSS.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `WorkspaceThemeBootstrapScript` (@wa-aas/app-shell)

#### apps/creative-app/src/app/pages

### AirtableDataPage
- **Path:** `apps/creative-app/src/app/pages/AirtableDataPage.tsx`
- **Kind:** page-level
- **Purpose:** Browses Airtable-backed base tables and records, with search, paging, and column display.
- **Props:** `none`
- **Variants/State:** table selection, search query, pagination page/pageSize state
- **Uses:** `CreativeEmptyStateCard`, `CreativePageIntro`, `CreativeSearchField`, `CreativeToolbarSelect`, `CreativeToolbarSurface` (CreativePageKit), `useBackendQuery`, `motion`

### AssetsPage
- **Path:** `apps/creative-app/src/app/pages/AssetsPage.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of `AssetsPage` from the assets feature module.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@/app/features/assets/page`

### AudiencesPage
- **Path:** `apps/creative-app/src/app/pages/AudiencesPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists and manages marketing audience personas, with AI-drafted persona generation, search, and deep-link support.
- **Props:** `none`
- **Variants/State:** type-color badges (Interest/Behavioral/Lookalike/Demographic/Custom/Retargeting), draft persona local state
- **Uses:** `CreativeEmptyStateCard`, `useCreativeData`, `generateCreativeCopy`, `motion`

### BrandThemesPage
- **Path:** `apps/creative-app/src/app/pages/BrandThemesPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages brand theme collections and AI-generated taglines/blurbs for creative assets.
- **Props:** `none`
- **Variants/State:** filter chips, tagline generation loading state
- **Uses:** `Badge`, `Button` (ui-kit), CreativePageKit components, `CreativeSurfaceStatusNotice`, `generateCreativeCopy`

### CampaignsPage
- **Path:** `apps/creative-app/src/app/pages/CampaignsPage.tsx`
- **Kind:** page-level
- **Purpose:** Campaign management list with status filters, actions (play/pause/duplicate/delete), and date-range aware data.
- **Props:** `none`
- **Variants/State:** status colors (active/paused/draft/scheduled/completed/planned), `CampaignStatusFilter`
- **Uses:** CreativePageKit components, `useCreativeData`, `useCreativeDateRange`, `useCampaignActions`, `useCampaignList`, `useCreativeWriteMutations`, `motion`

### ColorLabPage
- **Path:** `apps/creative-app/src/app/pages/ColorLabPage.tsx`
- **Kind:** page-level
- **Purpose:** Interactive color exploration lab with RGB/HSV/HSL conversions, pickers, and swatches.
- **Props:** `none`
- **Variants/State:** color-space state (RgbColor/HsvColor/HslColor), pointer-drag interactions
- **Uses:** `Button`, `Card*`, `Input` (ui-kit), `CreativeMetricCard`, `CreativeMetricGrid`, `CreativePageIntro`, `CreativeToolbarSurface`

### ColorPickersPage
- **Path:** `apps/creative-app/src/app/pages/ColorPickersPage.tsx`
- **Kind:** page-level
- **Purpose:** Showcase/tool page for color picker patterns, brand palettes, accessibility contrast checks, and copy-to-clipboard swatches.
- **Props:** `none`
- **Variants/State:** `RgbColor`, `NamedColor`, `BrandPalette` data structures
- **Uses:** `Badge`, `Button`, `Card*`, `Input` (ui-kit), `toast`

### ConversionsPage
- **Path:** `apps/creative-app/src/app/pages/ConversionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages conversion tracking events (create/toggle/remove/edit attribution window) with search and status.
- **Props:** `none`
- **Variants/State:** attribution window options (1/7/14/28 days), `ConversionEvent` state
- **Uses:** `useCreativeData`, `useCreativeWriteMutations`, `toast`, `motion`/`AnimatePresence`

### CopyLabPage
- **Path:** `apps/creative-app/src/app/pages/CopyLabPage.tsx`
- **Kind:** page-level
- **Purpose:** A/B copy testing lab for emotional vs. rational ad copy variants, plus an embedded product copy generator.
- **Props:** `none`
- **Variants/State:** `CopyApproach` (emotional/rational), `CopyTestStatus` (draft/running/completed)
- **Uses:** `Badge`, `Button`, `Card*`, `Input`, `Textarea` (ui-kit), `CreativeSurfaceStatusNotice`, `ProductCopyGenerator`

### CreativesPage
- **Path:** `apps/creative-app/src/app/pages/CreativesPage.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of `CreativesPage` from the creatives feature module.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@/app/features/creatives/page`

### DashboardPage
- **Path:** `apps/creative-app/src/app/pages/DashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Creative workspace dashboard with performance charts (area/bar/pie), campaign summaries, and quick actions.
- **Props:** `none`
- **Variants/State:** chart loading skeleton state
- **Uses:** ui-kit `chart` primitives (AreaChart/BarChart/PieChart), `SkeletonChart`, `useCreativeData`, `motion`

### DataPage
- **Path:** `apps/creative-app/src/app/pages/DataPage.tsx`
- **Kind:** page-level
- **Purpose:** Overview of creative data resources/diagnostics (Airtable, routes, etc.) with readiness status cards.
- **Props:** `none`
- **Variants/State:** `ResourceStatus` (ready/watch/blocked), diagnostic severity styling
- **Uses:** `Badge`, `Button`, `cn` (ui-kit), `useCreativeData`, `CreativeSurfaceStatusNotice`, `useCreativeWorkspaceShell`

### DecksPage
- **Path:** `apps/creative-app/src/app/pages/DecksPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages presentation decks with cover image generation, sharing, and status filters.
- **Props:** `none`
- **Variants/State:** `CreativeDeckStatus` badge styles
- **Uses:** `Badge`, `Button`, `Input` (ui-kit), CreativePageKit components, `useGenerateMarketingImage`

### CreativeDesignSystemPage (DesignSystemPage.tsx)
- **Path:** `apps/creative-app/src/app/pages/DesignSystemPage.tsx`
- **Kind:** page-level
- **Purpose:** Internal design-system showcase page rendering the full ui-kit component catalog (accordion, alerts, badges, forms, tables, tabs) with theme switching.
- **Props:** `none`
- **Variants/State:** `ThemePreference` selection via query params
- **Uses:** large set of `@wa-aas/ui-kit` primitives

### GraphicsLabPage
- **Path:** `apps/creative-app/src/app/pages/GraphicsLabPage.tsx`
- **Kind:** page-level
- **Purpose:** AI-assisted graphic/image generation lab for marketing photo/illustration variants with A/B test tracking.
- **Props:** `none`
- **Variants/State:** `GraphicStyle` (photo/illustration), `GraphicTestStatus` (draft/running/completed)
- **Uses:** `Badge`, `Button`, `Card*`, `Input` (ui-kit), `useGenerateMarketingImage`, `CreativeSurfaceStatusNotice`

### HeadlineLabPage
- **Path:** `apps/creative-app/src/app/pages/HeadlineLabPage.tsx`
- **Kind:** page-level
- **Purpose:** A/B headline testing lab (direct vs. indirect) with AI copy generation and performance tracking.
- **Props:** `none`
- **Variants/State:** `HeadlineKind` (direct/indirect), `HeadlineTestStatus`
- **Uses:** `Badge`, `Button`, `Card*`, `Input` (ui-kit), `CreativeSurfaceStatusNotice`, `generateCreativeCopy`

### IconsPage
- **Path:** `apps/creative-app/src/app/pages/IconsPage.tsx`
- **Kind:** page-level
- **Purpose:** Icon library/reference browser showcasing lucide-react icons used across the creative app.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** large set of `lucide-react` icons

### LeadCaravanContentPage
- **Path:** `apps/creative-app/src/app/pages/LeadCaravanContentPage.tsx`
- **Kind:** page-level
- **Purpose:** Generic schema-driven editor for Lead Caravan marketing page content (nested JSON of string leaves), backed by a small content API.
- **Props:** `none`
- **Variants/State:** page selection via `LeadCaravanContentPageKey`, loading state
- **Uses:** ui-kit form primitives (`Button`, `Input`, `Label`, `Select*`, `Textarea`), `useBackendMutation`, `useBackendQuery`, `CreativeEmptyStateCard`, `CreativePageIntro`, `LEAD_CARAVAN_CONTENT_DEFAULTS`

### LeadMagnetsPage
- **Path:** `apps/creative-app/src/app/pages/LeadMagnetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages lead magnet assets (ebooks/downloads) with status tracking and filtering.
- **Props:** `none`
- **Variants/State:** `CreativeLeadMagnetStatus` filters
- **Uses:** `Badge`, `Button`, `Card*`, `Input`, `Textarea` (ui-kit), CreativePageKit components, `toast`

### MediaPage
- **Path:** `apps/creative-app/src/app/pages/MediaPage.tsx`
- **Kind:** page-level
- **Purpose:** Overview page for media initiatives (channels, quick actions) linking to campaigns/assets/swipe-file/lead-magnets.
- **Props:** `none`
- **Variants/State:** channel accent color cycling, quick-action icon map
- **Uses:** `Button`, `Card*` (ui-kit), `CreativeMetricCard`, `CreativeMetricGrid`, `CreativePageIntro`, `useCreativeData`

### MemoryHubPage
- **Path:** `apps/creative-app/src/app/pages/MemoryHubPage.tsx`
- **Kind:** page-level
- **Purpose:** Displays short-term and long-term "creative memory" event logs (agent/user activity feed) with search and filtering.
- **Props:** `none`
- **Variants/State:** `MemoryTab` (short-term/long-term)
- **Uses:** `useCreativeShortTermMemory`, `useCreativeLongTermMemory`, `recordCreativeShortTermMemory`, `Badge` (ui-kit), `CreativeSurfaceStatusNotice`, `motion`

### MotionLabPage
- **Path:** `apps/creative-app/src/app/pages/MotionLabPage.tsx`
- **Kind:** page-level
- **Purpose:** Large interactive motion/animation lab — easing/entrance presets, WebGL capability detection, animation preview playground.
- **Props:** `none`
- **Variants/State:** `EasingPreset`, `EntrancePreset`, `MotionPreset`, `WebGlReport` capability state
- **Uses:** `Badge`, `Button` (ui-kit), `CreativeMetricCard`, `CreativeMetricGrid`, `CreativePageIntro`, `CreativeToolbarSurface`, `motion`

### ObjectsPage
- **Path:** `apps/creative-app/src/app/pages/ObjectsPage.tsx`
- **Kind:** page-level
- **Purpose:** Library/catalog page for reusable creative "objects" (badges/awards/shapes) with tabs and search.
- **Props:** `none`
- **Variants/State:** tab state via `Tabs`/`TabsContent`
- **Uses:** `Badge`, `Button`, `Card*`, `Input`, `Tabs*` (ui-kit), CreativePageKit components, `toast`

### PixelSetupPage
- **Path:** `apps/creative-app/src/app/pages/PixelSetupPage.tsx`
- **Kind:** page-level
- **Purpose:** Multi-step pixel/tracking setup wizard (web/iOS/Android/CTV) with UTM performance reporting.
- **Props:** `none`
- **Variants/State:** `Platform` (web/ios/android/ctv), `SetupStep` (1-4)
- **Uses:** `fetchBackendData`, `useCreativeData`, `toast`, `motion`/`AnimatePresence`

### ReportingPage
- **Path:** `apps/creative-app/src/app/pages/ReportingPage.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of `ReportingPage` from the reporting feature module.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@/app/features/reporting/page`

### RoutesCatalogPage
- **Path:** `apps/creative-app/src/app/pages/RoutesCatalogPage.tsx`
- **Kind:** page-level
- **Purpose:** Searchable catalog of all creative app routes with section/readiness filters and access summary.
- **Props:** `none`
- **Variants/State:** `CreativeRouteCatalogReadinessFilter`, `CreativeRouteCatalogSectionFilter`
- **Uses:** `CreativeMetricCard`, `CreativeMetricGrid`, `CreativePageIntro`, `CreativeToolbarSurface`, route catalog helpers

### SandboxCreativeRouteBridge (SandboxRouteBridge, wrapSandboxRoutePage, SandboxCreativeRouteFrame)
- **Path:** `apps/creative-app/src/app/pages/SandboxCreativeRouteBridge.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bridges legacy sandbox marketing routes to the new `/creative/*` route namespace, remapping paths and wrapping sandbox page components in a frame.
- **Props:** `sandboxPathToCreativePath: Record<string,string>`; `SandboxCreativeRouteFrame({ children: ReactNode })`
- **Variants/State:** —
- **Uses:** `SandboxRouteBridge`, `wrapSandboxRoutePage` (@wa-aas/workspace-ui)

### SandboxDesignPages
- **Path:** `apps/creative-app/src/app/pages/SandboxDesignPages.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Defines lazy-loaded route definitions bridging sandbox design/marketing/tools pages (charts, maps, CMS, camera, AI studio, world builder, etc.) into the creative app.
- **Props:** `none` (exports `sandboxDesignRouteDefinitions` array)
- **Variants/State:** —
- **Uses:** `lazySandboxRoutePage`, `CreativeBuilderPage`, `CreativeVideoEditorPage`

### CreativeDesignSystemPage (SandboxDesignSystemBridge.tsx)
- **Path:** `apps/creative-app/src/app/pages/SandboxDesignSystemBridge.tsx`
- **Kind:** react
- **Purpose:** Wraps the sandbox design-system page in a `MemoryRouter` and route frame, computing the correct initial in-memory route from the current URL/base path.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SandboxDesignSystemPage` (@sandbox), `MemoryRouter`, `SandboxCreativeRouteFrame`

### SwipeFilePage
- **Path:** `apps/creative-app/src/app/pages/SwipeFilePage.tsx`
- **Kind:** page-level
- **Purpose:** Browses/manages the swipe-file library of ad/marketing inspiration examples with a detail sheet.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Badge`, `Button`, `Card*`, `Input`, `Sheet*`, `Textarea` (ui-kit), `toast`

### TemplatesPage
- **Path:** `apps/creative-app/src/app/pages/TemplatesPage.tsx`
- **Kind:** page-level
- **Purpose:** Catalog of creative templates (ad/social/email/lander/content) with family filters and preview.
- **Props:** `none`
- **Variants/State:** `TemplateFamily` filter order
- **Uses:** `Badge`, `Button`, `Card*` (ui-kit), CreativePageKit components

### WritersRoomPage
- **Path:** `apps/creative-app/src/app/pages/WritersRoomPage.tsx`
- **Kind:** page-level
- **Purpose:** Content-concept ideation board (entertainment/education/news/advertising) with AI blog-concept drafting.
- **Props:** `none`
- **Variants/State:** `ConceptCategory` lanes
- **Uses:** `Badge`, `Button`, `Card*`, `Input`, `Textarea` (ui-kit), `CreativeSurfaceStatusNotice`, `generateCreativeCopy`

#### apps/creative-app/src/app/preferences and route-components

### CreativeWorkspacePreferencesProvider (provider.tsx)
- **Path:** `apps/creative-app/src/app/preferences/provider.tsx`
- **Kind:** context/provider
- **Purpose:** React context provider managing creative workspace preferences (theme, density, motion, quality-gate) synced to storage and shared theme events.
- **Props:** `{ children: ReactNode }` (provider component); context value includes `preferences`, `resolvedTheme`, `setThemePreference`, `setDensity`, `setMotionEnabled`, `setQualityGateEnabled`, `updatePreferences`
- **Variants/State:** `AppTheme`/`ThemePreference` resolution, `CreativeDensityPreference`
- **Uses:** `@wa-aas/app-shell/theme/sharedTheme` helpers, local `./runtime` preference storage helpers

### CreativeRouteLoadingState (WorkspaceRouteLoadingPanel/Screen/State config)
- **Path:** `apps/creative-app/src/app/route-components/CreativeRouteLoadingState.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Defines the creative workspace's route-loading theme/config (eyebrow text, retry/slow/stalled messages, loading steps) consumed by shared workspace loading panels.
- **Props:** `none` (exports config objects `creativeLoadingTheme`, `creativeWorkspaceLoadingConfig`)
- **Variants/State:** —
- **Uses:** `WorkspaceRouteLoadingPanel`, `WorkspaceRouteLoadingScreen`, `WorkspaceRouteLoadingState`, `createWorkspaceRouteLoadingConfig` (@wa-aas/app-shell)

#### apps/creative-app/src/app/recreate

### RecreateLibraryRoutePage
- **Path:** `apps/creative-app/src/app/recreate/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route rendering the `RecreateLibraryPage` — a report/demo library for pulled site and template references.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `RecreateLibraryPage` (../features/recreate)

- **ShopifyReportAdvancedDupeRecreatePage** `apps/creative-app/src/app/recreate/2026-05-27T20-39-29-857Z_advanced_dupe/page.next.tsx` — iframes a captured Shopify Editions landing-page snapshot for recreation reference _(mirror/variant copy)_
- **ShopifyReportAdvancedDupeRecreatePage** `apps/creative-app/src/app/recreate/2026-05-27T23-31-32-468Z_advanced_dupe/page.next.tsx` — iframes a captured Shopify Editions landing-page snapshot for recreation reference _(mirror/variant copy)_
- **ShopifyReportAdvancedDupeRecreatePage** `apps/creative-app/src/app/recreate/2026-05-28T00-04-07-764Z_advanced_dupe/page.next.tsx` — iframes a captured Shopify Editions landing-page snapshot for recreation reference _(mirror/variant copy)_

<!-- bucket 0036 -->

#### apps/creative-app/src/next

### ClientRoot
- **Path:** `apps/creative-app/src/next/ClientRoot.tsx`
- **Kind:** react
- **Purpose:** Next.js client-side root for the Creative app; bootstraps the subapp shell (tracking/lifecycle config, offline mode), syncs stored design-token and workspace-preference overrides into the document, then renders the creative_components `App` inside a react-query `QueryClientProvider`. Returns null on the `/loader-lab` route and disables tracking for the visitor-fingerprint-lab route or when GPC is enabled.
- **Props:** `{ initialPassiveSnapshot?: PassiveVisitorFingerprintSnapshot }`
- **Variants/State:** local `bootstrappedRef` guards one-time bootstrap; branches on `isLoaderLabPage` / `isVisitorFingerprintLabPage` / `disableTrackingForVisit`.
- **Uses:** `@tanstack/react-query` QueryClientProvider, `@wa-aas/app-shell` bootstrapSubApp/tracking helpers, local `App` (creative_components), design-system/preferences runtime sync utils, `queryClient`.
