# Component index — `sites/wa-aas`

_139 source files across 4 bucket(s); 140 catalogued entries._

[← master index](../INDEX.md)

---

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

<!-- bucket 0113 -->

#### sites/wa-aas/front_end_pages

### WebinarPage
- **Path:** `sites/wa-aas/front_end_pages/WebinarPage.tsx`
- **Kind:** react
- **Purpose:** Full webinar landing/registration page — hero, registration form, "what you'll learn" list, bonus card, presenter bio, and an upcoming-sessions grid.
- **Props:** `none`
- **Variants/State:** local `upcomingSessions` array driving select options and session cards; no interactive state (form is static/uncontrolled).
- **Uses:** `@wa-aas/ui-kit/primitives` Button, Input, Card, Badge; `lucide-react` icons (Calendar, Clock, Users, Video, CheckCircle).

#### sites/wa-aas/legacy-flat-app-routes (Next.js route pages, mostly thin wrappers)

### AboutRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/about/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `CompanyPage` with `page="about"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` from `@wa-aas/public-ui`.

### ApiRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/api/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `MarketingPage` with `page="api"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### AuthCallbackRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/auth/callback/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `callback`) in a Suspense boundary with a loading fallback for auth finalization.
- **Props:** `none`
- **Variants/State:** Suspense fallback while auth resolves.
- **Uses:** local `AuthPage` (`_components/AuthPages`), `RouteLoadingFallback` (`_components/PageLoadingFallback`).

### CareersRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/careers/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="careers"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` from `@wa-aas/public-ui`.

### CartRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/cart/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps local `CartPage` in Suspense with a "Loading cart page..." fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `CartPage` (`_components/CheckoutPages`), `RouteLoadingFallback`.

### ChangelogRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/changelog/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="changelog"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### CheckoutRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/checkout/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the local `CheckoutPage` component directly (no Suspense).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CheckoutPage` (`_components/CheckoutPages`).

### CheckoutSuccessRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/checkout/success/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the local `CheckoutSuccessPage` component.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CheckoutSuccessPage` (`_components/CheckoutPages`).

### CommunityRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/community/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="community"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` from `@wa-aas/public-ui`.

### ConfirmEmailRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/confirm-email/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `confirm-email`) in Suspense with a loading fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `AuthPage`, `RouteLoadingFallback`.

### ContactRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/contact/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="contact"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` from `@wa-aas/public-ui`.

### CookiesRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/cookies/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `CookiePage` (cookie policy content).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CookiePage` from `@wa-aas/public-ui`.

### CreateAccountRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/create-account/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `create-account`) in Suspense with a loading fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `AuthPage`, `RouteLoadingFallback`.

### CustomHostnamePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/custom-hostname/page.tsx`
- **Kind:** page-level
- **Purpose:** Server component that resolves the request's forwarded hostname, fetches a published front-end preview for that custom domain from the backend, and renders either the live `PublicSitePreviewPage` or a pending/unavailable `PreviewFallbackPage`.
- **Props:** `none`
- **Variants/State:** dynamic (`force-dynamic`); fallback states `pending` vs `unavailable` depending on fetch outcome.
- **Uses:** `PublicSitePreviewPage`, `PreviewFallbackPage`, `getBackendApiUrl`, `FrontEndPublishedPreview` type from `@wa-aas/content-site-templates`.

### DocsRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/docs/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="docs"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### FeaturesRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/features/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="features"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### ForgotPasswordRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/forgot-password/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `forgot-password`) in Suspense with a loading fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `AuthPage`, `RouteLoadingFallback`.

### HelpRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/help/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="help"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### IntegrationsMarketplaceRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/integrations-marketplace/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="integrations"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### LoginRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/login/page.tsx`
- **Kind:** page-level
- **Purpose:** Server component with no rendered UI — sanitizes an optional `returnTo` search param and issues a redirect to `/sign-in` (preserving a safe `returnTo` query).
- **Props:** `{ searchParams: Promise<{ returnTo?: string | string[] }> }`
- **Variants/State:** —
- **Uses:** `redirect` from `next/navigation`; local `sanitizeReturnTo` helper guarding against open-redirect payloads.

### HomeRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `HomePageV2` marketing home page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `HomePageV2` from `@wa-aas/public-ui`.

### PressRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/press/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="press"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` from `@wa-aas/public-ui`.

### PricingRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/pricing/page.tsx`
- **Kind:** page-level
- **Purpose:** Client-rendered wrapper (`"use client"`) around the shared `PricingPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PricingPage` from `@wa-aas/public-ui`.

### PrivacyRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/privacy/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `PrivacyPage` (privacy policy content).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PrivacyPage` from `@wa-aas/public-ui`.

### ResetPasswordRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/reset-password/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `reset-password`) in Suspense with a loading fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `AuthPage`, `RouteLoadingFallback`.

### SecurityRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/security/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `SecurityPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SecurityPage` from `@wa-aas/public-ui`.

### ShopifyWinter2026LandingPage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/shopify/editions/winter2026/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders a full-viewport iframe showing a saved HTML snapshot of Shopify's "Editions Winter '26" page (reads a local report-asset HTML file, injecting a `<base>` tag so relative asset URLs resolve to shopify.com); falls back to a static notice HTML if the snapshot file is missing.
- **Props:** `none`
- **Variants/State:** exports `metadata` (title/description/canonical); local `getShopifySnapshotHtml` handles the file-read/fallback branch.
- **Uses:** Node `fs`/`path`; `next` `Metadata` type; plain `<iframe srcDoc>`.

### SignInRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/sign-in/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `sign-in`) in Suspense with a loading fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `AuthPage`, `RouteLoadingFallback`.

### SitePreviewPage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/site-preview/[shareToken]/page.tsx`
- **Kind:** page-level
- **Purpose:** Server component that fetches a published site preview by share token from the backend and renders `PublicSitePreviewPage`, or a pending/unavailable `PreviewFallbackPage` when the fetch fails or returns 404.
- **Props:** `{ params: Promise<{ shareToken: string }> }`
- **Variants/State:** dynamic (`force-dynamic`); fallback `status` of `pending` vs `unavailable`.
- **Uses:** `PublicSitePreviewPage`, `PreviewFallbackPage`, `getBackendApiUrl`, `FrontEndPublishedPreview` type.

### StatusRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/status/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="status"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### TermsRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/terms/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `TermsOfServicePage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `TermsOfServicePage` from `@wa-aas/public-ui`.

### VerifyEmailRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/verify-email/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `verify-email`) in Suspense with a loading fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `AuthPage`, `RouteLoadingFallback`.

#### sites/wa-aas/src/app/(auth) (current App Router auth routes)

### AuthRoutePage
- **Path:** `sites/wa-aas/src/app/(auth)/AuthRoutePage.tsx`
- **Kind:** react
- **Purpose:** Shared wrapper that renders `AuthPage` for a given mode inside a Suspense boundary (no fallback UI); used by all auth route pages below.
- **Props:** `{ mode: AuthMode }`
- **Variants/State:** —
- **Uses:** local `AuthPage` (`../_components/AuthPages`), `AuthMode` type from `../authFlow`.

### AuthCallbackAppRoutePage
- **Path:** `sites/wa-aas/src/app/(auth)/auth/callback/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `AuthRoutePage` with `mode="callback"` and exports route metadata via `generateAuthRouteMetadata`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`.

### ConfirmEmailAppRoutePage
- **Path:** `sites/wa-aas/src/app/(auth)/confirm-email/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `AuthRoutePage` with `mode="confirm-email"` and route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`.

### CreateAccountAppRoutePage
- **Path:** `sites/wa-aas/src/app/(auth)/create-account/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `AuthRoutePage` with `mode="create-account"` and route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`.

### ForgotPasswordAppRoutePage
- **Path:** `sites/wa-aas/src/app/(auth)/forgot-password/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `AuthRoutePage` with `mode="forgot-password"` and route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`.

### AuthLayout
- **Path:** `sites/wa-aas/src/app/(auth)/layout.tsx`
- **Kind:** layout
- **Purpose:** Pass-through Next.js layout for the `(auth)` route group; forces dynamic rendering and simply returns `children`.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** exports `dynamic = "force-dynamic"`.
- **Uses:** —

### LoginAppRoutePage
- **Path:** `sites/wa-aas/src/app/(auth)/login/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `AuthRoutePage` with `mode="sign-in"` and route metadata for `/login`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`.

<!-- bucket 0114 -->

#### sites/wa-aas/src/app/(auth)

