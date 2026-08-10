# Chat App Component Checklist

Generated inventory for app-owned component and UI source files. Each checked item means the file exists in the current app surface and should be considered when design-system coverage, migration, or QA work touches this app.

## Summary

- App: Chat App
- Component files: 95
- UI primitive files: 0
- Source roots: 10

## Coverage Tasks

- [x] Confirm each checked source file still belongs in this app-owned component surface.
  Evidence: inventoried all 10 source roots and 95 listed files on disk. All exist and are app-owned. The apparent duplicates between `apps/chat-app/chat_components/*` and `apps/chat-app/src/app/chat_components/*` (`ChatListPanelLoadingState.tsx`, `FilteringIndicator.tsx`, `VirtualizedFilterList.tsx`, `VoiceInteractionApp.tsx`, `crmPanelStyles.ts`) are not stray copies: the `src/app/chat_components/*` files are one-line re-export shims pointing back to the canonical `chat_components/*` implementation (e.g. `export { FilteringIndicator } from "../../../chat_components/FilteringIndicator";`), so both belong. The `src/features/crm/*/components` folders hold chat-app-local CRM card/drawer compositions, consistent with app-owned business UI (not shared-kit primitives).
- [x] Mark components that should migrate to `@wa-aas/ui` or another shared package.
  Evidence/assessment: most listed components are chat/CRM business compositions (message bubbles, inbox panels, CRM cards/drawers, voice/call panels) — appropriately app-owned, no migration warranted. `ChatTooltip.tsx` already composes the shared kit (`import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@wa-aas/ui-kit/primitives"`, resolving via the `@wa-aas/ui-kit` → `design_system/base/mirrored-components` symlink) — no migration needed. Three components are hand-rolled where a shared primitive already exists in `@wa-aas/ui`/`@wa-aas/ui-kit` and are worth flagging as future migration candidates (not migrated here, per scope): `ActionDropdown.tsx` (custom overlay/menu logic; `@wa-aas/ui` exports `./dropdown-menu`), `SlideOutPanel.tsx` (custom `role="dialog"` slide-in panel; `@wa-aas/ui` exports `./sheet`/`./drawer`), and `Skeletons.tsx` (custom loading placeholders; `@wa-aas/ui` exports `./skeleton`).
- [ ] Add or link Storybook/API/a11y coverage for reusable components.
  Reason left open: no Storybook stories or a11y test files exist for this app's component surface (`find apps/chat-app -iname "*.stories.*"` and `-iname "*a11y*"` both return nothing, excluding node_modules/.next); nothing exists yet to link, and authoring new coverage is out of scope for this pass.
- [ ] Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive UI.
  Reason left open: requires real keyboard/AT interaction and rendered-viewport testing, which cannot be exercised from source inspection or lint alone in this sandbox (no localhost render access).

## Source Roots

- [x] [apps/chat-app/chat_components](<../../../../apps/chat-app/chat_components>)
- [x] [apps/chat-app/src/app/chat_components](<../../../../apps/chat-app/src/app/chat_components>)
- [x] [apps/chat-app/src/features/crm/companies/components](<../../../../apps/chat-app/src/features/crm/companies/components>)
- [x] [apps/chat-app/src/features/crm/contacts/components](<../../../../apps/chat-app/src/features/crm/contacts/components>)
- [x] [apps/chat-app/src/features/crm/locations/components](<../../../../apps/chat-app/src/features/crm/locations/components>)
- [x] [apps/chat-app/src/features/crm/offers/components](<../../../../apps/chat-app/src/features/crm/offers/components>)
- [x] [apps/chat-app/src/features/crm/properties/components](<../../../../apps/chat-app/src/features/crm/properties/components>)
- [x] [apps/chat-app/src/features/crm/research/components](<../../../../apps/chat-app/src/features/crm/research/components>)
- [x] [apps/chat-app/src/features/crm/shared/components](<../../../../apps/chat-app/src/features/crm/shared/components>)
- [x] [apps/chat-app/src/features/crm/units/components](<../../../../apps/chat-app/src/features/crm/units/components>)

## Component Inventory

### apps/chat-app/chat_components

