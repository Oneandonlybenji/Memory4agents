<!-- bucket 0019 -->

All files in this bucket are page-level React components under `apps/app-shell-app/src/sandbox/src/pages/` — sandbox prototype screens for a marketing/ops/people/product admin surface.

#### pages/marketing

### LinkManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/LinkManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** "Link Manager" screen for creating/tracking shortened/tracked marketing links; heavy local state (15 useState hooks) for list/filter/edit.
- **Props:** `none`
- **Variants/State:** list vs. edit/create modal state, filters
- **Uses:** —

### MapsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/MapsPage.tsx`
- **Kind:** page-level
- **Purpose:** Small static "Maps" overview page (124 lines, no local state).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### MarketingAssetsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/MarketingAssetsPage.tsx`
- **Kind:** page-level
- **Purpose:** Large asset-library management page (1002 lines) for browsing/organizing marketing assets.
- **Props:** `none`
- **Variants/State:** 5 useState hooks (filters/selection/modal)
- **Uses:** —

### MarketingWorkspacePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/MarketingWorkspacePage.tsx`
- **Kind:** page-level
- **Purpose:** Landing/overview workspace page summarizing marketing sub-tools.
- **Props:** `none`
- **Variants/State:** stateless (no useState)
- **Uses:** —

### MediaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/MediaPage.tsx`
- **Kind:** page-level
- **Purpose:** "Media Overview" page displaying media library summary (stateless).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### MetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/MetricsPage.tsx`
- **Kind:** page-level
- **Purpose:** "Growth Product Metrics" dashboard page rendering charts/metrics (stateless, data likely static/mocked).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### ObjectsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/ObjectsPage.tsx`
- **Kind:** page-level
- **Purpose:** "Objects Library" page for browsing/managing marketing objects/entities.
- **Props:** `none`
- **Variants/State:** 5 useState hooks
- **Uses:** —

### PaidAdsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/PaidAdsPage.tsx`
- **Kind:** page-level
- **Purpose:** "Ad Manager" — large CRUD page (1414 lines) for paid ads, backed by an Airtable data layer.
- **Props:** `none`
- **Variants/State:** 15 useState hooks (list/create/edit/delete flows)
- **Uses:** `getPaidAds/createPaidAd/updatePaidAd/deletePaidAd` from `../../lib/airtable`

### PromotionsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/PromotionsPage.tsx`
- **Kind:** page-level
- **Purpose:** Stub page showing "Feature Not Available in Frontend Mode" placeholder for Promotions.
- **Props:** `none`
- **Variants/State:** theme-aware via `useTheme`
- **Uses:** `useTheme` from `../../contexts/ThemeContext`

### SMSManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/SMSManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** "SMS Manager" — large page (1045 lines) for composing/tracking SMS marketing campaigns.
- **Props:** `none`
- **Variants/State:** 15 useState hooks
- **Uses:** —

### ScoreCardsTab
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/ScoreCardsTab.tsx`
- **Kind:** react
- **Purpose:** Tab-content component rendering scorecard charts (line/step/bar) from injected data props.
- **Props:** `{ simpleLineData; stepLineData; simpleBarData }` (ScoreCardsTabProps)
- **Variants/State:** stateless
- **Uses:** —

### SocialPostsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/SocialPostsPage.tsx`
- **Kind:** page-level
- **Purpose:** "Posts" — social post CRUD page (565 lines) backed by Airtable data layer.
- **Props:** `none`
- **Variants/State:** 10 useState hooks
- **Uses:** `getSocialPosts/createSocialPost/updateSocialPost/deleteSocialPost` from `../../lib/airtable`

### SourcesInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/SourcesInformationPage.tsx`
- **Kind:** page-level
- **Purpose:** Detail page for a single marketing "source" record.
- **Props:** `none`
- **Variants/State:** 6 useState hooks
- **Uses:** —

### SourcesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/SourcesPage.tsx`
- **Kind:** page-level
- **Purpose:** List/manage page for marketing "sources" with a gradient-styled heading.
- **Props:** `none`
- **Variants/State:** 8 useState hooks
- **Uses:** —

### SwipeFilePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/SwipeFilePage.tsx`
- **Kind:** page-level
- **Purpose:** "Swipe File" page for browsing saved ad/creative swipe examples.
- **Props:** `none`
- **Variants/State:** 5 useState hooks
- **Uses:** —

### UTMManagerPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/UTMManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** "UTM Manager" page for creating/tracking UTM-tagged campaign links.
- **Props:** `none`
- **Variants/State:** 15 useState hooks
- **Uses:** —

### WordOfMouth
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/WordOfMouth.tsx`
- **Kind:** page-level
- **Purpose:** "Word of Mouth" referral/tracking overview page.
- **Props:** `none`
- **Variants/State:** 2 useState hooks
- **Uses:** —

### WritersRoom
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/marketing/WritersRoom.tsx`
- **Kind:** page-level
- **Purpose:** "Writers Room" page for content/copy drafting workflow, gradient-styled heading.
- **Props:** `none`
- **Variants/State:** 8 useState hooks
- **Uses:** —

#### pages/operations

### AgentsPage (operations/people)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/operations/people/AgentsPage.tsx`
- **Kind:** page-level
- **Purpose:** Operations-scoped agents roster/management page.
- **Props:** `none`
- **Variants/State:** 6 useState hooks
- **Uses:** —

