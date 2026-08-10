<!-- bucket 0027 -->

#### apps/chat-app/chat_pages

### CommunicationMatrixEditorPage
- **Path:** `apps/chat-app/chat_pages/CommunicationMatrixEditorPage.tsx`
- **Kind:** react
- **Purpose:** Full-page editor for internal/client/stakeholder "communication rules" — browse categories, create/edit rules with a form dialog, filter/search, view rule detail cards.
- **Props:** `none`
- **Variants/State:** local mock category/rule data; search query, category filter, create/edit dialog open state.
- **Uses:** ui-kit Card/Badge/Input/Textarea/Tabs/Select/Dialog/DropdownMenu primitives, lucide icons.

### ConversationLogPage
- **Path:** `apps/chat-app/chat_pages/ConversationLogPage.tsx`
- **Kind:** react
- **Purpose:** Timeline/log view of conversation activity entries (created/replied/closed/etc.) with severity badges, filtering, and search.
- **Props:** `none`
- **Variants/State:** severity/status color config maps; local search/filter state; theme via `useTheme`.
- **Uses:** `LegacyWorkspaceLayout`, ui-kit Card/Badge/Button/Input/Select/ScrollArea/Skeleton, `UserAvatar`, `listConversationLogEntries` data lib.

### ConversationMatrixPage
- **Path:** `apps/chat-app/chat_pages/ConversationMatrixPage.tsx`
- **Kind:** react
- **Purpose:** Grid/matrix dashboard of conversations across channels with search, channel/status filters, and deal/CRM metadata per conversation (sentiment, deal value, stage).
- **Props:** `none`
- **Variants/State:** local mock `ConversationData[]`; search/channel/status filter state.
- **Uses:** ui-kit Card/Badge/Button/Input/Tabs/ScrollArea, lucide icons.

### ConversationsPage (ConversationAnalyticsPage)
- **Path:** `apps/chat-app/chat_pages/ConversationsPage.tsx`
- **Kind:** react
- **Purpose:** Thin wrapper rendering the shared `Conversations` workspace-ui block inside `LegacyWorkspaceLayout`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/workspace-ui/LegacyWorkspaceLayout`, `@wa-aas/workspace-ui/Conversations`.

### EmailManagerPage
- **Path:** `apps/chat-app/chat_pages/EmailManagerPage.tsx`
- **Kind:** react
- **Purpose:** Email campaign management page — list/create/edit campaigns, view analytics (opens/clicks), status badges, dialogs and dropdown actions.
- **Props:** `none`
- **Variants/State:** campaign status (draft/scheduled/sent/paused); search/filter state; create/edit dialog state.
- **Uses:** ui-kit Card/Button/Input/Textarea/Badge/Tabs/Dialog/DropdownMenu, react-router `useNavigate`, lucide icons.

### InboxActionsPanel
- **Path:** `apps/chat-app/chat_pages/InboxActionsPanel.tsx`
- **Kind:** react
- **Purpose:** Right-side contextual panel for the inbox showing thread/contact/channel/integration details and quick actions (research, schedule meeting, call).
- **Props:** `{ activeThread: ChatThread|null; activeTeamMember: InboxTeamMember|null; activeChannel: InboxChannel|null; activeIntegration: InboxIntegration|null; isConnected: boolean; onOpenResearch: () => void; onOpenMeeting: () => void; onOpenPhone: () => void }`
- **Variants/State:** builds dynamic `sections`/`actions` arrays based on which entity is active.
- **Uses:** `ContextPanel` from workspace-ui/chat, ui-kit `Badge`, lucide icons.

### InboxDesktopShell
- **Path:** `apps/chat-app/chat_pages/InboxDesktopShell.tsx`
- **Kind:** react
- **Purpose:** Desktop layout for the inbox — composes ChatShell rail/header/timeline/composer/context-panel regions with thread list, message composer, and actions panel.
- **Props:** large prop set covering threads, activeThread, messages, preferences, search/filter, composer handlers, connection state, and dialog openers (see file).
- **Variants/State:** —
- **Uses:** `ChatShell`, `ConversationRail`, `MessageComposer`, `MessageTimeline`, `ThreadHeader` (workspace-ui/chat), `InboxActionsPanel`, ui-kit `Badge`.

### InboxMeetingDialog
- **Path:** `apps/chat-app/chat_pages/InboxMeetingDialog.tsx`
- **Kind:** react
- **Purpose:** Modal dialog for scheduling a meeting (title, date/time, duration, type, location, notes, attendees) from the inbox.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void; suggestedAttendees?: string[] }`
- **Variants/State:** meetingType `video|phone|in-person`; local form state for all fields.
- **Uses:** ui-kit Button/Calendar/Dialog/Input/Label/ScrollArea/Select/Textarea, `toast` from sandbox-toast.