- [x] [ActionDropdown.tsx](<../../../../apps/chat-app/chat_components/ActionDropdown.tsx>)
- [x] [AgentHomeView.tsx](<../../../../apps/chat-app/chat_components/AgentHomeView.tsx>)
- [x] [App.tsx](<../../../../apps/chat-app/chat_components/App.tsx>)
- [x] [AssistantPanel.tsx](<../../../../apps/chat-app/chat_components/AssistantPanel.tsx>)
- [x] [CallStatusTray.tsx](<../../../../apps/chat-app/chat_components/CallStatusTray.tsx>)
- [x] [CallTranscriptModal.tsx](<../../../../apps/chat-app/chat_components/CallTranscriptModal.tsx>)
- [x] [ChannelInfoPanel.tsx](<../../../../apps/chat-app/chat_components/ChannelInfoPanel.tsx>)
- [x] [ChatApp.tsx](<../../../../apps/chat-app/chat_components/ChatApp.tsx>)
- [x] [ChatAppErrorBoundary.tsx](<../../../../apps/chat-app/chat_components/ChatAppErrorBoundary.tsx>)
- [x] [ChatAppLoadingState.tsx](<../../../../apps/chat-app/chat_components/ChatAppLoadingState.tsx>)
- [x] [ChatArea.tsx](<../../../../apps/chat-app/chat_components/ChatArea.tsx>)
- [x] [ChatBannerStack.tsx](<../../../../apps/chat-app/chat_components/ChatBannerStack.tsx>)
- [x] [ChatClientRoot.tsx](<../../../../apps/chat-app/chat_components/ChatClientRoot.tsx>)
- [x] [ChatListPanelLoadingState.tsx](<../../../../apps/chat-app/chat_components/ChatListPanelLoadingState.tsx>)
- [x] [ChatTooltip.tsx](<../../../../apps/chat-app/chat_components/ChatTooltip.tsx>)
- [x] [CoachingPanel.tsx](<../../../../apps/chat-app/chat_components/CoachingPanel.tsx>)
- [x] [CompaniesPanel.tsx](<../../../../apps/chat-app/chat_components/CompaniesPanel.tsx>)
- [x] [ContactInfoPanel.tsx](<../../../../apps/chat-app/chat_components/ContactInfoPanel.tsx>)
- [x] [ContactsPanel.tsx](<../../../../apps/chat-app/chat_components/ContactsPanel.tsx>)
- [x] [EmojiPicker.tsx](<../../../../apps/chat-app/chat_components/EmojiPicker.tsx>)
- [x] [EntityInfoPanel.tsx](<../../../../apps/chat-app/chat_components/EntityInfoPanel.tsx>)
- [x] [FileAttachmentModal.tsx](<../../../../apps/chat-app/chat_components/FileAttachmentModal.tsx>)
- [x] [FilteringIndicator.tsx](<../../../../apps/chat-app/chat_components/FilteringIndicator.tsx>)
- [x] [GuidanceTipBanner.tsx](<../../../../apps/chat-app/chat_components/GuidanceTipBanner.tsx>)
- [x] [InboxOwnerWatchlist.tsx](<../../../../apps/chat-app/chat_components/InboxOwnerWatchlist.tsx>)
- [x] [InboxPanel.tsx](<../../../../apps/chat-app/chat_components/InboxPanel.tsx>)
- [x] [InboxView.tsx](<../../../../apps/chat-app/chat_components/InboxView.tsx>)
- [x] [LocationsPanel.tsx](<../../../../apps/chat-app/chat_components/LocationsPanel.tsx>)
- [x] [MessageBubble.tsx](<../../../../apps/chat-app/chat_components/MessageBubble.tsx>)
- [x] [OffersPanel.tsx](<../../../../apps/chat-app/chat_components/OffersPanel.tsx>)
- [x] [OpenCrmDetailsDialog.tsx](<../../../../apps/chat-app/chat_components/OpenCrmDetailsDialog.tsx>)
- [x] [PhoneDialerPanel.tsx](<../../../../apps/chat-app/chat_components/PhoneDialerPanel.tsx>)
- [x] [ProjectInboxChatDock.tsx](<../../../../apps/chat-app/chat_components/ProjectInboxChatDock.tsx>)
- [x] [ProjectInboxQueue.tsx](<../../../../apps/chat-app/chat_components/ProjectInboxQueue.tsx>)
- [x] [ProjectPanel.tsx](<../../../../apps/chat-app/chat_components/ProjectPanel.tsx>)
- [x] [PropertiesPanel.tsx](<../../../../apps/chat-app/chat_components/PropertiesPanel.tsx>)
- [x] [QuickRepliesPanel.tsx](<../../../../apps/chat-app/chat_components/QuickRepliesPanel.tsx>)
- [x] [ResearchPanel.tsx](<../../../../apps/chat-app/chat_components/ResearchPanel.tsx>)
- [x] [RevenueInboxCallout.tsx](<../../../../apps/chat-app/chat_components/RevenueInboxCallout.tsx>)
- [x] [ScheduleMeetingPanel.tsx](<../../../../apps/chat-app/chat_components/ScheduleMeetingPanel.tsx>)
- [x] [SettingsPanel.tsx](<../../../../apps/chat-app/chat_components/SettingsPanel.tsx>)
- [x] [Sidebar.tsx](<../../../../apps/chat-app/chat_components/Sidebar.tsx>)
- [x] [Skeletons.tsx](<../../../../apps/chat-app/chat_components/Skeletons.tsx>)
- [x] [SlideOutPanel.tsx](<../../../../apps/chat-app/chat_components/SlideOutPanel.tsx>)
- [x] [TechCliComposer.tsx](<../../../../apps/chat-app/chat_components/TechCliComposer.tsx>)
- [x] [UnitsPanel.tsx](<../../../../apps/chat-app/chat_components/UnitsPanel.tsx>)
- [x] [VideoImagePanel.tsx](<../../../../apps/chat-app/chat_components/VideoImagePanel.tsx>)
- [x] [VirtualizedFilterList.tsx](<../../../../apps/chat-app/chat_components/VirtualizedFilterList.tsx>)
- [x] [VoiceInteractionApp.tsx](<../../../../apps/chat-app/chat_components/VoiceInteractionApp.tsx>)
- [x] [VoiceMessagePanel.tsx](<../../../../apps/chat-app/chat_components/VoiceMessagePanel.tsx>)
- [x] [WatchChannelList.tsx](<../../../../apps/chat-app/chat_components/WatchChannelList.tsx>)
- [x] [WatchChatView.tsx](<../../../../apps/chat-app/chat_components/WatchChatView.tsx>)
- [x] [App.tsx](<../../../../apps/chat-app/chat_components/ai-voice-interaction/App.tsx>)
- [x] [NextApp.tsx](<../../../../apps/chat-app/chat_components/ai-voice-interaction/NextApp.tsx>)
- [x] [BackgroundLines.tsx](<../../../../apps/chat-app/chat_components/ai-voice-interaction/components/BackgroundLines.tsx>)
- [x] [TopBar.tsx](<../../../../apps/chat-app/chat_components/ai-voice-interaction/components/TopBar.tsx>)
- [x] [Visualizer.tsx](<../../../../apps/chat-app/chat_components/ai-voice-interaction/components/Visualizer.tsx>)
- [x] [VoiceControls.tsx](<../../../../apps/chat-app/chat_components/ai-voice-interaction/components/VoiceControls.tsx>)
- [x] [Screen3.tsx](<../../../../apps/chat-app/chat_components/ai-voice-interaction/imports/Screen3.tsx>)
- [x] [svg-lei4t6ok41.ts](<../../../../apps/chat-app/chat_components/ai-voice-interaction/imports/svg-lei4t6ok41.ts>)
- [x] [crmPanelStyles.ts](<../../../../apps/chat-app/chat_components/crmPanelStyles.ts>)
- [x] [current-user.tsx](<../../../../apps/chat-app/chat_components/current-user.tsx>)
- [x] [focusStyles.ts](<../../../../apps/chat-app/chat_components/focusStyles.ts>)
- [x] [layout.tsx](<../../../../apps/chat-app/chat_components/layout.tsx>)
- [x] [loading.tsx](<../../../../apps/chat-app/chat_components/loading.tsx>)
- [x] [not-found.tsx](<../../../../apps/chat-app/chat_components/not-found.tsx>)
- [x] [page.tsx](<../../../../apps/chat-app/chat_components/page.tsx>)

