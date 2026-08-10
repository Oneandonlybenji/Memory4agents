<!-- bucket 0009 -->

#### apps/app-shell-app/shell_pages

### HelpPage
- **Path:** `apps/app-shell-app/shell_pages/HelpPage.tsx`
- **Kind:** page-level
- **Purpose:** Public help/support landing page with FAQ search and contact options.
- **Props:** `none`
- **Variants/State:** search query state, FAQ expand/collapse.
- **Uses:** `Card`, `Badge`, `Button` (ui-kit), `LandingHeader`, `Footer` (workspace-ui), lucide icons.

### HooksManagementPage
- **Path:** `apps/app-shell-app/shell_pages/HooksManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Large admin page for managing/browsing shell hooks (list, filter, tabs) inside the legacy workspace layout.
- **Props:** `none`
- **Variants/State:** search debounce, local-storage-persisted filters, tabbed views.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Badge`/`Button`/`Input`/`Tabs`, local `useDebounce`/`useLocalStorage` hooks.

### IDEPage
- **Path:** `apps/app-shell-app/shell_pages/IDEPage.tsx`
- **Kind:** page-level
- **Purpose:** In-app mock IDE demo: file tree, code editor pane, and an embedded chat assistant panel.
- **Props:** `none`
- **Variants/State:** `FileNode`/`OpenFile`/`ChatMessage` state, open-files tabs, chat composer.
- **Uses:** `MessageComposer`/`MessageTimeline`/`ThreadHeader` (workspace-ui chat), ui-kit `Card`/`Button`/`Input`/`Badge`/`Tabs`.

### IconsPage
- **Path:** `apps/app-shell-app/shell_pages/IconsPage.tsx`
- **Kind:** page-level
- **Purpose:** Icon library browser/reference page for the shell's icon set.
- **Props:** `none`
- **Variants/State:** search/filter state.
- **Uses:** lucide-react icon set, ui-kit primitives.

### InfoOverviewPage
- **Path:** `apps/app-shell-app/shell_pages/InfoOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Overview/summary dashboard page linking out to detail sections with progress indicators.
- **Props:** `none`
- **Variants/State:** tabbed sections, navigation links.
- **Uses:** ui-kit `Card`/`Badge`/`Button`/`Progress`/`Tabs`, `react-router-dom` Link/useNavigate.

### IntegrationManagerPage
- **Path:** `apps/app-shell-app/shell_pages/IntegrationManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** Admin console for managing third-party integrations: search, filter, status/category icons, grid/list views.
- **Props:** `none`
- **Variants/State:** grid vs list view, filters by status/category/need/difficulty.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Button`/`Input`/`Badge`/`Tabs`/`ImageWithFallback`, `mockIntegrations` data, sandbox toast.

### IntegrationsMarketplacePage
- **Path:** `apps/app-shell-app/shell_pages/IntegrationsMarketplacePage.tsx`
- **Kind:** page-level
- **Purpose:** Public-facing marketplace listing of available integrations with header/footer chrome.
- **Props:** `none`
- **Variants/State:** local fetch/loading state (useEffect).
- **Uses:** ui-kit `Card`/`Badge`/`Button`, `LandingHeader`, `Footer`.

### IntegrationsPage
- **Path:** `apps/app-shell-app/shell_pages/IntegrationsPage.tsx`
- **Kind:** page-level
- **Purpose:** In-app (authenticated) integrations management page with tabs and an `Integration` data model.
- **Props:** `none`
- **Variants/State:** tab state, integration list filters.
- **Uses:** ui-kit `Card`/`Button`/`Input`/`Badge`/`Tabs`.

### LiveDataDashboardPage
- **Path:** `apps/app-shell-app/shell_pages/LiveDataDashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Small realtime-metrics dashboard card grid (active users, sessions, events/min, API calls/sec).
- **Props:** `none`
- **Variants/State:** static mock metrics array.
- **Uses:** ui-kit `Card`/`Badge`, lucide icons (`Activity`, `Users`, `Zap`, `Radio`, `TrendingUp`, `Eye`).

### LoginPage
- **Path:** `apps/app-shell-app/shell_pages/LoginPage.tsx`
- **Kind:** page-level
- **Purpose:** Email/password + OAuth (Google/GitHub/etc.) sign-in form with validation and toast feedback.
- **Props:** `none`
- **Variants/State:** password visibility toggle, loading/error state, `AppModeContext`.
- **Uses:** ui-kit `Button`/`Input`/`Label`/`Card`/`Separator`/`Alert`, lucide icons, `useAppMode` context, sandbox toast.