### InboxMobileShell
- **Path:** `apps/chat-app/chat_pages/InboxMobileShell.tsx`
- **Kind:** react
- **Purpose:** Mobile layout variant of the inbox using a Sheet-based rail/actions drawer instead of the desktop multi-pane shell.
- **Props:** similar prop set to `InboxDesktopShell` (threads, activeThread, messages, composer handlers, dialog openers).
- **Variants/State:** —
- **Uses:** `ConversationRail`, `MessageComposer`, `MessageTimeline`, `ThreadHeader` (workspace-ui/chat), `InboxActionsPanel`, ui-kit Badge/Button/Sheet/Tabs/Input.

### InboxPage
- **Path:** `apps/chat-app/chat_pages/InboxPage.tsx`
- **Kind:** page-level
- **Purpose:** Top-level inbox route; picks mobile vs desktop shell via `useIsMobile`, wires `useInboxController` state, and hosts research/meeting/phone dialogs.
- **Props:** `none`
- **Variants/State:** research/meeting/phone dialog open flags; delegates most state to `useInboxController`.
- **Uses:** `InboxDesktopShell`, `InboxMobileShell`, `InboxMeetingDialog`, `InboxResearchDialog`, `MobileNav`, `PhoneDialer` (workspace-ui), `useInboxController` hook.

### InboxResearchDialog
- **Path:** `apps/chat-app/chat_pages/InboxResearchDialog.tsx`
- **Kind:** react
- **Purpose:** Modal for searching internal knowledge/quick links (Knowledge Base, AI Studio, CRM, Analytics) and mock search results from the inbox.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void }`
- **Variants/State:** local search input state; static `quickLinks`/`searchResults` arrays.
- **Uses:** ui-kit Button/Dialog/Input/ScrollArea, react-router `useNavigate`, lucide icons.

### SMSManagerPage
- **Path:** `apps/chat-app/chat_pages/SMSManagerPage.tsx`
- **Kind:** react
- **Purpose:** SMS campaign manager — send/bulk-send SMS, view campaign list with charts/analytics (line/bar), status/priority management, dialogs.
- **Props:** `none`
- **Variants/State:** campaign filters/search; dialog open state.
- **Uses:** ui-kit Card/Button/Input/Textarea/Badge/Tabs/Dialog/DropdownMenu/Select/Skeleton/Progress, Recharts-based `LineChart`/`BarChart` from shell_components/chart, `sendSMS`/`sendBulkSMS`, `toast`.

### inbox.mock-data
- **Path:** `apps/chat-app/chat_pages/inbox.mock-data.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Non-component module providing inbox seed/mock data helpers and thread-id builder functions (`channelThreadId`, `directThreadId`, `integrationThreadId`).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** lucide icons for seed data, chat.types, `currentUser` lib.

#### apps/chat-app/src/app (root, routing, contexts)

### App (chat_components/App re-export)
- **Path:** `apps/chat-app/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Re-exports the default `App` component from `chat_components/App` as the app entry.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../../chat_components/App`.

### ChatClientRoot (re-export)
- **Path:** `apps/chat-app/src/app/ChatClientRoot.tsx`
- **Kind:** react
- **Purpose:** Re-exports `ChatClientRoot` from `chat_components/ChatClientRoot`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../../chat_components/ChatClientRoot`.

### ChatPage ([[...path]]/page.next.tsx)
- **Path:** `apps/chat-app/src/app/[[...path]]/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js catch-all route; client-side dynamically imports `ChatClientRoot` with `ssr: false` and a `Loading` fallback.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `next/dynamic`, `@/app/loading`, `@/app/ChatClientRoot`.

### ChatListPanelLoadingState (re-export)
- **Path:** `apps/chat-app/src/app/chat_components/ChatListPanelLoadingState.tsx`
- **Kind:** react
- **Purpose:** Re-exports `ChatListPanelLoadingState` from the sibling `chat_components` tree.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../../../chat_components/ChatListPanelLoadingState`.

### FilteringIndicator (re-export)
- **Path:** `apps/chat-app/src/app/chat_components/FilteringIndicator.tsx`
- **Kind:** react
- **Purpose:** Re-exports `FilteringIndicator`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../../../chat_components/FilteringIndicator`.