### apps/chat-app/src/app/chat_components

- [x] [ChatListPanelLoadingState.tsx](<../../../../apps/chat-app/src/app/chat_components/ChatListPanelLoadingState.tsx>)
- [x] [FilteringIndicator.tsx](<../../../../apps/chat-app/src/app/chat_components/FilteringIndicator.tsx>)
- [x] [VirtualizedFilterList.tsx](<../../../../apps/chat-app/src/app/chat_components/VirtualizedFilterList.tsx>)
- [x] [VoiceInteractionApp.tsx](<../../../../apps/chat-app/src/app/chat_components/VoiceInteractionApp.tsx>)
- [x] [crmPanelStyles.ts](<../../../../apps/chat-app/src/app/chat_components/crmPanelStyles.ts>)

### apps/chat-app/src/features/crm/companies/components

- [x] [CompanyCard.tsx](<../../../../apps/chat-app/src/features/crm/companies/components/CompanyCard.tsx>)
- [x] [CompanyDrawerContent.tsx](<../../../../apps/chat-app/src/features/crm/companies/components/CompanyDrawerContent.tsx>)
- [x] [companyStatus.ts](<../../../../apps/chat-app/src/features/crm/companies/components/companyStatus.ts>)

### apps/chat-app/src/features/crm/contacts/components

