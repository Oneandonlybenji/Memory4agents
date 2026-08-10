<!-- bucket 0016 -->

#### apps/app-shell-app/src/sandbox/src/pages/core

### BlogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/BlogPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Marketing blog index page listing categorized blog post cards with filter tabs.
- **Props:** `none`
- **Variants/State:** `selectedCategory` local filter state; scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer, LeadMagnetPopup, lucide-react icons.

### BlogPostPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/BlogPostPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Full blog article detail page with multiple template types (listicle, case study, story, etc.), like/bookmark, share links; also exports a local `PlainTextContent` helper subcomponent.
- **Props:** `none` (reads `id` via `useParams`)
- **Variants/State:** `liked`, `bookmarked` state; large hardcoded `blogPosts` lookup keyed by slug.
- **Uses:** ui-kit Card/Badge/Button/Avatar/Separator, LandingHeader, Footer, LeadMagnetPopup, motion/react, react-router-dom.

### CareersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/CareersPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Careers landing page with benefits grid and job openings list/search/filter tabs.
- **Props:** `none`
- **Variants/State:** search/filter via Tabs; scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button/Input/Tabs, LandingHeader, Footer, motion/react.

### ChangelogPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/ChangelogPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Product changelog page listing versioned release notes grouped by type (feature/fix/improvement).
- **Props:** `none`
- **Variants/State:** scroll-to-section helper; no other local state.
- **Uses:** ui-kit Card/Badge, LandingHeader, Footer.

### CommunityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/CommunityPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Community hub page listing external channels (Slack, GitHub, Twitter, forum) and upcoming events.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### ContactPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/ContactPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Contact page with email/phone/address/hours info cards and (below fold) a contact form.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit Button/Input/Card, sandbox route-loader helper, lucide-react icons.

### CookiesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/CookiesPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Long-form Cookie Policy legal page with a table of contents and expandable sections.
- **Props:** `none`
- **Variants/State:** `activeSection` toggled state; scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### DashboardPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/DashboardPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Authenticated app dashboard shell rendering global search, KPI dashboard, and an idle-timeout tracker inside the sandbox Layout.
- **Props:** `none`
- **Variants/State:** responsive layout via `useBreakpoint` (mobile vs desktop header).
- **Uses:** sandbox Layout, workspace-ui KpiDashboard, sandbox GlobalSearch/IdleTracker.

### DeliveriesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/DeliveriesPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Legal/informational "Service Delivery" policy page with table of contents and expandable sections.
- **Props:** `none`
- **Variants/State:** `activeSection` state; scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### DocsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/DocsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Documentation landing page with hero and categorized doc-section cards (Getting Started, API Reference, etc.).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### FeaturesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/FeaturesPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Marketing "Features" page covering pain points and product feature highlights.
- **Props:** `none`
- **Variants/State:** scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### FrontendHomePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/FrontendHomePage.tsx`
- **Kind:** react | page-level
- **Purpose:** Main marketing homepage (hero, social proof, features) with manual SEO meta-tag injection via `useEffect`.
- **Props:** `none`
- **Variants/State:** scroll/meta-tag effects.
- **Uses:** workspace-ui HomePageHeader/Footer, ui-kit Card/Button/Badge/Avatar, motion/react.

### GetStartedPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/GetStartedPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Signup page with a form (name/email/company/password) and side content listing features/use cases; submits and navigates to `/home`.
- **Props:** `none`
- **Variants/State:** `formData` controlled form state.
- **Uses:** ui-kit Button/Input/Label/Card/Badge/Separator, react-router-dom.

### HelpPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/HelpPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Help center page with FAQ accordion and resource links (docs, videos, etc.).
- **Props:** `none`
- **Variants/State:** `expandedFaq` toggle state.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### HomePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/HomePage.tsx`
- **Kind:** react | page-level
- **Purpose:** Internal sandbox "home" dashboard: tabbed navigation across migration status, workspace links, dashboards, and an overview, including a Projects-app route catalog.
- **Props:** `none`
- **Variants/State:** `HomeTab` union (`migration|workspace|dashboards|overview`) via tabs; uses `useLocalStorage`, `useAppMode`, `useIsMobile`.
- **Uses:** ui-kit Card/Button/Badge/Tabs/Switch/Label, workspace-ui UserAvatar/TeamMemberDialog, sandbox route catalog.

### IntegrationsMarketplacePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/IntegrationsMarketplacePage.tsx`
- **Kind:** react | page-level
- **Purpose:** Marketplace page listing third-party integrations with search and category filter.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `selectedCategory` state.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### JobApplicationExpectationsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/JobApplicationExpectationsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Post-application page walking candidates through the hiring process timeline (review → screening → assessment → interviews).
- **Props:** `none`
- **Variants/State:** scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer, motion/react, react-router-dom.

### JobDescriptionPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/JobDescriptionPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Individual job posting detail page with an inline application form.
- **Props:** `none` (reads `id` via `useParams`)
- **Variants/State:** `showApplicationForm` toggle; hardcoded `jobsData` lookup by slug.
- **Uses:** ui-kit Card/Badge/Button/Input/Textarea/Label, LandingHeader, Footer, motion/react.

### LandingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/LandingPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Alternate product landing/marketing page with feature-highlight cards.
- **Props:** `none`
- **Variants/State:** `hoveredFeature` index state.
- **Uses:** ui-kit Button/Card/Badge, LandingHeader, Footer, react-router-dom.

### LeadCaravanInteractivePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/LeadCaravanInteractivePage.tsx`
- **Kind:** react | page-level
- **Purpose:** Inventory/launch page cataloging every interactive surface (forms, quizzes, schedulers, checkout) that the standalone `sites/leadcarvan` site ships, each linking out to the live site.
- **Props:** `none`
- **Variants/State:** static `groups`/`Surface` data, no interactivity beyond links.
- **Uses:** ui-kit Badge, LandingHeader, Footer, motion/react, lucide-react.

### LeadCaravanStylePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/LeadCaravanStylePage.tsx`
- **Kind:** react | page-level
- **Purpose:** Live style guide reproducing `sites/leadcarvan`'s design tokens and Astro components as faithful React replicas (fonts/colors/type scale/component gallery) for reference, since Astro can't be imported directly.
- **Props:** `none`
- **Variants/State:** `PreviewMode` (`dark|light`) toggle.
- **Uses:** ui-kit Badge, LandingHeader, Footer, motion/react, sandbox runtime-env asset helper.

### NotFoundPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/NotFoundPage.tsx`
- **Kind:** react | page-level
- **Purpose:** 404 error page with "Go to Dashboard" / "Go Back" actions.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit Button/Card, react-router-dom.

### PressPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/PressPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Press/media kit page with press releases, media coverage list, and downloadable brand assets.
- **Props:** `none`
- **Variants/State:** scroll-to-top on mount.
- **Uses:** ui-kit Card/Badge/Button.

### PricingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/PricingPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Pricing page with plan tiers (Starter/Professional/…), monthly/annual toggle, FAQ accordion, testimonials.
- **Props:** `none`
- **Variants/State:** `billingCycle` (`monthly|annual`) toggle.
- **Uses:** ui-kit Card/Badge/Button/Accordion, LandingHeader, Footer.

### PrivacyPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/PrivacyPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Long-form Privacy Policy legal page with table of contents and expandable sections.
- **Props:** `none`
- **Variants/State:** `activeSection` state.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### ProfilePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/ProfilePage.tsx`
- **Kind:** react | page-level
- **Purpose:** User account profile settings page (personal info, notification prefs, RBAC-driven permission display) across tabbed sections.
- **Props:** `none`
- **Variants/State:** editable `UserInfoProfile`/`NotificationPreferences` local state; permission data from `rbacCatalog`.
- **Uses:** ui-kit Card/Button/Input/Label/Textarea/Tabs/Badge/Separator/ScrollArea/Checkbox, workspace-ui UserAvatar, sandbox toast.

### RefundsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/RefundsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Refund policy legal page with table of contents and expandable sections.
- **Props:** `none`
- **Variants/State:** `activeSection` state.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### SecurityPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/SecurityPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Security/compliance overview legal page with table of contents and expandable sections.
- **Props:** `none`
- **Variants/State:** `activeSection` state.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

### SitemapPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/SitemapPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Internal sandbox sitemap listing every sandbox route grouped by section/status (filtering/pushed/active/archive) with search.
- **Props:** `none`
- **Variants/State:** search/filter state; status badge config map.
- **Uses:** ui-kit Card/Badge/Button/Input, workspace-ui PageItemCard/HomeDashboardCard/MainDashboardCard, sandbox route catalog, motion/react, react-router-dom.

### StatusPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/StatusPage.tsx`
- **Kind:** react | page-level
- **Purpose:** System-status page showing service uptime, historical incidents, and top-line metrics.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge, LandingHeader, Footer.

### TermsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/core/TermsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Long-form Terms of Service legal page with table of contents and expandable sections.
- **Props:** `none`
- **Variants/State:** `activeSection` state.
- **Uses:** ui-kit Card/Badge/Button, LandingHeader, Footer.

#### apps/app-shell-app/src/sandbox/src/pages/crm

### CRMFieldsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/CRMFieldsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** CRM data-fields explorer page composing many sandbox tab components (Sources/Contacts/Leads/Companies/Properties/Channels/Posts/etc.) inside a tabbed view.
- **Props:** `none`
- **Variants/State:** `activeTab` state.
- **Uses:** sandbox Layout, ui-kit Tabs/Badge, ~19 sandbox `*Tab` components.

### CRMMetricsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/CRMMetricsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** CRM analytics overview page with metric cards (contacts, leads, companies, properties, etc.) and trend indicators.
- **Props:** `none`
- **Variants/State:** static `overviewMetrics` data.
- **Uses:** sandbox Layout, ui-kit Card/Badge.

### CRMSchemaPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/CRMSchemaPage.tsx`
- **Kind:** react | page-level
- **Purpose:** CRM entity/schema visualization page showing field completeness and relationships per entity, plus Airtable table mapping.
- **Props:** `none`
- **Variants/State:** entity selection/filter via `useState`/`useMemo`.
- **Uses:** sandbox Layout, ui-kit Card/Badge/Button/Select/Progress, workspace-ui AirtableTableMapper, sandbox airtableIntegration lib.

#### apps/app-shell-app/src/sandbox/src/pages/crm/matrices

### AppointmentMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/matrices/AppointmentMatrixPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Salesperson appointment-performance matrix/leaderboard page with filters and a data table.
- **Props:** `none`
- **Variants/State:** mock salespeople data; tabs/select filters.
- **Uses:** sandbox Layout, ui-kit Button/Card/Badge/Input/Label/Separator/Tabs/Switch/Select/Table.

### LeadMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/matrices/LeadMatrixPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Lead detail/edit page with contact info, tags, tabs, and mock lead data.
- **Props:** `none`
- **Variants/State:** form/tab state via mock `mockLead`.
- **Uses:** sandbox Layout, ui-kit Button/Card/Badge/Input/Label/Textarea/Separator/Tabs/RadioGroup/Select.

### MeetingsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/matrices/MeetingsPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Meetings analytics/list page with charts (bar/line/pie/radar/area) and filterable meeting cards.
- **Props:** `none`
- **Variants/State:** `Meeting` interface; search/filter/tab state.
- **Uses:** ui-kit Card/Button/Input/Badge/Tabs/Select/Avatar, shell_components chart primitives (Recharts wrappers).

### ProjectsMatrixPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/matrices/ProjectsMatrixPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Projects portfolio matrix page with list/matrix/kanban/analytics view switcher over mock `Project` data.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `selectedView` (`list|matrix|kanban|analytics`).
- **Uses:** sandbox Layout, ui-kit Card/Button/Input/Badge/Tabs.

#### apps/app-shell-app/src/sandbox/src/pages/crm/records

### CompaniesPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/CompaniesPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Companies record-list page with search/filter, table view, add/edit dialog, and charts.
- **Props:** `none`
- **Variants/State:** `Company` interface; search/select/dialog state.
- **Uses:** sandbox Layout, ui-kit Card/Button/Input/Select/Badge/Tabs/Table/DropdownMenu/Dialog/Label/Textarea, sandbox toast, shell_components chart primitives.

### CompanyInformationPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/crm/records/CompanyInformationPage.tsx`
- **Kind:** react | page-level
- **Purpose:** Single company detail/edit page with tabbed sections (contact info, socials, activity, etc.).
- **Props:** `none` (reads company id via `useParams`)
- **Variants/State:** edit-mode local state via `useState`.
- **Uses:** ui-kit Button/Card/Badge/Input/Label/Textarea/Separator/Tabs/ScrollArea/Avatar/Select/Dialog/DropdownMenu, react-router-dom.