### VirtualizedFilterList (re-export)
- **Path:** `apps/chat-app/src/app/chat_components/VirtualizedFilterList.tsx`
- **Kind:** react
- **Purpose:** Re-exports `VirtualizedFilterList`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../../../chat_components/VirtualizedFilterList`.

### VoiceInteractionApp (re-export)
- **Path:** `apps/chat-app/src/app/chat_components/VoiceInteractionApp.tsx`
- **Kind:** react
- **Purpose:** Re-exports default `VoiceInteractionApp`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../../../chat_components/VoiceInteractionApp`.

### AblyChatContext
- **Path:** `apps/chat-app/src/app/contexts/AblyChatContext.tsx`
- **Kind:** context/provider
- **Purpose:** React context/provider managing the Ably realtime client for chat: publishing messages, delivery status tracking, error reporting.
- **Props:** provider props not fully shown; exposes `PublishMessageOptions`/`PublishedAblyMessage` types and context value with publish helpers.
- **Variants/State:** wraps `useManagedRealtimeClient`; tracks delivery/provider status per message.
- **Uses:** `@wa-aas/realtime/react`, chat-runtime realtime helpers, `reportChatAppError`.

### SettingsContext
- **Path:** `apps/chat-app/src/app/contexts/SettingsContext.tsx`
- **Kind:** context/provider
- **Purpose:** Large settings provider covering theme, shader/offline preferences, accent color, chat bubble style, notification/session/sync settings; persists via `updateUserPreferences` and localStorage-backed helpers.
- **Props:** provider component + hook (not fully enumerated, large file).
- **Variants/State:** theme, shaders-disabled, offline-mode, numerous `UserPreferencesSettings` fields (bubble style, density, retention, timeout, sync frequency, etc.).
- **Uses:** `@wa-aas/app-shell/theme/sharedTheme`, `@wa-aas/app-shell/preferences/shader-preference`, `@wa-aas/app-shell/offline/preference`, `@/features/settings/api`, `useUserPreferencesQuery`.

### current-user (re-export)
- **Path:** `apps/chat-app/src/app/current-user.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Re-exports everything from `chat_components/current-user` (current-user context/types).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../../chat_components/current-user`.

### AppError (error.next.tsx)
- **Path:** `apps/chat-app/src/app/error.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route-level error boundary UI showing an error message and a retry button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** plain inline styles, no design-system imports.

### GlobalError
- **Path:** `apps/chat-app/src/app/global-error.tsx`
- **Kind:** page-level
- **Purpose:** Next.js root-level global error boundary rendering a full `<html>/<body>` fallback with retry button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** plain inline styles.

### useChatDirectoryData
- **Path:** `apps/chat-app/src/app/hooks/useChatDirectoryData.tsx`
- **Kind:** hook
- **Purpose:** Hook building channel icons, and deriving directory-related data (channels, team members, targets) for the chat app from projects/chat-runtime APIs and permission filters.
- **Props:** `none` (hook, not component)
- **Variants/State:** icon resolution by channel type keyword.
- **Uses:** `chatAppConversations`, `chatApp`, `chatRooms`, `chatPermissions`, `managerCoaching` logic modules, lucide icons.

### RootLayout (layout.next.tsx)
- **Path:** `apps/chat-app/src/app/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root layout injecting theme-bootstrap script (sets dark/light class + data-theme before paint), page metadata/viewport, and global CSS imports.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** theme preference resolution (light/dark/system) via inline bootstrap script.
- **Uses:** `next/script`, `@wa-aas/app-shell/style/chat/index.css`, local `style/app.css`.

### Loading
- **Path:** `apps/chat-app/src/app/loading.tsx`
- **Kind:** react
- **Purpose:** Route-level loading fallback for the chat workspace using the shared subapp loading skeleton.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/app-shell/components/workspace-subapp-loading` `WorkspaceSubAppLoading`.

### chatAppPanels (logic module)
- **Path:** `apps/chat-app/src/app/logic/chatAppPanels.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Non-component logic module defining panel route types (`ChatUtilityPanelRoute`, `ChatContextPanelRoute`) and helper functions for the chat right/utility panels.
- **Props:** `none`
- **Variants/State:** panel route unions (offers/contacts/companies/properties/units/locations/research/meeting/phone/assistant/project/inbox/channel/contact/entity/coaching).
- **Uses:** chat-data/api types, `customFields` utils, `chatApp` constants.

