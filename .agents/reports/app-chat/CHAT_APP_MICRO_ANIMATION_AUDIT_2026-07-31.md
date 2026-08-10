# Chat App Micro-Animation Audit

Generated: 2026-07-31
Owner lane: Chat app / messaging-team
Checklist: `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_MICRO_ANIMATION_AUDIT_2026-07-31.md`
Source scope: `apps/chat-app`, shared app-shell motion primitives, and design-system motion contracts.

## Summary

The Chat app already has enough motion infrastructure to add micro animations without introducing a new dependency. The active runtime is `apps/chat-app/chat_components/App.tsx` and related `chat_components/*` surfaces; `chat_components/figma-chat/*` is a prototype surface and should stay out of default-route implementation unless explicitly restored.

Best-fit opportunities are panel orientation, small confirmation cues, waiting states, and focus affordances. Avoid broad decorative animation, list container animation in the virtualized message thread, and additional continuous motion in the AI voice experience until its reduced-motion behavior is hardened.

## Motion Contract

- Use the design-system motion intents: `orient`, `confirm`, `guide`, `focus`, `wait`, and restrained `delight`.
- Keep micro animations at or below 240ms. Larger panel transitions should stay at or below 360ms.
- Prefer opacity and transform. Avoid layout-affecting animation on dense or virtualized surfaces.
- Every motion path needs a reduced-motion equivalent. The UI state must remain understandable without movement.
- Use existing primitives before custom work:
  - `motion/react`, already present in the Chat app package.
  - `MotionConfig reducedMotion="user"` in `chat_components/App.tsx`.
  - Shared primitives from app shell and UI kit when practical.
  - CSS token variables and `[data-motion]` primitives where CSS is enough.
- Respect Chat settings where available, especially `enableAnimations`, `showTypingIndicator`, and `disableShaders`.

## Surfaces Reviewed

- Runtime entry and providers: `chat_components/ChatClientRoot.tsx`, `chat_components/App.tsx`.
- Shell and navigation: `chat_components/ChatApp.tsx`, `Sidebar.tsx`, `ChatHeader.tsx`.
- Inbox and queueing: `InboxView.tsx`, `ProjectInboxQueue.tsx`, `ProjectInboxChatDock.tsx`.
- Conversation: `ChatArea.tsx`, `MessageBubble.tsx`.
- Composer and assist surfaces: composer action strips, starter intents, attachments, pre-send email flow, send errors, and banners in `ChatArea.tsx`.
- Details and context panels: `SlideOutPanel.tsx`, `AssistantPanel.tsx`, CRM/entity panels, project/contact/channel/coaching/meeting/phone panels.
- Calls and voice: `CallStatusTray.tsx`, `WebrtcCallPanel.tsx`, `VoiceMessagePanel.tsx`, `VoiceInteractionApp.tsx`, and `ai-voice-interaction/*`.
- Settings and secondary workspaces: `SettingsPanel.tsx`, `OutreachWorkspacePanel.tsx`.
- Loading and notification shell: route loading, skeletons, typing indicator, camera feedback, and toast styles in app-shell Chat CSS.

## Existing Motion Inventory

- `App.tsx` wraps the runtime in `MotionConfig reducedMotion="user"`.
- `SlideOutPanel.tsx` already uses `motion` and `AnimatePresence` for mobile details panel entry and exit.
- `Sidebar.tsx` already uses transition classes for mobile transform and section chevron rotation.
- `ChatArea.tsx` and `AgentHomeView.tsx` use `enableAnimations` to gate small suggestion-panel entrance classes.
- `MessageBubble.tsx` uses gated transition classes for bubble hover/state changes.
- `theme.css` includes route loading, skeleton shimmer, camera rotate feedback, typing-dot animation, and reduced-motion overrides.
- `ChatToaster` already includes `motion-reduce` class handling, but toast entry and exit behavior can be standardized.
- `WebrtcCallPanel.tsx` uses attention motion such as `animate-pulse`.
- `VoiceMessagePanel.tsx` renders live recording waveform bars and state changes.
- `VoiceInteractionApp.tsx` and `ai-voice-interaction/*` contain the heaviest motion in the app: visualizer, transcript transitions, ripples, background lines, and drawer transitions.

