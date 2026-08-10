<!-- bucket 0005 -->

#### apps/app-shell-app/platform/workspace-ui/src (top-level)

### TaskQuickView
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TaskQuickView.tsx`
- **Kind:** react
- **Purpose:** Compact task/meeting quick-view panel with an inline task creation form (title, priority, status, sprint/epic).
- **Props:** `{ contactId?: string; contactName?: string; meetingId?: string; meetingTitle?: string; showHeader?: boolean; maxHeight?: string; compact?: boolean; showSprintAndEpics?: boolean }`
- **Variants/State:** compact vs full, optional header, sprint/epic fields togglable; local form state.
- **Uses:** ui-kit Button/Badge/Card/Separator/Dialog/Input/Label/Textarea/Select.

### TaskRequiredAssetsModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TaskRequiredAssetsModal.tsx`
- **Kind:** react
- **Purpose:** Dialog listing required assets for a task with mock upload/checklist state.
- **Props:** `{ taskId: string; taskTitle: string; open: boolean; onOpenChange: (open: boolean) => void }`
- **Variants/State:** local `assets` list state.
- **Uses:** ui-kit Dialog/Button/Input/Label/Badge/Separator/Textarea, `./notifications/sandbox-toast`.

### TeamManagement
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TeamManagement.tsx`
- **Kind:** react
- **Purpose:** Team roster/management page with tabbed views (members, roles, etc.) and progress indicators.
- **Props:** `none`
- **Variants/State:** tab state via Tabs.
- **Uses:** ui-kit Card/Badge/Button/Tabs/Progress, `UserAvatar`, `./lib/users`, `react-router-dom` Link.

### TeamMemberDialog
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TeamMemberDialog.tsx`
- **Kind:** react
- **Purpose:** Dialog showing a team member's profile with a mock direct-message conversation thread.
- **Props:** `{ member: User | null; open: boolean; onOpenChange: (open: boolean) => void }`
- **Variants/State:** local messages, messageText, isSending state; scroll ref.
- **Uses:** ui-kit Dialog family/Button/Input/Badge/ScrollArea/Separator/Tabs, `UserAvatar`.

### TemplatePreviewModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TemplatePreviewModal.tsx`
- **Kind:** react
- **Purpose:** Modal previewing a template's details with a "use template" action that navigates and sets app mode.
- **Props:** `{ template: TemplateData | null; open: boolean; onOpenChange: (open: boolean) => void; onUseTemplate?: (template: TemplateData) => void }`
- **Variants/State:** —
- **Uses:** ui-kit Dialog/Button/Badge/Card/ScrollArea/Separator, `useNavigate`, `useAppMode`.

### ThemePreview
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ThemePreview.tsx`
- **Kind:** react
- **Purpose:** Wraps children in a themed preview frame with light/dark and "glass" toggle controls.
- **Props:** `{ children: ReactNode; className?: string; defaultTheme?: 'light'|'dark'; defaultGlass?: boolean; showControls?: boolean; compact?: boolean }`
- **Variants/State:** theme + glass toggle local state; compact/showControls variants.
- **Uses:** ui-kit Button, `cn`, lucide Sun/Moon/Sparkles icons.

### TimeLogModal
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/TimeLogModal.tsx`
- **Kind:** react
- **Purpose:** Dialog form for logging time against a project/task (date, project, task, hours/minutes, notes, billable).
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void }`
- **Variants/State:** local form state (date, project, task, hours, minutes, notes, billable).
- **Uses:** ui-kit Dialog/Button/Input/Label/Textarea/Select/Calendar/Popover, lucide CalendarIcon/Clock.

### ToolsCatalogLoader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/ToolsCatalogLoader.tsx`
- **Kind:** react
- **Purpose:** Small loading-state placeholder shown while the tools catalog route loads.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SandboxRouteLoadingState`.

### UserAvatar
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/UserAvatar.tsx`
- **Kind:** react
- **Purpose:** Renders a user's avatar (image or initials fallback) at a configurable size, with optional tooltip.
- **Props:** `{ user?: AvatarUser | null; size?: 'xs'|'sm'|'md'|'default'|'lg'|'xl'; className?: string; showTooltip?: boolean }`
- **Variants/State:** size variants via `sizeClasses` map.
- **Uses:** ui-kit Avatar/AvatarFallback/AvatarImage, `cn`.