### Page (reset-password)
- **Path:** `sites/wa-aas/src/app/(auth)/reset-password/page.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route entry rendering `AuthRoutePage` in `reset-password` mode; exports route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`

### Page (sign-in)
- **Path:** `sites/wa-aas/src/app/(auth)/sign-in/page.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route entry rendering `AuthRoutePage` in `sign-in` mode.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`

### Page (verify-email)
- **Path:** `sites/wa-aas/src/app/(auth)/verify-email/page.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route entry rendering `AuthRoutePage` in `verify-email` mode.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`

#### sites/wa-aas/src/app/(commerce)

### Page (cart)
- **Path:** `sites/wa-aas/src/app/(commerce)/cart/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry rendering `CartPage` inside a `Suspense` boundary with a loading fallback.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CartPage`, `RouteLoadingFallback`, `getPublicRouteMetadata`

### Page (checkout)
- **Path:** `sites/wa-aas/src/app/(commerce)/checkout/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry rendering `CheckoutPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CheckoutPage`, `getPublicRouteMetadata`

### Page (checkout/success)
- **Path:** `sites/wa-aas/src/app/(commerce)/checkout/success/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry rendering `CheckoutSuccessPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CheckoutSuccessPage`, `getPublicRouteMetadata`

#### sites/wa-aas/src/app/(company)

### Page (about)
- **Path:** `sites/wa-aas/src/app/(company)/about/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `CompanyPage` from `@wa-aas/public-ui` with `page="about"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` (`@wa-aas/public-ui`)

### Page (careers)
- **Path:** `sites/wa-aas/src/app/(company)/careers/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="careers"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` (`@wa-aas/public-ui`)

### Page (community)
- **Path:** `sites/wa-aas/src/app/(company)/community/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="community"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` (`@wa-aas/public-ui`)

### Page (contact)
- **Path:** `sites/wa-aas/src/app/(company)/contact/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="contact"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` (`@wa-aas/public-ui`)

### Page (help)
- **Path:** `sites/wa-aas/src/app/(company)/help/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `MarketingPage` from `@wa-aas/public-ui` with `page="help"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

### Page (press)
- **Path:** `sites/wa-aas/src/app/(company)/press/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="press"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` (`@wa-aas/public-ui`)

#### sites/wa-aas/src/app/(legal)

### Page (cookies)
- **Path:** `sites/wa-aas/src/app/(legal)/cookies/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `CookiePage` from `@wa-aas/public-ui`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CookiePage` (`@wa-aas/public-ui`)

### Page (privacy)
- **Path:** `sites/wa-aas/src/app/(legal)/privacy/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `PrivacyPage` from `@wa-aas/public-ui`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PrivacyPage` (`@wa-aas/public-ui`)

### Page (security)
- **Path:** `sites/wa-aas/src/app/(legal)/security/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `SecurityPage` from `@wa-aas/public-ui`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SecurityPage` (`@wa-aas/public-ui`)

### Page (terms)
- **Path:** `sites/wa-aas/src/app/(legal)/terms/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `TermsOfServicePage` from `@wa-aas/public-ui`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `TermsOfServicePage` (`@wa-aas/public-ui`)

#### sites/wa-aas/src/app/(marketing)

### Page (api)
- **Path:** `sites/wa-aas/src/app/(marketing)/api/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="api"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

### Page (changelog)
- **Path:** `sites/wa-aas/src/app/(marketing)/changelog/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="changelog"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

### Page (docs)
- **Path:** `sites/wa-aas/src/app/(marketing)/docs/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="docs"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

### Page (features)
- **Path:** `sites/wa-aas/src/app/(marketing)/features/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="features"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

### HvacMarketingPageClient
- **Path:** `sites/wa-aas/src/app/(marketing)/hvac/HvacMarketingPageClient.tsx`
- **Kind:** react
- **Purpose:** Client-component wrapper (`"use client"`) that renders the shared `HvacPage` niche marketing page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `HvacPage` (`@wa-aas/public-ui`)

### Page (hvac)
- **Path:** `sites/wa-aas/src/app/(marketing)/hvac/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry that renders `HvacMarketingPageClient` and exports route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `HvacMarketingPageClient`, `getPublicRouteMetadata`

### Page (integrations-marketplace)
- **Path:** `sites/wa-aas/src/app/(marketing)/integrations-marketplace/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="integrations"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

