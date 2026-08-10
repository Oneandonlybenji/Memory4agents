# Component index — `apps/chat-app`

_Original snapshot: 143 source files across 4 bucket(s); 141 catalogued entries._

[← master index](../INDEX.md)

> **Disposition (2026-07-24): retained historical catalogue.** A current ignored-file-aware scan (`rg --files apps/chat-app -g '*.tsx' -g '*.astro'`) finds 156 source files. This snapshot contains 141 unique explicit paths; 139 still exist and 2 no longer do. The descriptions remain useful historical context, but this file is not a current completeness claim or an actionable component backlog. Its recorded generator and assembler are absent; the current app-owned component-directory inventory is [`design_system/checklists/app-components/chat-app-components.md`](../../../../../design_system/checklists/app-components/chat-app-components.md).

---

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

<!-- bucket 0028 -->

#### apps/chat-app/src/features/crm/contacts

### ContactCard
- **Path:** `apps/chat-app/src/features/crm/contacts/components/ContactCard.tsx`
- **Kind:** react
- **Purpose:** Interactive card summarizing a CRM contact (initials avatar, company, email/phone/location, activity summary) with buttons to open details or select for chat. Also exports `ContactAvatar` and re-exports `Building2` as `ContactCustomFieldIcon`.
- **Props:** `{ contact: ChatContactViewModel; onOpen: () => void; onSelectChat?: () => void }`
- **Variants/State:** none (stateless); optional "Select for chat" action shown only if `onSelectChat` provided
- **Uses:** lucide-react icons, crmPanelStyles (ui-kit), `ChatContactViewModel`

### ContactDrawerContent
- **Path:** `apps/chat-app/src/features/crm/contacts/components/ContactDrawerContent.tsx`
- **Kind:** react
- **Purpose:** Full detail-drawer body for a contact: header/avatar, "Open CRM contact" link, contact methods, context, activity timeline (up to 8 events) and custom fields.
- **Props:** `{ contact: ChatContactViewModel }`
- **Variants/State:** none
- **Uses:** `EntityDrawerSection/DetailCard/SectionTitle/CustomFields`, `ContactAvatar`, `ContactCustomFieldIcon`, crmPanelStyles, `buildCrmContactHref`

#### apps/chat-app/src/features/crm/locations

### LocationsPanel
- **Path:** `apps/chat-app/src/features/crm/locations/Panel.tsx`
- **Kind:** react
- **Purpose:** CRM locations list panel: stat cards (total/mapped/linked contacts), searchable/virtualized list of `LocationCard`s, and drawer rendering `LocationDrawerContent`.
- **Props:** `{ canSelectLocation?: (locationId: string) => boolean; onSelectLocation?: (locationId: string) => void }`
- **Variants/State:** derives activeLocations/mappedLocations/linkedContacts via `useMemo`
- **Uses:** `CrmEntityPanelShell`, `CrmDataFreshness`, `LocationCard`, `LocationDrawerContent`, `useLocationsPanelData`, `filterLocations`

### LocationCard
- **Path:** `apps/chat-app/src/features/crm/locations/components/LocationCard.tsx`
- **Kind:** react
- **Purpose:** Card for a CRM location showing address, record-source/status/type badges, map-ready indicator, related-record counts (properties/contacts/companies), and open/select actions. Includes local `LocationTypeBadge`, `LocationStatusBadge`, `RecordSourceBadge`.
- **Props:** `{ location: ChatLocationViewModel; onOpen: () => void; onSelectChat?: () => void }`
- **Variants/State:** type badge (office/warehouse/retail/headquarters), status badge (active/inactive/planned)
- **Uses:** crmPanelStyles, `ChatLocationViewModel`, `normalizeLocationValue`, lucide-react icons

### LocationDrawerContent
- **Path:** `apps/chat-app/src/features/crm/locations/components/LocationDrawerContent.tsx`
- **Kind:** react
- **Purpose:** Detail drawer for a location: header with status pill, snapshot (address/map/linked-record counts), freshness dates, map/CRM action links, and relationship lists (properties/companies/contacts/clients) via local `RelationshipList`.
- **Props:** `{ location: ChatLocationViewModel }`
- **Variants/State:** none
- **Uses:** `EntityDrawerSection/DetailCard/SectionTitle`, crmPanelStyles, lucide-react icons