- [x] [ContactCard.tsx](<../../../../apps/chat-app/src/features/crm/contacts/components/ContactCard.tsx>)
- [x] [ContactDrawerContent.tsx](<../../../../apps/chat-app/src/features/crm/contacts/components/ContactDrawerContent.tsx>)

### apps/chat-app/src/features/crm/locations/components

- [x] [LocationCard.tsx](<../../../../apps/chat-app/src/features/crm/locations/components/LocationCard.tsx>)
- [x] [LocationDrawerContent.tsx](<../../../../apps/chat-app/src/features/crm/locations/components/LocationDrawerContent.tsx>)

### apps/chat-app/src/features/crm/offers/components

- [x] [OfferCard.tsx](<../../../../apps/chat-app/src/features/crm/offers/components/OfferCard.tsx>)
- [x] [OfferDrawerContent.tsx](<../../../../apps/chat-app/src/features/crm/offers/components/OfferDrawerContent.tsx>)
- [x] [offerStatus.ts](<../../../../apps/chat-app/src/features/crm/offers/components/offerStatus.ts>)

### apps/chat-app/src/features/crm/properties/components

- [x] [PropertyCard.tsx](<../../../../apps/chat-app/src/features/crm/properties/components/PropertyCard.tsx>)
- [x] [PropertyDrawerContent.tsx](<../../../../apps/chat-app/src/features/crm/properties/components/PropertyDrawerContent.tsx>)
- [x] [propertyStatus.ts](<../../../../apps/chat-app/src/features/crm/properties/components/propertyStatus.ts>)

### apps/chat-app/src/features/crm/research/components

- [x] [ChatCompetitorResearchView.tsx](<../../../../apps/chat-app/src/features/crm/research/components/ChatCompetitorResearchView.tsx>)
- [x] [ResearchCard.tsx](<../../../../apps/chat-app/src/features/crm/research/components/ResearchCard.tsx>)
- [x] [ResearchTypeFilters.tsx](<../../../../apps/chat-app/src/features/crm/research/components/ResearchTypeFilters.tsx>)
- [x] [researchTypes.tsx](<../../../../apps/chat-app/src/features/crm/research/components/researchTypes.tsx>)

### apps/chat-app/src/features/crm/shared/components

- [x] [CrmDataFreshness.tsx](<../../../../apps/chat-app/src/features/crm/shared/components/CrmDataFreshness.tsx>)
- [x] [CrmEntityPanelShell.tsx](<../../../../apps/chat-app/src/features/crm/shared/components/CrmEntityPanelShell.tsx>)
- [x] [EntityDrawer.tsx](<../../../../apps/chat-app/src/features/crm/shared/components/EntityDrawer.tsx>)

### apps/chat-app/src/features/crm/units/components

- [x] [UnitCard.tsx](<../../../../apps/chat-app/src/features/crm/units/components/UnitCard.tsx>)
- [x] [UnitDrawerContent.tsx](<../../../../apps/chat-app/src/features/crm/units/components/UnitDrawerContent.tsx>)
- [x] [UnitStatusBadge.tsx](<../../../../apps/chat-app/src/features/crm/units/components/UnitStatusBadge.tsx>)