### VirtualList
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/VirtualList.tsx`
- **Kind:** react (util-with-jsx, generic)
- **Purpose:** Generic windowed/virtualized list renderer for large item arrays.
- **Props:** `{ items: T[]; height: number; itemHeight: number; renderItem: (item: T, index: number) => ReactNode; className?: string; overscan?: number }`
- **Variants/State:** internal scroll offset state.
- **Uses:** —

### VoiceBot
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/VoiceBot.tsx`
- **Kind:** react
- **Purpose:** Voice-command assistant widget using the Web Speech API (listen/speak, command routing, navigation).
- **Props:** `{ onClose?: () => void }`
- **Variants/State:** listening/speaking/supported flags, transcript, confidence, showCommands, lastCommand.
- **Uses:** ui-kit Button/Card/Badge, `useTheme`, `sandbox-toast`, `useNavigate`, lucide mic/volume icons.

### WorkspaceAccountMenuFixture / workspaceAccountMenuFixtureItems
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/WorkspaceAccountMenu.fixture.tsx`
- **Kind:** react
- **Purpose:** Storybook/dev fixture wrapping `WorkspaceAccountMenu` with sample menu items for local preview.
- **Props:** `none` (uses exported fixture data)
- **Variants/State:** —
- **Uses:** `WorkspaceAccountMenu`, lucide icons.

### WorkspaceAccountMenu
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/WorkspaceAccountMenu.tsx`
- **Kind:** react
- **Purpose:** User account dropdown menu (avatar trigger + menu items with custom link rendering) shared across shell surfaces.
- **Props:** `{ user: WorkspaceAccountMenuUser; items: readonly WorkspaceAccountMenuItem[]; open: boolean; onOpenChange: (open: boolean) => void; renderLink?: (args) => ReactNode; className?: string; triggerClassName?: string; menuClassName?: string }`
- **Variants/State:** open/closed controlled externally.
- **Uses:** `cn`, `UserAvatar`, lucide ChevronDown.

#### apps/app-shell-app/platform/workspace-ui/src/chat

### ChatPreferenceControls
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/ChatPreferenceControls.tsx`
- **Kind:** react
- **Purpose:** Settings form for chat preferences (density, bubble style, animations, etc.) with error/disabled states.
- **Props:** `{ settings: ChatPreferenceSettings; onSettingChange: <K>(key: K, value) => void; disabled?: boolean; error?: string | null }`
- **Variants/State:** —
- **Uses:** ui-kit Alert/Label/Select/Separator/Switch, lucide AlertCircle.

### ChatShell
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/ChatShell.tsx`
- **Kind:** react (layout)
- **Purpose:** Three-column responsive layout shell for chat (rail / timeline+composer / context panel) with collapsible side panels.
- **Props:** `{ rail?: ReactNode; header?: ReactNode; timeline: ReactNode; composer?: ReactNode; contextPanel?: ReactNode; className?: string }`
- **Variants/State:** grid layout adapts to which panels are present (`getGridClass`); local open/collapse state for side panels.
- **Uses:** ui-kit Button/Sheet-like primitives, `cn`, lucide PanelLeftOpen/PanelRightOpen.

### ContextPanel
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/ContextPanel.tsx`
- **Kind:** react
- **Purpose:** Side panel showing contextual info sections and quick actions for the active chat thread.
- **Props:** `{ title: string; description?: string; sections?: ChatContextSection[]; actions?: ChatAction[]; className?: string }`
- **Variants/State:** —
- **Uses:** ui-kit Button/Card/Separator, `cn`, `chat.types`.

### ConversationRail
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/ConversationRail.tsx`
- **Kind:** react
- **Purpose:** Left-hand conversation/thread list with search and filter controls.
- **Props:** `{ threads: ChatThread[]; activeThreadId?: string|null; onSelectThread?: (id) => void; headerTitle?: string; headerDescription?: string; searchQuery?: string; onSearchQueryChange?: (v) => void; filter?: ChatThreadFilter; onFilterChange?: (v) => void; className?: string; emptyState?: ReactNode }`
- **Variants/State:** empty-state slot.
- **Uses:** ui-kit Avatar/Badge/Button/Card/Input/ScrollArea, `cn`, lucide Search.

### MessageBubble
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/MessageBubble.tsx`
- **Kind:** react
- **Purpose:** Single chat message bubble with avatar, timestamp, delivery status, and grouping styles.
- **Props:** `{ message: ChatMessage; bubbleStyle?: ChatBubbleStyle; density?: ChatDensity; enableAnimations?: boolean; showAvatar?: boolean; showTimestamp?: boolean; showStatus?: boolean; showSender?: boolean; grouped?: boolean; className?: string }`
- **Variants/State:** bubbleStyle/density variants.
- **Uses:** ui-kit Avatar/Badge, `cn`, lucide status icons (Check, CheckCheck, Clock3, Paperclip, AlertCircle).

### MessageComposer
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/MessageComposer.tsx`
- **Kind:** react
- **Purpose:** Chat message input composer with send button, attachment/emoji/voice affordances and IME composition handling.
- **Props:** `{ value: string; onValueChange; onSend; onKeyDown?; onCompositionStart?; onCompositionEnd?; placeholder?: string; disabled?: boolean; isSending?: boolean; showAttachments?: boolean; showEmoji?: boolean; showVoice?: boolean; ... }`
- **Variants/State:** —
- **Uses:** ui-kit Button/Textarea, `cn`, `chat.types`.