### LeadCaravanMarketingPageClient
- **Path:** `sites/wa-aas/src/app/(marketing)/lead-caravan/LeadCaravanMarketingPageClient.tsx`
- **Kind:** react
- **Purpose:** Client-component wrapper that renders the shared `LeadCaravanPage` niche marketing page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LeadCaravanPage` (`@wa-aas/public-ui`)

### Page (lead-caravan)
- **Path:** `sites/wa-aas/src/app/(marketing)/lead-caravan/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry that renders `LeadCaravanMarketingPageClient` and exports route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LeadCaravanMarketingPageClient`, `getPublicRouteMetadata`

### Page (marketing root/home)
- **Path:** `sites/wa-aas/src/app/(marketing)/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `HomePageV2` for the `/` route.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `HomePageV2` (`@wa-aas/public-ui`)

### Page (pricing)
- **Path:** `sites/wa-aas/src/app/(marketing)/pricing/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `PricingPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PricingPage` (`@wa-aas/public-ui`)

### RoofingMarketingPageClient
- **Path:** `sites/wa-aas/src/app/(marketing)/roofing/RoofingMarketingPageClient.tsx`
- **Kind:** react
- **Purpose:** Client-component wrapper that renders the shared `RoofingPage` niche marketing page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `RoofingPage` (`@wa-aas/public-ui`)

### Page (roofing)
- **Path:** `sites/wa-aas/src/app/(marketing)/roofing/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry that renders `RoofingMarketingPageClient` and exports route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `RoofingMarketingPageClient`, `getPublicRouteMetadata`

### SolarMarketingPageClient
- **Path:** `sites/wa-aas/src/app/(marketing)/solar/SolarMarketingPageClient.tsx`
- **Kind:** react
- **Purpose:** Client-component wrapper that renders the shared `SolarPage` niche marketing page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SolarPage` (`@wa-aas/public-ui`)

### Page (solar)
- **Path:** `sites/wa-aas/src/app/(marketing)/solar/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry that renders `SolarMarketingPageClient` and exports route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SolarMarketingPageClient`, `getPublicRouteMetadata`

### Page (status)
- **Path:** `sites/wa-aas/src/app/(marketing)/status/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="status"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

#### sites/wa-aas/src/app/(publishing)

### CustomHostnamePage
- **Path:** `sites/wa-aas/src/app/(publishing)/custom-hostname/page.tsx`
- **Kind:** page-level
- **Purpose:** Server component that resolves the requesting hostname from headers, fetches a published front-end site preview for that custom domain from the backend, and renders either `PublicSitePreviewPage` or a `PreviewFallbackPage` (pending/unavailable). Also exports `generateMetadata` that builds preview or fallback metadata. Forces `dynamic = "force-dynamic"`.
- **Props:** `none`
- **Variants/State:** derives `hostname` from `x-forwarded-host`/`host` headers; fallback states `pending` vs `unavailable`
- **Uses:** `PublicSitePreviewPage` (`@wa-aas/public-ui`), `PreviewFallbackPage`, `getBackendApiUrl`, `buildPreviewUnavailableMetadata`, `buildPublishedPreviewMetadata`

### SitePreviewPage
- **Path:** `sites/wa-aas/src/app/(publishing)/site-preview/[shareToken]/page.tsx`
- **Kind:** page-level
- **Purpose:** Server component that loads a published front-end site preview by `shareToken` from the backend and renders `PublicSitePreviewPage`, or a `PreviewFallbackPage` on missing/failed fetch. Dynamic route, `force-dynamic`.
- **Props:** `params: Promise<{ shareToken: string }>`
- **Variants/State:** fallback `status` of `unavailable` vs `pending`
- **Uses:** `PublicSitePreviewPage` (`@wa-aas/public-ui`), `PreviewFallbackPage`, `getBackendApiUrl`, `buildPreviewUnavailableMetadata`, `buildPublishedPreviewMetadata`

#### sites/wa-aas/src/app/(showcase)

### ShopifyWinter2026LandingPage
- **Path:** `sites/wa-aas/src/app/(showcase)/shopify/editions/winter2026/page.tsx`
- **Kind:** page-level
- **Purpose:** Reads a captured HTML snapshot of the Shopify Editions Winter '26 page from disk (with a fallback HTML string) and renders it inside a full-viewport `<iframe srcDoc>`.
- **Props:** `none`
- **Variants/State:** falls back to `FALLBACK_HTML` if the snapshot file can't be read
- **Uses:** `getPublicRouteMetadata`, `node:fs`/`node:path`