#### apps/chat-app/src/features/crm/offers

### OffersPanel
- **Path:** `apps/chat-app/src/features/crm/offers/Panel.tsx`
- **Kind:** react
- **Purpose:** CRM offers panel: total-offers stat card, searchable virtualized list of `OfferCard`s, footer with freshness + optional "Open CRM to create offer" button, drawer rendering `OfferDrawerContent`.
- **Props:** `{ canSelectOffer?: (offerId: string) => boolean; onSelectOffer?: (offerId: string) => void; onOpenCrm?: () => void }`
- **Variants/State:** none
- **Uses:** `CrmEntityPanelShell`, `CrmDataFreshness`, `OfferCard`, `OfferDrawerContent`, `useOffersPanelData`, `filterOffers`

### OfferCard
- **Path:** `apps/chat-app/src/features/crm/offers/components/OfferCard.tsx`
- **Kind:** react
- **Purpose:** Card summarizing an offer (title, status pill, amount, date, client) with open/select-chat actions.
- **Props:** `{ offer: ChatOfferViewModel; onOpen: () => void; onSelectChat?: () => void }`
- **Variants/State:** status pill styled via `getOfferStatusClassName(offer.status)`
- **Uses:** crmPanelStyles, lucide-react icons

### OfferDrawerContent
- **Path:** `apps/chat-app/src/features/crm/offers/components/OfferDrawerContent.tsx`
- **Kind:** react
- **Purpose:** Detail drawer for an offer: header with amount/status, offer-details cards (amount/created/client), and a plain-language summary blurb.
- **Props:** `{ offer: ChatOfferViewModel }`
- **Variants/State:** none
- **Uses:** `EntityDrawerSection/DetailCard/SectionTitle`, `getOfferStatusClassName`, crmPanelStyles

#### apps/chat-app/src/features/crm/properties

### PropertiesPanel
- **Path:** `apps/chat-app/src/features/crm/properties/Panel.tsx`
- **Kind:** react
- **Purpose:** CRM properties panel with status filter chips (all/available/pending/sold), stat cards (available count/total), searchable virtualized list of `PropertyCard`s, and drawer rendering `PropertyDrawerContent`.
- **Props:** `{ canSelectProperty?: (propertyId: string) => boolean; onSelectProperty?: (propertyId: string) => void }`
- **Variants/State:** local `statusFilter` state (`useState`) drives client-side filtering
- **Uses:** `CrmEntityPanelShell`, `CrmDataFreshness`, `PropertyCard`, `PropertyDrawerContent`, `usePropertiesPanelData`, `filterProperties`

### PropertyCard
- **Path:** `apps/chat-app/src/features/crm/properties/components/PropertyCard.tsx`
- **Kind:** react
- **Purpose:** Card for a property showing title, price, status pill, bed/bath/sqft stats, location/type, and open/select-chat actions.
- **Props:** `{ property: ChatPropertyViewModel; onOpen: () => void; onSelectChat?: () => void }`
- **Variants/State:** status pill via `getPropertyStatusClassName`
- **Uses:** crmPanelStyles, lucide-react icons

### PropertyDrawerContent
- **Path:** `apps/chat-app/src/features/crm/properties/components/PropertyDrawerContent.tsx`
- **Kind:** react
- **Purpose:** Detail drawer for a property: header (title/location/price/status), status+price snapshot cards, and details (type, location, beds/baths/sqft).
- **Props:** `{ property: ChatPropertyViewModel }`
- **Variants/State:** none
- **Uses:** `EntityDrawerSection/DetailCard/SectionTitle`, `getPropertyStatusClassName`, crmPanelStyles

#### apps/chat-app/src/features/crm/research