### MessageTimeline
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/MessageTimeline.tsx`
- **Kind:** react
- **Purpose:** Scrollable timeline of chat messages with auto-scroll, empty state, and typing indicator.
- **Props:** `{ messages: ChatMessage[]; typingParticipants?: ChatParticipant[]; emptyTitle?: string; emptyDescription?: string; preferences?: ChatViewPreferences; className?: string; contentClassName?: string; autoScroll?: boolean }`
- **Variants/State:** auto-scroll ref/effect.
- **Uses:** ui-kit ScrollArea, `cn`, `MessageBubble`, `TypingIndicator`, lucide MessageSquare.

### ThreadHeader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/ThreadHeader.tsx`
- **Kind:** react
- **Purpose:** Header bar for an active chat thread (avatar, title, status, actions).
- **Props:** `{ title: string; description?: string; icon?: ReactNode; avatarUrl?: string; avatarFallback?: string; statusLabel?: string; meta?: ReactNode; actions?: ChatAction[]; className?: string }`
- **Variants/State:** —
- **Uses:** ui-kit Avatar/Badge/Button, `cn`.

### TypingIndicator
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/chat/TypingIndicator.tsx`
- **Kind:** react
- **Purpose:** Shows "X is typing…" indicator with avatars for active participants.
- **Props:** `{ participants?: ChatParticipant[]; density?: ChatDensity; showAvatar?: boolean; align?: 'left'|'right'; label?: string; className?: string }`
- **Variants/State:** —
- **Uses:** ui-kit Avatar, `cn`, `chat.types`.

#### apps/app-shell-app/platform/workspace-ui/src/contexts

### AblyProvider / useAbly
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/contexts/AblyContext.tsx`
- **Kind:** context/provider
- **Purpose:** Provides an Ably realtime client/channel context to descendants for chat/notifications.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** internal client/channel memo/state.
- **Uses:** React context APIs only.

### AppModeProvider / useAppMode
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/contexts/AppModeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Tracks and exposes the current app mode ('frontend' | 'backend') across the workspace UI.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** mode state persisted via effect.
- **Uses:** React context APIs only.

### SandboxChromeProvider / useSandboxChrome
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/contexts/SandboxChromeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Exposes sandbox chrome (header/nav visibility) state to nested sandbox routes.
- **Props:** provider props include `children` plus chrome state fields
- **Variants/State:** —
- **Uses:** React context APIs only.

### ThemeProvider / useTheme
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/contexts/ThemeContext.tsx`
- **Kind:** context/provider
- **Purpose:** Provides light/dark theme state and toggling to the workspace UI tree.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** theme state with memoized value.
- **Uses:** React context APIs only.

#### apps/app-shell-app/platform/workspace-ui/src/notifications, pages, pm, store

### toast / SandboxToaster
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/notifications/sandbox-toast.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Thin wrapper around `sonner` toast library exposing a `toast` API and a `SandboxToaster` render component.
- **Props:** `SandboxToaster(props: ToasterProps)`
- **Variants/State:** —
- **Uses:** `sonner`.

### Tools (default export)
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/pages/tools/Tools.tsx`
- **Kind:** page-level
- **Purpose:** Tools catalog page: searchable/collapsible groups of migrated sandbox routes with navigation and haptics.
- **Props:** `none` (page component)
- **Variants/State:** search query (deferred value), expanded-group state.
- **Uses:** `ToolsCatalogLoader`, ui-kit Badge/Collapsible/Input, `useHaptics`, `sandbox-route-catalog`.

### MilestonesTab
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/pm/MilestonesTab.tsx`
- **Kind:** react (memoized)
- **Purpose:** Project-management tab listing milestones with filters and a table.
- **Props:** `{ onEditClick: (...) => void }`
- **Variants/State:** filters via `useFilters`; expand/collapse state.
- **Uses:** ui-kit Card/Badge/Button, `TableWithPagination`, `FilterBar`, `GrowthMetrics`.

### ProjectsTab
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/pm/ProjectsTab.tsx`
- **Kind:** react (memoized)
- **Purpose:** Project-management tab listing/editing projects with inline create/edit form fields.
- **Props:** `{ onEditClick: (...) => void }`
- **Variants/State:** create/edit form local state, expand/collapse.
- **Uses:** ui-kit Card/Badge/Button/Input/Label/Textarea/Select/Collapsible.

