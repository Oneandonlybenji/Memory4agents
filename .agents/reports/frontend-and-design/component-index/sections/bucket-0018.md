<!-- bucket 0018 -->

#### apps/app-shell-app/src/sandbox/src/pages/giantstatbase

### GiantStatBasePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/giantstatbase/GiantStatBasePage.tsx`
- **Kind:** react
- **Purpose:** Sandbox demo page with a tabbed dashboard over 10 "Giant Stat Base" entity categories (performance metrics, analytics, revenue, traffic, etc.).
- **Props:** `none`
- **Variants/State:** local `activeTab` state via useState.
- **Uses:** Layout, Tabs, Card, Badge (ui-kit); getToolsLabSeedRecords.

### GiantStatBaseSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/giantstatbase/GiantStatBaseSchemaPage.tsx`
- **Kind:** react
- **Purpose:** Displays entity schema definitions (fields, types, required/completed flags, relationships) for the Giant Stat Base data model, with entity selection and completion progress.
- **Props:** `none`
- **Variants/State:** `EntitySchema[]` static data; selection + useMemo derived stats.
- **Uses:** Layout, Card, Badge, Button, Select, Progress (ui-kit); react-router-dom useNavigate.

#### apps/app-shell-app/src/sandbox/src/pages/inbox

### InboxActionsPanel
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxActionsPanel.tsx`
- **Kind:** react
- **Purpose:** Side panel rendering contextual action sections (overview, research, meeting, phone triggers) based on the active inbox thread/team member/channel/integration.
- **Props:** `{ activeThread: ChatThread | null; activeTeamMember: InboxTeamMember | null; activeChannel: InboxChannel | null; activeIntegration: InboxIntegration | null; isConnected: boolean; onOpenResearch: () => void; onOpenMeeting: () => void; onOpenPhone: () => void }`
- **Variants/State:** —
- **Uses:** ContextPanel, Badge (workspace-ui/ui-kit); InboxChannel/InboxIntegration/InboxTeamMember types.

### InboxDesktopShell
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxDesktopShell.tsx`
- **Kind:** react
- **Purpose:** Desktop layout shell for the sandbox inbox: composes conversation rail, message timeline/composer, thread header, and the actions panel.
- **Props:** `{ threads; activeThread; messages; typingParticipants; preferences; searchQuery; onSearchQueryChange; filter; onFilterChange; onSelectThread; composerValue; onComposerValueChange; onComposerSend; onComposerKeyDown; onComposerCompositionStart; onComposerCompositionEnd; isSending; isConnected; threadStatusLabel; activeTeamMember; activeChannel; activeIntegration; onOpenResearch; onOpenMeeting; onOpenPhone }` (chat + inbox types)
- **Variants/State:** —
- **Uses:** ChatShell, ConversationRail, MessageComposer, MessageTimeline, ThreadHeader (workspace-ui/chat); InboxActionsPanel; Badge.

### InboxMeetingDialog
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxMeetingDialog.tsx`
- **Kind:** react
- **Purpose:** Modal dialog to schedule a meeting (title, date, time, duration, type, location, notes, attendees) from an inbox thread.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void; suggestedAttendees?: string[] }`
- **Variants/State:** meetingType `"video" | "phone" | "in-person"`; multiple local form-field states; reset() helper.
- **Uses:** Dialog, Button, Calendar, Input, Label, ScrollArea, Select, Textarea (ui-kit); sandbox-toast.

