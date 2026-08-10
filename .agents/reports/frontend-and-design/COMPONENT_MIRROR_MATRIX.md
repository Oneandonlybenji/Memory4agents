# Per-App Component → Design-System Mirror Matrix

Inventory of first-party UI components (`.tsx`) per app, classified by their
relationship to the shared design system (`@wa-aas/ui-kit` mirror + the
`@wa-aas/{app-shell,workspace-ui,public-ui,ui}` platform packages).

## Refresh command

- `node design_system/scripts/generate-app-component-mirror-matrix.mjs`

## Definitions

- **component** vs **app surface** — promotion buckets below are counted over *reusable components* only. Page/route surfaces (files in a `pages/`/`*_pages/` tree) and Next.js route entry files (`layout`/`page`/`loading`/`error`/`global-error`/`not-found`/`template`/`default`) are app destinations, **not** design-system candidates; they are tallied separately as **App surfaces**.
- **consumed** — component imports a shared DS package. Already pulling from the design system.
- **promoted** — component path already exists in the `@wa-aas/ui-kit` mirror (`design_system/base/mirrored-components/apps/**`). In the DS *supply*; the app still owns its local copy.
- **handrolled** — neither. A local component with no DS backing → **promotion candidate** (this is the "what isn't in the design system" column).
- Note: the classifier is import-based and cannot see *transitive* backing — a thin app wrapper that delegates to a DS-backed local component still reads as `handrolled`.

## Scope & exclusions

- Scope: `.tsx` UI components under `apps/<app>/`. Non-component `.ts` (config, data, hooks, types) excluded.
- Excluded as non-DS-candidate trees: `sandbox-apps/`, `templates/`, `roadmap/`, `game/game/` (demo content), `desktop/` (native prototype), `content/email-templates/` (react-email), `app-shell-app/platform/` (in-app compat copies of the DS packages), plus `node_modules/`, `.next/`, `.turbo/`, `dist/`, `build/`.
- Excluded file kinds: `*.test.*`, `*.spec.*`, `*.stories.*`, `*.fixture(s).*`, `*.d.ts`.
- Excluded: pure re-export barrels/bridges (every code line is `export … from "…"`) — compat shims, not independent components (CRM/sandbox bridge their `src/app/*_components` to the real root this way).
- App shell: `apps/app-shell-app` is the registered shell in `module-catalog.yml` (not `app-shell-next`), so only it is listed.
- Mirror canonical files (sanity anchor vs `check-drift`): 365 `.ts/.tsx` paths.

## Summary — adoption per app

Promotion buckets (consumed/promoted/handrolled) and percentages are over
**reusable components** only. **App surfaces** (pages/route + framework files)
are shown as a separate, non-candidate tally.

| App | Components | consumed | promoted | handrolled | DS-backed % | handrolled % | App surfaces |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Creative | 197 | 61 | 66 | 70 | 64% | 36% | 57 |
| Chat | 88 | 19 | 24 | 45 | 49% | 51% | 23 |
| Product | 53 | 23 | 0 | 30 | 43% | 57% | 64 |
| App Shell | 201 | 35 | 153 | 13 | 94% | 6% | 476 |
| Finance | 24 | 16 | 0 | 8 | 67% | 33% | 32 |
| Legal | 6 | 5 | 0 | 1 | 83% | 17% | 12 |
| CRM | 0 | 0 | 0 | 0 | — | — | 0 |
| Customer Success | 0 | 0 | 0 | 0 | — | — | 0 |
| Game | 0 | 0 | 0 | 0 | — | — | 0 |
| Project Management | 0 | 0 | 0 | 0 | — | — | 0 |
| Tech | 0 | 0 | 0 | 0 | — | — | 0 |

| Totals | Components | consumed | promoted | handrolled | DS-backed % | handrolled % | App surfaces |
| --- | --- | --- | --- | --- | --- | --- | --- |
| All apps | 569 | 159 | 243 | 167 | 71% | 29% | 664 |

## Per-app handrolled components (promotion backlog)

Each table lists the `handrolled` components for an app — local UI with no
design-system backing. These are the candidates to promote into `@wa-aas/ui-kit`
(or an existing platform package) so apps can consume instead of re-implement.

