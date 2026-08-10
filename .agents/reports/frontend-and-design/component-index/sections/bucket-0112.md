<!-- bucket 0112 -->

#### sites/wa-aas/front_end_pages

### AboutPage
- **Path:** `sites/wa-aas/front_end_pages/AboutPage.tsx`
- **Kind:** page-level
- **Purpose:** Marketing "About" page — company stats, values, team avatars, hover interactions, scroll-to-top on mount.
- **Props:** none
- **Variants/State:** `hoveredValue`, `hoveredTeam` local hover-highlight state
- **Uses:** ui-kit Card/Badge/Avatar, workspace-ui LandingHeader/Footer, motion/react, lucide-react icons

### AffiliatePage
- **Path:** `sites/wa-aas/front_end_pages/AffiliatePage.tsx`
- **Kind:** page-level
- **Purpose:** Affiliate-program landing page with hero CTA and stat cards (commission rate, payouts, cookie duration).
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Button/Input/Card/Badge, lucide-react icons

### BlogArticlePage
- **Path:** `sites/wa-aas/front_end_pages/BlogArticlePage.tsx`
- **Kind:** page-level
- **Purpose:** Static single blog-article view with header meta (author/date/read-time) and a lead-magnet popup.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Button/Card/Badge/ImageWithFallback, workspace-ui LeadMagnetPopup

### BlogCategoriesPage
- **Path:** `sites/wa-aas/front_end_pages/BlogCategoriesPage.tsx`
- **Kind:** page-level
- **Purpose:** Lists blog categories as cards with icon, post count, description.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge, react-router Link, workspace-ui LeadMagnetPopup

### BlogPage
- **Path:** `sites/wa-aas/front_end_pages/BlogPage.tsx`
- **Kind:** page-level
- **Purpose:** Blog index with filterable category tabs and a post grid.
- **Props:** none
- **Variants/State:** `selectedCategory` filter state
- **Uses:** ui-kit Card/Badge/Button, workspace-ui LandingHeader/Footer/LeadMagnetPopup, react-router Link

### BlogPostPage
- **Path:** `sites/wa-aas/front_end_pages/BlogPostPage.tsx`
- **Kind:** page-level
- **Purpose:** Full blog-post detail page (route param `id`) with like/bookmark, share links, social meta, and a `PlainTextContent` helper sub-component that renders paragraph-split body text.
- **Props:** none (route-param driven via `useParams`)
- **Variants/State:** `liked`, `bookmarked` toggle state
- **Uses:** ui-kit Card/Badge/Button/Avatar/Separator, workspace-ui LandingHeader/Footer/LeadMagnetPopup, motion/react, react-router

### BrandPartnershipPage
- **Path:** `sites/wa-aas/front_end_pages/BrandPartnershipPage.tsx`
- **Kind:** page-level
- **Purpose:** Partnership-program marketing page listing partnership types (tech/reseller/strategic).
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Button/Input/Card/Badge, lucide-react icons

### CareersPage
- **Path:** `sites/wa-aas/front_end_pages/CareersPage.tsx`
- **Kind:** page-level
- **Purpose:** Careers landing page — benefits grid, job search/filter tabs, open-role listings.
- **Props:** none
- **Variants/State:** search/filter state via Tabs
- **Uses:** ui-kit Card/Badge/Button/Input/Tabs, workspace-ui LandingHeader/Footer, motion/react, react-router Link

### CartPage
- **Path:** `sites/wa-aas/front_end_pages/CartPage.tsx`
- **Kind:** page-level
- **Purpose:** Shopping-cart page — lists cart items, promo code, subtotal/shipping/tax totals, listens for `cartUpdated` events.
- **Props:** none
- **Variants/State:** `cartItems`, `promoCode`, `discount`
- **Uses:** workspace-ui store/CartItem, store/StoreHeader, Footer; ui-kit Button/Card/Input/Badge; local `lib/store-data`