### ResearchPanel
- **Path:** `apps/chat-app/src/features/crm/research/Panel.tsx`
- **Kind:** react
- **Purpose:** CRM research panel with search box, type filters, error banner, virtualized `ResearchCard` list, and a "Start New Research" CTA; in `competitive` mode renders `ChatCompetitorResearchView` instead.
- **Props:** `{ canSelectResearch?: (researchId: string) => boolean; onSelectResearch?: (researchId: string) => void; researchMode?: "competitive" | "crm" }`
- **Variants/State:** debounced search query, local `typeFilter` state, mode switch (`competitive` vs `crm`)
- **Uses:** `ChatListPanelLoadingState`, `FilteringIndicator`, `VirtualizedFilterList`, `useDebouncedSearchQuery`, `ResearchCard`, `ResearchTypeFilters`, `ChatCompetitorResearchView`, `useResearchPanelData`, `filterResearchItems`

### ChatCompetitorResearchView
- **Path:** `apps/chat-app/src/features/crm/research/components/ChatCompetitorResearchView.tsx`
- **Kind:** react
- **Purpose:** Static/searchable competitor-research view built from `CHAT_COMPETITOR_RESEARCH_MODEL`: insight stat cards, primary-opportunity callout, search box, and sections for competitors, feature stacks, opportunity backlog, and sources. Includes local `InsightStat`.
- **Props:** `none`
- **Variants/State:** debounced search query filters competitor list via `useMemo`
- **Uses:** crmPanelStyles, `useDebouncedSearchQuery`, `CHAT_COMPETITOR_RESEARCH_MODEL`, `filterChatCompetitorResearch`, lucide-react icons

### ResearchCard
- **Path:** `apps/chat-app/src/features/crm/research/components/ResearchCard.tsx`
- **Kind:** react
- **Purpose:** Card for a single research item: type icon, title, rendered description, date, and "Open chat"/"View Details" actions.
- **Props:** `{ item: ChatResearchViewModel; onSelectChat?: () => void }`
- **Variants/State:** none
- **Uses:** `renderResearchDescription`, `getResearchTypeIcon`, crmPanelStyles

### ResearchTypeFilters
- **Path:** `apps/chat-app/src/features/crm/research/components/ResearchTypeFilters.tsx`
- **Kind:** react
- **Purpose:** Row of toggleable filter chips (company/contact/industry/location) for the research panel, driven by `RESEARCH_TYPE_FILTERS`.
- **Props:** `{ typeFilter: ResearchTypeFilter; onChange: (typeFilter: ResearchTypeFilter) => void }`
- **Variants/State:** active/inactive chip styling per selected filter
- **Uses:** crmPanelStyles, `RESEARCH_TYPE_FILTERS`