### App Shell (`apps/app-shell-app`)

201 components — consumed 35, promoted 153, **handrolled 13** (plus 476 app surfaces, not candidates).

| Component | Path |
| --- | --- |
| App.tsx | apps/app-shell-app/mobile-app/src/app/src/App.tsx |
| OnboardingMilestoneLink.tsx | apps/app-shell-app/src/app-shell/onboarding/OnboardingMilestoneLink.tsx |
| WorkspaceWelcomeCard.tsx | apps/app-shell-app/src/app-shell/onboarding/WorkspaceWelcomeCard.tsx |
| dashboard-drilldown-link.tsx | apps/app-shell-app/src/app/dashboards/dashboard-drilldown-link.tsx |
| PreloadResources.tsx | apps/app-shell-app/src/sandbox/sandbox_components/PreloadResources.tsx |
| AblyContext.tsx | apps/app-shell-app/src/sandbox/src/contexts/AblyContext.tsx |
| AppModeContext.tsx | apps/app-shell-app/src/sandbox/src/contexts/AppModeContext.tsx |
| SandboxChromeContext.tsx | apps/app-shell-app/src/sandbox/src/contexts/SandboxChromeContext.tsx |
| ThemeContext.tsx | apps/app-shell-app/src/sandbox/src/contexts/ThemeContext.tsx |
| MicroAppMetricCard.tsx | apps/app-shell-app/src/sandbox/src/micro-apps/_micro-app-kit/MicroAppMetricCard.tsx |
| MicroAppPanel.tsx | apps/app-shell-app/src/sandbox/src/micro-apps/_micro-app-kit/MicroAppPanel.tsx |
| MicroAppToolbar.tsx | apps/app-shell-app/src/sandbox/src/micro-apps/_micro-app-kit/MicroAppToolbar.tsx |
| sandbox-toast.tsx | apps/app-shell-app/src/sandbox/src/notifications/sandbox-toast.tsx |

### Chat (`apps/chat-app`)

88 components — consumed 19, promoted 24, **handrolled 45** (plus 23 app surfaces, not candidates).

