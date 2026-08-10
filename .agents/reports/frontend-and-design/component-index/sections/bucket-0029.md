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