### TimeLogPage (operations/people)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/operations/people/TimeLogPage.tsx`
- **Kind:** page-level
- **Purpose:** "Time Log" page for tracking agent/employee time entries.
- **Props:** `none`
- **Variants/State:** 8 useState hooks
- **Uses:** —

### ConversationAnalyticsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/operations/sales/ConversationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Minimal stub page (12 lines) for sales conversation analytics; no JSX heading detected, likely placeholder content.
- **Props:** `none`
- **Variants/State:** stateless
- **Uses:** —

### DealsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/operations/sales/DealsPage.tsx`
- **Kind:** page-level
- **Purpose:** Minimal stub page (12 lines) for sales deals; likely placeholder content.
- **Props:** `none`
- **Variants/State:** stateless
- **Uses:** —

#### pages/people

### ActivityLogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/ActivityLogPage.tsx`
- **Kind:** page-level
- **Purpose:** "Activity Log" page listing user/system activity events.
- **Props:** `none`
- **Variants/State:** 6 useState hooks
- **Uses:** —

### AgentAvailabilityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/AgentAvailabilityPage.tsx`
- **Kind:** page-level
- **Purpose:** "Agent Availability" page showing agent schedule/status.
- **Props:** `none`
- **Variants/State:** 2 useState hooks
- **Uses:** —

### AgentsPage (people)
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/AgentsPage.tsx`
- **Kind:** page-level
- **Purpose:** People-scoped agents roster/management page (near-duplicate of operations/people/AgentsPage).
- **Props:** `none`
- **Variants/State:** 6 useState hooks
- **Uses:** —

### BenefitsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/BenefitsPage.tsx`
- **Kind:** page-level
- **Purpose:** Stub page showing "Feature Not Available in Frontend Mode" placeholder for Benefits.
- **Props:** `none`
- **Variants/State:** theme-aware via `useTheme`
- **Uses:** `useTheme` from `../../contexts/ThemeContext`

### LaborPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/LaborPage.tsx`
- **Kind:** page-level
- **Purpose:** "Labor Management" page listing users/labor allocations, links to sandbox routes.
- **Props:** `none`
- **Variants/State:** 3 useState hooks
- **Uses:** `toSandboxRouteHref` from `../../lib/route-loader`; `getAllUsers` from `../../lib/users`

### MentorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/MentorPage.tsx`
- **Kind:** page-level
- **Purpose:** Minimal "Mentor" page (stateless placeholder-style content).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### OffboardingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/OffboardingPage.tsx`
- **Kind:** page-level
- **Purpose:** Stub page showing "Feature Not Available in Frontend Mode" placeholder for Offboarding.
- **Props:** `none`
- **Variants/State:** theme-aware via `useTheme`
- **Uses:** `useTheme` from `../../contexts/ThemeContext`

### OnboardingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/OnboardingPage.tsx`
- **Kind:** page-level
- **Purpose:** Stub page showing "Feature Not Available in Frontend Mode" placeholder for Onboarding.
- **Props:** `none`
- **Variants/State:** theme-aware via `useTheme`
- **Uses:** `useTheme` from `../../contexts/ThemeContext`

### RecruitingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/RecruitingPage.tsx`
- **Kind:** page-level
- **Purpose:** Stub page showing "Feature Not Available in Frontend Mode" placeholder for Recruiting.
- **Props:** `none`
- **Variants/State:** theme-aware via `useTheme`
- **Uses:** `useTheme` from `../../contexts/ThemeContext`

### RolesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/RolesPage.tsx`
- **Kind:** page-level
- **Purpose:** "Access Management" — very large page (5695 lines) for managing roles/permissions matrix.
- **Props:** `none`
- **Variants/State:** 36 useState hooks (extensive editable-matrix state)
- **Uses:** —

### TaskMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/TaskMatrixPage.tsx`
- **Kind:** page-level
- **Purpose:** Page displaying a task/responsibility matrix across roles.
- **Props:** `none`
- **Variants/State:** 3 useState hooks
- **Uses:** —

### TeamManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/people/TeamManagementPage.tsx`
- **Kind:** page-level
- **Purpose:** Minimal stub page (7 lines) for team management; likely placeholder content.
- **Props:** `none`
- **Variants/State:** stateless
- **Uses:** —

#### pages/product

### BizModel
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/BizModel.tsx`
- **Kind:** page-level
- **Purpose:** "Business Model" overview page (stateless, static content).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### Offers
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/Offers.tsx`
- **Kind:** page-level
- **Purpose:** "Offers" page listing product offers (stateless, static content).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### ProductCatalogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductCatalogPage.tsx`
- **Kind:** page-level
- **Purpose:** "Product Catalog" page listing seeded product records.
- **Props:** `none`
- **Variants/State:** 2 useState hooks
- **Uses:** `getToolsLabSeedRecords` from `../../lib/tools-lab-seed-data`

### ProductCategoriesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductCategoriesPage.tsx`
- **Kind:** page-level
- **Purpose:** "Product Categories" page listing/managing category taxonomy from seed data.
- **Props:** `none`
- **Variants/State:** 2 useState hooks
- **Uses:** `getToolsLabSeedRecords` from `../../lib/tools-lab-seed-data`

### ProductDataMap
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductDataMap.tsx`
- **Kind:** page-level
- **Purpose:** "Product System Data Map" — static diagram/overview page of product data relationships.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### ProductFieldsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/product/ProductFieldsPage.tsx`
- **Kind:** page-level
- **Purpose:** "Product - Fields" page for managing product schema fields.
- **Props:** `none`
- **Variants/State:** 2 useState hooks
- **Uses:** —