| Component | Path |
| --- | --- |
| ActionDropdown.tsx | apps/chat-app/chat_components/ActionDropdown.tsx |
| AgentHomeView.tsx | apps/chat-app/chat_components/AgentHomeView.tsx |
| AssistantPanel.tsx | apps/chat-app/chat_components/AssistantPanel.tsx |
| CallStatusTray.tsx | apps/chat-app/chat_components/CallStatusTray.tsx |
| CallTranscriptModal.tsx | apps/chat-app/chat_components/CallTranscriptModal.tsx |
| ChannelInfoPanel.tsx | apps/chat-app/chat_components/ChannelInfoPanel.tsx |
| ChatAppErrorBoundary.tsx | apps/chat-app/chat_components/ChatAppErrorBoundary.tsx |
| ChatArea.tsx | apps/chat-app/chat_components/ChatArea.tsx |
| ChatBannerStack.tsx | apps/chat-app/chat_components/ChatBannerStack.tsx |
| ChatListPanelLoadingState.tsx | apps/chat-app/chat_components/ChatListPanelLoadingState.tsx |
| ChatbotConversationControlPanel.tsx | apps/chat-app/chat_components/ChatbotConversationControlPanel.tsx |
| CoachingPanel.tsx | apps/chat-app/chat_components/CoachingPanel.tsx |
| ContactInfoPanel.tsx | apps/chat-app/chat_components/ContactInfoPanel.tsx |
| EmojiPicker.tsx | apps/chat-app/chat_components/EmojiPicker.tsx |
| EntityInfoPanel.tsx | apps/chat-app/chat_components/EntityInfoPanel.tsx |
| FileAttachmentModal.tsx | apps/chat-app/chat_components/FileAttachmentModal.tsx |
| GuidanceTipBanner.tsx | apps/chat-app/chat_components/GuidanceTipBanner.tsx |
| InboxOwnerWatchlist.tsx | apps/chat-app/chat_components/InboxOwnerWatchlist.tsx |
| InboxPanel.tsx | apps/chat-app/chat_components/InboxPanel.tsx |
| InboxView.tsx | apps/chat-app/chat_components/InboxView.tsx |
| MessageBubble.tsx | apps/chat-app/chat_components/MessageBubble.tsx |
| OutreachWorkspacePanel.tsx | apps/chat-app/chat_components/OutreachWorkspacePanel.tsx |
| PhoneDialerPanel.tsx | apps/chat-app/chat_components/PhoneDialerPanel.tsx |
| ProjectInboxChatDock.tsx | apps/chat-app/chat_components/ProjectInboxChatDock.tsx |
| ProjectInboxQueue.tsx | apps/chat-app/chat_components/ProjectInboxQueue.tsx |
| ProjectPanel.tsx | apps/chat-app/chat_components/ProjectPanel.tsx |
| QuickRepliesPanel.tsx | apps/chat-app/chat_components/QuickRepliesPanel.tsx |
| RevenueInboxCallout.tsx | apps/chat-app/chat_components/RevenueInboxCallout.tsx |
| ScheduleMeetingPanel.tsx | apps/chat-app/chat_components/ScheduleMeetingPanel.tsx |
| SettingsPanel.tsx | apps/chat-app/chat_components/SettingsPanel.tsx |
| Skeletons.tsx | apps/chat-app/chat_components/Skeletons.tsx |
| SlideOutPanel.tsx | apps/chat-app/chat_components/SlideOutPanel.tsx |
| TechCliComposer.tsx | apps/chat-app/chat_components/TechCliComposer.tsx |
| VideoImagePanel.tsx | apps/chat-app/chat_components/VideoImagePanel.tsx |
| VoiceMessagePanel.tsx | apps/chat-app/chat_components/VoiceMessagePanel.tsx |
| WatchChannelList.tsx | apps/chat-app/chat_components/WatchChannelList.tsx |
| WatchChatView.tsx | apps/chat-app/chat_components/WatchChatView.tsx |
| NextApp.tsx | apps/chat-app/chat_components/ai-voice-interaction/NextApp.tsx |
| Screen3.tsx | apps/chat-app/chat_components/ai-voice-interaction/imports/Screen3.tsx |
| AblyChatContext.tsx | apps/chat-app/src/app/contexts/AblyChatContext.tsx |
| useChatDirectoryData.tsx | apps/chat-app/src/app/hooks/useChatDirectoryData.tsx |
| chatAppPanels.tsx | apps/chat-app/src/app/logic/chatAppPanels.tsx |
| managerCoaching.tsx | apps/chat-app/src/app/logic/managerCoaching.tsx |
| chat-toast.tsx | apps/chat-app/src/app/notifications/chat-toast.tsx |
| research-description.tsx | apps/chat-app/src/app/utils/research-description.tsx |

### Creative (`apps/creative-app`)

197 components — consumed 61, promoted 66, **handrolled 70** (plus 57 app surfaces, not candidates).

