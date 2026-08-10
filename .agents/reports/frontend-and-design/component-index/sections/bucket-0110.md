<!-- bucket 0110 -->

#### sites/leadcarvan/src/pages

### FeaturesPage
- **Path:** `sites/leadcarvan/src/pages/features.astro`
- **Kind:** astro | page-level
- **Purpose:** Public feature-map page listing Lead Caravan's acquisition-system feature areas via cards.
- **Props:** none
- **Variants/State:** —
- **Uses:** `PublicRoutePage`

### ForgotPasswordPage
- **Path:** `sites/leadcarvan/src/pages/forgot-password.astro`
- **Kind:** astro | page-level
- **Purpose:** Forgot-password auth page with login/create-account links, chrome resolved for the "auth" page kind.
- **Props:** none
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### HelpPage
- **Path:** `sites/leadcarvan/src/pages/help.astro`
- **Kind:** astro | page-level
- **Purpose:** Support-routing page (list variant) categorizing help topics — account, billing, integrations, etc.
- **Props:** none
- **Variants/State:** `variant="list"`
- **Uses:** `PublicRoutePage`

### IndexPage (Home)
- **Path:** `sites/leadcarvan/src/pages/index.astro`
- **Kind:** astro | page-level
- **Purpose:** Site homepage; assembles hero/content sections from `home-content` data with chrome resolved for "home" page kind.
- **Props:** none
- **Variants/State:** footerVariant union of 14 values cast from chrome resolver
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`, `homeContent`

### IntegrationsMarketplacePage
- **Path:** `sites/leadcarvan/src/pages/integrations-marketplace.astro`
- **Kind:** astro | page-level
- **Purpose:** Public page describing integration planning (CRM, analytics, email/SMS, paid media) via card list.
- **Props:** none
- **Variants/State:** `pageKind="product"`
- **Uses:** `PublicRoutePage`

### LaunchKitPage
- **Path:** `sites/leadcarvan/src/pages/launch-kit.astro`
- **Kind:** astro | page-level
- **Purpose:** Top-of-funnel sales page for the $1 "Caravan Launch Kit" digital product, links to checkout, embeds Product/BreadcrumbList JSON-LD.
- **Props:** none
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### LaunchKitAccessPage
- **Path:** `sites/leadcarvan/src/pages/launch-kit/access.astro`
- **Kind:** astro | page-level
- **Purpose:** Post-purchase resource-delivery page for the Launch Kit (static links, not entitlement-gated); noindex.
- **Props:** none
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### LoginPage
- **Path:** `sites/leadcarvan/src/pages/login.astro`
- **Kind:** astro | page-level
- **Purpose:** Login page with form action posting to `/api/auth/login`, links to create-account/forgot-password; noindex.
- **Props:** none
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### NichesSlugPage
- **Path:** `sites/leadcarvan/src/pages/niches/[slug].astro`
- **Kind:** astro | page-level
- **Purpose:** Per-niche landing page statically generated per niche slug from `niches` data; 404s (throws) on unknown slug.
- **Props:** none (uses `Astro.params.slug`)
- **Variants/State:** `getStaticPaths` over all niches
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `niches`/`getNiche`, `resolveChrome`

### NichesIndexPage
- **Path:** `sites/leadcarvan/src/pages/niches/index.astro`
- **Kind:** astro | page-level
- **Purpose:** Niche gallery hub with client-side category filter tabs (data-category) linking to per-niche pages.
- **Props:** none
- **Variants/State:** category filter tabs
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `niches`/`nicheCategoryFilters`, `resolveChrome`

### OnboardingPage
- **Path:** `sites/leadcarvan/src/pages/onboarding.astro`
- **Kind:** astro | page-level
- **Purpose:** Resume-onboarding page prompting sign-in/create-account with return-to onboarding path.
- **Props:** none
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### PressPage
- **Path:** `sites/leadcarvan/src/pages/press.astro`
- **Kind:** astro | page-level
- **Purpose:** Contact-first press/brand-resource routing page (list variant), avoids unverified claims.
- **Props:** none
- **Variants/State:** `pageKind="company"`, `variant="list"`
- **Uses:** `PublicRoutePage`

### PricingPage
- **Path:** `sites/leadcarvan/src/pages/pricing.astro`
- **Kind:** astro | page-level
- **Purpose:** Pricing page rendering plan/package content from `pricing-content` data.
- **Props:** none
- **Variants/State:** footerVariant union
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`, `content` (pricing-content)