### MasterSchemaPage
- **Path:** `apps/app-shell-app/shell_pages/MasterSchemaPage.tsx`
- **Kind:** page-level
- **Purpose:** Displays the master data schema (fields, entities, systems) in a tabbed reference view.
- **Props:** `none`
- **Variants/State:** tabbed navigation across schema sections.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Tabs`/`Badge`/`Button`/`Input`/`Separator`/`Alert`.

### MicroAppTemplatePage
- **Path:** `apps/app-shell-app/shell_pages/MicroAppTemplatePage.tsx`
- **Kind:** page-level
- **Purpose:** Scaffolding/template page for generating a new micro-app, includes a `TemplateBlock` sub-component and embeds generated code text.
- **Props:** `none`
- **Variants/State:** query-param driven config, template preview.
- **Uses:** ui-kit `Button`/`Badge`/`Card`/`Input`/`Tabs`, `react-router-dom`.

### ModalsPage
- **Path:** `apps/app-shell-app/shell_pages/ModalsPage.tsx`
- **Kind:** page-level
- **Purpose:** Demo/reference page showcasing the ui-kit's dialog, table, select, and form primitives.
- **Props:** `none`
- **Variants/State:** open/close state per demo dialog.
- **Uses:** ui-kit `Dialog`/`Tabs`/`Select`/`Calendar`/`Table`/`Textarea`/`Label`/`Input`/`Badge`/`Card`/`Button`.

### ModelsPage
- **Path:** `apps/app-shell-app/shell_pages/ModelsPage.tsx`
- **Kind:** page-level
- **Purpose:** Browses/manages AI model configurations with search and detail dialog.
- **Props:** `none`
- **Variants/State:** selected model dialog, tab state.
- **Uses:** ui-kit `Card`/`Button`/`Input`/`Badge`/`ScrollArea`/`Dialog`/`Tabs`, sandbox toast.

### NodeManager
- **Path:** `apps/app-shell-app/shell_pages/NodeManager.tsx`
- **Kind:** page-level
- **Purpose:** Manages `Node` entities (likely workflow/automation nodes) in a list/detail UI.
- **Props:** `none`
- **Variants/State:** node selection state.
- **Uses:** local `Node` interface, ui-kit primitives.

### NotFoundPage
- **Path:** `apps/app-shell-app/shell_pages/NotFoundPage.tsx`
- **Kind:** page-level
- **Purpose:** Standard 404 error page with home/back navigation and search.
- **Props:** `none`
- **Variants/State:** scrolls to top on mount.
- **Uses:** ui-kit `Button`/`Card`, lucide icons (`Home`, `ArrowLeft`, `Search`), `useNavigate`.

### OAuthCallbackPage
- **Path:** `apps/app-shell-app/shell_pages/OAuthCallbackPage.tsx`
- **Kind:** page-level
- **Purpose:** Handles the OAuth redirect callback, exchanges code/state, and shows loading/success/error states.
- **Props:** `none`
- **Variants/State:** loading / success / error phases via `useState`, reads `useSearchParams`.
- **Uses:** ui-kit `Card`/`Alert`/`Button`, lucide icons (`Loader2`, `AlertCircle`, `CheckCircle`), `useAppMode` context, sandbox toast.

### ObjectsPage
- **Path:** `apps/app-shell-app/shell_pages/ObjectsPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages generic "objects" (e.g. avatars/entities) with tabs and an avatar-icon picker.
- **Props:** `none`
- **Variants/State:** selected avatar, tab state.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Badge`/`Button`/`Tabs`/`Input`/`Label`/`Separator`.

### PageIndexPage
- **Path:** `apps/app-shell-app/shell_pages/PageIndexPage.tsx`
- **Kind:** page-level
- **Purpose:** Index/directory of all pages in the shell (`PageInfo` list) with navigation links.
- **Props:** `none`
- **Variants/State:** navigation via `useNavigate`.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Badge`/`Button`.