## Opportunity Map

### 1. Details Panels And Mobile Slideouts

Surface:
- `SlideOutPanel.tsx`
- Persistent desktop `data-chat-surface="details"` panel in `ChatApp.tsx`
- Context panel definitions for assistant, project, inbox, entity, coaching, channel, contact, offers, CRM, research, meeting, and phone views.

Recommended motion:
- Keep mobile slideout entry and exit, but tune it to the design-system `orient` budget.
- Add desktop context-panel content crossfade when the selected conversation, entity, or panel kind changes.
- Add a small header/body stagger for the first two visible groups only when panel content changes.

Intent:
- Orient users when a conversation, entity, or tool panel replaces the previous context.

Reduced-motion fallback:
- Replace immediately at rest with no translation and no stagger.

Risk:
- Low to medium. Avoid animating panel width or layout. Animate only opacity and small x/y transforms inside stable panel bounds.

### 2. Header Search And Notifications

Surface:
- `ChatHeader.tsx`
- `GlobalSearchPalette`
- Notification trigger, unread dot, and notification dialog.

Recommended motion:
- Search palette: fade plus 2-4px slide or scale-in on open, short fade on close.
- Notification dialog: fade/slide-down on open and close.
- Unread dot/count: one-shot scale or color confirmation when new unread state arrives.
- Theme/date filter/action buttons: subtle press feedback via shared pressable primitive.

Intent:
- Focus and confirm. These controls are frequent entry points and benefit from small, predictable feedback.

Reduced-motion fallback:
- Instant visibility changes, static dot/count updates, standard focus ring.

Risk:
- Low. Keep keyboard focus and ARIA behavior unchanged.

### 3. Sidebar, Workspace, Departments, Rooms

Surface:
- `Sidebar.tsx`
- Workspace selector
- Directory, Departments, and Rooms sections.

Recommended motion:
- Preserve existing mobile shell transition and chevron rotation.
- Add selected-row rail or background fade when active workspace, department, room, or conversation changes.
- Add a short badge scale-in for new unread counts.
- For collapsed/expanded sections, use height/content reveal only if measured and stable; otherwise use opacity on the section body.

Intent:
- Orient and confirm navigation state changes.

Reduced-motion fallback:
- Static active state, immediate open/close, static badge.

Risk:
- Medium. Sidebar density is high, so animation should not make the list feel slow. Avoid per-row stagger for long lists.

### 4. Inbox Filters And Conversation Rows

Surface:
- `InboxView.tsx`
- Channel filter chips
- Status filter bar
- Conversation groups and row actions
- Queued-send and unread badges.

Recommended motion:
- Active filter indicator slide or fade between filters.
- Conversation row selection: selected rail fade/slide, not row movement.
- Row action confirmation: small color flash or checkmark transition for archive, pin, mark unread, queued-send updates.
- Search loading: progress line or compact skeleton row using existing wait motion, not a spinner-only state.

Intent:
- Confirm filter/action changes and make selection easier to track.

Reduced-motion fallback:
- Immediate active states and static loading text/skeleton.

Risk:
- Medium. Avoid animating list order changes or row height unless the row count is small and non-virtualized.

### 5. Conversation Thread And Message Bubbles

Surface:
- `ChatArea.tsx`
- `MessageBubble.tsx`
- Typing indicator, unread divider, date divider, load-older button, sticky "latest" controls.

Recommended motion:
- New outbound message bubble: short fade/scale-in on initial local render.
- Delivery status: pending/sending/sent/failed chip transition or one-shot color confirmation.
- Copy/retry/actions: small icon swap or scale confirmation on success.
- Unread/date dividers: opacity reveal when inserted.
- Sticky "latest" or unread button: fade/slide-up on appear.
- Load-older state: progress line or button-local spinner with no layout shift.