#### sites/wa-aas/src/app (top-level)

### PublicInfoPage
- **Path:** `sites/wa-aas/src/app/PublicInfoPage.tsx`
- **Kind:** react
- **Purpose:** Generic reusable "info" page shell (eyebrow/title/description/icon + a 3-card grid + primary CTA link) built on `FrontendLayout`.
- **Props:** `{ eyebrow: string; title: string; description: string; icon: LucideIcon; cards: readonly { title: string; description: string }[]; primaryHref?: string; primaryLabel?: string }`
- **Variants/State:** none (stateless); `primaryHref`/`primaryLabel` default to "/create-account"/"Create account"
- **Uses:** `FrontendLayout` (`@wa-aas/public-ui`), lucide-react (`ArrowRight`, `CheckCircle2`), `next/link`

#### sites/wa-aas/src/app/_components

### AuthPage / AuthCard
- **Path:** `sites/wa-aas/src/app/_components/AuthPages.tsx`
- **Kind:** react
- **Purpose:** Large client-side auth flow component (904 lines) handling sign-in, create-account, password-reset, verify-email, and two-factor steps in one form: field validation, error messaging, redirect resolution, and rendering via the shared `AuthCard`/`PublicFlowCard`/`PublicFlowPage` shell.
- **Props:** `AuthPage({ mode: AuthMode })`; `AuthCard({ children: ReactNode; description: string; icon: LucideIcon; mode: AuthMode; title: string })`
- **Variants/State:** `AuthMode` union (sign-in / create-account / reset-password / verify-email / two-factor, etc.); local state for form fields (`email`, `firstName`, `lastName`, `password`, `token`), field errors, loading, password visibility; helper fns `buildAuthFieldErrors`, `hasFieldErrors`, `tokenLabel`, `tokenHelpText`, `navigateToAuthTarget`, `nextStepHint`, `readMessage`
- **Uses:** `PublicFlowCard`, `PublicFlowPage` (`@wa-aas/public-ui`), lucide-react icons (`ArrowRight`, `CheckCircle2`, `Eye`, `EyeOff`, `KeyRound`, `LoaderCircle`, `Mail`, `ShieldCheck`, `UserPlus`, `WifiOff`), `next/navigation` (`useRouter`, `useSearchParams`), `../authFlow` helpers, CSS modules `AuthPages.module.css` / `AuthPages.tokens.module.css`

### CartPage / CheckoutPage / CheckoutSuccessPage
- **Path:** `sites/wa-aas/src/app/_components/CheckoutPages.tsx`
- **Kind:** react
- **Purpose:** Client-side commerce flow (216 lines): cart summary reading a selected plan/billing-cycle from query params, checkout page linking through to account creation, and a post-checkout success page. Includes static `planCopy` pricing data and `checkoutTrustItems` copy list.
- **Props:** `CartPage()`, `CheckoutPage()`, `CheckoutSuccessPage()` — all take `none`; internal helpers `selectedPlanFromParams`, `billingCycleFromParams`, `planIdFromParams`, `priceForBillingCycle`, `createAccountHref` derive values from `URLSearchParams`
- **Variants/State:** plan id (`starter` | `professional` | `enterprise`), billing cycle (monthly/yearly) read from search params
- **Uses:** `PublicFlowCard`, `PublicFlowPage` (`@wa-aas/public-ui`), lucide-react (`ArrowRight`, `CheckCircle2`, `CreditCard`, `ShoppingCart`), `next/navigation` (`useSearchParams`), `next/link`