### PermissionsPage
- **Path:** `apps/app-shell-app/shell_pages/PermissionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages permission tuples/namespaces (RBAC-style admin UI) with search and tabs.
- **Props:** `none`
- **Variants/State:** namespace icon resolution, tab state.
- **Uses:** ui-kit `Card`/`Button`/`Input`/`Badge`/`Tabs`/`Label`.

### ProfilePage
- **Path:** `apps/app-shell-app/shell_pages/ProfilePage.tsx`
- **Kind:** page-level
- **Purpose:** User profile edit page (avatar, bio, contact info) across tabbed sections.
- **Props:** `none`
- **Variants/State:** tab state, form field edits.
- **Uses:** ui-kit `Card`/`Button`/`Input`/`Label`/`Textarea`/`Tabs`/`Badge`/`Separator`/`ScrollArea`, `UserAvatar` (workspace-ui).

### ResetPasswordPage
- **Path:** `apps/app-shell-app/shell_pages/ResetPasswordPage.tsx`
- **Kind:** page-level
- **Purpose:** Password-reset form (token from URL params) with success/error states.
- **Props:** `none`
- **Variants/State:** password visibility toggle, submit loading state.
- **Uses:** ui-kit `Button`/`Input`/`Label`/`Card`/`Alert`, lucide icons, sandbox toast.

### ResponsiveDemoPage
- **Path:** `apps/app-shell-app/shell_pages/ResponsiveDemoPage.tsx`
- **Kind:** page-level
- **Purpose:** Demo page for responsive-design hooks/utilities (breakpoint, orientation, viewport, clipboard, toggle) plus a `ResponsiveDataTable`.
- **Props:** `none`
- **Variants/State:** exercises `useBreakpoint`/`useOrientation`/`useViewport`/`useClipboard`/`useLocalStorage`/`useToggle`.
- **Uses:** `LegacyWorkspaceLayout`, local `ResponsiveDataTable`, ui-kit `Card`/`Badge`/`Button`/`Tabs`, sandbox toast.

### RolesPage
- **Path:** `apps/app-shell-app/shell_pages/RolesPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages `Role`/`Department`/`JobRole` org-structure entities with a large set of related interfaces (Tool, Integration, User, Company, ProjectTask).
- **Props:** `none`
- **Variants/State:** search/filter memoized lists.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Button`/`Input`/`Badge`/`Label`/`Textarea`/`Separator`.

### SecurityPage
- **Path:** `apps/app-shell-app/shell_pages/SecurityPage.tsx`
- **Kind:** page-level
- **Purpose:** Security settings/overview page (sessions, alerts, status badges).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit `Card`/`Badge`/`Button`, lucide icons.

### SettingsPage
- **Path:** `apps/app-shell-app/shell_pages/SettingsPage.tsx`
- **Kind:** page-level
- **Purpose:** Very large (5500+ line) app settings hub covering profile, team members, chat preferences, notifications, appearance, etc., wrapped in `memo`.
- **Props:** `none`
- **Variants/State:** many tabs/sections, mobile sheet variant via `useIsMobile`.
- **Uses:** `LegacyWorkspaceLayout`, `TeamMemberDialog`, `ChatPreferenceControls` (workspace-ui), extensive ui-kit primitives (`Switch`/`Select`/`Sheet`/`Tabs`/etc.), `toSandboxRouteHref`.

### ShortKeyPage
- **Path:** `apps/app-shell-app/shell_pages/ShortKeyPage.tsx`
- **Kind:** page-level
- **Purpose:** Keyboard-shortcut management/reference page: list, edit, and record custom `Shortcut`s.
- **Props:** `none`
- **Variants/State:** shortcut recording via refs/callbacks, dialog for editing.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Button`/`Badge`/`Switch`/`Input`/`Textarea`/`Tabs`/`Select`/`Dialog`/`Alert`/`ScrollArea`.

### SignupPage
- **Path:** `apps/app-shell-app/shell_pages/SignupPage.tsx`
- **Kind:** page-level
- **Purpose:** Account-creation form with OAuth options, password strength, and terms checkbox.
- **Props:** `none`
- **Variants/State:** password visibility, loading/error state, `AppModeContext`.
- **Uses:** ui-kit `Button`/`Input`/`Label`/`Card`/`Separator`/`Alert`/`Checkbox`, lucide icons, sandbox toast.

### SitemapPage
- **Path:** `apps/app-shell-app/shell_pages/SitemapPage.tsx`
- **Kind:** page-level
- **Purpose:** Renders a full sitemap of the shell's routes (`PageItem`/`PageSection`) as animated cards, cross-referenced against the live route catalog.
- **Props:** `none`
- **Variants/State:** search filter, route-match highlighting via `matchPath`.
- **Uses:** `PageItemCard`, `HomeDashboardCard`, `MainDashboardCard` (workspace-ui), `motion/react`, `sandboxRouteCatalog`.

### StatsOverviewPage
- **Path:** `apps/app-shell-app/shell_pages/StatsOverviewPage.tsx`
- **Kind:** page-level
- **Purpose:** Stats/metrics summary page with progress bars and links into detail views.
- **Props:** `none`
- **Variants/State:** tab state.
- **Uses:** ui-kit `Card`/`Badge`/`Button`/`Progress`/`Tabs`, `react-router-dom`.