| Component | Path |
| --- | --- |
| App.tsx | apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/App.tsx |
| NextApp.tsx | apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/NextApp.tsx |
| ImageWithFallback.tsx | apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/figma/ImageWithFallback.tsx |
| NextApp.tsx | apps/creative-app/XX.&5. Creative Management - Plugin - Video/src/app/NextApp.tsx |
| ImageWithFallback.tsx | apps/creative-app/XX.&5. Creative Management - Plugin - Video/src/app/components/figma/ImageWithFallback.tsx |
| BuilderContext.browser-entry.tsx | apps/creative-app/browser-smoke/BuilderContext.browser-entry.tsx |
| BuilderExportRuntime.browser-entry.tsx | apps/creative-app/browser-smoke/BuilderExportRuntime.browser-entry.tsx |
| BuilderPaletteDrag.browser-entry.tsx | apps/creative-app/browser-smoke/BuilderPaletteDrag.browser-entry.tsx |
| BuilderPublicParity.browser-entry.tsx | apps/creative-app/browser-smoke/BuilderPublicParity.browser-entry.tsx |
| ApiAccess.tsx | apps/creative-app/creative_components/ApiAccess.tsx |
| AudienceBuilder.tsx | apps/creative-app/creative_components/AudienceBuilder.tsx |
| CampaignDetail.tsx | apps/creative-app/creative_components/CampaignDetail.tsx |
| CreativeSurfaceStatusNotice.tsx | apps/creative-app/creative_components/CreativeSurfaceStatusNotice.tsx |
| TeamManagement.tsx | apps/creative-app/creative_components/TeamManagement.tsx |
| AssetLibraryFilters.tsx | apps/creative-app/creative_components/asset_components/AssetLibraryFilters.tsx |
| AssetPreview.tsx | apps/creative-app/creative_components/asset_components/AssetPreview.tsx |
| AssetStatsCards.tsx | apps/creative-app/creative_components/asset_components/AssetStatsCards.tsx |
| AttributePickers.tsx | apps/creative-app/creative_components/audience-builder/AttributePickers.tsx |
| AudienceBuilderHeader.tsx | apps/creative-app/creative_components/audience-builder/AudienceBuilderHeader.tsx |
| AudienceBuilderTabs.tsx | apps/creative-app/creative_components/audience-builder/AudienceBuilderTabs.tsx |
| AudienceNameField.tsx | apps/creative-app/creative_components/audience-builder/AudienceNameField.tsx |
| EstimatePanel.tsx | apps/creative-app/creative_components/audience-builder/EstimatePanel.tsx |
| ForecastPanel.tsx | apps/creative-app/creative_components/audience-builder/ForecastPanel.tsx |
| LogicToggle.tsx | apps/creative-app/creative_components/audience-builder/LogicToggle.tsx |
| LookalikeBuilderPanel.tsx | apps/creative-app/creative_components/audience-builder/LookalikeBuilderPanel.tsx |
| OverlapAnalysisPanel.tsx | apps/creative-app/creative_components/audience-builder/OverlapAnalysisPanel.tsx |
| RulePill.tsx | apps/creative-app/creative_components/audience-builder/RulePill.tsx |
| RulesEditor.tsx | apps/creative-app/creative_components/audience-builder/RulesEditor.tsx |
| SegmentSummary.tsx | apps/creative-app/creative_components/audience-builder/SegmentSummary.tsx |
| VennDiagram.tsx | apps/creative-app/creative_components/audience-builder/VennDiagram.tsx |
| CampaignAbTestsTab.tsx | apps/creative-app/creative_components/campaign-detail/CampaignAbTestsTab.tsx |
| CampaignActivityTab.tsx | apps/creative-app/creative_components/campaign-detail/CampaignActivityTab.tsx |
| CampaignAdGroupsTab.tsx | apps/creative-app/creative_components/campaign-detail/CampaignAdGroupsTab.tsx |
| CampaignBudgetProgress.tsx | apps/creative-app/creative_components/campaign-detail/CampaignBudgetProgress.tsx |
| CampaignDetailHeader.tsx | apps/creative-app/creative_components/campaign-detail/CampaignDetailHeader.tsx |
| CampaignDetailTabs.tsx | apps/creative-app/creative_components/campaign-detail/CampaignDetailTabs.tsx |
| CampaignKpiCard.tsx | apps/creative-app/creative_components/campaign-detail/CampaignKpiCard.tsx |
| creative-data.tsx | apps/creative-app/creative_components/creative-data.tsx |
| creative-toast.tsx | apps/creative-app/creative_components/creative-toast.tsx |
| CreativeBulkActionsBar.tsx | apps/creative-app/creative_components/creative_components/CreativeBulkActionsBar.tsx |
| CreativeCardGrid.tsx | apps/creative-app/creative_components/creative_components/CreativeCardGrid.tsx |
| CreativeEmptyState.tsx | apps/creative-app/creative_components/creative_components/CreativeEmptyState.tsx |
| CreativeLibraryHeader.tsx | apps/creative-app/creative_components/creative_components/CreativeLibraryHeader.tsx |
| CreativeLibrarySections.tsx | apps/creative-app/creative_components/creative_components/CreativeLibrarySections.tsx |
| CreativeLibraryToolbar.tsx | apps/creative-app/creative_components/creative_components/CreativeLibraryToolbar.tsx |
| CreativeListTable.tsx | apps/creative-app/creative_components/creative_components/CreativeListTable.tsx |
| CreativePreview.tsx | apps/creative-app/creative_components/creative_components/CreativePreview.tsx |
| CreativeSavedViewsBar.tsx | apps/creative-app/creative_components/creative_components/CreativeSavedViewsBar.tsx |
| CreativeStudioPreviewTab.tsx | apps/creative-app/creative_components/creative_components/CreativeStudioPreviewTab.tsx |
| CreativeStudioSpecsTab.tsx | apps/creative-app/creative_components/creative_components/CreativeStudioSpecsTab.tsx |
| CreativeStudioUploadTab.tsx | apps/creative-app/creative_components/creative_components/CreativeStudioUploadTab.tsx |
| date-range-context.tsx | apps/creative-app/creative_components/date-range-context.tsx |
| skeleton-loaders.tsx | apps/creative-app/creative_components/skeleton-loaders.tsx |
| AudienceStep.tsx | apps/creative-app/creative_components/wizard-steps/AudienceStep.tsx |
| BudgetScheduleStep.tsx | apps/creative-app/creative_components/wizard-steps/BudgetScheduleStep.tsx |
| CreativeStep.tsx | apps/creative-app/creative_components/wizard-steps/CreativeStep.tsx |
| ObjectiveStep.tsx | apps/creative-app/creative_components/wizard-steps/ObjectiveStep.tsx |
| PlacementStep.tsx | apps/creative-app/creative_components/wizard-steps/PlacementStep.tsx |
| ReviewStep.tsx | apps/creative-app/creative_components/wizard-steps/ReviewStep.tsx |
| provider.tsx | apps/creative-app/src/app/data/creative-runtime/provider.tsx |
| CreativeBuilderPage.tsx | apps/creative-app/src/app/features/creative-builder/CreativeBuilderPage.tsx |
| hook-test-page.tsx | apps/creative-app/src/app/features/creatives/hook-testing/hook-test-page.tsx |
| studio-page.tsx | apps/creative-app/src/app/features/creatives/studio-page.tsx |
| EmailBuilder.tsx | apps/creative-app/src/app/features/email-builder/EmailBuilder.tsx |
| Inspector.tsx | apps/creative-app/src/app/features/email-builder/Inspector.tsx |
| SendDialog.tsx | apps/creative-app/src/app/features/email-builder/SendDialog.tsx |
| RecreateLibraryPage.tsx | apps/creative-app/src/app/features/recreate/RecreateLibraryPage.tsx |
| wave-three-shared.tsx | apps/creative-app/src/app/features/sales/wave-three-shared.tsx |
| wave-two-shared.tsx | apps/creative-app/src/app/features/sales/wave-two-shared.tsx |
| CreativeVideoEditorPage.tsx | apps/creative-app/src/app/features/video-editor/CreativeVideoEditorPage.tsx |

