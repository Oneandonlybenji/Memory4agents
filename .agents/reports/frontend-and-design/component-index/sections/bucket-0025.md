<!-- bucket 0025 -->

#### apps/chat-app/chat_components

### ActionDropdown
- **Path:** `apps/chat-app/chat_components/ActionDropdown.tsx`
- **Kind:** react
- **Purpose:** Generic conversation-action dropdown menu (archive/important/pin/mark-read/delete) rendered off a caller-supplied trigger element.
- **Props:** `{ onArchive?, archiveLabel?, archiveDisabledReason?, onImportant?, importantLabel?, importantDisabledReason?, onPin?, pinLabel?, pinDisabledReason?, onMarkRead?, markReadLabel?, markReadDisabledReason?, onDelete?, deleteLabel?, deleteDisabledReason?, trigger: ReactNode, disabled?, disabledReason? }`
- **Variants/State:** open/closed dropdown state; each action independently optional/disabled.
- **Uses:** lucide-react icons; clones the trigger element to wire click/aria handlers.

### AgentHomeView.test
- **Path:** `apps/chat-app/chat_components/AgentHomeView.test.tsx`
- **Kind:** util-with-jsx (test)
- **Purpose:** Source-string assertions that AgentHomeView documents specific ChatTooltip contents (sidebar, assistant, auto-pilot, routing, quick replies, attach, emoji, send tooltips).
- **Props:** none
- **Variants/State:** —
- **Uses:** bun:test, reads AgentHomeView.tsx as raw text.

### AgentHomeView
- **Path:** `apps/chat-app/chat_components/AgentHomeView.tsx`
- **Kind:** react
- **Purpose:** Full "AI assistant" home screen — message thread with grouped bubbles, onboarding banners for calendar/email/phone integrations, quick-prompt chips, and a composer with quick replies/attachments/emoji.
- **Props:** `{ assistantOnboardingState?, draftKey, onSendMessage, isSendDisabled?, messages, onOpenCalendarOnboarding?, onOpenEmailOnboarding?, onOpenPhoneOnboarding?, onToggleSidebar?, onToggleRightPanel?, onArchive?, archiveLabel?, onImportant?, importantLabel?, onDelete?, deleteLabel?, deleteDisabledReason?, conversationActionDisabledReason?, composerQuickActionLabel?, onComposerQuickAction? }`
- **Variants/State:** onboarding step count constant; grouped message state; quick prompt chips.
- **Uses:** ActionDropdown, ChatTooltip, EmojiPicker, FileAttachmentModal, QuickRepliesPanel, MessageBubble, useChatAppData, useMessageComposer, assistantOnboarding logic, agentHomeComposerConfig.

### App
- **Path:** `apps/chat-app/chat_components/App.tsx`
- **Kind:** react (app root / providers)
- **Purpose:** Top-level chat app shell: wires Ably provider, current-user auth loading/error screens, global error reporting, theme sync, and mounts ChatApp inside MotionConfig (respects reduced-motion).
- **Props:** none (default export `App`)
- **Variants/State:** loading screen, unauthorized vs generic error screen with retry.
- **Uses:** AblyChatProvider, ChatCurrentUserProvider, ChatApp, ChatAppLoadingPanel, WorkspaceShellLoadingLayout, ShellRouteStateProvider, ChatToaster, sharedTheme utils.

### AssistantPanel
- **Path:** `apps/chat-app/chat_components/AssistantPanel.tsx`
- **Kind:** react
- **Purpose:** Right-hand assistant utility panel with AI provider suggestion nudges (Claude/Gemini), an epsilon-greedy "bandit" selection to pick which nudge to show, onboarding missing-field prompts, and guidance-tip dismissal.
- **Props:** (large; includes `assistantOnboardingState?`, message data, onboarding callbacks — component body not fully enumerated beyond imports)
- **Variants/State:** AI provider bandit stats persisted to localStorage (`chat-app.assistant-ai-provider-bandit.v1`); dismissible guidance tip.
- **Uses:** assistantOnboarding logic, dismissedTips, crmPanelStyles.