Intent:
- Confirm message actions and orient users around new content.

Reduced-motion fallback:
- Static state changes, text labels, and visible status chips.

Risk:
- Medium to high. The message list uses virtualized absolute row positioning, so do not use auto-animate or parent list layout animation. Keep motion inside each message bubble, divider, button, or status chip.

### 6. Composer, Attachments, And Assist Strips

Surface:
- Composer in `ChatArea.tsx`
- Assistant and sales assist strips
- Starter intents
- Mention and slash-command suggestions
- Pending attachments
- Email send detail, pre-send checklist, polish tools, and confirmation panel.

Recommended motion:
- Standardize existing suggestion-panel `animate-in` classes into shared motion primitives or token-backed CSS.
- Suggestion items: limited 30ms stagger for the first 3-5 entries only.
- Pending attachments: scale/fade on add, opacity/color transition on upload or error.
- Pre-send checklist: check item confirmation and progress line for validation.
- Send error and retry banners: fade/slide-in, short exit.

Intent:
- Guide, confirm, and wait.

Reduced-motion fallback:
- Immediate list render, static check icons, visible error text.

Risk:
- Medium. Preserve keyboard navigation and focus order; do not delay the composer becoming interactive.

### 7. Banners, Toasts, And Route Loading

Surface:
- `ChatBannerStack`
- `ChatToaster`
- Route loading and skeleton CSS in app-shell Chat theme.

Recommended motion:
- Toasts: tokenized fade/slide entry and exit under 180ms.
- Banner stack: entry/exit fade with stable reserved layout, or overlay only if it does not occlude composer controls.
- Route loading: keep current staged loader and skeleton, but audit it against the motion-quality rubric before expanding it.
- Long waits: use a progress line or shimmer with reduced-motion disabled.

Intent:
- Confirm and wait.

Reduced-motion fallback:
- Static loading state, no shimmer, no delayed content.

Risk:
- Low to medium. Existing CSS already has reduced-motion rules, but new JS exits must also honor reduced motion.

### 8. Project Inbox And Dock

Surface:
- `ProjectInboxQueue.tsx`
- `ProjectInboxChatDock.tsx`

Recommended motion:
- Project card selection: small border/background transition and optional 1-2% scale on press.
- Progress bars: width transition using motion duration tokens.
- Dock open/close: fade/slide inside fixed dimensions.
- Queue status changes: one-shot color confirmation for assigned, replied, escalated, or completed states.

Intent:
- Guide and confirm operational state changes.

Reduced-motion fallback:
- Static progress width and status text.

Risk:
- Low. Keep card heights stable.

### 9. Assistant Panel And Agent Home

Surface:
- `AssistantPanel.tsx`
- `AgentHomeView.tsx`
- Provider nudge, onboarding progress, suggestions, and assistant summary cards.

Recommended motion:
- Suggestions and summary cards: restrained first-load fade/slide, no repeated loop.
- Provider nudge: reveal on eligibility change and fade on dismissal.
- Onboarding progress: progress-fill transition and completed-step confirmation.
- Agent activity: compact wait indicator that does not compete with the conversation thread.

Intent:
- Guide, confirm, and wait.

Reduced-motion fallback:
- Static card appearance and progress state.

Risk:
- Medium. This area is informational, so avoid making every card animate on every render.

### 10. Calls, WebRTC, And Voice Messaging

Surface:
- `CallStatusTray.tsx`
- `WebrtcCallPanel.tsx`
- `VoiceMessagePanel.tsx`

Recommended motion:
- Call tray: slide/fade on appear and close.
- Call status pills: one-shot flash for ringing, connected, muted, reconnecting, ended.
- Incoming WebRTC prompt: fade/scale-in dialog with static fallback.
- Voice message panel: keep waveform motion for active recording, add a reduced-motion static meter and state text fallback.
- Transcribing/sending: progress line rather than extra pulsing elements.