### InboxMobileShell
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxMobileShell.tsx`
- **Kind:** react
- **Purpose:** Mobile-responsive layout shell for the sandbox inbox using a Sheet-based drawer nav plus timeline/composer.
- **Props:** same shape as `InboxDesktopShell` (threads, activeThread, messages, preferences, search/filter, composer handlers, connection status, active thread/member/channel/integration, dialog openers).
- **Variants/State:** local sheet-open state (useState).
- **Uses:** ConversationRail, MessageComposer, MessageTimeline, ThreadHeader (workspace-ui/chat); Sheet, Tabs, Badge, Button, Input (ui-kit); InboxActionsPanel.

### InboxResearchDialog
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/inbox/InboxResearchDialog.tsx`
- **Kind:** react
- **Purpose:** Modal with a search box over quick links and mock search results (KB, CRM, analytics) navigable within the inbox.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void }`
- **Variants/State:** `query` search state; filtered results via Array.filter.
- **Uses:** Dialog, Button, Input, ScrollArea (ui-kit); react-router-dom useNavigate.

### inbox.mock-data (module)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/inbox/inbox.mock-data.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Seed/mock data module for the sandbox inbox: thread-id helpers, participants, team members, channel folders, integrations, and seed messages.
- **Props:** `none` (exports functions/consts: channelThreadId, directThreadId, integrationThreadId, parseInboxThreadId, currentUserParticipant, teamMembers, channelFolders, integrations, seedMessages, getInboxParticipantById)
- **Variants/State:** —
- **Uses:** ChatMessage/ChatParticipant/ChatThread types; lucide-react icons; local users lib.

#### apps/app-shell-app/src/sandbox/src/pages/info

### InfoOverviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/info/InfoOverviewPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Overview dashboard page linking out to People/Company/CRM data-map areas, with charts (bar/pie/line/area/radar) summarizing stats.
- **Props:** `none`
- **Variants/State:** local useState for tab/section selection.
- **Uses:** Card, Badge, Button, Progress, Tabs (ui-kit); recharts (BarChart, PieChart, LineChart, AreaChart, RadarChart, etc.); react-router-dom Link/useNavigate.

#### apps/app-shell-app/src/sandbox/src/pages/landers

### AffiliatePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/landers/AffiliatePage.tsx`
- **Kind:** react, page-level
- **Purpose:** Marketing landing page promoting an affiliate program (hero, stats grid, benefits) with a signup CTA.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Button, Input, Card, Badge (ui-kit); toSandboxRouteHref; lucide-react icons.

### BrandPartnershipPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/landers/BrandPartnershipPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Marketing landing page for brand/technology/reseller partnership types with hero and category cards.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Button, Input, Card, Badge (ui-kit); lucide-react icons.

### LeadMagnetPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/landers/LeadMagnetPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Lead-gen landing page offering a downloadable marketing guide via a signup form.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Button, Input, Card, ImageWithFallback (ui-kit); lucide-react icons.

### MarketingAutomationLander
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/landers/MarketingAutomationLander.tsx`
- **Kind:** react, page-level
- **Purpose:** Full marketing landing page for a "marketing automation" product pitch with feature list, header/footer, and email capture.
- **Props:** `none`
- **Variants/State:** `email` input state; scroll-to-top on mount effect.
- **Uses:** LandingHeader, Footer (workspace-ui); Card, Button, Badge (ui-kit); react-router-dom useNavigate.

### WaitlistPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/landers/WaitlistPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Early-access waitlist signup landing page with a multi-field form (name, email, company size).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Button, Input, Card, Badge (ui-kit); lucide-react icons.

### WaitlistThankYouPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/landers/WaitlistThankYouPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Post-signup confirmation page showing waitlist position, next steps, and social-share CTAs.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Button, Card (ui-kit); react-router-dom Link; lucide-react icons.

#### apps/app-shell-app/src/sandbox/src/pages/legal

### CompliancePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/legal/CompliancePage.tsx`
- **Kind:** react, page-level
- **Purpose:** Compliance-tracking dashboard: table/list of compliance items and frameworks with status, priority, due dates, and completion progress.
- **Props:** `none`
- **Variants/State:** ComplianceItem status `'compliant'|'non-compliant'|'in-progress'|'pending'`; Framework status `'certified'|'in-progress'|'not-started'`.
- **Uses:** Layout, Button, Input, Card, Badge, Progress, Table, Select, Tabs (ui-kit).

### ContractBuilderPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/legal/ContractBuilderPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Contract authoring tool: builds/edits contract clauses and metadata with tabs, save/send/preview/export actions.
- **Props:** `none`
- **Variants/State:** ContractClause interface; large local form state.
- **Uses:** Card, Button, Input, Label, Textarea, Badge, Tabs, Select (ui-kit); react-router-dom; sandbox-toast.

### ContractPreviewPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/legal/ContractPreviewPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Renders a contract preview with engagement analytics (views, activity, signature status) and send/download/share actions plus a confirmation dialog.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** Card, Button, Badge, Tabs, AlertDialog, Textarea, Label (ui-kit); react-router-dom; sandbox-toast.

### IntellectualPropertyPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/legal/IntellectualPropertyPage.tsx`
- **Kind:** react, page-level
- **Purpose:** IP asset tracker (patents, trademarks, copyrights, trade secrets) with search/filter by type and status.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `filterType`, `filterStatus` local state; IPAsset status/type unions.
- **Uses:** Layout, Button, Input, Card, Badge, Progress, Table, Select, Tabs (ui-kit).

### LitigationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/legal/LitigationPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Litigation case management dashboard listing cases and hearings with status/priority/court metadata.
- **Props:** `none`
- **Variants/State:** LitigationCase status/priority unions; Hearing type union.
- **Uses:** Layout, Button, Input, Card, Badge, Progress, Table, Select, Tabs (ui-kit).