### CallStatusTray
- **Path:** `apps/chat-app/chat_components/CallStatusTray.tsx`
- **Kind:** react
- **Purpose:** Fixed bottom call-status widget showing on-call/idle state, timer, and up to two actions (e.g. hang up, return to chat).
- **Props:** `{ isOnCall: boolean; statusPill: string; statusTone: CallTrayTone; statusTitle: string; statusDetail: string; timerText?: string|null; offCallSummary?: string|null; primaryAction?: CallStatusTrayAction; secondaryAction?: CallStatusTrayAction }`
- **Variants/State:** tone (`success|muted|warning|danger`); action tone (`primary|secondary`) with icon set (`phone|repeat|return`).
- **Uses:** lucide-react, focusStyles, crmPanelStyles (`crmStatusBadgeCls`).

### CallTranscriptModal
- **Path:** `apps/chat-app/chat_components/CallTranscriptModal.tsx`
- **Kind:** react
- **Purpose:** Modal that fetches/normalizes and displays a call transcript (recursively flattens varied payload shapes into text lines) with loading/empty/error states.
- **Props:** `{ transcriptUrl: string; callLabel: string; onClose: () => void }`
- **Variants/State:** `TranscriptLoadState = 'idle'|'loading'|'loaded'|'empty'|'error'`.
- **Uses:** useAccessibleOverlay, lucide-react X icon.

### ChannelInfoPanel
- **Path:** `apps/chat-app/chat_components/ChannelInfoPanel.tsx`
- **Kind:** react
- **Purpose:** Info side panel for a group/team channel — avatar initials, description, member count, and mute/pin/view-members controls.
- **Props:** `{ channelInfo: ChannelInfo | null; onOpenMembers?: () => void }` where `ChannelInfo = { id; name; description; sourceLabel?; memberCountLabel? }`
- **Variants/State:** local `isMuted`, `isPinned` toggle state; empty-selection placeholder view.
- **Uses:** lucide-react (Bell, BellOff, Pin, Users2).

### ChatApp
- **Path:** `apps/chat-app/chat_components/ChatApp.tsx`
- **Kind:** react (top-level orchestrator, 5602 lines)
- **Purpose:** The chat app's massive root workspace component — composes header, sidebar/inbox, chat area, right-hand panels (contact/entity/coaching/channel info), voice call/transcript, notifications, and all cross-cutting state/data wiring for the whole surface.
- **Props:** none (default export component; internal state-heavy)
- **Variants/State:** extensive — active view, selected conversation, panel visibility, notification/search/filter state, call state, etc.
- **Uses:** virtually every other component in this directory (ChatHeader, ChatArea, InboxView, InboxPanel, ContactInfoPanel, EntityInfoPanel, CoachingPanel, ChannelInfoPanel, CallStatusTray, OpenCrmDetailsDialog, etc.) plus many app hooks/logic modules.

### ChatAppErrorBoundary
- **Path:** `apps/chat-app/chat_components/ChatAppErrorBoundary.tsx`
- **Kind:** react (class component / error boundary)
- **Purpose:** Catches render errors anywhere below it, reports them via `reportChatAppError`, and shows a full-screen "Something went wrong" fallback with a reload button.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** `{ hasError, error }` internal state.
- **Uses:** lucide-react AlertTriangle, errorReporting util.

### ChatAppLoadingPanel / ChatAppLoadingState
- **Path:** `apps/chat-app/chat_components/ChatAppLoadingState.tsx`
- **Kind:** react
- **Purpose:** Builds workspace-standard loading/opening screens for the chat app (two configs: "loading" and "opening chat") using the shared workspace-route-loading system.
- **Props:** `{ message?: ReactNode; overlay?: boolean; onRetry?: () => void|Promise<void> }`
- **Variants/State:** `chatLoadingItems`/`chatOpeningItems` checklists; theme config with `loadingBarVariant: "creative"`.
- **Uses:** `@wa-aas/app-shell` route-loading-panels/types, workspace-loading-card.

### ChatArea.test
- **Path:** `apps/chat-app/chat_components/ChatArea.test.tsx`
- **Kind:** util-with-jsx (test)
- **Purpose:** Source-string assertions that ChatArea documents composer tooltips (quick replies, voice, attach, emoji) and send-restriction tooltip text.
- **Props:** none
- **Variants/State:** —
- **Uses:** bun:test, reads ChatArea.tsx as raw text.