### CheckoutPage
- **Path:** `sites/wa-aas/front_end_pages/CheckoutPage.tsx`
- **Kind:** page-level
- **Purpose:** Multi-step checkout form (shipping + payment tabs) that places an order via `createOrder`.
- **Props:** none
- **Variants/State:** `formData` (address/card fields), `isProcessing`
- **Uses:** ui-kit Input/Button/Card/Label/Badge/Tabs, workspace-ui store/StoreHeader/Footer, sandbox-toast, local `lib/store-data`

### CollectionPage
- **Path:** `sites/wa-aas/front_end_pages/CollectionPage.tsx`
- **Kind:** page-level
- **Purpose:** Product-collection browsing page with search, category filter, sort, grid/list view toggle.
- **Props:** none
- **Variants/State:** `searchQuery`, `selectedCategory`, `viewMode` (grid|list), `sortBy`
- **Uses:** workspace-ui store/ProductCard/StoreHeader/Footer, ui-kit Input/Button/Badge/Card, local `lib/store-data`

### CommunityPage
- **Path:** `sites/wa-aas/front_end_pages/CommunityPage.tsx`
- **Kind:** page-level
- **Purpose:** Community landing page listing Slack/GitHub/Twitter channels with member counts.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button, workspace-ui LandingHeader/Footer

### ContactPage
- **Path:** `sites/wa-aas/front_end_pages/ContactPage.tsx`
- **Kind:** page-level
- **Purpose:** Contact-us page with contact-info cards (email/phone) and a message form.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Button/Input/Card, local `lib/route-loader`

### CookiesPage
- **Path:** `sites/wa-aas/front_end_pages/CookiesPage.tsx`
- **Kind:** page-level
- **Purpose:** Long-form cookie-policy legal page with sectioned content and icon-labeled categories.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button, extensive lucide-react icon set

### DeliveriesPage
- **Path:** `sites/wa-aas/front_end_pages/DeliveriesPage.tsx`
- **Kind:** page-level
- **Purpose:** Delivery/uptime-status style legal/support page with expandable sections.
- **Props:** none
- **Variants/State:** `activeSection` accordion-style toggle
- **Uses:** ui-kit Card/Badge/Button, workspace-ui LandingHeader/Footer

### FeaturesPage
- **Path:** `sites/wa-aas/front_end_pages/FeaturesPage.tsx`
- **Kind:** page-level
- **Purpose:** Product features showcase page (feature grid with icons/descriptions).
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button, large lucide-react icon set

### FrontendHomePage
- **Path:** `sites/wa-aas/front_end_pages/FrontendHomePage.tsx`
- **Kind:** page-level
- **Purpose:** Alternate marketing homepage variant (hero, testimonials, pricing teasers) with its own header.
- **Props:** none
- **Variants/State:** scroll/ref-driven effects via `useRef`/`useState`
- **Uses:** workspace-ui HomePageHeader/Footer, ui-kit Card/Button/Badge/Avatar, motion/react

### GetStartedPage
- **Path:** `sites/wa-aas/front_end_pages/GetStartedPage.tsx`
- **Kind:** page-level
- **Purpose:** Sign-up form page (name/email/company/password) that navigates onward on submit.
- **Props:** none
- **Variants/State:** `formData`
- **Uses:** ui-kit Button/Input/Label/Card/Badge/Separator, react-router

### HomePage
- **Path:** `sites/wa-aas/front_end_pages/HomePage.tsx`
- **Kind:** page-level
- **Purpose:** In-app dashboard/home page — tasks, calendar, team, KPI cards, tabs for different work views.
- **Props:** none
- **Variants/State:** tab selection, mobile responsive via `useIsMobile`
- **Uses:** ui-kit Card/Button/Badge/Tabs/Switch/Label, workspace-ui UserAvatar/TeamMemberDialog, local `lib/users`, date-fns

