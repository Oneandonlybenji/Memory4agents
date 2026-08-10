<!-- bucket 0109 -->

#### sites/leadcarvan/src/components

### AcceptedCards
- **Path:** `sites/leadcarvan/src/components/AcceptedCards.astro`
- **Kind:** astro
- **Purpose:** Renders a static list of accepted-card brand SVG marks (Visa, Mastercard, Amex, Discover) shared across checkout provider card-entry groups.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** inline hardcoded SVG (no design-system tokens, since CSS vars don't resolve in SVG attributes)

### BookingScheduler
- **Path:** `sites/leadcarvan/src/components/BookingScheduler.astro`
- **Kind:** astro
- **Purpose:** Reusable self-serve booking widget: renders a static shell for a day/time picker plus an intake form (name/email/phone/notes), hydrated at runtime by `public/booking-engine.js` from live gateway availability.
- **Props:** `{ honeypotField?: string; submitLabel?: string; showConsent?: boolean }`
- **Variants/State:** consent line optional via `showConsent`; runtime state (`aria-busy`, chosen slot, status) driven by external script via `data-*` hooks
- **Uses:** `/booking-engine.js` (external script), global styles from `public/styles.css`

### ChatWidget
- **Path:** `sites/leadcarvan/src/components/ChatWidget.astro`
- **Kind:** astro
- **Purpose:** Floating launcher + live chat panel; visitor messages POST to the public gateway chat endpoint and stream agent replies back over Ably (lazy-loaded SDK), falling back to polling if Ably fails.
- **Props:** `{ endpoint?: string; ablyCdn?: string }`
- **Variants/State:** open/closed panel state, connected/polling fallback state, dark mode via `[data-theme="dark"]`
- **Uses:** `public/chat-widget.js` runtime, `public/tokens.css` fallbacks, Ably browser SDK (lazy CDN load)

### CheckoutShell
- **Path:** `sites/leadcarvan/src/components/CheckoutShell.astro`
- **Kind:** astro
- **Purpose:** Shared chrome + form skeleton for the three Lead Caravan checkout experiences (fixed/tier/custom amount); wires the Square Web Payments SDK via a bundled checkout core script reading `#checkout-root[data-kind]`.
- **Props:** `{ title; description; canonical; ogTitle; ogDescription; ogUrl; kind: "fixed"|"tier"|"custom"; heading; intro; robots?; eyebrow?; trust?; payLabel?; consent?; checkoutClass?; headerPrimaryHref?; headerPrimaryLabel?; headerSecondaryHref?; headerSecondaryLabel?; headerSecondaryClass?; receiptEmailLabel?; receiptEmailPlaceholder?; receiptEmailRequired?; amountFallback?; proofPoints?: string[] }`
- **Variants/State:** `kind` selects fixed/tier/custom amount UI slotted via default `<slot />`
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `AcceptedCards`, `src/lib/checkout/leadcarvan-checkout` core

### DynamicForm
- **Path:** `sites/leadcarvan/src/components/DynamicForm.astro`
- **Kind:** astro
- **Purpose:** Config-driven contact form server-rendered from a generated form config (`libraries/forms-schema` vendored JSON); renders the stable base fields while leaving niche-specific dynamic fields to be fetched and injected client-side by `app.js`.
- **Props:** driven by generated `<niche>.form.json` config (local `FieldOption`/`FieldDef`/`BookingMeta` interfaces mirror `@wa-aas/forms-schema`); exact prop shape continues beyond the read excerpt
- **Variants/State:** niche-tag placeholders (`#niche-tag`, `#selectedNiche`, `#niche-fields`) populated at runtime when `?niche=<slug>` present
- **Uses:** generated JSON form config, `app.js` runtime engine

### EstimateExtras
- **Path:** `sites/leadcarvan/src/components/EstimateExtras.astro`
- **Kind:** astro
- **Purpose:** Supporting static page layout rendered beneath an EstimateModule calculator — adds a "how it works" step strip, per-estimator methodology block, cross-links to other estimators, and closing CTA.
- **Props:** `{ current: "roi" | "cost-per-lead" | "quote"; methodology: { title: string; body: string }[]; ctaHeading: string; ctaBody: string }`
- **Variants/State:** `current` determines which estimator is excluded from the cross-link list
- **Uses:** shared band/card/cta classes from `styles.css`

### EstimateModule
- **Path:** `sites/leadcarvan/src/components/EstimateModule.astro`
- **Kind:** astro
- **Purpose:** Config-driven calculator surface; embeds a generated estimate config inline for `public/estimate-engine.js`, which renders inputs, computes outputs live, gates payoff figures behind email capture, and POSTs to the estimate endpoint.
- **Props:** `{ config: { key: string; name: string; endpoint: string; headline: string; intro: string } }`
- **Variants/State:** noscript fallback messaging; live state owned by `estimate-engine.js`
- **Uses:** `public/estimate-engine.js` runtime

### PublicRoutePage
- **Path:** `sites/leadcarvan/src/components/PublicRoutePage.astro`
- **Kind:** astro
- **Purpose:** Generic templated public/marketing page shell (eyebrow, heading, subheadline, body paragraphs, cards, CTAs) used by many parity/legal/informational routes; resolves header/footer chrome via `resolveChrome`.
- **Props:** `{ title; description; canonicalPath; eyebrow?; heading; subheadline; body?; cards?; pageKind?: PageKind; variant?; primaryHref?; primaryLabel?; secondaryHref?; secondaryLabel?; robots?; headerVariant?; footerVariant?; footerCtaHref?; footerCtaLabel?; ... }`
- **Variants/State:** `variant="list"` toggles a card-list layout; footer/header variant overrides
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome` from `../lib/chrome`

### QuizModule
- **Path:** `sites/leadcarvan/src/components/QuizModule.astro`
- **Kind:** astro
- **Purpose:** Config-driven quiz/scorecard surface; embeds a generated quiz config inline for `public/quiz-engine.js`, which renders steps, computes a preview score, gates full results behind email capture, and POSTs answers for server re-scoring.
- **Props:** `{ config: { key: string; name: string; endpoint: string; headline: string; intro: string } }`
- **Variants/State:** noscript fallback; live staging state owned by `quiz-engine.js`
- **Uses:** `public/quiz-engine.js` runtime

### SiteFooter
- **Path:** `sites/leadcarvan/src/components/SiteFooter.astro`
- **Kind:** astro
- **Purpose:** Shared site-map-aware footer with two structural shapes (GRID vs FOCUSED) resolved into 14 named variants (full/home/core/niches/product/company/legal/tools/funnels/payment/minimal/next-step/account/sitemap) keyed to page category.
- **Props:** `{ variant?: FooterVariant; ctaHref?: string; ctaLabel?: string }` (variant defaults to `"full"`)
- **Variants/State:** 14 named variants controlling column content and legal-bar-only vs full grid
- **Uses:** `niches` data from `../data/niches`

### SiteHeader
- **Path:** `sites/leadcarvan/src/components/SiteHeader.astro`
- **Kind:** astro
- **Purpose:** Shared sticky header/primary nav with three journey-based variants (full/focused/minimal) plus an orthogonal niche/category accent theming system resolved to one `data-header-theme` value.
- **Props:** `{ variant?: "full"|"focused"|"minimal"; cta?: { href: string; label: string }; niche?: "home-services"|"property-finance"|"commerce"; category?: "marketing"|"funnel"|"checkout"|"auth" }`
- **Variants/State:** `full` (logo+nav+theme+login), `focused` (logo+one CTA), `minimal` (logo+theme only); auto-classified category accent from URL path when omitted
- **Uses:** `ThemeToggle`, `categoryLabels`/`NicheCategory` from `../data/niches`, hardcoded `APP_SHELL_LOGIN_HREF`

### ThemeToggle
- **Path:** `sites/leadcarvan/src/components/ThemeToggle.astro`
- **Kind:** astro
- **Purpose:** Light/dark theme switch button rendering sun/moon icon pair; persisted state is owned by `app.js`.
- **Props:** `none`
- **Variants/State:** `aria-checked`/icon visibility toggled at runtime by `app.js`
- **Uses:** lucide-style inline SVG icons

#### sites/leadcarvan/src/layouts

### BaseLayout
- **Path:** `sites/leadcarvan/src/layouts/BaseLayout.astro`
- **Kind:** layout
- **Purpose:** Shared `<head>` + page chrome for the whole microsite — meta/OG/Twitter tags, merged JSON-LD `@graph` (Organization + WebSite + page-specific nodes), optional live-content overlay stamping, and conditional `ChatWidget` mount gated by `LEADCARAVAN_CHAT_WIDGET_ENABLED`.
- **Props:** `{ title; description; canonical; ogTitle; ogDescription; ogUrl; twitterTitle; twitterDescription; ogImage?; twitterImage?; robots?; schema?: object[]; contentPage?: string }`
- **Variants/State:** chat widget on/off via env; content-engine overlay activated when `contentPage` is set
- **Uses:** `ChatWidget`, `public/tokens.css` / `styles.css` / `site-config.js` / `app.js` / `content-engine.js`

#### sites/leadcarvan/src/pages

### Custom404 (404.astro)
- **Path:** `sites/leadcarvan/src/pages/404.astro`
- **Kind:** page-level
- **Purpose:** Fallback 404 page with legal-bucket chrome (`resolveChrome("legal")`) and a "wrong turn" message with CTAs back to home/onboarding.
- **Props:** `none` (Astro page)
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### AboutPage (about.astro)
- **Path:** `sites/leadcarvan/src/pages/about.astro`
- **Kind:** page-level
- **Purpose:** Company "about" page using core-bucket chrome and `aboutContent` data.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`, `aboutContent` data

### ApiPage (api.astro)
- **Path:** `sites/leadcarvan/src/pages/api.astro`
- **Kind:** page-level
- **Purpose:** Public API-boundaries informational page rendered entirely through `PublicRoutePage` with product pageKind and card list.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicRoutePage`

### AuthCallbackPage (auth/callback.astro)
- **Path:** `sites/leadcarvan/src/pages/auth/callback.astro`
- **Kind:** page-level
- **Purpose:** Compatibility route explaining that auth callbacks belong to WA-AAS; noindex, links onward to the secure callback.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicRoutePage`

### BookingPage (booking.astro)
- **Path:** `sites/leadcarvan/src/pages/booking.astro`
- **Kind:** page-level
- **Purpose:** Funnel lander hosting the `BookingScheduler` component with hero copy and BreadcrumbList/WebPage JSON-LD.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `BookingScheduler`, `resolveChrome`

### BookingConfirmedPage (booking/confirmed.astro)
- **Path:** `sites/leadcarvan/src/pages/booking/confirmed.astro`
- **Kind:** page-level
- **Purpose:** Post-booking confirmation/next-steps page (noindex); reads booked time from query string since site is static, and lists next-step cards (one marked TODO for calendar-invite wiring).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### CareersPage (careers.astro)
- **Path:** `sites/leadcarvan/src/pages/careers.astro`
- **Kind:** page-level
- **Purpose:** Recruiting-interest page (no fake open roles) via `PublicRoutePage`, list variant with fit/craft/source/contact cards.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicRoutePage`

### CartPage (cart.astro)
- **Path:** `sites/leadcarvan/src/pages/cart.astro`
- **Kind:** page-level
- **Purpose:** Cart-route parity page routing visitors toward the real checkout hub (deposit/packages/custom cards); minimal header, payment footer, noindex.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicRoutePage`

### CaseStudiesPage (case-studies.astro)
- **Path:** `sites/leadcarvan/src/pages/case-studies.astro`
- **Kind:** page-level
- **Purpose:** Case-studies listing page with core-bucket chrome resolution.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### ChangelogPage (changelog.astro)
- **Path:** `sites/leadcarvan/src/pages/changelog.astro`
- **Kind:** page-level
- **Purpose:** Public changelog/updates page (conservative, evidence-based entries only) via `PublicRoutePage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicRoutePage`

### CheckoutCustomPage (checkout-custom.astro)
- **Path:** `sites/leadcarvan/src/pages/checkout-custom.astro`
- **Kind:** page-level
- **Purpose:** "Experience 3" checkout — buyer-entered custom amount, clamped client- and server-side; renders via `CheckoutShell` with `kind="custom"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CheckoutShell`

### CheckoutDepositPage (checkout-deposit.astro)
- **Path:** `sites/leadcarvan/src/pages/checkout-deposit.astro`
- **Kind:** page-level
- **Purpose:** "Experience 1" checkout — fixed-price engagement deposit set server-side; renders via `CheckoutShell` with `kind="fixed"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CheckoutShell`

### CheckoutLaunchKitPage (checkout-launch-kit.astro)
- **Path:** `sites/leadcarvan/src/pages/checkout-launch-kit.astro`
- **Kind:** page-level
- **Purpose:** Digital-product $1 "Caravan Launch Kit" checkout (`kind="digital"`); on settled charge reveals confirmation panel linking to `/launch-kit/access`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CheckoutShell`

### CheckoutPackagesPage (checkout-packages.astro)
- **Path:** `sites/leadcarvan/src/pages/checkout-packages.astro`
- **Kind:** page-level
- **Purpose:** "Experience 2" checkout — selectable tier packages rendered from server config; renders via `CheckoutShell` with `kind="tier"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CheckoutShell`

### CheckoutHubPage (checkout.astro)
- **Path:** `sites/leadcarvan/src/pages/checkout.astro`
- **Kind:** page-level
- **Purpose:** Checkout hub page routing visitors to the right payment experience (deposit/packages/custom); checkout-bucket chrome.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### CheckoutSuccessPage (checkout/success.astro)
- **Path:** `sites/leadcarvan/src/pages/checkout/success.astro`
- **Kind:** page-level
- **Purpose:** Post-checkout success/confirmation route (noindex) via `PublicRoutePage`, with focused header + next-step footer CTA back to home.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicRoutePage`

### CheckoutTestPage (checkout_test.astro)
- **Path:** `sites/leadcarvan/src/pages/checkout_test.astro`
- **Kind:** page-level
- **Purpose:** Internal, unlisted/noindex pipeline test page linking to a real hardcoded Square hosted Payment Link to verify the Square account end-to-end.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`

### CommunityPage (community.astro)
- **Path:** `sites/leadcarvan/src/pages/community.astro`
- **Kind:** page-level
- **Purpose:** Community-participation informational page via `PublicRoutePage` (list variant), source-safe (no invented event/member claims).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicRoutePage`

### ConfirmEmailPage (confirm-email.astro)
- **Path:** `sites/leadcarvan/src/pages/confirm-email.astro`
- **Kind:** page-level
- **Purpose:** Email-confirmation handoff page (noindex) pointing to the secure WA-AAS confirmation flow, via `PublicRoutePage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicRoutePage`

### ContactPage (contact.astro)
- **Path:** `sites/leadcarvan/src/pages/contact.astro`
- **Kind:** page-level
- **Purpose:** Contact/funnel-audit page rendering `DynamicForm` with the generated `leadcarvan.form.json` config plus ContactPage/BreadcrumbList JSON-LD.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `DynamicForm`, generated form config

### CookiesPage (cookies.astro)
- **Path:** `sites/leadcarvan/src/pages/cookies.astro`
- **Kind:** page-level
- **Purpose:** Cookie policy legal page with legal-bucket chrome and WebPage JSON-LD.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### CreateAccountPage (create-account.astro)
- **Path:** `sites/leadcarvan/src/pages/create-account.astro`
- **Kind:** page-level
- **Purpose:** Account-creation handoff page (noindex) pointing to the secure App Shell create-account/login flow.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `resolveChrome`

### CustomHostnamePage (custom-hostname.astro)
- **Path:** `sites/leadcarvan/src/pages/custom-hostname.astro`
- **Kind:** page-level
- **Purpose:** Explains that custom-hostname preview routing is a WA-AAS-owned workflow, not handled by this static site; via `PublicRoutePage`, noindex.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicRoutePage`

### DocsPage (docs.astro)
- **Path:** `sites/leadcarvan/src/pages/docs.astro`
- **Kind:** page-level
- **Purpose:** Public docs index page (onboarding, services/pricing, account handoff, legal) via `PublicRoutePage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicRoutePage`

### CostPerLeadEstimatePage (estimate/cost-per-lead.astro)
- **Path:** `sites/leadcarvan/src/pages/estimate/cost-per-lead.astro`
- **Kind:** page-level
- **Purpose:** Cost-per-lead calculator lander combining `EstimateModule` + `EstimateExtras` with the generated `cost-per-lead.estimate.json` config and channel-benchmark methodology copy.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `EstimateModule`, `EstimateExtras`, `resolveChrome`

### QuoteEstimatePage (estimate/quote.astro)
- **Path:** `sites/leadcarvan/src/pages/estimate/quote.astro`
- **Kind:** page-level
- **Purpose:** Project-quote-range calculator lander combining `EstimateModule` + `EstimateExtras` with the generated `quote.estimate.json` config and scope/timeline methodology copy.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `EstimateModule`, `EstimateExtras`, `resolveChrome`

### RoiEstimatePage (estimate/roi.astro)
- **Path:** `sites/leadcarvan/src/pages/estimate/roi.astro`
- **Kind:** page-level
- **Purpose:** ROI calculator lander combining `EstimateModule` + `EstimateExtras` with the generated `roi.estimate.json` config and conversion-lift methodology copy.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`, `EstimateModule`, `EstimateExtras`, `resolveChrome`