Intent:
- Orient, focus, and wait.

Reduced-motion fallback:
- Static dialog/tray, static recording level, text status changes.

Risk:
- Medium. Call and voice surfaces already use attention motion. New work should first make existing loops respect reduced motion and pause when hidden.

### 11. AI Voice Interaction

Surface:
- `VoiceInteractionApp.tsx`
- `ai-voice-interaction/App.tsx`
- `ai-voice-interaction/Visualizer.tsx`
- `ai-voice-interaction/VoiceControls.tsx`
- `ai-voice-interaction/TopBar.tsx`

Recommended motion:
- Do not add new decorative motion in the first pass.
- Harden reduced-motion behavior across visualizer, ripples, background lines, transcript transitions, and drawer transitions.
- Respect `disableShaders` and `enableAnimations` where the app exposes them.
- Add a static visualizer poster state and state-color changes for reduced motion.

Intent:
- Accessibility hardening before polish.

Reduced-motion fallback:
- Static visual state, no continuous loop, no ripple, no animated background.

Risk:
- High if expanded before hardening. This is already the most animated Chat surface.

### 12. Settings, Outreach, And Secondary Panels

Surface:
- `SettingsPanel.tsx`
- `OutreachWorkspacePanel.tsx`
- Secondary integration cards and status blocks.

Recommended motion:
- Save/sync/connected state confirmation through short color/icon transitions.
- Error and disabled states should remain text-first and static.
- Avoid animated preference toggles until shell-owned settings behavior is fully verified in Chat.

Intent:
- Confirm.

Reduced-motion fallback:
- Static icon/text state change.

Risk:
- Low. These are lower-priority than core chat, inbox, and panel motion.

## Avoid Or Postpone

- Do not target `chat_components/figma-chat/*` for default-route micro animations unless the prototype route is explicitly in scope.
- Do not add parent-level list animation to the virtualized message thread in `ChatArea.tsx`.
- Do not animate row height or list order in dense inbox/sidebar lists without focused browser proof.
- Do not add more continuous animation to AI voice surfaces before reduced-motion hardening.
- Do not use motion as the only signal for unread, success, error, recording, or connection state.
- Do not delay route content, composer input, or message send actions for animation.
- Do not introduce a new animation package; use existing `motion/react`, shared primitives, and CSS tokens.

## Recommended Implementation Slices

1. Standardize low-risk entry/exit motion:
   - Header search panel
   - Notification dialog
   - Toasts
   - Banner stack
   - Desktop context-panel content swaps

2. Add confirmation cues in active work surfaces:
   - Inbox filter active state
   - Conversation row selected state
   - Unread and queued-send badges
   - Message copy/retry/send-status chips
   - Pending attachment add/upload/error states

3. Clean up composer and assistant guidance:
   - Replace ad hoc `animate-in` classes with shared primitives or token CSS
   - Cap suggestion stagger to the first few items
   - Add pre-send checklist and polish-tool confirmations

4. Harden real-time media surfaces:
   - Call tray and WebRTC prompt entry/exit
   - Reduced-motion handling for `animate-pulse` and `animate-ping`
   - Static waveform/visualizer fallback
   - Pause or disable continuous loops when surfaces are hidden

5. Only after that, consider richer AI voice polish:
   - Transcript transitions
   - Control drawer transitions
   - Static or low-motion visualizer states

## Verification Plan For Future Code Changes

- Run `bun run --cwd apps/chat-app/src/app check-types` after JS/TS changes.
- Run existing Chat tests or targeted Playwright checks for surfaces touched by the change.
- Exercise desktop and narrow viewport states for sidebar, context panels, composer, and call sheets.
- Verify keyboard navigation and focus behavior for search, notification dialogs, composer suggestions, and slideouts.
- Verify reduced motion with OS/browser preference enabled.
- If design-system motion contracts change, run the motion-system validation lane rather than only app-local checks.