### ChatArea
- **Path:** `apps/chat-app/chat_components/ChatArea.tsx`
- **Kind:** react (2663 lines)
- **Purpose:** The main conversation view — virtualized message list, composer (attachments, voice notes, emoji, quick replies, mentions, AI-assisted drafting, email polish), banners, channel-switch options, and conversation action controls.
- **Props:** `{ chatId?, draftKey, channelName, channelDescription, messages, onSendMessage, isSendDisabled?, onAttachmentUploaded?, onOpenVoiceAssistant?, onStartVoiceCall?, sendError?, hasMoreMessages?, isLoadingOlderMessages?, onLoadOlderMessages?, onRetryMessage?, showTypingIndicator?, typingUsers?, onArchive?, archiveLabel?, onImportant?, importantLabel?, onPin?, pinLabel?, onMarkRead?, markReadLabel?, onDelete?, deleteDisabledReason?, conversationActionDisabledReason?, onToggleSidebar?, onToggleRightPanel?, surfaceLabel?, isConversationActionPending?, mentionSuggestions?, emptyStateTitle?, emptyStateDescription?, emptyStateSuggestions?, composerNotice?, composerQuickActionLabel?, onComposerQuickAction?, channelExperience?, channelSwitchOptions?, onSelectChannelSwitchOption?, ... }`
- **Variants/State:** virtualized list via `@tanstack/react-virtual`; many composer sub-states (voice recording, emoji picker open, attachment modal, mention suggestions).
- **Uses:** MessageBubble, EmojiPicker, FileAttachmentModal, GuidanceTipBanner, QuickRepliesPanel, TechCliComposer, VoiceMessagePanel, ChatTooltip, ActionDropdown, ChatBannerStack, chat-runtime/api, agenticMessaging, emailComposer, useMessageComposer, useHotkey.

### ChatBannerStack
- **Path:** `apps/chat-app/chat_components/ChatBannerStack.tsx`
- **Kind:** react
- **Purpose:** Renders a stack of dismissible/actionable info/warning/error banners (workspace-level or composer-level variant) with tone-based styling and action buttons.
- **Props:** `{ banners: ChatBannerItem[]; variant?: 'workspace' | 'composer' }`
- **Variants/State:** tone (`error|warning|info`); variant styling (`workspace`/`composer`).
- **Uses:** chatBannerStrategy types.

### ChatClientRoot
- **Path:** `apps/chat-app/chat_components/ChatClientRoot.tsx`
- **Kind:** react (client bootstrap component)
- **Purpose:** Client-side entry that bootstraps the chat subapp (offline service worker, lifecycle/tracking config, lab vs production mode) and wraps `App` in the React Query provider.
- **Props:** none
- **Variants/State:** `bootstrappedRef` guards one-time bootstrap; lab runtime config toggles offline/analytics behavior.
- **Uses:** `@wa-aas/app-shell/bootstrap/subApp`, App, queryClient, runtime-env config.

### ChatHeader
- **Path:** `apps/chat-app/chat_components/ChatHeader.tsx`
- **Kind:** react
- **Purpose:** Top app bar for chat — current view name, unread counts, theme toggle, mobile sidebar/search triggers, date-range filter, and notifications bell/panel.
- **Props:** `{ currentViewName, isAssistantProjectView, visibleUnreadConversationCount, usesNotYetImplementedData, workspaceSnapshotLabel, currentQueuedLiveMessageBadgeLabel, theme, onThemeToggle, onOpenMobileSidebar, onOpenSearch, headerDateRange, onHeaderDateRangeChange, notificationButtonRef, notificationPanelRef, notificationsOpen, onToggleNotifications, unreadNotificationCount, isLoadingChatNotifications, chatNotificationsError, chatNotifications, onOpenNotification, onDismissNotification, ... }` (props file truncated but heavily documented via JSDoc)
- **Variants/State:** notifications panel open/closed; date-range filter selection.
- **Uses:** `@wa-aas/ui-kit/primitives` (Badge, LaunchpadBrand), lucide-react, useChatAppShellState HEADER_DATE_RANGES.

### ChatListPanelLoadingState
- **Path:** `apps/chat-app/chat_components/ChatListPanelLoadingState.tsx`
- **Kind:** react
- **Purpose:** Small inline "Loading {label}..." status indicator for chat list panels.
- **Props:** `{ label: string }`
- **Variants/State:** —
- **Uses:** `@wa-aas/static-server/loading-state` InlineLoadingState, crmPanelStyles.