### CRM (`apps/crm-tool`)

0 components — consumed 0, promoted 0, **handrolled 0** (plus 0 app surfaces, not candidates).

_No handrolled components in scope._

### Customer Success (`apps/customer-success`)

0 components — consumed 0, promoted 0, **handrolled 0** (plus 0 app surfaces, not candidates).

_No handrolled components in scope._

### Finance (`apps/finance-app`)

24 components — consumed 16, promoted 0, **handrolled 8** (plus 32 app surfaces, not candidates).

| Component | Path |
| --- | --- |
| sandbox-layout.tsx | apps/finance-app/src/app/compat/sandbox-layout.tsx |
| sandbox-theme-context.tsx | apps/finance-app/src/app/compat/sandbox-theme-context.tsx |
| animations.tsx | apps/finance-app/src/app/finance_components/animations.tsx |
| date-range-context.tsx | apps/finance-app/src/app/finance_components/date-range-context.tsx |
| date-range-selector.tsx | apps/finance-app/src/app/finance_components/date-range-selector.tsx |
| finance-workspace-context.tsx | apps/finance-app/src/app/finance_components/finance-workspace-context.tsx |
| migrated-page-frame.tsx | apps/finance-app/src/app/finance_components/migrated-page-frame.tsx |
| finance-toast-bridge.tsx | apps/finance-app/src/app/notifications/finance-toast-bridge.tsx |

### Game (`apps/game`)

0 components — consumed 0, promoted 0, **handrolled 0** (plus 0 app surfaces, not candidates).

_No handrolled components in scope._

### Legal (`apps/legal-app`)