### StatusDropdownExample
- **Path:** `apps/app-shell-app/shell_pages/StatusDropdownExample.tsx`
- **Kind:** page-level
- **Purpose:** Demo page showing `StatusDropdown`/`PriorityDropdown` usage across multiple example contexts (marketing, sales, project, approval, general).
- **Props:** `none`
- **Variants/State:** five independent status/priority state slots.
- **Uses:** `StatusDropdown`, `PriorityDropdown` (workspace-ui), ui-kit `Card`/`Badge`, `getStatusColors`/`getPriorityColors`.

### StatusPage
- **Path:** `apps/app-shell-app/shell_pages/StatusPage.tsx`
- **Kind:** page-level
- **Purpose:** Public system-status page (uptime/incidents) with header/footer chrome.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit `Card`/`Badge`, `LandingHeader`, `Footer`, lucide icons.

### TokenEyesYouPage
- **Path:** `apps/app-shell-app/shell_pages/TokenEyesYouPage.tsx`
- **Kind:** page-level
- **Purpose:** Design-token audit/findings queue viewer (`FindingQueueRow`), likely surfacing token-gap scan results.
- **Props:** `none`
- **Variants/State:** memoized filtered findings list.
- **Uses:** ui-kit `Badge`/`Input`/`Label`/`Progress`/`Tabs`, `toAppHref`.

### TokenManagementPage
- **Path:** `apps/app-shell-app/shell_pages/TokenManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Manages API/auth tokens (create, view, revoke) with tabs and progress indicators.
- **Props:** `none`
- **Variants/State:** tab state, token visibility.
- **Uses:** ui-kit `Card`/`Button`/`Badge`/`Input`/`Label`/`Tabs`/`Alert`/`Switch`/`Progress`.

### Tools
- **Path:** `apps/app-shell-app/shell_pages/Tools.tsx`
- **Kind:** page-level
- **Purpose:** Tools catalog/browser page grouping sandbox routes into migration groups, with search and collapsible sections.
- **Props:** `none`
- **Variants/State:** deferred search value, local-storage view prefs, haptics on interaction.
- **Uses:** `ToolsCatalogLoader` (workspace-ui), ui-kit `Badge`/`Collapsible`/`Input`, `sandboxRouteCatalog`, `useHaptics`/`useLocalStorage` hooks.

### UbuntuServerAccessPage
- **Path:** `apps/app-shell-app/shell_pages/UbuntuServerAccessPage.tsx`
- **Kind:** page-level
- **Purpose:** Admin page for remote Ubuntu server access/monitoring (connection status, resource usage).
- **Props:** `none`
- **Variants/State:** tab state, memoized connection data.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Alert`/`Badge`/`Button`/`Card`/`Input`/`Progress`/`ScrollArea`/`Separator`/`Tabs`.

### UnlinkedPagesPage
- **Path:** `apps/app-shell-app/shell_pages/UnlinkedPagesPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists pages/routes not linked from any nav (orphan-page audit) with status icons.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LegacyWorkspaceLayout`, ui-kit `Card`/`Badge`/`Button`, `useNavigate`.

### UtilitiesStatusDemoPage
- **Path:** `apps/app-shell-app/shell_pages/UtilitiesStatusDemoPage.tsx`
- **Kind:** react
- **Purpose:** Demo page listing `UtilityTool`s with status/priority dropdown controls; supports a `noLayout` mode for embedding.
- **Props:** `{ noLayout?: boolean }`
- **Variants/State:** per-tool status/priority state.
- **Uses:** `LegacyWorkspaceLayout` (conditional), `StatusDropdown`, `PriorityDropdown` (workspace-ui), ui-kit `Card`/`Button`/`Badge`.

### ViewOptionsPage
- **Path:** `apps/app-shell-app/shell_pages/ViewOptionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Deliberately-stubbed "emergency cache-busting redirect" — old component kept only to catch stale cached imports and force a hard-refresh/redirect to the new ViewSettingsPage.
- **Props:** `none`
- **Variants/State:** sets a sessionStorage error flag, logs cache errors, redirects.
- **Uses:** `APP_BASE_PATH` from `runtime-env`.

### ViewOptionsPageNew
- **Path:** `apps/app-shell-app/shell_pages/ViewOptionsPageNew.tsx`
- **Kind:** page-level
- **Purpose:** Current replacement for ViewOptionsPage: manages `ViewOption`/`ViewCategory` display-preference settings.
- **Props:** `none`
- **Variants/State:** memoized option/category grouping.
- **Uses:** ui-kit primitives (imports truncated but consistent with sibling pages).