### ChatTooltip / ChatTooltipProvider
- **Path:** `apps/chat-app/chat_components/ChatTooltip.tsx`
- **Kind:** react
- **Purpose:** Chat-scoped wrapper around the ui-kit Tooltip primitives with chat-specific styling defaults and an app-wide `ChatTooltipProvider`.
- **Props:** `{ children: ReactNode; content: ReactNode; ariaLabel?; align?; collisionPadding?; contentClassName?; disabled?; side?; sideOffset? }` (plus `ChatTooltipProviderProps { children }`)
- **Variants/State:** disabled/empty-content passthrough (renders children only).
- **Uses:** `@wa-aas/ui-kit/primitives` Tooltip/TooltipContent/TooltipProvider/TooltipTrigger.

### ChatbotConversationControlPanel.test
- **Path:** `apps/chat-app/chat_components/ChatbotConversationControlPanel.test.tsx`
- **Kind:** util-with-jsx (test)
- **Purpose:** Renders ChatbotConversationControlPanel with representative decision states (needs approval, blocked/scheduled/sent/failed/skipped/expired) and asserts key markup content.
- **Props:** none
- **Variants/State:** —
- **Uses:** bun:test, react-dom/server, ChatbotConversationControlPanel.

### ChatbotConversationControlPanel
- **Path:** `apps/chat-app/chat_components/ChatbotConversationControlPanel.tsx`
- **Kind:** react
- **Purpose:** Lists pending automated-chatbot decisions (auto-send, draft, escalate, etc.) with status/tone, metadata, draft preview, and approve/edit/reject/assign/escalate/rollback actions.
- **Props:** `{ decisions: ChatbotConversationControlDecisionView[]; onApprove?; onEditDraft?; onReject?; onAssign?; onEscalate?; onRollback? }`
- **Variants/State:** status set (`suggested|drafted|needs approval|scheduled|sent|failed|skipped|expired`) each with its own text-color class.
- **Uses:** lucide-react icons only.

### CoachingPanel.test
- **Path:** `apps/chat-app/chat_components/CoachingPanel.test.tsx`
- **Kind:** util-with-jsx (test)
- **Purpose:** Verifies CoachingPanel renders domain-specific (CRM/sales, Finance) workspace guide links for manager-coaching channels.
- **Props:** none
- **Variants/State:** —
- **Uses:** bun:test, mocks crmPanelStyles module, CoachingPanel.

### CoachingPanel
- **Path:** `apps/chat-app/chat_components/CoachingPanel.tsx`
- **Kind:** react
- **Purpose:** Manager-coaching side panel that shows a per-domain (operations, sales, finance, etc.) focus summary, checklist, and quick-link/sub-app actions (e.g. CRM dashboard/contacts/companies/offers, Finance dashboard/cash-flow/approvals).
- **Props:** `{ channelInfo: ChannelInfo | null; channel?: Channel | null; messageCount: number; onChecklistAction?; onSubAppAction? }`
- **Variants/State:** tone (`default|warning|success`) for sub-app actions; per-domain config keyed by coaching domain.
- **Uses:** lucide-react, ChannelInfoPanel's `ChannelInfo` type, crmPanelStyles.

### CompaniesPanel
- **Path:** `apps/chat-app/chat_components/CompaniesPanel.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** Re-exports `CompaniesPanel` from `@/features/crm/companies/Panel`.
- **Props:** n/a (re-export)
- **Variants/State:** —
- **Uses:** `@/features/crm/companies/Panel`.

### ContactInfoPanel
- **Path:** `apps/chat-app/chat_components/ContactInfoPanel.tsx`
- **Kind:** react
- **Purpose:** Contact-detail side panel showing CRM contact info plus Twilio call history matched to the contact's phone numbers (with normalization/matching helpers) and a call-transcript modal trigger.
- **Props:** (large; includes `contactInfo` and callbacks — full prop list beyond the read excerpt not enumerated)
- **Variants/State:** call type (`incoming|outgoing|missed`); phone-number normalization/matching logic.
- **Uses:** CallTranscriptModal, GuidanceTipBanner, useTwilioCallLogsQuery, phone/api types.

### ContactsPanel
- **Path:** `apps/chat-app/chat_components/ContactsPanel.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** Re-exports `ContactsPanel` from `@/features/crm/contacts/Panel`.
- **Props:** n/a (re-export)
- **Variants/State:** —
- **Uses:** `@/features/crm/contacts/Panel`.