### PrivacyPage
- **Path:** `sites/leadcarvan/src/pages/privacy.astro`
- **Kind:** astro | page-level
- **Purpose:** Privacy policy legal page with BreadcrumbList/WebPage JSON-LD, chrome resolved for "legal".
- **Props:** none
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### ProductsPage
- **Path:** `sites/leadcarvan/src/pages/products.astro`
- **Kind:** astro | page-level
- **Purpose:** Filterable product/service/lead-magnet catalog gallery driven by `products-content` data with client-side category tabs.
- **Props:** none
- **Variants/State:** All/Products/Services/Lead-magnets filter tabs
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`, `productsContent`

### QuizNicheFitPage
- **Path:** `sites/leadcarvan/src/pages/quiz/niche-fit.astro`
- **Kind:** astro | page-level
- **Purpose:** Renders the "niche fit" interactive quiz via `QuizModule` fed by generated JSON config; embeds WebPage schema.
- **Props:** none
- **Variants/State:** `headerVariant="focused"`, `footerVariant="tools"`
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `QuizModule`, `resolveChrome`

### QuizPackageFitPage
- **Path:** `sites/leadcarvan/src/pages/quiz/package-fit.astro`
- **Kind:** astro | page-level
- **Purpose:** Renders the "which package fits you" quiz via `QuizModule` and generated JSON config.
- **Props:** none
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `QuizModule`, `resolveChrome`

### QuizReadinessPage
- **Path:** `sites/leadcarvan/src/pages/quiz/readiness.astro`
- **Kind:** astro | page-level
- **Purpose:** Renders the "Lead-Gen Readiness Scorecard" quiz via `QuizModule` and generated JSON config.
- **Props:** none
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `QuizModule`, `resolveChrome`

### ResetPasswordPage
- **Path:** `sites/leadcarvan/src/pages/reset-password.astro`
- **Kind:** astro | page-level
- **Purpose:** Redirect-style page routing reset-password flow to the secure WA-AAS host.
- **Props:** none
- **Variants/State:** `pageKind="auth"`
- **Uses:** `PublicRoutePage`

### SecurityPage
- **Path:** `sites/leadcarvan/src/pages/security.astro`
- **Kind:** astro | page-level
- **Purpose:** Security-posture public page (list variant) without unsupported certification claims.
- **Props:** none
- **Variants/State:** `pageKind="legal"`, `variant="list"`
- **Uses:** `PublicRoutePage`

### ServicesPage
- **Path:** `sites/leadcarvan/src/pages/services.astro`
- **Kind:** astro | page-level
- **Purpose:** Services page rendering content from `services-content` data.
- **Props:** none
- **Variants/State:** footerVariant union
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`, `servicesContent`

### ShopifyWinter2026Page
- **Path:** `sites/leadcarvan/src/pages/shopify/editions/winter2026.astro`
- **Kind:** astro | page-level
- **Purpose:** Showcase-URL-shape page framing ecommerce acquisition work; explicitly avoids claiming Shopify partnership/release details.
- **Props:** none
- **Variants/State:** `headerVariant="focused"`, `footerVariant="minimal"`
- **Uses:** `PublicRoutePage`

### SignInPage
- **Path:** `sites/leadcarvan/src/pages/sign-in.astro`
- **Kind:** astro | page-level
- **Purpose:** Compatibility redirect page for WA-AAS-style `/sign-in` links, pointing to `/login`.
- **Props:** none
- **Variants/State:** `pageKind="auth"`
- **Uses:** `PublicRoutePage`

### SiteMapPage
- **Path:** `sites/leadcarvan/src/pages/site-map.astro`
- **Kind:** astro | page-level
- **Purpose:** Full sitemap page grouping all routes under headings with inline lucide-style SVG icons per group.
- **Props:** none
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `niches`

### SitePreviewSlugPage
- **Path:** `sites/leadcarvan/src/pages/site-preview/[shareToken].astro`
- **Kind:** astro | page-level
- **Purpose:** Placeholder page explaining dynamic site previews are handled by the WA-AAS publishing backend, not the static site.
- **Props:** none (uses `Astro.params.shareToken`)
- **Variants/State:** `getStaticPaths` returns one example token
- **Uses:** `PublicRoutePage`