### TasksTab
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/pm/TasksTab.tsx`
- **Kind:** react (memoized)
- **Purpose:** Project-management tab listing tasks with filters, edit/delete actions, table view.
- **Props:** `{ onEditClick: (...) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** ui-kit Card/Badge/Button, `TableWithPagination`, `FilterBar`, `GrowthMetrics`.

### TeamMembersTab
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/pm/TeamMembersTab.tsx`
- **Kind:** react (memoized)
- **Purpose:** Project-management tab listing team members with filters and invite/edit actions.
- **Props:** `{ onEditClick: (...) => void }`
- **Variants/State:** filters via `useFilters`.
- **Uses:** ui-kit Card/Badge/Button, `TableWithPagination`, `FilterBar`, `GrowthMetrics`.

### ToolsCatalogLoader (sandbox_components re-export)
- **ToolsCatalogLoader** `apps/app-shell-app/platform/workspace-ui/src/sandbox_components/ToolsCatalogLoader.tsx` — barrel re-export of `../ToolsCatalogLoader` for the sandbox_components namespace _(mirror/variant copy)_

### CartItem
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/store/CartItem.tsx`
- **Kind:** react
- **Purpose:** Renders a single shopping-cart line item with quantity controls and remove action.
- **Props:** `{ product: Product; quantity: number }`
- **Variants/State:** —
- **Uses:** ui-kit Card/Button/Input, lucide Minus/Plus/Trash2, `store-data` cart helpers.

### ProductCard
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/store/ProductCard.tsx`
- **Kind:** react
- **Purpose:** Product tile card with add-to-cart action and rating/badge display for the sandbox store demo.
- **Props:** `{ product: Product }`
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button, lucide ShoppingCart/Star/Sparkles, `store-data`, `sandbox-toast`.

### StoreHeader
- **Path:** `apps/app-shell-app/platform/workspace-ui/src/store/StoreHeader.tsx`
- **Kind:** react
- **Purpose:** Store demo header with nav, cart badge, and a cart preview/checkout dropdown.
- **Props:** `none`
- **Variants/State:** cart dropdown open state.
- **Uses:** ui-kit Button/Badge/Card, lucide ShoppingCart/Sparkles/Trash2/X, `store-data` cart helpers.

#### apps/app-shell-app/shell_components

### AccessibilityGuide
- **Path:** `apps/app-shell-app/shell_components/AccessibilityGuide.tsx`
- **Kind:** react
- **Purpose:** Documentation/demo page listing accessibility features/guidelines with expandable sections.
- **Props:** `none`
- **Variants/State:** expanded-feature local state.
- **Uses:** ui-kit Button.

### AccountSwitcher
- **Path:** `apps/app-shell-app/shell_components/AccountSwitcher.tsx`
- **Kind:** react
- **Purpose:** Dropdown to switch between multiple accounts/workspaces (org switcher) with loading/check states.
- **Props:** `AccountSwitcherProps` — `{ accounts, activeAccountId, onSelect, loading?, ... }` (interfaces `AccountSwitcherAccount`, `AccountSwitcherProps` exported)
- **Variants/State:** open/loading state.
- **Uses:** `cn`, lucide Building2/Check/ChevronsUpDown/Loader2, ui-kit dropdown primitives.

### AppRouteStatusNotice
- **Path:** `apps/app-shell-app/shell_components/AppRouteStatusNotice.tsx`
- **Kind:** react
- **Purpose:** Barrel re-export of the shared `AppRouteStatusNotice` from `@wa-aas/app-shell/offline`.
- **Props:** `none` (re-export)
- **Variants/State:** —
- **Uses:** `@wa-aas/app-shell/offline/AppRouteStatusNotice`.

### AvatarLibrary / Avatar
- **Path:** `apps/app-shell-app/shell_components/AvatarLibrary.tsx`
- **Kind:** react
- **Purpose:** Demo/library page showcasing avatar variants (role, size, status badge) via an internal `Avatar` component and an exported `AvatarLibrary` gallery.
- **Props:** internal `Avatar({ role?, size?, status?, showBadge?, className? })`; `AvatarLibrary()` takes none.
- **Variants/State:** role/size/status/badge variants; local UI state for demo controls.
- **Uses:** lucide icon set (User, Shield, Star, Crown, etc.).