6 components — consumed 5, promoted 0, **handrolled 1** (plus 12 app surfaces, not candidates).

| Component | Path |
| --- | --- |
| legal-toast.tsx | apps/legal-app/legal_components/legal-toast.tsx |

### Product (`apps/product-app`)

53 components — consumed 23, promoted 0, **handrolled 30** (plus 64 app surfaces, not candidates).

| Component | Path |
| --- | --- |
| AIAssistant.tsx | apps/product-app/product_components/offer-management/AIAssistant.tsx |
| AdvancedFilters.tsx | apps/product-app/product_components/offer-management/AdvancedFilters.tsx |
| ApprovalWorkflow.tsx | apps/product-app/product_components/offer-management/ApprovalWorkflow.tsx |
| AssetLibrary.tsx | apps/product-app/product_components/offer-management/AssetLibrary.tsx |
| BrandsManager.tsx | apps/product-app/product_components/offer-management/BrandsManager.tsx |
| BulkActionsToolbar.tsx | apps/product-app/product_components/offer-management/BulkActionsToolbar.tsx |
| CalendarListView.tsx | apps/product-app/product_components/offer-management/CalendarListView.tsx |
| CalendarTimelineView.tsx | apps/product-app/product_components/offer-management/CalendarTimelineView.tsx |
| CalendarViewSwitcher.tsx | apps/product-app/product_components/offer-management/CalendarViewSwitcher.tsx |
| CalendarWeekView.tsx | apps/product-app/product_components/offer-management/CalendarWeekView.tsx |
| CampaignManager.tsx | apps/product-app/product_components/offer-management/CampaignManager.tsx |
| CommentsPanel.tsx | apps/product-app/product_components/offer-management/CommentsPanel.tsx |
| ContentCalendar.tsx | apps/product-app/product_components/offer-management/ContentCalendar.tsx |
| EmptyState.tsx | apps/product-app/product_components/offer-management/EmptyState.tsx |
| LocationsManager.tsx | apps/product-app/product_components/offer-management/LocationsManager.tsx |
| NicheManager.tsx | apps/product-app/product_components/offer-management/NicheManager.tsx |
| NotificationsPanel.tsx | apps/product-app/product_components/offer-management/NotificationsPanel.tsx |
| ProductsManager.tsx | apps/product-app/product_components/offer-management/ProductsManager.tsx |
| ServicesManager.tsx | apps/product-app/product_components/offer-management/ServicesManager.tsx |
| TeamManager.tsx | apps/product-app/product_components/offer-management/TeamManager.tsx |
| metric-card.tsx | apps/product-app/product_components/tracking-app/metric-card.tsx |
| page-header.tsx | apps/product-app/product_components/tracking-app/page-header.tsx |
| sidebar.tsx | apps/product-app/product_components/tracking-app/sidebar.tsx |
| ProductPageFrame.tsx | apps/product-app/src/app/product_components/ProductPageFrame.tsx |
| routes.tsx | apps/product-app/src/app/routes.tsx |
| NextApp.tsx | apps/product-app/src/app/standalone-imports/offer-creation/NextApp.tsx |
| App.tsx | apps/product-app/src/app/standalone-imports/offer-management/App.tsx |
| NextApp.tsx | apps/product-app/src/app/standalone-imports/offer-management/NextApp.tsx |
| App.tsx | apps/product-app/src/app/standalone-imports/tracking-app/App.tsx |
| NextApp.tsx | apps/product-app/src/app/standalone-imports/tracking-app/NextApp.tsx |

### Project Management (`apps/project-management`)

0 components — consumed 0, promoted 0, **handrolled 0** (plus 0 app surfaces, not candidates).

_No handrolled components in scope._

### Tech (`apps/tech`)

0 components — consumed 0, promoted 0, **handrolled 0** (plus 0 app surfaces, not candidates).

_No handrolled components in scope._

## Next step (not built into this matrix)

This matrix classifies by DS backing, not by cross-app *duplication*. The
highest-value promotion signal is the same component (e.g. a Modal/Card/DataTable)
reimplemented as `handrolled` in several apps — semantic dedup across the
`handrolled` lists above. Recommend a follow-up pass to cluster handrolled
components by name/shape across apps and rank promotion targets by reuse count.
