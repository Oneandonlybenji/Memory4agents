# Chat Panel And Composer Review Checklist

Created: 2026-06-22
Scope: close the review findings for the Chat app panels and chat composer box.

Primary source surfaces:
- `apps/chat-app/chat_components/ChatArea.tsx`
- `apps/chat-app/src/app/hooks/useMessageComposer.ts`
- `apps/chat-app/chat_components/FileAttachmentModal.tsx`
- `apps/chat-app/chat_components/QuickRepliesPanel.tsx`
- `apps/chat-app/src/features/crm/shared/liveCrmData.ts`
- `apps/chat-app/src/features/crm/shared/components/CrmEntityPanelShell.tsx`

## Checklist

- [x] Guard in-flight attachment uploads so a completed upload cannot attach to a different conversation draft after `draftKey` changes.
- [x] Clear stale attachment upload/error state when the composer moves to a new draft.
- [x] Guard in-flight LLM agentic suggestions so a completed request cannot repopulate suggestions for a different conversation.
- [x] Keep mention and slash-command suggestions available when only emoji suggestions are disabled.
- [x] Surface live CRM fetch failures inside CRM entity panels instead of silently falling back to empty/fallback lists.
- [x] Make the Quick Replies modal viewport-bounded and internally scrollable for live template volume.
- [x] Prevent browser default file-drop behavior even while the attachment modal is already uploading/submitting.
- [x] Add focused regression coverage for the composer suggestion and stale async guards plus live CRM error selection.
- [x] Run Chat app tests.
- [x] Run Chat app type check.
- [x] Recheck local backend live-data endpoints if available, or record the current blocker separately from source/test completion.

## Completion Evidence

- Source fixes:
  - `apps/chat-app/src/app/hooks/useMessageComposer.ts`
  - `apps/chat-app/src/app/hooks/messageComposerSuggestions.ts`
  - `apps/chat-app/chat_components/ChatArea.tsx`
  - `apps/chat-app/chat_components/FileAttachmentModal.tsx`
  - `apps/chat-app/chat_components/QuickRepliesPanel.tsx`
  - `apps/chat-app/src/app/logic/chatCrmPanelSelection.ts`
  - `apps/chat-app/src/features/crm/shared/liveCrmData.ts`
  - `apps/chat-app/src/features/crm/shared/components/CrmEntityPanelShell.tsx`
  - `apps/chat-app/src/features/crm/*/Panel.tsx`
  - `apps/chat-app/src/features/crm/*/hooks/use*PanelModel.ts`
- Regression tests:
  - `apps/chat-app/src/app/hooks/useMessageComposer.test.ts`
  - `apps/chat-app/src/app/logic/chatCrmPanelSelection.test.ts`
- Verification:
  - `bun run --cwd apps/chat-app/src/app test` -> 259 pass, 0 fail.
  - `timeout 180 bun run --cwd apps/chat-app/src/app check-types` -> passed.
  - `git diff --check -- ...` on touched Chat/checklist paths -> passed.
- Live-data proof boundary:
  - `curl --max-time 2 --include --silent --show-error http://127.0.0.1:8080/backend/session/check` -> `Recv failure: Connection reset by peer`.
  - `curl --max-time 2 --include --silent --show-error http://127.0.0.1:8080/backend/crm` -> `Recv failure: Connection reset by peer`.
  - `docker logs --tail 60 wa-aas-backend` showed backend startup still compiling Gradle/Kotlin tasks through `chat-gateway:dev` (`:kspKotlin` in progress), so live endpoint proof is blocked by backend readiness, not by the completed Chat source/test rows.

## Follow-up: Talking panel spacing pass

- [x] Tune talking-panel spacing for `WatchChannelList.tsx` and `WatchChatView.tsx` (mobile + desktop touch rhythm).
- [x] Tune talking-panel composer density and spacing for `TechCliComposer.tsx`.
- [x] Tune message bubble density map spacing in `MessageBubble.tsx`.
- [x] Tune quick replies modal spacing in `QuickRepliesPanel.tsx` to improve mobile and desktop rhythm.
- [ ] Capture before/after evidence for desktop and mobile at a chat route using screenshots after this spacing pass.
