<!-- bucket 0026 -->

#### apps/chat-app/chat_components

### OutreachWorkspacePanel.test.tsx
- **Path:** `apps/chat-app/chat_components/OutreachWorkspacePanel.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Test file for OutreachWorkspacePanel.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** OutreachWorkspacePanel

### OutreachWorkspacePanel
- **Path:** `apps/chat-app/chat_components/OutreachWorkspacePanel.tsx`
- **Kind:** react
- **Purpose:** Renders a compliance-focused outreach workspace showing suppression rules, a sample approval queue, identity/channel setup, and cold-email readiness status for multi-channel outreach.
- **Props:** `{ activeModal?: OutreachModalId | null }`
- **Variants/State:** Uses sample suppression rules and a sample queue seeded from outreachIdentityOrchestration helpers; multiple internal panel/modal ids (OUTREACH_UI_PANELS, OUTREACH_UI_MODALS).
- **Uses:** lucide-react icons; outreachIdentityOrchestration logic module

### PhoneDialerPanel
- **Path:** `apps/chat-app/chat_components/PhoneDialerPanel.tsx`
- **Kind:** react
- **Purpose:** Large dialer/calling panel (1835 lines) implementing phone dialing, call controls, and related telephony UI within chat.
- **Props:** `<not enumerated — very large file>`
- **Variants/State:** Extensive local state for call lifecycle.
- **Uses:** —

### ProjectInboxChatDock
- **Path:** `apps/chat-app/chat_components/ProjectInboxChatDock.tsx`
- **Kind:** react
- **Purpose:** Docked assistant chat panel shown within a project inbox; shows recent messages, quick-action prompt chips, and a message composer with persisted draft and keyboard-submit handling.
- **Props:** `{ draftKey: string; projectName?: string | null; messages: Message[]; onSendMessage: (content: string) => void; isSendDisabled?: boolean; disabledReason?: string | null; quickActions?: ProjectChatQuickAction[]; composerQuickActionLabel?: string | null; onComposerQuickAction?: (() => void) | null }`
- **Variants/State:** Empty-state message when no recent messages; disabled/redial composer state.
- **Uses:** lucide-react (Send, Sparkles); crmPanelStyles; usePersistedDraft hook

### ProjectInboxQueue.test.tsx
- **Path:** `apps/chat-app/chat_components/ProjectInboxQueue.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Test file for ProjectInboxQueue.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ProjectInboxQueue

### ProjectInboxQueue
- **Path:** `apps/chat-app/chat_components/ProjectInboxQueue.tsx`
- **Kind:** react
- **Purpose:** Renders a queue/list view of project inbox items for selection and triage.
- **Props:** `<see ProjectInboxQueueProps interface, line 11>`
- **Variants/State:** —
- **Uses:** —

### ProjectPanel
- **Path:** `apps/chat-app/chat_components/ProjectPanel.tsx`
- **Kind:** react
- **Purpose:** Large (652-line) panel showing project details/tasks/context within the chat workspace.
- **Props:** `<see ProjectPanelProps interface, line 32>`
- **Variants/State:** —
- **Uses:** —

### PropertiesPanel
- **Path:** `apps/chat-app/chat_components/PropertiesPanel.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of `PropertiesPanel` from `@/features/crm/properties/Panel`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** @/features/crm/properties/Panel

### QuickRepliesPanel
- **Path:** `apps/chat-app/chat_components/QuickRepliesPanel.tsx`
- **Kind:** react
- **Purpose:** Displays a selectable list of canned/quick-reply message templates, filterable by context, for fast message composition.
- **Props:** `{ onClose: fn; onSelect: fn; accentColor: ...; context?: string }` (from QuickRepliesPanelProps, defaults `context = 'general'`)
- **Variants/State:** —
- **Uses:** —

### ResearchPanel
- **Path:** `apps/chat-app/chat_components/ResearchPanel.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of `ResearchPanel` from `@/features/crm/research/Panel`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** @/features/crm/research/Panel

### RevenueInboxCallout
- **Path:** `apps/chat-app/chat_components/RevenueInboxCallout.tsx`
- **Kind:** react
- **Purpose:** Small callout banner surfacing revenue-related inbox information/prompt to the user.
- **Props:** `<see RevenueInboxCalloutProps interface, line 4>`
- **Variants/State:** —
- **Uses:** —

### ScheduleMeetingPanel
- **Path:** `apps/chat-app/chat_components/ScheduleMeetingPanel.tsx`
- **Kind:** react
- **Purpose:** Panel for scheduling meetings, building a calendar-event draft (title/time/attendees etc.) from chat context.
- **Props:** `<see ScheduleMeetingPanelProps interface, line 32; internal CreateCalendarEventDraft type, line 58>`
- **Variants/State:** —
- **Uses:** —