### EmojiPicker
- **Path:** `apps/chat-app/chat_components/EmojiPicker.tsx`
- **Kind:** react
- **Purpose:** Full emoji picker popup with categorized emoji sets (Smileys, Animals, Food, Activities, Travel, Objects, Symbols), search-by-keyword, and selection callback.
- **Props:** `{ onSelect: (emoji: string) => void; onClose: () => void; accentColor: string }`
- **Variants/State:** active category tab; search query state; large static `emojiCategories`/`emojiKeywords` data tables.
- **Uses:** useAccessibleOverlay, lucide-react category icons.

### EntityInfoPanel.test
- **Path:** `apps/chat-app/chat_components/EntityInfoPanel.test.tsx`
- **Kind:** util-with-jsx (test)
- **Purpose:** Verifies EntityInfoPanel surfaces "Your Solar Info" niche research/CRM/task/integration context for a room-type descriptor.
- **Props:** none
- **Variants/State:** —
- **Uses:** bun:test, mocks crmPanelStyles & crmRoutes, EntityInfoPanel.

### EntityInfoPanel
- **Path:** `apps/chat-app/chat_components/EntityInfoPanel.tsx`
- **Kind:** react
- **Purpose:** Generic CRM-entity side panel (contact/company/property/offer/unit/location/research) that shows entity actions and, for "solar" niche rooms, a specialized project/CRM/task/site-link context block.
- **Props:** `{ descriptor: ChatTargetRequest; messageCount: number; onOpenSlideOut?; onFocusConversation?; onOpenSchedule?; onOpenPhone? }`
- **Variants/State:** entity-type → panel-route map; solar-specific context (`SolarPanelContext`) rendered conditionally.
- **Uses:** buildCrmEntityHref, lucide-react, crmPanelStyles.

### FileAttachmentModal
- **Path:** `apps/chat-app/chat_components/FileAttachmentModal.tsx`
- **Kind:** react
- **Purpose:** Drag-and-drop / click-to-browse file attachment modal with validation, upload progress, and retry-on-failure support.
- **Props:** `{ onClose; onSelect: (file: File) => void|boolean|Promise<void|boolean>; accentColor; isUploading?; uploadError?; failedAttachmentFile?; onRetry? }`
- **Variants/State:** `dragActive`, `validationError`, `isSubmitting` local state.
- **Uses:** validateChatAttachment, useAccessibleOverlay, lucide-react (X, Upload).

### FilteringIndicator
- **Path:** `apps/chat-app/chat_components/FilteringIndicator.tsx`
- **Kind:** react
- **Purpose:** Centered loading spinner shown while a list is being filtered.
- **Props:** `{ className?: string; label?: string }`
- **Variants/State:** —
- **Uses:** `@wa-aas/ui-kit/primitives` Spinner, `cn`.

### GuidanceTipBanner
- **Path:** `apps/chat-app/chat_components/GuidanceTipBanner.tsx`
- **Kind:** react
- **Purpose:** Dismissible "first run" guidance/tip callout with optional link or button action, persisted-dismiss state per current user.
- **Props:** `{ tipId: ChatGuidanceTipId; title: string; description: string; actionLabel?; actionHref?; onAction?; icon?: ReactNode }`
- **Variants/State:** dismissed/visible; action rendered as link (`actionHref`) or button (`onAction`).
- **Uses:** useChatCurrentUser, dismissedTips (dismissChatGuidanceTip/isChatGuidanceTipDismissed).

### InboxOwnerWatchlist
- **Path:** `apps/chat-app/chat_components/InboxOwnerWatchlist.tsx`
- **Kind:** react
- **Purpose:** Surfaces a prioritized "needs attention" watchlist of conversations (follow-up risk detection via keyword heuristics: pricing, proposal, contract, etc.) with severity styling.
- **Props:** `{ conversations: Conversation[]; onOpenConversation: (conversationId: string) => void }`
- **Variants/State:** severity levels `critical|owner-needed|watch`; computed unread/important/follow-up-risk counts.
- **Uses:** lucide-react icons only.

### InboxPanel
- **Path:** `apps/chat-app/chat_components/InboxPanel.tsx`
- **Kind:** react
- **Purpose:** Compact inbox summary panel with filter cards (active/unread/important) counts and a list of recent/priority conversations.
- **Props:** `{ counts: Record<InboxStatusFilter, number>; activeFilter?; recentConversations?; onOpenFilter?; onOpenConversation?; onOpenQueuedReview? }`
- **Variants/State:** filter cards (`active|unread|important`) each with icon/tone class.
- **Uses:** crmPanelStyles, inboxPriority logic (filterInboxConversations, getPriorityInboxConversations).