### managerCoaching (logic module)
- **Path:** `apps/chat-app/src/app/logic/managerCoaching.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Defines the fixed set of "manager coaching" department chat channels (sales/projects/creative/finance/tech) with icons, and lookup helpers `isManagerCoachingChannelId`/`getManagerCoachingChannel`.
- **Props:** `none`
- **Variants/State:** static `MANAGER_COACHING_CHANNELS` array with per-channel icon/coachingDomain.
- **Uses:** lucide icons, `Channel` type from `@/app/models/shared`.

### not-found (re-export)
- **Path:** `apps/chat-app/src/app/not-found.next.tsx`
- **Kind:** page-level
- **Purpose:** Re-exports default `not-found` page from `chat_components/not-found`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `../../chat_components/not-found`.

### chat-toast
- **Path:** `apps/chat-app/src/app/notifications/chat-toast.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Custom lightweight toast system (non-component API) — event-driven toast show/dismiss with typed levels (success/info/warning/error/loading) and durations; likely also renders a toast host element elsewhere in the file.
- **Props:** `none` (module of functions/constants)
- **Variants/State:** toast level enum, duration presets.
- **Uses:** lucide `X` icon, custom DOM CustomEvent (`chat:toast`).

### research-description (utils)
- **Path:** `apps/chat-app/src/app/utils/research-description.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Parses a markdown-like research-notes format into structured blocks (ordered/bullet lists, paragraphs, detail groups) for rendering.
- **Props:** `none`
- **Variants/State:** discriminated union of block kinds.
- **Uses:** —

### useChatMessagePublish.test
- **Path:** `apps/chat-app/src/features/chat-runtime/hooks/useChatMessagePublish.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test file for the `useChatMessagePublish` hook, exercising message publish state transitions with mocked Ably chat targets.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `bun:test`, `@tanstack/react-query`, `react-dom/server`, `useChatMessagePublish`, `useAblyChannel.types`/`.messages`.

#### apps/chat-app/src/features/crm

### CompaniesPanel
- **Path:** `apps/chat-app/src/features/crm/companies/Panel.tsx`
- **Kind:** react
- **Purpose:** CRM companies panel embedded in Chat — lists companies with search/filter, a stat card of total companies, and a drawer for company details; supports selecting a company to start a chat thread or view related contacts.
- **Props:** `{ canSelectCompany?: (id: string) => boolean; onSelectCompany?: (id: string) => void; onOpenRelatedContacts?: (id: string) => void }`
- **Variants/State:** delegates data/loading/error state to `useCompaniesPanelData`.
- **Uses:** `CrmEntityPanelShell`, `CrmDataFreshness`, `CompanyCard`, `CompanyDrawerContent`, `filterCompanies`.

### CompanyCard
- **Path:** `apps/chat-app/src/features/crm/companies/components/CompanyCard.tsx`
- **Kind:** react
- **Purpose:** Card summarizing one CRM company (name, industry, status badge, employees/revenue/location) with actions to open details, start a chat thread, or view related contacts.
- **Props:** `{ company: ChatCompanyViewModel; onOpen: () => void; onSelectChat?: () => void; onOpenRelatedContacts?: () => void }`
- **Variants/State:** status badge styling via `getCompanyStatusClassName`.
- **Uses:** ui-kit `crmPanelStyles` class helpers, lucide icons (`Building`, `DollarSign`, `MapPin`, `MessageSquare`, `Users`).

### CompanyDrawerContent
- **Path:** `apps/chat-app/src/features/crm/companies/components/CompanyDrawerContent.tsx`
- **Kind:** react
- **Purpose:** Drawer body rendering full company detail (industry, employees, revenue, location, custom fields) when a company card is opened.
- **Props:** `{ company: ChatCompanyViewModel }`
- **Variants/State:** —
- **Uses:** `EntityDrawerSection`/`EntityDrawerDetailCard`/`EntityDrawerCustomFields`/`EntityDrawerSectionTitle` from `@/features/crm/shared/components/EntityDrawer`, `getCompanyStatusClassName`.

### ContactsPanel
- **Path:** `apps/chat-app/src/features/crm/contacts/Panel.tsx`
- **Kind:** react
- **Purpose:** CRM contacts panel embedded in Chat — lists/filters contacts, opens a drawer with contact detail, optionally scoped to a company via `initialCompanyId`.
- **Props:** `{ canSelectContact?: (id: string) => boolean; onSelectContact?: (id: string) => void; initialCompanyId?: string|null }`
- **Variants/State:** delegates to `useContactsPanelData`.
- **Uses:** `CrmEntityPanelShell`, `CrmDataFreshness`, `ContactCard`, `ContactDrawerContent`, `filterContacts`.