### SettingsPanel
- **Path:** `apps/chat-app/chat_components/SettingsPanel.tsx`
- **Kind:** react
- **Purpose:** Chat application settings panel (no external props — reads/writes settings state internally).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### Sidebar.test.tsx
- **Path:** `apps/chat-app/chat_components/Sidebar.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Test file for Sidebar.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Sidebar

### Sidebar
- **Path:** `apps/chat-app/chat_components/Sidebar.tsx`
- **Kind:** react
- **Purpose:** Main chat app navigation sidebar (channel/conversation list and navigation controls).
- **Props:** `<see SidebarProps interface, line 32>`
- **Variants/State:** —
- **Uses:** —

### Skeletons
- **Path:** `apps/chat-app/chat_components/Skeletons.tsx`
- **Kind:** react
- **Purpose:** Collection of loading-skeleton placeholder components for chat UI: sidebar item, sidebar, message bubble, chat area, contact panel, and inbox conversation.
- **Props:** `MessageSkeleton: { isRight?: boolean }`; others take `none`
- **Variants/State:** `SidebarItemSkeleton`, `SidebarSkeleton`, `MessageSkeleton`, `ChatAreaSkeleton`, `ContactPanelSkeleton`, `InboxConversationSkeleton`
- **Uses:** —

### SlideOutPanel
- **Path:** `apps/chat-app/chat_components/SlideOutPanel.tsx`
- **Kind:** react
- **Purpose:** Generic slide-out drawer/panel wrapper with open/close state and a title, used to host other panel content.
- **Props:** `{ isOpen: boolean; onClose: fn; title: string; children: ReactNode; isFullWidth?: boolean }`
- **Variants/State:** Full-width variant toggle.
- **Uses:** —

### TechCliComposer
- **Path:** `apps/chat-app/chat_components/TechCliComposer.tsx`
- **Kind:** react
- **Purpose:** Dev-terminal composer for the chat "Tech" room; runs/streams bun scripts from an inventory (grouped/searchable buttons + console output).
- **Props:** `<see TechCliComposerProps interface, line 36; local types TechCliScript, ScriptInventoryResponse>`
- **Variants/State:** —
- **Uses:** —

### UnitsPanel
- **Path:** `apps/chat-app/chat_components/UnitsPanel.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of `UnitsPanel` from `@/features/crm/units/Panel`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** @/features/crm/units/Panel

### VideoImagePanel
- **Path:** `apps/chat-app/chat_components/VideoImagePanel.tsx`
- **Kind:** react
- **Purpose:** Panel for capturing/sending video or image attachments in a chat conversation.
- **Props:** `{ isOpen: boolean; onClose: fn; onSend: fn }`
- **Variants/State:** —
- **Uses:** —

### VirtualizedFilterList
- **Path:** `apps/chat-app/chat_components/VirtualizedFilterList.tsx`
- **Kind:** react
- **Purpose:** Generic virtualized, filterable list renderer for large datasets, exposing a render-prop API.
- **Props:** `VirtualizedFilterListProps<T>` (generic; includes `renderArgs: VirtualizedFilterListRenderArgs<T>`)
- **Variants/State:** —
- **Uses:** —

### VoiceInteractionApp
- **Path:** `apps/chat-app/chat_components/VoiceInteractionApp.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Barrel re-export of the default export from `./ai-voice-interaction/App`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ai-voice-interaction/App

### VoiceMessagePanel.test.tsx
- **Path:** `apps/chat-app/chat_components/VoiceMessagePanel.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Test file for VoiceMessagePanel.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** VoiceMessagePanel

### VoiceMessagePanel
- **Path:** `apps/chat-app/chat_components/VoiceMessagePanel.tsx`
- **Kind:** react
- **Purpose:** Panel for recording/sending voice messages within a chat conversation.
- **Props:** `<not enumerated>`
- **Variants/State:** —
- **Uses:** —

### WatchChannelList
- **Path:** `apps/chat-app/chat_components/WatchChannelList.tsx`
- **Kind:** react
- **Purpose:** Renders a list of channels for a "Watch"-style compact view, with selectable active channel.
- **Props:** `{ channels: ...; selectedChannel: ...; onSelectChannel: fn }`
- **Variants/State:** —
- **Uses:** —

### WatchChatView
- **Path:** `apps/chat-app/chat_components/WatchChatView.tsx`
- **Kind:** react
- **Purpose:** Compact chat conversation view tailored for a "Watch"-style (small-screen) surface.
- **Props:** `<see WatchChatViewProps interface, line 9>`
- **Variants/State:** —
- **Uses:** —