### InboxView.test
- **Path:** `apps/chat-app/chat_components/InboxView.test.tsx`
- **Kind:** util-with-jsx (test)
- **Purpose:** Renders InboxView with a mock conversation and asserts active-conversation details appear in the list; also exercises `getConversationCrmContactHref`.
- **Props:** none
- **Variants/State:** —
- **Uses:** bun:test, mocks SettingsContext, InboxView.

### InboxView
- **Path:** `apps/chat-app/chat_components/InboxView.tsx`
- **Kind:** react
- **Purpose:** Full conversation list view — search (local + backend), channel filter tabs (SMS/email/WhatsApp/iMessage/Telegram/Slack/X/etc.), status filters, per-conversation action dropdown, and scroll-position restoration.
- **Props:** `{ conversations, searchConversations?, backendSearchEnabled?, searchScope?, isSearching?, searchError?, searchQuery?, selectedConversation, selectedChannelFilter?, onChannelFilterChange?, selectedStatusFilter?, onStatusFilterChange?, isConversationActionPending?, conversationActionDisabledReason?, onSelectConversation, onArchive?, onImportant?, onPin?, onMarkRead?, onDelete?, deleteDisabledReason?, filter?, topContent?, bottomContent?, hiddenChannelOptions?, hideChannelSelector?, hideStatusFilterBar?, surfaceTitle?, surfaceDescription?, onToggleRightPanel?, scrollRestorationKey?, initialScrollTop?, onScrollTopChange? }`
- **Variants/State:** grouped conversations (`today|yesterday|thisWeek|older`); many channel icon options.
- **Uses:** ActionDropdown, chatChannelExperience, crmRoutes (buildCrmContactHref), chatSearch logic, useSettings.

### LocationsPanel
- **Path:** `apps/chat-app/chat_components/LocationsPanel.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** Re-exports `LocationsPanel` from `@/features/crm/locations/Panel`.
- **Props:** n/a (re-export)
- **Variants/State:** —
- **Uses:** `@/features/crm/locations/Panel`.

### MessageBubble.test
- **Path:** `apps/chat-app/chat_components/MessageBubble.test.tsx`
- **Kind:** util-with-jsx (test)
- **Purpose:** Verifies MessageBubble renders richer audio attachments and copy actions for a sample message.
- **Props:** none
- **Variants/State:** —
- **Uses:** bun:test, react-dom/server, MessageBubble.

### MessageBubble
- **Path:** `apps/chat-app/chat_components/MessageBubble.tsx`
- **Kind:** react
- **Purpose:** Renders one chat message bubble — text, attachments (including audio playback, call summaries with transcript modal), delivery/read-receipt state, retry-on-failure, and theming (font size/bubble style/density/animations).
- **Props:** `{ message: Message; showAvatar: boolean; showTimestamp: boolean; showReadReceipts: boolean; isGrouped: boolean; fontSize: 'small'|'medium'|'large'; chatBubbleStyle: 'rounded'|'square'|'minimal'; accentColor: string; messageDensity: 'comfortable'|'cozy'|'compact'; enableAnimations: boolean; onRetryMessage?; isAgentView?: boolean }`
- **Variants/State:** fontSize/bubbleStyle/density lookup maps; call-direction formatting.
- **Uses:** CallTranscriptModal, chatChannelExperience, lucide-react icons.

### OffersPanel
- **Path:** `apps/chat-app/chat_components/OffersPanel.tsx`
- **Kind:** util-with-jsx (barrel re-export)
- **Purpose:** Re-exports `OffersPanel` from `@/features/crm/offers/Panel`.
- **Props:** n/a (re-export)
- **Variants/State:** —
- **Uses:** `@/features/crm/offers/Panel`.

### OpenCrmDetailsDialog
- **Path:** `apps/chat-app/chat_components/OpenCrmDetailsDialog.tsx`
- **Kind:** react
- **Purpose:** Confirmation modal asking whether to leave the chat app and navigate to a CRM record's detail page.
- **Props:** `{ open: boolean; onClose: () => void; crmPath: string | null; recordName: string | null; entityLabel: string; entityIcon: ReactNode }`
- **Variants/State:** confirm navigates via `window.location.assign(crmPath)`.
- **Uses:** `@wa-aas/ui-kit/primitives` Button, CustomModal.