#### apps/app-shell-app/src/sandbox/src/pages/logs

### CommentLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/logs/CommentLogPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Activity-log viewer for comment events (created/updated/approved/flagged/replied/liked) with filter/search and severity styling.
- **Props:** `none`
- **Variants/State:** CommentLog status/severity unions; theme-aware via useTheme.
- **Uses:** Layout, Card, Badge, Button, Input, Select, ScrollArea, Separator, UserAvatar (workspace-ui).

### ConversationLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/logs/ConversationLogPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Activity-log viewer for conversation/call events (created/replied/closed/called/missed) with icon/severity mapping.
- **Props:** `none`
- **Variants/State:** `actionIcons`/`severityConfig` lookup maps; loading via Skeleton.
- **Uses:** Layout, Card, Badge, Button, Input, Select, ScrollArea, Separator, Skeleton, UserAvatar; listConversationLogEntries lib.

### ExpenseLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/logs/ExpenseLogPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Activity-log viewer for expense events (created/paid/approved/rejected) grouped by vendor/category with amount display.
- **Props:** `none`
- **Variants/State:** ExpenseLog action/status/severity unions.
- **Uses:** Layout, Card, Badge, Button, Input, Select, ScrollArea, Separator, UserAvatar.

### IncomeLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/logs/IncomeLogPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Activity-log viewer for income/payment events (received/refunded/pending) by client/category.
- **Props:** `none`
- **Variants/State:** IncomeLog action/status/severity unions.
- **Uses:** Layout, Card, Badge, Button, Input, Select, ScrollArea, Separator, UserAvatar.

### PostsLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/logs/PostsLogPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Activity-log viewer for social-post events (created/published/scheduled/archived) across platforms (FB/Twitter/IG/LinkedIn/blog/TikTok).
- **Props:** `none`
- **Variants/State:** PostLog action/status/severity unions.
- **Uses:** Layout, Card, Badge, Button, Input, Select, ScrollArea, Separator, UserAvatar.

#### apps/app-shell-app/src/sandbox/src/pages/management

### CRMDataMap
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/management/CRMDataMap.tsx`
- **Kind:** react, page-level
- **Purpose:** Visual index/hub page linking to CRM-related sandbox routes, grouped into categories (People & Teams, CRM Core, etc.) with icon cards.
- **Props:** `none`
- **Variants/State:** static `dataCategories` array.
- **Uses:** Card, Badge, Separator (ui-kit); react-router-dom Link.

#### apps/app-shell-app/src/sandbox/src/pages/manager

### AdsManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/manager/AdsManagerPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Table-based manager for ad campaigns (mock data) with budget/spend/impressions/CTR/CPC columns and search/filter.
- **Props:** `none`
- **Variants/State:** static `mockAds` seed array.
- **Uses:** Layout, Button, Input, Badge, Card, Table, Select (ui-kit).

### LanderManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/manager/LanderManagerPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Manager UI for landing pages with cards/table, create/edit dialog, tabs, and status badges.
- **Props:** `none`
- **Variants/State:** local dialog/tab state.
- **Uses:** Card, Button, Input, Label, Badge, Tabs, Dialog, DropdownMenu, Select (ui-kit).

### ListManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/manager/ListManagerPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Table manager for contact/subscriber lists (mock data) with contact counts, active rate, tags.
- **Props:** `none`
- **Variants/State:** static `mockLists` seed array.
- **Uses:** Layout, Button, Input, Badge, Card, Table, Select (ui-kit).

### PostManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/manager/PostManagerPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Table manager for social posts (mock data) with engagement metrics (likes/comments/shares/reach).
- **Props:** `none`
- **Variants/State:** static `mockPosts` seed array.
- **Uses:** Layout, Button, Input, Badge, Card, Table, Select (ui-kit).

#### apps/app-shell-app/src/sandbox/src/pages/marketing

### AppearancePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/AppearancePage.tsx`
- **Kind:** react, page-level
- **Purpose:** Settings page for theme (light/dark/system), platform mode, chat preferences, and general appearance toggles.
- **Props:** `none`
- **Variants/State:** theme via `useTheme`; chat prefs via `useChatPreferences`; platform mode via `getPlatformMode/setPlatformMode`.
- **Uses:** Layout, ChatPreferenceControls (workspace-ui/chat); Card, Label, Switch, Separator, Badge, Select, Alert (ui-kit); sandbox-toast.

### CMSPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/CMSPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Content-management page for articles/media/pages: listing, editing, publishing workflow with tabs and status badges.
- **Props:** `none`
- **Variants/State:** large local state (content items, filters, editor fields).
- **Uses:** Layout, Card, Tabs, Button, Input, Label, Textarea, Badge, Select, Switch, Separator, Progress, ScrollArea, Alert (ui-kit).

### CampaignsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/CampaignsPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Marketing campaigns manager: campaign cards/table with budget, status, channel, and a create/edit dialog.
- **Props:** `none`
- **Variants/State:** local dialog/filter/tab state.
- **Uses:** Layout, Card, Input, Button, Badge, Tabs, Dialog, Label, Textarea, Select, Progress, Avatar, Separator (ui-kit).

### ChartsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/ChartsPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Large analytics/charts showcase page composing several enhanced chart tab components (score cards, distribution, comparison, line/bar/advanced charts).
- **Props:** `none`
- **Variants/State:** tabbed navigation across chart categories.
- **Uses:** ScoreCardsTab (local), TaskCompletionTimeline, DistributionTabEnhanced, CustomTabEnhanced, ComparisonTabEnhanced, LineChartsTabEnhanced, BarChartsTabEnhanced, AdvancedChartsTabEnhanced (workspace-ui); Card, Tabs, Badge, Button, Separator (ui-kit); recharts.

### CustomTabPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/CustomTabPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Custom/experimental analytics tab demoing radial-bar and line charts with adjustable sliders/controls.
- **Props:** `none`
- **Variants/State:** local slider/select-driven chart config state.
- **Uses:** Card, Tabs, Badge, Button, Select, Slider, Label (ui-kit); recharts RadialBarChart/LineChart.

### DesignSystemPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/DesignSystemPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Very large (11k+ line) kitchen-sink showcase of nearly every ui-kit primitive (buttons, forms, dialogs, menus, tables, carousels, etc.) plus the ThemePreview, used as a living design-system reference/playground.
- **Props:** `none`
- **Variants/State:** extensive local demo state across many primitive sections.
- **Uses:** ThemePreview (workspace-ui); virtually the entire `@wa-aas/ui-kit/primitives` catalog (Accordion, Tabs, Dialog, Sheet, Drawer, Command, Carousel, NavigationMenu, Menubar, InputOTP, Resizable, AspectRatio, etc.); sandbox-toast.

### EmailListsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/EmailListsPage.tsx`
- **Kind:** react, page-level
- **Purpose:** CRUD manager for email/contact lists backed by Airtable (`getEmailLists`/`createEmailList`/etc.), with a create/edit dialog, search/filter, and a subscriber-trend chart.
- **Props:** `none`
- **Variants/State:** `contacts`, `loading`, `dialogOpen`, `editingContact`, `searchQuery`, `filterStatus`, `formData` local state.
- **Uses:** Layout, Badge, Button, Card, Dialog, Input, Label, Select, Table, Tabs (ui-kit); LineChart/AreaChart (shell_components/chart); airtable lib; sandbox-toast.

### EmailManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/EmailManagerPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Email campaign manager: list/table of campaigns with send stats, open/click rates, status controls (play/pause), and a create dialog.
- **Props:** `none`
- **Variants/State:** local state for filters, dialog, and campaign list.
- **Uses:** Card, Button, Input, Textarea, Badge, Tabs, Dialog (ui-kit); react-router-dom useNavigate.

### IconsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/IconsPage.tsx`
- **Kind:** react, page-level
- **Purpose:** Reference/browser page for the lucide-react icon set, grouped by category (navigation, communication, users, files, business, dev, media, office, tools, location, objects) with search.
- **Props:** `none`
- **Variants/State:** `searchQuery` filter state.
- **Uses:** lucide-react (very large icon import list).

### LandingPagesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/LandingPagesPage.tsx`
- **Kind:** react, page-level
- **Purpose:** CRUD manager for landing pages backed by Airtable, with GSAP-driven animated stats/chart/cards preview and animation controls (speed, toggles, reset).
- **Props:** `none`
- **Variants/State:** `pages`, `loading`, `dialogOpen`, `editingPage`, `filterStatus`, animation state (`isAnimating`, `animationSpeed`, `showControls`, `enableStats/Chart/Cards`, `animationResetKey`), `formData`.
- **Uses:** Layout, Button, Card, Input, Select, Label, Dialog, Badge, Progress, Slider, Switch (ui-kit); LineChart/AreaChart (shell_components/chart); gsap + ScrollTrigger; airtable lib; sandbox-toast.