### FrontEndPlatformEventsBootstrap
- **Path:** `sites/wa-aas/src/app/_components/FrontEndPlatformEventsBootstrap.tsx`
- **Kind:** react
- **Purpose:** Headless client component that dynamically imports and bootstraps the `@wa-aas/app-shell` platform-event strategy for the "front-end" surface on mount; renders nothing.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/app-shell/platform-events/runtime` (dynamic import), `useEffect`

### RouteLoadingFallback
- **Path:** `sites/wa-aas/src/app/_components/PageLoadingFallback.tsx`
- **Kind:** react
- **Purpose:** Simple full-screen centered loading indicator (spinner + message) shown while a route/Suspense boundary hydrates.
- **Props:** `{ message?: string }` (default `"Loading page"`)
- **Variants/State:** —
- **Uses:** `LoaderCircle` (lucide-react)

<!-- bucket 0115 -->

#### sites/wa-aas/src/app/_components

### PreviewFallbackPage
- **Path:** `sites/wa-aas/src/app/_components/PreviewFallbackPage.tsx`
- **Kind:** react
- **Purpose:** Renders a branded fallback screen for pending/unavailable custom-hostname or site-preview routes, with a retry action and help/back links.
- **Props:** `{ kind: "custom-hostname" | "site-preview"; label?: string | null; status: "pending" | "unavailable"; retryHref: string }`
- **Variants/State:** Copy varies by `kind` × `status` via a lookup table; retry link renders as `<a>` for external hrefs or Next `<Link>` for internal ones.
- **Uses:** `PublicFlowCard`, `PublicFlowPage` from `@wa-aas/public-ui`; `lucide-react` icons; `next/link`.

### PreviewFallbackPage.test
- **Path:** `sites/wa-aas/src/app/_components/PreviewFallbackPage.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test suite asserting the fallback page renders branded copy/actions and uses a client-side Link for internal retry hrefs.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PreviewFallbackPage`; mocks `next/link` and `next/navigation`.

### PublicInfoPage
- **Path:** `sites/wa-aas/src/app/_components/PublicInfoPage.tsx`
- **Kind:** react
- **Purpose:** Generic marketing/info page template with hero icon, eyebrow/title/description, primary CTA, and a 3-column card grid.
- **Props:** `{ eyebrow: string; title: string; description: string; icon: LucideIcon; cards: readonly { title: string; description: string }[]; primaryHref?: string; primaryLabel?: string }`
- **Variants/State:** —
- **Uses:** `FrontendLayout` from `@wa-aas/public-ui`; `lucide-react` icons; `next/link`.

#### sites/wa-aas/src/app (root)

### FrontEndError (default export)
- **Path:** `sites/wa-aas/src/app/error.tsx`
- **Kind:** react
- **Purpose:** Next.js App Router error boundary; reports a `front_end.route.load_failed` platform event on mount and shows a minimal "This page could not load" screen with a retry button.
- **Props:** `{ error: Error & { digest?: string }; reset: () => void }`
- **Variants/State:** Uses `useEffect` to fire the error report once per `error` change.
- **Uses:** dynamic import of `@wa-aas/app-shell/platform-events/helpers`.

### RootLayout (default export)
- **Path:** `sites/wa-aas/src/app/layout.tsx`
- **Kind:** layout
- **Purpose:** Next.js root HTML layout; injects an inline theme-bootstrap script (avoids flash of unstyled theme, forces dark theme for leadcaravan.com hosts), JSON-LD structured data, and mounts the platform-events bootstrap plus page children.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** `generateMetadata` builds metadata from request headers; `dynamic = "force-dynamic"`.
- **Uses:** `FrontEndPlatformEventsBootstrap`; `buildPublicStructuredData`/`getPublicRouteMetadata`/`getPublicSiteOrigin*` from local `./publicContent`.

### publishing-pages.test
- **Path:** `sites/wa-aas/src/app/publishing-pages.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Test suite for the custom-hostname/site-preview publishing page flows, mocking `next/headers`, `next/link`, `next/navigation`, and `@wa-aas/public-ui` (`PublicFlowPage`/`PublicFlowCard`).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `FrontEndPublishedPreview` type from `@wa-aas/content-site-templates`.

#### sites/wa-aas/src/app/fe_components (barrel re-exports)

- **AuthPages** `sites/wa-aas/src/app/fe_components/AuthPages.tsx` — one-line re-export of `../_components/AuthPages` _(mirror/variant copy)_
- **CheckoutPages** `sites/wa-aas/src/app/fe_components/CheckoutPages.tsx` — one-line re-export of `../_components/CheckoutPages` _(mirror/variant copy)_
- **FrontEndPlatformEventsBootstrap** `sites/wa-aas/src/app/fe_components/FrontEndPlatformEventsBootstrap.tsx` — one-line re-export of `../_components/FrontEndPlatformEventsBootstrap` _(mirror/variant copy)_
- **PageLoadingFallback** `sites/wa-aas/src/app/fe_components/PageLoadingFallback.tsx` — one-line re-export of `../_components/PageLoadingFallback` _(mirror/variant copy)_
- **PreviewFallbackPage** `sites/wa-aas/src/app/fe_components/PreviewFallbackPage.tsx` — one-line re-export of `../_components/PreviewFallbackPage` _(mirror/variant copy)_