### JobApplicationExpectationsPage
- **Path:** `sites/wa-aas/front_end_pages/JobApplicationExpectationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Explains the hiring-process timeline (application review → screening → offer) to applicants.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button, workspace-ui LandingHeader/Footer, motion/react, react-router

### JobDescriptionPage
- **Path:** `sites/wa-aas/front_end_pages/JobDescriptionPage.tsx`
- **Kind:** page-level
- **Purpose:** Individual job posting detail (route param `id`, hardcoded `jobsData` map) with an inline application form.
- **Props:** none (route-param driven)
- **Variants/State:** `showApplicationForm`
- **Uses:** ui-kit Card/Badge/Button/Input/Textarea/Label, workspace-ui LandingHeader/Footer, motion/react

### LanderEditorPage
- **Path:** `sites/wa-aas/front_end_pages/LanderEditorPage.tsx`
- **Kind:** page-level
- **Purpose:** Thin wrapper that renders the shared `LowProfileEditorPage` with the "lander" preset.
- **Props:** none
- **Variants/State:** —
- **Uses:** `LowProfileEditorPage`, `lowProfileEditorPresets` from creative-app

### LanderManagerPage
- **Path:** `sites/wa-aas/front_end_pages/LanderManagerPage.tsx`
- **Kind:** page-level
- **Purpose:** Internal lander-management dashboard — list/search/edit/delete landing pages with stats and dialogs.
- **Props:** none
- **Variants/State:** search/dialog open state
- **Uses:** ui-kit Card/Button/Input/Label/Badge/Tabs/Dialog/DropdownMenu, lucide-react icons

### LanderTemplatesPage
- **Path:** `sites/wa-aas/front_end_pages/LanderTemplatesPage.tsx`
- **Kind:** page-level
- **Purpose:** Browse/filter/preview lander templates by category, funnel position, and package.
- **Props:** none
- **Variants/State:** `selectedTemplate`, `showPreview`, `searchQuery`, `categoryFilter`, `funnelFilter`, `packageFilter`
- **Uses:** ui-kit Card/Button/Badge/Input/Select, workspace-ui TemplatePreviewModal, `@wa-aas/content-landers`, AppModeContext

### LandingPage
- **Path:** `sites/wa-aas/front_end_pages/LandingPage.tsx`
- **Kind:** page-level
- **Purpose:** General marketing landing page (feature/benefit sections, CTA).
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Button/Card/Badge, workspace-ui LandingHeader/Footer, react-router

### LandingPagesPage
- **Path:** `sites/wa-aas/front_end_pages/LandingPagesPage.tsx`
- **Kind:** page-level
- **Purpose:** Airtable-backed landing-page CRUD dashboard with charts, animated stat cards (GSAP), CRUD dialogs.
- **Props:** none
- **Variants/State:** `pages`, `loading`, `dialogOpen`, `editingPage`, `filterStatus`, animation controls (`isAnimating`, `animationSpeed`, etc.)
- **Uses:** `lib/airtable`, workspace-ui LegacyWorkspaceLayout, ui-kit Card/Button/Input/Select/Dialog/Badge/Progress/Slider/Switch, recharts, gsap+ScrollTrigger, sandbox-toast

### LeadMagnetPage
- **Path:** `sites/wa-aas/front_end_pages/LeadMagnetPage.tsx`
- **Kind:** page-level
- **Purpose:** Lead-capture landing page offering a downloadable guide via a form.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Button/Input/Card/ImageWithFallback

### MarketingAutomationLander
- **Path:** `sites/wa-aas/front_end_pages/MarketingAutomationLander.tsx`
- **Kind:** page-level
- **Purpose:** Product-specific (marketing automation) landing page with feature list and email capture.
- **Props:** none
- **Variants/State:** `email` input state
- **Uses:** workspace-ui LandingHeader/Footer, ui-kit Card/Button/Badge, react-router

### OrderConfirmationPage
- **Path:** `sites/wa-aas/front_end_pages/OrderConfirmationPage.tsx`
- **Kind:** page-level
- **Purpose:** Post-purchase confirmation page showing order/shipping details and a delivery step tracker.
- **Props:** none
- **Variants/State:** `order`, `selectedStep`, `copiedField`
- **Uses:** ui-kit Button/Badge/Card, workspace-ui store/StoreHeader/Footer, local `lib/store-data`

### PressPage
- **Path:** `sites/wa-aas/front_end_pages/PressPage.tsx`
- **Kind:** page-level
- **Purpose:** Press-kit page — press releases, media coverage list, downloadable brand assets.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button

### PricingPage
- **Path:** `sites/wa-aas/front_end_pages/PricingPage.tsx`
- **Kind:** page-level
- **Purpose:** Pricing page with plan tiers, monthly/annual billing toggle, and FAQ accordion.
- **Props:** none
- **Variants/State:** `billingCycle` (monthly|annual)
- **Uses:** ui-kit Card/Badge/Button/Accordion, workspace-ui LandingHeader/Footer

### PrivacyPage
- **Path:** `sites/wa-aas/front_end_pages/PrivacyPage.tsx`
- **Kind:** page-level
- **Purpose:** Long-form privacy-policy legal page.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button, workspace-ui LandingHeader/Footer, large lucide-react icon set

### ProductPage
- **Path:** `sites/wa-aas/front_end_pages/ProductPage.tsx`
- **Kind:** page-level
- **Purpose:** Store product-detail page (route param `id`) with gallery, quantity selector, add-to-cart, related products; renders a not-found state if the product doesn't exist.
- **Props:** none (route-param driven)
- **Variants/State:** `quantity`, `selectedImage`, `isFavorite`
- **Uses:** ui-kit Button/Badge/Card/Input/Tabs, workspace-ui store/StoreHeader/ProductCard/Footer, local `lib/store-data`, sandbox-toast

### ProductsPage
- **Path:** `sites/wa-aas/front_end_pages/ProductsPage.tsx`
- **Kind:** page-level
- **Purpose:** Product marketing page — testimonials, FAQ accordion, feature highlights, avatars.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Button/Card/Badge/Accordion/Avatar/Input, workspace-ui LandingHeader/Footer, motion/react

### RefundsPage
- **Path:** `sites/wa-aas/front_end_pages/RefundsPage.tsx`
- **Kind:** page-level
- **Purpose:** Refund-policy legal page with expandable sections.
- **Props:** none
- **Variants/State:** `activeSection`
- **Uses:** ui-kit Card/Badge/Button, workspace-ui LandingHeader/Footer

### ServicePage
- **Path:** `sites/wa-aas/front_end_pages/ServicePage.tsx`
- **Kind:** page-level
- **Purpose:** Service-offering page listing consulting packages (audit/strategy/done-for-you) with pricing.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Button/Card/Badge

### TermsPage
- **Path:** `sites/wa-aas/front_end_pages/TermsPage.tsx`
- **Kind:** page-level
- **Purpose:** Long-form Terms of Service legal page.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Card/Badge/Button, large lucide-react icon set

### VSLPage
- **Path:** `sites/wa-aas/front_end_pages/VSLPage.tsx`
- **Kind:** page-level
- **Purpose:** Video sales letter page — video player mock, headline, stat cards.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Button/Card

### WaitlistPage
- **Path:** `sites/wa-aas/front_end_pages/WaitlistPage.tsx`
- **Kind:** page-level
- **Purpose:** Early-access waitlist signup page with a name/email form.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Button/Input/Card/Badge

### WaitlistThankYouPage
- **Path:** `sites/wa-aas/front_end_pages/WaitlistThankYouPage.tsx`
- **Kind:** page-level
- **Purpose:** Post-signup confirmation page showing waitlist position and next-step instructions.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Button/Card, react-router Link

### WebinarPage
- **Path:** `sites/wa-aas/front_end_pages/WebinarPage.tsx`
- **Kind:** page-level
- **Purpose:** Webinar registration page with upcoming session picker and signup form.
- **Props:** none
- **Variants/State:** —
- **Uses:** ui-kit Button/Input/Card/Badge