### researchTypes (getResearchTypeIcon / RESEARCH_TYPE_FILTERS)
- **Path:** `apps/chat-app/src/features/crm/research/components/researchTypes.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Exports `getResearchTypeIcon(type)` (returns a lucide icon element per research type) and the `RESEARCH_TYPE_FILTERS` array config (type/label/icon/ring class) used by `ResearchTypeFilters`.
- **Props:** `none` (module of helpers/constants)
- **Variants/State:** —
- **Uses:** lucide-react icons, `ChatResearchViewModel`

#### apps/chat-app/src/features/crm/shared

### CrmDataFreshness
- **Path:** `apps/chat-app/src/features/crm/shared/components/CrmDataFreshness.tsx`
- **Kind:** react
- **Purpose:** Small status strip showing live/stale freshness label, formatted updated-at date, snapshot version, and source for a CRM data feed.
- **Props:** `{ freshness: ChatCrmDataFreshness }`
- **Variants/State:** success (live) vs warning (stale) text color
- **Uses:** crmPanelStyles

### CrmEntityPanelShell
- **Path:** `apps/chat-app/src/features/crm/shared/components/CrmEntityPanelShell.tsx`
- **Kind:** react
- **Purpose:** Generic reusable shell for CRM entity list panels: search box, stat/before-list/after-search/footer slots, error banner, virtualized filtered list with loading/empty/no-results states, and optional drawer-open handling. Used by Locations/Offers/Properties/Units panels.
- **Props:** `CrmEntityPanelShellProps<T>` — `{ items: T[]; isLoading: boolean; error?: Error|string|null; loadingLabel: string; title: string; countLabel?: string; helperText?: ReactNode; searchPlaceholder: string; filterItems: (items,query)=>T[]; getItemKey; estimateSize; renderItem; renderDrawer?; drawerTitle?; drawerDescription?; drawerCloseLabel?; statSlot?; afterSearchSlot?; beforeListSlot?; footerSlot?; emptyTitle?; emptyDescription?; noResultsTitle?; noResultsDescription?; shellClassName?; listClassName?; scrollClassName? }`
- **Variants/State:** local `selectedEntity` state controls drawer open/close; debounced search query
- **Uses:** `ChatListPanelLoadingState`, `FilteringIndicator`, `VirtualizedFilterList`, `useDebouncedSearchQuery`, `EntityDrawer`, crmPanelStyles

### EntityDrawer / EntityDrawerSection / EntityDrawerSectionTitle / EntityDrawerDetailCard / EntityDrawerCustomFields
- **Path:** `apps/chat-app/src/features/crm/shared/components/EntityDrawer.tsx`
- **Kind:** react
- **Purpose:** Generic slide-in drawer primitive (`EntityDrawer<T>`) plus layout helpers used across all CRM entity drawers: section wrapper, section title, labeled detail-card row, and a custom-fields section renderer.
- **Props:** `EntityDrawerProps<T>` — `{ entity: T|null; title: (entity)=>ReactNode; description: ReactNode; closeLabel: string; onClose: () => void; children: (entity)=>ReactNode }`; `EntityDrawerDetailCard` takes `{ icon, label, value, valueClassName? }`; `EntityDrawerCustomFields` takes `{ fields: CustomFieldEntry[]; icon }`
- **Variants/State:** drawer open state derived from `entity !== null`
- **Uses:** `Drawer`/`DrawerContent`/`DrawerHeader`/`DrawerTitle`/`DrawerDescription`/`cn` (ui-kit primitives), crmPanelStyles, lucide-react `X`

#### apps/chat-app/src/features/crm/units

### UnitsPanel
- **Path:** `apps/chat-app/src/features/crm/units/Panel.tsx`
- **Kind:** react
- **Purpose:** CRM rental-units panel: searchable virtualized list of `UnitCard`s, footer freshness indicator, drawer rendering `UnitDrawerContent`.
- **Props:** `{ canSelectUnit?: (unitId: string) => boolean; onSelectUnit?: (unitId: string) => void }`
- **Variants/State:** none
- **Uses:** `CrmEntityPanelShell`, `CrmDataFreshness`, `UnitCard`, `UnitDrawerContent`, `useUnitsPanelData`, `filterUnits`

### UnitCard
- **Path:** `apps/chat-app/src/features/crm/units/components/UnitCard.tsx`
- **Kind:** react
- **Purpose:** Card for a rental unit: unit number, status badge, parent property, rent, and bed/bath/sqft stats, with open/select-chat actions.
- **Props:** `{ unit: ChatUnitViewModel; onOpen: () => void; onSelectChat?: () => void }`
- **Variants/State:** status badge via `UnitStatusBadge`
- **Uses:** crmPanelStyles, `UnitStatusBadge`, lucide-react icons

### UnitDrawerContent
- **Path:** `apps/chat-app/src/features/crm/units/components/UnitDrawerContent.tsx`
- **Kind:** react
- **Purpose:** Detail drawer body for a rental unit (not fully read, but paired with `UnitCard`/`UnitsPanel` following the same drawer-content pattern as other CRM entities — header, snapshot, detail cards).
- **Props:** `{ unit: ChatUnitViewModel }`
- **Variants/State:** —
- **Uses:** `EntityDrawerSection`/`DetailCard`/`SectionTitle`, crmPanelStyles (inferred from sibling drawer-content files)

### UnitStatusBadge
- **Path:** `apps/chat-app/src/features/crm/units/components/UnitStatusBadge.tsx`
- **Kind:** react
- **Purpose:** Small colored status pill for a rental unit's status (e.g. occupied/vacant), mirroring the LocationStatusBadge/OfferStatus pattern used elsewhere in this CRM feature set.
- **Props:** `{ status: ChatUnitViewModel["status"] }`
- **Variants/State:** color/label per status value
- **Uses:** crmPanelStyles