### WebrtcCallPanel
- **Path:** `apps/chat-app/chat_components/WebrtcCallPanel.tsx`
- **Kind:** react
- **Purpose:** Panel managing a WebRTC voice/video call session UI within chat.
- **Props:** `<not enumerated>`
- **Variants/State:** —
- **Uses:** —

#### apps/chat-app/chat_components/ai-voice-interaction

### App (ai-voice-interaction)
- **Path:** `apps/chat-app/chat_components/ai-voice-interaction/App.tsx`
- **Kind:** react
- **Purpose:** Default export component orchestrating the AI voice interaction experience (mic input, visualizer, controls, and reply generation).
- **Props:** `{ onClose?: fn; buildFallbackReply?: fn; live?: ... } = {}` (VoiceInteractionAppProps)
- **Variants/State:** —
- **Uses:** BackgroundLines, TopBar, Visualizer, VoiceControls (sibling components)

### NextApp
- **Path:** `apps/chat-app/chat_components/ai-voice-interaction/NextApp.tsx`
- **Kind:** react
- **Purpose:** Thin Next.js wrapper/default export around the voice interaction App.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** App

### BackgroundLines
- **Path:** `apps/chat-app/chat_components/ai-voice-interaction/components/BackgroundLines.tsx`
- **Kind:** react
- **Purpose:** Decorative animated background line graphics for the voice interaction screen.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### TopBar
- **Path:** `apps/chat-app/chat_components/ai-voice-interaction/components/TopBar.tsx`
- **Kind:** react
- **Purpose:** Top bar chrome for the voice interaction screen.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### Visualizer
- **Path:** `apps/chat-app/chat_components/ai-voice-interaction/components/Visualizer.tsx`
- **Kind:** react
- **Purpose:** Renders an animated audio-reactive visualizer reflecting the current voice-interaction state.
- **Props:** `{ state: ... }` (VisualizerProps)
- **Variants/State:** Visual state driven by `state` prop (e.g. listening/idle/speaking).
- **Uses:** —

### VoiceControls
- **Path:** `apps/chat-app/chat_components/ai-voice-interaction/components/VoiceControls.tsx`
- **Kind:** react
- **Purpose:** Mic/listening toggle controls for the voice interaction screen.
- **Props:** `{ isListening: boolean; onToggleListening: fn }`
- **Variants/State:** Listening on/off.
- **Uses:** —

### Screen3 (imports)
- **Path:** `apps/chat-app/chat_components/ai-voice-interaction/imports/Screen3.tsx`
- **Kind:** react
- **Purpose:** Design-import file (likely generated from Figma) defining low-level SVG/icon sub-components (Frame, Group, Microphone, Keyboard, etc.) assembled into a screen mockup.
- **Props:** `none` (internal helper functions, not a single exported component)
- **Variants/State:** —
- **Uses:** —

#### apps/chat-app/chat_components (top-level utility files)

### current-user
- **Path:** `apps/chat-app/chat_components/current-user.tsx`
- **Kind:** context/provider
- **Purpose:** Provides a React context (`ChatCurrentUserProvider`) and hook (`useChatCurrentUser`) exposing the current chat user's data to descendant components.
- **Props:** `ChatCurrentUserProviderProps` (line 40); context value type `ChatCurrentUserContextValue` (line 26)
- **Variants/State:** —
- **Uses:** —

### layout
- **Path:** `apps/chat-app/chat_components/layout.tsx`
- **Kind:** layout
- **Purpose:** Next.js root layout for the chat app; exports `metadata`/`viewport` and the `RootLayout` component wrapping page content.
- **Props:** `<RootLayout — standard Next layout children prop>`
- **Variants/State:** —
- **Uses:** —

### loading
- **Path:** `apps/chat-app/chat_components/loading.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route loading-state component shown while the chat route segment loads.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### not-found
- **Path:** `apps/chat-app/chat_components/not-found.tsx`
- **Kind:** page-level
- **Purpose:** Next.js 404 page for the chat app route segment.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### page
- **Path:** `apps/chat-app/chat_components/page.tsx`
- **Kind:** page-level
- **Purpose:** Default `ChatPage` route component rendering the main chat application entry screen.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

#### apps/chat-app/chat_pages

### CommentLogPage
- **Path:** `apps/chat-app/chat_pages/CommentLogPage.tsx`
- **Kind:** page-level
- **Purpose:** Page component (588 lines) displaying and managing a log of comments (`CommentLog` records), likely for outreach/moderation tracking.
- **Props:** `none` (default export `CommentLogPage`)
- **Variants/State:** Internal `CommentLog` interface for local data shape.
- **Uses:** —