### StatusPage
- **Path:** `sites/leadcarvan/src/pages/status.astro`
- **Kind:** astro | page-level
- **Purpose:** Public status page (list variant) describing what's static vs WA-AAS-owned, without uptime claims.
- **Props:** none
- **Variants/State:** `pageKind="company"`, `variant="list"`
- **Uses:** `PublicRoutePage`

### TemplatesSlugPage
- **Path:** `sites/leadcarvan/src/pages/templates/[slug].astro`
- **Kind:** astro | page-level
- **Purpose:** Noindex placeholder per-niche template demo page so preview CTAs resolve before real template bundles deploy.
- **Props:** none (uses `Astro.params.slug`)
- **Variants/State:** `getStaticPaths` over all niches
- **Uses:** `PublicRoutePage`, `niches`/`getNiche`

### TemplatesAstroSlugPage
- **Path:** `sites/leadcarvan/src/pages/templates/astro/[slug].astro`
- **Kind:** astro | page-level
- **Purpose:** Per-niche Astro-site-preview template page, links to the Vite counterpart.
- **Props:** `niche: Niche` (via `getStaticPaths` props)
- **Variants/State:** `getStaticPaths` keyed on `templateFolder`
- **Uses:** `PublicRoutePage`, `niches`

### TemplatesViteSlugPage
- **Path:** `sites/leadcarvan/src/pages/templates/vite/[slug].astro`
- **Kind:** astro | page-level
- **Purpose:** Per-niche Vite-site-preview template page, links to the Astro counterpart.
- **Props:** `niche: Niche` (via `getStaticPaths` props)
- **Variants/State:** `getStaticPaths` keyed on `templateFolder`
- **Uses:** `PublicRoutePage`, `niches`

### TermsPage
- **Path:** `sites/leadcarvan/src/pages/terms.astro`
- **Kind:** astro | page-level
- **Purpose:** Terms-of-service legal page with BreadcrumbList/WebPage JSON-LD, chrome resolved for "legal".
- **Props:** none
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### ToolsPage
- **Path:** `sites/leadcarvan/src/pages/tools.astro`
- **Kind:** astro | page-level
- **Purpose:** Tools hub linking out to the readiness/package-fit quizzes as a single-action lander.
- **Props:** none
- **Variants/State:** `headerVariant`/`footerVariant` = "focused"/"tools" via `resolveChrome`
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### VerifyEmailPage
- **Path:** `sites/leadcarvan/src/pages/verify-email.astro`
- **Kind:** astro | page-level
- **Purpose:** Redirect-style page routing email verification to the secure WA-AAS host.
- **Props:** none
- **Variants/State:** `pageKind="auth"`
- **Uses:** `PublicRoutePage`

### VslPage
- **Path:** `sites/leadcarvan/src/pages/vsl.astro`
- **Kind:** astro | page-level
- **Purpose:** Video-sales-letter funnel top page: headline, placeholder video frame, single CTA into `/contact?funnel=vsl`.
- **Props:** none
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### VslThankYouPage
- **Path:** `sites/leadcarvan/src/pages/vsl/thank-you.astro`
- **Kind:** astro | page-level
- **Purpose:** Post-call-request thank-you page for the VSL funnel, offers the Launch Kit as a next step; noindex.
- **Props:** none
- **Variants/State:** `resolveChrome("post-conversion")`
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### WebinarPage
- **Path:** `sites/leadcarvan/src/pages/webinar.astro`
- **Kind:** astro | page-level
- **Purpose:** Webinar funnel top page with inline name/email registration form posting via `public/webinar-register.js` to the inquiries endpoint.
- **Props:** none
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### WebinarConfirmedPage
- **Path:** `sites/leadcarvan/src/pages/webinar/confirmed.astro`
- **Kind:** astro | page-level
- **Purpose:** Registration-confirmation next-steps page for the webinar funnel, links to `/webinar/watch`; noindex.
- **Props:** none
- **Variants/State:** `resolveChrome("post-conversion")`
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### WebinarWatchPage
- **Path:** `sites/leadcarvan/src/pages/webinar/watch.astro`
- **Kind:** astro | page-level
- **Purpose:** Bottom-of-funnel training/watch page with placeholder video frame and primary CTA into `/contact?funnel=webinar-replay`.
- **Props:** none
- **Variants/State:** `resolveChrome("post-conversion")`
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`