#### sites/wa-aas/src/layouts + src/pages (Astro proof-of-concept surface)

### PublicLayout
- **Path:** `sites/wa-aas/src/layouts/PublicLayout.astro`
- **Kind:** astro
- **Purpose:** Base HTML shell for the Astro proof-of-concept pages; injects theme-bootstrap script, optional build-time analytics/ad-pixel tags (GA4, Clarity, Meta, TikTok, Reddit, LinkedIn, Bing UET) gated by validated env vars, a theme toggle island, and a cookie-consent banner.
- **Props:** `{ description?: string; title?: string }`
- **Variants/State:** Tracking tags are conditionally emitted only if their env var matches a strict regex; ad pixels load unconditionally in `<head>` (not consent-gated, noted as a compliance follow-up).
- **Uses:** `LanderCookieConsentBanner`, `ThemeModeToggle` from `@wa-aas/public-ui/*`.

### custom-hostname (page)
- **Path:** `sites/wa-aas/src/pages/custom-hostname.astro`
- **Kind:** page-level
- **Purpose:** Server-rendered (non-prerendered) route that resolves the request hostname, loads a published preview for it, and renders either `PublicSitePreviewPage` or a "setup pending" fallback.
- **Props:** none (page)
- **Variants/State:** `prerender = false`; branches on whether a preview was found.
- **Uses:** `PublicSitePreviewPage` (`@wa-aas/public-ui/preview`), `PublicLayout`, `loadPublishedPreviewForHost`/`normalizedHostFromHeaders` from `../lib/backend`.

### docs (page)
- **Path:** `sites/wa-aas/src/pages/docs.astro`
- **Kind:** page-level
- **Purpose:** Static docs marketing page.
- **Props:** none
- **Variants/State:** `prerender = true`.
- **Uses:** `MarketingPage` (`@wa-aas/public-ui/marketing`), `PublicLayout`.

### features (page)
- **Path:** `sites/wa-aas/src/pages/features.astro`
- **Kind:** page-level
- **Purpose:** Static product-features marketing page.
- **Props:** none
- **Variants/State:** `prerender = true`.
- **Uses:** `MarketingPage`, `PublicLayout`.

### index (page)
- **Path:** `sites/wa-aas/src/pages/index.astro`
- **Kind:** page-level
- **Purpose:** Site homepage.
- **Props:** none
- **Variants/State:** `prerender = true`.
- **Uses:** `HomePageV2` (`@wa-aas/public-ui/home`), `PublicLayout`.

### integrations-marketplace (page)
- **Path:** `sites/wa-aas/src/pages/integrations-marketplace.astro`
- **Kind:** page-level
- **Purpose:** Static integrations-marketplace marketing page.
- **Props:** none
- **Variants/State:** `prerender = true`.
- **Uses:** `MarketingPage`, `PublicLayout`.

### pricing (page)
- **Path:** `sites/wa-aas/src/pages/pricing.astro`
- **Kind:** page-level
- **Purpose:** Fully static pricing page with a hardcoded three-tier plan array (Starter/Professional/Enterprise), rendered as plain Astro markup (no React island) for first-load performance; each plan links to `/checkout` with data-event attributes.
- **Props:** none
- **Variants/State:** `prerender = true`; "Professional" plan flagged `featured`.
- **Uses:** `FrontendLayout` (`@wa-aas/public-ui/frontend`), `PublicLayout`.

### site-preview/[shareToken] (page)
- **Path:** `sites/wa-aas/src/pages/site-preview/[shareToken].astro`
- **Kind:** page-level
- **Purpose:** Server-rendered route that loads a published preview by share token and renders `PublicSitePreviewPage`, or a 404 "Preview not found" fallback if none exists.
- **Props:** none (page)
- **Variants/State:** `prerender = false`; sets `Astro.response.status = 404` when no preview is found.
- **Uses:** `PublicSitePreviewPage`, `PublicLayout`, `loadPublishedPreview` from `../../lib/backend`.
